const express = require(‘express’);
const cors = require(‘cors’);
const fetch = require(‘node-fetch’);
const path = require(‘path’);

const app = express();
const PORT = process.env.PORT || 3000;

// Autorise toutes les origines (nécessaire pour mobile)
app.use(cors());
app.use(express.json());

// Sert le site HTML depuis le dossier public/
app.use(express.static(path.join(__dirname, ‘public’)));

// Route proxy vers l’API Anthropic
app.post(’/api/generate’, async (req, res) => {
const apiKey = req.headers[‘x-api-key’];

if (!apiKey || !apiKey.startsWith(‘sk-ant’)) {
return res.status(401).json({ error: { message: ‘Clé API manquante ou invalide’ } });
}

try {
const response = await fetch(‘https://api.anthropic.com/v1/messages’, {
method: ‘POST’,
headers: {
‘Content-Type’: ‘application/json’,
‘x-api-key’: apiKey,
‘anthropic-version’: ‘2023-06-01’,
},
body: JSON.stringify(req.body),
});

```
const data = await response.json();
res.status(response.status).json(data);
```

} catch (err) {
res.status(500).json({ error: { message: ’Erreur serveur : ’ + err.message } });
}
});

// Fallback → renvoie index.html pour toutes les autres routes
app.get(’*’, (req, res) => {
res.sendFile(path.join(__dirname, ‘public’, ‘index.html’));
});

app.listen(PORT, () => {
console.log(`✅ RobloxAI backend lancé sur le port ${PORT}`);
});