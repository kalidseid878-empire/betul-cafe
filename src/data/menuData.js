// src/data/menuData.js

import specialBreakfastImg from "../assets/images/special breakfast.jpg";
import chechebsaImg from "../assets/images/chechebsa breakfst.jpg";
import eggFirfirImg from "../assets/images/Egg firfr breakfast.jpg";
import fastingBreakfastImg from "../assets/images/Fasting Breakfast.jpg";
import injeraFirfirImg from "../assets/images/injera firfr.jpg";

import specialTeaImg from "../assets/images/special tea hot drinks.jpg";
import macchiatoImg from "../assets/images/Macchiato hot drinks.jpg";
import cappuccinoImg from "../assets/images/Cappuccino hotdrinks.jpg";
import espressoImg from "../assets/images/Espresso hotdrinks.jpg";
import mochaImg from "../assets/images/Mocha hotdrinks.jpg";
import hotChocolateImg from "../assets/images/Hot Chocolate hotdrink.jpg";

import strawberryFrappuccinoImg from "../assets/images/strawberry frappuccino.jpg";
import chocolateFrappuccinoImg from "../assets/images/chocolate frappuccino cold drinks.jpg";
import icedLatteImg from "../assets/images/iced latte cold drinks.jpg";
import caramelIcedLatteImg from "../assets/images/caramel iced latte cold drinks.jpg";
import strawberryIcedLatteImg from "../assets/images/strawberry iced latte cold drinks.jpg";
import vanillaFrappuccinoImg from "../assets/images/Vanilla Frappuccino cold drinks.jpg";

import specialJuiceImg from "../assets/images/special juice.jpg";
import smoothieImg from "../assets/images/smoothie juice.jpg";
import fruitPunchImg from "../assets/images/Fruit Punch.jpg";
import mangoJuiceImg from "../assets/images/Mango Juice.jpg";
import bananaSmoothieImg from "../assets/images/Banana Smoothie.jpg";

import specialBurgerImg from "../assets/images/burger.jpg";
import beefBurgerImg from "../assets/images/Beef Burger.jpg";
import chickenBurgerImg from "../assets/images/Chicken Burger.jpg";
import doubleBurgerImg from "../assets/images/Double Burger.jpg";

import specialPizzaImg from "../assets/images/Special Pizza.jpg";
import chickenPizzaImg from "../assets/images/Chicken Pizza.jpg";
import veggiePizzaImg from "../assets/images/Veggie Pizza.jpg";
import meatLoversPizzaImg from "../assets/images/Meat Lovers Pizza.jpg";

import grilledFishImg from "../assets/images/chicken fried lunch.jpg";
import doroWatImg from "../assets/images/Doro Wot.jpg";
import kitfoImg from "../assets/images/Kitfo.jpg";
import shiroImg from "../assets/images/shiro.jpg";
import tibsImg from "../assets/images/Tibs.jpg";

import cupcakeImg from "../assets/images/Cupcake.jpg";
import caramelCakeImg from "../assets/images/caramel cake.jpg";
import chocolateCakeImg from "../assets/images/Chocolate Cake.jpg";
import whiteForestCakeImg from "../assets/images/White Forest Cake.jpg";
import iceCreamImg from "../assets/images/Ice Cream.jpg";

export const menuItems = [

  // BREAKFAST

  {
    id: 1,
    name: {
      en: "Special Breakfast",
      am: "ልዩ ቁርስ",
    },
    category: "Breakfast",
    price: 1000,
    image: specialBreakfastImg,
  },

  {
    id: 2,
    name: {
      en: "Chechebsa",
      am: "ጨጨብሳ",
    },
    category: "Breakfast",
    price: 250,
    image: chechebsaImg,
  },

  {
    id: 3,
    name: {
      en: "Egg Firfir",
      am: "እንቁላል ፍርፍር",
    },
    category: "Breakfast",
    price: 220,
    image: eggFirfirImg,
  },

  {
    id: 4,
    name: {
      en: "Fasting Breakfast",
      am: "የጾም ቁርስ",
    },
    category: "Breakfast",
    price: 200,
    image: fastingBreakfastImg,
  },

  {
    id: 5,
    name: {
      en: "Injera Firfir",
      am: "እንጀራ ፍርፍር",
    },
    category: "Breakfast",
    price: 220,
    image: injeraFirfirImg,
  },

  // HOT DRINKS

  {
    id: 6,
    name: {
      en: "Special Tea",
      am: "ልዩ ሻይ",
    },
    category: "Hot Drinks",
    price: 100,
    image: specialTeaImg,
  },

  {
    id: 7,
    name: {
      en: "Macchiato",
      am: "ማኪያቶ",
    },
    category: "Hot Drinks",
    price: 70,
    image: macchiatoImg,
  },

  {
    id: 8,
    name: {
      en: "Cappuccino",
      am: "ካፑቺኖ",
    },
    category: "Hot Drinks",
    price: 130,
    image: cappuccinoImg,
  },

  {
    id: 9,
    name: {
      en: "Espresso",
      am: "ኤስፕሬሶ",
    },
    category: "Hot Drinks",
    price: 120,
    image: espressoImg,
  },

  {
    id: 10,
    name: {
      en: "Mocha",
      am: "ሞካ",
    },
    category: "Hot Drinks",
    price: 140,
    image: mochaImg,
  },

  {
    id: 11,
    name: {
      en: "Hot Chocolate",
      am: "ትኩስ ቸኮሌት",
    },
    category: "Hot Drinks",
    price: 130,
    image: hotChocolateImg,
  },

  // COLD DRINKS

  {
    id: 12,
    name: {
      en: "Strawberry Frappuccino",
      am: "ስትሮቤሪ ፍራፑቺኖ",
    },
    category: "Cold Drinks",
    price: 300,
    image: strawberryFrappuccinoImg,
  },

  {
    id: 13,
    name: {
      en: "Chocolate Frappuccino",
      am: "ቸኮሌት ፍራፑቺኖ",
    },
    category: "Cold Drinks",
    price: 330,
    image: chocolateFrappuccinoImg,
  },

  {
    id: 14,
    name: {
      en: "Iced Latte",
      am: "ቀዝቃዛ ላቴ",
    },
    category: "Cold Drinks",
    price: 190,
    image: icedLatteImg,
  },

  {
    id: 15,
    name: {
      en: "Caramel Iced Latte",
      am: "ካራሜል ቀዝቃዛ ላቴ",
    },
    category: "Cold Drinks",
    price: 220,
    image: caramelIcedLatteImg,
  },

  {
    id: 16,
    name: {
      en: "Strawberry Iced Latte",
      am: "ስትሮቤሪ ቀዝቃዛ ላቴ",
    },
    category: "Cold Drinks",
    price: 200,
    image: strawberryIcedLatteImg,
  },

  {
    id: 17,
    name: {
      en: "Vanilla Frappuccino",
      am: "ቫኒላ ፍራፑቺኖ",
    },
    category: "Cold Drinks",
    price: 320,
    image: vanillaFrappuccinoImg,
  },

  // JUICES

  {
    id: 18,
    name: {
      en: "Special Juice",
      am: "ልዩ ጁስ",
    },
    category: "Juices",
    price: 600,
    image: specialJuiceImg,
  },

  {
    id: 19,
    name: {
      en: "Smoothie",
      am: "ስሙዚ",
    },
    category: "Juices",
    price: 230,
    image: smoothieImg,
  },

  {
    id: 20,
    name: {
      en: "Fruit Punch",
      am: "ፍሩት ፓንች",
    },
    category: "Juices",
    price: 430,
    image: fruitPunchImg,
  },

  {
    id: 21,
    name: {
      en: "Mango Juice",
      am: "ማንጎ ጁስ",
    },
    category: "Juices",
    price: 250,
    image: mangoJuiceImg,
  },

  {
    id: 22,
    name: {
      en: "Banana Smoothie",
      am: "ሙዝ ስሙዚ",
    },
    category: "Juices",
    price: 260,
    image: bananaSmoothieImg,
  },

  // BURGERS

  {
    id: 23,
    name: {
      en: "Special Burger",
      am: "ልዩ በርገር",
    },
    category: "Burgers",
    price: 650,
    image: specialBurgerImg,
  },

  {
    id: 24,
    name: {
      en: "Beef Burger",
      am: "የበሬ በርገር",
    },
    category: "Burgers",
    price: 600,
    image: beefBurgerImg,
  },

  {
    id: 25,
    name: {
      en: "Chicken Burger",
      am: "የዶሮ በርገር",
    },
    category: "Burgers",
    price: 650,
    image: chickenBurgerImg,
  },

  {
    id: 26,
    name: {
      en: "Double Burger",
      am: "ድብል በርገር",
    },
    category: "Burgers",
    price: 850,
    image: doubleBurgerImg,
  },

  // PIZZA

  {
    id: 27,
    name: {
      en: "Special Pizza",
      am: "ልዩ ፒዛ",
    },
    category: "Pizza",
    price: 650,
    image: specialPizzaImg,
  },

  {
    id: 28,
    name: {
      en: "Chicken Pizza",
      am: "የዶሮ ፒዛ",
    },
    category: "Pizza",
    price: 700,
    image: chickenPizzaImg,
  },

  {
    id: 29,
    name: {
      en: "Veggie Pizza",
      am: "የአትክልት ፒዛ",
    },
    category: "Pizza",
    price: 620,
    image: veggiePizzaImg,
  },

  {
    id: 30,
    name: {
      en: "Meat Lovers Pizza",
      am: "የስጋ ፒዛ",
    },
    category: "Pizza",
    price: 900,
    image: meatLoversPizzaImg,
  },

  // LUNCH

  {
    id: 31,
    name: {
      en: "Grilled Fish",
      am: "የተጠበሰ አሳ",
    },
    category: "Lunch",
    price: 550,
    image: grilledFishImg,
  },

  {
    id: 32,
    name: {
      en: "Doro Wot",
      am: "ዶሮ ወጥ",
    },
    category: "Lunch",
    price: 850,
    image: doroWatImg,
  },

  {
    id: 33,
    name: {
      en: "Kitfo",
      am: "ክትፎ",
    },
    category: "Lunch",
    price: 700,
    image: kitfoImg,
  },

  {
    id: 34,
    name: {
      en: "Shiro",
      am: "ሽሮ",
    },
    category: "Lunch",
    price: 300,
    image: shiroImg,
  },

  {
    id: 35,
    name: {
      en: "Tibs",
      am: "ጥብስ",
    },
    category: "Lunch",
    price: 650,
    image: tibsImg,
  },

  // DESSERTS

  {
    id: 36,
    name: {
      en: "Cupcake",
      am: "ካፕኬክ",
    },
    category: "Desserts",
    price: 150,
    image: cupcakeImg,
  },

  {
    id: 37,
    name: {
      en: "Caramel Cake",
      am: "ካራሜል ኬክ",
    },
    category: "Desserts",
    price: 170,
    image: caramelCakeImg,
  },

  {
    id: 38,
    name: {
      en: "Chocolate Cake",
      am: "ቸኮሌት ኬክ",
    },
    category: "Desserts",
    price: 150,
    image: chocolateCakeImg,
  },

  {
    id: 39,
    name: {
      en: "White Forest Cake",
      am: "ዋይት ፎረስት ኬክ",
    },
    category: "Desserts",
    price: 180,
    image: whiteForestCakeImg,
  },

  {
    id: 40,
    name: {
      en: "Ice Cream",
      am: "አይስ ክሬም",
    },
    category: "Desserts",
    price: 120,
    image: iceCreamImg,
  },

];