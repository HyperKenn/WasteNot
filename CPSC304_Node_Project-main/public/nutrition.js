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

        conditions.push(`${attribute} ${comparator} ${value} ${logic}`);
    })

    const query = conditions.join(" ");

    console.log(query)

    const tableElement = document.getElementById('list-nutrition-selection-table');
    const tableBody = tableElement.querySelector('tbody');

    const response = await fetch(`/get-selection-nutrition-types`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({query})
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

// // Inserts new records into the user table.
// async function insertUser(event) {
//     event.preventDefault();

//     const nameValue = document.getElementById('new-user-name').value;
//     const addressValue = document.getElementById('new-user-address').value;
//     const emailValue = document.getElementById('new-user-email').value;

//     const response = await fetch('/create-user', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             name: nameValue,
//             address: addressValue,
//             email: emailValue
//         })
//     });

//     const responseData = await response.json();
//     // const messageElement = document.getElementById('insertResultMsg');

//     if (responseData.success) {
//         // messageElement.textContent = "Data inserted successfully!";
//         fetchTableData();
//     } else {
//         // messageElement.textContent = "Error inserting data!";
//     }
// }

// // Inserts new records into the user table.
// async function deleteUser(event) {
//     event.preventDefault();

//     const emailValue = document.getElementById('del-user-email').value;

//     const response = await fetch('/delete-user', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             email: emailValue
//         })
//     });

//     const responseData = await response.json();
//     // const messageElement = document.getElementById('insertResultMsg');

//     if (responseData.success) {
//         // messageElement.textContent = "Data inserted successfully!";
//         fetchTableData();
//     } else {
//         // messageElement.textContent = "Error inserting data!";
//     }
// }

// // Updates names in the demotable.
// async function updateUserName(event) {
//     event.preventDefault();

//     const emailValue = document.getElementById('user-email-to-be-updated').value;
//     const newNameValue = document.getElementById('update-user-name').value;

//     const response = await fetch('/update-user-name', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             email: emailValue,
//             newName: newNameValue
//         })
//     });

//     const responseData = await response.json();
//     // const messageElement = document.getElementById('updateNameResultMsg');

//     if (responseData.success) {
//         // messageElement.textContent = "Name updated successfully!";
//         fetchTableData();
//     } else {
//         messageElement.textContent = "Error updating name!";
//     }
// }

// // Updates names in the demotable.
// async function updateUserAddress(event) {
//     event.preventDefault();

//     const emailValue = document.getElementById('user-email-to-be-updated').value;
//     const newAddressValue = document.getElementById('update-user-address').value;

//     const response = await fetch('/update-user-address', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             email: emailValue,
//             newAddress: newAddressValue
//         })
//     });

//     const responseData = await response.json();
//     // const messageElement = document.getElementById('updateNameResultMsg');

//     if (responseData.success) {
//         // messageElement.textContent = "Name updated successfully!";
//         fetchTableData();
//     } else {
//         messageElement.textContent = "Error updating address!";
//     }
// }

// // Updates names in the demotable.
// async function updateUserEmail(event) {
//     event.preventDefault();

//     const emailValue = document.getElementById('user-email-to-be-updated').value;
//     const newEmailValue = document.getElementById('update-user-email').value;

//     const response = await fetch('/update-user-email', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             email: emailValue,
//             newEmail: newEmailValue
//         })
//     });

//     const responseData = await response.json();
//     // const messageElement = document.getElementById('updateNameResultMsg');

//     if (responseData.success) {
//         // messageElement.textContent = "Name updated successfully!";
//         fetchTableData();
//     } else {
//         messageElement.textContent = "Error updating name!";
//     }
// }

// const userVariableSelector = document.getElementById("userVariableSelector");
// const updateUserFormFields = document.getElementById("updateUserFormFields");

// userVariableSelector.addEventListener("change", () => {
//     const type = userVariableSelector.value;
//     updateUserForm(type);
// })

// function updateUserForm(type) {
//     updateUserFormFields.innerHTML = "";

//     if (type === "nameVariable") {
//         updateUserFormFields.innerHTML = `
//             <form id="update-user-name-form">
//                 <p>Name</p>
//                 <input type="text" id="update-user-name"> <br><br>

//                 <button type="submit">Update name</button>
//             </form>
//         `;
//         document.getElementById("update-user-name-form").addEventListener("submit", updateUserName);
//     } 

//     if (type === "addressVariable") {
//         updateUserFormFields.innerHTML = `
//             <form id="update-user-address-form">
//                 <p>Address</p>
//                 <input type="text" id="update-user-address"> <br><br>

//                 <button type="submit">Update address</button>
//             </form>
//         `;
//         document.getElementById("update-user-address-form").addEventListener("submit", updateUserAddress);
//     }

//     if (type === "emailVariable") {
//         updateUserFormFields.innerHTML = `
//             <form id="update-user-email-form">
//                 <p>Email</p>
//                 <input type="text" id="update-user-email"> <br><br>

//                 <button type="submit">Update email</button>
//             </form>
//         `;
//         document.getElementById("update-user-email-form").addEventListener("submit", updateUserEmail);
//     }
// }

window.onload = () => {
    checkDbConnection();
    // document.getElementById("add-nutrition-form").addEventListener("submit", insertUser);
    // document.getElementById("remove-user-form").addEventListener("submit", deleteUser);
};

// General function to refresh the displayed table data. 
// You can invoke this after any table-modifying operation to keep consistency.
function fetchTableData() {
    fetchAndDisplayNutritions();
    fetchAndDisplayNutritionsSelection();
}

