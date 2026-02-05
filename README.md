# Store - Sistema de Favoritos
![Badge Status](https://img.shields.io/badge/Status-Concluído-green)
![Badge Tech](https://img.shields.io/badge/Tech-HTML%20%7C%20Tailwind%20%7C%20JS-blue)

Uma vitrine de produtos moderna desenvolvida para demonstrar conceitos avançados de **JavaScript Funcional**, especificamente o uso de **Closures** e **Factory Functions** para gerenciamento de estado privado.



## 📸 Preview

![Preview do Projeto](./assets/img/image.png)


---
## 🚀 O Desafio
O objetivo deste projeto foi criar um sistema de favoritos onde a lista de IDs dos produtos não fosse acessível globalmente via console, garantindo a integridade dos dados e o encapsulamento da lógica de negócio.

## 🛠️ Tecnologias Utilizadas
* **JavaScript (ES6+):** Lógica central, Closures e manipulação de DOM.
* **Tailwind CSS:** Estilização responsiva e design moderno.
* **LocalStorage API:** Persistência de dados para manter os favoritos após o refresh.
* **FontAwesome:** Ícones para feedback visual de interação.

## 🧠 Conceitos Aplicados

### 1. Factory Function & Closures
Em vez de usar classes ou variáveis globais, utilizei uma função fábrica que retorna métodos de acesso (`add`, `remove`, `has`, `getAll`). A variável `favorites` (um `Set`) permanece privada dentro do escopo da função, protegendo os dados.

### 2. Persistência Automática
A lógica de `localStorage` foi encapsulada dentro da Closure. Sempre que um item é alterado, o estado é sincronizado com o navegador de forma transparente para o restante da aplicação.


## 📂 Como rodar o projeto
1. Clone o repositório:
   ```bash
   git clone https://github.com/Alicia-Alexia/sistema_favoritos_closures.git
   ```
2. Abra o arquivo index.html no seu navegador.

## 🔗 Deploy
O projeto está disponível online através do GitHub Pages:

[[github pages](https://alicia-alexia.github.io/sistema_favoritos_closures)]

---

## 📂 Estrutura de Arquivos

A estrutura foi pensada para projetos estáticos, mantendo a raiz limpa e os recursos organizados:

/sistema_favoritos_closures

    │
    ├── assets/              <-- Pasta principal de recursos
    │   ├── js/              <-- Pasta específica para Scripts
    │   │   └── script.js
    │   │
    │   │
    │   └── img/ 
    |        └── image.png     
    │
    ├── index.html           
    └── README.md         <-- Documentação


---

## 🤝 Autor
Desenvolvido por Alicia como parte de estudos em Frontend Development.