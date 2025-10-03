function changemode(){
    mode=document.getElementById('nightday').getAttribute('src')
    if(mode=='nightday-modified.png'){
        document.getElementById('nightday').src="dayday-modified.png";
        document.getElementById('nightnight').src="daynight-modified.png";
    }
    else{
        document.getElementById('nightday').src="nightday-modified.png";
        document.getElementById('nightnight').src="nightnight-modified.png";
    }
}