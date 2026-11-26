/*HOGWARTS - PAINEL DO ALUNO*/

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS DO HTML
    const menuLinks = document.querySelectorAll(".menu nav a");
    const casas = document.querySelectorAll('input[name="casa"]');
    const feiticos = document.querySelectorAll(".feitico");
    const itens = document.querySelectorAll(".item");
    const diario = document.querySelector(".diario");

    // 1 - MENU DE NAVEGAÇÃO
    menuLinks.forEach(link => {

        link.addEventListener("click", () => {

            menuLinks.forEach(item => {
                item.classList.remove("ativo");
            });

            link.classList.add("ativo");

        });

    });


    // 2 - ESCOLHA DAS CASAS
    casas.forEach(casa => {

        casa.addEventListener("change", () => {

            const nomeCasa = casa.parentElement
                .querySelector("strong").textContent;

            alert(
                "🏰 PARABÉNS!\n\n" +
                "Você agora pertence à " + nomeCasa + "!\n" +
                "Que sua jornada em Hogwarts comece!"
            );

        });

    });


    // 3 - INTERAÇÃO COM OS FEITIÇOS
    feiticos.forEach(feitico => {

        feitico.style.cursor = "pointer";

        feitico.addEventListener("click", () => {

            const nome = feitico.querySelector("h3").textContent;
            const descricao = feitico.querySelector("p").textContent;

            alert(
                "✨ GRIMÓRIO MÁGICO ✨\n\n" +
                "Feitiço: " + nome + "\n\n" +
                "Descrição: " + descricao
            );

        });

    });


    // 4 - INVENTÁRIO MÁGICO
    itens.forEach(item => {

        item.style.cursor = "pointer";

        item.addEventListener("click", () => {

            const nome = item.querySelector("h3").textContent;
            const quantidade = item.querySelector("b").textContent;

            alert(
                "🎒 INVENTÁRIO DE HOGWARTS\n\n" +
                "Objeto: " + nome + "\n" +
                "Quantidade: " + quantidade
            );

        });

    });


    // 5 - CRIAR FORMULÁRIO DO DIÁRIO
    const formulario = document.createElement("div");

    formulario.innerHTML = `
        <h3>📝 Nova anotação</h3>

        <input type="text" id="tituloDiario"
        placeholder="Título da aventura">

        <textarea id="textoDiario"
        placeholder="Escreva sua aventura..."></textarea>

        <button id="salvarDiario">
            Salvar anotação
        </button>
    `;

    formulario.classList.add("formulario-diario");

    diario.appendChild(formulario);


    // 6 - SALVAR ANOTAÇÕES
    document.getElementById("salvarDiario")
        .addEventListener("click", () => {

            const titulo = document
                .getElementById("tituloDiario")
                .value.trim();

            const texto = document
                .getElementById("textoDiario")
                .value.trim();

            if (titulo === "" || texto === "") {

                alert("Preencha todos os campos!");

            } else {

                const novaEntrada = document.createElement("article");

                novaEntrada.classList.add("entrada");

                const numero = diario.querySelectorAll(".entrada").length + 1;

                const numeroEntrada = document.createElement("span");
                numeroEntrada.textContent = String(numero).padStart(2, "0");

                const conteudo = document.createElement("div");

                const data = document.createElement("small");
                data.textContent = "NOVA AVENTURA";

                const tituloElemento = document.createElement("h3");
                tituloElemento.textContent = titulo;

                const textoElemento = document.createElement("p");
                textoElemento.textContent = texto;

                conteudo.append(data, tituloElemento, textoElemento);
                novaEntrada.append(numeroEntrada, conteudo);

                diario.insertBefore(novaEntrada, formulario);

                document.getElementById("tituloDiario").value = "";
                document.getElementById("textoDiario").value = "";

                alert("📖 Sua anotação foi adicionada ao diário!");

            }

        });


    // 7 - MENSAGEM DE BOAS-VINDAS
    const aluno = document.querySelector(".perfil-menu strong");

    console.log(
        "⚡ Bem-vindo a Hogwarts, " +
        aluno.textContent + "!"
    );


    // 8 - EFEITO NOS FEITIÇOS
    feiticos.forEach(feitico => {

        feitico.addEventListener("mouseenter", () => {
            feitico.style.transform = "scale(1.03)";
        });

        feitico.addEventListener("mouseleave", () => {
            feitico.style.transform = "scale(1)";
        });

    });


    // 9 - EFEITO NOS ITENS DO INVENTÁRIO
    itens.forEach(item => {

        item.addEventListener("mouseenter", () => {
            item.style.transform = "scale(1.02)";
        });

        item.addEventListener("mouseleave", () => {
            item.style.transform = "scale(1)";
        });

    });


    // 10 - INICIALIZAÇÃO DO SISTEMA
    console.log("================================");
    console.log(" HOGWARTS - SISTEMA INICIADO ");
    console.log("================================");
    console.log("Todas as funções foram carregadas!");

});