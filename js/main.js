(function () {
  var app = document.getElementById("app");
  if (!app) return;

  var commercialHTML = createCommercialSection({
    heading: "Commercial real estate and office",
    subheading:
      "Work with Renting brokers who help you to get started with smart tools to.",
    cards: [
      {
        icon: "./images/icons/noun_buyer_427240.svg",
        title: "Buyer Guides",
        desc: "Nurture valuable leads into customers, and turn one time.",
        highlighted: false,
      },
      {
        icon: "./images/icons/noun_seller_3414715.svg",
        title: "Renter Guides",
        desc: "Build brand awareness on the top social media networks.",
        highlighted: true,
      },
      {
        icon: "./images/icons/noun_rent_3302615.svg",
        title: "Seller Guides",
        desc: "Get professionally-written content that attracts qualified.",
        highlighted: false,
      },
    ],
  });

  var dreamLivingHTML = createDreamLivingSection({
    heading: "Dream living Spaces setting New Build",
    description:
      "SeaWire Web is a wireframe kit that has more than 15 popular categories and more than 200 screens",
    items: [
      {
        icon: "./images/icons/clarity_home-line.svg",
        title: "The perfect Rsidencye",
        desc: "Take a deep dive and browse origin neighborhood photos.",
        highlighted: false,
      },
      {
        icon: "./images/icons/clarity_user-outline-alerted.svg",
        title: "Global Arhitect Experts",
        desc: "Take a deep dive and browse origin neighborhood photos.",
        highlighted: true,
      },
      {
        icon: "./images/icons/fluent_globe-location-24-regular.svg",
        title: "Built-in a storage capable",
        desc: "Take a deep dive and browse origin neighborhood photos.",
        highlighted: false,
      },
    ],
  });

  var todaySellsHTML = createTodaySellsSection({
    heading: "Today sells properties",
    description:
      "SeaWire Web is a wireframe kit that has more than 15 popular categories and more than 200 screens",
    listItems: todaySellsItems,
  });

  var servicesHTML = createServicesSection({
    heading: "Services provide for you",
    subheading:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.",
    services: servicesData,
  });

  var featuredHTML = createFeaturedPropertySection({
    heading: "Featured Property",
    description:
      "Find your suitable house here and stay safe and relaxe with pleasure",
    tabs: ["Appartment", "Vila", "Land"],
    activeTab: "Appartment",
  });

  var staticCardsHTML = staticArticles.map(createCard).join("");
  var articlesHTML =
    '<section class="section">' +
    '<div class="card-grid">' +
    staticCardsHTML +
    "</div>" +
    '<div style = "margin-top: 40px; display: flex; justify-content: center">' +
    '<button style="border: 1px solid #FF5A3C; font-family: Nunito; font-weight: 600; font-size: 16px; text-align: center; color: #FF5A3C; padding: 12px 28px; background: transparent; cursor: pointer;">' +
    "Explore Property" +
    "</button>" +
    "</div>" +
    "</section>";

  var propertyShowcaseHTML = createPropertyShowcase({
    image: "./images/image_1.jpg",
    price: "$ 4,000",
    address: "242 Metric way",
    unitNo: "9A",
    amenities: [
      { icon: "./images/icons/bed_rooms.svg", value: "2" },
      { icon: "./images/icons/swimming_pool.svg", value: "2" },
      { icon: "./images/icons/copywriting_content.svg", value: "500sqf" },
    ],
  });

  var testimonialsHTML = createTestimonialsSection({
    heading: "What our customers are saying",
    description:
      "We make sure you have a fine distance with the sickness. We make you never lose hope.",
    testimonials: [
      {
        quote:
          "We make sure you have a fine distance with the sickness. We make you never lose hope. We make sure you have with the sickness.",
        name: "Yunus Seyhan",
        role: "Postgraduate Student",
        rating: 5,
      },
    ],
  });

  var statsHTML = createStatsSection({
    headingLine1: "We build more projects",
    headingLine2: "successful",
    locations: [
      { city: "San Francisco, California", btnText: "See more" },
      { city: "Washington DC", btnText: "See more" },
      { city: "Chicago", btnText: "See more" },
    ],
    newsletterPlaceholder: "Enter your email here",
    newsletterBtn: "Subscribe",
  });

  var blogHTML = createBlogSection({
    heading: "From our blog",
    description:
      "Find your suitable house here and stay safe and relaxe with pleasure",
    posts: blogs,
    btnText: "Read All",
  });

  var ctaContactHTML = createCTAContactSection({
    label: "Contact with us",
    heading: "Looking For To Buy A Property?",
    description:
      "Browse our property listing and find your best and suitable home or house for sale, rent and buying. It's so easy and fast.",
    features: [
      "Archit ecto beatae vitae dicta sunt",
      "Largest global RealEstate market",
      "Nor again is there anyone",
    ],
    formTitle: "Contact Us",
    formNameLabel: "Name",
    formNamePlaceholder: "Enter your name",
    formEmailLabel: "Email",
    formEmailPlaceholder: "Enter your email",
    formMessageLabel: "Message",
    formMessagePlaceholder: "Enter your message",
    formBtnText: "Send",
  });

  var footerHTML = createFooter({
    brandName: "Reanty",
    brandDesc: "With over 1 million homes for sale available on the website.",
    socialLinks: [
      { icon: "linkedin", href: "#", label: "LinkedIn" },
      { icon: "facebook", href: "#", label: "Facebook" },
      { icon: "twitter", href: "#", label: "Twitter" },
    ],
    columns: [
      {
        title: "Company",
        links: [
          { label: "About", href: "#" },
          { label: "Careers", href: "#" },
          { label: "Mobile", href: "#" },
          { label: "Blog", href: "#" },
          { label: "How we work?", href: "#" },
        ],
      },
      {
        title: "Contact",
        links: [
          { label: "Help/FAQ", href: "#" },
          { label: "Press", href: "#" },
          { label: "Affiliates", href: "#" },
          { label: "Propert owners", href: "#" },
          { label: "Partners", href: "#" },
        ],
      },
      {
        title: "More",
        links: [
          { label: "Land fees", href: "#" },
          { label: "Property", href: "#" },
          { label: "Law tips", href: "#" },
          { label: "Nadges", href: "#" },
          { label: "Privacy", href: "#" },
        ],
      },
    ],
    office: {
      title: "Head Office",
      address:
        "Xiliams Corner Wine © 2017, 1112 A Market St\n# Ste 822, Charlottesville, CA 45565",
    },
    newsletter: {
      title: "News letter",
      placeholder: "Enter your email address",
    },
    bottom: {
      email: "email@gmail.com",
      phone: "(123) 456-7890",
      copyright: "© 2021 Azyman Megha All rights reserved.",
    },
  });

  app.innerHTML =
    '\
    <main class="container">\
      ' +
    commercialHTML +
    "\
      " +
    dreamLivingHTML +
    "\
      " +
    todaySellsHTML +
    "\
      " +
    servicesHTML +
    "\
      " +
    featuredHTML +
    "\
      " +
    articlesHTML +
    "\
      " +
    propertyShowcaseHTML +
    "\
      " +
    testimonialsHTML +
    "\
      " +
    statsHTML +
    "\
      " +
    blogHTML +
    "\
      " +
    ctaContactHTML +
    "\
    </main>\
    " +
    footerHTML;

  renderCards(document.getElementById("jsCardGrid"), dynamicArticles);

  initScrollReveal();
})();

function initScrollReveal() {
  var reveals = document.querySelectorAll(
    ".anim-reveal, .anim-reveal--left, .anim-reveal--right, .anim-reveal--scale",
  );

  if (!reveals.length || !("IntersectionObserver" in window)) {
    if (reveals.length) {
      reveals.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
  );

  reveals.forEach(function (el) {
    observer.observe(el);
  });
}