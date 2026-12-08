const colleges = [
    {
        id: "ucsd",
        name: "UC San Diego",
        city: "La Jolla",
        type: "Public University",
        description: "A research university located near the Southern California coast.",
        programs: "Biology, Engineering, Computer Science, Psychology",
        opportunities: "Research, student organizations, athletics and campus activities.",
        website: "https://admissions.ucsd.edu/",
        tuition: "https://students.ucsd.edu/finances/fees/"
    },
    {
        id: "sdsu",
        name: "San Diego State University",
        city: "San Diego",
        type: "Public University",
        description: "A public university offering a variety of academic and professional programs.",
        programs: "Business, Psychology, Engineering, Public Health",
        opportunities: "Student clubs, athletics, internships and career development.",
        website: "https://admissions.sdsu.edu/",
        tuition: "https://sacd.sdsu.edu/financial-aid"
    },
    {
        id: "ucla",
        name: "UCLA",
        city: "Los Angeles",
        type: "Public University",
        description: "A research university offering diverse academic programs and student experiences.",
        programs: "Film, Economics, Biology, Engineering",
        opportunities: "Research, performing arts, sports and student organizations.",
        website: "https://admission.ucla.edu/",
        tuition: "https://admission.ucla.edu/tuition-aid"
    },
    {
        id: "berkeley",
        name: "UC Berkeley",
        city: "Berkeley",
        type: "Public University",
        description: "A public research university located in Northern California.",
        programs: "Engineering, Economics, Computer Science, Political Science",
        opportunities: "Research, entrepreneurship and student organizations.",
        website: "https://admissions.berkeley.edu/",
        tuition: "https://www.registrar.berkeley.edu/tuition-fees/"
    },
    {
        id: "stanford",
        name: "Stanford University",
        city: "Stanford",
        type: "Private University",
        description: "A private research university known for innovation and academic research.",
        programs: "Engineering, Computer Science, Economics, Humanities",
        opportunities: "Research, entrepreneurship, athletics and student clubs.",
        website: "https://admission.stanford.edu/",
        tuition: "https://financialaid.stanford.edu/"
    },
    {
        id: "mesa",
        name: "San Diego Mesa College",
        city: "San Diego",
        type: "Community College",
        description: "A community college offering affordable education and university transfer pathways.",
        programs: "Business, Health Sciences, Arts, Computer Science",
        opportunities: "Transfer support, student clubs and career education.",
        website: "https://www.sdmesa.edu/",
        tuition: "https://www.sdmesa.edu/"
    }
];

const collegeList = document.getElementById("college-list");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

function displayColleges() {
    if (!collegeList) return;

    const searchText = search.value.toLowerCase();
    const selectedType = filter.value;

    const results = colleges.filter(college => {
        const matchesSearch =
            college.name.toLowerCase().includes(searchText) ||
            college.city.toLowerCase().includes(searchText);

        const matchesType =
            selectedType === "all" ||
            college.type === selectedType;

        return matchesSearch && matchesType;
    });

    collegeList.innerHTML = results.map(college => `
        <article class="card">
            <h2>${college.name}</h2>
            <p>${college.city}, California</p>
            <p>${college.type}</p>
            <p>${college.description}</p>
            <a class="button"
               href="college-details.html?id=${college.id}">
               View College
            </a>
        </article>
    `).join("");

    if (results.length === 0) {
        collegeList.innerHTML = "<p>No colleges found.</p>";
    }
}

if (collegeList) {
    search.addEventListener("input", displayColleges);
    filter.addEventListener("change", displayColleges);
    displayColleges();
}

const details = document.getElementById("college-details");

if (details) {
    const id = new URLSearchParams(window.location.search).get("id");
    const college = colleges.find(item => item.id === id);

    if (college) {
        details.innerHTML = `
            <section class="page-heading">
                <h1>${college.name}</h1>
                <p>${college.city}, California</p>
                <p>${college.type}</p>
            </section>

            <section>
                <h2>College Overview</h2>
                <p>${college.description}</p>
            </section>

            <div class="grid">
                <article class="card">
                    <h2>Academic Programs</h2>
                    <p>${college.programs}</p>
                </article>

                <article class="card">
                    <h2>Student Opportunities</h2>
                    <p>${college.opportunities}</p>
                </article>

                <article class="card">
                    <h2>Tuition and Financial Aid</h2>
                    <p>Visit the college website for current tuition and fees.</p>
                    <a href="${college.tuition}" target="_blank" rel="noopener">
                        View Tuition Information
                    </a>
                </article>
            </div>

            <p>
                <a class="button" href="${college.website}" target="_blank" rel="noopener">
                    Visit Official College Website
                </a>
            </p>
        `;
    } else {
        details.innerHTML = "<h2>Please select a college from Find Colleges.</h2>";
    }
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        document.getElementById("form-message").textContent =
            "Thank you! This is a demonstration form. No email was sent.";
        contactForm.reset();
    });
}
