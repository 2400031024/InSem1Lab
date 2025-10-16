import React, { useState } from 'react';

const products = [
    { name: "Notebook", price: 100, category: "Stationery" },
    { name: "Laptop Bag", price: 1200, category: "Bags" },
    { name: "Pen", price: 20, category: "Stationery" },
    { name: "Headphones", price: 800, category: "Electronics" },
    { name: "Charger", price: 350, category: "Electronics" }
];

const categories = ["All", "Stationery", "Bags", "Electronics"];

function ProductList() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(product => product.category === selectedCategory);

    return (
        <div>
            <h2>Product List</h2>
            <div>
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        style={{ 
                            margin: '4px', 
                            backgroundColor: selectedCategory === category ? '#040404ff' : '#63babaff'
                        }}
                    >
                        {category}
                    </button>
                ))}
            </div>
            <ul>
                {filteredProducts.map((product, idx) => (
                    <li key={idx}>
                        {product.name} - ₹{product.price} ({product.category})
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ProductList;