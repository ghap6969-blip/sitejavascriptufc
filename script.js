/* script.js - Lógica Arretada e Visual */

let carrinho = JSON.parse(localStorage.getItem('arretadoCart')) || [];
const cartCountDOM = document.getElementById('cart-count');

document.addEventListener('DOMContentLoaded', () => {
    atualizarContador();
    setupBusca();
});

// Adicionar com animação
function adicionarAoCarrinho(id, nome, preco, imagem) {
    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.qtd += 1;
    } else {
        carrinho.push({ id, nome, preco, imagem, qtd: 1 });
    }

    salvarCarrinho();
    atualizarContador();
    
    // Animação de "pulo" no carrinho
    const cartIcon = document.querySelector('.cart-float');
    cartIcon.style.transform = "scale(1.4)";
    setTimeout(() => { cartIcon.style.transform = "scale(1)"; }, 200);

    mostrarNotificacao(`Boa escolha! ${nome} adicionado! ✅`);
}

function salvarCarrinho() {
    localStorage.setItem('arretadoCart', JSON.stringify(carrinho));
}

function atualizarContador() {
    if(cartCountDOM) {
        const totalItems = carrinho.reduce((total, item) => total + item.qtd, 0);
        cartCountDOM.innerText = totalItems;
        // Esconde a bolinha se for 0
        cartCountDOM.style.display = totalItems === 0 ? 'none' : 'flex';
    }
}

function toggleCarrinho() {
    const modal = document.getElementById('modal-carrinho');
    if (!modal) return;
    
    // Adiciona classe para abrir/fechar com transição CSS
    if (modal.classList.contains('aberto')) {
        modal.classList.remove('aberto');
    } else {
        modal.classList.add('aberto');
        renderizarCarrinho();
    }
}

// Renderização visual melhorada
function renderizarCarrinho() {
    const container = document.getElementById('itens-carrinho');
    const totalDOM = document.getElementById('total-carrinho');
    container.innerHTML = '';
    
    let total = 0;

    if (carrinho.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding: 40px 0; opacity: 0.6;">
                <p style="font-size: 3rem; margin:0;">😢</p>
                <p>Seu carrinho tá vazio, visse?</p>
            </div>`;
    } else {
        carrinho.forEach((item, index) => {
            const subtotal = item.preco * item.qtd;
            total += subtotal;
            
            container.innerHTML += `
                <div class="item-carrinho">
                    <img src="${item.imagem}" alt="${item.nome}">
                    <div class="detalhes">
                        <h4>${item.nome}</h4>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:5px;">
                            <p style="color:#ff6b35; font-weight:bold; margin:0;">R$ ${item.preco.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
                            
                            <div class="controles">
                                <button onclick="alterarQtd(${index}, -1)">-</button>
                                <span>${item.qtd}</span>
                                <button onclick="alterarQtd(${index}, 1)">+</button>
                            </div>
                        </div>
                    </div>
                    <button class="remover" onclick="removerItem(${index})" title="Remover">✕</button>
                </div>
            `;
        });
    }

    totalDOM.innerText = total.toLocaleString('pt-BR', {minimumFractionDigits: 2});
}

function alterarQtd(index, mudanca) {
    if (carrinho[index].qtd + mudanca > 0) {
        carrinho[index].qtd += mudanca;
    } else {
        removerItem(index);
        return;
    }
    salvarCarrinho();
    renderizarCarrinho();
    atualizarContador();
}

function removerItem(index) {
    carrinho.splice(index, 1);
    salvarCarrinho();
    renderizarCarrinho();
    atualizarContador();
}

function finalizarPedido() {
    if (carrinho.length === 0) {
        mostrarNotificacao("Ei, coloca algo no carrinho antes! 😅");
        return;
    }
    
    const total = document.getElementById('total-carrinho').innerText;
    alert(`🎉 Pedido Confirmado!\n\nValor Total: R$ ${total}\n\nA Arretado Tech agradece a preferência!`);
    
    carrinho = [];
    salvarCarrinho();
    atualizarContador();
    toggleCarrinho();
}

function setupBusca() {
    const inputBusca = document.getElementById('input-busca');
    if (!inputBusca) return;

    inputBusca.addEventListener('keyup', (e) => {
        const termo = e.target.value.toLowerCase();
        const produtos = document.querySelectorAll('.produto-card');

        produtos.forEach(produto => {
            const titulo = produto.querySelector('h3').innerText.toLowerCase();
            // Animação suave ao filtrar
            if (titulo.includes(termo)) {
                produto.style.display = 'block';
                setTimeout(() => produto.style.opacity = '1', 50);
            } else {
                produto.style.opacity = '0';
                setTimeout(() => produto.style.display = 'none', 300);
            }
        });
    });
}

function mostrarNotificacao(msg) {
    // Remove anterior se existir
    const anterior = document.querySelector('.notificacao-toast');
    if(anterior) anterior.remove();

    const notif = document.createElement('div');
    notif.className = 'notificacao-toast';
    notif.innerHTML = `<span>🔔</span> ${msg}`;
    document.body.appendChild(notif);

    setTimeout(() => { notif.classList.add('mostrar'); }, 100);
    setTimeout(() => {
        notif.classList.remove('mostrar');
        setTimeout(() => notif.remove(), 400);
    }, 3500);
}