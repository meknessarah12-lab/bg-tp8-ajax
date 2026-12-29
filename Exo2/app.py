import json
from flask import Flask, render_template

app = Flask(__name__)

# Ma liste de dictionnaires 
persons = [
    {"id": 1, "nom": "JOHN", "prenom": "DOE", "points": 15},
    {"id": 2, "nom": "BOB", "prenom": "CARLTON", "points": 9},
    {"id": 3, "nom": "RAYANE", "prenom": "SMITH", "points": 13}
]

# La page d'accueil avec le bouton
@app.route('/')
def index():
    return render_template('index.html')

# Maintenant je renvoie seulement les données en JSON
@app.route('/getData')
def doGetData():
    return json.dumps(persons)

if __name__ == '__main__':
    app.run(port=5000, debug=True)
