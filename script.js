// Data for the bills table
const billsData = [
    {
        id: 1,
        description: 'Conta de Luz',
        icon: '💡',
        iconBg: '#fef9c3',
        category: 'Casa',
        value: 120.00,
        dueDate: '21/05/2024',
        dueDateNote: '(amanhã)',
        dueDateType: 'warning',
        paymentDate: null,
        paymentMethod: null,
        status: 'pending',
        receipt: null
    },
    {
        id: 2,
        description: 'Internet',
        icon: '🌐',
        iconBg: '#dbeafe',
        category: 'Serviços',
        value: 99.90,
        dueDate: '22/05/2024',
        dueDateNote: '(em 2 dias)',
        dueDateType: 'warning',
        paymentDate: null,
        paymentMethod: null,
        status: 'pending',
        receipt: null
    },
    {
        id: 3,
        description: 'Cartão de Crédito',
        icon: '💳',
        iconBg: '#f3e8ff',
        category: 'Cartão',
        value: 450.00,
        dueDate: '15/05/2024',
        dueDateNote: '(atrasado 5 dias)',
        dueDateType: 'danger',
        paymentDate: null,
        paymentMethod: null,
        status: 'overdue',
        receipt: null
    },
    {
        id: 4,
        description: 'Cartão de Água',
        icon: '💧',
        iconBg: '#cffafe',
        category: 'Casa',
        value: 80.00,
        dueDate: '18/05/2024',
        dueDateNote: '(atrasado 2 dias)',
        dueDateType: 'danger',
        paymentDate: null,
        paymentMethod: null,
        status: 'overdue',
        receipt: null
    },
    {
        id: 5,
        description: 'Faculdade',
        icon: '📶',
        iconBg: '#e0e7ff',
        category: 'Educação',
        value: 600.00,
        dueDate: '10/05/2024',
        dueDateNote: null,
        dueDateType: null,
        paymentDate: '10/05/2024',
        paymentMethod: 'Pix',
        status: 'paid',
        receipt: 'comprovante.pdf'
    },
    {
        id: 6,
        description: 'Plano de Saúde',
        icon: '➕',
        iconBg: '#dcfce7',
        category: 'Saúde',
        value: 350.00,
        dueDate: '05/05/2024',
        dueDateNote: null,
        dueDateType: null,
        paymentDate: '05/05/2024',
        paymentMethod: 'Cartão de Crédito',
        status: 'paid',
        receipt: 'comprovante.jpg'
    },
    {
        id: 7,
        description: 'Seguro do Carro',
        icon: '🚗',
        iconBg: '#fee2e2',
        category: 'Transporte',
        value: 210.00,
        dueDate: '01/05/2024',
        dueDateNote: null,
        dueDateType: null,
        paymentDate: '01/05/2024',
        paymentMethod: 'Pix',
        status: 'paid',
        receipt: 'comprovante.pdf'
    },
    {
        id: 8,
        description: 'Condomínio',
        icon: '🏠',
        iconBg: '#dbeafe',
        category: 'Casa',
        value: 400.00,
        dueDate: '30/04/2024',
        dueDateNote: null,
        dueDateType: null,
        paymentDate: '30/04/2024',
        paymentMethod: 'Boleto',
        status: 'paid',
        receipt: 'comprovante.pdf'
    },
    {
        id: 9,
        description: 'Netflix',
        icon: '🎬',
        iconBg: '#fee2e2',
        category: 'Entretenimento',
        value: 55.90,
        dueDate: '28/04/2024',
        dueDateNote: null,
        dueDateType: null,
        paymentDate: '28/04/2024',
        paymentMethod: 'Cartão de Crédito',
        status: 'paid',
        receipt: 'comprovante.jpg'
    },
    {
        id: 10,
        description: 'Spotify',
        icon: '🎵',
        iconBg: '#dcfce7',
        category: 'Entretenimento',
        value: 29.90,
        dueDate: '25/04/2024',
        dueDateNote: null,
        dueDateType: null,
        paymentDate: '25/04/2024',
        paymentMethod: 'Pix',
        status: 'paid',
        receipt: 'comprovante.jpg'
    }
];

// LocalStorage

const contasSalvas = localStorage.getItem("contas");

if (contasSalvas) {
    billsData.length = 0;
    billsData.push(...JSON.parse(contasSalvas));
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderTable(billsData);
    atualizarResumo();
    drawDonutChart();
    atualizarContadores();
    atualizarCategorias();
    atualizarAlertas();
    setupEventListeners();
});

// Render the table with data
function renderTable(data) {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';
    
    data.forEach(bill => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="description-cell">
                    <span class="description-icon" style="background: ${bill.iconBg}">${bill.icon}</span>
                    ${bill.description}
                </div>
            </td>
            <td>${bill.category}</td>
            <td>R$ ${Number(bill.value || 0).toFixed(2).replace('.', ',')}</td>
            <td>
                ${bill.dueDate}
                ${bill.dueDateNote ? `<span class="due-date-${bill.dueDateType}">${bill.dueDateNote}</span>` : ''}
            </td>
            <td>${bill.paymentDate ? `<span class="payment-date">${bill.paymentDate}</span>` : '-'}</td>
            <td>${bill.paymentMethod || '-'}</td>
            <td>
                <span class="status-badge status-${bill.status}">
                    ${getStatusText(bill.status)}
                </span>
            </td>
            <td>
                ${bill.receipt ? `
                    <a href="#" class="receipt-link">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                        </svg>
                        ${bill.receipt}
                    </a>
                ` : '-'}
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" data-id="${bill.id}" title="Editar">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="action-btn delete" data-id="${bill.id}" title="Excluir">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
const deleteBtn = row.querySelector(".delete");
const editBtn = row.querySelector(".edit");

if(editBtn){

    editBtn.addEventListener("click", () => {

        const id = Number(editBtn.dataset.id);

        const conta = billsData.find(
            c => c.id === id
        );

        if(!conta) return;

        document.getElementById("descricao").value =
            conta.description;

        document.getElementById("categoria").value =
            conta.category;

        document.getElementById("valor").value =
            conta.value;

        document.getElementById("vencimento").value =
            conta.dueDate;

        document.getElementById("status").value =
            conta.status;

        modalConta.style.display = "flex";

        modalConta.dataset.editando = id;

    });

}

if(deleteBtn){

    deleteBtn.addEventListener("click", () => {

        const id = Number(deleteBtn.dataset.id);

        const confirmar = confirm(
            "Deseja realmente excluir esta conta?"
        );

        if(!confirmar) return;

        const index = billsData.findIndex(
            conta => conta.id === id
        );

        if(index !== -1){

            billsData.splice(index, 1);

            localStorage.setItem(
                "contas",
                JSON.stringify(billsData)
            );

            renderTable(billsData);
            atualizarResumo();
            drawDonutChart();
            atualizarContadores();
            atualizarCategorias();
            atualizarAlertas();

        }

    });

}
    });
}

// Get status text in Portuguese
function getStatusText(status) {
    const statusMap = {
        'pending': 'Pendente',
        'paid': 'Paga',
        'overdue': 'Atrasada'
    };
    return statusMap[status] || status;
}

// Draw the donut chart
function drawDonutChart() {

    const canvas = document.getElementById('donutChart');

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const pago = billsData
        .filter(c => c.status === "paid")
        .reduce((soma, c) => soma + Number(c.value || 0), 0);

    const pendente = billsData
        .filter(c => c.status === "pending")
        .reduce((soma, c) => soma + Number(c.value || 0), 0);

    const atrasado = billsData
        .filter(c => c.status === "overdue")
        .reduce((soma, c) => soma + Number(c.value || 0), 0);

    const total = pago + pendente + atrasado;
document.getElementById("graficoTotal").textContent =
    formatCurrency(total);

const percentualPago =
    total > 0
        ? ((pago / total) * 100).toFixed(0)
        : 0;

const percentualPendente =
    total > 0
        ? ((pendente / total) * 100).toFixed(0)
        : 0;

const percentualAtrasado =
    total > 0
        ? ((atrasado / total) * 100).toFixed(0)
        : 0;

document.getElementById("graficoPago").textContent =
    `${formatCurrency(pago)} (${percentualPago}%)`;

document.getElementById("graficoPendente").textContent =
    `${formatCurrency(pendente)} (${percentualPendente}%)`;

document.getElementById("graficoAtrasado").textContent =
    `${formatCurrency(atrasado)} (${percentualAtrasado}%)`;
    if (total === 0) return;

    const data = [
        { value: pago, color: '#22c55e' },
        { value: pendente, color: '#eab308' },
        { value: atrasado, color: '#ef4444' }
    ];

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 75;
    const lineWidth = 25;

    let startAngle = -Math.PI / 2;

    data.forEach(segment => {

        const sliceAngle =
            (segment.value / total) *
            (Math.PI * 2);

        ctx.beginPath();

        ctx.arc(
            centerX,
            centerY,
            radius,
            startAngle,
            startAngle + sliceAngle
        );

        ctx.strokeStyle = segment.color;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';

        ctx.stroke();

        startAngle += sliceAngle;

    });

}

// Setup event listeners
function setupEventListeners() {
    // Tab filtering
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterTable(filter);
        });
    });
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filtered = billsData.filter(bill => 
                bill.description.toLowerCase().includes(searchTerm) ||
                bill.category.toLowerCase().includes(searchTerm)
            );
            renderTable(filtered);
        });
    }
    
    // Category filter
    const categorySelect = document.querySelector('.select-category');
    if (categorySelect) {
        categorySelect.addEventListener('change', function() {
            const category = this.value;
            if (category === 'Todas as categorias') {
                renderTable(billsData);
            } else {
                const filtered = billsData.filter(bill => bill.category === category);
                renderTable(filtered);
            }
        });
    }
    
    // Theme toggle
    const themeBtn = document.querySelector('.theme-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
        });
    }
}

// Filter table by status
function filterTable(filter) {
    let filtered;
    
    switch(filter) {
        case 'pending':
            filtered = billsData.filter(bill => bill.status === 'pending');
            break;
        case 'overdue':
            filtered = billsData.filter(bill => bill.status === 'overdue');
            break;
        case 'paid':
            filtered = billsData.filter(bill => bill.status === 'paid');
            break;
        default:
            filtered = billsData;
    }
    
    renderTable(filtered);
    updateTableInfo(filtered.length);
}

// Update table info text
function updateTableInfo(count) {
    const tableInfo = document.querySelector('.table-info');
    if (tableInfo) {
        tableInfo.textContent = `Mostrando 1 a ${count} de ${count} contas`;
    }
}

// Format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Modal Nova Conta
const btnNovaConta = document.getElementById("novaContaBtn");
const modalConta = document.getElementById("modalConta");
const fecharModal = document.getElementById("fecharModal");

if(btnNovaConta){
    btnNovaConta.addEventListener("click", () => {
        modalConta.style.display = "flex";
    });
}

if(fecharModal){
    fecharModal.addEventListener("click", () => {
        modalConta.style.display = "none";
    });
}

// Fechar clicando fora
window.addEventListener("click", (e) => {
    if(e.target === modalConta){
        modalConta.style.display = "none";
    }
});

// Salvar nova conta

const salvarConta = document.getElementById("salvarConta");

if (salvarConta) {

    salvarConta.addEventListener("click", () => {

        const descricao = document.getElementById("descricao").value;
        const categoria = document.getElementById("categoria").value;
        const valor = Number(document.getElementById("valor").value);
        const vencimento = document.getElementById("vencimento").value;
        const status = document.getElementById("status").value;

        if (!descricao || !valor || !vencimento) {
            alert("Preencha todos os campos.");
            return;
        }

        const novaConta = {

            id: Date.now(),

            description: descricao,

            icon: categoria === "Casa" ? "🏠" :
      categoria === "Serviços" ? "🌐" :
      categoria === "Cartão" ? "💳" :
      categoria === "Educação" ? "📶" :
      categoria === "Saúde" ? "➕" :
      categoria === "Transporte" ? "🚗" :
      categoria === "Entretenimento" ? "🎬" :
      "📄",

iconBg: categoria === "Casa" ? "#dbeafe" :
        categoria === "Serviços" ? "#dbeafe" :
        categoria === "Cartão" ? "#f3e8ff" :
        categoria === "Educação" ? "#e0e7ff" :
        categoria === "Saúde" ? "#dcfce7" :
        categoria === "Transporte" ? "#fee2e2" :
        categoria === "Entretenimento" ? "#fee2e2" :
        "#dbeafe",

            category: categoria,

            value: valor,

            dueDate: vencimento,

            dueDateNote: "",

            dueDateType: "",

            paymentDate: null,

            paymentMethod: null,

            status: status,

            receipt: null

        };

        const editandoId = modalConta.dataset.editando;

if(editandoId){

    const index = billsData.findIndex(
        conta => conta.id === Number(editandoId)
    );

    if(index !== -1){
        billsData[index] = {
            ...billsData[index],
            ...novaConta,
            id: Number(editandoId)
        };
    }

    delete modalConta.dataset.editando;

} else {

    billsData.push(novaConta);

}

localStorage.setItem(
    "contas",
    JSON.stringify(billsData)
);

renderTable(billsData);
atualizarResumo();
drawDonutChart();
atualizarContadores();
atualizarCategorias();
atualizarAlertas();

modalConta.style.display = "none";

        document.getElementById("descricao").value = "";
        document.getElementById("valor").value = "";
        document.getElementById("vencimento").value = "";

    });

}
function atualizarContadores() {

    const total =
        billsData.length;

    const pendentes =
        billsData.filter(
            c => c.status === "pending"
        ).length;

    const atrasadas =
        billsData.filter(
            c => c.status === "overdue"
        ).length;

    const pagas =
        billsData.filter(
            c => c.status === "paid"
        ).length;

    document.getElementById("tabTodas").textContent =
        `Todas (${total})`;

    document.getElementById("tabPendentes").textContent =
        `Pendentes (${pendentes})`;

    document.getElementById("tabAtrasadas").textContent =
        `Atrasadas (${atrasadas})`;

    document.getElementById("tabPagas").textContent =
        `Pagas (${pagas})`;
}

function atualizarCategorias() {

    const lista =
        document.getElementById("listaCategorias");

    if (!lista) return;

    lista.innerHTML = "";

    const categorias = {};

    billsData.forEach(conta => {

        if (!categorias[conta.category]) {
            categorias[conta.category] = 0;
        }

        categorias[conta.category] +=
            Number(conta.value || 0);

    });

    const valores =
        Object.values(categorias);

    if (valores.length === 0) return;

    const maiorValor =
        Math.max(...valores);

    Object.entries(categorias)
        .forEach(([nome, valor]) => {

            const percentual =
                (valor / maiorValor) * 100;

            lista.innerHTML += `
                <div class="category-item">
                    <span class="category-name">${nome}</span>

                    <div class="category-bar">
                        <div
                            class="bar-fill bar-blue"
                            style="width:${percentual}%">
                        </div>
                    </div>

                    <span class="category-value">
                        ${formatCurrency(valor)}
                    </span>
                </div>
            `;
        });

}

function atualizarResumo() {

    const total = billsData.reduce(
        (soma, conta) => soma + Number(conta.value || 0),
        0
    );

    const pago = billsData
        .filter(c => c.status === "paid")
        .reduce(
            (soma, conta) => soma + Number(conta.value || 0),
            0
        );

    const pendente = billsData
        .filter(c => c.status === "pending")
        .reduce(
            (soma, conta) => soma + Number(conta.value || 0),
            0
        );

    const atrasado = billsData
        .filter(c => c.status === "overdue")
        .reduce(
            (soma, conta) => soma + Number(conta.value || 0),
            0
        );

    document.getElementById("totalMes").textContent =
        formatCurrency(total);

    document.getElementById("totalPago").textContent =
        formatCurrency(pago);

    document.getElementById("totalPendente").textContent =
        formatCurrency(pendente);

    document.getElementById("totalAtrasado").textContent =
        formatCurrency(atrasado);

    document.getElementById("totalContas").textContent =
        `${billsData.length} contas`;
}

function atualizarAlertas() {

    const lista =
        document.getElementById("listaAlertas");

    if (!lista) return;

    lista.innerHTML = "";

    const alertas = billsData.filter(
        conta =>
            conta.status === "pending" ||
            conta.status === "overdue"
    );

    alertas.forEach(conta => {

        const classe =
            conta.status === "overdue"
                ? "badge-red"
                : "badge-yellow";

        const texto =
            conta.status === "overdue"
                ? "Atrasada"
                : "Pendente";

        lista.innerHTML += `
            <div class="alert-item">
                <div class="alert-content">
                    <span class="alert-title">
                        ${conta.description}
                    </span>

                    <span class="alert-date">
                        Vencimento: ${conta.dueDate}
                    </span>
                </div>

                <span class="alert-badge ${classe}">
                    ${texto}
                </span>
            </div>
        `;
    });

}
