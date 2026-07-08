function checkPassword(){

    let password = document.getElementById("password").value;

    let correctPassword = "090226";

    if(password === correctPassword){

        document.body.style.opacity = "0";

        document.body.classList.add("fade-out");

        setTimeout(() => {
            window.location.href = "letter.html";
        }, 800);

    }else{

        document.getElementById("message").innerHTML =
        "❌ Wrong password. Please try again.";

    }

}