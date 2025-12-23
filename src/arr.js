const arr = [
  // 👕 MEN TOPWEAR
  { id: 1, name: "Men Printed T-Shirt", image: "https://images.unsplash.com/photo-1520975916090-3105956dac38", discount: "60% OFF", price: 499, category: "Men Topwear" },
  { id: 2, name: "Men Solid Polo T-Shirt", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f", discount: "55% OFF", price: 699, category: "Men Topwear" },
  { id: 3, name: "Men Casual Shirt", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf", discount: "50% OFF", price: 899, category: "Men Topwear" },
  { id: 4, name: "Men Denim Shirt", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a", discount: "45% OFF", price: 1199, category: "Men Topwear" },
  { id: 5, name: "Men Hoodie", image: "https://images.unsplash.com/photo-1591348278900-019d30b6a6c6", discount: "40% OFF", price: 1499, category: "Men Topwear" },

  // 👖 MEN BOTTOMWEAR
  { id: 6, name: "Men Slim Fit Jeans", image: "https://images.unsplash.com/photo-1542272604-787c3835535d", discount: "55% OFF", price: 1299, category: "Men Bottomwear" },
  { id: 7, name: "Men Casual Trousers", image: "https://images.unsplash.com/photo-1593032465171-8cbb1b6f8f7b", discount: "50% OFF", price: 999, category: "Men Bottomwear" },
  { id: 8, name: "Men Track Pants", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6", discount: "60% OFF", price: 799, category: "Men Bottomwear" },
  { id: 9, name: "Men Shorts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c", discount: "45% OFF", price: 599, category: "Men Bottomwear" },
  { id: 10, name: "Men Cargo Pants", image: "https://images.unsplash.com/photo-1620799139834-6b8f844fbe61", discount: "50% OFF", price: 1099, category: "Men Bottomwear" },

  // 👗 WOMEN TOPWEAR
  { id: 11, name: "Women Printed Kurti", image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6", discount: "65% OFF", price: 899, category: "Women Topwear" },
  { id: 12, name: "Women Casual Top", image: "https://images.unsplash.com/photo-1520974735194-6c53bfc8b81b", discount: "55% OFF", price: 699, category: "Women Topwear" },
  { id: 13, name: "Women Cotton Shirt", image: "https://images.unsplash.com/photo-1585386959984-a4155228f78d", discount: "50% OFF", price: 999, category: "Women Topwear" },
  { id: 14, name: "Women Sweater", image: "https://images.unsplash.com/photo-1520975682031-ae40a47b16d8", discount: "45% OFF", price: 1199, category: "Women Topwear" },
  { id: 15, name: "Women Hoodie", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246", discount: "40% OFF", price: 1499, category: "Women Topwear" },

  // 👖 WOMEN BOTTOMWEAR
  { id: 16, name: "Women Skinny Jeans", image: "https://images.unsplash.com/photo-1542060748-10c28b62716c", discount: "55% OFF", price: 1299, category: "Women Bottomwear" },
  { id: 17, name: "Women Palazzo Pants", image: "https://images.unsplash.com/photo-1622560481156-01fc7e1693cc", discount: "60% OFF", price: 899, category: "Women Bottomwear" },
  { id: 18, name: "Women Skirt", image: "https://images.unsplash.com/photo-1583001809873-a128495da465", discount: "50% OFF", price: 999, category: "Women Bottomwear" },
  { id: 19, name: "Women Leggings", image: "https://images.unsplash.com/photo-1618354691373-1f8c7b3e89b7", discount: "45% OFF", price: 499, category: "Women Bottomwear" },
  { id: 20, name: "Women Shorts", image: "https://images.unsplash.com/photo-1591369822099-7c9e68a92b7c", discount: "40% OFF", price: 599, category: "Women Bottomwear" },

  // 👗 WOMEN ETHNIC
  { id: 21, name: "Women Anarkali Kurta", image: "https://images.unsplash.com/photo-1602810318526-8fbe6f4b3e9d", discount: "70% OFF", price: 1599, category: "Women Ethnic" },
  { id: 22, name: "Women Saree", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c", discount: "65% OFF", price: 1999, category: "Women Ethnic" },
  { id: 23, name: "Women Lehenga", image: "https://images.unsplash.com/photo-1625910513520-b6f6a1e9bdfb", discount: "60% OFF", price: 2499, category: "Women Ethnic" },
  { id: 24, name: "Women Kurta Set", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633", discount: "55% OFF", price: 1799, category: "Women Ethnic" },
  { id: 25, name: "Women Dupatta", image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb", discount: "50% OFF", price: 499, category: "Women Ethnic" },

  // 🧥 MEN OUTERWEAR
  { id: 26, name: "Men Denim Jacket", image: "https://images.unsplash.com/photo-1520975682031-ae40a47b16d8", discount: "45% OFF", price: 1899, category: "Men Outerwear" },
  { id: 27, name: "Men Bomber Jacket", image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126", discount: "40% OFF", price: 2099, category: "Men Outerwear" },
  { id: 28, name: "Men Winter Jacket", image: "https://images.unsplash.com/photo-1542060748-10c28b62716c", discount: "50% OFF", price: 2499, category: "Men Outerwear" },
  { id: 29, name: "Men Blazer", image: "https://images.unsplash.com/photo-1593032465171-8cbb1b6f8f7b", discount: "35% OFF", price: 2999, category: "Men Outerwear" },
  { id: 30, name: "Men Sweatshirt", image: "https://images.unsplash.com/photo-1516826957135-700dedea698c", discount: "55% OFF", price: 1399, category: "Men Outerwear" },

  // 👟 FOOTWEAR
  { id: 31, name: "Men Casual Shoes", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772", discount: "50% OFF", price: 1999, category: "Footwear" },
  { id: 32, name: "Men Sports Shoes", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77", discount: "45% OFF", price: 2499, category: "Footwear" },
  { id: 33, name: "Women Heels", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2", discount: "55% OFF", price: 1799, category: "Footwear" },
  { id: 34, name: "Women Flats", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff", discount: "60% OFF", price: 999, category: "Footwear" },
  { id: 35, name: "Women Sneakers", image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f", discount: "50% OFF", price: 2199, category: "Footwear" },

  // 👜 ACCESSORIES
  { id: 36, name: "Men Wallet", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30", discount: "40% OFF", price: 799, category: "Accessories" },
  { id: 37, name: "Women Handbag", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa", discount: "45% OFF", price: 1899, category: "Accessories" },
  { id: 38, name: "Men Sunglasses", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083", discount: "35% OFF", price: 1299, category: "Accessories" },
  { id: 39, name: "Women Watch", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30", discount: "30% OFF", price: 2499, category: "Accessories" },
  { id: 40, name: "Men Belt", image: "https://images.unsplash.com/photo-1591348278900-019d30b6a6c6", discount: "25% OFF", price: 599, category: "Accessories" },

  // 🔥 EXTRA OUTFITS (to reach 60)
  { id: 41, name: "Men Formal Shirt", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf", discount: "50% OFF", price: 999, category: "Men Topwear" },
  { id: 42, name: "Women Party Dress", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae", discount: "60% OFF", price: 2199, category: "Women Dresses" },
  { id: 43, name: "Men Kurta", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633", discount: "55% OFF", price: 1499, category: "Men Ethnic" },
  { id: 44, name: "Women Maxi Dress", image: "https://images.unsplash.com/photo-1520974735194-6c53bfc8b81b", discount: "50% OFF", price: 1999, category: "Women Dresses" },
  { id: 45, name: "Men Sherwani", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c", discount: "40% OFF", price: 3999, category: "Men Ethnic" },

  { id: 46, name: "Women Ethnic Gown", image: "https://images.unsplash.com/photo-1625910513520-b6f6a1e9bdfb", discount: "65% OFF", price: 2899, category: "Women Ethnic" },
  { id: 47, name: "Men Nightwear Set", image: "https://images.unsplash.com/photo-1585386959984-a4155228f78d", discount: "45% OFF", price: 899, category: "Men Nightwear" },
  { id: 48, name: "Women Night Suit", image: "https://images.unsplash.com/photo-1618354691373-1f8c7b3e89b7", discount: "55% OFF", price: 999, category: "Women Nightwear" },
  { id: 49, name: "Men Flip Flops", image: "https://images.unsplash.com/photo-1600185365483-26d7b9a5f1c1", discount: "60% OFF", price: 499, category: "Footwear" },
  { id: 50, name: "Women Sandals", image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f", discount: "50% OFF", price: 1299, category: "Footwear" },

  { id: 51, name: "Men Track Suit", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6", discount: "45% OFF", price: 1999, category: "Men Sportswear" },
  { id: 52, name: "Women Sports T-Shirt", image: "https://images.unsplash.com/photo-1520975916090-3105956dac38", discount: "55% OFF", price: 799, category: "Women Sportswear" },
  { id: 53, name: "Men Gym Vest", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f", discount: "60% OFF", price: 499, category: "Men Sportswear" },
  { id: 54, name: "Women Yoga Pants", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246", discount: "50% OFF", price: 999, category: "Women Sportswear" },
  { id: 55, name: "Men Running Shoes", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77", discount: "40% OFF", price: 2999, category: "Footwear" },

  { id: 56, name: "Women Ethnic Skirt", image: "https://images.unsplash.com/photo-1583001809873-a128495da465", discount: "60% OFF", price: 1599, category: "Women Ethnic" },
  { id: 57, name: "Men Casual Kurta", image: "https://images.unsplash.com/photo-1602810318526-8fbe6f4b3e9d", discount: "55% OFF", price: 1399, category: "Men Ethnic" },
  { id: 58, name: "Women Crop Top", image: "https://images.unsplash.com/photo-1520975682031-ae40a47b16d8", discount: "50% OFF", price: 699, category: "Women Topwear" },
  { id: 59, name: "Men Printed Shirt", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a", discount: "45% OFF", price: 1099, category: "Men Topwear" },
  { id: 60, name: "Women Casual Dress", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae", discount: "65% OFF", price: 1899, category: "Women Dresses" }
];

export default arr;
