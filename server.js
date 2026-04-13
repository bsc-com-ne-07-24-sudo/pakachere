require('dotenv').config();
const express = require('express');
const oracledb = require('oracledb');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const dbConfig = {
    user: process.env.NODE_ORACLEDB_USER || "SYSTEM",
    password: process.env.NODE_ORACLEDB_PASSWORD || "2004",
    connectString: process.env.NODE_ORACLEDB_CONNECTIONSTRING || "localhost:1521/XEPDB1"
};

// --- REGISTRATION ---
app.post('/register', async (req, res) => {
    let conn;
    try {
        conn = await oracledb.getConnection(dbConfig);
        const { name, email, password, level, disability } = req.body;

        const sql = `
            INSERT INTO USERS (USER_ID, FULLNAME, EMAIL, PASSWORD, LEARNING_LEVEL, DISABILITY_TYPE) 
            VALUES (NVL((SELECT MAX(USER_ID)+1 FROM USERS), 1), :n, :e, :p, :l, :d)
        `;
        
        await conn.execute(sql, {
            n: name, e: email, p: password, l: level, d: disability
        }, { autoCommit: true });

        res.status(200).json({ success: true });
    } catch (err) {
        console.error("Reg Error:", err.message);
        res.status(500).json({ message: err.message });
    } finally {
        if (conn) await conn.close();
    }
});

// --- LOGIN ---
app.post('/login', async (req, res) => {
    let conn;
    try {
        conn = await oracledb.getConnection(dbConfig);
        const { email, password } = req.body;

        const sql = `
            SELECT FULLNAME, LEARNING_LEVEL, DISABILITY_TYPE 
            FROM USERS 
            WHERE EMAIL = :e AND PASSWORD = :p
        `;
        
        const result = await conn.execute(sql, [email, password], { outFormat: oracledb.OUT_FORMAT_OBJECT });

        if (result.rows.length > 0) {
            res.json({ 
                success: true, 
                user: { 
                    NAME: result.rows[0].FULLNAME, 
                    LEVEL_NAME: result.rows[0].LEARNING_LEVEL,
                    DISABILITY: result.rows[0].DISABILITY_TYPE 
                } 
            });
        } else {
            res.status(401).json({ message: "Invalid credentials" });
        }
    } catch (err) {
        res.status(500).json({ message: "Login Error" });
    } finally {
        if (conn) await conn.close();
    }
});

app.listen(3000, () => console.log("✅ Server running on port 3000"));