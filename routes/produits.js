const express = require('express');
const router = express.Router();
const connectDB = require('../db');

// GET /api/produits — tous les produits avec leur categorie
router.get('/', async (req, res) => {
  try {
    const db = await connectDB();
    const produits = await db.collection('produits').aggregate([
      {
        $lookup: {
          from: 'categories',
          localField: 'categorie_id',
          foreignField: '_id',
          as: 'categorie'
        }
      },
      {
        $addFields: {
          catNom: { $arrayElemAt: ['$categorie.nom', 0] },
          categorie_id: { $toString: '$categorie_id' }
        }
      },
      { $project: { categorie: 0 } }
    ]).toArray();

    res.json(produits);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

module.exports = router;