function getData(){
    // Etape 1: J'instancie l'objet XMLHttpRequest
    httpRequest = new XMLHttpRequest();
    // Etape 2: Je paramètre ma requête (GET sur /getData)
    httpRequest.open('GET', '/getData');
    // Etape 3: La fonction à exécuter quand la réponse arrive
    httpRequest.onreadystatechange = doAfficherData;
    // Etape 4: J'envoie la requête
    httpRequest.send();
}

function doAfficherData(){
    // J'attends que la requête soit terminée
    if (httpRequest.readyState === XMLHttpRequest.DONE) {
        if (httpRequest.status === 200) {
            // Le texte JSON devient un tableau JS
            persons = JSON.parse(httpRequest.responseText);
            table = createTable();
            for (person of persons) insertRow(person, table);
            document.body.append(table);
        } else {
            alert('Petit soucis');
        }
    }
}

function createTable(){
    // Si le tableau existe déjà je le supprime (pour ne pas l'avoir 2 fois)
    if (typeof table !== 'undefined') table.remove();
    table = document.createElement("table");
    table.setAttribute("border", 1);
    // La ligne des entêtes
    let row = document.createElement("tr");
    for (titre of ["Id", "Nom", "Prénom", "Points"]) {
        let th = document.createElement("th");
        th.innerText = titre;
        row.append(th);
    }
    table.append(row);
    return table;
}

function insertRow(person, table){
    // Une ligne avec une case pour chaque attribut
    let row = document.createElement("tr");
    for (cle of ["id", "nom", "prenom", "points"]) {
        let td = document.createElement("td");
        td.innerText = person[cle];
        row.append(td);
    }
    table.append(row);
}
