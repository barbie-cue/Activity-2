document.addEventListener("DOMContentLoaded", function() {
    const btnaboutme = document.getElementById("btn-aboutme");
    const divinfo = document.getElementById("info");

    btnaboutme.addEventListener('click',function() {
        if(divinfo.classList.contains('hide')){
            divinfo.classList.remove('hide');
            btnaboutme.textContent = "Show Less";
        } else {
            divinfo.classList.add('hide');
            btnaboutme.textContent = "ABOUT ME";
        }
    });
});