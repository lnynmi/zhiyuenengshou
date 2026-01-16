let currentdiff=null;
function Selectdiff(diff){
    if(currentdiff){
        document.querySelector('.diffbtn.selected').classList.remove('selected');
    }
    const button = document.querySelector(`.diffbtn[onclick="Selectdiff('${diff}')"]`);
    button.classList.add('selected');
    currentdiff=diff;
}