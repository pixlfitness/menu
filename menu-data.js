// ============================================================
// Pixl Bar — Menu data
// This is the ONLY file you need to edit to change the menu.
// Add / remove categories or products here.
// items: { name, price, note? } — note shows as small text
// ============================================================

const MENU = {
  "coffee-matcha": {
    number: "01",
    title: "Coffee & Matcha",
    headline: "Simple rituals.",
    tagline: "Simple rituals",
    image: "images/coffee-matcha.webp",
    imageAlt: "Latte and matcha powder in soft morning light",
    story: "Crafted to complement the way you move.",
    items: [
      { name: "Hot / Cold Matcha", price: "15 ₾" },
      { name: "Latte", price: "8 ₾" },
      { name: "Cappuccino", price: "7 ₾" },
      { name: "Espresso", price: "6 ₾" },
      { name: "Double Espresso", price: "9 ₾" },
      { name: "Americano", price: "6 ₾" },
      { name: "Cold Americano", price: "10 ₾" },
      { name: "Cold Latte", price: "13 ₾" },
      { name: "Freddo Espresso", price: "10 ₾" },
      { name: "Tea", price: "5 ₾", note: "სხვადასხვა არომატით" },
      { name: "Espresso Macchiato", price: "7 ₾" }
    ]
  },

  "protein-shakes": {
    number: "02",
    title: "Protein Shakes",
    headline: "Made for recovery.",
    tagline: "Made for recovery",
    image: "images/protein-shakes.webp",
    imageAlt: "Protein shake with oats and peanut butter",
    story: "Stronger every day.",
    items: [
      {
        name: "პროტეინის ფხვნილი და წყალი",
        price: "6 ₾"
      },
      {
        name: "პროტეინის ფხვნილი და რძე",
        price: "10/10/8/8 ₾",
        note: "რძე: ნუშის; ქოქოსის; კლასიკური; ულაქტოზო"
      },
      {
        name: "პროტეინის ფხვნილი, რძე/წყალი და ბანანი",
        price: "12/12/10/8 ₾",
        note: "რძე: ნუშის; ქოქოსის; კლასიკური; წყალი"
      },
      {
        name: "პროტეინის ფხვნილი, წყალი, ბანანი, არაქისის კარაქი, შვრია",
        price: "10 ₾"
      },
      {
        name: "პროტეინის ფხვნილი, რძე, ბანანი, არაქისის კარაქი, შვრია",
        price: "14/14/12 ₾",
        note: "რძე: ნუშის; ქოქოსის; კლასიკური"
      }
    ]
  },

  "smoothies": {
    number: "03",
    title: "Smoothies",
    headline: "Crafted to refresh.",
    tagline: "Crafted to refresh",
    image: "images/smoothies.webp",
    imageAlt: "Three fresh smoothies with fruit",
    story: "Fresh ingredients and real benefits.",
    items: [
      {
        name: "Banana & Parsley Smooth",
        price: "12/7 ₾",
        note: "with/without protein — ბანანი, ოხრახუში, ლიმონის ფრეში, ვანილის სიროფი, მთის წყალი"
      },
      {
        name: "Mango Mint Smooth",
        price: "18/13 ₾",
        note: "with/without protein — მანგო, პიტნა, მანგოს პიურე, ფრაპეს ფხვნილი, ქოქოსის რძე"
      },
      {
        name: "Berries Smooth",
        price: "16/13 ₾",
        note: "with/without protein — კენკრის მიქსი, კენკრის პიურე, ბერძნული იოგურტი, პროტეინი, ჩია, ნუშის რძე"
      }
    ]
  },

  "refreshers": {
    number: "04",
    title: "Refreshers",
    headline: "Light, fresh<br>and balanced.",
    tagline: "Light, fresh and balanced",
    image: "images/refreshers.webp",
    imageAlt: "Passion fruit and strawberry lemonade",
    story: "Made to refresh.",
    items: [
      {
        name: "Passion Fruit & Strawberry Lemonade",
        price: "9 ₾",
        note: "მარაკუიას პიურე, მარწყვის პიურე, ლიმონის ფრეში, წყალი, მინერალური მთის წყალი"
      }
    ]
  }
};
