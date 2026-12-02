const fs = require("node:fs");
const path = require("node:path");
const express = require("express");

require("dotenv").config();

const app = express();

app.get("/", (req, res) => {
    const html = fs.readFileSync(path.resolve(__dirname, "index.html"), "utf8");
    const replaced = html.replace("import.meta.env.VIEW_TRACKER_SCRIPT_URL", process.env.VIEW_TRACKER_SCRIPT_URL);

    res.setHeader("Content-Type", "text/html");
    res.end(replaced);
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.resolve(__dirname, "style.css"));
});

app.listen(3000, () => {
    console.log("Listening on localhost:3000");
});
