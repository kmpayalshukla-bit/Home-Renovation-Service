
/* LOGIN FUNCTION */

function login() {

    let name = document.getElementById("username").value;
    let email = document.getElementById("email").value;

    if (name.trim() === "" || email.trim() === "") {
        return;
    }

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("website").style.display = "block";

    window.scrollTo(0, 0);
}


/* LOGOUT FUNCTION */

function logout() {

    document.getElementById("website").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";

    window.scrollTo(0, 0);
}


/* DESIGN DETAILS FUNCTION */

function showDetails(title) {

    let description = "";

    if (title === "Modern Interior") {
        description = "A contemporary style using clean lines, neutral colours, natural light and comfortable furniture.";
    }

    else if (title === "Luxury Interior") {
        description = "A sophisticated style featuring elegant furniture, rich textures, statement lighting and premium finishes.";
    }

    else if (title === "Minimal Interior") {
        description = "A peaceful design approach focused on open spaces, simple furniture and natural colours.";
    }

    else if (title === "Bohemian Interior") {
        description = "A relaxed style using warm colours, plants, natural materials and artistic decoration.";
    }

    else if (title === "Scandinavian Interior") {
        description = "A bright and comfortable style combining light colours, wooden textures and natural light.";
    }

    else if (title === "Classic Interior") {
        description = "A timeless design style featuring elegant furniture, balanced colours and traditional details.";
    }

    else if (title === "Rustic Interior") {
        description = "A warm style inspired by natural materials, wooden textures and earthy colours.";
    }

    else if (title === "Contemporary Interior") {
        description = "A stylish combination of modern shapes, sophisticated colours and comfortable living spaces.";
    }

    document.getElementById("designMessage").innerText =
        title + ": " + description;
}


/* WALL PAINT COLOUR FUNCTION */

function choosePaint(colourName, colourCode) {

    document.getElementById("paintMessage").innerText =
        "You selected " + colourName +
        " (" + colourCode + ") for your walls.";
}


/* BUDGET FUNCTION */

function checkBudget() {

    let budget = document.getElementById("budgetChoice").value;

    if (budget === "") {

        document.getElementById("budgetMessage").innerText =
            "Please select your budget first.";

    }

    else {

        document.getElementById("budgetMessage").innerText =
            "Your selected budget is: " + budget;

    }
}


/* BOOKING FUNCTION */

function bookService(event) {

    event.preventDefault();

    let name = document.getElementById("customerName").value;
    let room = document.getElementById("roomType").value;

    document.getElementById("bookingMessage").innerText =
        "Thank you " + name +
        "! Your " + room +
        " consultation request has been submitted.";

    document.querySelector(".booking form").reset();
}
