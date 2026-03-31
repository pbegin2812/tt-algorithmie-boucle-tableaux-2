function fusionnerTableaux(tab1, tab2) {
	let ntab = [];
	for (let i = 0; i < tab1.length; i++) {
		ntab.push(tab1[i]);
	}
	for (let i = 0; i < tab2.length; i++) {
		ntab.push(tab2[i]);
	}
	return ntab;
}

console.log(fusionnerTableaux([1, 2], [3, 4]))
