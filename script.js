(() => {
  const floating = document.getElementById("floatingBuy");
  if (!floating) return;

  const toggle = () => {
    floating.classList.toggle("is-visible", window.scrollY > 520);
  };

  toggle();
  window.addEventListener("scroll", toggle, { passive: true });
})();
