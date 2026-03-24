// Load seats
async function loadSeats() {
    try {
        const res = await fetch("http://localhost:3000/seats");
        const data = await res.json();

        document.getElementById("seats").innerText =
            `Seats Filled: ${data.filled} / ${data.total}`;

        console.log("📊 Seats:", data);

    } catch (err) {
        console.log("❌ Seats error:", err);
    }
}

// Register function (DEBUG ENABLED)
async function register() {
    console.log("🔥 CLICKED");

    const username = document.getElementById("username").value.trim();
    const regno = document.getElementById("regno").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    console.log("📥 INPUT:", username, regno, email, phone);

    try {
        const res = await fetch("http://localhost:3000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, regno, email, phone })
        });

        const text = await res.text();

        console.log("📡 SERVER RESPONSE:", text);

        document.getElementById("msg").innerText = text;

        // Refresh seats after registration
        loadSeats();

    } catch (err) {
        console.log("❌ FETCH ERROR:", err);
        document.getElementById("msg").innerText = "Server not reachable";
    }
}

// Auto load seats when page opens
window.onload = loadSeats;