import { bindItems, itemsFilterName, linkedView, openLinkedItem, renderItems } from "./items";

type Saved = {
  chapter: number;
  done: string[];
  steps: string[];
  rewards: string[];
  filters: Record<string, string[]>;
  hiding: string[];
  onlyNow: boolean;
  sorts: Record<string, string>;
};

type TallyItem = { id: string; chapter: number };

export const storageKey = "off-the-map:v1";

export const startChapter = 1;
export const lastChapter = 5;
export const finishedChapter = 99;

export const storyChapters = Array.from({ length: lastChapter }, (_, index) => index + 1);

export const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

export const shownLine = (shown: number, total: number, word: string) =>
  shown === total ? plural(total, word) : `${shown} of ${plural(total, word)}`;

export const chapterName = (chapter: number) =>
  chapter >= finishedChapter ? "the end of the story" : `chapter ${chapter}`;

const tallyWords = {
  secrets: { thing: "secret", done: "done" },
  items: { thing: "item", done: "got" },
};

export type TallyKind = keyof typeof tallyWords;

const tallyKind = (value: string | undefined): TallyKind => (value === "items" ? "items" : "secrets");

export const lockedLine = (count: number, chapter: number, kind: TallyKind = "secrets") =>
  `${plural(count, tallyWords[kind].thing)} ${count === 1 ? "unlocks" : "unlock"} in chapter ${chapter}`;

export const tallyNote = (open: number, done: number, later: number, kind: TallyKind = "secrets") => {
  if (open === 0) return "unlocks later";
  const word = tallyWords[kind].done;
  const progress = done === open ? `all ${word}` : done > 0 ? `${done} ${word}` : "";
  const ahead = later > 0 ? `${later} more later` : "";
  return [progress, ahead].filter(Boolean).join(", ");
};

export const tallySentence = (open: number, done: number, later: number, kind: TallyKind = "secrets") => {
  const words = tallyWords[kind];
  const subject = open > 0 ? "more" : later === 1 ? words.thing : `${words.thing}s`;
  const ahead = later > 0 ? `${later} ${subject} ${later === 1 ? "unlocks" : "unlock"} later in the story.` : "";
  if (open === 0) return `Nothing you can reach yet. ${ahead}`.trim();
  const progress = done > 0 ? `, ${done === open ? "all" : done} ${words.done}` : "";
  return `${plural(open, words.thing)} you can reach now${progress}. ${ahead}`.trim();
};

export const tallyList = (items: TallyItem[]) => items.map((item) => `${item.id}:${item.chapter}`).join(" ");

const readTally = (value: string) =>
  value
    .split(" ")
    .filter(Boolean)
    .map((pair) => {
      const [id = "", chapter = "1"] = pair.split(":");
      return { id, chapter: Number(chapter) };
    });

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

const stringList = (value: unknown) =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

const listMap = (value: unknown) =>
  isRecord(value) ? Object.fromEntries(Object.entries(value).map(([key, list]) => [key, stringList(list)])) : {};

const textMap = (value: unknown) =>
  isRecord(value)
    ? Object.fromEntries(Object.entries(value).filter((pair): pair is [string, string] => typeof pair[1] === "string"))
    : {};

const fresh = (): Saved => ({
  chapter: startChapter,
  done: [],
  steps: [],
  rewards: [],
  filters: {},
  hiding: [],
  onlyNow: false,
  sorts: {},
});

const load = (): Saved => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    if (!isRecord(parsed)) return fresh();
    return {
      chapter: typeof parsed.chapter === "number" ? parsed.chapter : startChapter,
      done: stringList(parsed.done),
      steps: stringList(parsed.steps),
      rewards: stringList(parsed.rewards),
      filters: listMap(parsed.filters),
      hiding: stringList(parsed.hiding),
      onlyNow: parsed.onlyNow === true,
      sorts: textMap(parsed.sorts),
    };
  } catch {
    return fresh();
  }
};

const persist = (state: Saved) => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {}
};

const all = <T extends HTMLElement = HTMLElement>(selector: string, scope: ParentNode = document) => [
  ...scope.querySelectorAll<T>(selector),
];

const toggled = (list: string[], value: string, on: boolean) =>
  on ? [...list.filter((item) => item !== value), value] : list.filter((item) => item !== value);

export const startGuide = () => {
  let state = load();
  const root = document.documentElement;
  const lockedTitle = document.title;

  const renderGate = () => {
    all("[data-unlock-chapter]").forEach((element) => {
      element.hidden = state.chapter < Number(element.dataset.unlockChapter);
    });
    all("[data-lock-chapter]").forEach((element) => {
      element.hidden = state.chapter >= Number(element.dataset.lockChapter);
    });
    const unlockTitle = root.dataset.unlockTitle;
    if (unlockTitle) {
      document.title = state.chapter >= Number(root.dataset.unlockTitleChapter) ? unlockTitle : lockedTitle;
    }
  };

  const renderTallies = () => {
    all("[data-tally]").forEach((element) => {
      const items = readTally(element.dataset.tally ?? "");
      const open = items.filter((item) => item.chapter <= state.chapter);
      const done = open.filter((item) => state.done.includes(item.id)).length;
      const later = items.length - open.length;
      const kind = tallyKind(element.dataset.tallyWords);
      element.classList.toggle("is-clear", open.length > 0 && done === open.length);
      element.classList.toggle("is-locked", open.length === 0);
      element.querySelectorAll<HTMLElement>("[data-tally-open]").forEach((count) => {
        count.textContent = String(open.length);
      });
      element.querySelectorAll<HTMLElement>("[data-tally-note]").forEach((note) => {
        note.textContent = tallyNote(open.length, done, later, kind);
      });
      element.querySelectorAll<HTMLElement>("[data-tally-sentence]").forEach((sentence) => {
        sentence.textContent = tallySentence(open.length, done, later, kind);
      });
    });
  };

  const renderDone = () => {
    all("[data-done-mark]").forEach((element) => {
      element.classList.toggle("is-done", state.done.includes(element.dataset.doneMark ?? ""));
    });
    all<HTMLInputElement>("[data-done-toggle]").forEach((box) => {
      box.checked = state.done.includes(box.dataset.doneToggle ?? "");
    });
  };

  const renderChapter = () => {
    all<HTMLSelectElement>("[data-chapter-select]").forEach((select) => {
      select.value = String(state.chapter);
      if (select.selectedIndex < 0) select.selectedIndex = 0;
    });
    all<HTMLButtonElement>("[data-chapter-set][aria-pressed]").forEach((button) => {
      button.setAttribute("aria-pressed", String(Number(button.dataset.chapterSet) === state.chapter));
    });
    all("[data-chapter-name]").forEach((element) => {
      element.textContent = chapterName(state.chapter);
    });
  };

  const revealList = (reveal: HTMLElement) => (reveal.dataset.reveal === "steps" ? "steps" : "rewards");

  const renderReveals = () => {
    all<HTMLDetailsElement>("details[data-reveal]").forEach((reveal) => {
      reveal.open = state[revealList(reveal)].includes(reveal.dataset.revealId ?? "");
    });
  };

  const linkedId = location.hash.slice(1);

  const filterName = () => document.querySelector<HTMLElement>("[data-filter]")?.dataset.filter ?? "";

  const hideName = () => document.querySelector<HTMLInputElement>("[data-hide-done]")?.dataset.hideDone ?? "";

  const renderFilters = () => {
    const items = all("[data-facet]");
    const chips = all<HTMLButtonElement>("[data-filter-value]");
    const offered = chips.map((chip) => chip.dataset.filterValue ?? "");
    const picked = (state.filters[filterName()] ?? []).filter((value) => offered.includes(value));
    const hidingDone = state.hiding.includes(hideName());
    const reachable = items.filter((item) => Number(item.dataset.itemChapter) <= state.chapter);
    const kept = reachable.filter((item) => !(hidingDone && state.done.includes(item.dataset.doneMark ?? "")));
    const linked = reachable.filter((item) => item.id !== "" && item.id === linkedId);
    const shown = new Set([
      ...kept.filter((item) => picked.length === 0 || picked.includes(item.dataset.facet ?? "")),
      ...linked,
    ]);

    items.forEach((item) => {
      item.hidden = !shown.has(item);
    });

    chips.forEach((chip) => {
      const value = chip.dataset.filterValue ?? "";
      const count = kept.filter((item) => item.dataset.facet === value).length;
      const pressed = picked.includes(value);
      chip.setAttribute("aria-pressed", String(pressed));
      chip.hidden = count === 0 && !pressed;
      all("[data-filter-count]", chip).forEach((number) => {
        number.textContent = String(count);
      });
    });

    all<HTMLButtonElement>("[data-filter-all]").forEach((button) => {
      button.setAttribute("aria-pressed", String(picked.length === 0));
      all("[data-filter-count]", button).forEach((number) => {
        number.textContent = String(kept.length);
      });
    });

    all<HTMLInputElement>("[data-hide-done]").forEach((box) => {
      box.checked = state.hiding.includes(box.dataset.hideDone ?? "");
    });

    all("[data-filter-group]").forEach((group) => {
      const members = all("[data-facet]", group);
      const open = members.filter((item) => Number(item.dataset.itemChapter) <= state.chapter);
      const visible = members.filter((item) => shown.has(item)).length;
      const locked = Number(group.dataset.groupChapter ?? startChapter) > state.chapter;
      group.hidden = !locked && visible === 0;
      all("[data-shown-count]", group).forEach((count) => {
        const word = count.dataset.shownCount ?? "";
        count.textContent = locked ? plural(members.length, word) : shownLine(visible, open.length, word);
      });
    });

    all("[data-filter-bar]").forEach((bar) => {
      bar.hidden = reachable.length === 0;
    });

    all("[data-filter-empty]").forEach((note) => {
      note.hidden = shown.size > 0 || reachable.length === 0;
    });
  };

  const render = () => {
    renderGate();
    renderTallies();
    renderDone();
    renderChapter();
    renderFilters();
    renderItems(state);
  };

  const renderSaved = () => {
    render();
    renderReveals();
  };

  const focusable = "a[href], summary, input, button";

  const focusUnlocked = (from: Element | null, chapter: number) => {
    if (!(from instanceof HTMLElement) || !from.closest("[hidden]")) return;
    const scope = from.closest("[data-lock-chapter]")?.parentElement;
    const target =
      scope?.querySelector<HTMLElement>("[data-focus-target]") ??
      scope?.querySelector<HTMLElement>("[data-unlock-chapter]:not([hidden]) a") ??
      from.closest("[data-items]")?.querySelector<HTMLElement>("[data-focus-target]") ??
      document
        .querySelector(`[data-facet][data-item-chapter="${chapter}"]:not([hidden])`)
        ?.querySelector<HTMLElement>(focusable) ??
      document.querySelector<HTMLElement>("main");
    target?.focus();
  };

  const setChapter = (chapter: number) => {
    const active = document.activeElement;
    state.chapter = chapter;
    persist(state);
    render();
    focusUnlocked(active, chapter);
  };

  const setFilter = (values: string[]) => {
    state.filters[filterName()] = values;
    persist(state);
    renderFilters();
  };

  all<HTMLSelectElement>("[data-chapter-select]").forEach((select) => {
    select.addEventListener("change", () => setChapter(Number(select.value)));
  });

  all<HTMLButtonElement>("[data-chapter-set]").forEach((button) => {
    button.addEventListener("click", () => setChapter(Number(button.dataset.chapterSet)));
  });

  all<HTMLInputElement>("[data-done-toggle]").forEach((box) => {
    box.addEventListener("change", () => {
      state.done = toggled(state.done, box.dataset.doneToggle ?? "", box.checked);
      persist(state);
      render();
      if (!box.closest("[hidden]")) return;
      const group = box.closest<HTMLElement>("[data-filter-group]");
      const next = group ? all(focusable, group).find((element) => !element.closest("[hidden]")) : undefined;
      (next ?? document.querySelector<HTMLElement>("[data-hide-done]"))?.focus();
    });
  });

  all<HTMLButtonElement>("[data-filter-value]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const value = chip.dataset.filterValue ?? "";
      const picked = state.filters[filterName()] ?? [];
      setFilter(toggled(picked, value, !picked.includes(value)));
      if (chip.hidden) document.querySelector<HTMLElement>("[data-filter-all]")?.focus();
    });
  });

  all<HTMLButtonElement>("[data-filter-all]").forEach((button) => {
    button.addEventListener("click", () => setFilter([]));
  });

  all<HTMLInputElement>("[data-hide-done]").forEach((box) => {
    box.addEventListener("change", () => {
      state.hiding = toggled(state.hiding, box.dataset.hideDone ?? "", box.checked);
      persist(state);
      renderFilters();
    });
  });

  all<HTMLButtonElement>("[data-filter-reset]").forEach((button) => {
    button.addEventListener("click", () => {
      state.hiding = toggled(state.hiding, hideName(), false);
      setFilter([]);
      document.querySelector<HTMLElement>("[data-filter-all], [data-hide-done]")?.focus();
    });
  });

  all<HTMLDetailsElement>("details[data-reveal]").forEach((reveal) => {
    reveal.addEventListener("toggle", () => {
      const list = revealList(reveal);
      const id = reveal.dataset.revealId ?? "";
      if (reveal.open === state[list].includes(id)) return;
      state[list] = toggled(state[list], id, reveal.open);
      persist(state);
    });
  });

  const updateItems = (change: () => void) => {
    change();
    persist(state);
    renderItems(state);
  };

  const itemActions = {
    sort: (board: string, key: string) =>
      updateItems(() => {
        state.sorts[board] = key;
      }),
    group: (board: string, value: string | null) =>
      updateItems(() => {
        state.filters[itemsFilterName(board)] = value === null ? [] : [value];
      }),
    onlyNow: (on: boolean) =>
      updateItems(() => {
        state.onlyNow = on;
      }),
  };

  bindItems(itemActions);

  const linked = linkedView(document.querySelector<HTMLElement>("[data-items]")?.dataset.items);
  if (linked.board && linked.sort) state.sorts[linked.board] = linked.sort;
  if (linked.board && linked.group) state.filters[itemsFilterName(linked.board)] = [linked.group];
  if (linked.board && linked.onlyNow !== null) state.onlyNow = linked.onlyNow;

  const reload = () => {
    state = load();
    renderSaved();
  };

  window.addEventListener("storage", (event) => {
    if (event.key === storageKey) reload();
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) reload();
  });

  root.classList.add("has-guide");
  renderSaved();
  all("[data-facet]")
    .find((item) => item.id !== "" && item.id === linkedId)
    ?.scrollIntoView();
  openLinkedItem(itemActions);
};
