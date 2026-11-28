import express from 'express';
import { resizeImage } from './utils/resizeImage.ts';

const app = express();
const port = 3000;

app.get('/images', resizeImage);

app.listen(port, () => {
  console.log(`server started at http://localhost:${port}`);
});

export default app;
