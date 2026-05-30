const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let posts = []; // This is where the posts will live

app.get('/api/posts', (req, res) => {
    res.json(posts);
});

app.post('/api/posts', (req, res) => {
    posts.push(req.body);
    if (posts.length > 20) posts.shift();
    res.status(200).send("Posted!");
});

app.listen(3000, () => console.log("Server is running on port 3000"));