// LOGIN
function login() {
    let user = document.getElementById("username").value;
    if (user === "") return alert("Enter your name!");

    document.getElementById("loginBox").style.display = "none";
    document.getElementById("mainPage").style.display = "block";
    document.getElementById("welcomeText").innerHTML = "Welcome, " + user + " 👋";
}

// FOOD SEARCH
function searchMenu() {
    let input = document.getElementById("searchFood").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let name = card.getAttribute("data-name");
        card.style.display = name.includes(input) ? "block" : "none";
    });
}

// TABLE BOOKING
function bookTable() {
    let name = document.getElementById("bname").value;
    let seats = document.getElementById("bseat").value;
    let date = document.getElementById("bdate").value;
    let time = document.getElementById("btime").value;

    if (name === "" || seats === "" || date === "" || time === "") {
        return alert("Please fill all booking details!");
    }

    // Show yellow booked alert at top
    let bookedAlert = document.getElementById("bookedCard");
    bookedAlert.style.display = "block";

    // Auto hide alert after 2.5 sec
    setTimeout(() => {
        bookedAlert.style.display = "none";
    }, 2500);

    // NEW: Pop-up confirmation alert
    setTimeout(() => {
        alert(`🎉 Your seat has been confirmed!\n\nName: ${name}\nSeats: ${seats}\nDate: ${date}\nTime: ${time}`);
    }, 300); // slight delay so alert comes smoothly

    // Reset booking inputs
    document.getElementById("bname").value = "";
    document.getElementById("bseat").value = "";
    document.getElementById("bdate").value = "";
    document.getElementById("btime").value = "";
}
