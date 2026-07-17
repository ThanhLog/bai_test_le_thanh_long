
(function () {
  /**
   * @param {HTMLElement} el - Element đích
   * @param {string} iconPath - Đường dẫn file SVG
   */
  async function loadIcon(el, iconPath) {
    try {
      const res = await fetch(iconPath);
      if (!res.ok) throw new Error(`Không load được icon: ${iconPath}`);

      let svgText = await res.text();

      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
      const svgEl = svgDoc.querySelector('svg');

      if (!svgEl) {
        console.warn(`File không phải SVG hợp lệ: ${iconPath}`);
        return;
      }

      if (el.id) svgEl.setAttribute('id', el.id);
      if (el.dataset.width) svgEl.setAttribute('width', el.dataset.width);
      if (el.dataset.height) svgEl.setAttribute('height', el.dataset.height);

      const originalClass = el.className;
      if (originalClass) {
        svgEl.classList.add(...originalClass.split(' ').filter(Boolean));
      }

      el.replaceWith(svgEl);
    } catch (err) {
      console.error('Icon loader error:', err);
    }
  }

  function loadAllIcons() {
    const icons = document.querySelectorAll('[data-icon]');
    icons.forEach(function (el) {
      const iconPath = el.dataset.icon;
      if (iconPath) {
        loadIcon(el, iconPath);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAllIcons);
  } else {
    loadAllIcons();
  }
})();
