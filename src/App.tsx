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
    name: "compas",
    price: 1.0,
    category: "outils de charpentier",
    rating: 4.5,
    image: "./Users/reneguichard/Documents/collection_outils-1/images/outils 1 à 6.jpg",
    description: "outils compats"
  },
  {
    id: "2",
    name: "compas2",
    price: 24.99,
    category: "charpentier",
    rating: 4.2,
    image: "./Users/reneguichard/Documents/collection_outils-1/images/outils 7 à 10.jpg",
    description: "compas"
  },
  {
    id: "3",
    name: "compas3",
    price: 199.99,
    category: "charpentier",
    rating: 4.7,
    image: "./Users/reneguichard/Documents/collection_outils-1/images/outils 11 à 15.jpg",
    description: "outils compas"
  },
  {
    id: "4",
    name: "Haches",
    price: 12.99,
    category: "bucheron",
    rating: 4.3,
    image: "./Users/reneguichard/Documents/collection_outils-1/images/outils 16 à 21.jpg",
    description: "outils haches"
  },
  {
    id: "5",
    name: "Canne Compagnon",
    price: 89.99,
    category: "Accessories Compagnons",
    rating: 4.6,
    image: "/Users/reneguichard/Documents/collection_outils-1/images/outils 22.jpg",
    description: "Canne de compagnon"
  },
  {
    id: "6",
    name: "",
    price: 34.99,
    category: "outils ebeniste",
    rating: 4.4,
    image: "./Users/reneguichard/Documents/collection_outils-1/images/outils 23.jpg",
    description: "Rabbot"
  },
  {
    id: "7",
    name: "Cerpes grande de taille",
    price: 19.99,
    category: "Bucherons",
    rating: 4.8,
    image: "./Users/reneguichard/Documents/collection_outils-1/images/outils 24.jpg",
    description: "Cerpe de bucherons"
  },
  {
    id: "8",
    name: "Rabot sabot",
    price: 29.99,
    category: "ebeniste",
    rating: 4.1,
    image: "./Users/reneguichard/Documents/collection_outils-1/images/outils 25.jpg",
    description: "rabot en forme de sabot"
  },
  {
    id: "9",
    name: "Compas tonnelier",
    price: 59.99,
    category: "Tonnelier",
    rating: 4.3,
    image: "./Users/reneguichard/Documents/collection_outils-1/images/outils 26.jpg",
    description: "compats de tonnelier"
  },
  {
    id: "10",
    name: "Boitoirs",
    price: 45.99,
    category: "Mareéhal férrant",
    rating: 4.5,
    image: "./Users/reneguichard/Documents/collection_outils-1/images/outils 27 à 36.jpg",
    description: "Boutoires outils pour  maréchal férrant"
  },
  {
    id: "11",
    name: "hachoire de boucherie",
    price: 69.99,
    category: "Boucherie",
    rating: 4.4,
    image: "/Users/reneguichard/Documents/collection_outils-1/images/outils 37.jpg",
    description: "hachoire de boucherie"
  },
  {
    id: "12",
    name: "vilbrequin",
    price: 49.99,
    category: "Mesuisier",
    rating: 4.6,
    image: "/Users/reneguichard/Documents/collection_outils-1/images/outils 38.jpg",
    description: "vilbrequin de mesuisier"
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