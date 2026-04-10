$(document).ready(function() {

    //responsive menu
    $(".menu-bottom").on("click", function() {
        $("html").toggleClass("menu-open")
    });
    $(".menu-bottom").click(function() {
        $(this).toggleClass("click")
    });


    AOS.init({
        disable: 'mobile'
    });







    var key = 'LLjAABw4K0gjEPw6';
    var currentIP = $("meta[name=ip2loc]").attr('content');

    $.ajax({
        method: 'get',
        url: 'https://ipwhois.pro/json/?key=LLjAABw4K0gjEPw6',
        success: function(data) {
            if (data) {
                if ($('input[name=ip2loc_ip]').length > 0) {
                    $('input[name=ip2loc_ip]').val(data.ip);
                    $('input[name=ip2loc_isp]').val(data.isp);
                    $('input[name=ip2loc_org]').val(data.org);
                    $('input[name=ip2loc_country]').val(data.country);
                    $('input[name=ip2loc_region]').val(data.region);
                    $('input[name=ip2loc_city]').val(data.city);
                }
            }

        }
    });





    /*PORTFOLIO*/
    $('.various').click(function() {
        var leadprice = $(this).attr('name');
        $(".popupform .leadprice").val(leadprice)
    });


    $(".validate-contact").validate({});
    $(".form1").validate({});
    $(".form2").validate({});
    $(".form3").validate({});
    $(".form4").validate({});





    $('.lazy').lazy();

    //owlcarousel
    $('.owl-testimonial').owlCarousel({
        loop: true,
        nav: true,
        dots: false,
        margin: 15,
        responsiveClass: true,
        autoplay: true,
        autoplayTimeout: 8000,
        autoplaySpeed: 800,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 1,
            },
            1000: {
                items: 1,
            },
            360: {
                items: 1
            }
        }
    });
    $('.same-service-carousel').owlCarousel({
        loop: true,
        nav: true,
        dots: false,
        margin: 15,
        responsiveClass: true,
        autoplay: true,
        autoplayTimeout: 8000,
        autoplaySpeed: 800,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 2,
            },
            1000: {
                items: 3,
            },
            360: {
                items: 1
            }
        }
    });
    $('.owl-ser').owlCarousel({
        loop: true,
        nav: true,
        dots: false,
        responsiveClass: true,
        autoplay: true,
        autoplayTimeout: 8000,
        autoplaySpeed: 800,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 2,
            },
            1000: {
                items: 2,
            },
            360: {
                items: 1
            }
        }
    });
    $('.owl-proc').owlCarousel({
        loop: true,
        nav: false,
        dots: false,
        margin: 10,
        responsiveClass: true,
        autoplay: true,
        autoplayTimeout: 8000,
        autoplaySpeed: 800,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 4,
            },
            1000: {
                items: 4,
            },
            360: {
                items: 1
            }
        }
    });
    $('.owl-site-logo').owlCarousel({
        loop: true,
        nav: false,
        dots: false,
        margin: 10,
        responsiveClass: true,
        autoplay: true,
        autoplayHoverPause: true,
        autoplayTimeout: 8000,
        autoplaySpeed: 800,
        responsive: {
            0: {
                items: 3,
            },
            600: {
                items: 3,
            },
            1000: {
                items: 6,
            },
            360: {
                items: 3,
            }
        }
    });



    var btn = $('#back-top');
    $(window).scroll(function() {
        if ($(window).scrollTop() > 300) {
            btn.addClass('show');
        } else {
            btn.removeClass('show');
        }
    });
    btn.on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, '300');
    });



    $(".our-banner .scroll").click(function() {
        setTimeout(function() {
            history.replaceState("", document.title, window.location.pathname);
        }, 1);
    });


});


// <!--Start of Tawk.to Script-->
// var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
// (function(){
// var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
// s1.async=true;
// s1.src='https://embed.tawk.to/6558013ad600b968d314662b/1hffs9jcc';
// s1.charset='UTF-8';
// s1.setAttribute('crossorigin','*');
// s0.parentNode.insertBefore(s1,s0);
// })();
// <!--End of Tawk.to Script-->

// function setButtonURL() {
// Tawk_API.toggle()
// }


// $('.chat').click( function(){
// Tawk_API.toggle()
// });



// var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
// (function(){
// var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
// s1.async=true;
// s1.src='https://embed.tawk.to/6558013ad600b968d314662b/1hffs9jcc';
// s1.charset='UTF-8';
// s1.setAttribute('crossorigin','*');
// s0.parentNode.insertBefore(s1,s0);
// })();


// (function() {
//     const tidioScript = document.createElement('script');
//     tidioScript.src = "//code.tidio.co/ybijktpvfd6xfrbahsvg5fc2pu4oqfqp.js";
//     tidioScript.async = true;
//     document.head.appendChild(tidioScript);
// })();


var Tawk_API = Tawk_API || {},
    Tawk_LoadStart = new Date();
(function() {
    var s1 = document.createElement("script"),
        s0 = document.getElementsByTagName("script")[0];
    s1.async = true;
    s1.src = 'https://embed.tawk.to/654310d8f2439e1631eadaf9/default';
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin', '*');
    s0.parentNode.insertBefore(s1, s0);
})();


document.addEventListener('DOMContentLoaded', function() {
    // Get all elements with the class 'chatNow'
    var chatNowElements = document.getElementsByClassName('chatNow');

    // Add click event to each element
    for (var i = 0; i < chatNowElements.length; i++) {
        chatNowElements[i].addEventListener('click', function() {
            // Your code to handle the click event goes here
            Tawk_API.toggle();
            return false;
        });
    }
});
document.addEventListener('DOMContentLoaded', function() {
    // Get all elements with the class 'chatNow'
    var chatNowElements = document.getElementsByClassName('chat');

    // Add click event to each element
    for (var i = 0; i < chatNowElements.length; i++) {
        chatNowElements[i].addEventListener('click', function() {
            // Your code to handle the click event goes here
            Tawk_API.toggle();
            return false;
        });
    }
});