// arrow function 
 const saudacao = nome => `fala  ${nome}, suave !??`
 
 console.log(saudacao('samuel'))

 // operador rest ...
 const somar = (...numeros) => { 
    let total = 0
    for (let i of numeros) {
        total += i
    }
    return total
 }

 console.log(somar(1,1,1))


let potencia = base => {
    return expo => {
        return Math.pow(base,expo)
    }
}
 
console.log(potencia(2)(3))