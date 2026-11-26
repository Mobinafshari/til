const arr = [1,2,3,4,5,6]

Array.prototype.customMap = mapFunction

function mapFunction(callbackFn){
    const res = []
    for(const item of this){
        res.push(callbackFn(item))
    }
    return res
}

console.log(arr.customMap((x) => x * 4));