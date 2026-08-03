import axios from 'axios';
import ProductCard from './Component/ProductTable.jsx'


async function getProducts() {
  try {
    const res = await fetch("http://localhost:5000/api/product");
    if (!res.ok) {
      console.error("Failed to fetch products:", res.status, res.statusText);
      return { products: [] };
    }

    const data = await res.json();
    return { products: Array.isArray(data.products) ? data.products : [] };
  } catch (error) {
    console.error("Error fetching products:", error);
    return { products: [] };
  }
}


const Product = async() => {
    const data = await getProducts();
  return (
    <>
    <ProductCard products={data.products} />
    </>
  )
}

export default Product
