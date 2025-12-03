import sqlite3

def conectar():
    return sqlite3.connect("matriculas.db")

def criar_tabela():
    conn = conectar()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS matriculas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT,
            cpf TEXT,
            nascimento TEXT,
            sexo TEXT,
            telefone TEXT,
            email TEXT,
            endereco TEXT,
            cidade TEXT,
            estado TEXT,
            escolaridade TEXT,
            curso TEXT,
            turno TEXT,
            observacoes TEXT,
            senha TEXT
        )
    """)

    conn.commit()
    conn.close()

criar_tabela()
