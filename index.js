// console.log("We are good!")
let BASE_URL = "https://jsonplaceholder.typicode.com/users"

// promise

// fetch(BASE_URL)
// .then(reponse => consonle)

let button = document.getElementById('users')
let users_list = document.getElementById('users-list')

button.addEventListener('click', function(){
    fetch(BASE_URL)
    .then(response => response.json())
    .then((data) => {
        displayUsers(data)
    })
    .catch(err => console.error(err))
})


function displayUsers(users){

    users.forEach(function(user){
        let html = `<div id="user">
        <div>Name : ${user.name}</div>
        <div>Username: ${user.user}</div>
        <div>Company : ${user.company.name} </div>
        <div>Email : ${user.email}</div>
        <div>Phone : ${user.phone}</div>
        </div>`
        users_list.innerHTML += html
    });
}

// sync => await

button.addEventListener('click', async () => {
    try {
        let res = await fetch(BASE_URL)

        // console.log(res)

        if(!res.ok){
            console.error("Something went wrong!")
            return
        }

        let data = await res.json()

        displayUsers(data)


        
    }
     catch (error) {
        console.log(error)
    }
})