const express = reguire('express')
const app = express()
const port = 300
const data = {
    books: [
        {id: 101, tittle: "The Hobbit", author: "J.R.R Tolkien", genre: "Fantasy", published_year: "1937", quantity: "50",
             publisher: "George Ailen & Unwin"},
        {id: 102, tittle: "The Lord of the Ring", author: "J.R.R Tolkien", genre: "Fantasy", published_year: "1954", quantity: "75",
             publisher: "George Ailen & Unwin"},
        {id: 103, tittle: "Dune", author: "Frank Herbert", genre: "Science Fiction", published_year: "1965", quantity: "40",
             publisher: "Chilton Books"},
        {id: 104, tittle: "1984", author: "George Orwell", genre: "Dystopian", published_year: "1949", quantity: "60",
             publish: "Secker & Warburg"},
        {id: 105, tittle: "To kill a Mockingbird", author: "Harper Lee", genre: "Classic Fiction", published_year: "1960", quantity: "55",
             publish: "J.B Linpponcott & Co,"},
        {id: 106, tittle: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", genre: "Science Fiction Comedy", published_year: "1979", quantity: "30",
             publish: "Pan books,"},
        {id: 107, tittle: "To kill a Mockingbird", author: "Jane Austen", genre: "Romance", published_year: "1813", quantity: "25",
             publish: "T. Egerton, Whitehall"},
        {id: 108, tittle: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", genre: "Non-fiction", published_year: "2011", quantity: "90",
             publish: "Hebrew University of Jerusalem,"},
        {id: 109, tittle: "Harry Potter and the Sorcerer's Stone", author: "J.K Rowling", genre: "Fantasy", published_year: "1997", quantity: "150",
             publish: "Bloomsbury Publishing"},            
    ],
};

app.get("/api/developer", (req, res) => {
    res.status(200).json({Developer: "John Michael Catulay"});    
});
app.get("/")
