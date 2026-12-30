import "./index.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Cookies from "js-cookie";
import { Grid } from "react-loader-spinner";
import ProductCard from "../ProductCard";
import Navbar from "../Navbar";
import { useContext } from "react";
import CartContext from "../../context/CartContent";

let apiStatusContstants = {
  initial: "INITIAL",
  loading: "LOADING",
  success: "SUCCESS",
  failure: "FAILURE",
};

const products = [
  {
    id: 1,
    name: "batman",
    category: "hero",
    price: "$0.79",
    rating: "3.53 ★",
    image: "",
  },
  {
    id: 2,
    name: "ironman",
    category: "hero",
    price: "$1.99",
    rating: "4.20 ★",
    image: "",
  },
  {
    id: 3,
    name: "thanos",
    category: "villain",
    price: "$0.99",
    rating: "4.10 ★",
    image: "",
  },
  {
    id: 4,
    name: "dr.doom",
    category: "villain",
    price: "$1.49",
    rating: "4.50 ★",
    image: "",
  },
];

const ProductItemDetails = () => {
  const { updateCart } = useContext(CartContext);

  const [quantity, setQuantity] = useState(1);
  const [productDetails, setProductDetails] = useState({});
  const [apiStatus, setApiStatus] = useState(apiStatusContstants.loading);
  const [similarProductData, setSimilarProductData] = useState([]);
  const { id } = useParams();

  const addQuantity = () => {
    setQuantity(quantity + 1);
  };

  const removeQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };
  const addtoCart = () => {
    updateCart({ ...productDetails, quantity });
  };
  useEffect(() => {
    const getProductDetails = async () => {
      const url = `https://dummyjson.com/auth/products/${id}`;
      const options = {
        method: "GET",
        headers: {
          Authorization: `Bearer ${Cookies.get("jwtToken")}`,
        },
      };
      setApiStatus(apiStatusContstants.loading);

      const response = await fetch(url, options);
      console.log(response);

      const call = await response.json();
      if (response.ok) {
        let url2 = `https://dummyjson.com/products/category/${call.category}`;
        let response2 = await fetch(url2, options);
        console.log(response2);
        const call2 = await response2.json();
        console.log(call2);
        setSimilarProductData(call2.products);

        setProductDetails(call);
        setApiStatus(apiStatusContstants.success);
      } else {
        setApiStatus(apiStatusContstants.failure);
      }
      console.log(call);
    };
    getProductDetails();
  }, []);

  const renderSuccessView = () => {
    return (
      <>
        <div className="main-product">
          <div className="image-box">
            <img src={productDetails.images[0]} alt="" />
          </div>

          <div className="details">
            <h1>{productDetails.title}</h1>

            <h2>₹ {productDetails.price}</h2>

            <div className="rating-stock">
              <span className="rating">{productDetails.rating} ★</span>
              <span>{productDetails.stock} left in stock</span>
            </div>

            <p className="description">{productDetails.description}</p>

            <p className="brand">
              <b>Brand:</b>{" "}
              {productDetails.brand ? productDetails.brand : "N/A"}
            </p>

            <div className="quantity">
              <button onClick={removeQuantity}>-</button>
              <span>{quantity}</span>
              <button onClick={addQuantity}>+</button>
            </div>

            <button className="cart-button" onClick={addtoCart}>
              ADD TO CART
            </button>
          </div>
        </div>

        <div className="similar">
          <h2>Similar Products</h2>

          <div className="product-list">
            {similarProductData.map((product) => (
              <ProductCard item={product} />
            ))}
          </div>
        </div>
      </>
    );
  };
  const renderLoadingView = () => {
    return (
      <div className="loading-view">
        <Grid
          visible={true}
          height="80"
          width="80"
          color="#4fa94d"
          ariaLabel="grid-loading"
          radius="12.5"
          wrapperStyle={{}}
          wrapperClass="grid-wrapper"
        />
      </div>
    );
  };
  const renderFailureView = () => {
    return <h1>Failing......</h1>;
  };

  const renderSwitch = () => {
    switch (apiStatus) {
      case apiStatusContstants.loading:
        return renderLoadingView();
      case apiStatusContstants.success:
        return renderSuccessView();
      case apiStatusContstants.failure:
        return renderFailureView();
    }
  };

  return (
    <>
      <Navbar />
      <div className="page">{renderSwitch()}</div>
    </>
  );
};

export default ProductItemDetails;
