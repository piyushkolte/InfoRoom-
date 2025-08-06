const actualBtn = document.getElementById('actual-btn');

const fileChosen = document.getElementById('file-chosen');

actualBtn.addEventListener('change', function(){
fileChosen.textContent = this.files[0].name
})

document.getElementById("form-button").addEventListener("click", function() {
    var contactform = document.getElementById("contact-form");
    contactform.classList.toggle("active-form");
});

var x = document.getElementsByClassName('mobile-nav-toggle');
for (let i = 0; i < x.length; i++) {
    x[i].addEventListener('click', function() {
        var y = document.getElementById("navbar");
        y.classList.toggle('navbar-mobile');
        this.classList.toggle('bi-list');
        this.classList.toggle('bi-x');
    });
}

var s = document.getElementById("navbar").querySelectorAll(".nav-link");

for (let i = 0; i < s.length; i++) {
    s[i].addEventListener('click', function() {
        var navbar = document.getElementById("navbar");
        if(navbar.classList.contains('navbar-mobile')) {
            navbar.classList.remove('navbar-mobile');
            var navbartoggle = document.getElementById('mobnav');
            navbartoggle.classList.toggle('bi-list');
            navbartoggle.classList.toggle('bi-x');
        }
    });
}