function compterOccurrences(tab, valeur) {
	let occurences = 0;
	for (let i = 0; i < tab.length; i++) {
		if (tab[i] == valeur) {
			occurences++;
		}
	}
	return occurences;
}

console.log(compterOccurrences([1, 2, 3, 2, 2, 4, 7, 85, 99, 25, 41, 2, 4, 3, 1, 7, 2, 8, 4, 7, 1, 0, 3, 6, 9, 4], 2));
