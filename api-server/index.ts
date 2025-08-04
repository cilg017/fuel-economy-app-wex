import express, { Request, Response } from 'express';
import cors from 'cors';
import fs from 'fs';
import csv from 'csv-parser';
import path from 'path';

interface VehicleData {
  [key: string]: string; // each row is a key-value pair of CSV headers and values
}

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());

// Adjust path based on current working directory
const csvFilePath = path.join(__dirname, 'data', 'auto-mpg.csv');

app.get('/api/vehicles', (_req: Request, res: Response) => {
  const results: VehicleData[] = [];

  fs.createReadStream(csvFilePath)
    .pipe(csv())
    .on('data', (data: VehicleData) => results.push(data))
    .on('end', () => {
      res.json(results);
    })
    .on('error', (err) => {
      console.error('CSV parsing error:', err);
      res.status(500).json({ error: 'Failed to parse CSV' });
    });
});

app.get('/api/vehicles/:name', (req: Request, res: Response) => {
  const targetName = req.params.name.toLowerCase();
  let found: VehicleData | null = null;

  fs.createReadStream(csvFilePath)
    .pipe(csv())
    .on('data', (data: VehicleData) => {
      if (data['car name'] && data['car name'].toLowerCase() === targetName) {
        found = data;
      }
    })
    .on('end', () => {
      if (found) {
        res.json(found);
      } else {
        res.status(404).json({ error: 'Vehicle not found' });
      }
    })
    .on('error', (err) => {
      console.error('CSV parsing error:', err);
      res.status(500).json({ error: 'Failed to parse CSV' });
    });
});

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`);
});
