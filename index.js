let array=[];
let showdata= document.getElementById("data");
function showlist(){
    showdata.innerHTML ="";
    for(let i =0; i< array.length; i++){
 showdata.innerHTML += `<div class ="list"><p>${array[i]}</p> <button onclick="remove(${i})">delete</button>
 <button onclick="edit(${i})">Edit</button></div>`;

}
}

function add(){
    let input= document.getElementById("text").value;
    array.push(input);
    console.log(array);
    showlist();
}

function remove(i){
    console.log("remove" +i);
    array = array.filter((value,index) => i != index)
    console.log(array);
    showlist();
}
function edit(i){
    console.log("edit"+i);
     let userValue= prompt("enter your value");
    array[i]= userValue;
    console.log(array);
    showlist();
    
}
