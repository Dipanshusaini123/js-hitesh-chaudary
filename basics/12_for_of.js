let arr = [1,2,3,4,5]

// for (const num of arr) {
//     console.log(`${num}`);
// }

const greetings = "Hello world"

// for (const greet of greetings) {
//     console.log(`Each Character is ${greet}`);   
// }

// Maps

const map = new Map()
map.set('IN', "India")
map.set('USA',"United states of America")
map.set('UK',"united kingdom")
map.set('IN', "India")


// console.log(map);
for (const key of map) {
    // console.log(key);
    
}
for (const [key,value] of map) {
    // console.log(key, ":-" , value);
    
}

const MYobject = {
    'game1' : 'Game of Thrones',
    'game2': 'snake Ladder ',
    'game3' : 'MineCraft'
}

// for (const [key,value] of MYobject) {
//     console.log(key,value);
    
// }

// for (const key in MYobject) {
//     // console.log(MYobject[key]);
//     console.log(`${key} name of ${MYobject[key]}`);
    
// }

const programming = ["JS", "PY", "Rb", "Java"]

for (const key in programming) {
//    console.log(key);
//    console.log(programming[key])
   
}
programming.forEach( function (item) {
    // console.log(item);
} )
programming.forEach( (item) => {
    console.log(item)
})