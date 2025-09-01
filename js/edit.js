//to read query parameters
let  urlParams = new URLSearchParams(window.location.search);
let paramsId = urlParams.get("id")
console.log(`id =`,paramsId)

//filter the data

let users = JSON.parse(localStorage.getItem("users")) || [];
let eUser = users.find(item => item.id == paramsId);
console.log(`single user =`,eUser)

//form dom targets

let userform = document.getElementById("userForm")
let errors = document.getElementById("errors")
let fname = document.getElementById("name")
let fmail = document.getElementById("email")
let fmobile = document.getElementById("mobile")

//send the data to form inputs
fname.value =eUser?.name;
fmail.value =eUser?.email;
fmobile.value =eUser?.mobile;

//update handler function
userform.addEventListener("submit" , async (e) => {
    e.preventDefault();
    let exEmail= await users.find(item => item.email == fmail.value)
    let exMobile= await users.find(item => item.mobile == fmobile.value)

    if(exEmail){
        errors.innerText = `${fmail.value} already exists`;
        errors.style.color = "red";
    } else if(exMobile){
        errors.innerText =`${fmobile.value} already exists`;
        errors.style.color = "red"
    }else {
        errors.innerText = " ";
        let data = {
            id : paramsId,
            name : fname.value,
            email : fmail.value,
            mobile: fmobile.value
        };
        console.log(`update data = `,data);

    //read existing index

    let userIndex = users.findIndex(item => item.id == paramsId)
    console.log(`userIndex =`,userIndex);

    //update
    users.splice(userIndex,1,data);
    localStorage.setItem("users",JSON.stringify(users));
    alert("user data updated succesfully");
    window.location.href = "index.html";
}
});

