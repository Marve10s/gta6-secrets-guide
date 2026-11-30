const plainClick = (event: MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

export const startMaps = (signal: AbortSignal) => {
  const box = document.querySelector<HTMLDialogElement>("[data-map-box]");
  const scroller = box?.querySelector<HTMLElement>("[data-map-box-scroll]");
  const sheet = box?.querySelector<HTMLElement>("[data-map-box-sheet]");
  if (!box || !scroller || !sheet) return;

  const title = box.querySelector<HTMLElement>("[data-map-box-title]");
  const zoom = box.querySelector<HTMLButtonElement>("[data-map-box-zoom]");
  const pin = box.querySelector<HTMLElement>(".map-pin");
  let spot = { x: 0.5, y: 0.5 };

  const centre = () => {
    scroller.scrollTo({
      left: spot.x * sheet.offsetWidth - scroller.clientWidth / 2,
      top: spot.y * sheet.offsetHeight - scroller.clientHeight / 2,
      behavior: "instant",
    });
  };

  const setView = (whole: boolean) => {
    box.dataset.view = whole ? "whole" : "close";
    zoom?.setAttribute("aria-pressed", String(whole));
    centre();
  };

  document.addEventListener(
    "click",
    (event) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-map-open]") : null;
      if (!link || !plainClick(event)) return;
      event.preventDefault();
      spot = { x: Number(link.dataset.x), y: Number(link.dataset.y) };
      sheet.style.setProperty("--x", String(spot.x));
      sheet.style.setProperty("--y", String(spot.y));
      pin?.classList.toggle("is-approximate", link.dataset.approximate !== undefined);
      if (title) title.textContent = link.dataset.label ?? "";
      box.showModal();
      setView(false);
    },
    { capture: true, signal },
  );

  zoom?.addEventListener("click", () => setView(box.dataset.view !== "whole"));

  box.querySelectorAll<HTMLButtonElement>("[data-map-box-close]").forEach((button) => {
    button.addEventListener("click", () => box.close());
  });

  box.addEventListener("click", (event) => {
    if (event.target === box) box.close();
  });

  window.addEventListener(
    "resize",
    () => {
      if (box.open) centre();
    },
    { signal },
  );
};
