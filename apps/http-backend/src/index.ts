import express from 'express';

const app = express();
const port = 3001;


app.listen(port, () => {
    console.log(`HTTP backend is running at http://localhost:${port}`);
});