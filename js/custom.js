// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    document.querySelector("#displayYear").innerHTML = currentYear;
}

getYear();

// Data-driven buyer profiling and behavioral targeting
function loadUserProfile() {
    var stored = localStorage.getItem("timupsUserProfile");
    return stored ? JSON.parse(stored) : null;
}

function generateIntelligentRecommendations(profile) {
    var productCatalog = [
        {
            name: "Executive Elite Watch",
            price: "320,000 XAF",
            priceValue: 320000,
            buyerSegments: ["collector", "practical"],
            intents: ["specific", "upgrade"]
        },
        {
            name: "Daily Essential",
            price: "145,000 XAF",
            priceValue: 145000,
            buyerSegments: ["bargain", "family"],
            intents: ["exploring", "gift"]
        },
        {
            name: "Fitness Champion",
            price: "195,000 XAF",
            priceValue: 195000,
            buyerSegments: ["practical", "bargain"],
            intents: ["specific", "upgrade"]
        },
        {
            name: "Classic Family Watch",
            price: "170,000 XAF",
            priceValue: 170000,
            buyerSegments: ["family", "collector"],
            intents: ["gift", "exploring"]
        }
    ];

    if (!profile) {
        return productCatalog.slice(0, 2);
    }

    var intent = profile.intent || "exploring";
    var buyerType = profile.buyerType || "bargain";
    var minPrice = 100000;
    var maxPrice = 350000;

    // Parse price range
    if (profile.priceRange === "100-150k") {
        maxPrice = 150000;
    } else if (profile.priceRange === "150-200k") {
        minPrice = 150000;
        maxPrice = 200000;
    } else if (profile.priceRange === "200-300k") {
        minPrice = 200000;
        maxPrice = 300000;
    } else if (profile.priceRange === "300k+") {
        minPrice = 300000;
    }

    return productCatalog.filter(function (product) {
        var withinBudget = product.priceValue >= minPrice && product.priceValue <= maxPrice;
        var matchesIntent = product.intents.indexOf(intent) !== -1;
        var matchesBuyer = product.buyerSegments.indexOf(buyerType) !== -1;
        return withinBudget && (matchesIntent || matchesBuyer);
    }).slice(0, 3);
}

function renderDynamicContent(profile) {
    var contentBox = document.getElementById("dynamicContent");
    var insightsBox = document.getElementById("behaviorInsights");

    if (!contentBox || !insightsBox) {
        return;
    }

    if (!profile) {
        contentBox.innerHTML = "<h3>Your Tailored Experience</h3><p>As you browse and interact with Timups, we'll adapt what we show you based on your browsing behavior, interests, and purchase patterns. Your recommendations will evolve in real-time.</p>";
        insightsBox.innerHTML = "";
        return;
    }

    var location = profile.location || "Cameroon";
    var intent = profile.intent || "exploring";
    var buyerType = profile.buyerType || "value-focused";
    var recommendations = generateIntelligentRecommendations(profile);

    var intentLabel = intent === "specific" ? "searching for something specific" :
        intent === "gift" ? "looking for a gift" :
        intent === "upgrade" ? "upgrading to something better" : "exploring options";

    contentBox.innerHTML = "<h3>Your Shopping Context</h3><p>We see you're " + intentLabel + " and browsing from " + location + ". Based on your behavior and preferences, we're showing you watches that match your goals and budget.</p>";

    var recommendationsHTML = "<h4>Recommended Based on Your Browsing</h4>" +
        recommendations.map(function (item) {
            return "<div class='insight_item'><h5>" + item.name + "</h5><p>Matches your interests and search behavior.</p><div class='price'>" + item.price + "</div></div>";
        }).join("");

    insightsBox.innerHTML = recommendationsHTML;
}

function handleProfileSubmit(event) {
    event.preventDefault();

    var profile = {
        intent: document.getElementById("userIntent").value,
        location: document.getElementById("userLocation").value,
        priceRange: document.getElementById("priceRange").value,
        buyerType: document.getElementById("buyerType").value,
        timestamp: new Date().getTime()
    };

    localStorage.setItem("timupsUserProfile", JSON.stringify(profile));
    renderDynamicContent(profile);
}

function clearUserPreferences() {
    localStorage.removeItem("timupsUserProfile");
    var form = document.getElementById("userProfileForm");
    if (form) {
        form.reset();
    }
    renderDynamicContent(null);
}

// Initialize on page load
var userProfile = loadUserProfile();
if (userProfile) {
    var intentElement = document.getElementById("userIntent");
    var locationElement = document.getElementById("userLocation");
    var rangeElement = document.getElementById("priceRange");
    var buyerElement = document.getElementById("buyerType");
    
    if (intentElement) intentElement.value = userProfile.intent || "exploring";
    if (locationElement) locationElement.value = userProfile.location || "Yaoundé";
    if (rangeElement) rangeElement.value = userProfile.priceRange || "100-150k";
    if (buyerElement) buyerElement.value = userProfile.buyerType || "bargain";
    
    renderDynamicContent(userProfile);
}

var profileForm = document.getElementById("userProfileForm");
if (profileForm) {
    profileForm.addEventListener("submit", handleProfileSubmit);
}

var clearButton = document.getElementById("clearPrefs");
if (clearButton) {
    clearButton.addEventListener("click", clearUserPreferences);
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
