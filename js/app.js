let users = JSON.parse(localStorage.getItem("users")) || [];
let output = document.getElementById("output")

//delete handler
function deleteUser(id) {
    if(window.confirm(`are u sure u want to delete the user ${id}?`)) {
     console.log(`user id=`,id)
     let userIndex = users.findIndex(item => item.id == id)
     users.splice(userIndex,1);
     localStorage.setItem("users",JSON.stringify(users));
     alert("User deleted succesfully");
     window.location.reload();
    }
}



users.forEach(item => {
    output.innerHTML += `<tr>
                        <td> ${item?.id}</td>
                        <td> ${item?.name}</td>
                        <td> ${item?.email}</td>
                        <td> ${item?.mobile}</td>
                        <td>
                        <a class="btn info" href="update.html?id=${item?.id}">Edit</a>  
                        <button class="btn danger" onclick="deleteUser(${item?.id})">Delete</button>

                        </td>
                        </tr>`
    
});

