// Import des modules nécessaires
require('dotenv').config(); // Charger variables d'environnement
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/user');

const app = express();

// Middleware pour parser le corps des requêtes JSON
app.use(express.json());

// Connexion à la base de données MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connecté à MongoDB'))
.catch(err => console.error('❌ Erreur de connexion à MongoDB:', err));

// ROUTES

// GET - Retourner tous les utilisateurs
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users); // Renvoi des utilisateurs en JSON
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - Ajouter un nouvel utilisateur
app.post('/users', async (req, res) => {
  const { name, age, email } = req.body;

  const user = new User({
    name,
    age,
    email
  });

  try {
    const newUser = await user.save();
    res.status(201).json(newUser); // Créé avec succès
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT - Modifier un utilisateur par ID
app.put('/users/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!updatedUser) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Supprimer un utilisateur par ID
app.delete('/users/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json({ message: 'Utilisateur supprimé', user: deletedUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});
