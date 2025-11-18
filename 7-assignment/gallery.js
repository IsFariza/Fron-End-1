$(document).ready(function () {
    $("img").fadeIn(1000).removeClass('hidden');
});

$("img").on("click", function(){
    $(this).toggleClass("enlarge");
    var description = $(this).siblings(".description");
    if($(this).hasClass("enlarge")){
        description.addClass("description-show");
        setDescription($(this).attr("id"), description);
    } else{
        description.removeClass("description-show");
    }
});


function setDescription(id, desc){
        if(id === "coquette"){
            desc.html("Coquette style is my favourite <br> I love its fragile beauty, soft color and delicate charm &#127872;");
        }
        else if(id === "cat"){
            desc.html("I`m definitely a Cat person &#128049;");
        }
        else if(id === "paris"){
            desc.html("One day, I`ll be exploring the world and I'll see such view myself &#128525;");
        }
        else if(id === "roses"){
            desc.html("I`m just a girl, can`t help but adore Flowers &#127801; <br> They`re such a beautiful way to show care and love");
        }
        else if(id === "love"){
            desc.html("I hope to find gentle kind of Love one day &#128149;");
        }
        else if(id === "cuddle"){
            desc.html("I'm not really a touchy person, but Cuddles with Dear person hit different &#128522;");
        }
        else if(id === "bag"){
            desc.html("This cutie is number One in my Wish List &#128092;");
        }
        else if(id === "clothes"){
            desc.html("Cute and comfy clothes - the key to feel nice and confident &#128081;");
        }
        else if(id === "books"){
            desc.html("I don`t really read the literature, except scientific books about Astronomy, <br> but I write my own books &#128218;");
        }
        else if(id === "style"){
            desc.html("This peachy light pink colors always boost my mood! &#127774;<br> For me it's important to surround myself in such ");
        }
        else if(id === "bunny"){
            desc.html("Soft plushies are one of my weaknesses, <br> I`ll never be too old to snuggle them &#129528;");
        }
        else if(id === "flowers"){
            desc.html("It's never too much flowers &#127800;");
        }
        else if(id === "city"){
            desc.html("Amsterdam is the city of my Dream &#127751;");
        }
         else if(id === "bath"){
            desc.html("I love taking hot bath, relaxing, <br> getting all clean and smelling sweet &#128705;");
        }

    }



