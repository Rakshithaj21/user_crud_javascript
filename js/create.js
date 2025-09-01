let userform = document.getElementById("userForm")
let errors = document.getElementById("errors")
let fname = document.getElementById("name")
let fmail = document.getElementById("email")
let fmobile = document.getElementById("mobile")

//local storage
let users = localStorage.getItem("users") ? JSON.parse(localStorage.getItem("users")) : [];

userform.addEventListener("submit",function(event){
    event.preventDefault();
    let name = fname.value;
    let email = fmail.value;
    let mobile = fmobile.value;

    if(!name || !email || !mobile) {
        errors.innerText = "all fields are required";
    }else{
        let data = {
            id: Math.floor(Math.random() * 10000),
            name,
            email,
            mobile
        };
        console.log(`user =`,data)
        saveUser(data)
    }
});

//save the data to local storage
function saveUser(user) {
    let extEmail = users.find(item => item.email === user.email)
    let extmobile = users.find(item => item.mobile === user.mobile)

    if(extEmail) {
        alert(`${user.email} already exists.`)
    } else if (extmobile) {
        alert(`${user.mobile} already registered`)
    } else {
        users.push(user);
        localStorage.setItem("users",JSON.stringify(users))
        alert("user data successfully created")
        window.location.href = "index.html"
    }
}