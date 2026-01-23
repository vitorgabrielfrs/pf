import mysql.connector 
import bcrypt
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


def conectar():
    return mysql.connector.connect(
        host="localhost",
        user="root",      
        password="root",   
        database="sistema_matriculas"
    )

@app.route("/matricula", methods=["POST"])
def matricula():
    try:
        dados = request.get_json()
        
        
        senha_plana = dados["senha"].encode('utf-8')
        senha_hasheada = bcrypt.hashpw(senha_plana, bcrypt.gensalt()).decode('utf-8')

        conn = conectar()
        cursor = conn.cursor()

        sql = """
            INSERT INTO matriculas (
                nome, cpf, nascimento, sexo, telefone, email,
                endereco, cidade, estado, escolaridade,
                curso, turno, observacoes, senha
            ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """
        valores = (
            dados.get("nome"), dados.get("cpf"), dados.get("nascimento"),
            dados.get("sexo"), dados.get("telefone"), dados.get("email"),
            dados.get("endereco"), dados.get("cidade"), dados.get("estado"),
            dados.get("escolaridade"), dados.get("curso"), dados.get("turno"),
            dados.get("observacoes"), 
            senha_hasheada
        )

        cursor.execute(sql, valores)
        conn.commit()
        
        print(f"Salvo no MySQL: {dados['nome']}")

        cursor.close()
        conn.close()
        return jsonify({"sucesso": True, "mensagem": "Salvo no MySQL Workbench!"})

    except Exception as e:
        print(f"Erro MySQL: {e}")
        return jsonify({"sucesso": False, "mensagem": str(e)}), 500

if __name__ == "__main__":
    app.run(port=3000, debug=True)