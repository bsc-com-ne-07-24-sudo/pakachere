const oracledb = require('oracledb');
require('dotenv').config();

const dbConfig = {
    user: process.env.NODE_ORACLEDB_USER,
    password: process.env.NODE_ORACLEDB_PASSWORD,
    connectString: process.env.NODE_ORACLEDB_CONNECTIONSTRING
};

async function initialize() {
    try {
        await oracledb.createPool(dbConfig);
        console.log("✅ Oracle Database Pool Initialized!");
    } catch (err) {
        console.error("❌ Oracle Pool Initialization Error:", err);
        process.exit(1);
    }
}

// Add this helper function:
async function getConnection() {
    return oracledb.getConnection();
}

module.exports = { initialize, getConnection, oracledb };