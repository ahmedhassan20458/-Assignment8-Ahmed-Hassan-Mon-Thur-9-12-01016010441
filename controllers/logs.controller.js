import mongoose from "mongoose";

export const insertLog = async(req, res) => {
    const db = mongoose.connection.db;

    const result = await db.collection("logs").insertOne({
        ...req.body,
        createdAt: new Date(),
    });

    res.status(201).json(result);
};