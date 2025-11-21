import { useState, useEffect } from "react";

export default function ProductsList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=10&skip=10&select=title,price,images"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const jsonData = await response.json();
        console.log("Products", jsonData);
        setProducts(jsonData.products);
      } catch (error) {
        console.error("Error fetching data:", error);
        // Handle error state, e.g., setError(error)
      }
    };

    fetchData();
  }, []);

  return (
    <ul>
      {products.map((item, index) => {
        return (
          <li key={item.title + index}>
            <h5>{item.title}</h5>
            <p>{item.price}</p>
            <img src={item.images[0]} alt={item.title} width={150} />

            {item.images.map((image, index) => {
              return <img key={index} src={image} alt="Random" width={100} />;
            })}
          </li>
        );
      })}
    </ul>
  );
}
