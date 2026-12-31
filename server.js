const express = require('express')
const app=express()

app.listen(3000,"0.0.0.0",()=>{
    console.log("server is running");
})

app.get('/', (req, res) => {
    res.send('Hello! Node.js server is running.');
});


app.get('/', (req, res) => {
    res.send('register page done');
});

app.get('/', (req, res) => {
    res.send('login page done');
});