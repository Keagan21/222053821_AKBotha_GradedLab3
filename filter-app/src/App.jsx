import { useState, useEffect } from 'react';
import ProductList from './ProductList';
import SearchBar from './SearchBar';
import './App.css';

export default function App() {
  const [products, setProducts] = useState([]); 
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setselectedCategory] = useState('categories');
  const [showInStock, setshowInStock] = useState(false);
  const [filteredProducts, setfilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);


  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();

        const adaptedProducts = data.map(item => ({
          id: item.id,
          name: item.title,
          category: item.category,
          price: item.price,
          image: item.image,
          inStock: true 
        }));

        setProducts(adaptedProducts);
        setfilteredProducts(adaptedProducts);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  
  useEffect(() => {
    let currentFilteredProducts = products;

    if (searchQuery) {
      currentFilteredProducts = currentFilteredProducts.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'categories') {
      currentFilteredProducts = currentFilteredProducts.filter(
        product => product.category === selectedCategory
      );
    }

    if (showInStock) {
      currentFilteredProducts = currentFilteredProducts.filter(
        product => product.inStock
      );
    }

    setfilteredProducts(currentFilteredProducts);
  }, [searchQuery, selectedCategory, showInStock, products]);


  const categories = [...new Set(products.map(product => product.category))];

  return (
    <div className="container">
      <h1>Product Catalog</h1>
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setselectedCategory}
        showInStock={showInStock}
        onInStockChange={setshowInStock}
        categories={categories}
      />

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">Failed to load products.</p>}
      {!loading && !error && filteredProducts.length === 0 && (
        <p className="no-results">No products found.</p>
      )}

      {!loading && !error && <ProductList products={filteredProducts} />}
    </div>
  );
}


