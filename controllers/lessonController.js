const oracledb = require('oracledb');

// GET /api/v1/students/:level/lessons
exports.getLessonsByLevel = async (req, res) => {
    const { level } = req.params; // e.g., 'primary' or 'secondary'
    let connection;

    try {
        connection = await oracledb.getConnection();
        const sql = `SELECT lesson_id, title, content_text, video_url, audio_url 
                     FROM lessons WHERE level = :level`;
        
        const result = await connection.execute(sql, [level]);
        
        res.status(200).json(result.rows);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch lessons: " + err.message });
    } finally {
        if (connection) await connection.close();
    }
};