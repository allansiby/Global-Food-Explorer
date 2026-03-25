import { useState,useEffect } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import FoodCard from "../../components/FoodCard/FoodCard";

import { fetchFoodsByCountry } from "../../services/foodService";

import "./FoodsByCountry.css";

const FoodsByCountry = () => {

const [foods,setFoods] = useState([]);
const [country,setCountry] = useState("Indian");
const [searchQuery, setSearchQuery] = useState("");

useEffect(()=>{

fetchFoodsByCountry(country).then(data => setFoods(data));

},[country])

const filteredFoods = foods ? foods.filter(food => 
  food.strMeal.toLowerCase().includes(searchQuery.toLowerCase())
) : [];

return(

<div className="app-container">

<Navbar/>

<div className="layout">

<Sidebar/>

<div className="content animate-fade-in">

<h2>Foods from {country}</h2>

<select
value={country}
onChange={(e)=>setCountry(e.target.value)}
>

<option>Indian</option>
<option>Italian</option>
<option>Canadian</option>
<option>Chinese</option>
<option>Mexican</option>
<option>American</option>
<option>Thai</option>
<option>French</option>

</select>

<div className="search-container">
<input 
  type="text" 
  placeholder="Search foods..." 
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  className="search-input"
/>
</div>

<div className="foods-container">

      {filteredFoods.map((food, index) => (
        <FoodCard key={food.idMeal} food={food} index={index} />
      ))}

</div>

</div>

</div>

</div>

)

};

export default FoodsByCountry;