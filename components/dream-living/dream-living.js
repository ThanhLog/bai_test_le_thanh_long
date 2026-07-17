function createDreamLivingSection(options) {
  var items = options.items || [];

  var itemsHTML = items.map(function (item) {
    var itemClass = item.highlighted ? 'info-item info-item--highlighted' : 'info-item';
    return '\
      <div class="' + itemClass + '">\
        <i data-icon="' + item.icon + '"></i>\
        <div>\
          <h3 class="info-item__title">' + item.title + '</h3>\
          <p class="info-item__desc">' + item.desc + '</p>\
        </div>\
      </div>';
  }).join('\n');

  return '\
    <section class="dream-living">\
      <div class="dream-living__image-col">\
        <div class="dream-living__image-main">\
          <div class="dream-living__rating-badge">\
            <i data-icon="./images/icons/star_1.svg"></i>\
            <p class="dream-living__rating-text">5 Star Rating</p>\
          </div>\
          <div class="dream-living__image-shadow"></div>\
        </div>\
      </div>\
      <div class="dream-living__content-col">\
        <h2 class="dream-living__heading">' + (options.heading || 'Dream living Spaces setting New Build') + '</h2>\
        <p class="dream-living__desc">' + (options.description || 'SeaWire Web is a wireframe kit that has more than 15 popular categories and more than 200 screens') + '</p>\
        <div class="dream-living__items">\
          ' + itemsHTML + '\
        </div>\
      </div>\
    </section>';
}