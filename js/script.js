const products = [
    {
        id: 1,
        title: "Iphone 13 Pro Max",
        price: 3500,
        isExchange: false,
        isSale: true,
        image: "https://placehold.co/300x300/e0e0e0/333?text=iPhone+13",
        location: "São Paulo, SP",
        condition: "Usado",
        delivery: ["hands", "carrier"],
        description: "iPhone 13 Pro Max em ótimo estado, bateria 90%. Acompanha caixa e carregador."
    },
    {
        id: 2,
        title: "Bicicleta Caloi Aro 29",
        price: 0,
        isExchange: true,
        isSale: false,
        image: "https://placehold.co/300x300/e0e0e0/333?text=Bike",
        location: "Rio de Janeiro, RJ",
        condition: "Usado",
        delivery: ["hands"],
        description: "Troco por notebook ou celular. Bicicleta com pouco uso."
    },
    {
        id: 3,
        title: "Tênis Nike Air Jordan",
        price: 800,
        isExchange: true,
        isSale: true,
        image: "https://placehold.co/300x300/e0e0e0/333?text=Tenis",
        location: "Curitiba, PR",
        condition: "Novo",
        delivery: ["carrier"],
        description: "Tênis novo na caixa, nunca usado. Vendo ou troco por algo do meu interesse."
    },
    {
        id: 4,
        title: "Violão Yamaha C40",
        price: 500,
        isExchange: false,
        isSale: true,
        image: "https://placehold.co/300x300/e0e0e0/333?text=Violao",
        location: "Belo Horizonte, MG",
        condition: "Usado",
        delivery: ["hands", "carrier"],
        description: "Violão clássico, ótimo para iniciantes. Cordas novas."
    },
    {
        id: 5,
        title: "PlayStation 5",
        price: 0,
        isExchange: true,
        isSale: false,
        image: "https://placehold.co/300x300/e0e0e0/333?text=PS5",
        location: "Porto Alegre, RS",
        condition: "Usado",
        delivery: ["hands"],
        description: "Troco por PC Gamer equivalente. Console impecável."
    },
    {
        id: 6,
        title: "Camisa Flamengo 2023",
        price: 150,
        isExchange: false,
        isSale: true,
        image: "https://placehold.co/300x300/e0e0e0/333?text=Camisa",
        location: "Rio de Janeiro, RJ",
        condition: "Novo",
        delivery: ["carrier"],
        description: "Camisa oficial, tamanho G. Com etiquetas."
    }
];

// Match & Chat State
let mySelectedProductId = null;
let matchQueue = [];
let currentMatchIndex = 0;
let chats = []; // { id, partnerName, partnerImage, messages: [{text, sender: 'me'|'partner', time}] }

// Auth State
let currentUser = null; // { name, avatar, email }

function init() {
    renderProducts(products);
    setupEventListeners();
    checkLoginState();
}

function checkLoginState() {
    const navProfile = document.getElementById('nav-profile');
    const navChat = document.getElementById('nav-chat');
    const navLogin = document.getElementById('nav-login');
    
    if (currentUser) {
        navProfile.style.display = 'block';
        navChat.style.display = 'block';
        navLogin.style.display = 'none';
    } else {
        navProfile.style.display = 'none';
        navChat.style.display = 'none';
        navLogin.style.display = 'block';
    }
}

function renderProducts(productsToRender) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openProductModal(product);

        const priceTag = product.isSale ? `R$ ${product.price.toFixed(2)}` : 'Apenas Troca';
        const typeTag = product.isExchange ? '<span class="tag tag-exchange">Troca</span>' : '';
        const saleTag = product.isSale ? '<span class="tag tag-sale">Venda</span>' : '';

        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">${priceTag}</div>
                <div class="product-tags">
                    ${saleTag}
                    ${typeTag}
                </div>
                <div class="product-meta" style="margin-top: 0.5rem;">
                    <span>${product.location}</span>
                    <span>${product.condition}</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterProducts(type, event) {
    let filtered = products;
    if (type === 'sale') {
        filtered = products.filter(p => p.isSale);
    } else if (type === 'exchange') {
        filtered = products.filter(p => p.isExchange);
    }
    
    // Update active button state
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    renderProducts(filtered);
}

function openProductModal(product) {
    const modal = document.getElementById('product-modal');
    const content = document.getElementById('modal-product-details');
    
    const deliveryText = product.delivery.map(d => 
        d === 'hands' ? 'Entrega em mãos' : 'Transportadora'
    ).join(' | ');

    content.innerHTML = `
        <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
            <img src="${product.image}" style="max-width: 100%; width: 300px; height: 300px; object-fit: cover; border-radius: 8px;">
            <div style="flex: 1; min-width: 300px;">
                <h2>${product.title}</h2>
                <h3 style="color: var(--primary-color);">${product.isSale ? `R$ ${product.price.toFixed(2)}` : 'Apenas Troca'}</h3>
                <p><strong>Localização:</strong> ${product.location}</p>
                <p><strong>Condição:</strong> ${product.condition}</p>
                <p><strong>Entrega:</strong> ${deliveryText}</p>
                <p>${product.description}</p>
                <button class="btn-primary" onclick="handleInterest()">Tenho Interesse</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

function handleInterest() {
    if (!currentUser) {
        alert("Você precisa entrar para demonstrar interesse!");
        closeProductModal();
        openLoginModal();
    } else {
        alert('Interesse enviado! O vendedor entrará em contato.');
    }
}

function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
}

function openPostModal() {
    if (!currentUser) {
        alert("Você precisa entrar para anunciar!");
        openLoginModal();
        return;
    }
    document.getElementById('post-modal').style.display = 'flex';
}

function closePostModal() {
    document.getElementById('post-modal').style.display = 'none';
}

function openProfile() {
    const modal = document.getElementById('profile-modal');
    const list = document.getElementById('profile-products-list');
    
    const myProducts = products.filter(p => p.location === "Minha Localização");
    
    if (myProducts.length === 0) {
        list.innerHTML = '<p style="text-align:center; color: #666;">Você ainda não tem anúncios.</p>';
    } else {
        list.innerHTML = '';
        myProducts.forEach(product => {
            const item = document.createElement('div');
            item.style.cssText = 'display: flex; gap: 1rem; align-items: center; border: 1px solid #eee; padding: 0.5rem; border-radius: 4px;';
            item.innerHTML = `
                <img src="${product.image}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
                <div style="flex: 1;">
                    <strong>${product.title}</strong>
                    <div>${product.isSale ? `R$ ${product.price.toFixed(2)}` : 'Troca'}</div>
                </div>
                <button style="color: red; border: none; background: none; cursor: pointer;" onclick="deleteProduct(${product.id})"><i class="fas fa-trash"></i></button>
            `;
            list.appendChild(item);
        });
    }
    
    modal.style.display = 'flex';
}

function closeProfileModal() {
    document.getElementById('profile-modal').style.display = 'none';
}

function deleteProduct(id) {
    if(confirm('Tem certeza que deseja excluir este anúncio?')) {
        const index = products.findIndex(p => p.id === id);
        if (index > -1) {
            products.splice(index, 1);
            openProfile(); // Re-render profile list
            renderProducts(products); // Re-render main grid
        }
    }
}

// --- LOGIN LOGIC ---

function openLoginModal() {
    document.getElementById('login-modal').style.display = 'flex';
}

function closeLoginModal() {
    document.getElementById('login-modal').style.display = 'none';
}

function toggleEmailLogin() {
    const form = document.getElementById('email-login-form');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function login(provider) {
    // Simulating login process
    let name = "Usuário Teste";
    
    if (provider === 'facebook') name = "Usuário Facebook";
    if (provider === 'google') name = "Usuário Google";
    if (provider === 'email') name = "Usuário E-mail";

    currentUser = {
        name: name,
        email: "usuario@teste.com",
        avatar: "https://placehold.co/100x100/f05b78/fff?text=" + name.charAt(0)
    };

    alert(`Bem-vindo, ${name}! Login realizado com sucesso.`);
    closeLoginModal();
    checkLoginState();
    
    // Update profile modal user info if needed
    // In a real app we would update DOM elements here
}


// --- MATCH LOGIC ---

function startMatchFlow() {
    if (!currentUser) {
        alert("Você precisa entrar para usar o Match!");
        openLoginModal();
        return;
    }

    const myProducts = products.filter(p => p.location === "Minha Localização");
    
    if (myProducts.length === 0) {
        alert("Você precisa anunciar um produto primeiro para fazer trocas!");
        openPostModal();
        return;
    }

    // Populate selection modal
    const container = document.getElementById('my-products-selection');
    container.innerHTML = '';
    myProducts.forEach(p => {
        const item = document.createElement('div');
        item.className = 'delivery-option'; // Reusing style
        item.style.padding = '1rem';
        item.onclick = () => selectMyProductForMatch(p.id);
        item.innerHTML = `
            <img src="${p.image}" style="width: 50px; height: 50px; border-radius: 4px; object-fit: cover;">
            <div style="margin-left: 1rem;">
                <strong>${p.title}</strong>
            </div>
        `;
        container.appendChild(item);
    });

    document.getElementById('match-selection-modal').style.display = 'flex';
}

function closeMatchSelectionModal() {
    document.getElementById('match-selection-modal').style.display = 'none';
}

function selectMyProductForMatch(id) {
    mySelectedProductId = id;
    closeMatchSelectionModal();
    
    // Filter potential matches (exclude my own products)
    matchQueue = products.filter(p => p.location !== "Minha Localização");
    currentMatchIndex = 0;
    
    openMatchGameModal();
}

function openMatchGameModal() {
    const modal = document.getElementById('match-game-modal');
    modal.style.display = 'block'; // Block to cover full screen effectively
    renderMatchCard();
}

function closeMatchGameModal() {
    document.getElementById('match-game-modal').style.display = 'none';
}

function renderMatchCard() {
    const container = document.getElementById('match-card-container');
    const noMore = document.querySelector('.no-more-matches');
    
    // Clean up previous cards
    const existingCards = container.querySelectorAll('.match-card');
    existingCards.forEach(c => c.remove());

    if (currentMatchIndex >= matchQueue.length) {
        noMore.style.display = 'block';
        return;
    }

    noMore.style.display = 'none';
    const product = matchQueue[currentMatchIndex];
    
    const card = document.createElement('div');
    card.className = 'match-card';
    card.style.backgroundImage = `url('${product.image}')`;
    card.innerHTML = `
        <div class="match-card-content">
            <h2 style="margin: 0;">${product.title}</h2>
            <p style="font-size: 1.2rem; margin: 0.5rem 0;">${product.location}</p>
            <p>${product.description}</p>
        </div>
    `;
    
    container.appendChild(card);
}

function handleSwipe(direction) {
    const container = document.getElementById('match-card-container');
    const card = container.querySelector('.match-card');
    
    if (!card) return;

    // Visual animation
    const xMove = direction === 'left' ? -200 : 200;
    const rotate = direction === 'left' ? -20 : 20;
    
    card.style.transform = `translate(${xMove}px, 0) rotate(${rotate}deg)`;
    card.style.opacity = '0';

    setTimeout(() => {
        if (direction === 'right') {
            // Check for match (Simulation: 50% chance or always match for demo)
            // Let's say we always match for demo purposes if it's an exchange item
            const currentProduct = matchQueue[currentMatchIndex];
            if (currentProduct.isExchange) {
                triggerMatch(currentProduct);
            }
        }
        
        currentMatchIndex++;
        renderMatchCard();
    }, 300);
}

function triggerMatch(otherProduct) {
    const modal = document.getElementById('match-success-modal');
    const myProduct = products.find(p => p.id === mySelectedProductId);
    
    document.getElementById('match-my-item').style.backgroundImage = `url('${myProduct.image}')`;
    document.getElementById('match-other-item').style.backgroundImage = `url('${otherProduct.image}')`;
    
    modal.style.display = 'flex';
    
    // Create chat entry if not exists
    const chatId = mySelectedProductId + '-' + otherProduct.id;
    const existingChat = chats.find(c => c.id === chatId);
    
    if (!existingChat) {
        chats.push({
            id: chatId,
            partnerName: "Dono do " + otherProduct.title,
            partnerImage: otherProduct.image,
            messages: [],
            lastMessage: "It's a Match!",
            timestamp: new Date()
        });
    }
}

function closeMatchSuccessModal() {
    document.getElementById('match-success-modal').style.display = 'none';
}

// --- CHAT LOGIC ---

function openChatFromMatch() {
    closeMatchSuccessModal();
    closeMatchGameModal();
    openChatList();
    
    // Open the latest chat
    const latestChat = chats[chats.length - 1];
    if (latestChat) {
        openChatConversation(latestChat.id);
    }
}

function openChatList() {
    const modal = document.getElementById('chat-list-modal');
    const list = document.getElementById('chat-list');
    
    if (chats.length === 0) {
        list.innerHTML = '<p style="text-align:center; color: #666; margin-top: 2rem;">Você ainda não tem conversas. Dê Match para começar!</p>';
    } else {
        list.innerHTML = '';
        chats.forEach(chat => {
            const item = document.createElement('div');
            item.className = 'chat-item';
            item.onclick = () => openChatConversation(chat.id);
            item.innerHTML = `
                <div class="chat-avatar" style="background-image: url('${chat.partnerImage}')"></div>
                <div class="chat-preview">
                    <div class="chat-name">${chat.partnerName}</div>
                    <div class="chat-last-message">${chat.lastMessage}</div>
                </div>
            `;
            list.appendChild(item);
        });
    }
    
    modal.style.display = 'flex';
}

function closeChatListModal() {
    document.getElementById('chat-list-modal').style.display = 'none';
}

let currentChatId = null;

function openChatConversation(chatId) {
    currentChatId = chatId;
    const chat = chats.find(c => c.id === chatId);
    if (!chat) return;
    
    document.getElementById('chat-partner-name').textContent = chat.partnerName;
    const messagesContainer = document.getElementById('chat-messages');
    messagesContainer.innerHTML = '';
    
    chat.messages.forEach(msg => {
        appendMessageToView(msg.text, msg.sender);
    });
    
    document.getElementById('chat-list-modal').style.display = 'none'; // Hide list
    document.getElementById('chat-conversation-modal').style.display = 'flex'; // Show conversation
}

function closeChatConversationModal() {
    document.getElementById('chat-conversation-modal').style.display = 'none';
}

function backToChatList() {
    closeChatConversationModal();
    openChatList();
}

function sendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value.trim();
    if (!text) return;
    
    const chat = chats.find(c => c.id === currentChatId);
    if (chat) {
        // Add my message
        chat.messages.push({ text: text, sender: 'me', time: new Date() });
        chat.lastMessage = text;
        appendMessageToView(text, 'me');
        input.value = '';
        
        // Simulate reply
        setTimeout(() => {
            const replies = ["Olá!", "Tenho interesse!", "Aceita troca?", "Disponível?", "Gostei do seu item!"];
            const randomReply = replies[Math.floor(Math.random() * replies.length)];
            
            chat.messages.push({ text: randomReply, sender: 'partner', time: new Date() });
            chat.lastMessage = randomReply;
            if (currentChatId === chat.id) {
                appendMessageToView(randomReply, 'partner');
            }
        }, 1500);
    }
}

function appendMessageToView(text, sender) {
    const container = document.getElementById('chat-messages');
    const bubble = document.createElement('div');
    bubble.className = `message-bubble ${sender === 'me' ? 'message-sent' : 'message-received'}`;
    bubble.textContent = text;
    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
}

function setupEventListeners() {
    // Close modals when clicking outside
    window.onclick = function(event) {
        if (event.target.className === 'modal') {
            event.target.style.display = "none";
        }
    }

    // Enter key to send message
    document.getElementById('message-input').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Post form submission
    document.getElementById('post-form').onsubmit = function(e) {
        e.preventDefault();
        
        const title = document.getElementById('title').value;
        const price = parseFloat(document.getElementById('price').value) || 0;
        const description = document.getElementById('description').value;
        
        // Handle checkboxes for type
        const typeCheckboxes = document.querySelectorAll('input[name="type"]:checked');
        let isSale = false;
        let isExchange = false;
        typeCheckboxes.forEach(cb => {
            if (cb.value === 'sale') isSale = true;
            if (cb.value === 'exchange') isExchange = true;
        });

        // Handle checkboxes for delivery
        const deliveryCheckboxes = document.querySelectorAll('input[name="delivery"]:checked');
        const delivery = [];
        deliveryCheckboxes.forEach(cb => {
            delivery.push(cb.value);
        });

        const newProduct = {
            id: Date.now(), // Use timestamp for unique ID
            title: title,
            price: price,
            isExchange: isExchange,
            isSale: isSale,
            image: "https://placehold.co/300x300/e0e0e0/333?text=" + encodeURIComponent(title),
            location: "Minha Localização",
            condition: "Usado", 
            delivery: delivery,
            description: description
        };

        products.unshift(newProduct); // Add to beginning
        
        // Reset to "All" view
        document.querySelector('.filter-btn').click();
        
        alert('Produto cadastrado com sucesso!');
        closePostModal();
        e.target.reset();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
