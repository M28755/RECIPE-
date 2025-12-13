const searchbox = document.querySelector(`.searchbox`);
const searchBtn = document.querySelector(`.searchBtn`);

const recipeContainer = document.querySelector(`.recipe-container`);
const recipeDetailsContent = document.querySelector(`.recipe-details-content`);
const recipeCloseBtn = document.querySelector(`.recipe-close-btn`);
//function to get recipes
const fetchRecipes = async (query) => {
    recipeContainer.innerHTML = "Fetching Recipes...."
    const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`);
    const response = await data.json();//convert response to json

    recipeContainer.innerHTML = ""//it clears container before showing result
    response.meals.forEach(meal => {
        const recipeDiv = document.createElement(`div`);
        recipeDiv.classList.add(`recipe`);
        recipeDiv.innerHTML = `
          
           
           <img src=" ${meal.strMealThumb}" >
           
           <h3> ${meal.strMeal}</h3>
           <p><span>${meal.strArea}</span> Dish</p>
           <p> Belongs to <span>${meal.strCategory}</span> Category</p>
        
        `
        const button = document.createElement(`button`);
        button.textContent = "View Recipe";
        recipeDiv.appendChild(button);
        //adding eventlistener to recipe button
        button.addEventListener(`click`, () => {
            openRecipePopup(meal);
        });



        recipeContainer.appendChild(recipeDiv);
        // console.log(meal);
    });
    // console.log(response.meals[0]);
}
//function to fetch ingredient and measurements
const fetchIngredients = (meal) => {

    let ingredientList = "";
    let i;
    //a loop for ingredient slots
    for (i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];// ingredient name
        if (ingredient) {
            const measure = meal[`strMeasure${i}`];//measurement
            ingredientList += `<li> ${measure} ${ingredient}</li>`
        }
        else {
            break;
        }
    }
    return ingredientList;//it will return the formatted list

}
//function to open recipe popup with details
const openRecipePopup = (meal) => {
    recipeDetailsContent.innerHTML = `
     <h2 class ="recipeName">${meal.strMeal}</h2>
     <h3>Ingredients:</h3>
     <ul  class="ingredientList">${fetchIngredients(meal)}</ul>
     
     <div>
            <h3>Instruction:</h3>

            <p class="recipeInstructions">${meal.strInstructions}</p>
         </div>   
    `
    //show popup by displaying in blocks
    recipeDetailsContent.parentElement.style.display = "block";
}
//closing the popup when th button is clicked
recipeCloseBtn.addEventListener(`click`, () => {
    recipeDetailsContent.parentElement.style.display = "none";

});
searchBtn.addEventListener(`click`, (e) => {
    e.preventDefault();//prevent page reload
    const searchInput = searchbox.value.trim();
    if (!searchInput) return;

    // Save to localStorage
    let recentSearches = JSON.parse(localStorage.getItem("recentSearches")) || [];
    if (!recentSearches.includes(searchInput)) {
        recentSearches.unshift(searchInput); // add to beginning
        if (recentSearches.length > 5) recentSearches.pop(); // limit to 5 items
        localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
    }
    //fetch recipe for search term
    fetchRecipes(searchInput);
    //function to show recent searches 
    const showRecentSearches = () => {
        const container = document.querySelector(".recent-searches");
        const recentSearches = JSON.parse(localStorage.getItem("recentSearches")) || [];

        container.innerHTML = "";//clear old buttons
        recentSearches.forEach(item => {
            const btn = document.createElement("button");
            btn.textContent = item;
            btn.classList.add("recent-btn");
            //upon clicking recent research button the recipe is fetched
            btn.addEventListener("click", () => {
                searchbox.value = item;
                fetchRecipes(item);
            });
            container.appendChild(btn);
        });
    };
    //display recent researches
    showRecentSearches();




})