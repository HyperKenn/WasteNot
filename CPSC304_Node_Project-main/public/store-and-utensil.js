// Fetches data from the user table and displays it.
async function fetchAndDisplayStoreProjection() {
    const tableElement = document.getElementById('list-store-table');
    const tableHead = tableElement.querySelector('thead');
    const tableBody = tableElement.querySelector('tbody');
    const variableArray = [];

    if (document.getElementById("store-name-checkbox").checked) {
        variableArray.push("Name");
    }
    if (document.getElementById("store-address-checkbox").checked) {
        variableArray.push("Address");
    }
    if (document.getElementById("store-contact-checkbox").checked) {
        variableArray.push("Contact");
    }

    let url = "";

    if (variableArray.length === 0) {
        url = `get-all-store`;
    } else {
        url = `get-store-projection?vars=${encodeURIComponent(variableArray.join(","))}`;
    }

    const response = await fetch(url, {
        method: 'GET'
    });

    const responseData = await response.json();
    const demotableContent = responseData.data;

    tableHead.innerHTML = "";

    const headerRow = tableHead.insertRow();

    variableArray.forEach(col => {
        const th = document.createElement("th");
        th.textContent = col;
        headerRow.appendChild(th);
    });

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

// Inserts new records into the user table.
async function deleteStore(event) {
    event.preventDefault();

    const nameValue = document.getElementById('del-store-name').value;
    const addressValue = document.getElementById('del-store-address').value;

    const response = await fetch('/delete-store', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: nameValue,
            address: addressValue
        })
    });

    const responseData = await response.json();
    // const messageElement = document.getElementById('insertResultMsg');

    if (responseData.success) {
        // messageElement.textContent = "Data inserted successfully!";
        fetchAndDisplayStoreProjection();
    } else {
        // messageElement.textContent = "Error inserting data!";
    }
}

window.onload = () => {
    checkDbConnection();
    document.getElementById("remove-store-form").addEventListener("submit", deleteStore);
};