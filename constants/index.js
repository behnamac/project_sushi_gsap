// Navigation links - will be handled by i18n
const getNavLinks = (t) => [
  {
    id: "cocktails",
    title: t("navigation.cocktails"),
  },
  {
    id: "about",
    title: t("navigation.about"),
  },
  {
    id: "work",
    title: t("navigation.art"),
  },
  {
    id: "contact",
    title: t("navigation.contact"),
  },
];

// Cocktail lists - will be handled by i18n
const getCocktailLists = (t) => [
  {
    name: t("cocktails.items.chapel_hill.name"),
    country: "AU",
    detail: t("cocktails.items.chapel_hill.detail"),
    price: t("cocktails.items.chapel_hill.price"),
  },
  {
    name: t("cocktails.items.caten_malbee.name"),
    country: "AU",
    detail: t("cocktails.items.caten_malbee.detail"),
    price: t("cocktails.items.caten_malbee.price"),
  },
  {
    name: t("cocktails.items.rhino_pale.name"),
    country: "CA",
    detail: t("cocktails.items.rhino_pale.detail"),
    price: t("cocktails.items.rhino_pale.price"),
  },
  {
    name: t("cocktails.items.irish_guinness.name"),
    country: "IE",
    detail: t("cocktails.items.irish_guinness.detail"),
    price: t("cocktails.items.irish_guinness.price"),
  },
];

// Mocktail lists - will be handled by i18n
const getMocktailLists = (t) => [
  {
    name: t("cocktails.mocktails.tropical_bloom.name"),
    country: "US",
    detail: t("cocktails.mocktails.tropical_bloom.detail"),
    price: t("cocktails.mocktails.tropical_bloom.price"),
  },
  {
    name: t("cocktails.mocktails.passionfruit_mint.name"),
    country: "US",
    detail: t("cocktails.mocktails.passionfruit_mint.detail"),
    price: t("cocktails.mocktails.passionfruit_mint.price"),
  },
  {
    name: t("cocktails.mocktails.citrus_glow.name"),
    country: "CA",
    detail: t("cocktails.mocktails.citrus_glow.detail"),
    price: t("cocktails.mocktails.citrus_glow.price"),
  },
  {
    name: t("cocktails.mocktails.lavender_fizz.name"),
    country: "IE",
    detail: t("cocktails.mocktails.lavender_fizz.detail"),
    price: t("cocktails.mocktails.lavender_fizz.price"),
  },
];

const profileLists = [
  {
    imgPath: "/images/profile1.png",
  },
  {
    imgPath: "/images/profile2.png",
  },
  {
    imgPath: "/images/profile3.png",
  },
  {
    imgPath: "/images/profile4.png",
  },
];

// Feature lists - will be handled by i18n
const getFeatureLists = (t) => [
  t("features.balanced"),
  t("features.garnished"),
  t("features.ice_cold"),
  t("features.expertly"),
];

const getGoodLists = (t) => [
  t("good_points.ingredients"),
  t("good_points.techniques"),
  t("good_points.artistry"),
  t("good_points.flavors"),
];

// Store info - will be handled by i18n
const getStoreInfo = (t) => ({
  heading: t("contact.title"),
  address: t("contact.address"),
  contact: {
    phone: t("contact.phone"),
    email: t("contact.email"),
  },
});

const getOpeningHours = (t) => [
  {
    day: t("contact.opening_hours.mon_thu"),
    time: t("contact.opening_hours.mon_thu_time"),
  },
  {
    day: t("contact.opening_hours.fri"),
    time: t("contact.opening_hours.fri_time"),
  },
  {
    day: t("contact.opening_hours.sat"),
    time: t("contact.opening_hours.sat_time"),
  },
  {
    day: t("contact.opening_hours.sun"),
    time: t("contact.opening_hours.sun_time"),
  },
];

const socials = [
  {
    name: "Instagram",
    icon: "/images/insta.png",
    url: "#",
  },
  {
    name: "X (Twitter)",
    icon: "/images/x.png",
    url: "#",
  },
  {
    name: "Facebook",
    icon: "/images/fb.png",
    url: "#",
  },
];

// All cocktails - will be handled by i18n
const getAllCocktails = (t) => [
  {
    id: 1,
    name: t("menu.cocktails.classic_mojito.name"),
    image: "/images/drink1.png",
    title: t("menu.cocktails.classic_mojito.title"),
    description: t("menu.cocktails.classic_mojito.description"),
  },
  {
    id: 2,
    name: t("menu.cocktails.raspberry_mojito.name"),
    image: "/images/drink2.png",
    title: t("menu.cocktails.raspberry_mojito.title"),
    description: t("menu.cocktails.raspberry_mojito.description"),
  },
  {
    id: 3,
    name: t("menu.cocktails.violet_breeze.name"),
    image: "/images/drink3.png",
    title: t("menu.cocktails.violet_breeze.title"),
    description: t("menu.cocktails.violet_breeze.description"),
  },
  {
    id: 4,
    name: t("menu.cocktails.curacao_mojito.name"),
    image: "/images/drink4.png",
    title: t("menu.cocktails.curacao_mojito.title"),
    description: t("menu.cocktails.curacao_mojito.description"),
  },
];

export {
  getNavLinks,
  getCocktailLists,
  getMocktailLists,
  profileLists,
  getFeatureLists,
  getGoodLists,
  getOpeningHours,
  getStoreInfo,
  socials,
  getAllCocktails,
};
