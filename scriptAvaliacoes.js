document.addEventListener('DOMContentLoaded', () => {
  const listaProdutosDiv = document.getElementById('lista-produtos');
  const formAdicionar = document.getElementById('productForm');
  const formEditar = document.getElementById('form-editar');
  const btnCancelarEdicao = document.getElementById('btn-cancelar-edicao');
  const openFormBtn = document.getElementById('openFormBtn');
  const closeFormBtn = document.getElementById('closeFormBtn');
  const contactModal = document.getElementById('contactModal');

  async function carregarProdutos() {
      try {
          const response = await fetch('http://localhost:8080/produtos');
          const produtos = await response.json();
          renderizarProdutos(produtos);
      } catch (error) {
          console.error('Erro ao carregar os produtos:', error);
          listaProdutosDiv.textContent = 'Não foi possível carregar os produtos. Verifique se o servidor está rodando.';
      }
  }

  function renderizarProdutos(produtos) {
    const productTableBody = document.getElementById('lista-produto');
      productTableBody.innerHTML = '';

      produtos.forEach(produto => {
          const row = document.createElement('tr');
          row.innerHTML = `
            <td>${produto.id}</td>
            <td>${produto.nome}</td>
            <td>${produto.categoria}</td>
            <td>R$ ${produto.preco}</td>
            <td>${produto.estoque}</td>
            <td>
              <button class="btn btn-edit" onclick="prepararEdicao(${produto.id}, '${produto.nome}', '${produto.categoria}', ${produto.preco}, ${produto.estoque})">Editar</button>
              <button class="btn btn-delete" onclick="deletarProduto(${produto.id})">Excluir</button>
            </td>
          `;
          productTableBody.appendChild(row);
      });
  }

  async function adicionarProduto(nome, categoria, preco, estoque) {
      try {
          await fetch('http://localhost:8080/produtos', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ nome, categoria, preco, estoque })
          });
          carregarProdutos();
      } catch (error) {
          console.error('Erro ao adicionar o produto:', error);
      }
  }

  window.prepararEdicao = (id, nome, categoria, preco, estoque) => {
      document.getElementById('edit-id').value = id;
      document.getElementById('edit-nome').value = nome;
      document.getElementById('edit-categoria').value = categoria;
      document.getElementById('edit-preco').value = preco;
      document.getElementById('edit-estoque').value = estoque;
      formEditar.style.display = 'block';
  };

  async function atualizarProduto(id, nome, categoria, preco, estoque) {
      try {
          await fetch(`http://localhost:8080/produtos/${id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ nome, categoria, preco, estoque })
          });
          carregarProdutos();
          formEditar.style.display = 'none';
      } catch (error) {
          console.error('Erro ao editar o produto:', error);
      }
  }

  window.deletarProduto = async (id) => {
      if (confirm('Tem certeza que deseja excluir este produto?')) {
          try {
              await fetch(`http://localhost:8080/produtos/${id}`, {
                  method: 'DELETE'
              });
              carregarProdutos();
              formEditar.style.display = 'none'; // Adicionado para fechar o formulário de edição
          } catch (error) {
              console.error('Erro ao deletar o produto:', error);
          }
      }
  };

  openFormBtn.addEventListener('click', () => {
    contactModal.style.display = 'flex';
  });

  closeFormBtn.addEventListener('click', () => {
    contactModal.style.display = 'none';
  });

  formAdicionar.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nome').value;
      const categoria = document.getElementById('categoria').value;
      const preco = parseFloat(document.getElementById('preco').value);
      const estoque = parseInt(document.getElementById('estoque').value);
      adicionarProduto(nome, categoria, preco, estoque);
      formAdicionar.reset();
      contactModal.style.display = 'none';
  });

  formEditar.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-id').value;
    const nome = document.getElementById('edit-nome').value;
    const categoria = document.getElementById('edit-categoria').value;
    const preco = parseFloat(document.getElementById('edit-preco').value);
    const estoque = parseInt(document.getElementById('edit-estoque').value);
    atualizarProduto(id, nome, categoria, preco, estoque);
  });

  btnCancelarEdicao.addEventListener('click', () => {
    formEditar.style.display = 'none';
  });

  carregarProdutos();
});