var password = "OctoberSky";

function open_video(){
    var password_input = document.getElementById("password").value;
    console.log(password);
    console.log(password_input);
    if(password_input === password){
        var popup = document.getElementById("popup");
        popup.show();
    }
    else{
        alert("Incorrect Password");
    }
    
}