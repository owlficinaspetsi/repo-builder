// Seleção de elementos do DOM
const editor = document.getElementById('editor');
const preview = document.getElementById('preview');
const themeToggle = document.getElementById('themeToggle');
const btnCopy = document.getElementById('btnCopy');
const btnExport = document.getElementById('btnExport');
const templateSelect = document.getElementById('templates');

// Escuta cada vez que o user digita algo no textarea
editor.addEventListener('input', atualizarPreview);

function atualizarPreview() {
    const texto = editor.value;
    
    if (texto.trim() === '') {
        preview.innerHTML = '<div class="placeholder-text">O preview renderizado aparecerá aqui...</div>';
    } else {
        preview.innerHTML = marked.parse(texto);
    }
}

// Alternância de temas
themeToggle.addEventListener('click', () => {
    // Alterna a classe 'dark-mode' no elemento body
    document.body.classList.toggle('dark-mode');
    
    // Altera o texto do botão para refletir o estado atual
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️ Tema Claro';
    } else {
        themeToggle.textContent = '🌙 Tema Escuro';
    }
});

// Copiar Markdown
btnCopy.addEventListener('click', () => {
    const texto = editor.value;
    if (!texto) {
        alert('⚠️ O editor está vazio! Escreva algo antes de copiar.');
        return;
    }
    
    navigator.clipboard.writeText(texto).then(() => {
        alert('✅ Markdown copiado para a área de transferência!');
    }).catch(err => {
        console.error('Erro ao copiar: ', err);
        alert('❌ Erro ao copiar o texto.');
    });
});

// Exportar arquivo
btnExport.addEventListener('click', () => {
    const texto = editor.value;
    if (!texto) {
        alert('⚠️ O editor está vazio! Escreva algo antes de baixar.');
        return;
    }
    
    // Cria um arquivo virtual com o conteúdo do editor
    const blob = new Blob([texto], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    
    // Cria um link temporário, clica nele para baixar e depois o remove
    const linkTag = document.createElement('a');
    linkTag.href = url;
    linkTag.download = 'README.md'; // Nome padrão do arquivo
    linkTag.click();
    
    // Libera a memória
    URL.revokeObjectURL(url); 
});

// Cheatsheet interativo
// Essa função é chamada pelos botões do HTML
function injetarMarkdown(prefixo, sufixo) {
    const inicio = editor.selectionStart;
    const fim = editor.selectionEnd;
    const textoSelecionado = editor.value.substring(inicio, fim);
    
    // Se o usuário não selecionou nada, colocamos "texto" como padrão
    const textoBase = textoSelecionado || 'texto';
    const textoInjetado = prefixo + textoBase + sufixo;

    // Substitui o texto no editor
    editor.setRangeText(textoInjetado, inicio, fim, 'select');
    
    // Força a atualização do preview e devolve o foco para o textarea
    atualizarPreview();
    editor.focus();
}

// Dicionário com os textos dos templates
const modelosMarkdown = {
    padrao: `# Título do Projeto\n\nUma breve descrição do que este projeto faz e para quem é.\n\n## 🚀 Como executar\n\n\`\`\`bash\n# Clone o repositório\ngit clone https://github.com/usuario/projeto.git\n\`\`\`\n\n## 🛠️ Tecnologias utilizadas\n\n* Tecnologia 1\n* Tecnologia 2\n\n## 🤝 Contribuindo\n\nPull requests são bem-vindos.`,
    
    api: `# Nome da API\n\nDescrição breve do que esta API resolve.\n\n## 🔗 Base URL\n\`http://localhost:3000/api\`\n\n## 🛣️ Endpoints\n\n### \`GET /usuarios\`\nRetorna a lista de usuários do sistema.\n\n**Exemplo de Resposta:**\n\`\`\`json\n[\n  {\n    "id": 1,\n    "nome": "João"\n  }\n]\n\`\`\``,
    
    dados: `# Análise de Dados: [Nome do Dataset]\n\nEste projeto visa analisar os dados de [Contexto] para responder às seguintes perguntas de negócio:\n1. Pergunta 1?\n2. Pergunta 2?\n\n## 📊 Principais Insights\n\n* Insight principal 1\n* Insight principal 2\n\n## 🛠️ Ferramentas Utilizadas\n\n* Python (Pandas, Seaborn)\n* Jupyter Notebook`,
    
    perfil: `# Olá, eu sou o [Seu Nome] 👋\n\nSou apaixonado por tecnologia e desenvolvimento.\n\n## 🚀 Sobre mim\n\n- 🎓 Estudando na [Sua Universidade]\n- 💻 Trabalhando no projeto [Nome do Projeto]\n- 🌱 Aprendendo no momento: [Tecnologia]\n\n## 📫 Como me encontrar\n\n- [LinkedIn](https://linkedin.com/in/seuperfil)\n- [Email](mailto:seuemail@email.com)`
};

// Quando o usuário escolhe uma opção no dropdown
templateSelect.addEventListener('change', (evento) => {
    const escolha = evento.target.value;
    
    if (escolha && modelosMarkdown[escolha]) {
        editor.value = modelosMarkdown[escolha];
    } else if (escolha === "") {
        editor.value = ""; // Limpa se escolher a opção vazia
    }
    
    atualizarPreview();
});