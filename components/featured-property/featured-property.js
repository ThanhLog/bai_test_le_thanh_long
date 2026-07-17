function createFeaturedPropertySection(options) {
  var tabs = options.tabs || ["Appartment", "Vila", "Land"];
  var activeTab = options.activeTab || "Appartment";

  var tabsHTML = tabs
    .map(function (tab) {
      var cls =
        tab === activeTab
          ? "featured-property__tab featured-property__tab--active"
          : "featured-property__tab";
      return '<li class="' + cls + '">' + tab + "</li>";
    })
    .join("\n");

  return (
    '\
    <section class="featured-property">\
      <div class="featured-property__header">\
        <div>\
          <h2 class="featured-property__heading">' +
    (options.heading || "Featured Property") +
    '</h2>\
          <p class="featured-property__desc">' +
    (options.description ||
      "Find your suitable house here and stay safe and relaxe with pleasure") +
    '</p>\
        </div>\
        <ul class="featured-property__tabs">\
          ' +
    tabsHTML +
    "\
        </ul>\
      </div>\
    </section> \
  "
  );
}