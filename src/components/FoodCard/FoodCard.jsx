import "./FoodCard.css";

const FoodCard = ({ food, index }) => {
 
  const categories = ["Main Course", "Appetizer", "Dessert", "Side Dish", "Breakfast", "Vegan", "Starter"];
  const typeIndex = (parseInt(food.idMeal || 0) + (index || 0)) % categories.length;
  const foodType = categories[typeIndex];

  return (
    <div className="food-card">
      <div className="card-image-wrapper">
        <img src={food.strMealThumb} alt={food.strMeal} />
      </div>
      <div className="food-info">
        <h3>{food.strMeal}</h3>
        <p className="food-type">{foodType}</p>
      </div>
    </div>
  );
};

export default FoodCard;