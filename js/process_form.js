// Amy Nguyen, November 13 2024

// ensure DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
    // validation
    function validateData() {
        let firstName = document.getElementById("firstName");
        let lastName = document.getElementById("lastName");
        let phoneNum = document.getElementById("phoneNum");
        let emailAddress = document.getElementById("emailAddress");
        let webSite = document.getElementById("webSite");
        let isValid = true;

        // validate first name
        let firstNameHint = document.getElementById("firstNameHint");
        if (/^[A-Z][a-z]*$/.test(firstName.value)) {
            firstNameHint.textContent = "✔";
        } else {
            firstNameHint.textContent = "Please start with a capital letter or have letters only.";
            isValid = false;
        }

        // validate last name
        let lastNameHint = document.getElementById("lastNameHint");
        if (/^[A-Z][a-zA-Z' ]*$/.test(lastName.value)) {
            lastNameHint.textContent = "✔";
        } else {
            lastNameHint.textContent = "Please start with a capital letter or have letters only. Spaces and apostrophes are okay.";
            isValid = false;
        }

        // validate phone number
        let phoneNumHint = document.getElementById("phoneNumHint");
        if (/^\d{3} \d{3}-\d{4}$/.test(phoneNum.value)) {
            phoneNumHint.textContent = "✔";
        } else {
            phoneNumHint.textContent = "Please format it like this: XXX XXX-XXXX.";
            isValid = false;
        }

        // validate email address
        let emailAddressHint = document.getElementById("emailAddressHint");
        if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|edu)$/.test(emailAddress.value)) {
            emailAddressHint.textContent = "✔";
        } else {
            emailAddressHint.textContent = "Please format it like this: blah@blah.com or blah@blah.edu.";
            isValid = false;
        }

        // validate website URL
        let webSiteHint = document.getElementById("webSiteHint");
        if (/^https:\/\/.*~.*\/$/.test(webSite.value)) {
            webSiteHint.textContent = "✔";
        } else {
            webSiteHint.textContent = "Please start with https:// and include ~ and /.";
            isValid = false;
        }
        // stores data
        return isValid;
    }

    // displays user info and badge in the div
    function handleFormSubmit(event) {
        event.preventDefault();
        console.log('Form submitted'); // Debugging line
        if (!validateData()) {
            return;
        }

        let firstName = document.getElementById("firstName").value;
        let lastName = document.getElementById("lastName").value;
        let phoneNum = document.getElementById("phoneNum").value;
        let emailAddress = document.getElementById("emailAddress").value;
        let webSite = document.getElementById("webSite").value;
        console.log('Form values:', firstName, lastName, phoneNum, emailAddress, webSite); // Debugging line

        // user info display
        let infoDisplay = document.getElementById("infoDisplay");
        // clears previous info
        while (infoDisplay.firstChild) {
            infoDisplay.removeChild(infoDisplay.firstChild);
        }

        // append name
        let infoName = document.createElement("p");
        infoName.textContent = `Thank you ${firstName} ${lastName}`;
        infoDisplay.appendChild(infoName);

        // append phone number
        let infoPhone = document.createElement("p");
        infoPhone.textContent = `Your phone number is ${phoneNum}`;
        infoDisplay.appendChild(infoPhone);

        // append email
        let infoEmail = document.createElement("p");
        infoEmail.textContent = `Your email is ${emailAddress}`;
        infoDisplay.appendChild(infoEmail);

        // append URL
        let infoURL = document.createElement("p");
        infoURL.textContent = `Your URL is ${webSite}`;
        infoDisplay.appendChild(infoURL);

        // badge display
        let surveyFood = document.querySelector('input[name="food"]:checked');
        let surveyTransport = document.querySelector('input[name="transport"]:checked');
        let badgeDisplay = document.getElementById("badgeDisplay");
        // clear previous badges
        while (badgeDisplay.firstChild) {
            badgeDisplay.removeChild(badgeDisplay.firstChild);
        }

        // determines different badges based on answers
        if (surveyFood && surveyTransport) {
            let imageResult = "";
            let imageUrl = "";
            if (surveyFood.value === "plankton" && surveyTransport.id === "transport1") {
                imageResult = "img/jellyfish.jpg";
                imageUrl = "https://students.gaim.ucf.edu/~am170333/dig3716c/assignment2/img/jellyfish.jpg"
            } else if (surveyFood.value === "plankton" && surveyTransport.id === "transport2") {
                imageResult = "img/crab.jpg";
                imageUrl = "https://students.gaim.ucf.edu/~am170333/dig3716c/assignment2/img/crab.jpg"
            } else if (surveyFood.value === "algae" && surveyTransport.id === "transport1") {
                imageResult = "img/zooplankton.jpg";
                imageUrl = "https://students.gaim.ucf.edu/~am170333/dig3716c/assignment2/img/zooplankton.jpg"
            } else if (surveyFood.value === "algae" && surveyTransport.id === "transport2") {
                imageResult = "img/urchin.jpg";
                imageUrl = "https://students.gaim.ucf.edu/~am170333/dig3716c/assignment2/img/urchin.jpg"
            }

            // attach badge to div
            if (imageResult) {
                var badgeDisplayDiv = document.getElementById("badgeDisplay");
                var imageBadge = document.createElement("img");
                imageBadge.src = imageResult;
                imageBadge.alt = "badge";
                imageBadge.style.width = "auto";
                badgeDisplayDiv.appendChild(imageBadge);
                // attach url to badge
                var imageLink = document.createElement("p");
                imageLink.textContent = "Image URL: " + imageUrl;
                badgeDisplayDiv.appendChild(imageLink);
            }
        }
    }

    // event listeners for focus and blur
    window.onload = function () {
        document.getElementById("firstName").addEventListener("focus", function () {
            document.getElementById("firstNameHint").textContent = "Enter your first name, starting with a capital letter.";
        });
        document.getElementById("lastName").addEventListener("focus", function () {
            document.getElementById("lastNameHint").textContent = "Enter your last name, starting with a capital letter. Spaces and apostrophes are okay.";
        });
        document.getElementById("phoneNum").addEventListener("focus", function () {
            document.getElementById("phoneNumHint").textContent = "Format: XXX XXX-XXXX.";
        });
        document.getElementById("emailAddress").addEventListener("focus", function () {
            document.getElementById("emailAddressHint").textContent = "Format: blah@blah.com or blah@blah.edu.";
        });
        document.getElementById("webSite").addEventListener("focus", function () {
            document.getElementById("webSiteHint").textContent = "Enter your website URL starting with https://, containing a ~, and ending with a / (your student server URL).";
        });
        // validates when the user clicks off the fields
        document.getElementById("firstName").addEventListener("blur", validateData);
        document.getElementById("lastName").addEventListener("blur", validateData);
        document.getElementById("phoneNum").addEventListener("blur", validateData);
        document.getElementById("emailAddress").addEventListener("blur", validateData);
        document.getElementById("webSite").addEventListener("blur", validateData);
        document.getElementById("bothForms").addEventListener("submit", handleFormSubmit);
    }
});