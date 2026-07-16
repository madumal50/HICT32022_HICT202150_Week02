const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
    {id: 1, title: "Harry Potter1", author: "Author 1"},
    {id: 2, title: "Lord of the Rings1", author: "Author 2"}
];

app.get('/api/books', (req, res) => {
    res.json(books);
});

app.post('/api/books', (req, res) => {
    const newBook = req.body;
    newBook.id = books.length + 1;
    books.push(newBook);
    res.send("Book added successfully!");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});