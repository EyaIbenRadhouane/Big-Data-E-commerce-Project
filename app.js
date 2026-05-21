const express = require('express');
const path = require('path');

const produitsRouter = require('./routes/produits');
const categoriesRouter = require('./routes/categories');

const app = express();
const PORT = 3000;

// Servir les fichiers statiques (index.html)
app.use(express.static(path.join(__dirname, 'public')));

// Routes API
app.use('/api/produits', produitsRouter);
app.use('/api/categories', categoriesRouter);

// Lancer le serveur
app.listen(PORT, () => {
  console.log(`Serveur lance sur http://localhost:${PORT}`);
});