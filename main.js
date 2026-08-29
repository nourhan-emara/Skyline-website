// Initialize AOS Library
AOS.init({
    duration: 1000,
    offset: 120,
    easing: 'ease-in-out',
});


// Checking if the user has previously selected a color

let mainColor = localStorage.getItem("color_option");

if (mainColor !== null) {
    document.documentElement.style.setProperty('--main--color', mainColor);

    // Remove Active Class From All Children
    document.querySelectorAll(".colors-list li").forEach(element => {
        element.classList.remove("active");
    });

    // Add Active Class On Element With Data-Color === Local Storage Item
    document.querySelectorAll(".colors-list li").forEach(element => {
        if (element.dataset.color === mainColor) {
            // Add Active Class
            element.classList.add("active");
        }
    });
};


// Random Background Option
let backgroundOption = true;

// Variable to control the background interval
let backgroundInterval;

// Checking if the user has previously selected background option
let backgroundLocalItem = localStorage.getItem("background_option");

if (backgroundLocalItem !== null) {
    if (backgroundLocalItem === 'true') {

        backgroundOption = true;

    } else {

        backgroundOption = false;

    }


    // Remove Active Class From All Children
    document.querySelectorAll(".random-background button").forEach(element => {
        element.classList.remove("active");
    });

    // Add Active Class On Element With Data-Background === Local Storage Item
    if (backgroundLocalItem === 'true') {
        document.querySelector(".random-background .yes").classList.add("active");
    } else {
        document.querySelector(".random-background .no").classList.add("active");
    }   
};



// Setting Box Toggle

let gearBtn = document.querySelector(".toggle-setting .fa-gear");
let settingBox = document.querySelector(".settings-box");

gearBtn.onclick = function (e) {
    e.stopPropagation(); 
    this.classList.toggle("fa-spin");
    settingBox.classList.toggle("open");
};

document.addEventListener("click", (e) => {
    if (
        !settingBox.contains(e.target) &&
        !gearBtn.contains(e.target)
    ) {
        settingBox.classList.remove("open");
        gearBtn.classList.remove("fa-spin");
    }
});





// Switch Colors

let colorsLi = document.querySelectorAll(".colors-list li");

colorsLi.forEach(li => {
    li.addEventListener("click", (e) => {
        document.documentElement.style.setProperty('--main--color', e.target.dataset.color);

        // Set color to local storage
        localStorage.setItem("color_option", e.target.dataset.color);


        handleActive(e);


    });
});


// Random Background Option

const randomBackEl = document.querySelectorAll(".random-background button");

randomBackEl.forEach(button => {
    button.addEventListener("click", (element) => {
        handleActive(element);

        if (element.target.dataset.background === 'yes') {

            backgroundOption = true;

            randomizeImgs();

            localStorage.setItem("background_option", true);

        } else {

            backgroundOption = false;

            clearInterval(backgroundInterval);

            localStorage.setItem("background_option", false);


        }
    });
});



// function to randomize imgs

function randomizeImgs() {
    if (backgroundOption === true) {
        // Landing Page Slideshow
        let landingPage = document.querySelector(".landing-page");
        
        let imgsArray = ["bg1.jpg", "bg2.jpg", "bg3.jpg", "bg4.jpg"];
        
        backgroundInterval = setInterval(() => {
        
            let randomeNumber = Math.floor(Math.random() * imgsArray.length);
        
            landingPage.style.backgroundImage = 'url("imges/' +  imgsArray[randomeNumber]  +'")';
        
        
        }, 5000);
    };
};

randomizeImgs();


// Skills Section Animation

let ourSkills = document.querySelector(".skills");

window.onscroll = function() {

    // Skills Offset Top
    let skillsOffsetTop = ourSkills.offsetTop;
    

    //skills Outer Height
    let skillsOuterHeight = ourSkills.offsetHeight;

    // Window Height
    let windowHeight = this.innerHeight;

    // Window ScrollTop
    let windowScrollTop = this.pageYOffset;
    
    if (windowScrollTop > skillsOffsetTop + skillsOuterHeight - windowHeight) {

        let allSkills = document.querySelectorAll(".skill-box .skill-progress span");

        allSkills.forEach(skill => {
            skill.style.width = skill.dataset.progress;
        });

    };

};



// Create Popup With The Image 

let ourGallery = document.querySelectorAll(".gallery img");

ourGallery.forEach(img => {

    img.addEventListener('click', (e) => {

        // Create Overlay Element
        let overLay = document.createElement("div"); 

        // Add Classe To Overlay
        overLay.className = 'popup-overlay';

        // Append Overlay To The Body
        document.body.appendChild(overLay);

        // Create The Popup Box
        let popupBox = document.createElement("div");

        // Add Class To The Popup Box
        popupBox.className = 'popup-box';

        if (img.alt !== null) {

            // Create The Heading
            let imgHeading = document.createElement("h3");

            // Create Text For Heading
            let imgText = document.createTextNode(img.alt);

            // Append The Text To The Heading
            imgHeading.appendChild(imgText);

            // Append The Heading To The Popup Box
            popupBox.prepend(imgHeading);
        };

        // cCreate The Image 
        let popupImage = document.createElement("img");

        // Set Image Source
        popupImage.src = img.src;

        // Append The Image To The Popup Box
        popupBox.appendChild(popupImage);

        // Append The Popup Box To Body
        document.body.appendChild(popupBox);

        // Create The Close Span
        let closeSpan = document.createElement("span");

        // Add Class To Close Span
        closeSpan.className = 'close-button';

        // Create The Close Text
        let closeText = document.createTextNode("X");

        // Append Text To Close Span
        closeSpan.appendChild(closeText);

        // Append Close Span To The Popup Box
        popupBox.appendChild(closeSpan);
    });
});


// Close Popup

document.addEventListener('click', (e) => {
    
    if(e.target.className == 'close-button') {
        // Remove The Popup Box
        e.target.parentNode.remove();

        // Remove The Overlay
        document.querySelector(".popup-overlay").remove();
    };

});


// Nav Bullets 

const allBullets = document.querySelectorAll(".nav-bullets .bullet");


// Nav Links

const allLinks = document.querySelectorAll(".links a");


function scrollToSections (elements) {

    elements.forEach(ele => {
        ele.addEventListener("click", (e) => {
            e.preventDefault();

            document.querySelector(e.target.dataset.section).scrollIntoView({
                behavior: 'smooth'
            });
        })
    });

};

scrollToSections(allBullets);
scrollToSections(allLinks);


// Handle Active State

function handleActive (ev) {
        // Remove Active Class From All Children
        ev.target.parentElement.querySelectorAll(".active").forEach(element => {

            element.classList.remove("active");
        
        });

        // Add Active Class On Self
        ev.target.classList.add("active");
};


// Bullets Option

let bulletsButton = document.querySelectorAll(".bullets-option button");

let bulletsContainer = document.querySelector(".nav-bullets");

let bulletsLocalItem = localStorage.getItem("bullets_option");


if (bulletsLocalItem !== null) {

    bulletsButton.forEach(button => {

        button.classList.remove("active");

    });

    if (bulletsLocalItem === "show") {

        bulletsContainer.style.display = "block"; 

        document.querySelector(".bullets-option .yes").classList.add("active");

    } else {

        bulletsContainer.style.display = "none";    

        document.querySelector(".bullets-option .no").classList.add("active");
    }

};


bulletsButton.forEach(button => {

    button.addEventListener("click", (e) => {
        
        if (button.dataset.display === "show") {

            bulletsContainer.style.display = "block";

            localStorage.setItem("bullets_option", "show");

        } else {

            bulletsContainer.style.display = "none";

            localStorage.setItem("bullets_option", "hide");

        }

        handleActive(e);

    });
});


// Reset Button

document.querySelector(".reset-options").onclick = function() {

    // localStorage.clear();
    localStorage.removeItem("color_option");
    localStorage.removeItem("background_option");
    localStorage.removeItem("bullets_option");

    // Reload Window
    window.location.reload();
};


// Toggle Menu

let toggleBtn = document.querySelector('.toggle-menu');
let tLinks = document.querySelector('.links');

toggleBtn.onclick = function (e) {

    e.stopPropagation();
    
    toggleBtn.classList.toggle("menu-active");

    tLinks.classList.toggle("open");

};


// Close Toggle Menu when click anywhere

document.addEventListener("click", (e) => {
    

    if (e.target !== toggleBtn && e.target !== tLinks) {

        if(tLinks.classList.contains("open")) {

            toggleBtn.classList.toggle("menu-active");

            tLinks.classList.toggle("open");
        };
    };


});

// Stop Propagation in menu 

tLinks.onclick = function (e) {
    e.stopPropagation();
};