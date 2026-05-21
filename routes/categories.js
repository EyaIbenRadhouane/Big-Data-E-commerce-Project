const express = require('express');
const router = express.Router();
const connectDB = require('../db');

// GET /api/categories — toutes les categories
router.get('/', async (req, res) => {
  try {
    const db = await connectDB();
    const categories = await db.collection('categories').find().toArray();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

// GET /api/stats — statistiques globales
router.get('/stats', async (req, res) => {
  try {
    const db = await connectDB();
    const totalProduits = await db.collection('produits').countDocuments();
    const totalClients = await db.collection('clients').countDocuments();
    const totalCommandes = await db.collection('commandes').countDocuments();
    res.json({ totalProduits, totalClients, totalCommandes });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

module.exports = router;