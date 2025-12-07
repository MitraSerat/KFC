function openaside(){
    document.getElementById("aside").style.transform = "translateX(0)"
  }

  function closeaside(){
    document.getElementById("aside").style.transform = "translateX(-293px)"
  }



  function day(){
    document.getElementById("aside").style.backgroundColor = "white";
    document.getElementById("body").style.backgroundColor = "white";
    document.getElementById("header").style.backgroundColor = "white";
    document.getElementById('pege-section').style.background = "white";
    document.getElementById("login-pege-section").style.background = "rgb(184, 184, 184)";
    document.getElementById("Explore").style.color = "black"
    document.getElementById("best").style.color = "black"
    document.getElementById("top").style.color = 'black'
    document.getElementById('footer').style.background = "rgb(210, 210, 210)"
    document.getElementById('menubar').style.background = "black"

    var my_a_aside = document.getElementsByClassName('a-aside');
    var i;
    for (i = 0; i < my_a_aside.length; i++ ){
      my_a_aside[i].style.color = "black"
    };

    var my_header_btn = document.getElementsByClassName('header-btn');
    for (i = 0; i < my_header_btn.length; i++){
      my_header_btn[i].style.backgroundColor = "white"
      my_header_btn[i].style.color = 'black'
    };

    var my_list_aside = document.getElementsByClassName('list-asidee')
    for (i = 0; i < my_list_aside.length; i++){
      my_list_aside[i].style.color = "black"
    };

    var my_box_menu = document.getElementsByClassName("box-menu")
    for (i = 0; i < my_box_menu.length; i++){
      my_box_menu[i].style.background = "linear-gradient(150deg, rgb(225, 225, 225) 60%,rgb(70, 70, 70))"
    };

    var my_pra_js = document.getElementsByClassName("pra_js")
    for (i = 0; i < my_pra_js.length; i++){
      my_pra_js[i].style.color = "black"
    };

    var my_black_div = document.getElementsByClassName('black-div');
    for (i = 0; i < my_black_div.length; i++){
      my_black_div[i].style.background = "white"
    };
    
    var my_box_order = document.getElementsByClassName("box-order")
    for (i = 0; i < my_box_order.length; i++){
      my_box_order[i].style.background = "linear-gradient(150deg, rgb(225, 225, 225) 60%,rgb(70, 70, 70))"
    };
   
    var my_pra_order_js = document.getElementsByClassName('pra_order_js');
    for (i = 0; i < my_pra_order_js.length; i++){
      my_pra_order_js[i].style.color = 'black'
    };
 
    var my_pakeg_menu = document.getElementsByClassName("pakeg-menu");
    for (i = 0; i < my_pakeg_menu.length; i++){
      my_pakeg_menu[i].style.background = "linear-gradient(150deg, rgb(225, 225, 225) 60%,rgb(70, 70, 70))"
    };

    var my_h1_pra_h1_js = document.getElementsByClassName("h1_pra_h1_js");
    for (i = 0; i < my_h1_pra_h1_js.length; i++){
      my_h1_pra_h1_js[i].style.color = 'black'
    };

    var my_li_footer = document.getElementsByClassName("li-footer");
    for (i = 0; i < my_li_footer.length; i++){
      my_li_footer[i].style.color = 'black'
    }

    var my_pra_footer_js = document.getElementsByClassName('pra_footer_js');
    for (i = 0; i < my_pra_footer_js.length; i++){
      my_pra_footer_js[i].style.color = "black"
    }
  }


  function night(){
    document.getElementById("aside").style.backgroundColor = "black";
    document.getElementById("body").style.backgroundColor = "black";
    document.getElementById("header").style.backgroundColor = "black";
    document.getElementById('pege-section').style.background = "black";
    document.getElementById("login-pege-section").style.background = "#222222";
    document.getElementById("Explore").style.color = "white"
    document.getElementById("best").style.color = "white"
    document.getElementById("top").style.color = 'white'
    document.getElementById('footer').style.background = "#222222"

    var my_a_aside = document.getElementsByClassName('a-aside');
    var i;
    for (i = 0; i < my_a_aside.length; i++ ){
      my_a_aside[i].style.color = "white"
    };

    var my_header_btn = document.getElementsByClassName('header-btn');
    for (i = 0; i < my_header_btn.length; i++){
      my_header_btn[i].style.backgroundColor = "black"
      my_header_btn[i].style.color = 'white'
    };

    var my_list_aside = document.getElementsByClassName('list-asidee')
    for (i = 0; i < my_list_aside.length; i++){
      my_list_aside[i].style.color = "white"
    };

    var my_box_menu = document.getElementsByClassName("box-menu")
    for (i = 0; i < my_box_menu.length; i++){
      my_box_menu[i].style.background = "linear-gradient(150deg, rgb(8, 8, 8) 60%,rgb(61, 61, 61))"
    };

    var my_pra_js = document.getElementsByClassName("pra_js")
    for (i = 0; i < my_pra_js.length; i++){
      my_pra_js[i].style.color = "white"
    };

    var my_black_div = document.getElementsByClassName('black-div');
    for (i = 0; i < my_black_div.length; i++){
      my_black_div[i].style.background = "black"
    };
    
    var my_box_order = document.getElementsByClassName("box-order")
    for (i = 0; i < my_box_order.length; i++){
      my_box_order[i].style.background = "linear-gradient(150deg, rgb(8, 8, 8) 60%,rgb(61, 61, 61))"
    };
   
    var my_pra_order_js = document.getElementsByClassName('pra_order_js');
    for (i = 0; i < my_pra_order_js.length; i++){
      my_pra_order_js[i].style.color = 'white'
    };
 
    var my_pakeg_menu = document.getElementsByClassName("pakeg-menu");
    for (i = 0; i < my_pakeg_menu.length; i++){
      my_pakeg_menu[i].style.background = "linear-gradient(150deg, rgb(8, 8, 8) 60%,rgb(61, 61, 61))"
    };

    var my_h1_pra_h1_js = document.getElementsByClassName("h1_pra_h1_js");
    for (i = 0; i < my_h1_pra_h1_js.length; i++){
      my_h1_pra_h1_js[i].style.color = 'white'
    };

    var my_li_footer = document.getElementsByClassName("li-footer");
    for (i = 0; i < my_li_footer.length; i++){
      my_li_footer[i].style.color = 'white'
    }

    var my_pra_footer_js = document.getElementsByClassName('pra_footer_js');
    for (i = 0; i < my_pra_footer_js.length; i++){
      my_pra_footer_js[i].style.color = "white"
    }
  }

  function openlogin(){
    document.getElementById("pege-section").style.height = "100vh"
  }

  function closelogin(){
    document.getElementById("pege-section").style.height = "0vh"
  }

 