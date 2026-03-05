const express = require('express');
const path = require('path');

const app = express();

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


const pathToFrontend = path.join(__dirname, '../vite-project/dist');

const serveStatic = express.static(pathToFrontend);

app.use(serveStatic);