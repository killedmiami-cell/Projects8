let name = document.getElementById('name')
let price = document.getElementById('price')
let title = document.getElementById('title')
let category = document.getElementById('category')
let image = document.getElementById('image')

let button = document.getElementById('create')

const API = "https://68abe7ed7a0bbe92cbb895e4.mockapi.io/api/v1/services"

async function createService() {
    let payload = {
        name: name.value,
        price: price.value,
        title: title.value,
        category: category.value,
        image: image.value
    }  
    if (name.value == "" &&
        price.value == "" &&
        title.value == "" &&
        category.value == "" &&
        image.value == "")  {
            return
        }
    try {
        const res = await fetch(API, {
            // Создать ресурс - запрос
            method: "POST",
            // Говорим серверу, тело запроса - JSON
            headers: {
                "Content-Type": "application/json"
            },
            // превращаем JS объект в строку JSON
            body: JSON.stringify(payload)
        })
        const data = await res.json()
        console.log(data)
        if (res.status == 201) {
            name.value == ""
            price.value == ""
            title.value == ""
            category.value == ""
            image.value == ""            
        }
    } catch (error) {
        console.log(error)        
    }
}
button.addEventListener("click", createService)