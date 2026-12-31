// Recipe Database
const recipes = [
  {
    id: 1,
    title: "Creamy Paneer Butter Masala",
    category: "main",
    time: "35 Mins",
    difficulty: "Medium",
    image: "https://unsplash.com",
    description: "Soft cottage cheese cubes simmered in a rich, velvety tomato and cashew gravy.",
    ingredients: [
      "250g Paneer (cubed)",
      "3 ripe tomatoes (pureed)",
      "10 soaked cashews",
      "2 tbsp butter & 1 tbsp cream",
      "1 tsp garam masala & kasuri methi"
    ],
    instructions: "Sauté aromatics and tomato-cashew puree in butter until rich and fragrant. Add spices, splash of water, and simmer for 8 minutes. Fold in paneer cubes and fresh cream before serving hot with naan."
  },
  {
    id: 2,
    title: "Fluffy Berry Pancakes",
    category: "breakfast",
    time: "20 Mins",
    difficulty: "Easy",
    image: "https://unsplash.com",
    description: "Golden, airy buttermilk pancakes topped with fresh berries and warm maple syrup.",
    ingredients: [
      "1 cup all-purpose flour",
      "1 tbsp sugar & 1 tsp baking powder",
      "3/4 cup milk & 1 egg",
      "2 tbsp melted butter",
      "Fresh strawberries & blueberries"
    ],
    instructions: "Whisk dry ingredients together, then gently fold in wet ingredients until just combined. Pour ladles onto a lightly greased skillet over medium heat. Flip once bubbles form on top and serve with berries."
  },
  {
    id: 3,
    title: "Classic Tiramisu Cups",
    category: "dessert",
    time: "25 Mins",
    difficulty: "Easy",
    image: "https://unsplash.com",
    description: "Layers of espresso-soaked ladyfingers and whipped mascarpone cream dusted with cocoa.",
    ingredients: [
      "250g mascarpone cheese",
      "1 cup heavy whipping cream",
      "1 cup cooled strong espresso",
      "12 ladyfinger biscuits",
      "Unsweetened cocoa powder"
    ],
    instructions: "Whip cream and mascarpone with sugar until soft peaks form. Dip ladyfingers briefly into espresso and layer them in serving glasses with the cream mixture. Chill for 2 hours and dust with cocoa powder."
  },
  {
    id: 4,
    title: "Garlic Herb Roasted Pasta",
    category: "main",
    time: "25 Mins",
    difficulty: "Easy",
    image: "https://unsplash.com",
    description: "Al dente penne tossed in roasted garlic olive oil, cherry tomatoes, and fresh basil.",
    ingredients: [
      "200g penne or spaghetti",
      "4 cloves minced garlic",
      "1 cup halved cherry tomatoes",
      "3 tbsp extra virgin olive oil",
      "Fresh basil & parmesan cheese"
    ],
    instructions: "Boil pasta until al dente. Meanwhile, sauté garlic and cherry tomatoes in olive oil until blistered. Toss pasta into the pan with a splash of pasta water, fresh basil, and grated parmesan."
  },
  {
    id: 5,
    title: "Avocado & Herb Toast",
    category: "breakfast",
    time: "10 Mins",
    difficulty: "Easy",
    image: "https://unsplash.com",
    description: "Crispy sourdough topped with zesty smashed avocado, chili flakes, and toasted seeds.",
    ingredients: [
      "2 slices sourdough bread",
      "1 ripe avocado",
      "1 tsp lemon juice",
      "Pinch of red chili flakes & sea salt",
      "Toasted sesame or pumpkin seeds"
    ],
    instructions: "Toast sourdough slices until golden. Mash avocado with lemon juice, salt, and pepper. Spread generously over warm toast and garnish with chili flakes and seeds."
  },
  {
    id: 6,
    title: "Molten Chocolate Lava Cake",
    category: "dessert",
    time: "30 Mins",
    difficulty: "Medium",
    image: "https://unsplash.com",
    description: "Decadent dark chocolate cake with a warm, gooey liquid chocolate center.",
    ingredients: [
      "100g dark chocolate",
      "1/2 cup unsalted butter",
      "2 eggs + 2 egg yolks",
      "1/4 cup sugar & 2 tbsp flour",
      "Powdered sugar for dusting"
    ],
    instructions: "Melt dark chocolate and butter together. Whisk eggs and sugar until pale, then fold in melted chocolate and flour. Pour into greased ramekins and bake at 200°C (400°F) for 11 minutes."
  }
];

const recipeGrid = document.getElementById("recipeGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");

// Render Recipe Cards
function displayRecipes(items) {
  if (items.length === 0) {
    recipeGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#6c757d;">No recipes found matching your search.</p>`;
    return;
  }

  recipeGrid.innerHTML = items.map(recipe => `
    <div class="recipe-card">
      <img src="${recipe.image}" alt="${recipe.title}">
      <div class="card-body">
        <span class="badge">${recipe.category}</span>
        <h3>${recipe.title}</h3>
        <p>${recipe.description}</p>
        <div class="card-footer">
          <span>⏱ ${recipe.time}</span>
          <button class="view-btn" onclick="openModal(${recipe.id})">View Recipe →</button>
        </div>
      </div>
    </div>
  `).join("");
}

// Filter by Category
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filterAndSearch();
  });
});

// Search Input Event
searchInput.addEventListener("input", filterAndSearch);

function filterAndSearch() {
  const activeCategory = document.querySelector(".filter-btn.active").dataset.category;
  const query = searchInput.value.toLowerCase();

  const filtered = recipes.filter(recipe => {
    const matchesCategory = activeCategory === "all" || recipe.category === activeCategory;
    const matchesSearch = recipe.title.toLowerCase().includes(query) || recipe.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  displayRecipes(filtered);
}

// Modal Logic
const modal = document.getElementById("recipeModal");
const closeModal = document.getElementById("closeModal");

function openModal(id) {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;

  document.getElementById("modalImg").src = recipe.image;
  document.getElementById("modalCategory").textContent = recipe.category;
  document.getElementById("modalTitle").textContent = recipe.title;
  document.getElementById("modalTime").textContent = `⏱ Prep & Cook: ${recipe.time}`;
  document.getElementById("modalDifficulty").textContent = `📊 Difficulty: ${recipe.difficulty}`;
  document.getElementById("modalInstructions").textContent = recipe.instructions;

  const ingredientsList = document.getElementById("modalIngredients");
  ingredientsList.innerHTML = recipe.ingredients.map(ing => `<li>${ing}</li>`).join("");

  modal.style.display = "flex";
}

closeModal.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// Newsletter Form Submission
document.getElementById("subscribeForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("emailInput").value;
  document.getElementById("formMessage").textContent = `Thank you! ${email} is subscribed to Varisha Cooking.`;
  this.reset();
});

// Initial Render
displayRecipes(recipes);
