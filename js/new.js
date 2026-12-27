function senddata() {

    let name = document.getElementById("username").value
    let email = document.getElementById("useremail").value
    let subject = document.getElementById("messagetype").value
    let message = document.getElementById("usermessage").value
    if (name == "") {
        Swal.fire({
            icon: "error",
            text: "Name is required",
        })

    }
    else if (email == "") {
        Swal.fire({
            icon: "error",
            text: "Email is required",
        })
    }
    else if (subject == "") {
        Swal.fire({
            icon: "error",
            text: "Subject is required",
        })
    }
    else if (message == "") {
        Swal.fire({
            icon: "error",
            text: "message is required",
        })
    }
    else {
        localStorage.setItem("username", name)
        localStorage.setItem("useremail", email)

        localStorage.setItem("usersubject", subject)
        localStorage.setItem("usermessage", message)


        Swal.fire({
            title: "Data Sent Successfully",
            icon: "success",
            draggable: true
        });
    }
}


    // for cards 
$(document).ready(function () {

    $("#all-btn").click(function () {
        $(".east").fadeIn();
        $(".north").fadeIn();
        $(".west").fadeIn();
        $(".south").fadeIn();
    });
    $("#east-btn").click(function () {
        $(".east").fadeIn();
        $(".north").fadeOut();
        $(".west").fadeOut();
        $(".south").fadeOut();
    });
    $("#north-btn").click(function () {
        $(".east").fadeOut();
        $(".north").fadeIn();
        $(".west").fadeOut();
        $(".south").fadeOut();
    });
    $("#west-btn").click(function () {
        $(".east").fadeOut();
        $(".north").fadeOut();
        $(".west").fadeIn();
        $(".south").fadeOut();
    });
    $("#south-btn").click(function () {
        $(".east").fadeOut();
        $(".north").fadeOut();
        $(".west").fadeOut();
        $(".south").fadeIn();
    });

    

    

});