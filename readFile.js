const fs = require("fs");

// reading file asynchronously
fs.readFile("file.txt", "utf8", (err, data) => {
    if (err) {
        console.log("Error reading file:", err);
        return;
    }
    console.log("File Content:");
    console.log(data);
});