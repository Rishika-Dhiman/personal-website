function dropdown(rid){
    let id = rid.slice(1)
    let content = document.getElementById(id).innerHTML;
    document.getElementById(id).innerHTML=document.getElementById(rid).innerHTML;
    document.getElementById(rid).innerHTML=content;
    let temp ='tempid';
    document.getElementById(id).id=temp;
    document.getElementById(rid).id=id;
    document.getElementById(temp).id=rid;
}
function changemode(){
    if(document.getElementById('nightday').src='nightday-modified.png'){
        
    }
}