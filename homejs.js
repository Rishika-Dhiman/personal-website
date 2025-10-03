function changemode(){

    mode=document.getElementById('mode').getAttribute('href')

    if(mode=='homestyle.css'){
        document.getElementById('nightday').src="dayday-modified.png";
        document.getElementById('nightnight').src="daynight-modified.png";
        document.getElementById('mode').href="homestylelight.css";
        document.getElementById('toggle').style.backgroundcolor='white';
    }
    else{
        document.getElementById('nightday').src="nightday-modified.png";
        document.getElementById('nightnight').src="nightnight-modified.png";
        document.getElementById('mode').href="homestyle.css";
    }
}