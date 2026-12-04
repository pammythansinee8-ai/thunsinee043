const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Test Api');
});
app.listen(3000, () => {
    console.log('Server run on port 4000');
});