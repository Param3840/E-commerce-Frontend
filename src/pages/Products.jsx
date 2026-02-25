import React, { useState, useContext } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { CartContext } from "../context/CartContext";

function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const { addToCart } = useContext(CartContext);

const products = [
  { 
    id: 1,
    image: "/images/bedtable.jpg",
    name: "Bed Table",
    price: 1200,
    stock: 20,
    description: "Multipurpose folding table for home and office use.",
    features: [
      "Durable wooden build",
      "Foldable design for easy storage",
      "Lightweight and portable",
      "Perfect for study or work from home"
    ],
    delivery: "🚚 Delivery in 3–5 business days",
    discount: "🎁 15% off with coupon TABLE15"
  },
  { 
    id: 2,
    image: "/images/board.jpg",
    name: "Digital Writing Board",
    price: 500,
    stock: 15,
    description: "Portable digital writing board for study and office work.",
    features: [
      "Lightweight design",
      "Reusable writing surface",
      "Battery included",
      "One-touch erase button"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 5% off with coupon BOARD5"
  },
 {
  id: 3,
  image: "/images/shirt.jpg",
  name: "Premium Cotton Shirt",
  price: 1499,
  stock: 25,
  description: "Premium quality cotton shirt perfect for casual and formal wear.",
  features: [
    "100% pure cotton fabric",
    "Breathable and comfortable",
    "Slim fit design",
    "Machine washable",
    "Available in multiple sizes"
  ],
  delivery: "🚚 Delivery in 2–4 business days",
  discount: "🎁 10% off with coupon SHIRT10"
},
  { 
    id: 4,
    image: "/images/earphone.jpg",
    name: "Wireless Earphone",
    price: 1500,
    stock: 25,
    description: "Wireless earphones with crystal clear audio quality.",
    features: [
      "Bluetooth connectivity",
      "Long battery backup",
      "Built-in microphone",
      "Compact charging case"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 12% off with coupon WIRE12"
  },
  { 
    id: 5,
    image: "/images/elephantdecoration.jpg",
    name: "Elephant Decor",
    price: 2000,
    stock: 10,
    description: "Beautiful decorative elephant showpiece for home decor.",
    features: [
      "Premium resin material",
      "Handcrafted design",
      "Elegant finish",
      "Perfect for living room decor"
    ],
    delivery: "🚚 Delivery in 4–6 business days",
    discount: "🎁 8% off with coupon DECOR8"
  },
  { 
    id: 6,
    image: "/images/facewash.jpg",
    name: "Facewash",
    price: 300,
    stock: 40,
    description: "Gentle facewash suitable for all skin types.",
    features: [
      "Deep cleansing formula",
      "Removes dirt and oil",
      "Dermatologically tested",
      "Refreshing fragrance"
    ],
    delivery: "🚚 Delivery in 2–3 business days",
    discount: "🎁 5% off with coupon FACE5"
  },
  { 
    id: 7,
    image: "/images/glasses.jpg",
    name: "Stylish Glasses",
    price: 700,
    stock: 18,
    description: "Trendy glasses with durable frame and UV protection.",
    features: [
      "UV protection lenses",
      "Lightweight frame",
      "Modern design",
      "Comfortable nose pads"
    ],
    delivery: "🚚 Delivery in 3–5 business days",
    discount: "🎁 7% off with coupon GLASS7"
  },
  { 
    id: 8,
    image: "/images/headphone.jpg",
    name: "Headphone",
    price: 2500,
    stock: 22,
    description: "Over-ear headphones with superior sound quality.",
    features: [
      "Deep bass sound",
      "Noise isolation",
      "Adjustable headband",
      "Built-in mic"
    ],
    delivery: "🚚 Delivery in 1–3 business days",
    discount: "🎁 10% off with coupon HEAD10"
  },
  { 
    id: 9,
    image: "/images/hplaptop.jpg",
    name: "HP Laptop",
    price: 55000,
    stock: 8,
    description: "Powerful HP laptop suitable for work and gaming.",
    features: [
      "Intel i5 processor",
      "8GB RAM",
      "512GB SSD",
      "15.6-inch Full HD display"
    ],
    delivery: "🚚 Delivery in 3–6 business days",
    discount: "🎁 5% off with coupon HP5"
  },
  { 
    id: 10,
    image: "/images/ikigaibook.jpg",
    name: "Ikigai Book",
    price: 400,
    stock: 35,
    description: "Inspirational book about finding purpose in life.",
    features: [
      "Best-selling book",
      "Easy to read",
      "Motivational content",
      "High-quality print"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 6% off with coupon BOOK6"
  },
  { 
    id: 11,
    image: "/images/jeans.jpg",
    name: "Jeans",
    price: 1200,
    stock: 20,
    description: "Comfortable slim-fit jeans for everyday wear.",
    features: [
      "Premium denim fabric",
      "Stretchable material",
      "Stylish design",
      "Machine washable"
    ],
    delivery: "🚚 Delivery in 3–5 business days",
    discount: "🎁 10% off with coupon JEANS10"
  },
  { 
    id: 12,
    image: "/images/jucier.jpg",
    name: "Juicer",
    price: 3500,
    stock: 12,
    description: "High-speed juicer for fresh and healthy juices.",
    features: [
      "Powerful motor",
      "Easy to clean",
      "Stainless steel blades",
      "Compact design"
    ],
    delivery: "🚚 Delivery in 3–5 business days",
    discount: "🎁 12% off with coupon JUICE12"
  },
  { 
    id: 13,
    image: "/images/mat.jpg",
    name: "Yoga Mat",
    price: 600,
    stock: 25,
    description: "Anti-slip yoga mat for exercise and meditation.",
    features: [
      "Non-slip surface",
      "Lightweight",
      "Water resistant",
      "Easy to carry"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 5% off with coupon YOGA5"
  },
  { 
    id: 14,
    image: "/images/oppo.jpg",
    name: "Oppo Phone",
    price: 18000,
    stock: 14,
    description: "Latest Oppo smartphone with advanced camera features.",
    features: [
      "50MP camera",
      "6GB RAM",
      "128GB storage",
      "Fast charging support"
    ],
    delivery: "🚚 Delivery in 2–5 business days",
    discount: "🎁 8% off with coupon OPPO8"
  },
  { 
    id: 15,
    image: "/images/opppobuds.jpg",
    name: "Oppo Buds",
    price: 2500,
    stock: 20,
    description: "Wireless earbuds with immersive sound quality.",
    features: [
      "Bluetooth 5.0",
      "Noise reduction",
      "Long battery life",
      "Fast charging case"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 10% off with coupon BUDS10"
  },
  { 
    id: 16,
    image: "/images/pumashoes.jpg",
    name: "Puma Shoes",
    price: 4000,
    stock: 16,
    description: "Comfortable and stylish Puma running shoes.",
    features: [
      "Breathable material",
      "Cushioned sole",
      "Lightweight design",
      "Durable outsole"
    ],
    delivery: "🚚 Delivery in 3–5 business days",
    discount: "🎁 15% off with coupon PUMA15"
  },
 {
  id: 17,
  image: "/images/philipstrimmer.jpg",
  name: "Philips Beard Trimmer",
  price: 2299,
  stock: 18,
  description: "Philips beard trimmer with precision trimming and long battery life.",
  features: [
    "Self-sharpening stainless steel blades",
    "Up to 90 minutes cordless use",
    "Adjustable length settings",
    "Fast USB charging",
    "Skin-friendly rounded tips"
  ],
  delivery: "🚚 Delivery in 2–3 business days",
  discount: "🎁 12% off with coupon TRIM12"
},
  { 
    id: 18,
    image: "/images/smartwatch.jpg",
    name: "Smartwatch",
    price: 5000,
    stock: 12,
    description: "Smartwatch with fitness tracking and notifications.",
    features: [
      "Heart rate monitor",
      "Step counter",
      "Water resistant",
      "Bluetooth connectivity"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 10% off with coupon WATCH10"
  },
  { 
    id: 19,
    image: "/images/tshirt.jpg",
    name: "T-Shirt",
    price: 600,
    stock: 30,
    description: "Comfortable cotton T-shirt for casual wear.",
    features: [
      "Soft fabric",
      "Regular fit",
      "Breathable",
      "Fade-resistant color"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 5% off with coupon TEE5"
  },
  { 
    id: 20,
    image: "/images/walker.jpg",
    name: "Walker",
    price: 3000,
    stock: 9,
    description: "Baby walker with safety features and smooth wheels.",
    features: [
      "Adjustable height",
      "Comfortable seat",
      "Sturdy frame",
      "Safe locking system"
    ],
    delivery: "🚚 Delivery in 4–6 business days",
    discount: "🎁 10% off with coupon WALK10"
  },
   {
    id: 21,
    image: "/images/colorbotstella ceiling fan remote control.jpg",
    name: "Colorbot Stella Ceiling Fan",
    price: 3200,
    stock: 18,
    description: "Premium ceiling fan with remote control for convenient operation.",
    features: [
      "Remote control included",
      "Energy efficient motor",
      "Silent performance",
      "Modern stylish design"
    ],
    delivery: "🚚 Delivery in 3–5 business days",
    discount: "🎁 10% off with coupon FAN10"
  },
  {
    id: 22,
    image: "/images/full 6 pack holi colour450gsm.jpg",
    name: "Holi Colour Pack (6 Pack)",
    price: 450,
    stock: 50,
    description: "Safe and skin-friendly holi colour pack for festival celebrations.",
    features: [
      "450 GSM premium quality",
      "Non-toxic and eco-friendly",
      "Bright vibrant colors",
      "Easy to wash"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 5% off with coupon HOLI5"
  },
  {
    id: 23,
    image: "/images/supples baby diapers.jpg",
    name: "Supples Baby Diapers",
    price: 799,
    stock: 35,
    description: "Comfortable and leak-proof baby diapers for all-day protection.",
    features: [
      "Ultra soft material",
      "Leak lock protection",
      "Breathable fabric",
      "Suitable for sensitive skin"
    ],
    delivery: "🚚 Delivery in 2–3 business days",
    discount: "🎁 8% off with coupon BABY8"
  },
  {
    id: 24,
    image: "/images/LGSmartChoicewashingmachine.jpg",
    name: "LG Smart Choice Washing Machine",
    price: 28500,
    stock: 10,
    description: "Fully automatic washing machine with smart wash technology.",
    features: [
      "Smart inverter technology",
      "Energy efficient",
      "Multiple wash programs",
      "Low noise operation"
    ],
    delivery: "🚚 Delivery in 4–7 business days",
    discount: "🎁 7% off with coupon LG7"
  },
  {
    id: 25,
    image: "/images/OnePlus15.jpg",
    name: "OnePlus 15 Smartphone",
    price: 42999,
    stock: 15,
    description: "Latest OnePlus smartphone with high performance and premium design.",
    features: [
      "12GB RAM",
      "256GB storage",
      "120Hz AMOLED display",
      "Fast charging support"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 5% off with coupon OP5"
  },
  {
    id: 26,
    image: "/images/panasonic1.5tonac.jpg",
    name: "Panasonic 1.5 Ton AC",
    price: 38999,
    stock: 12,
    description: "Energy-efficient 1.5 ton air conditioner for powerful cooling.",
    features: [
      "5-star energy rating",
      "Turbo cooling mode",
      "Anti-dust filter",
      "Low power consumption"
    ],
    delivery: "🚚 Delivery in 3–6 business days",
    discount: "🎁 10% off with coupon AC10"
  },
  {
    id: 27,
    image: "/images/redminote15pro+5g.jpg",
    name: "Redmi Note 15 Pro+ 5G",
    price: 24999,
    stock: 20,
    description: "High-speed 5G smartphone with powerful performance.",
    features: [
      "108MP camera",
      "8GB RAM",
      "Fast charging",
      "5G connectivity"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 6% off with coupon REDMI6"
  },
  {
    id: 28,
    image: "/images/safaripentagonpro8wheels.jpg",
    name: "Safari Pentagon Pro Trolley Bag",
    price: 4500,
    stock: 22,
    description: "Durable travel trolley bag with 8 smooth spinner wheels.",
    features: [
      "8-wheel spinner system",
      "Lightweight hard shell",
      "TSA lock",
      "Spacious compartments"
    ],
    delivery: "🚚 Delivery in 3–5 business days",
    discount: "🎁 12% off with coupon TRAVEL12"
  },
  {
    id: 29,
    image: "/images/dumbbells.jpg",
    name: "Dumbbells Set",
    price: 2200,
    stock: 30,
    description: "Adjustable dumbbells set for home gym workouts.",
    features: [
      "Adjustable weights",
      "Durable grip",
      "Ideal for strength training",
      "Compact storage"
    ],
    delivery: "🚚 Delivery in 2–4 business days",
    discount: "🎁 10% off with coupon FIT10"
  },
  {
    id: 30,
    image: "/images/mortein.jpg",
    name: "Mortein Mosquito Spray",
    price: 250,
    stock: 60,
    description: "Powerful mosquito killer spray for home protection.",
    features: [
      "Instant kill formula",
      "Long-lasting protection",
      "Safe for indoor use",
      "Easy spray bottle"
    ],
    delivery: "🚚 Delivery in 1–3 business days",
    discount: "🎁 5% off with coupon SAFE5"
  },
  {
    id: 31,
    image: "/images/cetaphilGentleskincleanser.jpg",
    name: "Cetaphil Gentle Skin Cleanser",
    price: 550,
    stock: 40,
    description: "Dermatologist-recommended gentle skin cleanser for daily use.",
    features: [
      "Suitable for all skin types",
      "Soap-free formula",
      "Hydrating cleanser",
      "Non-irritating"
    ],
    delivery: "🚚 Delivery in 2–3 business days",
    discount: "🎁 8% off with coupon SKIN8"
  },
  {
  id: 34,
  image: "/images/panasonic25Lsolomicrowave.jpg",
  name: "Panasonic 25L Solo Microwave Oven",
  price: 8999,
  stock: 12,
  description: "Panasonic 25L Solo Microwave Oven is ideal for reheating, cooking, and defrosting. It offers powerful performance with easy-to-use controls and a spacious design suitable for families.",
  features: [
    "25 Litres capacity",
    "900W high power output",
    "Multiple power levels",
    "Auto cook menus",
    "Defrost function",
    "Durable stainless steel cavity"
  ],
  delivery: "🚚 Delivery in 3–6 business days",
  discount: "🎁 10% off with coupon MICRO10"
},
];

  // ✅ state to control how many products are visible
  const [visibleCount, setVisibleCount] = useState(20);

  // ✅ filter products based on search term
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ slice products to show only visibleCount
  const visibleProducts = filteredProducts.slice(0, visibleCount);

  // ✅ handle view more
 const handleViewMore = () => { setVisibleCount((prev) => { 
  const newCount = prev + 12; return newCount > products.length ? products.length : newCount;
 });
 };

  return (
    <div style={{ paddingTop: "70px" }}>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", padding: "20px" }}>
        {visibleProducts.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAddToCart={addToCart}
          />
        ))}
      </div>

      {/* ✅ View More button */}
      {visibleCount < products.length && (
        <div style={{ textAlign: "center", margin: "20px" }}>
          <button 
            onClick={handleViewMore} 
            disabled={visibleCount >= products.length}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#2563eb",
              color: "#fff",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            {visibleCount >= products.length ? "No More Products" : "View More"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Products;
