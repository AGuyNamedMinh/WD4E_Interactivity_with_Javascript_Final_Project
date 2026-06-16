function upDate(previewPic) {
    const imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = `url(${previewPic.src})`;
    imageDiv.textContent = previewPic.alt;

    console.log(previewPic.src);
    console.log(previewPic.alt);
}

function unDo() {
    const imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('')";
    imageDiv.textContent = "Hover over an image below to display here.";
}

function addTabFocus() {

    console.log("Page loaded");

    const images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {

        console.log(`Adding tabindex to image ${i}`);

        images[i].setAttribute("tabindex", "0");

        images[i].addEventListener("mouseover", function () {
            upDate(this);
        });

        images[i].addEventListener("mouseout", unDo);

        images[i].addEventListener("focus", function () {
            upDate(this);
        });

        images[i].addEventListener("blur", unDo);
    }
}

window.onload = addTabFocus;