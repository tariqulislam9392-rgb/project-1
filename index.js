let selectedDrinksCount = 0;
const maxDrinksLimit = 7;

const searchBtn = document.getElementById('search-btn');
const drinkCountBadge = document.getElementById('drink-count');

document.addEventListener('DOMContentLoaded', () => {
    fetchDrinks('a'); 
});
const searchInput = document.getElementById('search-input');

searchBtn.addEventListener('click', () => {
    const searchText = searchInput.value.trim();
    if (searchText) {
        fetchDrinks(searchText, false);
    }
});
const drinksContainer = document.getElementById('drinks-container');

function fetchDrinks(query, isDefault = true) {
    const url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${query}`;
    
    fetch(url)
        .then(res => res.json())
        .then(data => {
            let drinks = data.drinks;
            
            if (!drinks) {
                drinksContainer.innerHTML = `
                    <div class="col-12 text-center my-5">
                        <div class="alert alert-danger d-inline-block px-5 py-3 rounded-3 shadow-sm" role="alert">
                            <h4 class="alert-heading fw-bold mb-1">No Drink Found!</h4>
                            <p class="mb-0 text-muted">Please try searching for another drink name.</p>
                        </div>
                    </div>`;
                return;
            }

            if (isDefault) {
                drinks = drinks.slice(0, 10);
            }

            displayDrinks(drinks);
        })
        .catch(err => console.error("Error fetching data: ", err));
}

function displayDrinks(drinks) {
    drinksContainer.innerHTML = '';
    
    drinks.forEach(drink => {
        const instructionText = drink.strInstructions ? drink.strInstructions : "No instruction available.";
        const shortInstruction = instructionText.length > 15 
            ? instructionText.slice(0, 15) + '...' 
            : instructionText;

        const cardCol = document.createElement('div');
        cardCol.className = 'col';
        cardCol.innerHTML = `
            <div class="card h-100 shadow-sm border-0 rounded-3 drink-card">
                <img src="${drink.strDrinkThumb}" class="card-img-top drink-img rounded-top-3" alt="${drink.strDrink}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title fw-bold text-dark">${drink.strDrink}</h5>
                    <p class="card-text text-muted mb-1"><strong>Category:</strong> ${drink.strCategory || 'N/A'}</p>
                    <p class="card-text text-secondary flex-grow-1" title="${instructionText}">
                        <strong>Instructions:</strong> ${shortInstruction}
                    </p>
                    <div class="mt-3 d-flex gap-2">
                        <button onclick="addToGroup('${drink.strDrink.replace(/'/g, "\\'")}')" 
                        class="btn btn-sm btn-outline-dark fw-bold w-50 py-2">Add to group</button>
                        <button onclick="showDetails('${drink.idDrink}')" 
                        class="btn btn-sm btn-warning fw-bold w-50 py-2">Details</button>
                    </div>
                </div>
            </div>
        `;
        drinksContainer.appendChild(cardCol);
    });
}
const selectedList = document.getElementById('selected-list');

function addToGroup(drinkName) {
    if (selectedDrinksCount >= maxDrinksLimit) {
        alert(`Warning: You cannot add more than ${maxDrinksLimit} drinks to a group!`);
        return;
    }

    selectedDrinksCount++;
    drinkCountBadge.innerText = selectedDrinksCount;

    const listItem = document.createElement('li');
    listItem.className = 'list-group-item d-flex justify-content-between align-items-center py-2 animate__animated animate__fadeIn';
    listItem.innerHTML = `
        <span>🔹 ${drinkName}</span>
        <span class="badge bg-success rounded-pill">Added</span>
    `;
    selectedList.appendChild(listItem);
}

function showDetails(idDrink) {
    const url = `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${idDrink}`;
    
    fetch(url)
        .then(res => res.json())
        .then(data => {
            const drink = data.drinks[0];
            
            document.getElementById('modalTitle').innerText = drink.strDrink;
            
            const modalBody = document.getElementById('modal-body-content');
            modalBody.innerHTML = `
                <div class="row align-items-center">
                    <div class="col-md-5 mb-3 mb-md-0">
                        <img src="${drink.strDrinkThumb}" class="img-fluid rounded-3 shadow-sm" alt="${drink.strDrink}">
                    </div>
                    <div class="col-md-7">
                        <ul class="list-group list-group-flush">
                            <li class="list-group-item"><strong>1.
                             Category:</strong> ${drink.strCategory || 'N/A'}</li>
                            <li class="list-group-item"><strong>2.
                             Type:</strong> ${drink.strAlcoholic || 'N/A'}</li>
                            <li class="list-group-item"><strong>3.
                             Glass:</strong> ${drink.strGlass || 'N/A'}</li>
                            <li class="list-group-item"><strong>4. 
                            Key Ingredient:</strong> ${drink.strIngredient1 || 'N/A'}</li>
                            <li class="list-group-item"><strong>5.
                             Full Instructions:</strong> <span class="text-secondary">${drink.strInstructions || 'No custom instruction.'}</span></li>
                        </ul>
                    </div>
                </div>
            `;

            const myModal = new bootstrap.Modal(document.getElementById('drinkDetailsModal'));
            myModal.show();
        })
        .catch(err => console.error("Error loading details: ", err));
}