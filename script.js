document.addEventListener("DOMContentLoaded", () => {
  // スクロールしたときにカードをふわっと表示
  const items = document.querySelectorAll(".card-item, .scene-box, .price-card");
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(item => {
    item.classList.add("reveal");
    observer.observe(item);
  });

  // BASEへの購入リンクは新しいタブで開く
  document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.addEventListener("click", () => {
      if (typeof gtag === "function") {
        gtag("event", "purchase_link_click", { link_text: link.textContent.trim() });
      }
    });
  });
});
