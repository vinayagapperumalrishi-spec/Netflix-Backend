const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const username = "rishi@gmail.com";
const password = 12345;

app.get("/", (req, res) => {
    res.send("Backend is running successfully");
});

app.post("/login", (req, res) => {
    const { username: user, password: pass } = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(user)) {
        return res.status(400).send("Invalid Email Format");
    }

    if (user === username && Number(pass) === password) {
        return res.send(true);
    } else {
        return res.send(false);
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});