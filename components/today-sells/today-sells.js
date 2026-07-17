function createTodaySellsSection(options) {
  var listItems = options.listItems || [];
  var listHTML = listItems.map(function (text) {
    return '<li><p>' + text + '</p></li>';
  }).join('\n');

  return '\
    <section class="today-sells">\
      <div class="today-sells__layout">\
        <div class="today-sells__content">\
          <div>\
            <div class="today-sells__label-row">\
              <i data-icon="./images/icons/setting.svg"></i>\
              <p class="today-sells__label">About home</p>\
            </div>\
            <h2 class="today-sells__heading">' + (options.heading || 'Today sells properties') + '</h2>\
            <p class="today-sells__desc">' + (options.description || 'SeaWire Web is a wireframe kit that has more than 15 popular categories and more than 200 screens') + '</p>\
            <ul class="today-sells__list">\
              ' + listHTML + '\
            </ul>\
          </div>\
          ' + createHouseSlider({ houses: ['House 1', 'House 2', 'House 3'], current: 1 }) + '\
        </div>\
        <div class="today-sells__gallery">\
          <div class="today-sells__gallery-item--tall"></div>\
          <div class="today-sells__gallery-item"></div>\
          <div class="today-sells__gallery-item"></div>\
        </div>\
      </div>\
    </section>';
}