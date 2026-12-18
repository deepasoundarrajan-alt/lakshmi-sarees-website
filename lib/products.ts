
export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  colour: string;
  occasion: string;
  design: string;
  category: string;
  description: string;
  fabric: string;
  length: string;
  blouse: string;
  careInstructions: string;
};

export const products: Product[] = [
  // COTTON SAREES
  {
    id: 1,
    name: "Maroon Classic Cotton Saree",
    price: 1499,
    image: "/images/cotton-saree-01.webp",
    colour: "Maroon",
    occasion: "Festive",
    design: "Traditional",
    category: "Cotton Sarees",
    description:
      "Make a graceful statement with this classic maroon cotton saree. Its traditional appeal and rich colour make it a lovely choice for festive gatherings and family celebrations.",
    fabric: "Cotton",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Machine wash or hand wash",
  },
  {
    id: 2,
    name: "Peacock Blue Handloom Cotton Saree",
    price: 1299,
    image: "/images/cotton-saree-02.webp",
    colour: "Blue",
    occasion: "Daily Wear",
    design: "Traditional",
    category: "Cotton Sarees",
    description:
      "Bring effortless elegance to your everyday wardrobe with this handloom-inspired cotton saree. Its traditional styling makes it suitable for comfortable daily wear and casual outings.",
    fabric: "Cotton",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Machine wash or hand wash",
  },
  {
    id: 3,
    name: "Olive Green Printed Cotton Saree",
    price: 1399,
    image: "/images/cotton-saree-03.webp",
    colour: "Green",
    occasion: "Office Wear",
    design: "Printed",
    category: "Cotton Sarees",
    description:
      "Add a refreshing touch to your workwear collection with this printed cotton saree. Its understated traditional style makes it a graceful option for office days and everyday occasions.",
    fabric: "Cotton",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Machine wash or hand wash",
  },
  {
    id: 4,
    name: "Mustard Floral Cotton Saree",
    price: 1199,
    image: "/images/cotton-saree-04.webp",
    colour: "Yellow",
    occasion: "Daily Wear",
    design: "Floral",
    category: "Cotton Sarees",
    description:
      "Brighten your day with this charming mustard floral cotton saree. Its cheerful design brings a touch of freshness to everyday dressing, casual gatherings and relaxed celebrations.",
    fabric: "Cotton",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Machine wash or hand wash",
  },
  {
    id: 5,
    name: "Navy Blue Traditional Cotton Saree",
    price: 1599,
    image: "/images/cotton-saree-05.webp",
    colour: "Blue",
    occasion: "Festive",
    design: "Traditional",
    category: "Cotton Sarees",
    description:
      "Celebrate timeless Indian style with this traditional cotton saree. Its classic look makes it a versatile addition to your collection for festive occasions and family functions.",
    fabric: "Cotton",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Machine wash or hand wash",
  },

  // PATTU SAREES
  {
    id: 11,
    name: "Royal Pink Bridal Silk Saree",
    price: 4999,
    image: "/images/pattu-saree-01.webp",
    colour: "Pink",
    occasion: "Wedding",
    design: "Traditional",
    category: "Pattu Sarees",
    description:
      "Celebrate your special day in timeless elegance with this royal bridal silk saree. Its traditional character and graceful presence make it a beautiful choice for weddings and memorable celebrations.",
    fabric: "Silk",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Dry clean only",
  },
  {
    id: 12,
    name: "Dark Blue Kanchipuram Pattu Saree",
    price: 5999,
    image: "/images/pattu-saree-02.webp",
    colour: "Blue",
    occasion: "Wedding",
    design: "Zari",
    category: "Pattu Sarees",
    description:
      "Embrace the grandeur of traditional Indian celebrations with this dark blue Kanchipuram-style pattu saree. Its elegant zari-inspired design makes it a striking choice for weddings and special occasions.",
    fabric: "Silk",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Dry clean only",
  },
  {
    id: 13,
    name: "Emerald Green Traditional Pattu Saree",
    price: 4499,
    image: "/images/pattu-saree-03.webp",
    colour: "Green",
    occasion: "Festive",
    design: "Traditional",
    category: "Pattu Sarees",
    description:
      "Bring traditional charm to your festive wardrobe with this emerald green pattu saree. Its rich styling makes it a wonderful option for cultural celebrations, family functions and festive gatherings.",
    fabric: "Silk",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Dry clean only",
  },
  {
    id: 14,
    name: "Mustard Gold Bridal Pattu Saree",
    price: 6999,
    image: "/images/pattu-saree-04.webp",
    colour: "Yellow",
    occasion: "Wedding",
    design: "Zari",
    category: "Pattu Sarees",
    description:
      "Make a memorable entrance with this mustard gold bridal pattu saree. Its regal colour and traditional zari-inspired design bring a luxurious touch to wedding ceremonies and grand celebrations.",
    fabric: "Silk",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Dry clean only",
  },
  {
    id: 15,
    name: "Royal Red Festive Silk Saree",
    price: 3999,
    image: "/images/pattu-saree-05.webp",
    colour: "Red",
    occasion: "Festive",
    design: "Embroidered",
    category: "Pattu Sarees",
    description:
      "Add vibrant elegance to your festive celebrations with this royal red silk saree. Its decorative styling makes it a lovely choice for traditional functions and joyful occasions.",
    fabric: "Silk",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Dry clean only",
  },

  // GEORGETTE SAREES
  {
    id: 21,
    name: "Pink Georgette Saree",
    price: 2499,
    image: "/images/georgette-saree-01.webp",
    colour: "Pink",
    occasion: "Party Wear",
    design: "Embroidered",
    category: "Georgette Sarees",
    description:
      "Step into celebrations with this elegant pink georgette saree. Its embroidered styling adds a graceful decorative touch, making it a lovely choice for parties and special evenings.",
    fabric: "Georgette",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Machine wash or hand wash",
  },
  {
    id: 22,
    name: "Purple Floral Georgette Saree",
    price: 2199,
    image: "/images/georgette-saree-02.webp",
    colour: "Purple",
    occasion: "Festive",
    design: "Floral",
    category: "Georgette Sarees",
    description:
      "Express your feminine style with this beautiful floral georgette saree. Its playful design and elegant appearance make it suitable for festive gatherings and cheerful celebrations.",
    fabric: "Georgette",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Machine wash or hand wash",
  },
  {
    id: 23,
    name: "Light Green Party Wear Georgette Saree",
    price: 2799,
    image: "/images/georgette-saree-03.webp",
    colour: "Green",
    occasion: "Party Wear",
    design: "Designer",
    category: "Georgette Sarees",
    description:
      "Bring a fresh and sophisticated look to your party wardrobe with this light green georgette saree. Its contemporary styling makes it a graceful choice for celebrations and evening occasions.",
    fabric: "Georgette",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Machine wash or hand wash",
  },
  {
    id: 24,
    name: "Orange Embroidered Georgette Saree",
    price: 2999,
    image: "/images/georgette-saree-04.webp",
    colour: "Orange",
    occasion: "Wedding",
    design: "Embroidered",
    category: "Georgette Sarees",
    description:
      "Add a vibrant touch to wedding celebrations with this orange embroidered georgette saree. Its decorative look offers a lovely balance of festive colour and graceful styling.",
    fabric: "Georgette",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Machine wash or hand wash",
  },
  {
    id: 25,
    name: "Peacock Blue Printed Georgette Saree",
    price: 1899,
    image: "/images/georgette-saree-05.webp",
    colour: "Blue",
    occasion: "Daily Wear",
    design: "Printed",
    category: "Georgette Sarees",
    description:
      "Refresh your everyday style with this printed georgette saree. Its graceful appearance and versatile design make it a charming option for casual outings and relaxed daytime occasions.",
    fabric: "Georgette",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Machine wash or hand wash",
  },

  // DESIGNER SAREES
  {
    id: 31,
    name: "Mustard Embroidered Designer Saree",
    price: 3999,
    image: "/images/designer-saree-01.webp",
    colour: "Yellow",
    occasion: "Party Wear",
    design: "Embroidered",
    category: "Designer Sarees",
    description:
      "Make every celebration memorable with this mustard embroidered designer saree. Its decorative styling and elegant appeal make it a beautiful choice for parties and special gatherings.",
    fabric: "Designer fabric",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Dry clean only",
  },
  {
    id: 32,
    name: "Off White Wedding Designer Saree",
    price: 5499,
    image: "/images/designer-saree-02.webp",
    colour: "Off White",
    occasion: "Wedding",
    design: "Zari",
    category: "Designer Sarees",
    description:
      "Create an elegant wedding look with this off white designer saree. Its sophisticated styling and zari-inspired detailing bring understated glamour to wedding celebrations and special events.",
    fabric: "Designer fabric",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Dry clean only",
  },
  {
    id: 33,
    name: "Bottle Green Contemporary Designer Saree",
    price: 4499,
    image: "/images/designer-saree-03.webp",
    colour: "Green",
    occasion: "Festive",
    design: "Designer",
    category: "Designer Sarees",
    description:
      "Showcase contemporary elegance with this bottle green designer saree. Its modern styling makes it an attractive choice for festive occasions, celebrations and fashionable gatherings.",
    fabric: "Designer fabric",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Dry clean only",
  },
  {
    id: 34,
    name: "Peach Bridal Designer Saree",
    price: 6999,
    image: "/images/designer-saree-04.webp",
    colour: "Peach",
    occasion: "Wedding",
    design: "Embroidered",
    category: "Designer Sarees",
    description:
      "Celebrate bridal elegance with this peach designer saree. Its graceful embroidered styling makes it a beautiful option for wedding ceremonies, receptions and unforgettable occasions.",
    fabric: "Designer fabric",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Dry clean only",
  },
  {
    id: 35,
    name: "Black Party Wear Saree",
    price: 3299,
    image: "/images/designer-saree-05.webp",
    colour: "Black",
    occasion: "Party Wear",
    design: "Floral",
    category: "Designer Sarees",
    description:
      "Make a striking style statement with this black party wear saree. Its floral-inspired design and sophisticated look make it a wonderful choice for evening parties and celebrations.",
    fabric: "Designer fabric",
    length: "6.5 metres",
    blouse: "Attached blouse",
    careInstructions: "Dry clean only",
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getRelatedProducts(product: Product): Product[] {
  return products
    .filter(
      (item) =>
        item.category === product.category && item.id !== product.id
    )
    .slice(0, 4);
}
