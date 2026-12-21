
const drinkContainer = document.getElementById("drinkContainer");
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById("searchBtn");
const groupContainer = document.getElementById("groupContainer");
const groupCount = document.getElementById("groupCount");

const dialog = document.getElementById("slideDownDialog");

let allDrinks = [];
let selectedDrinks = [];

const loadDrinks = () => {
    fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
    .then(res => res.json())
    .then(data => {
        if (data.drinks){
            allDrinks = data.drinks.slice(0, 10);
            displayDrinks(allDrinks);
        }
    })
    .catch(error => {
        drinkContainer.innerHTML = "<p class='text-danger'>Something went wrong!</p>"
    })
};

const displayDrinks = (drinks) => {
    drinkContainer.innerHTML="";

    if (drinks.length == 0) {
        drinkContainer.innerHTML=`
        <div class="col-12">
            <h4 class="not-found">Drink Not Found!</h4>
        
        </div>
        `
        return;
    }

    drinks.forEach(drink => {
        const div = document.createElement("div");
        div.className = "col-md-6";

        const isSelected = selectedDrinks.find(item => item.idDrink === drink.idDrink)

        div.innerHTML = `
        <div class ="drink-card">
            <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">

            <div class ="drink-info">
                <h5>Name: ${drink.strDrink}</h5>
                <p>Catagory: ${drink.strCategory || "Not Available"}</p>
                <p>Instructions: ${(drink.strInstructions || "Not Available").slice(0,15)}...</p>
                <button class ="btn btn-success btn-sm" onclick="addToGroup('${drink.idDrink}')" ${isSelected ? "disabled" : ""}>${isSelected ? "Already Selected" : "Add to Group"}</button>
                <button class ="btn btn-primary btn-sm" onclick="showDetails('${drink.idDrink}')">Details</button>
            </div>
        </div>
        `

        drinkContainer.appendChild(div);
    });
};



const searchDrinks = () => {
    const searchValue = searchInput.value.trim();

    if (searchValue == "") {
        alert("Please enter a drink name!");
        return;
    }

    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchValue)}`)
    .then(res => res.json())
    .then(data => {
        if (data.drinks) {
            allDrinks = data.drinks;
            displayDrinks(allDrinks);
        }
        else{
            allDrinks = [];
            displayDrinks([]);
        }
    })
    .catch(error => {
        drinkContainer.innerHTML = "<p class='text-danger'>Something went wring!</p>";

    })
};

const addToGroup = (id) => {

    const alreadySelected = selectedDrinks.find(item => item.idDrink === id);
    if (alreadySelected) {
        return;
    }

    if (selectedDrinks.length >= 7) {
        alert("You can add maximum 7 drinks!");
        return;
    }
    const drink = allDrinks.find(item => item.idDrink === id);

    if(drink){
        selectedDrinks.push(drink);
        displayGroup();
        displayDrinks(allDrinks);
    }
};

const displayGroup = () => {
    groupContainer.innerHTML="";

    groupCount.innerHTML = selectedDrinks.length;

    selectedDrinks.forEach((drink, index)=>{
        const div = document.createElement("div");
        div.className = "group-item";

        div.innerHTML=`
        <p class="mb-0">
            ${index+1}. ${drink.strDrink}
        </p>
        `

        groupContainer.appendChild(div);
    })
};

const showDetails = (id) => {
    const drink= allDrinks.find(item => item.idDrink === id);
    if (drink) {
        let ingredients = "";
        for(let i = 1; i<=15; i++){
            const ingredient = drink["strIngredient" + i];
            if(ingredient){
                ingredients += `<li>${ingredient}</li>`
            }
        }

        document.getElementById("modalTitle").innerHTML = drink.strDrink;
        document.getElementById("modalBody").innerHTML = `
                <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
                <p>Category: ${drink.strCategory || "Not Available"}</p>
                <p>Alcoholic: ${drink.strAlcoholic || "Not Available"}</p>
                <p>Glass: ${drink.strGlass}</p>
                <p>Instructions: ${drink.strInstructions}</p>

                <h6>Ingredients: </h6>
                <ul>${ingredients}</ul>
            `
            document.getElementById("slideDownDialog").showModal();

    }
};


document.getElementById("closeDialog").addEventListener("click", () => {
    dialog.close();    

})
document.getElementById("closeDialogBtn").addEventListener("click", () => {
    dialog.close();    

})

searchBtn.addEventListener("click", searchDrinks);

searchInput.addEventListener("keypress", (event)=>{
    if(event.key === "Enter"){
        searchDrinks();
    }
})

loadDrinks();
