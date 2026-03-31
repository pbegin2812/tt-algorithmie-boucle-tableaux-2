function sommeTableau(tabNum) {
	let somme = 0;
	for (let i = 0; i < tabNum.length; i++) {
		somme += tabNum[i];
	}
	return somme;
}

console.log(sommeTableau([1, 2, 3]))
