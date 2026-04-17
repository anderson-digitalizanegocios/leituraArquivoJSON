const fs = require('fs').promises;

async function processarProdutos() {
    try {
        // 1. Lendo o conteúdo do arquivo original
        const data = await fs.readFile('produtos.json', 'utf8');
        
        // 2. Convertendo a string JSON para um objeto JavaScript
        const produtos = JSON.parse(data);

        // Opcional: Aqui você pode filtrar ou manipular os dados
        // Exemplo: const extraidos = produtos.filter(p => p.ativo === true);
        const extraidos = produtos; 

        // 3. Convertendo o objeto de volta para string JSON
        // O 'null, 2' serve para manter a indentação e o arquivo ficar legível
        const jsonString = JSON.stringify(extraidos, null, 2);

        // 4. Gravando o novo arquivo
        await fs.writeFile('produtos_extraidos.json', jsonString);

        console.log('Arquivo "produtos_extraidos.json" gerado com sucesso! ✅');
    } catch (erro) {
        console.error('Erro ao processar os arquivos:', erro.message);
    }
}

processarProdutos();