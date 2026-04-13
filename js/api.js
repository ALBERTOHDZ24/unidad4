async function obtenerUsuarios(){

try{

let response = await fetch("api/usuarios.php")

let data = await response.json()

let lista = document.getElementById("lista")

lista.innerHTML=""

data.forEach(usuario => {

let li = document.createElement("li")

li.innerText =
"Nombre: " + usuario.name +
" | Email: " + usuario.email +
" | Tel: " + usuario.phone

lista.appendChild(li)

})

}catch(error){

console.log("Error:",error)

}

}



async function buscarUsuario(){

let nombre = document.getElementById("buscar").value.toLowerCase()

let response = await fetch("api/usuarios.php")

let data = await response.json()

let lista = document.getElementById("lista")

lista.innerHTML=""

data.forEach(usuario => {

if(usuario.name.toLowerCase().includes(nombre)){

let li = document.createElement("li")

li.innerText =
"Nombre: " + usuario.name +
" | Email: " + usuario.email +
" | Tel: " + usuario.phone

lista.appendChild(li)

}

})

}