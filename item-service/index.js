const express = require('express');
const app = express();
app.use(express.json());

const PORT = 8081;

let items = ["Book", "Laptop", "Phone"];

app.get('/items', (req, res) => res.json(items));
app.post('/items', (req, res) => {
    const { name } = req.body;
    items.push(name);
    res.status(201).json({ message: "Item added", name });
});
app.get('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (id < 0 || id >= items.length) return res.status(404).json({ message: "Not found" });
    res.json(items[id]);
});

app.listen(PORT, () => console.log(`Item Service running on ${PORT}`));





// const express = require('express');
// const app = express();
// app.use(express.json());

// const PORT = 8081;

// let items = ["Book", "Laptop", "Phone"];

// // GET all items
// app.get('/items', (req, res) => {
//     res.json(items);
// });

// // POST new item
// app.post('/items', (req, res) => {
//     const { name } = req.body;
//     items.push(name);
//     res.status(201).json({ message: "Item added", name });
// });

// // GET item by id
// app.get('/items/:id', (req, res) => {
//     const id = parseInt(req.params.id);
//     if (id < 0 || id >= items.length)
//         return res.status(404).json({ message: "Not found" });

//     res.json(items[id]);
// });

// app.listen(PORT, () => console.log(`Item Service running on ${PORT}`));