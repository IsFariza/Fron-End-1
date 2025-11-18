$("#addFirstItem").click(function(){
    $("#cart-list").prepend("<li>Prepended Item</li>");
});
$("#addItem").click(function(){
    $("#cart-list").append("<li>Appended item</li>");
});
$("#removeItem").click(function(){
    $("#cart-list li").last().remove();
});



$("#changeBrowserYandex").click(function(){
    $("#google-img").attr("src","./images/yandex.png");
    $("#google-link").attr("href", "https://yandex.com/");
    $("#google-link").html("Go to Yandex");
})
$("#changeBrowserGoogle").click(function(){
    $("#google-img").attr("src","./images/Google.png");
    $("#google-link").attr("href", "https://google.com/");
    $("#google-link").html("Go to Google");
})

$("#name").on("keyup", function(){
    $("#nameTrack").text("You are typing: " +$("#name").val());
})
$("#email").on("keyup", function(){
    $("#emailTrack").text("You are typing: " + $("#email").val());
})



$("#btnReset").on("click", function(){
    $("#animated-div").animate({margin: "40px", width: "200px", height: "200px", opacity: "1"});
    
})

$("#btnMoveAndIncrease").on("click", function(){
    $("#animated-div").animate({
    marginLeft: "400px",
    height: "300px",
    width: "300px"});
});
$("#btnMoveInCircle").on("click", function(){
    $("#animated-div").animate({marginLeft: "300px"});
    $("#animated-div").animate({marginTop: "300px"});
    $("#animated-div").animate({width: "100px", height: "100px"});
    $("#animated-div").animate({marginLeft: "40px"});
    $("#animated-div").animate({marginTop: "40px", width: "200px", height: "200px"});
});

$("#btnDecreaseMoveChangeOpacity").on("click", function(){
    $("#animated-div").animate({opacity: "0.5", 
                                height: "100px", 
                                width:"100px", 
                                marginLeft: "200px", 
                                marginTop: "100px"
    })
});


