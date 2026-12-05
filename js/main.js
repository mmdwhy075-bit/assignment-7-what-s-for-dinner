const recipes = [

    {
        title: "Beef Tacos",
        description: "Flavorful Mexican tacos with seasoned ground beef",
        difficulty: "Easy",
        cuisine: "American",
        rating: "4.6",
        prep: "15 min",
        cook: "20 min",
        servings: "4 people",

        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1000&q=85",

        ingredients: [
            "500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar cheese",
            "Sour cream",
            "Salsa"
        ],

        instructions: [
            "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
            "Add diced onion and cook until softened, about 5 minutes.",
            "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
            "Warm taco shells according to package directions.",
            "Fill each shell with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, sour cream and salsa. Serve warm."
        ],

        nutrition: [
            ["🔥", "Calories", "420 kcal"],
            ["🏋️", "Protein", "26g"],
            ["🌾", "Carbohydrates", "32g"],
            ["💧", "Fat", "20g"],
            ["🌱", "Fiber", "4g"],
            ["🧂", "Sodium", "780mg"]
        ],

        tips: [
            "Drain excess fat from beef for healthier tacos",
            "Warm shells in oven for better texture",
            "Prepare all toppings before cooking beef",
            "Use ground turkey for a lighter option"
        ]
    },

    {
        title: "Creamy Chicken Pasta",
        description: "A comforting pasta dish with creamy garlic chicken",
        difficulty: "Medium",
        cuisine: "Italian",
        rating: "4.8",
        prep: "10 min",
        cook: "25 min",
        servings: "3 people",

        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=1000&q=85",

        ingredients: [
            "300g pasta",
            "2 chicken breasts, sliced",
            "2 cloves garlic, minced",
            "1 cup cooking cream",
            "1/2 cup grated parmesan",
            "1 tablespoon olive oil",
            "Salt and black pepper",
            "Fresh parsley"
        ],

        instructions: [
            "Cook pasta in salted boiling water according to the package.",
            "Heat olive oil in a pan and cook the chicken until golden and fully cooked.",
            "Add garlic and stir for about 30 seconds.",
            "Pour in the cooking cream and add parmesan.",
            "Season with salt and black pepper, then simmer until the sauce thickens.",
            "Add drained pasta and toss until coated. Finish with parsley."
        ],

        nutrition: [
            ["🔥", "Calories", "510 kcal"],
            ["🏋️", "Protein", "34g"],
            ["🌾", "Carbohydrates", "48g"],
            ["💧", "Fat", "19g"],
            ["🌱", "Fiber", "3g"],
            ["🧂", "Sodium", "620mg"]
        ],

        tips: [
            "Save a little pasta water to loosen the sauce",
            "Cut chicken into similar-sized pieces for even cooking",
            "Add parmesan gradually for a smooth sauce",
            "Serve immediately while the sauce is creamy"
        ]
    },

    {
        title: "Fresh Garden Salad",
        description: "A colorful, crunchy salad with a simple lemon dressing",
        difficulty: "Easy",
        cuisine: "Mediterranean",
        rating: "4.7",
        prep: "15 min",
        cook: "0 min",
        servings: "2 people",

        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",

        ingredients: [
            "2 cups chopped lettuce",
            "1 cucumber, sliced",
            "2 tomatoes, chopped",
            "1 carrot, grated",
            "1/2 red onion, sliced",
            "2 tablespoons olive oil",
            "1 tablespoon lemon juice",
            "Salt and black pepper"
        ],

        instructions: [
            "Wash and dry all vegetables.",
            "Chop the lettuce, cucumber and tomatoes.",
            "Grate the carrot and thinly slice the red onion.",
            "Whisk olive oil, lemon juice, salt and pepper in a small bowl.",
            "Place vegetables in a large serving bowl.",
            "Pour over the dressing, toss gently and serve fresh."
        ],

        nutrition: [
            ["🔥", "Calories", "180 kcal"],
            ["🏋️", "Protein", "5g"],
            ["🌾", "Carbohydrates", "18g"],
            ["💧", "Fat", "11g"],
            ["🌱", "Fiber", "6g"],
            ["🧂", "Sodium", "240mg"]
        ],

        tips: [
            "Dry lettuce well so the dressing sticks",
            "Add dressing just before serving",
            "Chill vegetables for an extra-crisp salad",
            "Add chickpeas or grilled chicken to make it more filling"
        ]
    }

];


let currentRecipeIndex = 0;

let activeTab = "ingredients";

let isSaved = false;


const $ = (id) => document.getElementById(id);


// Display Recipe

function showRecipe(index) {

    const recipe = recipes[index];

    $("recipeImage").src = recipe.image;

    $("recipeImage").alt = recipe.title;

    $("recipeTitle").textContent = recipe.title;

    $("recipeDescription").textContent = recipe.description;

    $("difficulty").textContent = recipe.difficulty;

    $("cuisine").textContent = recipe.cuisine;

    $("rating").textContent = recipe.rating;

    $("prepTime").textContent = recipe.prep;

    $("cookTime").textContent = recipe.cook;

    $("servings").textContent = recipe.servings;

    isSaved = false;

    $("bookmarkButton").classList.remove("is-saved");

    $("savedMessage").textContent = "";

    renderTab();

}


// Switch Between Tabs

function renderTab() {

    const recipe = recipes[currentRecipeIndex];

    document.querySelectorAll(".tab").forEach((tab) => {

        tab.classList.toggle(
            "active",
            tab.dataset.tab === activeTab
        );

    });


    // Ingredients

    if (activeTab === "ingredients") {

        $("tabContent").innerHTML = `

            <ul class="ingredient-list">

                ${recipe.ingredients.map((item, i) => `

                    <li>
                        <span class="number">${i + 1}</span>
                        <span>${item}</span>
                    </li>

                `).join("")}

            </ul>

        `;

    }


    // Instructions

    if (activeTab === "instructions") {

        $("tabContent").innerHTML = `

            <ol class="instruction-list">

                ${recipe.instructions.map((item, i) => `

                    <li>
                        <span class="step-number">${i + 1}</span>
                        <span>${item}</span>
                    </li>

                `).join("")}

            </ol>

        `;

    }


    // Nutrition

    if (activeTab === "nutrition") {

        $("tabContent").innerHTML = `

            <div class="nutrition-grid">

                ${recipe.nutrition.map((item) => `

                    <div class="nutrition-item">

                        <span class="nutrition-label">

                            <span class="nutrition-icon">
                                ${item[0]}
                            </span>

                            ${item[1]}

                        </span>

                        <strong>${item[2]}</strong>

                    </div>

                `).join("")}

            </div>

        `;

    }


    // Chef Tips

    if (activeTab === "tips") {

        $("tabContent").innerHTML = `

            <ul class="tip-list">

                ${recipe.tips.map((tip) => `

                    <li>${tip}</li>

                `).join("")}

            </ul>

        `;

    }

}



// Tabs Click Events

document.querySelectorAll(".tab").forEach((tab) => {

    tab.addEventListener("click", () => {

        activeTab = tab.dataset.tab;

        renderTab();

    });

});



// Try Another Recipe

$("anotherButton").addEventListener("click", () => {

    currentRecipeIndex++;

    if (currentRecipeIndex >= recipes.length) {

        currentRecipeIndex = 0;

    }

    activeTab = "ingredients";

    showRecipe(currentRecipeIndex);

});



// Bookmark Recipe

$("bookmarkButton").addEventListener("click", () => {

    isSaved = !isSaved;

    $("bookmarkButton").classList.toggle("is-saved", isSaved);

    $("savedMessage").textContent = isSaved
        ? "Recipe saved!"
        : "Removed from saved recipes";

});



// Saved Button

$("savedButton").addEventListener("click", () => {

    $("savedMessage").textContent = isSaved
        ? `${recipes[currentRecipeIndex].title} is in your saved recipes.`
        : "You haven't saved this recipe yet.";

});



// History Button

$("historyButton").addEventListener("click", () => {

    $("savedMessage").textContent =
        "Recently viewed: " + recipes[currentRecipeIndex].title;

});



// Settings Button

$("settingsButton").addEventListener("click", () => {

    $("savedMessage").textContent =
        "Settings section can be added here.";

});



// Share Recipe

$("shareButton").addEventListener("click", async () => {

    const recipe = recipes[currentRecipeIndex];

    const shareText =
        `${recipe.title} - ${recipe.description}`;

    try {

        if (navigator.share) {

            await navigator.share({
                title: recipe.title,
                text: shareText
            });

        } else if (navigator.clipboard) {

            await navigator.clipboard.writeText(shareText);

            $("savedMessage").textContent =
                "Recipe details copied!";

        } else {

            $("savedMessage").textContent = shareText;

        }

    } catch (error) {

        $("savedMessage").textContent =
            "Sharing was cancelled.";

    }

});



// Start Application

showRecipe(currentRecipeIndex);