const express = require("express");
const axios = require("axios");
const path  = require("path");
const app = express();
const PORT = 3000;

app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));
app.set("views", path.join(__dirname, "Joke_View"));
app.set("view engine","ejs");

app.get("/",(req, res)=> {
    res.render("index");
});
app.post("/get_joke", async(req,res)=>{
    try{
        const userName = req.body.userName;
        const response = await axios.get("https://v2.jokeapi.dev/joke/Programming,Pun,Christmas");
    let joke;
        if(response.data.type === "single"){
            joke = response.data.joke;
        } else {
            joke = `${response.data.setup} ... ${response.data.delivery}`;
        }
    res.render("joke_views", {name: userName, joke: joke});
    } catch (error) {
        console.error(error);
        res.send("Error Coming Up With Joke");
    }
    
});
app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});