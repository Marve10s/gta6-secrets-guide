type ItemsView = {
  chapter: number;
  sorts: Record<string, string>;
  filters: Record<string, string[]>;
  onlyNow: boolean;
};

type ItemsActions = {
  sort: (board: string, key: string) => void;
  group: (board: string, value: string | null) => void;
  onlyNow: (on: boolean) => void;
};

const all = <T extends HTMLElement = HTMLElement>(selector: string, scope: ParentNode = document) => [
  ...scope.querySelectorAll<T>(selector),
];

const boardName = (board: HTMLElement) => board.dataset.items ?? "";

export const itemsFilterName = (board: string) => `items-${board}`;

const count = (amount: number, board: HTMLElement) =>
  `${amount} ${amount === 1 ? (board.dataset.one ?? "item") : (board.dataset.many ?? "items")}`;

const score = (card: HTMLElement, key: string) => {
  const raw = card.getAttribute(`data-sort-${key}`);
  return raw ? Number(raw) : null;
};

const order = (card: HTMLElement) => Number(card.dataset.order);

const comparing = (key: string) => (a: HTMLElement, b: HTMLElement) => {
  if (key === "name") return (a.dataset.name ?? "").localeCompare(b.dataset.name ?? "") || order(a) - order(b);
  if (key === "chapter") return Number(a.dataset.itemChapter) - Number(b.dataset.itemChapter) || order(a) - order(b);
  return (score(b, key) ?? -1) - (score(a, key) ?? -1) || order(a) - order(b);
};

const sameOrder = (a: HTMLElement[], b: HTMLElement[]) => a.every((card, index) => card === b[index]);

const renderBoard = (board: HTMLElement, view: ItemsView) => {
  const name = boardName(board);
  const select = board.querySelector<HTMLSelectElement>("[data-items-sort]");
  const keys = select ? [...select.options].map((option) => option.value) : [];
  const saved = view.sorts[name] ?? "";
  const key = keys.includes(saved) ? saved : (keys[0] ?? "");
  if (select) select.value = key;

  const chips = all<HTMLButtonElement>("[data-items-group]", board);
  const offered = chips.map((chip) => chip.dataset.itemsGroup ?? "");
  const picked = (view.filters[itemsFilterName(name)] ?? []).find((value) => offered.includes(value)) ?? null;
  const inGroup = (element: HTMLElement) => picked === null || element.dataset.group === picked;
  const available = (card: HTMLElement) =>
    Number(card.dataset.itemChapter) <= view.chapter && (!view.onlyNow || Number(card.dataset.getChapter) <= view.chapter);

  const list = board.querySelector<HTMLElement>("[data-items-list]");
  const cards = all("[data-item]", board);
  const sorted = [...cards].sort(comparing(key));
  if (list && !sameOrder(cards, sorted)) list.append(...sorted);

  const open = sorted.filter(available);
  const shown = open.filter(inGroup);
  const waiting = sorted.filter((card) => Number(card.dataset.itemChapter) <= view.chapter && !available(card));

  sorted.forEach((card) => {
    card.hidden = !shown.includes(card);
    all("[data-stat]", card).forEach((stat) => {
      stat.classList.toggle("is-sorted", stat.dataset.stat === key);
    });
  });

  chips.forEach((chip) => {
    const value = chip.dataset.itemsGroup ?? "";
    const members = open.filter((card) => card.dataset.group === value).length;
    chip.setAttribute("aria-pressed", String(picked === value));
    chip.hidden = members === 0 && picked !== value;
    all("[data-items-count]", chip).forEach((number) => {
      number.textContent = String(members);
    });
  });

  all<HTMLButtonElement>("[data-items-group-all]", board).forEach((button) => {
    button.setAttribute("aria-pressed", String(picked === null));
    all("[data-items-count]", button).forEach((number) => {
      number.textContent = String(open.length);
    });
  });

  all<HTMLInputElement>("[data-items-now]", board).forEach((box) => {
    box.checked = view.onlyNow;
  });

  const lockedTiles = all("[data-locked-tile]", board);
  lockedTiles.forEach((tile) => {
    tile.hidden = Number(tile.dataset.itemChapter) <= view.chapter || !inGroup(tile);
  });
  const locked = lockedTiles.filter((tile) => !tile.hidden).length;

  all("[data-locked-group]", board).forEach((group) => {
    const members = all("[data-locked-tile]", group).filter((tile) => !tile.hidden).length;
    group.hidden = members === 0;
    all("[data-locked-count]", group).forEach((line) => {
      line.textContent = count(members, board);
    });
  });

  all("[data-items-locked]", board).forEach((section) => {
    section.hidden = view.onlyNow || locked === 0;
  });

  all("[data-items-empty]", board).forEach((note) => {
    note.hidden = shown.length > 0;
  });

  const parts = [
    `Showing ${count(shown.length, board)}.`,
    waiting.length > 0 ? `${waiting.length} hidden because you can't take them yet.` : "",
    locked > 0 ? `${locked} more ${locked === 1 ? "unlocks" : "unlock"} later in the story.` : "",
  ];

  all("[data-items-status]", board).forEach((status) => {
    status.textContent = parts.filter(Boolean).join(" ");
  });
};

export const renderItems = (view: ItemsView) => {
  all("[data-items]").forEach((board) => renderBoard(board, view));
};

const linkedCard = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  const card = id ? document.getElementById(id) : null;
  return card?.matches("[data-item]") ? card : null;
};

const openLinkedRules = () => {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)) || " ");
  if (target instanceof HTMLDetailsElement) target.open = true;
};

export const openLinkedItem = (actions: ItemsActions) => {
  openLinkedRules();
  const card = linkedCard();
  const board = card?.closest<HTMLElement>("[data-items]");
  if (!card || !board) return;
  if (card.hidden) actions.group(boardName(board), null);
  if (card.hidden) actions.onlyNow(false);
  if (card.hidden) return;
  const details = card.querySelector("details");
  if (details) details.open = true;
  card.scrollIntoView();
};

export const bindItems = (actions: ItemsActions) => {
  all("[data-items]").forEach((board) => {
    const name = boardName(board);

    all<HTMLSelectElement>("[data-items-sort]", board).forEach((select) => {
      select.addEventListener("change", () => actions.sort(name, select.value));
    });

    all<HTMLButtonElement>("[data-items-group]", board).forEach((chip) => {
      chip.addEventListener("click", () => {
        const pressed = chip.getAttribute("aria-pressed") === "true";
        actions.group(name, pressed ? null : (chip.dataset.itemsGroup ?? null));
      });
    });

    all<HTMLButtonElement>("[data-items-group-all]", board).forEach((button) => {
      button.addEventListener("click", () => actions.group(name, null));
    });

    all<HTMLInputElement>("[data-items-now]", board).forEach((box) => {
      box.addEventListener("change", () => actions.onlyNow(box.checked));
    });

    all<HTMLButtonElement>("[data-items-reset]", board).forEach((button) => {
      button.addEventListener("click", () => {
        actions.group(name, null);
        actions.onlyNow(false);
        board.querySelector<HTMLElement>("[data-items-sort]")?.focus();
      });
    });
  });

  all<HTMLDetailsElement>("[data-item] > details").forEach((details) => {
    details.addEventListener("toggle", () => {
      if (details.open) details.closest("[data-item]")?.scrollIntoView({ block: "nearest" });
    });
  });

  window.addEventListener("hashchange", () => openLinkedItem(actions));
};

export const linkedView = (board: string | undefined) => {
  const params = new URLSearchParams(location.search);
  return {
    board: board ?? "",
    sort: params.get("sort"),
    group: params.get("class"),
    onlyNow: params.has("now") ? params.get("now") !== "0" : null,
  };
};
