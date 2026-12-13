# Biblioteca de Quadrantes - Minha Leitura

Aplicação web de biblioteca pessoal inspirada no universo de _Quarta Asa_ / _Chama de Ferro_ (Rebecca Yarros), desenvolvida em HTML, CSS e JavaScript.

## Funcionalidades

- **Cadastro, edição e exclusão (CRUD):** adicione, edite ou remova livros com título, autor(a), quadrante/gênero, status de leitura e nota de `0` a `5`.
- **Persistência com `localStorage`:** os livros ficam salvos no navegador mesmo após recarregar a página, com tratamento de erro caso algo falhe.
- **Validação com feedback na tela:** impede campos vazios ou notas fora do intervalo `0` a `5`, exibindo mensagem clara na interface.
- **Filtro e busca:** filtre por status (`Todos`, `Lendo`, `Lido`, `Quero ler`) e busque por título, autor ou quadrante.
- **Layout responsivo:** adaptado para desktop e dispositivos móveis (`375px`), utilizando `rem`, fonte `Inter`, gradientes lineares, setas `△` / `▽` e animações suaves.

## Acesso online (GitHub Pages)

https://gabrielacruzmonteiro2009-stack.github.io/biblioteca-quadrantes-chama-de-ferro/
