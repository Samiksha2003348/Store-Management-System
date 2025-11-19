const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { sequelize } = require('./models');


const authRoutes = require('./route/auth');
const storeRoutes = require('./route/store');
const productRoutes = require('./route/product');
const ratingRoutes = require('./route/rating');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Test route
app.get('/', (req, res) => {
    res.send('Backend is working!');
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/products', productRoutes);
app.use('/api/ratings', ratingRoutes);   // <-- MOVE THIS AFTER storeRoutes & productRoutes

sequelize.sync({ alter: true }).then(() => {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
