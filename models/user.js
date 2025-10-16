const mongoose = require('mongoose');

// Définition du schéma utilisateur
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true // Le nom est obligatoire
  },
  age: {
    type: Number,
    default: 18 // Valeur par défaut
  },
  email: {
    type: String,
    required: true,
    unique: true // L'email doit être unique
  }
});

// Export du modèle User basé sur ce schéma
module.exports = mongoose.model('User', userSchema);
