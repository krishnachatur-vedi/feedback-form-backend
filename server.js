import express from "express";
import cors from "cors";

const app = express();
app.use(cors()); // optional but recommended

let port = 5000;

app.get("/emoji", (req, res) => {
    let arr = ["emoji1", "emoji2", "emoji3", "emoji4", "emoji5"];
    res.json(arr);
});

app.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});