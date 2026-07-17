function createFooter(options) {
  var brandName = options.brandName || "Reanty";
  var brandDesc = options.brandDesc || "";
  var socialLinks = options.socialLinks || [];
  var columns = options.columns || [];
  var office = options.office || {};
  var newsletter = options.newsletter || {};
  var bottom = options.bottom || {};

  var socialIcons = {
    linkedin:
      '<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>',
    facebook:
      '<path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>',
    twitter:
      '<path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.599 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>',
  };

  var socialsHTML = socialLinks
    .map(function (s) {
      var path = socialIcons[s.icon] || "";
      return (
        '<a class="footer__social" href="' +
        (s.href || "#") +
        '" aria-label="' +
        (s.label || "") +
        '">' +
          '<svg class="footer__social-icon" fill="currentColor" viewBox="0 0 24 24">' +
            path +
          "</svg>" +
        "</a>"
      );
    })
    .join("");

  var columnsHTML = columns
    .map(function (col) {
      var linksHTML = col.links
        .map(function (link) {
          return '<li><a class="footer__link" href="' + (link.href || "#") + '">' + link.label + "</a></li>";
        })
        .join("");
      return (
        '<div class="footer__col">' +
          '<h4 class="footer__col-title">' + col.title + "</h4>" +
          '<ul class="footer__links">' +
            linksHTML +
          "</ul>" +
        "</div>"
      );
    })
    .join("");

  return (
    '<footer class="footer">' +
      '<div class="footer__inner">' +

        '<div class="footer__top">' +

          '<div class="footer__brand">' +
            '<div class="footer__logo-row">' +
              '<div class="footer__logo-icon">' +
                '<svg class="footer__house-icon" fill="currentColor" viewBox="0 0 24 24">' +
                  '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path>' +
                "</svg>" +
              "</div>" +
              '<span class="footer__logo-text">' +
                brandName +
                '<span class="footer__logo-dot">.</span>' +
              "</span>" +
            "</div>" +
            '<p class="footer__brand-desc">' + brandDesc + "</p>" +
            '<div class="footer__socials">' +
              socialsHTML +
            "</div>" +
          "</div>" +

          columnsHTML +

          '<div class="footer__col footer__col--office">' +

            '<div class="footer__office">' +
              '<h4 class="footer__col-title">' + (office.title || "Head Office") + "</h4>" +
              '<p class="footer__office-addr">' + (office.address || "") + "</p>" +
            "</div>" +

            '<div class="footer__newsletter">' +
              '<h4 class="footer__col-title">' + (newsletter.title || "News letter") + "</h4>" +
              '<div class="footer__newsletter-row">' +
                '<input class="footer__newsletter-input" type="email" placeholder="' + (newsletter.placeholder || "Enter your email address") + '">' +
                '<button class="footer__newsletter-btn" aria-label="Subscribe">' +
                  '<svg class="footer__newsletter-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                    '<path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path>' +
                  "</svg>" +
                "</button>" +
              "</div>" +
            "</div>" +

          "</div>" +

        "</div>" +

        '<div class="footer__bottom">' +
          '<div class="footer__bottom-left">' +
            '<a class="footer__bottom-link" href="mailto:' + (bottom.email || "") + '">' + (bottom.email || "") + "</a>" +
            '<a class="footer__bottom-link" href="tel:' + (bottom.phone || "").replace(/[^0-9]/g, "") + '">' + (bottom.phone || "") + "</a>" +
          "</div>" +
          '<div class="footer__bottom-right">' +
            (bottom.copyright || "") +
          "</div>" +
        "</div>" +

      "</div>" +

      '<div class="footer__accent"></div>' +
    "</footer>"
  );
}