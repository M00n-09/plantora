const express = require('express');
const dotenv = require('dotenv');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.get('/', (req, res) => res.send('Plantora API with Supabase is running...'));

// We will import your plant routes here later
// app.use('/api/plants', require('./routes/plants'));

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));