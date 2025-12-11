// CRUD - create - read - update - delete
// C - create - POST
// R - read - GET
// U - update - PUT
// D - delete - DELETE

//const API = "https://68abe7ed7a0bbe92cbb895e4.mockapi.io/api/v1/services"

// let result = document.querySelector('.result')

// async function getService() {
//     try {
//         const res = await fetch(API)
//         const data = await res.json()  
//         console.log(data) 
//         showService(data)     
//     } catch (error) {
//         console.log(error)     
//         result.innerHTML = "Not found 404!"   
//     }    
// }
// getService()

// function showService(data) {
//     result.innerHTML = data.map((item) => {
//         return `
//         <div class="service">
//         <img src=${item.image} alt="">
//         <div class="info">
//             <span>${item.name}</span>
//             <span class="price">${item.price}</span>
//         </div>
//         <p>${item.title}</p>
//         <p class="category">${item.category}</p>
//         <div class="buttons">
//             <button class="update">Update</button>
//             <button onclick='deleteService(${item.id})' class="delete">Delete</button>
//             <button onclick='closeSelector(${item.id})' close">Close</button>
//         </div>
//     </div>
//         `
//     }).join("")
// }

// async function deleteService(id) {
//      let check = confirm("Хотите ли вы удалить этот товары?")
//      if (check) {
//        try {
//           const res = await fetch(`${API}/${id}`,{
//             method: "DELETE"
//           })
//           if (res.status == 200) {
//             getService()
//           }
//        } catch (error) {
//            console.log(error)
//        }
//      } else{
//         return
//      }
// }

// let modal = document.querySelector('.modal')
// let closeBtn = document.getElementById('.close')

// async function openModal(id){
//     modal.style.display = "flex"
// }
// async function closeModal(id){
//      modal.style.display = "none"
// }
// closeBtn.addEventListener("click",closeModal)


// CRUD - create - read - update - delete
// C - create - POST
// R - read - GET
// U - update - PUT
// D - delete - DELETE

const API = "https://67d824499d5e3a10152d94d1.mockapi.io/Nurzada/dsert"

let result = document.querySelector('.result')

async function getService() {
    try {
        const res = await fetch(API)
        const data = await res.json()  
        console.log(data) 
        showService(data)     
    } catch (error) {
        console.log(error)     
        result.innerHTML = "Not found 404!"   
    }    
}
getService()

function showService(data) {
    result.innerHTML = data.map((item) => {
        return `
        <div class="service">
        <img src=${item.image} alt="">
        <div class="info">
            <span>${item.name}</span>
            <span class="price">${item.price}</span>
        </div>
        <p>${item.title}</p>
        <p class="category">${item.category}</p>
        <div class="buttons">
            <button onclick='openModal(${item.id})' class="update">Update</button>
            <button onclick='deleteService(${item.id})' class="delete">Delete</button>
        </div>
    </div>
        `
    }).join("")
}

async function deleteService(id) {
    let check = confirm("Хотите ли вы удалить этот товар?") 
    if (check) {
        try {
            const res = await fetch(`${API}/${id}`, {
                method: "DELETE"
            })
            if (res.status == 200) {
                getService()
            }
        } catch (error) {
            console.log(error)            
        }
    }  else {
        return
    } 
}

let modal = document.querySelector('.modal')
let closeBtn = document.getElementById('close')

let editId = null

async function openModal(id) {
    modal.style.display = "flex"
    editId = id
}
async function closeModal(id){
    modal.style.display = "none"
}
closeBtn.addEventListener("click", closeModal)

let modalName = document.getElementById('modalName')
let modalPrice = document.getElementById('modalPrice')
let modalTitle = document.getElementById('modalTitle')
let modalCategory = document.getElementById('modalCategory')
let modaldiscount = document.getElementById('modaldiscount')
let modalImage = document.getElementById('modalImage')
let modalavatar = document.getElementById('modalavatar')
let modaldescription = document.getElementById('modalImage')
let modalid = document.getElementById('modalid')

let submitBtn = document.getElementById('submit')

async function updateService() {
    let payload = {
        name: modalName.value,        
        price: modalPrice.value,        
        title: modalTitle.value,        
        category: modalCategory.value,        
        image: modalImage.value      
    }
    try {
        const res = await fetch(`${API}/${editId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })
        const data = await res.json()
        console.log("Изменённый товар: ", data)

        closeModal()  
        getService()      

    } catch (error) {
        
    }
}
submitBtn.addEventListener('click', updateService)
// editId - сохраняет, какой именно товар редактируется
// updateService() - отправляет запрос методом PUT, на ${API} / ${id}