$(document).ready(function(){
    console.log("jQuery is ready!");
});


$(".btn-change").click(function(){
    $("h1").text("Bye, World").css("color", "purple");
    $(".lorem-heading").html("<em> de Finibus Bonorum et Malorum <em>");
    $("#lorem-ipsum-text").text("Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.");
});
$(".btn-original").click(function(){
    $("h1").text("Hello, World!")
    $(".lorem-heading").html("Lorem ipsum");
    $("#lorem-ipsum-text").text("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ");
});


$(".btn-hide").click(function(){
    $(".paragraph").hide();
});
$(".btn-show").click(function(){
    $(".paragraph").show();
});
$(".btn-toggle").click(function(){
    $(".paragraph").toggle();
});


$(".btn-fIn").click(function(){
    $("img").fadeIn();
});
$(".btn-fOut").click(function(){
    $("img").fadeOut();
});
$(".btn-fToggle").click(function(){
    $("img").fadeToggle();
});



$(".collaps-btnUp").click(function(){
    $(".collaps-content").slideUp("slow");
});
$(".collaps-btnDown").click(function(){
    $(".collaps-content").slideDown("slow");
});
$(".collaps-btnToggle").click(function(){
    $(".collaps-text").slideToggle("fast");
});



