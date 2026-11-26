const nameSymbol = Symbol("name") 
const ageObj = { age : 0}
const weak = new WeakMap([[nameSymbol, "Mobin"] ,[ageObj , "27"]]);
console.log(weak.get(nameSymbol))

