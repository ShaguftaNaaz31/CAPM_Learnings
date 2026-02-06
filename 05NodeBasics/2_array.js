var aFruits = ['Apple', 'Banana', 'Cherry'];

console.log('--------console.log(aFruits)--------');
console.log(aFruits);

//Accessing array elements
console.log('first element of fruits array : ' + aFruits[0]);

//length of array
console.log('length of fruits array is : ' + aFruits.length);

//last element of the array
console.log('Last item of fruits array : ' + aFruits[aFruits.length - 1]);

//adding the element at the end of array
console.log("--------aFruits.push('Mango')--------");
aFruits.push('Mango');
console.log(aFruits);

//removing the last element
console.log('--------aFruits.pop()--------');
aFruits.pop();
console.log(aFruits);

//Removing element from the middle (using index)
//(method) Array<string>.splice(start: number, deleteCount?: number)
console.log("--------aFruits.splice(1, 1)--------");
aFruits.splice(1, 1);
console.log(aFruits);

//insert 'Blueberry; at index 1, delete count is 0 indicating not to delete any value from array
console.log("--------aFruits.splice(1, 0, 'Blueberry')--------");
aFruits.splice(1, 0, 'Blueberry');
console.log(aFruits);

/**
 * Iterating over an Array - there are multiple ways
 */
console.log('--------Iterating over array of Fruits--------');
for(var i = 0; i < aFruits.length; i++){
    console.log(aFruits[i]);
}

//another way
console.log("--------Another way of iterating--------");
for(var fruit of aFruits){
    console.log(fruit);
}

//finding Element
console.log('-------Finding Element--------');
var index = aFruits.indexOf("Cherry");
console.log(`Cherry is at index ${index}`);

console.log("=======String operations=========");
var sName = "Abhishek Bacchan";

console.log("-----split string into array,,,sName.split(' ') ");
var aNameParts = sName.split(' ');
console.log(aNameParts);

console.log('-------Joining Split strings--sJoinedName = aNameParts.join(" ")-----');
var sJoinedName = aNameParts.join(" ");
console.log(sJoinedName);

console.log('-----Reverse array-aNameParts.reverse()----');
aNameParts.reverse();
console.log(aNameParts);
console.log(`Reversed name: ${aNameParts.join(' ')}`);

console.log('--------Sort Array-aNameParts.sort()------');
aNameParts.sort();
console.log(aNameParts);

console.log('------Upper case and Lower case--sName.toUpperCase(), sName.toLowerCase()------');
var sUpper = sName.toUpperCase();
console.log(sUpper);

var sLower = sName.toLowerCase();
console.log(sLower);

//Search a String in another string
console.log("-------sName.indexOf('Bacchan')-----");
var nIndex = sName.indexOf('Bacchan');
console.log(nIndex);

/**
 * ------Upper case and Lower case--sName.toUpperCase(), sName.toLowerCase()------
ABHISHEK BACCHAN BACCHAN
abhishek bacchan bacchan
-------sName.indexOf('Bacchan')-----
9
 */

console.log("-------sName.indexOf('Singhania')-----");
nIndex = sName.indexOf('Singhania');
console.log(nIndex);
if(nIndex === -1){
    console.log("Singhania was not found in your name");
} else {
    console.log('Singhania was found in your name');
}