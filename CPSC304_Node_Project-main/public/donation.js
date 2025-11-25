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