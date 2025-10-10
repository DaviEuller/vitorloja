

const API = 'http://localhost:3000/alunos';



let botao = document.getElementById('btn_c');
let resultado = document.getElementById('r');
let frmCadastro1 = document.getElementById('frmCadastrar');
const inputnome = document.getElementById('nome');
const inputcpf = document.getElementById('cpf');
const inputcep = document.getElementById('cep');
const inputuf = document.getElementById('uf');
const inputrua = document.getElementById('rua');
const inputnumero = document.getElementById('numero');
const inputcomplemento = document.getElementById('complemento');

async function salvar(e){

    
    e.preventDefault();
    console.log('Clicou no botão');
    const nome = document.getElementById('nome').value;
    const cpf = document.getElementById('cpf').value;
    const cep = document.getElementById('cep').value;
    const uf = document.getElementById('uf').value;
    const rua = document.getElementById('rua').value;
    const numero = document.getElementById('numero').value;
    const complemento = document.getElementById('complemento').value;

    let novoAluno = {
        nome, cpf, cep, uf, rua, numero, complemento
    };
    console.log(novoAluno);

    try {
        const resposta = await fetch(API, {
            method:"POST",
            body: JSON.stringify(novoAluno),
            headers:{
                'Content-Type': 'application/json'
            }

           
        });
        resposta.status === 201 ? window.location.href = 'index.html' : alert('Erro ao cadastrar aluno') 
        const alunos = await resposta.json();  
    } catch (error) {
        console.error('Erro ao cadastrar aluno', error);
    }
};

frmCadastro1.addEventListener('submit', salvar);
