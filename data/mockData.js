// Import local images
import MenTShirt from '../assets/images/men_tshirt.jpg';
import WomenDress from '../assets/images/women_dress.jpg';
import KidsJacket from '../assets/images/kids_jacket.jpg';
import LeatherBelt from '../assets/images/leather_belt.jpg';
import KidsJacketBlue from '../assets/images/kids_jacket_blue.jpg';
import CushionCover from '../assets/images/cushion_cover.jpg';
import Jeans from '../assets/images/jeans.jpg';

import PoloRed from '../assets/images/polo_red.jpg';
import PoloBlack from '../assets/images/polo_black.jpg';
import PoloBlue from '../assets/images/polo_blue.jpg';
import PoloWhite from '../assets/images/polo_white.jpg';

import VNeckBlue from '../assets/images/vneck_blue.jpg';
import VNeckBlack from '../assets/images/vneck_black.jpg';
import VNeckGray from '../assets/images/vneck_gray.jpg';
import VNeckNavy from '../assets/images/vneck_navy.jpg';

import GraphicTee from '../assets/images/graphic_tee.jpg';
import SummerDress from '../assets/images/summer_dress.jpg';
import WinterJacket from '../assets/images/winter_jacket.jpg';
import ClassicBelt from '../assets/images/classic_belt.jpg';
import DecorativeCushion from '../assets/images/decorative_cushion.jpg';
import SlimJeans from '../assets/images/slim_jeans.jpg';

// Categories
export const categories = [
  "All",
  "Men",
  "Women",
  "Kids",
  "Accessories",
  "Home & Deco"
];

// Main Products
export const products = [
  { id: 1, name: "Men's T-Shirt", category: "Men", image: MenTShirt, count: 12 },
  { id: 2, name: "Women's Dress", category: "Women", image: WomenDress, count: 5 },
  { id: 3, name: "Kids Jacket", category: "Kids", image: KidsJacket, count: 8 },
  { id: 4, name: "Leather Belt", category: "Accessories", image: LeatherBelt, count: 20 },
  { id: 5, name: "Cushion Cover", category: "Home & Deco", image: CushionCover, count: 10 },
  { id: 6, name: "Jeans", category: "Men", image: Jeans, count: 7 },
];

// Sub Products
export const subProducts = {
  "Men's T-Shirt": [
    { 
      id: 1, 
      name: "Polo T-Shirt", 
      price: "2500.00", 
      image: PoloRed,
      colors: ["Black", "Red", "Blue", "White"],
      colorImages: {
        "Black": PoloBlack,
        "Red": PoloRed,
        "Blue": PoloBlue,
        "White": PoloWhite
      },
      sizes: ["S", "M", "L", "XL"],
      description: "Classic polo t-shirt made from 100% cotton. Perfect for casual wear."
    },
    { 
      id: 2, 
      name: "V-Neck T-Shirt", 
      price: "2000.00", 
      image: VNeckBlue,
      colors: ["Black", "Gray", "Navy", "Green"],
      colorImages: {
        "Black": VNeckBlack,
        "Gray": VNeckGray,
        "Navy": VNeckBlue,
        "Green": VNeckNavy // Using blue as placeholder for green
      },
      sizes: ["S", "M", "L", "XL"],
      description: "Comfortable v-neck t-shirt with a modern fit."
    },
    { 
      id: 3, 
      name: "Graphic T-Shirt", 
      price: "2800.00", 
      image: GraphicTee,
      colors: ["Black", "White", "Red"],
      colorImages: {
        "Black": GraphicTee,
        "White": GraphicTee,
        "Red": GraphicTee
      },
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: "Trendy graphic t-shirt with unique designs."
    },
  ],
  "Women's Dress": [
    { 
      id: 1, 
      name: "Summer Dress", 
      price: "4500.00", 
      image: SummerDress,
      colors: ["Floral", "Blue", "Yellow"],
      colorImages: {
        "Floral": SummerDress,
        "Blue": SummerDress,
        "Yellow": SummerDress
      },
      sizes: ["XS", "S", "M", "L"],
      description: "Light and breezy summer dress perfect for warm weather."
    },
  ],
  "Kids Jacket": [
    { 
      id: 1, 
      name: "Winter Jacket", 
      price: "3000.00", 
      image: WinterJacket,
      colors: ["Red", "Blue", "Green"],
      colorImages: {
        "Red": WinterJacket,
        "Blue": KidsJacketBlue,
        "Green": KidsJacket
      },
      sizes: ["4Y", "6Y", "8Y", "10Y"],
      description: "Warm winter jacket for kids with water-resistant coating."
    },
  ],
  "Leather Belt": [
    { 
      id: 1, 
      name: "Classic Leather Belt", 
      price: "4800.00", 
      image: ClassicBelt,
      colors: ["Brown", "Black"],
      colorImages: {
        "Brown": ClassicBelt,
        "Black": LeatherBelt
      },
      sizes: ["S", "M", "L", "XL"],
      description: "Genuine leather belt with classic buckle design."
    },
  ],
  "Cushion Cover": [
    { 
      id: 1, 
      name: "Decorative Cushion Cover", 
      price: "1200.00", 
      image: DecorativeCushion,
      colors: ["Multicolor", "White", "Beige"],
      colorImages: {
        "Multicolor": DecorativeCushion,
        "White": DecorativeCushion,
        "Beige": DecorativeCushion
      },
      sizes: ["18x18", "20x20"],
      description: "Beautiful decorative cushion cover for your home."
    },
  ],
  "Jeans": [
    { 
      id: 1, 
      name: "Slim Fit Jeans", 
      price: "5800.00", 
      image: SlimJeans,
      colors: ["Blue", "Black", "Dark Blue"],
      colorImages: {
        "Blue": SlimJeans,
        "Black": SlimJeans,
        "Dark Blue": SlimJeans
      },
      sizes: ["30", "32", "34", "36"],
      description: "Comfortable slim fit jeans with stretch material."
    },
  ]
};