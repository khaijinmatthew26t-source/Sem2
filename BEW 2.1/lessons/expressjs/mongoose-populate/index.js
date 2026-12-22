const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/Blog");
const Comment = require("./models/Comment")

const app = express();
const PORT = 3001;

const getAllBlog = async () => {
    const blogPost = await Blog.findById("6b21ef58aea70014a31c481b")
    console.log(blogPost)
}

const saveNewBlogError = async () => {
    const newBlogWithError = new Blog({
        title: 123
    })
    newBlogWithError.save()
    .then(() => console.log("Blog post saved!"))
    .catch(e => console.log(e))
}

const findBlogWithError = async () => {
    try{
        const blogWithError = await Blog.findOne({ title: "Non-Existent Article"});
    console.log(blogWithError);
    } catch(err) {
        console.log(err);
    }

}

mongoose
.connect(
"mongodb+srv://khaijinmatthew26t_db_user:BW0FspJm4kri7qpQ@b19-matthew.jmsgi7y.mongodb.net/mongoose_population",
)
.then(() => {
console.log("MongoDB Connected");
app.listen(PORT, () => {
    getAllBlog()
    saveNewBlogError()
    console.log(`Server is running at http://localhost:${PORT}`);
});
})

.catch((e) => console.log(e));