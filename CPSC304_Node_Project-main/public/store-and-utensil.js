// Fetches data from the user table and displays it.
async function fetchAndDisplayStoreProjection() {
    const tableElement = document.getElementById('list-store-table');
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