const array: Array<number> = [ 1, 2, 3, 4 ]

const stringArray: string[] = [ 'a', 'b', 'c' ]

/////////
// console.log(array[1])
// console.log(stringArray.length)
// console.log('Array original ', array)
// array.push(5)
// console.log('Arrey com novo elemento ', array)
// array.pop()
// console.log('Array retirando o ultimo elemento ', array)


/////////
// const buscaNum = array.find(num => num > 2)
// console.log(buscaNum)


////////
array.forEach(num => {
    if(num > 2){
        console.log(num)
    }
})


array.map(num => console.log(num))

