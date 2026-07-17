function createHouseSlider(options) {
  var houses = options.houses || ['House 1', 'House 2', 'House 3'];
  var current = options.current || 1;

  var thumbsHTML = houses.map(function (name, i) {
    var sizeClass = i === 0 ? 'house-slider__thumb--lg' : 'house-slider__thumb--sm';
    return '\
      <div class="house-slider__thumb ' + sizeClass + '">\
        <p class="house-slider__thumb-text">' + name + '</p>\
      </div>';
  }).join('\n');

  var counterHTML = houses.map(function (_, i) {
    var num = i + 1;
    var cls = num === current
      ? 'house-slider__counter--active'
      : 'house-slider__counter--inactive';
    return '<p class="' + cls + '">' + num + '</p>';
  }).join('\n');

  return '\
    <div class="house-slider">\
      <div class="house-slider__thumbs">\
        ' + thumbsHTML + '\
      </div>\
      <div class="house-slider__progress">\
        <div class="house-slider__progress-fill"></div>\
      </div>\
      <div class="house-slider__counter">\
        ' + counterHTML + '\
      </div>\
    </div>';
}