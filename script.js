
const form = document.getElementById("complaintForm");
const message = document.getElementById("message");
const complaintList = document.getElementById("complaintList");
const loadButton = document.getElementById("loadComplaints");

// Submit Complaint
form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const complaint = {
        name: document.getElementById("name").value,
        subject: document.getElementById("subject").value,
        description: document.getElementById("description").value
    };

    try {
        const response = await fetch("/complaints", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(complaint)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Submission failed");
        }

        message.textContent = "Complaint submitted successfully!";
        message.style.color = "green";
        form.reset();

        loadComplaints();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});

// Load Complaints
async function loadComplaints() {
    try {
        const response = await fetch("/complaints");
        const data = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load complaints");
        }

        complaintList.innerHTML = "";

        data.forEach(item => {
            const div = document.createElement("div");
            div.className = "complaint";

            const name = document.createElement("h3");
            name.textContent = item.name;

            const subject = document.createElement("p");
            subject.textContent = "Subject: " + item.subject;

            const status = document.createElement("p");
            status.textContent = "Status: " + item.status;

            div.append(name, subject, status);
            complaintList.appendChild(div);
        });

    } catch (error) {
        complaintList.textContent = error.message;
    }
}

loadButton.addEventListener("click", loadComplaints);
