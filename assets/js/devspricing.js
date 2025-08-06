var navAct = document.getElementById("pricing").querySelectorAll(".nav-link");

for (let i = 0; i < navAct.length; i++) {
    navAct[i].addEventListener('click', function() {
        for (let j = 0; j < navAct.length; j++) {
            navAct[j].classList.remove('actived');
        }
        this.classList.add('actived');

    });
}

$('#pricing .nav-link').click(function(e) {
    e.preventDefault();
    var tabLink = $(this).attr('href');
    $('#pricing .tab > div').removeClass('appear');
    $(tabLink).addClass('appear');
})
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