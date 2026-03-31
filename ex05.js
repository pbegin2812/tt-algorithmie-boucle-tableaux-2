function listerLesPrenoms(tabPersonnes) {
	for (let i = 0; i < tabPersonnes.length; i++) {
        console.log(tabPersonnes[i].prenom)
    }
}

listerLesPrenoms([
	{ prenom: "Alice", nom: "Martin", age: 30 },
	{ prenom: "Bob", nom: "Dupont", age: 25 },
]);