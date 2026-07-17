function createBlogSection(options) {
  var heading = options.heading || "From our blog";
  var description = options.description || "";
  var posts = options.posts || [];
  var btnText = options.btnText || "Read All";

  var postsHTML = posts
    .map(function (post, index) {
      var extraClass = index === 0 ? " blog-card--highlighted" : "";

      return (
        '<article class="blog-card' + extraClass + '">' +

          '<div class="blog-card__thumb"></div>' +

          '<div class="blog-card__body">' +

            '<div class="blog-card__tag-row">' +
              '<svg class="blog-card__icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                '<path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>' +
              "</svg>" +
              '<span class="blog-card__tag">' + (post.tag || "") + "</span>" +
            "</div>" +

            '<h3 class="blog-card__title">' + post.title + "</h3>" +

            '<p class="blog-card__subtitle">' + post.subTitle + "</p>" +

            '<div class="blog-card__footer">' +

              '<div class="blog-card__meta-item">' +
                '<svg class="blog-card__icon-xs" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                  '<path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>' +
                "</svg>" +
                '<span>' + post.createAt + "</span>" +
              "</div>" +

              '<div class="blog-card__meta-item">' +
                '<svg class="blog-card__icon-xs" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                  '<path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>' +
                "</svg>" +
                '<span>By <span class="blog-card__author-name">' + post.createBy.replace("By ", "") + "</span></span>" +
              "</div>" +

            "</div>" +
          "</div>" +
        "</article>"
      );
    })
    .join("");

  return (
    '<section class="blog">' +
      '<div class="blog__container">' +

        '<header class="blog__header">' +
          '<h2 class="blog__heading">' + heading + "</h2>" +
          (description ? '<p class="blog__description">' + description + "</p>" : "") +
        "</header>" +

        '<div class="blog__grid">' +
          postsHTML +
        "</div>" +

        '<div class="blog__footer">' +
          '<button class="blog__btn">' + btnText + "</button>" +
        "</div>" +

      "</div>" +
    "</section>"
  );
}