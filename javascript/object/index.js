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
    *[Symbol.iterator](){
            for (const k of Object.keys(this)) yield k;
    }   
}
for(const prop of test){
    console.log(prop , test[prop]);

}

