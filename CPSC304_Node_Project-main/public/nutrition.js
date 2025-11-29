// This function checks the database connection and updates its status on the frontend.
async function checkDbConnection() {
    // const statusElem = document.getElementById('dbStatus');
    // const loadingGifElem = document.getElementById('loadingGif');

    const response = await fetch('/check-db-connection', {
        method: "GET"
    });

    // Hide the loading GIF once the response is received.
    // loadingGifElem.style.display = 'none';
    // if (loadingGifElem) {
    //     loadingGifElem.style.display = "none";
    // }
    // // Display the statusElem's text in the placeholder.
    // if (statusElem) {
    //     statusElem.style.display = 'inline';
    // }

    response.text()
    .then((text) => {
        // statusElem.textContent = text;
        console.log(text);
    })
    .catch((error) => {
        if (statusElem) {
            statusElem.textContent = 'connection timed out';  // Adjust error handling if required.
        }
    });
}

// Fetches data from the user table and displays it.
async function fetchAndDisplayNutritions() {
    const tableElement = document.getElementById('list-nutrition-table');
    const tableBody = tableElement.querySelector('tbody');

    const response = await fetch('/get-all-nutrition-types', {
        method: 'GET'
    });

    const responseData = await response.json();
    const demotableContent = responseData.data;

    // Always clear old, already fetched data before new fetching process.
    if (tableBody) {
        tableBody.innerHTML = '';
    }

    demotableContent.forEach(user => {
        const row = tableBody.insertRow();
        user.forEach((field, index) => {
            const cell = row.insertCell(index);
            cell.textContent = field;
        });
    });
}

function addCondition() {
    const conditions = document.getElementById("list-nutrition-selection-conditions");

    const div = document.createElement("div");
    div.className = "condition-div";

    div.innerHTML = `
        <select class="attribute">
            <option value="FatInMg">Fat (in mg)</option>
            <option value="ProteinInMg">Protein (in mg)</option>
            <option value="CarbohydrateInMg">Carbohydrate (in mg)</option>
            <option value="SodiumInMg">Sodium (in mg)</option>
            <option value="PotassiumInMg">Potassium (in mg)</option>
        </select>

        <select class="comparator">
            <option value="=">=</option>
            <option value=">">&gt;</option>
            <option value="<">&lt;</option>
            <option value=">=">&gt;=</option>
            <option value="<=">&lt;=</option>
        </select>

        <input type="text" class="value">

        <select class="logic">
            <option value="AND">AND</option>
            <option value="OR">OR</option>
        </select>
    `;

    conditions.appendChild(div);
}

async function fetchAndDisplayNutritionsSelection() {
    const conditionsDivs = document.querySelectorAll(".condition-div");

    let conditions = [];

    conditionsDivs.forEach((row, index) => {
        const attribute = row.querySelector(".attribute").value;
        const comparator = row.querySelector(".comparator").value;
        const value = row.querySelector(".value").value;
        let logic = row.querySelector(".logic").value;

        if (index === conditionsDivs.length - 1) logic = "";

        // conditions.push(`${attribute} ${comparator} ${value} ${logic}`);
        conditions.push({
            attribute: attribute,
            comparator: comparator,
            value: value,
            logic: logic
        });
    })

    // const query = conditions.join(" ");

    const tableElement = document.getElementById('list-nutrition-selection-table');
    const tableBody = tableElement.querySelector('tbody');

    const response = await fetch(`/get-selection-nutrition-types`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({conditions})
    });

    const responseData = await response.json();
    const demotableContent = responseData.data;

    // Always clear old, already fetched data before new fetching process.
    if (tableBody) {
        tableBody.innerHTML = '';
    }

    demotableContent.forEach(user => {
        const row = tableBody.insertRow();
        user.forEach((field, index) => {
            const cell = row.insertCell(index);
            cell.textContent = field;
        });
    });
}

window.onload = () => {
    checkDbConnection();
};

// General function to refresh the displayed table data. 
// You can invoke this after any table-modifying operation to keep consistency.
function fetchTableData() {
    fetchAndDisplayNutritions();
    fetchAndDisplayNutritionsSelection();
}

