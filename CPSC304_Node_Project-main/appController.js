const express = require('express');
const appService = require('./appService');

const router = express.Router();

// ----------------------------------------------------------
// API endpoints
// Modify or extend these routes based on your project's needs.
router.get('/check-db-connection', async (req, res) => {
    const isConnect = await appService.testOracleConnection();
    if (isConnect) {
        res.send('connected');
    } else {
        res.send('unable to connect');
    }
});

// router.get('/demotable', async (req, res) => {
//     const tableContent = await appService.fetchDemotableFromDb();
//     res.json({data: tableContent});
// });

// router.post("/initiate-demotable", async (req, res) => {
//     const initiateResult = await appService.initiateDemotable();
//     if (initiateResult) {
//         res.json({ success: true });
//     } else {
//         res.status(500).json({ success: false });
//     }
// });

// router.post("/insert-demotable", async (req, res) => {
//     const { id, name } = req.body;
//     const insertResult = await appService.insertDemotable(id, name);
//     if (insertResult) {
//         res.json({ success: true });
//     } else {
//         res.status(500).json({ success: false });
//     }
// });

// router.post("/update-name-demotable", async (req, res) => {
//     const { oldName, newName } = req.body;
//     const updateResult = await appService.updateNameDemotable(oldName, newName);
//     if (updateResult) {
//         res.json({ success: true });
//     } else {
//         res.status(500).json({ success: false });
//     }
// });

// router.get('/count-demotable', async (req, res) => {
//     const tableCount = await appService.countDemotable();
//     if (tableCount >= 0) {
//         res.json({ 
//             success: true,  
//             count: tableCount
//         });
//     } else {
//         res.status(500).json({ 
//             success: false, 
//             count: tableCount
//         });
//     }
// });

router.get('/get-all-users', async (req, res) => {
    const tableContent = await appService.getAllUsers();
    res.json({data: tableContent});
});

router.get('/get-all-community-service', async (req, res) => {
    const tableContent = await appService.getAllCommunityServices();
    res.json({data: tableContent});
});

router.get('/get-all-donate-to', async (req, res) => {
    const tableContent = await appService.getAllDonateTo();
    res.json({data: tableContent});
});

router.get('/get-all-store', async (req, res) => {
    const tableContent = await appService.getAllStores();
    res.json({data: tableContent});
});

router.get('/get-all-nutrition-types', async (req, res) => {
    const tableContent = await appService.getAllNutritionTypes();
    res.json({data: tableContent});
});

router.post('/get-selection-nutrition-types', async (req, res) => {
    const { query } = req.body;
    const tableContent = await appService.getSelectionNutritionTypes(query);
    res.json({data: tableContent});
});

router.post("/create-user", async (req, res) => {
    const { name, address, email } = req.body;
    const insertResult = await appService.createUser(name, address, email);
    if (insertResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.post("/create-donate-to", async (req, res) => {
    const { userEmail, ingredientName, serviceID, donationDate, quantity, unit } = req.body;
    const insertResult = await appService.createDonateTo(userEmail, ingredientName, serviceID, donationDate, quantity, unit);
    if (insertResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.post("/update-user-name", async (req, res) => {
    const { email, newName } = req.body;
    const updateResult = await appService.updateUserName(email, newName);
    if (updateResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.post("/update-user-address", async (req, res) => {
    const { email, newAddress } = req.body;
    const updateResult = await appService.updateUserAddress(email, newAddress);
    if (updateResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.post("/update-user-email", async (req, res) => {
    const { email, newEmail } = req.body;
    const updateResult = await appService.updateUserEmail(email, newEmail);
    if (updateResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.post("/update-community-service", async (req, res) => {
    const { oldID, newID, newName, newAddress } = req.body;
    const updateResult = await appService.updateCommunityService(oldID, newID, newName, newAddress);
    if (updateResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.post("/delete-user", async (req, res) => {
    const { email } = req.body;
    const updateResult = await appService.deleteUser(email);
    if (updateResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.post("/delete-store", async (req, res) => {
    const { name, address } = req.body;
    const updateResult = await appService.deleteStore(name, address);
    if (updateResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.get("/get-store-projection", async (req, res) => {
    const rawVariables = req.query.vars || "";
    const variableArray = rawVariables.split(",").filter(v => v.trim() !== "");
    const projectionResult = await appService.getStoreProjection(variableArray);
    res.json({data: projectionResult});
})

// CPSC304 REQUIRED Grading Queries


// 1️. INSERT
router.post("/insert-donation", async (req, res) => {
    try {
        const result = await appService.insertDonation(req.body);
        res.json({ success: true, result });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 2️. UPDATE
router.post("/update-user-address", async (req, res) => {
    const { email, newAddress } = req.body;
    const result = await appService.updateUserAddress(email, newAddress);
    res.json(result);
});

// 3️. DELETE
router.post("/delete-donation", async (req, res) => {
    const { userEmail, ingredientName, serviceID } = req.body;
    const result = await appService.deleteDonation(userEmail, ingredientName, serviceID);
    res.json(result);
});

// 4️. SELECTION
router.get("/select-ingredients", async (req, res) => {
    const min = req.query.min || 0;
    const unit = req.query.unit || "kg";
    res.json(await appService.selectIngredientsWithFilter(min, unit));
});

// 5️. PROJECTION
router.get("/project-stores", async (req, res) => {
    res.json(await appService.projectStoresBasic());
});

// 6️. JOIN
router.get("/join-donations-services", async (req, res) => {
    res.json(await appService.joinDonationsWithService());
});

// 7️. AGGREGATION GROUP BY
router.get("/query7", async (req, res) => {
    res.json(await appService.query7());
});

// 8️. HAVING
router.get("/query8", async (req, res) => {
    res.json(await appService.query8(req.query.threshold || 1));
});

// 9️. NESTED AGGREGATION
router.get("/query9", async (req, res) => {
    res.json(await appService.query9());
});

// 10. DIVISION
router.get("/query10", async (req, res) => {
    res.json(await appService.query10());
});

module.exports = router;