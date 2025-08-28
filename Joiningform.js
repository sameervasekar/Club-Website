document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (event) {
        let isValid = true;
        let errorMessages = [];

        
        const name = document.getElementById("name");
        if (!/^[A-Za-z\s]+$/.test(name.value.trim())) {
            isValid = false;
            errorMessages.push("Full Name should contain only letters and spaces.");
        }

        
        const email = document.getElementById("email");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            isValid = false;
            errorMessages.push("Please enter a valid email address.");
        }

        
        const phone = document.getElementById("phone");
        if (!/^\d{10}$/.test(phone.value.trim())) {
            isValid = false;
            errorMessages.push("Phone number must be exactly 10 digits.");
        }


        const studentId = document.getElementById("student_id");
        if (studentId.value.trim() === "") {
            isValid = false;
            errorMessages.push("Student ID cannot be empty.");
        }

        
        const domain = document.getElementById("domain");
        const techSubDomain = document.getElementById("tech_subdomain");
        const adminSubDomain = document.getElementById("admin_subdomain");
        if (domain.value === "technical" && techSubDomain.value === "") {
            isValid = false;
            errorMessages.push("Please select a Technical sub-domain.");
        } else if (domain.value === "administrative" && adminSubDomain.value === "") {
            isValid = false;
            errorMessages.push("Please select an Administrative sub-domain.");
        }

        
        const motivation = document.getElementById("motivation");
        if (motivation.value.trim().length < 50) {
            isValid = false;
            errorMessages.push("Motivation must be at least 50 characters long.");
        }

        
        if (!isValid) {
            event.preventDefault(); 
            alert("Please fix the following errors before submitting:\n" + errorMessages.join("\n"));
        }
    });
});
