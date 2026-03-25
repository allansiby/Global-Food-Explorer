export const fetchFoodsByCountry = async (country) => {

  try {

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`
    );

    const data = await response.json();

    return data.meals;

  } catch (error) {

    console.error("Error fetching foods:", error);

    return [];

  }

};