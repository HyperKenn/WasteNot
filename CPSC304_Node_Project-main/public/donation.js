const typeSelector = document.getElementById("typeSelector");
const addAidFacilityFormFields = document.getElementById("addAidFacilityFormFields");

typeSelector.addEventListener("change", () => {
    const type = typeSelector.value;
    updateForm(type);
})

function updateForm(type) {
    addAidFacilityFormFields.innerHTML = "";

    if (type === "homelessShelter") {
        addAidFacilityFormFields.innerHTML = `
            <p>Facility ID</p>
            <input type="text" id="new-homeless-shelter-id"> <br><br>

            <p>Name</p>
            <input type="text" id="new-homeless-shelter-name"> <br><br>

            <p>Capacity</p>
            <input type="text" id="new-homeless-shelter-capacity"> <br><br>

            <p>Contact</p>
            <input type="text" id="new-homeless-shelter-contact"> <br><br>

            <p>Address</p>
            <input type="text" id="new-homeless-shelter-address"> <br><br>

            <p>City</p>
            <input type="text" id="new-homeless-shelter-city"> <br><br>

            <p>Is rehabilitation provided? (yes/no)</p>
            <input type="text" id="new-homeless-shelter-is-rehabilitation-provided"> <br><br>

            <button type="submit" class="add-homeless-shelter-button">Add Homeless Shelter</button>
        `;
    }

    if (type === "orphanageFacility") {
        addAidFacilityFormFields.innerHTML = `
            <p>Facility ID</p>
            <input type="text" id="new-orphanage-facility-id"> <br><br>

            <p>Name</p>
            <input type="text" id="new-orphanage-facility-name"> <br><br>

            <p>Capacity</p>
            <input type="text" id="new-orphanage-facility-capacity"> <br><br>

            <p>Contact</p>
            <input type="text" id="new-orphanage-facility-contact"> <br><br>

            <p>Address</p>
            <input type="text" id="new-orphanage-facility-address"> <br><br>

            <p>City</p>
            <input type="text" id="new-orphanage-facility-city"> <br><br>

            <p>Minimum age</p>
            <input type="text" id="new-orphanage-facility-minimum-age"> <br><br>

            <p>Maximum age</p>
            <input type="text" id="new-orphanage-facility-maximum-age"> <br><br>

            <p>Is education provided? (yes/no)</p>
            <input type="text" id="new-orphanage-facility-is-education-provided"> <br><br>

            <p>Number of staff</p>
            <input type="text" id="new-orphanage-facility-number-of-staff"> <br><br>

            <button type="submit" class="add-orphanage-facility-button">Add Orphanage Facility</button>
        `;
    }

    if (type === "nursingHome") {
        addAidFacilityFormFields.innerHTML = `
            <p>Facility ID</p>
            <input type="text" id="new-nursing-home-id"> <br><br>

            <p>Name</p>
            <input type="text" id="new-nursing-home-name"> <br><br>

            <p>Capacity</p>
            <input type="text" id="new-nursing-home-capacity"> <br><br>

            <p>Contact</p>
            <input type="text" id="new-nursing-home-contact"> <br><br>

            <p>Address</p>
            <input type="text" id="new-nursing-home-address"> <br><br>

            <p>City</p>
            <input type="text" id="new-nursing-home-city"> <br><br>

            <p>Number of doctors</p>
            <input type="text" id="new-nursing-home-number-of-doctors"> <br><br>

            <p>Number of nurses</p>
            <input type="text" id="new-nursing-home-number-of-nurses"> <br><br>

            <p>Minimum age</p>
            <input type="text" id="new-nursing-home-minimum-age"> <br><br>

            <button type="submit" class="add-nursing-home-button">Add Nursing Home</button>
        `;
    }
}

// Fetches data from the user table and displays it.
async function fetchAndDisplayDonations() {
    const tableElement = document.getElementById('list-donate-to-table');
    const tableBody = tableElement.querySelector('tbody');

    const response = await fetch('/get-all-donate-to', {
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

// Inserts new records into the user table.
async function insertDonateTo(event) {
    event.preventDefault();

    const emailValue = document.getElementById('new-donate-to-email').value;
    const ingredientNameValue = document.getElementById('new-donate-to-ingredient').value;
    const communityServiceIDValue = document.getElementById('new-donate-to-id').value;
    const dateValue = document.getElementById('new-donate-to-date').value;
    const quantityValue = document.getElementById('new-donate-to-quantity').value;
    const unitValue = document.getElementById('new-donate-to-unit').value;


    const response = await fetch('/create-donate-to', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            userEmail: emailValue,
            ingredientName: ingredientNameValue,
            serviceID: communityServiceIDValue,
            donationDate: dateValue,
            quantity: quantityValue,
            unit: unitValue
        })
    });

    const responseData = await response.json();
    // const messageElement = document.getElementById('insertResultMsg');

    if (responseData.success) {
        // messageElement.textContent = "Data inserted successfully!";
        fetchAndDisplayDonations();
    } else {
        // messageElement.textContent = "Error inserting data!";
    }
}

window.onload = () => {
    checkDbConnection();
    document.getElementById("add-donate-to-form").addEventListener("submit", insertDonateTo);
};