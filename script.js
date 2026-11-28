
function upDate(previewPic) {

    console.log("upDate event triggered");

    // Get the image inside the selected figure
    let image = previewPic.querySelector("img");

    console.log("Alt:", image.alt);
    console.log("Source:", image.src);

    // Update the preview text
    document.getElementById("image").innerHTML = image.alt;

    // Update the preview background
    document.getElementById("image").style.backgroundImage =
        "url('" + image.src + "')";
}


function undo() {

    console.log("undo event triggered");

    // Restore the original background
    document.getElementById("image").style.backgroundImage = "url('')";

    // Restore the original text
    document.getElementById("image").innerHTML =
        "Hover over or focus on an image below to display here";
}


function addTabFocus() {

    console.log("Page loaded - adding tabindex");

    // Get all figures
    let figures = document.querySelectorAll(".gallery figure");

    // Loop through every figure
    for (let i = 0; i < figures.length; i++) {

        // Add tabindex to make each figure keyboard accessible
        figures[i].setAttribute("tabindex", "0");

        console.log("Tabindex added to figure:", i);
    }
}


// Listen for the page load event
window.addEventListener("load", addTabFocus);
