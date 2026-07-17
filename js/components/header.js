function createTopbar({ email, address, socialIcons }) {
  const socialHTML = socialIcons
    .map(function (icon) {
      return '<i class="icon" id="' + icon.id + '" data-icon="' + icon.src + '" data-width="20px" data-height="20px"></i>';
    })
    .join('\n          ');

  return '\
    <div class="topbar">\
      <div class="topbar__contact">\
        <div class="topbar__contact-item">\
          <i class="icon" id="mail-icon" data-icon="./images/icons/mail.svg" data-width="20px" data-height="20px"></i>\
          <p>' + email + '</p>\
        </div>\
        <div class="topbar__contact-item">\
          <i class="icon" id="location-icon" data-icon="./images/icons/location.svg" data-width="20px" data-height="20px"></i>\
          <p>' + address + '</p>\
        </div>\
      </div>\
      <div class="topbar__social">\
        ' + socialHTML + '\
      </div>\
    </div>';
}


function createNavbar({ logoSrc, navItems, loginText, signupText, activeItem }) {
  var navHTML = navItems
    .map(function (item) {
      var isActive = item.id === activeItem;
      var activeClass = isActive ? ' class="active"' : '';
      return '<p id="' + item.id + '"' + activeClass + '>' + item.label + '</p>';
    })
    .join('\n            ');

  return '\
    <div class="navbar">\
      <img src="' + logoSrc + '" alt="logo" class="navbar__logo">\
      <div class="navbar__menu">\
        <div class="navbar__links">\
          ' + navHTML + '\
        </div>\
        <div class="navbar__actions">\
          <button class="btn-login">' + loginText + '</button>\
          <button class="btn-signup">' + signupText + '</button>\
        </div>\
      </div>\
    </div>';
}

function createHeader(options) {
  return '\
    <header>\
      ' + createTopbar(options) + '\
      ' + createNavbar(options) + '\
    </header>';
}
