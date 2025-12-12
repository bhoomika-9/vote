function vote(){
    // var name=document.getElementById("name").value;
    // var age=document.getElementById("age").value;

    // if(age>18){
    //     alert("eligbile");
    // }else{
    //     alert("not eligible");
    // }
//the above code for pop up message
//below one for inside the tab diplay

    var name=document.getElementById("name").value;
    var age=document.getElementById("age").value;
    var par=document.getElementById("par");

    if(age>18){
        par.innerHTML="vote rights unlocked🔓don't forget to cast you vote🙏🏿"
    }else{
        par.innerHTML="vote rights locked🔒please wait until your are 18"
    }  
}