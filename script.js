// Smooth scrolling for navbar links

const links = document.querySelectorAll('nav a');

links.forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior: 'smooth'
        });

    });

});


// Navbar shadow on scroll

window.addEventListener("scroll", function(){

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.4)";

    }else{

        header.style.boxShadow = "none";

    }

});