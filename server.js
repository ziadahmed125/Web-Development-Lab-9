const express = require("express");
const mongoose = require("mongoose");
const dns = require("dns");

const app = express();
app.use(express.json());

// Use Google DNS so the "mongodb+srv" address can be found
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// The connection string is read from the MONGODB_URI environment variable
const uri = process.env.MONGODB_URI;

// Connect to MongoDB
const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log("success");
  } catch (error) {
    console.log(error);
  }
};

// Schema: the shape of a book
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: { type: Number },
  available: { type: Boolean, default: true },
});

// Model: used to read and write books in the database
const Book = mongoose.model("Book", bookSchema);

// GET all books
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// GET one book by title
app.get("/books/:title", async (req, res) => {
  const book = await Book.findOne({ title: req.params.title });
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.json(book);
});

// POST a new book
app.post("/books", async (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author) {
    return res.sendStatus(400);
  }
  const book = await Book.create({ title, author, year });
  res.status(201).json(book);
});

// DELETE a book by title
app.delete("/books/:title", async (req, res) => {
  const result = await Book.deleteOne({ title: req.params.title });
  if (result.deletedCount === 0) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.json({ message: "Book deleted successfully" });
});

databaseConnect();

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
