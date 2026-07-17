function createCommercialSection(options) {
  var cards = options.cards || [];

  var cardsHTML = cards.map(function (card) {
    var cardClass = card.highlighted ? 'feature-card feature-card--highlighted' : 'feature-card';
    var titleColor = card.highlighted ? 'color:#fff;' : '';
    var descColor = card.highlighted ? 'color:white;' : 'color:#899AA2;';
    return '\
      <div class="' + cardClass + '">\
        <div class="feature-card__icon-box">\
          <i data-icon="' + card.icon + '"></i>\
        </div>\
        <h3 class="feature-card__title" style="' + titleColor + '">' + card.title + '</h3>\
        <p class="feature-card__desc" style="' + descColor + '">' + card.desc + '</p>\
      </div>';
  }).join('\n');

  return '\
    <section class="commercial">\
      <h2 class="commercial__heading">' + (options.heading || 'Commercial real estate and office') + '</h2>\
      <p class="commercial__subheading">' + (options.subheading || 'Work with Renting brokers who help you to get started with smart tools to.') + '</p>\
      <div class="commercial__cards">\
        ' + cardsHTML + '\
      </div>\
    </section>';
}