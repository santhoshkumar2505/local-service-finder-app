const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const PORT = 3000;

// Get providers
app.get("/providers", (req, res) => {
    const data = JSON.parse(fs.readFileSync("data.json"));
    res.json(data);
});

// Add provider
app.post("/providers", (req, res) => {
    const data = JSON.parse(fs.readFileSync("data.json"));
    data.push(req.body);
    fs.writeFileSync("data.json", JSON.stringify(data, null, 2));
    res.json({ message: "Provider added" });
});

app.listen(PORT, () => console.log("Server running on port " + PORT));
async function addProvider() {
    const provider = {
        name: document.getElementById("name").value,
        service: document.getElementById("service").value,
        location: document.getElementById("location").value,
        phone: document.getElementById("phone").value
    };

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(provider)
    });

    document.getElementById("msg").innerText = "✅ Registered Successfully!";
    loadProviders();
}
function searchService() {
    const value = document.getElementById("search").value.toLowerCase();

    document.querySelectorAll(".card").forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(value)
            ? "block"
            : "none";
    });
}