// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    document.querySelector("#displayYear").innerHTML = currentYear;
}

getYear();

function getStoredProfile() {
    var stored = localStorage.getItem("timupsProfile");
    return stored ? JSON.parse(stored) : null;
}

function getRecommendations(profile) {
    var products = [
        {
            name: "Executive Elite",
            price: "320,000 XAF",
            priceValue: 320000,
            tags: ["professional", "premium", "fashion", "urban"]
        },
        {
            name: "Daily Fit",
            price: "145,000 XAF",
            priceValue: 145000,
            tags: ["value", "family", "fitness", "mid"]
        },
        {
            name: "Pulse Sport",
            price: "195,000 XAF",
            priceValue: 195000,
            tags: ["fitness", "mid", "professional"]
        },
        {
            name: "Classic Family",
            price: "170,000 XAF",
            priceValue: 170000,
            tags: ["family", "mid", "fashion"]
        }
    ];

    var budgetKey = profile && profile.budget ? profile.budget : "mid";
    var styleKey = profile && profile.style ? profile.style : "professional";

    return products.filter(function (product) {
        var matchesBudget =
            (budgetKey === "value" && product.priceValue <= 160000) ||
            (budgetKey === "mid" && product.priceValue <= 220000) ||
            (budgetKey === "premium" && product.priceValue >= 250000);

        var matchesStyle = product.tags.indexOf(styleKey) !== -1 || product.tags.indexOf("professional") !== -1 && styleKey === "professional";
        return matchesBudget && matchesStyle;
    }).slice(0, 2);
}

function renderPersonalization(profile) {
    var summary = document.getElementById("personalizedSummary");
    var recommendationBox = document.getElementById("recommendationBox");

    if (!summary || !recommendationBox) {
        return;
    }

    var customerName = profile && profile.name ? profile.name : "friend";
    var city = profile && profile.city ? profile.city : "Cameroon";
    var budget = profile && profile.budget ? profile.budget : "mid";
    var style = profile && profile.style ? profile.style : "professional";
    var recommendations = getRecommendations(profile);

    var budgetLabel = budget === "value" ? "a value-focused" : budget === "premium" ? "a premium" : "a mid-range";
    var styleLabel = style === "fitness" ? "fitness-ready" : style === "family" ? "family-friendly" : style === "fashion" ? "fashion-forward" : "professional";

    summary.innerHTML = "<h3>Welcome back, " + customerName + "</h3><p>We’ve tailored your experience for " + city + " with " + budgetLabel + " selection and " + styleLabel + " watches that fit your routine.</p>";

    if (recommendations.length) {
        recommendationBox.innerHTML = "<h4>Recommended for you</h4>" + recommendations.map(function (item) {
            return "<div class='recommendation_item'><h5>" + item.name + "</h5><p>Perfect for your current preferences and budget.</p><div class='price'>" + item.price + "</div></div>";
        }).join("");
    } else {
        recommendationBox.innerHTML = "<h4>Recommended for you</h4><p>We’ll suggest the best matches as soon as you share your preferences.</p>";
    }
}

function handleProfileSubmit(event) {
    event.preventDefault();

    var profile = {
        name: document.getElementById("customerName").value.trim() || "friend",
        city: document.getElementById("customerCity").value,
        budget: document.getElementById("customerBudget").value,
        style: document.getElementById("customerStyle").value
    };

    localStorage.setItem("timupsProfile", JSON.stringify(profile));
    renderPersonalization(profile);
}

function resetProfile() {
    localStorage.removeItem("timupsProfile");
    var form = document.getElementById("personalizationForm");
    if (form) {
        form.reset();
    }
    var summary = document.getElementById("personalizedSummary");
    var recommendationBox = document.getElementById("recommendationBox");
    if (summary) {
        summary.innerHTML = "<h3>Personalized for you</h3><p>Complete the form to receive a welcome message, tailored recommendations, and a shopping experience that feels made for your routine.</p>";
    }
    if (recommendationBox) {
        recommendationBox.innerHTML = "";
    }
}

var storedProfile = getStoredProfile();
if (storedProfile) {
    document.getElementById("customerName").value = storedProfile.name || "";
    document.getElementById("customerCity").value = storedProfile.city || "Yaoundé";
    document.getElementById("customerBudget").value = storedProfile.budget || "mid";
    document.getElementById("customerStyle").value = storedProfile.style || "professional";
    renderPersonalization(storedProfile);
}

var form = document.getElementById("personalizationForm");
if (form) {
    form.addEventListener("submit", handleProfileSubmit);
}

var resetButton = document.getElementById("resetProfile");
if (resetButton) {
    resetButton.addEventListener("click", resetProfile);
}

// client section owl carousel
$(".client_owl-carousel").owlCarousel({
    loop: true,
    margin: 20,
    dots: false,
    nav: true,
    navText: [],
    autoplay: true,
    autoplayHoverPause: true,
    navText: [
        '<i class="fa fa-angle-left" aria-hidden="true"></i>',
        '<i class="fa fa-angle-right" aria-hidden="true"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        768: {
            items: 2
        }
    }
});

/** google_map js **/

function myMap() {
    var mapProp = {
        center: new google.maps.LatLng(40.712775, -74.005973),
        zoom: 18,
    };
    var map = new google.maps.Map(document.getElementById("googleMap"), mapProp);
}