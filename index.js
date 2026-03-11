const express = require('express');
const app = express();
const port = 3000;


app.use(express.json());


let blogs = [];
app.get("/",(req,res)=>{
    return res.status(200).send("it is first page ");
})

app.post('/blogs', (req, res) => {
    const { title, content, author } = req.body;
    if (!title || !content || !author) {
        return res.status(400).send('Title, content, and author are required');
    }

    const newBlog = {
        id: blogs.length + 1,
        title,
        content,
        author,
        createdAt: new Date(),
    };

    blogs.push(newBlog);
    res.status(201).json(newBlog);
});


app.get('/show-blogs', (req, res) => {
    res.json(blogs);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});