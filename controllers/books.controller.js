import mongoose from "mongoose";

export const insertBook = async(req, res) => {
    const db = mongoose.connection.db;

    const result = await db.collection("books").insertOne(req.body);

    res.status(201).json(result);
};

export const insertManyBooks = async(req, res) => {
    const db = mongoose.connection.db;

    const result = await db
        .collection("books")
        .insertMany(req.body);

    res.status(201).json(result);
};

export const updateFutureBook = async(req, res) => {
    const db = mongoose.connection.db;

    const result = await db.collection("books").updateOne({ title: "Future" }, {
        $set: {
            year: 2022,
        },
    });

    res.json(result);
};

export const getBookByTitle = async(req, res) => {
    const db = mongoose.connection.db;

    const book = await db.collection("books").findOne({
        title: req.query.title,
    });

    res.json(book);
};



export const getBooksBetweenYears = async(req, res) => {
    try {
        const db = mongoose.connection.db;

        const { from, to } = req.query;

        const books = await db
            .collection("books")
            .find({
                year: {
                    $gte: Number(from),
                    $lte: Number(to),
                },
            })
            .toArray();

        res.status(200).json({
            success: true,
            count: books.length,
            data: books,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getBooksByGenre = async(req, res) => {
    const db = mongoose.connection.db;

    const books = await db
        .collection("books")
        .find({
            genres: req.query.genre,
        })
        .toArray();

    res.json(books);
};

export const skipLimitBooks = async(req, res) => {
    const db = mongoose.connection.db;

    const books = await db
        .collection("books")
        .find()
        .sort({ year: -1 })
        .skip(2)
        .limit(3)
        .toArray();

    res.json(books);
};

export const getIntegerYears = async(req, res) => {
    const db = mongoose.connection.db;

    const books = await db
        .collection("books")
        .find({
            year: { $type: "int" },
        })
        .toArray();

    res.json(books);
};

export const excludeGenres = async(req, res) => {
    const db = mongoose.connection.db;

    const books = await db
        .collection("books")
        .find({
            genres: {
                $nin: ["Horror", "Science Fiction"],
            },
        })
        .toArray();

    res.json(books);
};

export const deleteBooksBeforeYear = async(req, res) => {
    const db = mongoose.connection.db;

    const result = await db.collection("books").deleteMany({
        year: {
            $lt: Number(req.query.year),
        },
    });

    res.json(result);
};

export const aggregate1 = async(req, res) => {
    const db = mongoose.connection.db;

    const books = await db.collection("books").aggregate([{
            $match: {
                year: { $gt: 2000 },
            },
        },
        {
            $sort: {
                year: -1,
            },
        },
    ]).toArray();

    res.json(books);
};

export const aggregate2 = async(req, res) => {
    const db = mongoose.connection.db;

    const books = await db.collection("books").aggregate([{
            $match: {
                year: { $gt: 2000 },
            },
        },
        {
            $project: {
                _id: 0,
                title: 1,
                author: 1,
                year: 1,
            },
        },
    ]).toArray();

    res.json(books);
};

export const aggregate3 = async(req, res) => {
    const db = mongoose.connection.db;

    const books = await db.collection("books").aggregate([{
        $unwind: "$genres",
    }, ]).toArray();

    res.json(books);
};

export const aggregate4 = async(req, res) => {
    const db = mongoose.connection.db;

    const books = await db.collection("books").aggregate([{
        $lookup: {
            from: "logs",
            localField: "title",
            foreignField: "bookTitle",
            as: "logs",
        },
    }, ]).toArray();

    res.json(books);
};