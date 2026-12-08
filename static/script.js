
const jobList = document.getElementById("jobList");
const searchInput = document.getElementById("searchInput");
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
async function loadJobs() {
    try {
        const response = await fetch("/jobs");

        if (!response.ok) {
            throw new Error("Failed to fetch jobs");
        }

        const jobs = await response.json();

        displayJobs(jobs);

    } catch (error) {
        console.error(error);
        jobList.textContent = "Unable to load jobs. Please try again.";
    }
}

function displayJobs(jobs) {

    jobList.innerHTML = "";

    if (jobs.length === 0) {
        jobList.textContent = "No jobs found.";
        return;
    }

    jobs.forEach(job => {

        const card = document.createElement("div");
        card.className = "job-card";

        const title = document.createElement("h3");
        title.textContent = job.title;

        const company = document.createElement("p");
        company.textContent = "Company: " + job.company;

        const city = document.createElement("p");
        city.textContent = "Location: " + job.city;

        const experience = document.createElement("p");
        experience.textContent = "Experience: " + job.experience;

        const date = document.createElement("p");
        date.textContent = "Posted on: " + job.posted_on;

        const applyLink = document.createElement("a");
        applyLink.textContent = "Apply Now";
        applyLink.href = job.url;
        applyLink.target = "_blank";
        applyLink.rel = "noopener noreferrer";

        card.append(
            title,
            company,
            city,
            experience,
            date,
            applyLink
        );

        jobList.appendChild(card);
    });
}

// Call the function only once when the script loads


async function searchJobs() {

    const role = searchInput.value.trim();
    const city = cityInput.value.trim();

    const params = new URLSearchParams();

    if (role) {
        params.append("q", role);
    }

    if (city) {
        params.append("city", city);
    }

    const url = "/jobs?" + params.toString();

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const jobs = await response.json();

        displayJobs(jobs);

    } catch (error) {
        console.error(error);
        jobList.textContent = "Unable to search jobs.";
    }
}
loadJobs();

searchButton.addEventListener("click", searchJobs);
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchJobs();
    }
});

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchJobs();
    }
});