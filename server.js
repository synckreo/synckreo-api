const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');

const app = express();

app.use(express.json());
app.use(morgan('dev'));

mongoose
  .connect('mongodb://127.0.0.1:27017/mydb')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error(err));

const ItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
});
const Item = mongoose.model('Item', ItemSchema);

app.get('/api/items', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

app.post('/api/items', async (req, res) => {
  const newItem = new Item(req.body);
  await newItem.save();
  res.status(201).json(newItem);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
