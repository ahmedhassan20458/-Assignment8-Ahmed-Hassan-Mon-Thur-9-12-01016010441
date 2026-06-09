import mongoose from "mongoose";

export const createBooksCollection = async(req, res) => {
    try {
        const db = mongoose.connection.db;

        await db.createCollection("books", {
            validator: {
                $jsonSchema: {
                    bsonType: "object",
                    required: ["title"],
                    properties: {
                        title: {
                            bsonType: "string",
                            minLength: 1,
                        },
                    },
                },
            },
        });

        res.status(201).json({ message: "Books collection created" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createAuthorsCollection = async(req, res) => {
    try {
        const db = mongoose.connection.db;

        const result = await db.collection("authors").insertOne({
            name: "Ahmed Hassan",
        });

        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createCappedLogsCollection = async(req, res) => {
    try {
        const db = mongoose.connection.db;

        await db.createCollection("logs", {
            capped: true,
            size: 1024 * 1024,
        });

        res.status(201).json({
            message: "Capped collection created",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createBooksIndex = async(req, res) => {
    try {
        const db = mongoose.connection.db;

        const result = await db
            .collection("books")
            .createIndex({ title: 1 });

        res.json({ index: result });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};