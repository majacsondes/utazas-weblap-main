const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');
const usersRoutes = require("./routes/users");


// Route-ok importálása
const adatbazisRoutes = require('./routes/adatbazis');
const crudRoutes = require('./routes/crud');

const app = express();
const PORT = 3000;

// Middleware-ek
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// Session beállítás
app.use(session({
    secret: 'napfeny-tours-secret-key',
    resave: false,
    saveUnitialized: true,
    cookie: { secure: false }
}));

// View engine beállítás
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routing
app.get('/', (req, res) => {
    res.render('fooldal', { 
        title: 'Főoldal',
        user: req.session.user,
        currentPage: 'fooldal'
    });
});

app.get('/kapcsolat', (req, res) => {
    res.render('kapcsolat', { 
        title: 'Kapcsolat',
        user: req.session.user,
        currentPage: 'kapcsolat'
    });
});

//ADATBÁZIS ROUTE - EZ FOGJA KEZELNI AZ /adatbazis ÚTVONALAT 
app.use('/adatbazis', adatbazisRoutes);

// ⭐⭐⭐ CRUD ROUTE - EZ FOGJA KEZELNI AZ /crud ÚTVONALAT ⭐⭐⭐
app.use('/crud', crudRoutes);

// Ideiglenes route-ok a hiányzó oldalakhoz

app.get('/bejelentkezes', (req, res) => {
    res.render('bejelentkezes', {  
        title: 'Fiók', 
        user: req.session.user, 
        currentPage: 'bejelentkezes' })                     // need bejelentkezes.ejs here
    });


app.get('/regisztracio', (req, res) => {
        res.render('regisztracio', {  
        title: 'Fiók', 
        user: req.session.user, 
        currentPage: 'regisztracio' })                     // need regisztracio.ejs here
    });


// Regisztráció

app.get("/regisztracio", (req, res) => {
    res.render("regisztracio");
});


app.use("/fiok", usersRoutes);


app.get('/uzenetek', (req, res) => {
    res.send('Üzenetek oldal - készülőben...');
});

app.get('/admin', (req, res) => {
    res.send('Admin oldal - készülőben...');
});

app.get('/kijelentkezes', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// Szerver indítása
app.listen(PORT, () => {
    console.log(`✅ A szerver fut a http://localhost:${PORT} címen`);
    console.log(`📁 A projekt mappa: ${__dirname}`);
});