const sqlite3 = require("sqlite3");

const db = new sqlite3.Database("todos.db", (err) => {
    if (err) {
        console.error("Error opening database:", err.message);
        return;
    }

    console.log("Connected to SQLite database.");

    db.run(
        `CREATE TABLE IF NOT EXISTS todos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            created INTEGER,
            updated INTEGER
        )`,
        (err) => {
            if (err) {
                console.error("Error creating table:", err.message);
                return;
            }

            console.log("Todos table ready.");

            db.get(
                "SELECT COUNT(*) AS count FROM todos",
                [],
                (err, row) => {
                    if (err) {
                        console.error(err.message);
                        return;
                    }

                    if (row.count === 0) {

                        const insert =
                            `INSERT INTO todos
                            (name, description, created, updated)
                            VALUES (?, ?, ?, ?)`;

                        db.run(insert, [
                            "Learnn Node.js",
                            "Learn how to use Node.js for backend development",
                            Date.now(),
                            Date.now()
                        ]);

                        db.run(insert, [
                            "Learn Express.js",
                            "Learn how to use Express.js for building APIs",
                            Date.now(),
                            Date.now()
                        ]);

                        console.log("Sample data inserted.");
                    }
                }
            );
        }
    );
});

module.exports = db;