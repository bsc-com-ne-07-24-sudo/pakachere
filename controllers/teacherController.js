const oracledb = require('oracledb');

// Logic to Update an existing Lesson
exports.updateLesson = async (req, res) => {
    const { id } = req.params;
    const { title, content_text, level } = req.body;
    let connection;

    try {
        connection = await oracledb.getConnection();
        const sql = `UPDATE lessons 
                     SET title = :title, content_text = :content_text, level = :level 
                     WHERE lesson_id = :id`;
        
        const result = await connection.execute(sql, { title, content_text, level, id }, { autoCommit: true });
        
        if (result.rowsAffected === 0) {
            return res.status(404).json({ message: "Lesson not found" });
        }
        
        res.status(200).json({ message: "Lesson updated successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    } finally {
        if (connection) await connection.close();
    }
};

// Logic to Delete a Lesson
exports.deleteLesson = async (req, res) => {
    const { id } = req.params;
    let connection;

    try {
        connection = await oracledb.getConnection();
        const sql = `DELETE FROM lessons WHERE lesson_id = :id`;
        
        const result = await connection.execute(sql, [id], { autoCommit: true });
        
        if (result.rowsAffected === 0) {
            return res.status(404).json({ message: "Lesson not found" });
        }

        res.status(200).json({ message: "Lesson deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    } finally {
        if (connection) await connection.close();
    }
};