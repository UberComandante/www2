const express = require('express');
const app =  express();


app.set('view engine', 'ejs');
app.use(express.static('static-files'));
app.use(express.urlencoded({extended: false}));


app.get('/', (req, res) => {
    res.render('index');
})

app.get('/about', (req, res) => {
    res.send('Read something about us!');
})

app.get('/users/:name/:id', (req, res) => {
    let mas = ['Books', 'Chess']
    let data = {username: req.params.name, id: req.params.id, massive: mas};
    res.render('user', data)
})

app.post('/checker', (req, res) => {
    let username = req.body.pole;
    if (username == "") {
        return res.redirect('/');
    } else {
        return res.redirect('/users/' + username + '/17');
    }
});


const port = 3001;
app.listen(port, (req, res) => {
    console.log('Server is working!');
})