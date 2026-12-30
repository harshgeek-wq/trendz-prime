import React, { useEffect, useState } from "react";
import "./index.css";
import Navbar from "../Navbar";
import Cookies from "js-cookie";
import ProductCard from "../ProductCard";
import { ThreeDots } from "react-loader-spinner";
import PrimeDeals from "../PrimeDeals";
import FilterSidebar from "../FilterSidebar";
import ProductHeader from "../ProductHeader";

const sortByOptions = [
  {
    id: "PRICE-HIGH",
    displayText: "Price (High-Low)",
  },
  {
    id: "PRICE-LOW",
    displayText: "Price (Low-High)",
  },
];
const ratingOptions = [
  {
    id: 4,
    displayText: "4 ★ & above",
  },
  {
    id: 3,
    displayText: "3 ★ & above",
  },
  {
    id: 2,
    displayText: "2 ★ & above",
  },
  {
    id: 1,
    displayText: "1 ★ & above",
  },
];

const filterByCategory = [
  {
    id: "BEAUTY",
    displayText: "Beauty",
  },
  {
    id: "FRAGRANCES",
    displayText: "Fragrances",
  },
  {
    id: "FURNITURE",
    displayText: "Furniture",
  },
  {
    id: "GROCERIES",
    displayText: "Groceries",
  },
];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("Loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [activeOptionId, setActiveOptionId] = useState(sortByOptions[1].id);
  const [activeCategory, setActiveCategory] = useState("");
  const [activeRating, setActiveRating] = useState("");
  const [search, setSearch] = useState("");
  const updateSearch = (search) => {
    setSearch(search);
  };

  const updateActiveRating = (rating) => {
    setActiveRating(rating);
  };

  const updateActiveOptions = (optionId) => {
    setActiveOptionId(optionId);
  };

  const updateActiveCategory = (category) => {
    console.log("setting category......");
    console.log(category);

    setActiveCategory(category);
  };

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("");
    setActiveRating("");
  };

  console.log("activeCategory:", activeCategory);

  // API CALL INSIDE USE-EFFECT TO GET ALL THE LIST OF PRODUCTS.
  // inside the api call, you must include the JWT token and make the request. Or else server won't alllow.
  // https://dummyjson.com/auth/products/search?q=phone
  useEffect(() => {
    const getProducts = async () => {
      const orderval = activeOptionId == sortByOptions[1].id ? "asc" : "desc";
      let baseurl = "https://dummyjson.com/auth/products";

      if (activeCategory) {
        baseurl = baseurl + `/category/${activeCategory}`;
      } else if (search) {
        baseurl = baseurl + `/search?q=${search}`;
      }

      // url or url/category/smartphone
      // url?params     or    url/caetgory/smartphone?order=lowtohigh&
      //                      url/search?q=green?order=lowtohigh&

      let separator = baseurl.includes("?") ? "&" : "?";

      baseurl = baseurl + `${separator}order=${orderval}&sortBy=price`;

      const jwt = Cookies.get("jwtToken");

      const options = {
        method: "GET",
        headers: {
          Authorization: `Bearer ${jwt}`,
          "Content-Type": "application/json",
        },
      };

      const response = await fetch(baseurl, options);

      if (response.ok) {
        setStatus("Success");
        const data = await response.json();
        let updatedData = data.products;
        if (activeRating) {
          updatedData = updatedData.filter(
            (product) => product.rating >= parseInt(activeRating),
          );
        }

        if (search) {
          updatedData = updatedData.filter((product) =>
            product.title.toLowerCase().includes(search.toLowerCase()),
          );
        }

        setProducts(updatedData);
      } else {
        setStatus("Failure");
        const data = await response.json();

        setErrorMessage(data.message);
      }
    };

    getProducts();
  }, [activeCategory, activeOptionId, activeRating, search]);

  const renderSuccessView = () => (
    <div className="products">
      {products.map((item) => (
        <ProductCard item={item} key={item.id} />
      ))}
    </div>
  );

  const renderLoadingView = () => (
    <div className="loader-container">
      <ThreeDots
        visible={true}
        height="80"
        width="80"
        color="#4fa94d"
        radius="9"
        ariaLabel="three-dots-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );

  const renderFailureView = () => (
    <div className="failure-container">
      <h2>{errorMessage}</h2>
    </div>
  );

  const renderSwitch = () => {
    switch (status) {
      case "Success":
        return renderSuccessView();

      case "Failure":
        return renderFailureView();

      case "Loading":
        return renderLoadingView();

      default:
        return null;
    }
  };

  return (
    <>
      <Navbar />
      <PrimeDeals />

      <div className="container">
        <FilterSidebar
          activeCategory={activeCategory}
          updateActiveCategory={updateActiveCategory}
          filterByCategory={filterByCategory}
          ratingOptions={ratingOptions}
          activeRating={activeRating}
          updateActiveRating={updateActiveRating}
          search={search}
          updateSearch={updateSearch}
          resetFilters={resetFilters}
        />

        <div className="productsSection">
          <ProductHeader
            sortByOptions={sortByOptions}
            activeOptionId={activeOptionId}
            updateActiveOptions={updateActiveOptions}
          />
          {renderSwitch()}
        </div>
      </div>
    </>
  );
};

export default Products;
