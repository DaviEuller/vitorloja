const express = require('express');
const mysql2 = require('mysql2');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());
const PORT = 3000;

let = alunoos = [
    { id: 1, nome: 'João Guarulhos', cep:"no terminal 3" },
    { id: 2, nome: 'guga bobalhão', cep:'na  rua' },
]

const conexao = mysql2.createPool({
    user: "root",
    password: "root",
    host: "localhost",
    database: "escola_db",
    port: 3306,
    queueLimit: 0,
    connectionLimit: 10,
    waitForConnections: true
});

(async () => {
    try {
     
        // console.log(resultado[0][0]);
        console.log('Conexão com o banco de dados realizada com sucesso.');
    } catch (error) {
        console.error('Erro ao conectar ao banco de dados:', error);
    }
})();

app.get('/', (req, res) => {
    res.status(200).json({ msg: 'Hello world' });
});

app.get('/alunos', async (req, res) => {
    try {
        const [resultado] = await conexao.promise().query('SELECT * FROM alunos');
        res.status(200).json(resultado);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao buscar alunos' });
    }
});

app.post('/alunos', async (req, res) => {
    const { nome, cpf, cep, uf, rua, numero, complemento } = req.body;

    if (!nome || !cpf) {
        return res.status(400).json({ error: 'Nome e CPF são obrigatórios' });
    }

    try {
        const sql = `
            INSERT INTO alunos (nome, cpf, cep, uf, rua, numero, complemento)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        const parametros = [nome, cpf, cep, uf, rua, numero, complemento];

        const [resultado] = await conexao.promise().execute(sql, parametros);

        // Aqui está a parte importante corrigida
        const [linhas] = await conexao.promise().execute('SELECT * FROM alunos WHERE id = ?', [resultado.insertId]);

        res.status(201).json(linhas[0]);

    } catch (error) {
        console.error('Erro ao cadastrar aluno:', error);
        res.status(500).json({ error: 'Erro ao cadastrar aluno' });
    }
});


app.listen(PORT, () => {
  console.log(`O servidor está tivo em http://localhost:${PORT}`);
});