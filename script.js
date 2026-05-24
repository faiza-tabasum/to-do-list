const formEl=document.querySelector('.form')
formEl.addEventListener("submit", function(e){
    e.preventDefault();
    createEl()
});



function createEl(){
    let inputEl=document.querySelector('.in');
    const mytask= inputEl.value;
    const newli=document.createElement('li');
    newli.innerText=mytask;
    inputEl.value=""

    const trash=document.createElement('div')
    trash.innerHTML= `<i class="fa-solid fa-trash-can"></i>`
    newli.appendChild(trash)

    const check=document.createElement("div")
    check.innerHTML=`<i class="fa-solid fa-square-check"></i>`
    newli.appendChild(check)
    document.querySelector('.lists').appendChild(newli);

    trash.addEventListener("click" , ()=>{
        newli.remove();
    })

    check.addEventListener("click" , ()=>{
        newli.classList.toggle("checked")
    })
}
