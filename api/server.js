import express from "express";
import recipeRoutes from "./routes/index.js";
import cors from "cors";

const app = express();
const port = 3000;


app.use(cors());
// --- MANUEL BODY PARSER ---
app.use((req, res, next) => {
  let data = "";
  req.on("data", (chunk) => {
    data += chunk;
  });
  req.on("end", () => {
    try {
      if (data) {
        req.body = JSON.parse(data);
      } else {
        req.body = {};
      }
    } catch (err) {
      req.body = {}; 
    }
    next();
  });
});
// ------------------------------------------
// Rotalar
app.get('/', (req, res) => {
  res.send('Merhaba Dünya! Express çalışıyor.');
});

app.use(recipeRoutes);

app.listen(port, () => {
  console.log(`Sunucu ${port} portunda çalışıyor...`);
});