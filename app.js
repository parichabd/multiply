function multiply(...numbers) {
    const uniqueNumbers  = new Set(numbers)
    let multi = 1 
    uniqueNumbers.forEach((number) => {
        multi *= number
    })
    return multi
 } 

console.log(multiply(2, 3, 4)); // 24
console.log(multiply(2, 3, 2, 4)); // 24
console.log(multiply(5, 5, 5, 5, 1)); // 5
console.log(multiply(7, 7, 2)); // 14
