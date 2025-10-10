CREATE DATABASE escola_db;
CREATE TABLE alunos(
	id INT AUTO_INCREMENT PRIMARY KEY,
	nome VARCHAR(80) NOT NULL,
	cpf CHAR(11) NOT NULL UNIQUE,
	cep CHAR(8),
	uf CHAR (2),
	rua VARCHAR (120),
	numero INT,
	complemento VARCHAR (120),  
	data_hora_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	data_hora_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
INSERT INTO alunos (nome, cpf, cep, uf, rua, numero, complemento) VALUES
('Davi Euller', '12345578901', '06170480', 'SP', 'Rua Pastor ezequias ribeiro', 126, NULL),       
('henry', '12345678901', '0000000', 'SP', 'NA RUA', 126, NULL),           
