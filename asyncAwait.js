function log(etapa) {
    return console.log(etapa + ' - ' + new Date().toLocaleDateString());
    
}   

function requiçãosimulada(nome, tempoMs = 1500, deveDarErro = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(deveDarErro) {
                reject(new Error('Deu erro na requisição: ' + nome));
            }else {
                resolve('Resultado da requisição: ' + nome);
            }
        }, tempoMs);
    });
}


function exploThenCatch() {
    log('Início - then/catch');

    requiçãosimulada('BUSCAR USUARIOS', 2000)
    .then(resultado => {
        log(`3. Then: ${resultado}`);           
    })
    .catch(erro => {
        log(`Erro capturado com .catch: ${erro.message}`);
    })

    log('2. continuou o fluxo sem esperar o promise');
}

async function exemplotrtyCatch() {
    log("1 . etapa com async/await");
    try {
        const resultado =  await requiçãosimulada('BUSCAR USUARIOS', 2000);
        log(`2 resultado obtido por await: ${resultado}`);
    } catch (error) {
        console.error(error.message);
    }
    log('3. só roda depois do await');
}

exemplotrtyCatch();