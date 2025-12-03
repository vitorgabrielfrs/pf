from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

def conectar():
    return sqlite3.connect("matriculas.db")

@app.route("/")
def home():
    return "Servidor Python rodando!"

@app.route("/matricula", methods=["POST"])
def matricula():
    dados = request.json

    conn = conectar()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO matriculas (
            nome, cpf, nascimento, sexo, telefone, email,
            endereco, cidade, estado, escolaridade,
            curso, turno, observacoes, senha
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        dados["nome"],
        dados["cpf"],
        dados["nascimento"],
        dados["sexo"],
        dados["telefone"],
        dados["email"],
        dados["endereco"],
        dados["cidade"],
        dados["estado"],
        dados["escolaridade"],
        dados["curso"],
        dados["turno"],
        dados["observacoes"],
        dados["senha"]
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "sucesso": True,
        "mensagem": "Matrícula salva com sucesso no banco!"
    })

@app.route("/matriculas", methods=["GET"])
def listar():
    conn = conectar()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM matriculas")
    dados = cursor.fetchall()

    conn.close()

    return jsonify(dados)

if __name__ == "__main__":
    app.run(port=3000, debug=True)
