
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const dataFile = path.join(__dirname, "Data", "complaints.json");

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Read complaints
function readComplaints() {
    if (!fs.existsSync(dataFile)) {
        fs.writeFileSync(dataFile, "[]");
    }

    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

// Save complaints
function saveComplaints(data) {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

// POST - Submit Complaint
app.post("/complaints", (req, res) => {
    const { name, subject, description } = req.body;

    if (!name || !subject || !description) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const complaints = readComplaints();

    const newComplaint = {
        id: Date.now().toString(),
        name,
        subject,
        description,
        status: "Pending"
    };

    complaints.push(newComplaint);
    saveComplaints(complaints);

    res.status(201).json({
        message: "Complaint submitted successfully",
        complaint: newComplaint
    });
});

// GET - View All Complaints
app.get("/complaints", (req, res) => {
    const complaints = readComplaints();
    res.json(complaints);
});

// PUT - Update Complaint
app.put("/complaints/:id", (req, res) => {
    const complaints = readComplaints();

    const index = complaints.findIndex(
        c => c.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Complaint not found"
        });
    }

    complaints[index] = {
        ...complaints[index],
        ...req.body
    };

    saveComplaints(complaints);

    res.json({
        message: "Complaint updated successfully",
        complaint: complaints[index]
    });
});

// DELETE - Delete Complaint
app.delete("/complaints/:id", (req, res) => {
    let complaints = readComplaints();

    const filtered = complaints.filter(
        c => c.id != req.params.id
    );

    if (filtered.length === complaints.length) {
        return res.status(404).json({
            message: "Complaint not found"
        });
    }

    saveComplaints(filtered);

    res.json({
        message: "Complaint deleted successfully"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
0