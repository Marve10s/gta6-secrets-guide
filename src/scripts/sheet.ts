const plainClick = (event: MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

const shownId = () => new URLSearchParams(location.search).get("show");

const address = (id: string | null) => {
  const url = new URL(location.href);
  if (id) url.searchParams.set("show", id);
  else url.searchParams.delete("show");
  if (id) url.hash = "";
  return url;
};

const savedState = () => {
  const state: unknown = history.state;
  return isRecord(state) ? state : {};
};

const pushedBySheet = () => savedState().sheet === true;

const stateWithSheet = () => ({ ...savedState(), sheet: true });

const stateWithoutSheet = () => {
  const state = { ...savedState() };
  delete state.sheet;
  return Object.keys(state).length > 0 ? state : null;
};

export const startSheet = (signal: AbortSignal) => {
  const sheet = document.querySelector<HTMLDialogElement>("[data-sheet]");
  const body = sheet?.querySelector<HTMLElement>("[data-sheet-body]");
  if (!sheet || !body) return;

  const page = location.pathname;
  let addressId = shownId();
  let leaving = false;

  const load = async (id: string) => {
    const response = await fetch(`/peek/${encodeURIComponent(id)}/`, { signal }).catch(() => null);
    if (!response?.ok) return false;
    body.innerHTML = await response.text();
    if (!sheet.open) sheet.showModal();
    body.scrollTop = 0;
    document.dispatchEvent(new CustomEvent("guide:refresh"));
    [...body.querySelectorAll<HTMLElement>("[data-focus-target]")]
      .find((target) => !target.closest("[hidden]"))
      ?.focus({ preventScroll: true });
    return true;
  };

  const open = async (id: string, fallback: string | null) => {
    const loaded = await load(id);
    if (!loaded) {
      if (fallback && !signal.aborted) location.assign(fallback);
      return;
    }
    if (pushedBySheet()) history.replaceState(stateWithSheet(), "", address(id));
    else history.pushState(stateWithSheet(), "", address(id));
    addressId = id;
  };

  document.addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element) || !plainClick(event)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.matches("[data-map-open]")) return;
      const id = link.dataset.peek;
      if (id) {
        event.preventDefault();
        void open(id, link.href);
        return;
      }
      if (!sheet.open || !sheet.contains(link) || link.target === "_blank") return;
      if (new URL(link.href).pathname === page) link.dataset.astroReload = "";
      leaving = true;
      history.replaceState(stateWithoutSheet(), "", address(null));
      addressId = null;
      sheet.close();
    },
    { capture: true, signal },
  );

  sheet.addEventListener("click", (event) => {
    const target = event.target;
    if (target === sheet || (target instanceof Element && target.closest("[data-sheet-close]"))) sheet.close();
  });

  sheet.addEventListener("close", () => {
    body.replaceChildren();
    const left = leaving;
    leaving = false;
    if (left || !shownId()) return;
    if (pushedBySheet()) {
      history.back();
      return;
    }
    history.replaceState(stateWithoutSheet(), "", address(null));
    addressId = null;
  });

  document.addEventListener(
    "sheet:popstate",
    (event) => {
      if (location.pathname !== page) return;
      const id = shownId();
      if (id === addressId) return;
      addressId = id;
      event.preventDefault();
      if (id) void load(id);
      else if (sheet.open) sheet.close();
    },
    { signal },
  );

  document.addEventListener(
    "sheet:open",
    (event) => {
      if (event instanceof CustomEvent && typeof event.detail === "string") void open(event.detail, null);
    },
    { signal },
  );

  if (addressId) void load(addressId);
};
