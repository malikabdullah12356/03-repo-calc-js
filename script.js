// 

let display = document.getElementById('display');
let buttons = document.querySelectorAll('button');
let string = "";

buttons.forEach(button => {
  button.addEventListener('click', (e) => {
    const value = e.target.innerHTML;

    if (value === '=') {
      try {
        string = eval(string);
        display.value = string;
      } catch {
        display.value = "Error";
        string = "";
      }
    } 
   else if (value === 'DEL') {
        string = string.substring(0, string.length - 1);
        display.value = string;
    }
else if (value === 'C') {
      string = "";
      display.value = string;
    } else {
      string += value;
      display.value = string;
    }
  });
});  
//  calculator ends here
document.body.style.backgroundColor = "lightblue";