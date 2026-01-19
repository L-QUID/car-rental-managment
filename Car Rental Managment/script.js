function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
}

document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const date = document.getElementById("date").value;
    const car = document.getElementById("car").value;
    const result = document.getElementById("result");

    if (!name || !date || !car) {
        result.style.color = "red";
        result.textContent = "Please fill all details.";
        return;
    }

    result.style.color = "green";
    result.textContent = `Booking Confirmed! ${name} booked ${car} on ${date}.`;
});
