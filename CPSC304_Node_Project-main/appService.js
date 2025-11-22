const oracledb = require('oracledb');
const loadEnvFile = require('./utils/envUtil');

const envVariables = loadEnvFile('./.env');

// Database configuration setup. Ensure your .env file has the required database credentials.
const dbConfig = {
    user: envVariables.ORACLE_USER,
    password: envVariables.ORACLE_PASS,
    connectString: `${envVariables.ORACLE_HOST}:${envVariables.ORACLE_PORT}/${envVariables.ORACLE_DBNAME}`,
    poolMin: 1,
    poolMax: 3,
    poolIncrement: 1,
    poolTimeout: 60
};

// initialize connection pool
async function initializeConnectionPool() {
    try {
        await oracledb.createPool(dbConfig);
        console.log('Connection pool started');
    } catch (err) {
        console.error('Initialization error: ' + err.message);
    }
}

async function closePoolAndExit() {
    console.log('\nTerminating');
    try {
        await oracledb.getPool().close(10); // 10 seconds grace period for connections to finish
        console.log('Pool closed');
        process.exit(0);
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
}

initializeConnectionPool();

process
    .once('SIGTERM', closePoolAndExit)
    .once('SIGINT', closePoolAndExit);


// ----------------------------------------------------------
// Wrapper to manage OracleDB actions, simplifying connection handling.
async function withOracleDB(action) {
    let connection;
    try {
        connection = await oracledb.getConnection(); // Gets a connection from the default pool 
        return await action(connection);
    } catch (err) {
        console.error(err);
        throw err;
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
}


// ----------------------------------------------------------
// Core functions for database operations
// Modify these functions, especially the SQL queries, based on your project's requirements and design.
async function testOracleConnection() {
    return await withOracleDB(async (connection) => {
        return true;
    }).catch(() => {
        return false;
    });
}

async function fetchDemotableFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM DEMOTABLE');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function initiateDemotable() {
    return await withOracleDB(async (connection) => {
        try {
            await connection.execute(`DROP TABLE DEMOTABLE`);
        } catch(err) {
            console.log('Table might not exist, proceeding to create...');
        }

        const result = await connection.execute(`
            CREATE TABLE DEMOTABLE (
                id NUMBER PRIMARY KEY,
                name VARCHAR2(20)
            )
        `);
        return true;
    }).catch(() => {
        return false;
    });
}

async function insertDemotable(id, name) {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `INSERT INTO DEMOTABLE (id, name) VALUES (:id, :name)`,
            [id, name],
            { autoCommit: true }
        );

        return result.rowsAffected && result.rowsAffected > 0;
    }).catch(() => {
        return false;
    });
}

async function updateNameDemotable(oldName, newName) {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `UPDATE DEMOTABLE SET name=:newName where name=:oldName`,
            [newName, oldName],
            { autoCommit: true }
        );

        return result.rowsAffected && result.rowsAffected > 0;
    }).catch(() => {
        return false;
    });
}

async function countDemotable() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT Count(*) FROM DEMOTABLE');
        return result.rows[0][0];
    }).catch(() => {
        return -1;
    });
}

// ----------------------------------------------------------
// Main Project


// Get/Return all (Selection)
async function getAllUsers() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM "User"');
        return result.rows;
    });
}

async function getAllIngredients() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Ingredient');
        return result.rows;
    });
}

async function getAllFoods() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Food');
        return result.rows;
    });
}

async function getAllRecipes() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Recipe');
        return result.rows;
    });
}

async function getAllStores() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Store');
        return result.rows;
    });
}

async function getAllCommunityServices() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM CommunityService');
        return result.rows;
    });
}

async function getAllAidFacilities() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM AidFacility');
        return result.rows;
    });
}

async function getAllDonateTo() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM DonateTo');
        return result.rows;
    });
}


// ----------------------------------------------------------
// INSERT HELPERS (create function)
async function createUser(name, address, email) {
    return await withOracleDB(async (connection) => {
        const sql = `
            INSERT INTO "User"(Name, Address, Email)
            VALUES (:name, :address, :email)
        `;
        return await connection.execute(sql, { name, address, email }, { autoCommit: true });
    });
}

async function createIngredient(name, shelfLife) {
    return await withOracleDB(async (connection) => {
        const sql = `
            INSERT INTO Ingredient(Name, ShelfLife)
            VALUES (:name, :shelfLife)
        `;
        return await connection.execute(sql, { name, shelfLife }, { autoCommit: true });
    });
}

async function createFood(name, origin, description) {
    return await withOracleDB(async (connection) => {
        const sql = `
            INSERT INTO Food(Name, Origin, Description)
            VALUES (:name, :origin, :description)
        `;
        return await connection.execute(sql, { name, origin, description }, { autoCommit: true });
    });
}

async function createRecipe(recipeID, foodName, instructions, difficulty) {
    return await withOracleDB(async (connection) => {
        const sql = `
            INSERT INTO Recipe(RecipeID, FoodName, Instructions, Difficulty)
            VALUES (:recipeID, :foodName, :instructions, :difficulty)
        `;
        return await connection.execute(
            sql,
            { recipeID, foodName, instructions, difficulty },
            { autoCommit: true }
        );
    });
}

async function createStore(storeName, address, contact) {
    return await withOracleDB(async (connection) => {
        const sql = `
            INSERT INTO Store(Name, Address, Contact)
            VALUES (:storeName, :address, :contact)
        `;
        return await connection.execute(
            sql,
            { storeName, address, contact},
            { autoCommit: true }
        );
    });
}

async function createCommunityService(serviceID, name, address) {
    return await withOracleDB(async (connection) => {
        const sql = `
            INSERT INTO CommunityService(ServiceID, Name, Address)
            VALUES (:serviceID, :name, :address)
        `;
        return await connection.execute(sql, { serviceID, name, address }, { autoCommit: true });
    });
}

async function createAidFacility(facilityID, name, capacity, contact, address, city) {
    return await withOracleDB(async (connection) => {
        const sql = `
            INSERT INTO AidFacility(FacilityID, Name, Capacity, Contact, Address, City)
            VALUES (:facilityID, :name, :capacity, :contact, :address, :city)
        `;
        return await connection.execute(
            sql,
            { facilityID, name, capacity, contact, address, city },
            { autoCommit: true }
        );
    });
}

async function createDonateTo(userEmail, ingredientName, serviceID, date, quantity, unit) {
    return await withOracleDB(async (connection) => {
        const sql = `
            INSERT INTO DonateTo(UserEmail, IngredientName, ServiceID, Date, Quantity, Unit)
            VALUES (:userEmail, :ingredientName, :serviceID, :date, :quantity, :unit)
        `;
        return await connection.execute(
            sql,
            { userEmail, ingredientName, serviceID, date, quantity, unit },
            { autoCommit: true }
        );
    });
}

// QUERIES 
// You are expected to implement ten queries, specified below.

// 1. INSERT – using DonateTo (relation with FKs)
async function insertDonation(data) {
    // data: { UserEmail, IngredientName, ServiceID, Date, Quantity, Unit }
    return await withOracleDB(async (connection) => {
        const sql = `
            INSERT INTO DonateTo(UserEmail, IngredientName, ServiceID, Date, Quantity, Unit)
            VALUES (:UserEmail, :IngredientName, :ServiceID, :Date, :Quantity, :Unit)
        `;
        return await connection.execute(sql, data, { autoCommit: true });
    });
}

// 2. UPDATE – update the User Address (non-PK attribute)
async function updateUserAddress(email, newAddress) {
    return await withOracleDB(async (connection) => {
        const sql = `
            UPDATE "User"
            SET Address = :newAddress
            WHERE Email = :email
        `;
        return await connection.execute(sql, { email, newAddress }, { autoCommit: true });
    });
}

// 3. DELETE – delete one donation (composite PK)
async function deleteDonation(userEmail, ingredientName, serviceID) {
    return await withOracleDB(async (connection) => {
        const sql = `
            DELETE FROM DonateTo
            WHERE UserEmail = :userEmail
              AND IngredientName = :ingredientName
              AND ServiceID = :serviceID
        `;
        return await connection.execute(
            sql,
            { userEmail, ingredientName, serviceID },
            { autoCommit: true }
        );
    });
}

// 4️. SELECTION – example: IngredientNutrition with WHERE statement
async function selectIngredientsWithFilter(minQuantity, unit) {
    return await withOracleDB(async (connection) => {
        const sql = `
            SELECT IngredientName, Quantity, Unit
            FROM IngredientNutrition
            WHERE Quantity > :minQuantity
            AND Unit = :unit
        `;
        const result = await connection.execute(sql, { minQuantity, unit });
        return result.rows;
    });
}

// 5️. PROJECTION – select chosen columns from Store
async function projectStoresBasic() {
    return await withOracleDB(async (connection) => {
        const sql = `
            SELECT Name, Address
            FROM Store
        `;
        const result = await connection.execute(sql);
        return result.rows;
    });
}

// 6️. JOIN – donations joined with community service info
async function joinDonationsWithService() {
    return await withOracleDB(async (connection) => {
        const sql = `
            SELECT  d.UserEmail,
                    d.IngredientName,
                    d.Quantity,
                    d.Unit,
                    s.ServiceID,
                    s.Name AS ServiceName,
                    s.Address AS ServiceAddress
            FROM DonateTo d
            JOIN CommunityService s ON d.ServiceID = s.ServiceID
        `;
        const result = await connection.execute(sql);
        return result.rows;
    });
}

// 7️. Aggregation with GROUP BY
async function query7() {
    return await withOracleDB(async (connection) => {
        const sql = `
            SELECT  ServiceID,
                    COUNT(*) AS DonationCount,
                    SUM(Quantity) AS TotalQuantity
            FROM DonateTo
            GROUP BY ServiceID
            ORDER BY DonationCount DESC
        `;
        const result = await connection.execute(sql);
        return result.rows;
    });
}

// 8️. Aggregation with HAVING
async function query8(threshold) {
    return await withOracleDB(async (connection) => {
        const sql = `
            SELECT  ServiceID,
                    COUNT(*) AS DonationCount
            FROM DonateTo
            GROUP BY ServiceID
            HAVING COUNT(*) > :threshold
            ORDER BY DonationCount DESC
        `;
        const result = await connection.execute(sql, { threshold });
        return result.rows;
    });
}

// 9️. Nested aggregation with GROUP BY
async function query9() {
    return await withOracleDB(async (connection) => {
        const sql = `
            SELECT  ServiceID,
                    SUM(Quantity) AS TotalQuantity
            FROM DonateTo
            GROUP BY ServiceID
            HAVING SUM(Quantity) > (
                SELECT AVG(totalq)
                FROM (
                    SELECT SUM(Quantity) AS totalq
                    FROM DonateTo
                    GROUP BY ServiceID
                )
            )
            ORDER BY TotalQuantity DESC
        `;
        const result = await connection.execute(sql);
        return result.rows;
    });
}

// 10. Division – users who have donated to ALL community services
async function query10() {
    return await withOracleDB(async (connection) => {
        const sql = `
            SELECT UserEmail
            FROM DonateTo
            GROUP BY UserEmail
            HAVING COUNT(DISTINCT ServiceID) = (SELECT COUNT(*) FROM CommunityService)
        `;
        const result = await connection.execute(sql);
        return result.rows;
    });
}


// ----------------------------------------------------------
// EXPORT ALL FUNCTIONS
// ----------------------------------------------------------
module.exports = {
    // demo
    testOracleConnection,
    fetchDemotableFromDb,
    initiateDemotable,
    insertDemotable,
    updateNameDemotable,
    countDemotable,

    // project helpers
    getAllUsers,
    getAllIngredients,
    getAllFoods,
    getAllRecipes,
    getAllStores,
    getAllCommunityServices,
    getAllAidFacilities,
    getAllDonateTo,
    createUser,
    createIngredient,
    createFood,
    createRecipe,
    createStore,
    createCommunityService,
    createAidFacility,
    createDonateTo,

    insertDonation,
    updateUserAddress,
    deleteDonation,
    selectIngredientsWithFilter,
    projectStoresBasic,
    joinDonationsWithService,
    query7,
    query8,
    query9,
    query10
};