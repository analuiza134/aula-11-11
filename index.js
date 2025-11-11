// criamos variaveis para armazenar o valor que digitarmos no formulario
let email = document.querySelector("#exampleInputEmail1")
let senha = document.querySelector("#exampleInputPassword1")
let login = document.querySelector("login")

//banco de dados fake
let emailBanco = "fulanodetal@gmail.com" 
let senhaBanco = "kauan1234"
login.addEventListener("click",(e)=>{
    e.preventDefault();

    if(email.valeu === emailbanco && senha.valeu === senhaBanco)
    {
        alert("acesso permitido")
    }else{
        console.log(email,valeu,senha,valeu)
    }   alert("acesso negado")




})
