//const apiUrl = "https://ahlskogw-rahti-project-git-ahlskogw-projektrahti.2.rahtiapp.fi/api/ip";
const apiUrl = "http://127.0.0.1:8080";

async function getRooms() {
    const res = await fetch(`${apiUrl}/rooms`);
    const rooms = await res.json();

    const roomList = document.getElementById("room-list");
    roomList.innerHTML = ""; // Rensa listan innan vi fyller den

    for (const room of rooms) {
        // Ändrat room.room_type -> room.type för att matcha db.py
        roomList.innerHTML += `
        <li><strong>ID: ${room.id}</strong> | Nr: ${room.room_number} - ${room.type} - ${room.price} €</li>
        `;
    }
}

// Hantera formuläret
document.getElementById("booking-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const bookingData = {
        guest_id: parseInt(document.getElementById("guest_id").value),
        room_id: parseInt(document.getElementById("room_id").value),
        datefrom: document.getElementById("datefrom").value,
        dateto: document.getElementById("dateto").value,
        addinfo: document.getElementById("addinfo").value
    };

    try {
        const res = await fetch(`${apiUrl}/bookings`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bookingData)
        });

        const result = await res.json();
        if (res.ok) {
            document.getElementById("message").textContent = "Bokning lyckades! ID: " + result.booking_id;
            document.getElementById("message").style.color = "green";
        } else {
            document.getElementById("message").textContent = "Fel: " + (result.detail || "Kunde inte boka");
            document.getElementById("message").style.color = "red";
        }
    } catch (error) {
        console.error("Error:", error);
        document.getElementById("message").textContent = "Kunde inte kontakta servern.";
    }
});

getRooms();