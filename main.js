function main() {
	// console.log(findSumbetter([1,2,3,4,5], 9))
	
	/*var sum = [0,1,2,3,4].reduce((prevVal, currentVal, index, array) => {
		return prevVal + currentVal;
	}, 1)
	console.log(sum);*/
	
	// console.log(Matrix(3,3));
	
	/* var example = new ExampleClass("Sammie", 3);
	example.setSize(12);
	console.log(example.privateName);
	console.log(example.getName());
	console.log(example.size);
	console.log(example.getSize()); */
	
	// function Animal(name, animalType) {
	// 	this.name = name;
	// 	this.animalType = animalType;
	// }
	
	// function Dog(name) {
	// 	Animal.call(this, name, "Dog");
	// }

	// Animal.prototype.sayName = function() {
	// 	console.log(this.name);
	// }
	// Animal.prototype.sayAnimalType = function() {
	// 	console.log(this.animalType);
	// }
	
	// Dog.prototype = Object.create(Animal.prototype);
	// var myAnimal = new Animal("ditto", "pokemon");
	// myAnimal.sayName()
	// myAnimal.sayAnimalType()
	
	// var myDog = new Dog("Candy", "dog");
	// myDog.sayName();
	// myDog.sayAnimalType();
	
	// function someLargeArray() {
	// 	return new Array(1000000);
	// }
	
	// var exampleobject = {
	// 	'prop1': someLargeArray(),
	// 	'prop2': someLargeArray()
	// }
	
	// function printProperty(prop) {
	// 	console.log(prop);
	// }
	// printProperty(exampleobject['prop1']);

	
	// function redGreenBlueCount(arr) {
	// 	var RED = 0,
	// 		GREEN = 1,
	// 		BLUE = 2,
	// 		counter = new Array(3).fill(0);	
		
	// 	for (var i=0; i < arr.length; i++) {
	// 		var curr = arr[i];
	// 		if (curr == RED) {
	// 			counter[RED]++;
	// 		} else if (curr == GREEN) {
	// 			counter[GREEN]++;
	// 		} else if (curr == BLUE) {
	// 			counter[BLUE]++;
	// 		}
	// 	}
	// 	return counter;
	// }
	// console.log(redGreenBlueCount([0,1,1,1,2,2,2]));
	

	
	// console.log(pascalTriangle(5,4));
	// console.log(base10ToString(312312313));
	
	// permuteArray(["A", "C", "D"]);\
	
	// var dictionary = {
	// 	'Key1': '1',
	// 	'Key2': {
	// 		'a': '2',
	// 		'b': '3',
	// 		'c': {
	// 			'd' : '3',
	// 			'e' : '1'
	// 		}
	// 	
	// }
	
	// console.log(flattenDictionary(dictionary));
	
	// console.log(sqrtInt(5))
	
	// console.log(sqrtDouble(10));
	
	// console.log(findOnlyOnceHelper([1, 1, 2, 2, 4, 4, 5, 5, 6, 6]));
	
	// var exampletable = new HashTable(13);
	// exampletable.put(7, "hi");
	// exampletable.put(20, "hello");
	// exampletable.put(33, "sunny");
	// exampletable.put(46, "weather");
	// exampletable.put(59, "wow");
	// exampletable.put(72, "forty");
	// exampletable.put(85, "happy");
	// exampletable.put(98, "sad");

	// console.log(exampletable)
}

function HashTable (size) {
	this.size = size;
	this.keys = this.initArray(size);
	this.values = this.initArray(size);
	this.limit = 0;
}

HashTable.prototype.put = function(key, value) {
	if (this.limit >= this.size) throw 'hash table is full'
	
	var hashedIndex = this.hash(key);
	
	while(this.keys[hashedIndex] != null) {
		hashedIndex++
		
		hashedIndex = hashedIndex % this.size
	}
	this.keys[hashedIndex] = key;
	this.values[hashedIndex] = value;
	this.limit++;
}

HashTable.prototype.get = function(key) {
	var hashedIndex = this.hash(key);
	
	while (this.keys[hashedIndex] != key) {
		hashedIndex++
		
		hashedIndex = hashedIndex % this.size;
	}
	return this.values[hashedIndex];
}
HashTable.prototype.hash = function(key) {
	if (!Number.isInteger(key)) throw 'must be int';
	return this.secondHash(key);
}

HashTable.prototype.secondHash = function(hashedKey) {
	var R = this.size - 2;
	return R - hashedKey % R;
}

HashTable.prototype.initArray = function(size) {
	var array = [];
	for (var i = 0; i < size; i++) {
		array.push(null);
	}
	return array;
}

function findOnlyOnce(arr, low, high) {
	if (low > high) {
		return null;
	}
	if (low == high) {
		return arr[low];
	}
	
	var mid = Math.floor((high+low)/2);
	
	if (mid % 2 == 0) {
		if (arr[mid] == arr[mid+1]) {
			return findOnlyOnce(arr, mid+2, high);
		} else {
			return findOnlyOnce(arr, low, mid);
		}
	} else {
		if (arr[mid] == arr[mid-1]) {
			return findOnlyOnce(arr, mid + 1, high);
		} else {
			return findOnlyOnce(arr, low, mid-1);
		}
	}
}
function findOnlyOnceHelper(arr) {
	return findOnlyOnce(arr, 0, arr.length);
}

function findTwoSum(array, sum) {
	var store = {};
	
	for (var i=0, arrayLength = array.length; i < arrayLength; i++) {
		if(store[array[i]]) {
			return true;
		} else {
			store[sum-array[i]] = array[i];
		}
	}
	return false;
}

function sqrtDouble(number) {
	var threshold = 0.1;
	
	var upper = number;
	var lower = 0;
	var middle;
	while(upper-lower>threshold) {
		middle = (upper+lower)/2;
		if(middle*middle>number) {
			upper = middle;
		} else {
			lower = middle;
		}
	}
	return middle;
}

function sqrtInt(number) {
	if (number == 0 || number == 1) return number;
	
	var start = 1, end = number, ans;
	
	while(start<=end) {
		let mid = parseInt((start+end)/2);
		
		if (mid * mid == number) return mid;
		
		if (mid * mid < number) {
			start = mid + 1;
			ans = mid;
		} else {
			end = mid-1;
		}
	}
	return ans;
}

function flattenDictionary(dictionary) {
	var flattenDictionary = {};
	
	function flattenDictionaryHelper(dictionary, propName) {
		if (typeof dictionary != 'object') {
			flattenDictionary[propName] = dictionary;
			return;
		}
		for (let prop in dictionary) {
			if (propName == '') {
				flattenDictionaryHelper(dictionary[prop], propName+prop)
			} else {
				flattenDictionaryHelper(dictionary[prop], propName+'.'+prop);
			}
		}
	}
	
	flattenDictionaryHelper(dictionary, '');
	return flattenDictionary;
}

function swap(strArr, index1, index2) {
	var temp = strArr[index1];
	strArr[index1] = strArr[index2];
	strArr[index2] = temp;
}

function permute(strArr, begin, end) {
	if (begin == end) {
		console.log(strArr);
	} else {
		for (let i = begin; i < end + 1; i++) {
			swap(strArr, begin, i);
			permute(strArr, begin + 1, end);
			swap(strArr, begin, i);
		}
	}
}

function permuteArray(strArr) {
	permute(strArr, 0, strArr.length - 1);
}

function base10ToString(n) {
	var binaryString = "";
	
	function base10ToStringHelper(n) {
		if (n < 2) {
			binaryString += n;
			return;
		} else {
			base10ToStringHelper(Math.floor(n / 2));
			base10ToStringHelper(n % 2);
		}
	}
	base10ToStringHelper(n);
	
	return binaryString;
}

function pascalTriangle(row, col) {
	if (col == 0) {
		return 1;
	} else if (row == 0) {
		return 0
	} else {
		return pascalTriangle(row - 1, col) + pascalTriangle(row - 1, col - 1);
	}
}

function ExampleClass(name, size) {
	let privateName = name;
	let privateSize = size;
	
	this.getName = () => privateName;
	this.setName = (name) => privateName = name;
	
	this.getSize = () => privateSize;
	this.setSize = (size) => privateSize = size;
}

function Matrix(rows, columns) {
	var jaggedarray = new Array(rows);
	for (var i=0; i < columns; i += 1) {
		jaggedarray[i] = new Array(rows);
	}
	return jaggedarray
}

function findSumbetter(arr, weight) {
	var hashtable = {};
	
	for (var i=0, arrLength=arr.length; i<arrLength; i++) {
		var currentElement = arr[i],
			difference = weight - currentElement;
		
		if (hashtable[currentElement] != undefined) {
			return [i, hashtable[currentElement]]
		} else {
			hashtable[difference] = i;
		}
	}
	return -1;
}

main();