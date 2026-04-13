const db = require('../config/db');

// --- REGISTER FUNCTION ---
async function register(req, res) {
    let connection;
    try {
        // Get a connection from the pool
        connection = await db.oracledb.getConnection();

        // Destructure data from the frontend (register.html)
        const { username, email, password, role, disabilityType, learningLevel } = req.body;

        // SQL Query matching your Oracle Table structure
        const sql = `
            INSERT INTO users (FULLNAME, EMAIL, PASSWORD, ROLE, DISABILITY_TYPE, LEARNING_LEVEL) 
            VALUES (:fullname, :email, :password, :role, :disabilityType, :learningLevel)
        `;

        // Execute the insert
        await connection.execute(sql, {
            fullname: username,
            email: email,
            password: password,
            role: role,
            disabilityType: disabilityType,
            learningLevel: learningLevel
        }, { autoCommit: true }); // autoCommit saves the data permanently

        console.log(`✅ User Registered: ${email}`);
        res.status(201).json({ message: "Registration successful!" });

    } catch (err) {
        console.error("❌ Oracle Insert Error:", err);
        res.status(500).json({ message: "Registration failed", error: err.message });
    } finally {
        if (connection) {
            try {
                // Return connection to the pool
                await connection.close();
            } catch (closeErr) {
                console.error("Error closing connection:", closeErr);
            }
        }
    }
}

// --- LOGIN FUNCTION ---
async function login(req, res) {
    let connection;
    try {
        connection = await db.oracledb.getConnection();
        const { email, password } = req.body;

        const sql = `SELECT * FROM users WHERE EMAIL = :email AND PASSWORD = :password`;
        const result = await connection.execute(sql, [email, password], { outFormat: db.oracledb.OUT_FORMAT_OBJECT });

        if (result.rows.length > 0) {
            console.log(`✅ Login Success: ${email}`);
            res.status(200).json({ message: "Login successful!", user: result.rows[0] });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (err) {
        console.error("❌ Oracle Login Error:", err);
        res.status(500).json({ message: "Login failed" });
    } finally {
        if (connection) {
            try { await connection.close(); } catch (e) {}
        }
    }
}

// CRITICAL: Exporting the functions so authRoutes.js can see them
module.exports = {
    register,
    login
};