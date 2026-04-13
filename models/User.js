const db = require('../config/db');

class User {
    // Check if email exists (Using UPPER for case-insensitivity)
    static async findByEmail(email) {
        let connection;
        try {
            connection = await db.getConnection();
            const sql = `SELECT * FROM users WHERE UPPER(EMAIL) = UPPER(:email)`;
            const result = await connection.execute(sql, { email });

            // Oracle returns an object. We must check the 'rows' array length.
            if (result.rows && result.rows.length > 0) {
                return result.rows[0]; 
            }
            return null; 
        } catch (error) {
            console.error("❌ Oracle Find Error:", error.message);
            throw error;
        } finally {
            if (connection) await connection.close();
        }
    }

    // Create the new user
    static async create({ fullname, email, password, role, disabilityType, learningLevel }) {
        let connection;
        try {
            connection = await db.getConnection();
            const sql = `
                INSERT INTO users (FULLNAME, EMAIL, PASSWORD, ROLE, DISABILITY_TYPE, LEARNING_LEVEL) 
                VALUES (:fullname, :email, :password, :role, :disabilityType, :learningLevel)
            `;
            
            const bindVars = {
                fullname,
                email,
                password,
                role: role || 'student',
                disabilityType: disabilityType || 'None',
                learningLevel: learningLevel || 'Beginner'
            };

            await connection.execute(sql, bindVars, { autoCommit: true });
            return { success: true };
        } catch (error) {
            console.error("❌ Oracle Insert Error:", error.message);
            throw error;
        } finally {
            if (connection) await connection.close();
        }
    }
}

module.exports = User;