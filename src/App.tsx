import { useState, useMemo } from "react";
import { SearchAndFilter } from "./components/SearchAndFilter";
import { ProductGrid } from "./components/ProductGrid";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  rating: number;
  image: string;
  description: string;
}

// Mock product data
const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    category: "Electronics",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life."
  },
  {
    id: "2",
    name: "Organic Cotton T-Shirt",
    price: 24.99,
    category: "Clothing",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    description: "Comfortable, breathable organic cotton t-shirt available in multiple colors."
  },
  {
    id: "3",
    name: "Smart Fitness Watch",
    price: 199.99,
    category: "Electronics",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=400&fit=crop",
    description: "Advanced fitness tracking with heart rate monitor, GPS, and sleep tracking."
  },
  {
    id: "4",
    name: "Ceramic Coffee Mug",
    price: 12.99,
    category: "Home & Kitchen",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400&h=400&fit=crop",
    description: "Handcrafted ceramic mug perfect for your morning coffee or afternoon tea."
  },
  {
    id: "5",
    name: "Leather Crossbody Bag",
    price: 89.99,
    category: "Accessories",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    description: "Premium leather crossbody bag with adjustable strap and multiple compartments."
  },
  {
    id: "6",
    name: "Yoga Mat",
    price: 34.99,
    category: "Sports & Outdoors",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop",
    description: "Non-slip yoga mat with extra cushioning and carrying strap included."
  },
  {
    id: "7",
    name: "Stainless Steel Water Bottle",
    price: 19.99,
    category: "Sports & Outdoors",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    description: "Double-walled insulated water bottle keeps drinks cold for 24h or hot for 12h."
  },
  {
    id: "8",
    name: "Wireless Phone Charger",
    price: 29.99,
    category: "Electronics",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=400&h=400&fit=crop",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices."
  },
  {
    id: "9",
    name: "Canvas Sneakers",
    price: 59.99,
    category: "Clothing",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    description: "Classic canvas sneakers with comfortable sole and timeless design."
  },
  {
    id: "10",
    name: "Reading Lamp",
    price: 45.99,
    category: "Home & Kitchen",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    description: "Adjustable LED reading lamp with dimmer control and USB charging port."
  },
  {
    id: "11",
    name: "Backpack",
    price: 69.99,
    category: "Accessories",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    description: "Durable backpack with laptop compartment and water-resistant exterior."
  },
  {
    id: "12",
    name: "Bluetooth Speaker",
    price: 49.99,
    category: "Electronics",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    description: "Portable Bluetooth speaker with 360-degree sound and 12-hour battery life."
  }
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  // Get unique categories from products
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(MOCK_PRODUCTS.map(product => product.category))];
    return uniqueCategories.sort();
  }, []);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = MOCK_PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "price":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return a.rating - b.rating;
        case "rating-desc":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2">Collections d'Outils</h1>
          <p className="text-muted-foreground">Tous les différents Outils</p>
        </div>

        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          categories={categories}
        />

        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            Showing {filteredAndSortedProducts.length} of {MOCK_PRODUCTS.length} products
          </p>
        </div>

        <ProductGrid products={filteredAndSortedProducts} />
      </div>
    </div>
  );
}