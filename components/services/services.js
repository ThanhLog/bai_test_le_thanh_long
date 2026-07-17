function createServicesSection(options) {
  var services = options.services || [];

  var cardsHTML = services.map(function (svc) {
    return '\
      <div class="service-card">\
        <div class="service-card__icon-box">\
          <i data-icon="' + svc.icon + '"></i>\
        </div>\
        <h4 class="service-card__title">' + svc.title + '</h4>\
        <p class="service-card__desc">' + svc.desc + '</p>\
        <button class="service-card__btn">\
          <span class="service-card__btn-text">Learn more</span>\
          <i data-icon="./images/icons/arrow_line_right.svg" style="width:48px;height:48px;"></i>\
        </button>\
      </div>';
  }).join('\n');

  return '\
    <section class="services">\
      <h2 class="services__heading">' + (options.heading || 'Services provide for you') + '</h2>\
      <p class="services__subheading">' + (options.subheading || 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.') + '</p>\
      <div class="services__grid-wrapper">\
        <div class="services__grid">\
          ' + cardsHTML + '\
        </div>\
      </div>\
    </section>';
}