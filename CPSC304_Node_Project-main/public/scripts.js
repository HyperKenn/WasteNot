/*
 * These functions below are for various webpage functionalities. 
 * Each function serves to process data on the frontend:
 *      - Before sending requests to the backend.
 *      - After receiving responses from the backend.
 * 
 * To tailor them to your specific needs,
 * adjust or expand these functions to match both your 
 *   backend endpoints 
 * and 
 *   HTML structure.
 * 
 */


// This function checks the database connection and updates its status on the frontend.
async function checkDbConnection() {
    const statusElem = document.getElementById('dbStatus');
    const loadingGifElem = document.getElementById('loadingGif');

    const response = await fetch('/check-db-connection', {
        method: "GET"
    });

    // Hide the loading GIF once the response is received.
    // loadingGifElem.style.display = 'none';
    if (loadingGifElem) {
        loadingGifElem.style.display = "none";
    }
    // Display the statusElem's text in the placeholder.
    if (statusElem) {
        statusElem.style.display = 'inline';
    }

    response.text()
    .then((text) => {
        statusElem.textContent = text;
    })
    .catch((error) => {
        if (statusElem) {
            statusElem.textContent = 'connection timed out';  // Adjust error handling if required.
        }
    });
}

async function createUserFormHandler(event) {
    event.preventDefault();
    window.location.href = "ingredient-and-recipe.html";
}


// ---------------------------------------------------------------
// Initializes the webpage functionalities.
// Add or remove event listeners based on the desired functionalities.
window.onload = function() {
    checkDbConnection();
    const createUserForm = document.getElementById("createUserForm");
    if (createUserForm) {
        createUserForm.addEventListener("submit", createUserFormHandler);
    }
};

// General function to refresh the displayed table data. 
// You can invoke this after any table-modifying operation to keep consistency.
// function fetchTableData() {
//     fetchAndDisplayUsers();
// }


