from flask import Flask, render_template, request, jsonify, make_response
from flaskext.mysql import MySQL

app = Flask(__name__)

# Connexion MySQL 
app.config['MYSQL_DATABASE_HOST'] = 'localhost'
app.config['MYSQL_DATABASE_USER'] = 'root'
app.config['MYSQL_DATABASE_PASSWORD'] = ''
app.config['MYSQL_DATABASE_DB'] = 'db_persons'
mysql = MySQL(app)

# La page unique de l'application
@app.route('/')
def index():
    return render_template('index.html')

# CONSULTATION
@app.route('/api/persons', methods=["GET"])
def selectPersons():
    conn = mysql.connect()
    cursor = conn.cursor()
    cursor.execute("SELECT id, nom, prenom, points from PERSON")
    data = cursor.fetchall()
    # Les noms des colonnes vont servir de clés
    row_headers = [x[0] for x in cursor.description]
    cursor.close()
    json_data = []
    for result in data:
        json_data.append(dict(zip(row_headers, result)))
    return make_response(jsonify(json_data), 200)

# INSERTION
@app.route('/api/persons', methods=["POST"])
def insertPerson():
    # Les données envoyées par le formulaire
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]
    conn = mysql.connect()
    cursor = conn.cursor()
    # Le nouvel id = le plus grand id + 1
    cursor.execute("SELECT max(id) from PERSON")
    max_ID = cursor.fetchall()[0][0]
    new_ID = str(max_ID + 1)
    req = "INSERT INTO person VALUES("+new_ID+', "'+nom+'", "'+prenom+'",'+points+')'
    cursor.execute(req)
    conn.commit()  # je confirme la requête
    cursor.close()
    # Je retourne l'id pour l'afficher côté JavaScript
    json_data = [{'id': int(new_ID)}]
    return make_response(jsonify(json_data), 201)

# MISE A JOUR (l'id est dans la route)
@app.route('/api/persons/<string:id>', methods=["PUT"])
def updatePerson(id):
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]
    conn = mysql.connect()
    cursor = conn.cursor()
    cursor.execute("UPDATE person set "
                   ' nom="'+nom+'"'
                   ', prenom="'+prenom+'"'
                   ', points='+points+
                   ' where id='+id)
    conn.commit()
    cursor.close()
    return make_response("Record updated", 200)

# SUPPRESSION
@app.route('/api/persons/<string:id>', methods=["DELETE"])
def deletePerson(id):
    conn = mysql.connect()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM person where id="+id)
    conn.commit()
    cursor.close()
    return make_response("Record deleted", 204)

if __name__ == '__main__':
    app.run(port=5000, debug=True)
