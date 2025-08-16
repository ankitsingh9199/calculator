let input = document.getElementById("inputbox");
let buttons = document.querySelectorAll("button");


let ankit = "";
let arr = Array.from(buttons);


arr.forEach((button) => {
  button.addEventListener("click", (e) => {

    if (e.target.innerHTML == "=") {
      ankit = eval(ankit);
      input.value = ankit;
    } 
    
    else if (e.target.innerHTML == "AC") {
      ankit = "";
      input.value = ankit;
    }
    
    else if (e.target.innerHTML == "DEL") {
      ankit = ankit.slice(0, - 1);
      input.value = ankit;
    }
    
    else {
      ankit += e.target.innerHTML;
      input.value = ankit;
    }

  });

});

/*******************/
document.getElementById("inputbox").addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});
