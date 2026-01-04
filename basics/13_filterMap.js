const coding = ['Java', 'javascript', 'python', "cpp",'tailwiond']

// const values = coding.forEach( (item) => {
//     console.log(item)
//     return item;
// } )
// console.log(values);

const Nums = [1,2,3,4,5,6,7,8,9,10]
let newNums =Nums.filter( (num)=> num>4)
console.log(newNums);
let newNums2 =Nums.filter( (num)=> {
    return num>4
})
console.log(newNums2);


