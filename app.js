// ========================================
// ACPI MARKETING COLLATERAL
// HOMEPAGE CATEGORY CARDS
// ========================================

// Put category thumbnail images inside:
// image/categories/
// Keep these filenames consistent with the categoryImages object below.

const categoryImages = {
    "COLOR CHART": "image/color-chart.jpg",
    "FLYER/BROCHURE": "image/flyer-brochure.jpg",
    "COLOR GALLERY": "image/color-gallery.jpg",
    "ROTATING STAND": "image/rotating-stand.jpg",
    "UMBRELLA": "image/umbrella.jpg",
    "TUMBLER": "image/tumbler.jpg",
    "BAG": "image/bag.jpg",
    "CAP": "image/cap.jpg",
    "DEVICES & APPLIANCES": "image/D&A.jpg",
    "POLO SHIRT": "image/polo-shirt.jpg",
    "T - SHIRT & LONG SLEEVE": "image/t-shirt-long-sleeve.jpg",
    "TARPAULIN": "image/tarpaulin.jpg"
};

// Short category descriptions for the homepage.

const categoryDescriptions = {
    "COLOR CHART":
        "A collection of color references for easy product selection.",

    "FLYER/BROCHURE":
        "Promotional materials that present products and brand information.",

    "COLOR GALLERY":
        "Explore color collections and fan decks for inspiration.",

    "ROTATING STAND":
        "Display stands designed to showcase color charts and materials.",

    "UMBRELLA":
        "Branded umbrellas for promotions, events, and everyday use.",

    "TUMBLER":
        "Customized drinkware for corporate gifts and brand visibility.",

    "BAG":
        "Practical branded bags for campaigns and promotional activities.",

    "CAP":
        "Promotional caps that bring your brand into everyday use.",

    "DEVICES & APPLIANCES":
        "Blenders featured in our promotional appliance collection.",

    "POLO SHIRT":
        "Branded polo shirts for uniforms, events, and campaigns.",

    "T - SHIRT & LONG SLEEVE":
        "Customized apparel for promotional and marketing activities.",

    "TARPAULIN":
        "Printed tarpaulins and signage for promotional communication."
};

// Homepage order: exactly the 18 types from your list.

const categoryTypes = [
    "COLOR CHART",
    "FLYER/BROCHURE",
    "COLOR GALLERY",
    "ROTATING STAND",
    "UMBRELLA",
    "TUMBLER",
    "BAG",
    "CAP",
    "DEVICES & APPLIANCES",
    "POLO SHIRT",
    "T - SHIRT & LONG SLEEVE",
    "TARPAULIN"
];

// Map each category to its future standalone page.
// Create these pages when you are ready to add the category contents.

const categoryPages = {
    "COLOR CHART": "contents/1_Color_Charts.html",
    "FLYER/BROCHURE": "contents/2_Flyer_Brochures.html",
    "COLOR GALLERY": "contents/3_Color_Gallery.html",
    "ROTATING STAND": "contents/4_Rotating_Stand.html",
    "UMBRELLA": "contents/5_Umbrella.html",
    "TUMBLER": "contents/6_Tumbler.html",
    "BAG": "contents/7_Bags.html",
    "CAP": "contents/8_Caps.html",
    "DEVICES & APPLIANCES": "contents/9_Devices_Appliances.html",
    "POLO SHIRT": "contents/10_Polo_Shirts.html",
    "T - SHIRT & LONG SLEEVE": "contents/11_T-shirts_Longsleeves.html",
    "TARPAULIN": "contents/12_Tarpaulin.html"
};

// Elements

const categoryGrid = document.getElementById("categoryGrid");
const totalCount = document.getElementById("totalCount");
const currentYear = document.getElementById("currentYear");

// Render the category cards.

function renderCategories() {
    if (!categoryGrid) return;

    categoryGrid.innerHTML = "";

    if (totalCount) {
        totalCount.textContent = `${categoryTypes.length} Categories`;
    }

    categoryTypes.forEach(category => {
        const imagePath = categoryImages[category];
        const description = categoryDescriptions[category] || "";
        const pagePath = categoryPages[category] || "#";

        const card = document.createElement("a");
        card.className = "category-card";
        card.href = pagePath;
        card.setAttribute("aria-label", `Explore ${category}`);

        card.innerHTML = `
            <div class="category-image">
                <img
                    src="${imagePath}"
                    alt="${category}"
                    loading="lazy"
                >
            </div>

            <div class="category-info">
                <h3>${category}</h3>
                <p>${description}</p>
                <span>Explore Category <span aria-hidden="true">→</span></span>
            </div>
        `;

        // If the thumbnail file is missing, show a neutral placeholder.
        const thumbnail = card.querySelector("img");
        thumbnail.addEventListener("error", () => {
            thumbnail.style.display = "none";
            card.querySelector(".category-image").classList.add("image-missing");
        }, { once: true });

        categoryGrid.appendChild(card);
    });
}

// Footer year

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Initialize

renderCategories();
