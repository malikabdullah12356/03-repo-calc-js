let display = document.getElementById('display')
let buttons = document.querySelectorAll('button')
 let string = ""
 let array = Array.from(buttons)
 array.forEach(button => {
        button.addEventListener('click', (e) => {
        const value = e.target.innerHTMl;
        if( value == '='){
            try
        }