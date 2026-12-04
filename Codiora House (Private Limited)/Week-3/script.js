// PROFILE DATA

let profile = JSON.parse(localStorage.getItem("profile")) || {
    name: "Mehwish Fatima",
    title: "Frontend Web Developer",
    bio: "I create modern and responsive websites.",
    skills: "HTML, CSS, JavaScript",
    experience: "Beginner",
    price: 15,
    image: ""
};

// SERVICES DATA

let services = JSON.parse(localStorage.getItem("services")) || [];

let selectedImage = "";

// PAGE NAVIGATION

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    if (pageId === "profile") {
        displayProfile();
    }

    if (pageId === "services") {
        displayServices();
    }

    if (pageId === "home") {
        updateDashboard();
    }
}

// SAVE PROFILE

function displayProfile() {

    document.getElementById("displayName").innerText = profile.name;
    document.getElementById("displayTitle").innerText = profile.title;
    document.getElementById("displayBio").innerText = profile.bio;
    document.getElementById("displaySkills").innerText = profile.skills;
    document.getElementById("displayExperience").innerText = profile.experience;
    document.getElementById("displayPrice").innerText = profile.price;

    let picture = document.getElementById("profilePicture");

    if (profile.image) {
        picture.style.backgroundImage = `url("${profile.image}")`;
        picture.innerText = "";
    } else {
        picture.style.backgroundImage = "none";
        picture.innerText = profile.name.split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase();
    }
}

// EDIT PROFILE FORM

document.getElementById("profileForm").addEventListener("submit", function(e) {

    e.preventDefault();

    profile.name = document.getElementById("name").value.trim();
    profile.title = document.getElementById("title").value.trim();
    profile.bio = document.getElementById("bio").value.trim();
    profile.skills = document.getElementById("skills").value.trim();
    profile.experience = document.getElementById("experience").value.trim();
    profile.price = Number(document.getElementById("price").value);

    localStorage.setItem("profile", JSON.stringify(profile));

    displayProfile();

    alert("Profile Updated Successfully!");

    showPage("profile");
});

// PROFILE IMAGE

document.getElementById("profileImage").addEventListener("change", function(e) {

    let file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Image size must be less than 2 MB.");
        return;
    }

    let reader = new FileReader();

    reader.onload = function() {

        profile.image = reader.result;

        localStorage.setItem("profile", JSON.stringify(profile));

        displayProfile();
    };

    reader.readAsDataURL(file);
});

// SERVICE IMAGE PREVIEW

document.getElementById("serviceImage").addEventListener("change", function(e) {

    let file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image.");
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Image must be less than 2 MB.");
        e.target.value = "";
        return;
    }

    let reader = new FileReader();

    reader.onload = function() {

        selectedImage = reader.result;

        let preview = document.getElementById("imagePreview");

        preview.src = selectedImage;
        preview.classList.remove("hidden");
    };

    reader.readAsDataURL(file);
});

// CREATE AND EDIT SERVICE

document.getElementById("serviceForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let id = document.getElementById("editId").value;

    let title = document.getElementById("serviceTitle").value.trim();
    let category = document.getElementById("category").value;
    let description = document.getElementById("description").value.trim();
    let price = Number(document.getElementById("servicePrice").value);
    let delivery = document.getElementById("delivery").value;
    let tags = document.getElementById("tags").value.trim();

    if (title.length < 5 || description.length < 20 || price < 1) {
        alert("Please enter valid service information.");
        return;
    }

    let service = {
        id: id ? Number(id) : Date.now(),
        title: title,
        category: category,
        description: description,
        price: price,
        delivery: delivery,
        tags: tags,
        image: selectedImage
    };

    if (id) {

        let index = services.findIndex(s => s.id === Number(id));

        if (index !== -1) {
            services[index] = service;
        }

        alert("Service Updated Successfully!");

    } else {

        services.push(service);

        alert("Service Created Successfully!");
    }

    localStorage.setItem("services", JSON.stringify(services));

    this.reset();

    document.getElementById("editId").value = "";
    document.getElementById("imagePreview").classList.add("hidden");
    document.getElementById("formHeading").innerText = "Create a Service";
    document.getElementById("submitButton").innerText = "Publish Service";

    selectedImage = "";

    updateDashboard();

    showPage("services");
});

// DISPLAY SERVICES

function displayServices() {

    let container = document.getElementById("servicesContainer");

    container.innerHTML = "";

    if (services.length === 0) {

        container.innerHTML = `
            <div class="panel">
                <h2>No Services Available</h2>
                <p>Create your first freelance service!</p>
            </div>
        `;

        return;
    }

    services.forEach(service => {

        let card = document.createElement("div");

        card.className = "service-card";

        card.innerHTML = `

            ${service.image ?
                `<img src="${service.image}" alt="Service image">` : ""}

            <h3>${escapeHTML(service.title)}</h3>

            <p><b>Category:</b> ${escapeHTML(service.category)}</p>

            <p>${escapeHTML(service.description)}</p>

            <p><b>Delivery:</b> ${escapeHTML(service.delivery)}</p>

            <p><b>Skills:</b> ${escapeHTML(service.tags)}</p>

            <div class="price">$${service.price}</div>

            <button class="view">View</button>

            <button class="edit">Edit</button>

            <button class="delete">Delete</button>
        `;

        card.querySelector(".view").addEventListener("click", () => {
            viewService(service.id);
        });

        card.querySelector(".edit").addEventListener("click", () => {
            editService(service.id);
        });

        card.querySelector(".delete").addEventListener("click", () => {
            deleteService(service.id);
        });

        container.appendChild(card);

    });

}

// ESCAPE USER INPUT BEFORE DISPLAYING HTML

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}

// VIEW SERVICE DETAILS

function viewService(id) {

    let service = services.find(s => s.id === id);

    if (!service) return;

    let container = document.getElementById("detailsContainer");

    container.innerHTML = `

        ${service.image ?
            `<img src="${service.image}" style="width:100%;max-height:250px;object-fit:cover;border-radius:10px;">` : ""}

        <h2>${escapeHTML(service.title)}</h2>

        <p><b>Category:</b> ${escapeHTML(service.category)}</p>

        <p><b>Description:</b> ${escapeHTML(service.description)}</p>

        <p><b>Price:</b> $${service.price}</p>

        <p><b>Delivery Time:</b> ${escapeHTML(service.delivery)}</p>

        <p><b>Skills:</b> ${escapeHTML(service.tags)}</p>

    `;

    showPage("details");
}

// EDIT SERVICE

function editService(id) {

    let service = services.find(s => s.id === id);

    if (!service) return;

    document.getElementById("editId").value = service.id;

    document.getElementById("serviceTitle").value = service.title;
    document.getElementById("category").value = service.category;
    document.getElementById("description").value = service.description;
    document.getElementById("servicePrice").value = service.price;
    document.getElementById("delivery").value = service.delivery;
    document.getElementById("tags").value = service.tags;

    selectedImage = service.image || "";

    if (selectedImage) {

        let preview = document.getElementById("imagePreview");

        preview.src = selectedImage;
        preview.classList.remove("hidden");
    }

    document.getElementById("formHeading").innerText = "Edit Service";

    document.getElementById("submitButton").innerText = "Save Changes";

    showPage("create");
}

// DELETE SERVICE

function deleteService(id) {

    let confirmDelete = confirm("Are you sure you want to delete this service?");

    if (confirmDelete) {

        services = services.filter(s => s.id !== id);

        localStorage.setItem("services", JSON.stringify(services));

        displayServices();

        updateDashboard();

        alert("Service Deleted Successfully!");
    }
}

// DASHBOARD UPDATE

function updateDashboard() {

    document.getElementById("totalServices").innerText = services.length;

}

// INITIALIZE WEBSITE

displayProfile();

updateDashboard();

displayServices();