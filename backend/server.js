
const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use('/frontend', express.static(path.join(__dirname, '../frontend')));
app.get('/', (req, res) => res.send('Sistema Dr. Igor Rafael rodando!'));
app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
