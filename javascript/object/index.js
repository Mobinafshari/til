const obj = {name : "Mobin" , age : 29}

const sec = {
    info : {
        name : "mobin",
        age : 28
    }
}
Object.prototype.listKeys = keys

function keys(filterWithStartingChar){
    return Object.keys(this).filter((item) => item.startsWith(filterWithStartingChar))
}



// making an object iterable
const test = {
    name : "hashem",
    location : "sofla",
    ["age"] : 29,
    education : {
        university : "sharif",
        ["degree"] : "master" 
    },    
    // *[Symbol.iterator](){
    //         for (const k of Object.keys(this)) yield k;
    // }
     [Symbol.iterator]() {
    const keys = Object.keys(this);

    return {
        next() {
            return {
                done: keys.length === 0,
                value: keys.shift()
            };
        }
    };
}
}





// Checking equality of two Objects
const ObjOne = { age : 25 , name : {full :"naser"}}
const ObjTwo = {name : {full :"naser"},age : 25}
// React use this Object.is to check for the reference and values and keys ---> Object.is(ObjOne , ObjTwo) 

// Solution One
JSON.stringify(ObjOne) === JSON.stringify(ObjTwo)
// The Above solution ain't work if the order of the keys differ


function checkEqualityOfObjects(one , two){
    const oneKeys = Object.keys(one)
    const twoKeys = new Set(Object.keys(two))
    if(oneKeys.length !== twoKeys.size){
        return false
    }
    for(let i = 0; i < oneKeys.length ; i++){
        const key = oneKeys[i] 
        if(!twoKeys.has(key)){
            return false
        }
        
        if(one[key] instanceof Object && two[key] instanceof Object){
            if(!checkEqualityOfObjects(one[key] , two[key])){
                return false
            }
        }else{
            if(one[key] !== two[key]){
                return false
            }
        }
    }
    return true
}

console.log(checkEqualityOfObjects({} , {}));