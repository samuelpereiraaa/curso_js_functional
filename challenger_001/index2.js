function calculate (a){
    return function (b) {
        return  function (fn) {
            return fn(a,b)
        }
    }
}

const multiply = function (a,b){
    return a * b
}

const subtract = (a, b) => {
    return a - b
}

const r1 = calculate(7)(7)(multiply)

console.log(r1) 
console.log(calculate(7)(7)(subtract)) 