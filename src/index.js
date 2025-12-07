const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// Route de test
app.get('/', (req, res) => {
  res.json({
    message: 'Serialization Lab - Node.js avec Docker',
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// Route de sérialisation
app.post('/serialize', (req, res) => {
  const data = req.body;
  const serialized = JSON.stringify(data);
  
  res.json({
    original: data,
    serialized: serialized,
    length: serialized.length
  });
});

// Route de désérialisation
app.post('/deserialize', (req, res) => {
  const { serialized } = req.body;
  
  if (!serialized) {
    return res.status(400).json({
      success: false,
      error: 'Le champ "serialized" est requis'
    });
  }
  
  try {
    const deserialized = JSON.parse(serialized);
    res.json({
      success: true,
      data: deserialized
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: 'Format JSON invalide',
      details: error.message
    });
  }
});

// Route de test avec données complexes
app.get('/test', (req, res) => {
  const testData = {
    name: "Test",
    number: 123,
    array: [1, 2, 3],
    nested: { key: "value" }
  };
  
  res.json({
    testData: testData,
    serialized: JSON.stringify(testData)
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
