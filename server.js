const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());

const API_KEY = process.env.API_KEY;
const UNIVERSE_ID = process.env.UNIVERSE_ID;

app.post("/reward", async (req, res) => {
    const username = req.body.username;

    try {
        const userRes = await fetch("https://users.roblox.com/v1/usernames/users", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ usernames: [username] })
        });

        const userData = await userRes.json();
        const userId = userData.data[0].id;

        await fetch(`https://apis.roblox.com/datastores/v1/universes/${UNIVERSE_ID}/standard-datastores/datastore/entries/entry`, {
            method: "POST",
            headers: {
                "x-api-key": API_KEY,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                key: "reward_" + userId,
                value: true
            })
        });

        res.send("OK");
    } catch (err) {
        res.status(500).send("ERROR");
    }
});

app.listen(3000, () => console.log("Server çalışıyor"));
