// Variables globales : le tableau JS et les compteurs
let persons = [];
let lignes = 0;
let total_points = 0;

// Au chargement de la page j'affiche directement les données
init();

function init(){
    getPersons();
}

function actualiser(){
    getPersons();
}

// Requête GET pour récupérer les personnes
function getPersons(){
    httpRequest = new XMLHttpRequest();
    httpRequest.open('GET', '/api/persons');
    httpRequest.onreadystatechange = doAfficherPersons;
    httpRequest.send();
}

function doAfficherPersons(){
    // J'attends la réponse complète avant de toucher au tableau
    if (httpRequest.readyState === XMLHttpRequest.DONE) {
        if (httpRequest.status === 200) {
            // Je vide le tableau (Array.from : sinon des lignes sont sautées)
            for (row of Array.from(document.getElementsByClassName("row"))) row.remove();
            lignes = 0;
            total_points = 0;
            persons = JSON.parse(httpRequest.responseText);
            for (person of persons) {
                doInsert(person.id, person.nom, person.prenom, person.points);
            }
        } else {
            alert('Petit soucis');
        }
    }
}

// Ajoute une personne dans le tableau HTML et met à jour les compteurs
function doInsert(id, nom, prenom, points){
    lignes++;
    total_points = total_points + points;
    doInsertRowTable(id, nom, prenom, points);
    update_summary();
}

function doInsertRowTable(id, nom, prenom, points){
    let row = document.createElement("tr");
    row.setAttribute("class", "row");
    // Les 4 premières colonnes contiennent du texte
    let valeurs = [id, nom, prenom, points];
    let classes = ["col_number", "col_text", "col_text", "col_number"];
    for (let i = 0; i < 4; i++) {
        let td = document.createElement("td");
        td.innerText = valeurs[i];
        td.setAttribute("class", classes[i]);
        row.append(td);
    }
    // 5ème colonne : la case à cocher
    let col5 = document.createElement("td");
    col5.setAttribute("class", "col_chkbox");
    let chk = document.createElement("input");
    chk.type = "checkbox";
    col5.append(chk);
    row.append(col5);
    // Je l'ajoute dans le corps du tableau
    document.querySelector("table tbody").append(row);
}

function update_summary(){
    document.getElementById("resume").innerText =
        lignes + " ligne(s) - Total point(s)= " + total_points;
}

// Ajout : requête POST
function doNewData(){
    let elt_nom = document.getElementById("form_nom");
    let elt_prenom = document.getElementById("form_prenom");
    let elt_points = document.getElementById("form_points");
    let nom = elt_nom.value;
    let prenom = elt_prenom.value;
    let points = parseFloat(elt_points.value);

    if (nom == "" || prenom == "" || Number.isNaN(points))
        alert("Formulaire incomplet !");
    else {
        let req = new XMLHttpRequest();
        req.open("POST", "/api/persons");
        // Je précise que j'envoie un formulaire
        req.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        req.onreadystatechange = function () {
            if (req.readyState === 4 && req.status === 201) {
                // Le serveur me retourne l'id de la nouvelle ligne
                let id = JSON.parse(req.response)[0]["id"];
                doInsert(id, nom, prenom, points);
                persons.push({id, nom, prenom, points});
            }
        };
        req.send("valNom=" + nom + "&valPrenom=" + prenom + "&valPoints=" + points);
        // Je vide les champs
        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}

