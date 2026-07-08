import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import contactRouter from './routes/contact';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? ['https://ruztechdeveloper.com']
    : ['http://localhost:3000'],
  credentials: true
}));
app.use(express.json());

app.use('/api/contact', contactRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`RuzTechDeveloper API running on port ${PORT}`);
});