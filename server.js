const express = require('express');
const app = express();

app.use(express.text());

app.post('/track', (req, res) => {
    const rawData = req.body; 
    const parts = rawData.split(',');

    if (parts[0] === '$GPRMC' && parts[2] === 'A') {
        const time = `${parts[1].substring(0,2)}:${parts[1].substring(2,4)}:${parts[1].substring(4,6)} UTC`;
        const date = `${parts[9].substring(0,2)}/${parts[9].substring(2,4)}/20${parts[9].substring(4,6)}`;

        let latRaw = parseFloat(parts[3]);
        let latDeg = Math.floor(latRaw / 100);
        let latMin = latRaw - (latDeg * 100);
        let latitude = latDeg + (latMin / 60);
        if (parts[4] === 'S') latitude *= -1; 

        let lonRaw = parseFloat(parts[5]);
        let lonDeg = Math.floor(lonRaw / 100);
        let lonMin = lonRaw - (lonDeg * 100);
        let longitude = lonDeg + (lonMin / 60);
        if (parts[6] === 'W') longitude *= -1; 

        console.log("--- Processed Data ---");
        console.log(`Date: ${date} | Time: ${time}`);
        console.log(`Location: https://google.com{latitude},${longitude}`);
        
        res.status(200).send("Data Processed");
    } else {
        res.status(400).send("Invalid GPS Fix");
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at: http://localhost:${PORT}`);
    console.log(`Waiting for data...`);
});
