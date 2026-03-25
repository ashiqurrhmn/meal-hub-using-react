import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import FoodSection from "./components/FoodSection/FoodSection";
import { Suspense } from "react";

const foodDataRes = fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a").then(res=> res.json());

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Suspense fallback={<div>Loading...</div>} >
        <FoodSection foodDataRes={foodDataRes}></FoodSection>
      </Suspense>
      
    </>
  );
}

export default App;
