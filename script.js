const form = document.getElementById("scholarshipForm");

const resultMessage = document.getElementById("resultMessage");

const scholarshipList = document.getElementById("scholarshipList");

// Sample scholarship data for demonstration
const scholarships = [
    {
        name: "Merit Scholarship",
        incomeLimit: 500000,
        minimumPercentage: 80,
        education: ["UG", "PG"],
        states: ["All"],
        description: "For students with strong academic performance."
    },
    {
        name: "Need-Based Scholarship",
        incomeLimit: 250000,
        minimumPercentage: 60,
        education: ["UG", "PG", "Diploma"],
        states: ["All"],
        description: "For students from lower-income families."
    },
    {
        name: "Karnataka Student Scholarship",
        incomeLimit: 300000,
        minimumPercentage: 65,
        education: ["UG", "PG"],
        states: ["Karnataka"],
        description: "Sample scheme for eligible Karnataka students."
    },
    {
        name: "Engineering Excellence Scholarship",
        incomeLimit: 600000,
        minimumPercentage: 75,
        education: ["UG", "PG"],
        states: ["All"],
        courses: ["Engineering"],
        description: "For engineering students with good academic records."
    }
];

// Check scholarship eligibility
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("studentName").value.trim();

    const state =
        document.getElementById("state").value;

    const education =
        document.getElementById("education").value;

    const course =
        document.getElementById("course").value;

    const income =
        Number(document.getElementById("income").value);

    const percentage =
        Number(document.getElementById("percentage").value);

    // Validate input
    if (
        name === "" ||
        state === "" ||
        education === "" ||
        course === "" ||
        !Number.isFinite(income) ||
        !Number.isFinite(percentage) ||
        income < 0 ||
        percentage < 0 ||
        percentage > 100
    ) {
        resultMessage.innerHTML =
            '<p class="ineligible">Please enter valid details.</p>';

        scholarshipList.innerHTML = "";
        return;
    }

    // Find matching scholarships
    const eligibleScholarships = scholarships.filter(function(s) {

        const incomeEligible = income <= s.incomeLimit;

        const marksEligible =
            percentage >= s.minimumPercentage;

        const educationEligible =
            s.education.includes(education);

        const stateEligible =
            s.states.includes("All") ||
            s.states.includes(state);

        const courseEligible =
            !s.courses || s.courses.includes(course);

        return (
            incomeEligible &&
            marksEligible &&
            educationEligible &&
            stateEligible &&
            courseEligible
        );

    });

    // Clear previous results
    scholarshipList.innerHTML = "";

    // Display result
    if (eligibleScholarships.length > 0) {

        resultMessage.innerHTML =
            `<p class="eligible">
            Congratulations ${escapeHTML(name)}!
            You match ${eligibleScholarships.length}
            sample scholarship scheme(s).
            </p>`;

        eligibleScholarships.forEach(function(s) {

            const card = document.createElement("div");

            card.className = "scholarship-card";

            const heading = document.createElement("h3");
            heading.textContent = s.name;

            const description = document.createElement("p");
            description.textContent = s.description;

            const incomeInfo = document.createElement("p");
            incomeInfo.textContent =
                "Income limit: ₹" + s.incomeLimit.toLocaleString("en-IN");

            const marksInfo = document.createElement("p");
            marksInfo.textContent =
                "Minimum percentage: " + s.minimumPercentage + "%";

            const status = document.createElement("p");
            status.className = "eligible";
            status.textContent = "Status: Matches sample criteria";

            card.append(
                heading,
                description,
                incomeInfo,
                marksInfo,
                status
            );

            scholarshipList.appendChild(card);

        });

    } else {

        resultMessage.innerHTML =
            `<p class="ineligible">
            Sorry ${escapeHTML(name)}, no matching
            sample scholarships were found.
            </p>`;

    }

    // Show results section
    document.getElementById("results").scrollIntoView({
        behavior: "smooth"
    });

});

// Safely display user-entered text
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// Clear old results when resetting the form
form.addEventListener("reset", function() {

    resultMessage.textContent =
        "Your scholarship results will appear here.";

    scholarshipList.innerHTML = "";

});