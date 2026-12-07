
// Vehicle Modification Data

const data = {

    car: [
        ["Vinyl Graphics", 4500],
        ["Ceramic Coating", 12000],
        ["Alloy Wheel Upgrade", 25000],
        ["Interior Detailing", 3500]
    ],

    bike: [
        ["Tank Graphics", 1500],
        ["Ceramic Coating", 3500],
        ["Custom Seat Cover", 2500],
        ["Compatible Accessories", 3000]
    ]

};


// Get HTML Element by ID

const $ = id => document.getElementById(id);


// Format Price in Indian Rupees

const money = n => "₹" + n.toLocaleString("en-IN");


// Store Selected Modifications

let selected = [];


// Display Available Modifications

function render() {

    const vehicleType = $("vehicle").value;

    $("options").innerHTML = data[vehicleType]
        .map(([name, price], index) => `

            <label class="option">

                <input
                    type="checkbox"
                    value="${index}"
                >

                ${name}

                <span>${money(price)}</span>

            </label>

        `).join("");

    update();

}


// Update Selected Modifications and Total Price

function update() {

    const vehicleType = $("vehicle").value;

    const checkedOptions =
        $("options").querySelectorAll("input:checked");

    selected = [...checkedOptions].map(
        option => data[vehicleType][Number(option.value)]
    );


    // Update Vehicle Name

    $("buildname").textContent =

        $("model").value ||

        (vehicleType === "car"
            ? "Your Car"
            : "Your Motorcycle");


    // Display Selected Modifications

    $("summary").textContent = selected.length

        ? selected.map(item => item[0]).join(" • ")

        : "Select upgrades to begin.";


    // Calculate Total Price

    const totalPrice = selected.reduce(

        (total, item) => total + item[1],

        0

    );

    $("total").textContent = money(totalPrice);

}


// Vehicle Builder Event Listeners

$("vehicle").onchange = render;

$("options").onchange = update;

$("model").oninput = update;


// Display Initial Vehicle Options

render();


// Request Custom Build

$("usebuild").onclick = () => {

    $("details").value =

        $("buildname").textContent +

        " | " +

        $("summary").textContent +

        " | Estimate " +

        $("total").textContent;

    location.hash = "booking";

};


// Gallery Filter Buttons

const filterButtons =
    document.querySelectorAll("[data-filter]");

const galleryItems =
    document.querySelectorAll(".gallery");


filterButtons.forEach(button => {

    button.onclick = () => {

        // Update Active Button

        filterButtons.forEach(item => {

            item.classList.toggle(
                "active",
                item === button
            );

        });


        // Filter Gallery Items

        galleryItems.forEach(item => {

            const hideItem =

                button.dataset.filter !== "all" &&

                item.dataset.kind !== button.dataset.filter;

            item.classList.toggle("hidden", hideItem);

        });

    };

});


// Package Selection

const packageButtons =
    document.querySelectorAll("[data-package]");


packageButtons.forEach(button => {

    button.onclick = () => {

        $("details").value =
            button.dataset.package + " Package";

        location.hash = "booking";

    };

});


// Set Minimum Booking Date

const today = new Date();

const localDate = new Date(

    today.getTime() -

    today.getTimezoneOffset() * 60000

);

$("date").min = localDate
    .toISOString()
    .slice(0, 10);


// Booking Form Submission

$("form").onsubmit = event => {

    event.preventDefault();

    const customerName = $("name").value;

    const bookingDate = $("date").value;

    $("status").textContent =

        "Booking preview ready for " +

        customerName +

        ". Preferred date: " +

        bookingDate +

        ". This is a demo; no request has been sent.";

};
