export type CatId = "starters" | "chinese" | "continental" | "american" | "sips";

export interface Dish {
  id: string;
  name: string;
  desc: string;
  cat: CatId;
  veg: boolean;
  img: number;
  tag?: string;
  signature?: boolean;
}

export const CATS: { id: "all" | CatId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "starters", label: "Starters & Street" },
  { id: "chinese", label: "Chinese & Asian" },
  { id: "continental", label: "Continental" },
  { id: "american", label: "American" },
  { id: "sips", label: "Sips" },
];

export const catLabel = (id: CatId) => CATS.find((c) => c.id === id)?.label ?? "";

export const MENU: Dish[] = [
  // Starters & street
  {
    id: "cheese-garlic-bread",
    name: "Cheese Garlic Bread",
    desc: "Toasted loaf brushed with garlic butter and finished under a blanket of molten cheese.",
    cat: "starters",
    veg: true,
    img: 13062441,
    tag: "Guest favourite",
    signature: true,
  },
  {
    id: "paneer-momos",
    name: "Paneer Momos",
    desc: "Delicate dumplings filled with spiced paneer, steamed or fried, with a fiery red chutney.",
    cat: "starters",
    veg: true,
    img: 18803177,
    tag: "Guest favourite",
    signature: true,
  },
  {
    id: "peri-peri-fries",
    name: "Peri-Peri Fries",
    desc: "Golden fries dusted with house peri-peri seasoning, served with a cooling dip.",
    cat: "starters",
    veg: true,
    img: 2235832,
    signature: true,
  },
  {
    id: "loaded-fries",
    name: "Cheesy Loaded Fries",
    desc: "Hot fries under cheese sauce, jalapeños and a little crunch on top.",
    cat: "starters",
    veg: true,
    img: 13187610,
  },
  {
    id: "chicken-momos",
    name: "Chicken Momos",
    desc: "Juicy chicken filling in thin wrappers, with spicy and creamy dips alongside.",
    cat: "starters",
    veg: false,
    img: 41076413,
  },
  {
    id: "bruschetta",
    name: "Garden Bruschetta",
    desc: "Grilled bread piled with tomato, olives and fresh herbs.",
    cat: "starters",
    veg: true,
    img: 30781826,
  },
  // Chinese & Asian
  {
    id: "hakka-noodles",
    name: "Veg Hakka Noodles",
    desc: "Wok-tossed noodles with crunchy vegetables, soy and a whisper of smoke.",
    cat: "chinese",
    veg: true,
    img: 28895969,
    signature: true,
  },
  {
    id: "chilli-garlic-noodles",
    name: "Chilli Garlic Noodles",
    desc: "Glossy, garlicky and properly spicy — for those who like a little heat.",
    cat: "chinese",
    veg: true,
    img: 28895981,
  },
  {
    id: "manchow-soup",
    name: "Manchow Soup",
    desc: "A silky, peppery soup with a nest of crispy fried noodles to crumble in.",
    cat: "chinese",
    veg: true,
    img: 28895978,
    tag: "Cosy classic",
    signature: true,
  },
  {
    id: "veg-fried-rice",
    name: "Veg Fried Rice",
    desc: "Smoky wok-fried rice with spring onion and a splash of oyster-style sauce.",
    cat: "chinese",
    veg: true,
    img: 28909537,
  },
  {
    id: "veg-manchurian",
    name: "Veg Manchurian",
    desc: "Crisp vegetable dumplings bathed in a tangy, glossy gravy.",
    cat: "chinese",
    veg: true,
    img: 29631489,
  },
  {
    id: "gobi-manchurian",
    name: "Gobi Manchurian",
    desc: "Crisp cauliflower florets tossed in a sweet, sharp, garlicky sauce.",
    cat: "chinese",
    veg: true,
    img: 28674547,
  },
  {
    id: "chicken-manchurian",
    name: "Chicken Manchurian",
    desc: "Tender chicken with bell peppers and onions in a hot, savoury sauce.",
    cat: "chinese",
    veg: false,
    img: 29631426,
  },
  // Continental
  {
    id: "alfredo",
    name: "Creamy Alfredo Pasta",
    desc: "Ribbons of fettuccine in a rich white sauce, finished with herbs.",
    cat: "continental",
    veg: true,
    img: 31269840,
  },
  {
    id: "red-sauce-pasta",
    name: "Red Sauce Pasta",
    desc: "Slow-simmered tomato and basil sauce with olives, served with garlic toast.",
    cat: "continental",
    veg: true,
    img: 20395291,
  },
  {
    id: "veg-pasta",
    name: "Creamy Veggie Pasta",
    desc: "Loaded with seasonal vegetables, with garlic bread on the side.",
    cat: "continental",
    veg: true,
    img: 29173118,
  },
  {
    id: "herb-pasta",
    name: "Herbed Penne",
    desc: "Penne tossed with olive oil, garlic and fresh herbs. Simple and comforting.",
    cat: "continental",
    veg: true,
    img: 1438672,
  },
  // American
  {
    id: "dragon-burger",
    name: "Dragon Burger",
    desc: "Our spicy stack — crisp patty, dragon sauce, melted cheese and fresh crunch.",
    cat: "american",
    veg: true,
    img: 12653336,
    tag: "Guest favourite",
    signature: true,
  },
  {
    id: "crispy-burger",
    name: "Crispy Burger & Wedges",
    desc: "A golden crumb-fried patty in a toasted bun with seasoned potato wedges.",
    cat: "american",
    veg: true,
    img: 28760156,
  },
  {
    id: "chicken-burger",
    name: "Grilled Chicken Burger",
    desc: "Juicy grilled chicken, cheese and house sauce, with fries on the side.",
    cat: "american",
    veg: false,
    img: 3356408,
  },
  // Sips
  {
    id: "iced-coffee",
    name: "Iced Coffee",
    desc: "Chilled, strong and just sweet enough. Served with a steel straw.",
    cat: "sips",
    veg: true,
    img: 12900864,
  },
  {
    id: "cold-coffee",
    name: "Cold Coffee",
    desc: "Thick, creamy and frothy — the go-to for a warm Airoli afternoon.",
    cat: "sips",
    veg: true,
    img: 39680279,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    desc: "Espresso with a velvety cap of steamed milk foam.",
    cat: "sips",
    veg: true,
    img: 40248392,
  },
  {
    id: "latte",
    name: "Café Latte",
    desc: "Smooth and milky, poured with a little latte art.",
    cat: "sips",
    veg: true,
    img: 35289286,
  },
  {
    id: "iced-mocha",
    name: "Iced Mocha",
    desc: "Coffee and chocolate over ice, for the sweet-toothed.",
    cat: "sips",
    veg: true,
    img: 33542190,
  },
];
