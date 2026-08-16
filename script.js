/*
  script.js - BABA'S PIZZA
  EDITABLE PLACEHOLDERS (replace these values with your real details before deploying):

  1) WA_PHONE: WhatsApp phone number in international format WITHOUT plus or spaces.
     Example for Pakistan: "923001234567" (this is the number used in wa.me links).

  2) DISPLAY_PHONE: The phone number shown to users (with plus and spaces if desired).

  3) ADDRESS: Text shown in contact & used in Google Maps iframe.

  4) EMAIL: Contact email shown on site.
*/

const WA_PHONE = "REPLACE_WITH_WA_NUMBER_NO_PLUS";      // e.g. "923001234567"
const DISPLAY_PHONE = "REPLACE_WITH_PHONE";            // e.g. "+92 300 1234567"
const ADDRESS = "REPLACE_WITH_ADDRESS_LINE";           // e.g. "123 Food Street, Lahore, Punjab, Pakistan"
const EMAIL = "REPLACE_WITH_EMAIL";                    // e.g. "info@babas-pizza.com"
const SITE_NAME = "BABA'S PIZZA";

/* Editable menu data: categories and items */
const menuData = [
  {
    category: "Pizza",
    items: [
      { id: "p1", name: "Margherita", desc: "Tomato sauce, fresh mozzarella, basil", price: 599, img: "https://source.unsplash.com/400x300/?pizza,margherita" },
      { id: "p2", name: "Pepperoni", desc: "Loaded with spicy pepperoni and cheese", price: 749, img: "https://source.unsplash.com/400x300/?pizza,pepperoni" },
      { id: "p3", name: "Veggie Delight", desc: "Bell peppers, onions, olives & mushrooms", price: 649, img: "https://source.unsplash.com/400x300/?pizza,vegetarian" }
    ]
  },
  {
    category: "Burgers",
    items: [
      { id: "b1", name: "Classic Beef Burger", desc: "Juicy beef patty, lettuce, tomato
