import React, { useState } from "react";
import LoginPage from "./components/LoginPage";
import { Route, BrowserRouter, Routes } from "react-router-dom";
import Home from "./components/Home";
import Cart from "./components/Cart";
import Products from "./components/Products";
import ProtectedRoute from "./components/ProtectedRoute";
import Notfound from "./components/Notfound";
import { Navigate } from "react-router-dom";
import ProductItemDetails from "./components/ProductItemDetails";
import CartContext from "./context/CartContent";
const App = () => {
  // ./login ---> <Login />
  // ./ --------> <Home />
  // ./products -> <Products />

  // amazon.com/login
  // amazon.com/cart
  // amazon.com/login

  

  // cart = [{id: 1, name: "Lemon", price: 100, Qty: 1}, {id: 3, name: "chilly", price: 120, Qty: 4}]


  // productObj = {id: 1, name: "Lemon", price: 100, Qty: 3}

  const [cart, setCart] = useState([]);
  

  const updateCart = (productobj) => {
    const productExists=cart.find((eachObj)=>eachObj.id==productobj.id)
    if (productExists){
      const updatedCart=cart.map((eachObj)=>{
        if(eachObj.id==productobj.id){
          return{...eachObj,quantity:eachObj.quantity+1}
        }
        else{
          return eachObj
        }
      }
      )
      setCart(updatedCart)


    }else{


    
    setCart((prevCart) => [...prevCart, productobj]);
    }
  };

  return (
    <BrowserRouter>
      <CartContext.Provider value={{ cart, updateCart }}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductItemDetails />} />
          </Route>

          <Route path="/notfound" element={<Notfound />} />
          <Route path="*" element={<Navigate to="/notfound" replace />} />
        </Routes>
      </CartContext.Provider>
    </BrowserRouter>
  );
};

export default App;
//when an event happens and you want to navigate then we use usenavigate function
//navigate component we use on the case when you want to redirect to other component based on conditions and not event

// SCENARIO-1
// When an authenticated user tries to access the Login page ---->   trendzprime.com/login ---> Redirect to Home page

// SCENARIO-2
// When an un-authenticated user tries to access the Home page ---> trendzprime.com/ --------> Redirect him to the Login page
