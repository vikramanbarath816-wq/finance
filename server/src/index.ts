import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import propertiesRouter from './routes/properties';
import analysesRouter from './routes/analyses';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/properties', propertiesRouter);
app.use('/api/analyses', analysesRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
