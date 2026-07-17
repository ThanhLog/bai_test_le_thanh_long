function createHeroBanner(options) {
  return (
    '\
    <section class="hero">\
      <div class="hero__inner">\
        <div class="hero__content">\
          <div class="hero__heading-wrapper">\
            <h1 class="hero__heading">' +
    (options.heading || "Find the best Real Estate on your country.") +
    '</h1>\
            <div class="hero__heading-decor">\
              <i data-icon="./images/icons/line.svg"></i>\
            </div>\
          </div>\
          <p class="hero__desc">' +
    (options.description ||
      "With over 1 million homes for sale available on the website, Renting can match you with a house.") +
    '</p>\
          <button class="hero__btn">\
            <span>' +
    (options.btnText || "Start membership") +
    '</span>\
            <i data-icon="./images/icons/arrow_right.svg"></i>\
          </button>\
        </div>\
        <div class="hero__image-area">\
          <div class="hero__image-bg"></div>\
          <div class="hero__image-overlay">\
            <div class="hero__how-works">\
              <span>How it works</span>\
              <i data-icon="./images/icons/play.svg"></i>\
            </div>\
          </div>\
          <div class="hero__image-overlay">\
            <div class="hero__stat-card">\
              <i data-icon="./images/icons/increase_1.svg"></i>\
              <p class="hero__stat-amount">$7454.21</p>\
              <p class="hero__stat-label">Revenue</p>\
            </div>\
          </div>\
        </div>\
      </div>\
      <div style="padding: 0 0 0 70px">\
      ' +
    createHouseSlider({
      houses: ["House 1", "House 2", "House 3"],
      current: 1,
    }) +
    "\
      </div>\
      </section > "
  );
}