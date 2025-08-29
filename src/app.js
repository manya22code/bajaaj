const express = require('express');
const bodyParser = require('body-parser');
const setRoutes = require('./routes/arrayRoutes');

const app = express();
app.use(bodyParser.json());

setRoutes(app);

const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => {
    res.send('API is running. Use POST /bfhl');
}); 
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});