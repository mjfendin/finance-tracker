// Global Variables
let currentUser = null;
let transactions = [];
let categories = [];
let chart = null;

// Default Categories
const defaultCategories = {
    income: [
        { name: 'Gaji', emoji: '💼', type: 'income' },
        { name: 'Bonus', emoji: '🎁', type: 'income' },
        { name: 'Investasi', emoji: '📈', type: 'income' },
        { name: 'Lainnya', emoji: '💵', type: 'income' }
    ],
    expense: [
        { name: 'Makanan', emoji: '🍔', type: 'expense' },
        { name: 'Transport', emoji: '🚗', type: 'expense' },
        { name: 'Belanja', emoji: '🛒', type: 'expense' },
        { name: 'Tagihan', emoji: '📱', type: 'expense' },
        { name: 'Hiburan', emoji: '🎮', type: 'expense' },
        { name: 'Kesehatan', emoji: '💊', type: 'expense' },
        { name: 'Pendidikan', emoji: '📚', type: 'expense' },
        { name: 'Lain-lain', emoji: '📦', type: 'expense' }
    ]
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkLogin();
    initDemoUser();
});

// Demo User
function initDemoUser() {
    const users = JSON.parse(localStorage.getItem('users')) || {};
    if (!users['demo']) {
        users['demo'] = {
            username: 'demo',
            password: 'demo',
            fullname: 'Demo User',
            joinDate: new Date().toISOString()
        };
        localStorage.setItem('users', JSON.stringify(users));
    }
}

// Login System
function switchLoginTab(tab) {
    const tabs = document.querySelectorAll('.login-tab');
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'login') {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
        tabs[0].classList.add('active');
    } else {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
        tabs[1].classList.add('active');
    }
}

function login() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!username || !password) {
        alert('Masukkan username dan password!');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || {};
    const user = users[username];

    if (!user || user.password !== password) {
        alert('Username atau password salah!');
        return;
    }

    currentUser = username;
    localStorage.setItem('currentUser', username);
    showMainApp();
}

function register() {
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    const fullname = document.getElementById('regFullname').value.trim();

    if (!username || !password || !fullname) {
        alert('Lengkapi semua field!');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || {};
    
    if (users[username]) {
        alert('Username sudah digunakan!');
        return;
    }

    users[username] = {
        username: username,
        password: password,
        fullname: fullname,
        joinDate: new Date().toISOString()
    };

    localStorage.setItem('users', JSON.stringify(users));
    alert('Registrasi berhasil! Silakan login.');
    switchLoginTab('login');
}

function logout() {
    if (confirm('Yakin ingin logout?')) {
        localStorage.removeItem('currentUser');
        currentUser = null;
        document.getElementById('loginScreen').style.display = 'flex';
        document.getElementById('mainApp').style.display = 'none';
    }
}

function checkLogin() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = savedUser;
        showMainApp();
    }
}

function showMainApp() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
    
    const users = JSON.parse(localStorage.getItem('users')) || {};
    const user = users[currentUser];
    document.getElementById('userName').textContent = user.fullname;
    
    loadUserData();
    updateCategorySelect();
    updateSummary();
    populateMonthFilter();
    populateCategoryFilter();
    displayTransactions();
    displayCustomCategories();
    
    document.getElementById('date').valueAsDate = new Date();
}

// Data Management
function loadUserData() {
    const key = `transactions_${currentUser}`;
    transactions = JSON.parse(localStorage.getItem(key)) || [];
    
    const catKey = `categories_${currentUser}`;
    const savedCat = JSON.parse(localStorage.getItem(catKey)) || [];
    categories = [...defaultCategories.income, ...defaultCategories.expense, ...savedCat];
}

function saveUserData() {
    const key = `transactions_${currentUser}`;
    localStorage.setItem(key, JSON.stringify(transactions));
}

function saveCategories() {
    const customCat = categories.filter(c => 
        !defaultCategories.income.some(d => d.name === c.name) &&
        !defaultCategories.expense.some(d => d.name === c.name)
    );
    const key = `categories_${currentUser}`;
    localStorage.setItem(key, JSON.stringify(customCat));
}

// Tab Management
function switchTab(tab) {
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.style.display = 'none');
    
    const tabMap = {
        'add': 0,
        'history': 1,
        'chart': 2,
        'category': 3
    };
    
    tabs[tabMap[tab]].classList.add('active');
    document.getElementById(tab + 'Tab').style.display = 'block';
    
    if (tab === 'chart') {
        // Update multiple charts
        setTimeout(() => updateCharts(), 100);
    }
}

// Transaction Management
function addTransaction(type) {
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value;
    const date = document.getElementById('date').value;

    if (!amount || amount <= 0) {
        alert('Masukkan jumlah yang valid!');
        return;
    }

    if (!category) {
        alert('Pilih kategori!');
        return;
    }

    if (!date) {
        alert('Pilih tanggal!');
        return;
    }

    const transaction = {
        id: Date.now(),
        type: type,
        amount: amount,
        category: category,
        description: description || '-',
        date: date,
        timestamp: new Date().toISOString()
    };

    transactions.unshift(transaction);
    saveUserData();

    // Reset form
    document.getElementById('amount').value = '';
    document.getElementById('category').value = '';
    document.getElementById('description').value = '';
    document.getElementById('date').valueAsDate = new Date();

    // Auto refresh semua data (realtime)
    updateSummary();
    populateMonthFilter();
    populateCategoryFilter();
    displayTransactions(); // Auto refresh riwayat
    
    alert(`${type === 'income' ? 'Pemasukan' : 'Pengeluaran'} berhasil ditambahkan!`);
}

function deleteTransaction(id) {
    if (confirm('Hapus transaksi ini?')) {
        transactions = transactions.filter(t => t.id !== id);
        saveUserData();
        updateSummary();
        displayTransactions();
    }
}

function updateSummary() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expense;

    document.getElementById('totalIncome').textContent = formatCurrency(income);
    document.getElementById('totalExpense').textContent = formatCurrency(expense);
    document.getElementById('totalBalance').textContent = formatCurrency(balance);
    
    // Check balance alert
    checkBalanceAlert();
}

function displayTransactions() {
    const filterMonth = document.getElementById('filterMonth');
    const filterCategory = document.getElementById('filterCategory');
    
    // Check if elements exist
    if (!filterMonth || !filterCategory) {
        console.log('Filter elements not found yet');
        return;
    }

    const filterMonthValue = filterMonth.value;
    const filterCategoryValue = filterCategory.value;

    let filtered = transactions;

    if (filterMonthValue !== 'all') {
        filtered = filtered.filter(t => t.date.startsWith(filterMonthValue));
    }

    if (filterCategoryValue !== 'all') {
        filtered = filtered.filter(t => t.category === filterCategoryValue);
    }

    // Pisahkan pemasukan dan pengeluaran
    const incomeTransactions = filtered.filter(t => t.type === 'income');
    const expenseTransactions = filtered.filter(t => t.type === 'expense');

    // Update count
    const incomeCountEl = document.getElementById('incomeCount');
    const expenseCountEl = document.getElementById('expenseCount');
    
    if (incomeCountEl) incomeCountEl.textContent = `${incomeTransactions.length} transaksi`;
    if (expenseCountEl) expenseCountEl.textContent = `${expenseTransactions.length} transaksi`;

    // Display Pemasukan
    const incomeListEl = document.getElementById('incomeList');
    if (incomeListEl) {
        if (incomeTransactions.length === 0) {
            incomeListEl.innerHTML = `
                <div style="padding: 40px 20px; text-align: center; color: #9ca3af;">
                    <div style="font-size: 48px; margin-bottom: 10px; opacity: 0.5;">📭</div>
                    <div style="font-size: 14px; font-weight: 500;">Belum ada pemasukan</div>
                </div>
            `;
        } else {
            incomeListEl.innerHTML = incomeTransactions.map(t => {
                const cat = categories.find(c => c.name === t.category);
                const emoji = cat ? cat.emoji : '📝';
                
                return `
                    <div style="background: #f0fdf4; padding: 15px; border-radius: 12px; margin-bottom: 12px; border-left: 4px solid #059669; transition: all 0.3s; cursor: pointer;" onmouseover="this.style.transform='translateX(5px)'; this.style.boxShadow='0 4px 12px rgba(5, 150, 105, 0.15)'" onmouseout="this.style.transform='translateX(0)'; this.style.boxShadow='none'">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                            <div style="flex: 1;">
                                <div style="font-weight: 700; color: #065f46; font-size: 15px; margin-bottom: 4px;">${emoji} ${t.category}</div>
                                <div style="font-size: 13px; color: #6b7280; margin-bottom: 6px;">${t.description}</div>
                                <div style="font-size: 11px; color: #9ca3af; display: flex; align-items: center; gap: 4px;">
                                    <span>📅</span> ${formatDate(t.date)}
                                </div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 18px; font-weight: 800; color: #059669; margin-bottom: 4px;">+ ${formatCurrency(t.amount)}</div>
                                <button onclick="deleteTransaction(${t.id}); event.stopPropagation();" style="background: #fee2e2; border: none; padding: 4px 8px; border-radius: 6px; cursor: pointer; font-size: 12px; transition: all 0.2s;" onmouseover="this.style.background='#fecaca'" onmouseout="this.style.background='#fee2e2'">🗑️</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }

    // Display Pengeluaran
    const expenseListEl = document.getElementById('expenseList');
    if (expenseListEl) {
        if (expenseTransactions.length === 0) {
            expenseListEl.innerHTML = `
                <div style="padding: : 40px 20px; text-align: center; color: #9ca3af;">
                    <div style="font-size: 48px; margin-bottom: 10px; opacity: 0.5;">📭</div>
                    <div style="font-size: 14px; font-weight: 500;">Belum ada pengeluaran</div>
                </div>
            `;
        } else {
            expenseListEl.innerHTML = expenseTransactions.map(t => {
                const cat = categories.find(c => c.name === t.category);
                const emoji = cat ? cat.emoji : '📝';
                
                return `
                    <div style="background: #fef2f2; padding: 15px; border-radius: 12px; margin-bottom: 12px; border-left: 4px solid #dc2626; transition: all 0.3s; cursor: pointer;" onmouseover="this.style.transform='translateX(5px)'; this.style.boxShadow='0 4px 12px rgba(220, 38, 38, 0.15)'" onmouseout="this.style.transform='translateX(0)'; this.style.boxShadow='none'">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                            <div style="flex: 1;">
                                <div style="font-weight: 700; color: #991b1b; font-size: 15px; margin-bottom: 4px;">${emoji} ${t.category}</div>
                                <div style="font-size: 13px; color: #6b7280; margin-bottom: 6px;">${t.description}</div>
                                <div style="font-size: 11px; color: #9ca3af; display: flex; align-items: center; gap: 4px;">
                                    <span>📅</span> ${formatDate(t.date)}
                                </div>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 18px; font-weight: 800; color: #dc2626; margin-bottom: 4px;">- ${formatCurrency(t.amount)}</div>
                                <button onclick="deleteTransaction(${t.id}); event.stopPropagation();" style="background: #fee2e2; border: none; padding: 4px 8px; border-radius: 6px; cursor: pointer; font-size: 12px; transition: all 0.2s;" onmouseover="this.style.background='#fecaca'" onmouseout="this.style.background='#fee2e2'">🗑️</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }

    // Update total display
    const incomeTotal = incomeTransactions.reduce((sum, t) => sum + t.amount, 0);
    const expenseTotal = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);
    const balance = incomeTotal - expenseTotal;
    
    const incomeTotalEl = document.getElementById('incomeTotalDisplay');
    const expenseTotalEl = document.getElementById('expenseTotalDisplay');
    const balanceEl = document.getElementById('balanceDisplay');
    
    if (incomeTotalEl) incomeTotalEl.textContent = formatCurrency(incomeTotal);
    if (expenseTotalEl) expenseTotalEl.textContent = formatCurrency(expenseTotal);
    if (balanceEl) balanceEl.textContent = formatCurrency(balance);
}

function filterTransactions() {
    displayTransactions();
}

// Category Management
function updateCategorySelect() {
    const select = document.getElementById('category');
    select.innerHTML = '<option value="">Pilih Kategori</option>';
    
    const incomeGroup = document.createElement('optgroup');
    incomeGroup.label = 'Pemasukan';
    categories.filter(c => c.type === 'income').forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.name;
        option.textContent = `${cat.emoji} ${cat.name}`;
        incomeGroup.appendChild(option);
    });
    select.appendChild(incomeGroup);
    
    const expenseGroup = document.createElement('optgroup');
    expenseGroup.label = 'Pengeluaran';
    categories.filter(c => c.type === 'expense').forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.name;
        option.textContent = `${cat.emoji} ${cat.name}`;
        expenseGroup.appendChild(option);
    });
    select.appendChild(expenseGroup);
}

function addCustomCategory() {
    const name = document.getElementById('newCategoryName').value.trim();
    const emoji = document.getElementById('newCategoryEmoji').value.trim();
    const type = document.getElementById('newCategoryType').value;

    if (!name) {
        alert('Masukkan nama kategori!');
        return;
    }

    if (categories.some(c => c.name === name)) {
        alert('Kategori sudah ada!');
        return;
    }

    const category = {
        name: name,
        emoji: emoji || '📝',
        type: type
    };

    categories.push(category);
    saveCategories();
    updateCategorySelect();
    displayCustomCategories();
    populateCategoryFilter();

    document.getElementById('newCategoryName').value = '';
    document.getElementById('newCategoryEmoji').value = '';
    
    alert('Kategori berhasil ditambahkan!');
}

function deleteCategory(name) {
    if (confirm('Hapus kategori ini? Transaksi dengan kategori ini tidak akan terhapus.')) {
        categories = categories.filter(c => c.name !== name);
        saveCategories();
        updateCategorySelect();
        displayCustomCategories();
        populateCategoryFilter();
    }
}

function displayCustomCategories() {
    const customCat = categories.filter(c => 
        !defaultCategories.income.some(d => d.name === c.name) &&
        !defaultCategories.expense.some(d => d.name === c.name)
    );

    const listEl = document.getElementById('customCategoryList');

    if (customCat.length === 0) {
        listEl.innerHTML = '<p style="color: #9ca3af; text-align: center;">Belum ada kategori custom</p>';
        return;
    }

    listEl.innerHTML = customCat.map(cat => `
        <div class="category-item">
            <div class="category-item-info">
                <span class="category-emoji">${cat.emoji}</span>
                <div>
                    <div style="font-weight: 600;">${cat.name}</div>
                    <div style="font-size: 12px; color: #6b7280;">${cat.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}</div>
                </div>
            </div>
            <button class="category-delete" onclick="deleteCategory('${cat.name}')">Hapus</button>
        </div>
    `).join('');
}

// Chart Management
let mainChart = null;

function showChart(type) {
    const thisMonth = new Date().toISOString().substring(0, 7);
    const monthTransactions = transactions.filter(t => t.date.startsWith(thisMonth));

    // Main Chart (Total Stats)
    const mainCtx = document.getElementById('mainChart');
    if (mainChart) {
        mainChart.destroy();
    }
    showTotalChart(mainCtx, monthTransactions);
}

function showTotalChart(ctx, data) {
    // Gabungkan pemasukan dan pengeluaran
    const categoryTotals = {};
    const categoryTypes = {};

    data.forEach(t => {
        const key = `${t.category} (${t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'})`;
        if (!categoryTotals[key]) {
            categoryTotals[key] = 0;
            categoryTypes[key] = t.type;
        }
        categoryTotals[key] += t.amount;
    });

    const labels = Object.keys(categoryTotals);
    const values = Object.values(categoryTotals);
    const total = values.reduce((sum, val) => sum + val, 0);

    if (total === 0) {
        ctx.getContext('2d').clearRect(0, 0, ctx.width, ctx.height);
        const parent = ctx.parentElement;
        parent.innerHTML = '<p style="text-align: center; color: #9ca3af; padding: 40px;">Belum ada transaksi bulan ini</p>';
        document.getElementById('categoryStats').innerHTML = '<p style="color: #9ca3af; text-align: center;">Belum ada data</p>';
        return;
    }

    // Warna berbeda untuk setiap kategori
    const incomeColors = [
        '#22c55e', // green
        '#10b981', // emerald
        '#14b8a6', // teal
        '#06b6d4', // cyan
        '#0ea5e9', // sky
        '#3b82f6', // blue
        '#6366f1', // indigo
        '#8b5cf6', // violet
        '#84cc16', // lime
        '#a3e635'  // lime-light
    ];
    
    const expenseColors = [
        '#ef4444', // red
        '#f97316', // orange
        '#f59e0b', // amber
        '#eab308', // yellow
        '#dc2626', // red-dark
        '#ea580c', // orange-dark
        '#d97706', // amber-dark
        '#ca8a04', // yellow-dark
        '#fb923c', // orange-light
        '#fbbf24'  // amber-light
    ];
    
    let incomeIndex = 0;
    let expenseIndex = 0;
    
    const colors = labels.map(label => {
        if (categoryTypes[label] === 'income') {
            const color = incomeColors[incomeIndex % incomeColors.length];
            incomeIndex++;
            return color;
        } else {
            const color = expenseColors[expenseIndex % expenseColors.length];
            expenseIndex++;
            return color;
        }
    });

    const centerTextPlugin = createCenterTextPlugin(total);

    mainChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: colors,
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 11
                        },
                        generateLabels: function(chart) {
                            const data = chart.data;
                            return data.labels.map((label, i) => {
                                const value = data.datasets[0].data[i];
                                const percentage = ((value / total) * 100).toFixed(1);
                                const color = colors[i]; // Gunakan warna dari array colors
                                
                                return {
                                    text: `${label}: ${percentage}% (${formatCurrency(value)})`,
                                    fillStyle: color,
                                    hidden: false,
                                    index: i
                                };
                            });
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = labels[context.dataIndex];
                            const value = context.parsed;
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${formatCurrency(value)} (${percentage}%)`;
                        }
                    }
                }
            }
        },
        plugins: [centerTextPlugin]
    });
}


function createCenterTextPlugin(total) {
    return {
        id: 'centerText',
        beforeDraw: function(chart) {
            if (chart.config.type === 'doughnut') {
                const width = chart.width;
                const height = chart.height;
                const ctx = chart.ctx;
                
                ctx.restore();
                
                // Font size yang lebih kecil dan rapi
                const baseFontSize = Math.min(width, height) / 18; // Lebih kecil lagi
                ctx.font = `bold ${baseFontSize}px sans-serif`;
                ctx.textBaseline = "middle";
                ctx.fillStyle = "#1f2937";
                
                const text = formatCurrency(total);
                const textX = Math.round((width - ctx.measureText(text).width) / 2);
                const textY = height / 2 - baseFontSize / 3;
                
                ctx.fillText(text, textX, textY);
                
                // Label "Total" dengan font lebih kecil
                ctx.font = `${baseFontSize * 0.6}px sans-serif`;
                ctx.fillStyle = "#6b7280";
                const labelText = "Total";
                const labelX = Math.round((width - ctx.measureText(labelText).width) / 2);
                ctx.fillText(labelText, labelX, textY + baseFontSize * 0.9);
                
                ctx.save();
            }
        }
    };
}

function createChartOptions(labels, values, total, type) {
    return {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 10,
                    font: {
                        size: 11
                    },
                    generateLabels: function(chart) {
                        const data = chart.data;
                        if (data.labels.length && data.datasets.length) {
                            return data.labels.map((label, i) => {
                                const value = data.datasets[0].data[i];
                                const percentage = ((value / total) * 100).toFixed(1);
                                return {
                                    text: `${label}: ${percentage}%`,
                                    fillStyle: data.datasets[0].backgroundColor[i],
                                    hidden: false,
                                    index: i
                                };
                            });
                        }
                        return [];
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        const label = context.label || '';
                        const value = context.parsed;
                        const percentage = ((value / total) * 100).toFixed(1);
                        return `${label}: ${formatCurrency(value)} (${percentage}%)`;
                    }
                }
            }
        }
    };
}

function updateIncomeStats(data, categoryTotals, total) {
    const sorted = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    const statsEl = document.getElementById('incomeStats');
    
    if (sorted.length === 0) {
        statsEl.innerHTML = '<p style="color: #9ca3af; text-align: center;">Belum ada data</p>';
        return;
    }

    statsEl.innerHTML = sorted.map(([cat, amount]) => {
        const catObj = categories.find(c => c.name === cat);
        const emoji = catObj ? catObj.emoji : '📝';
        const percentage = ((amount / total) * 100).toFixed(1);
        
        return `
            <div class="stat-item">
                <span>${emoji} ${cat}</span>
                <span style="color: #22c55e;">${formatCurrency(amount)} (${percentage}%)</span>
            </div>
        `;
    }).join('');
}

function updateExpenseStats(data, categoryTotals, total) {
    const sorted = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    const statsEl = document.getElementById('expenseStats');
    
    if (sorted.length === 0) {
        statsEl.innerHTML = '<p style="color: #9ca3af; text-align: center;">Belum ada data</p>';
        return;
    }

    statsEl.innerHTML = sorted.map(([cat, amount]) => {
        const catObj = categories.find(c => c.name === cat);
        const emoji = catObj ? catObj.emoji : '📝';
        const percentage = ((amount / total) * 100).toFixed(1);
        
        return `
            <div class="stat-item">
                <span>${emoji} ${cat}</span>
                <span style="color: #ef4444;">${formatCurrency(amount)} (${percentage}%)</span>
            </div>
        `;
    }).join('');
}

function showBarChart(ctx, data) {
    const income = data.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expense = data.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Pemasukan', 'Pengeluaran', 'Saldo'],
            datasets: [{
                label: 'Jumlah (Rp)',
                data: [income, expense, income - expense],
                backgroundColor: ['#4ade80', '#ef4444', '#667eea']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Ringkasan Keuangan (Bulan Ini)'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function showLineChart(ctx) {
    const last6Months = [];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        last6Months.push(d.toISOString().substring(0, 7));
    }

    const incomeData = last6Months.map(month => {
        return transactions
            .filter(t => t.type === 'income' && t.date.startsWith(month))
            .reduce((sum, t) => sum + t.amount, 0);
    });

    const expenseData = last6Months.map(month => {
        return transactions
            .filter(t => t.type === 'expense' && t.date.startsWith(month))
            .reduce((sum, t) => sum + t.amount, 0);
    });

    const labels = last6Months.map(m => formatMonth(m));

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Pemasukan',
                    data: incomeData,
                    borderColor: '#4ade80',
                    backgroundColor: 'rgba(74, 222, 128, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Pengeluaran',
                    data: expenseData,
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Tren 6 Bulan Terakhir'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function updateCategoryStats(data) {
    const expenseData = data.filter(t => t.type === 'expense');
    const categoryTotals = {};

    expenseData.forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

    const sorted = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);

    const statsEl = document.getElementById('categoryStats');
    
    if (sorted.length === 0) {
        statsEl.innerHTML = '<p style="color: #9ca3af; text-align: center;">Belum ada data</p>';
        return;
    }

    statsEl.innerHTML = sorted.map(([cat, amount]) => {
        const catObj = categories.find(c => c.name === cat);
        const emoji = catObj ? catObj.emoji : '📝';
        const total = expenseData.reduce((sum, t) => sum + t.amount, 0);
        const percentage = ((amount / total) * 100).toFixed(1);
        
        return `
            <div class="stat-item">
                <span>${emoji} ${cat}</span>
                <span style="font-weight: 600;">${formatCurrency(amount)} (${percentage}%)</span>
            </div>
        `;
    }).join('');
}

// Export Functions
function exportExcel() {
    if (transactions.length === 0) {
        alert('Tidak ada data untuk di-export!');
        return;
    }

    // Hitung summary
    const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expense;

    // Buat workbook
    const wb = XLSX.utils.book_new();
    const ws_data = [];

    // Header Title (Row 1-2)
    ws_data.push(['LAPORAN KEUANGAN']);
    ws_data.push([]);

    // Info Section (Row 3-5)
    ws_data.push(['User', currentUser]);
    ws_data.push(['Tanggal Laporan', formatDate(new Date().toISOString().substring(0, 10))]);
    ws_data.push(['Periode', 'Semua Transaksi']);
    ws_data.push([]);

    // Summary Section (Row 7-10)
    ws_data.push(['RINGKASAN KEUANGAN']);
    ws_data.push(['Kategori', 'Jumlah']);
    ws_data.push(['Total Pemasukan', income]);
    ws_data.push(['Total Pengeluaran', expense]);
    ws_data.push(['Saldo', balance]);
    ws_data.push([]);

    // Transaction Header (Row 13)
    ws_data.push(['RIWAYAT TRANSAKSI']);
    ws_data.push(['Tanggal', 'Tipe', 'Kategori', 'Keterangan', 'Jumlah']);

    // Transaction Data
    transactions.forEach(t => {
        ws_data.push([
            formatDate(t.date),
            t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
            t.category,
            t.description,
            t.amount
        ]);
    });

    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet(ws_data);

    // Column widths
    ws['!cols'] = [
        { wch: 18 },  // Tanggal/Kategori
        { wch: 18 },  // Tipe/Jumlah
        { wch: 20 },  // Kategori
        { wch: 35 },  // Keterangan
        { wch: 18 }   // Jumlah
    ];

    // Styling dengan format cells
    const range = XLSX.utils.decode_range(ws['!ref']);

    // Style untuk setiap cell
    for (let R = range.s.r; R <= range.e.r; ++R) {
        for (let C = range.s.c; C <= range.e.c; ++C) {
            const cell_address = XLSX.utils.encode_cell({ r: R, c: C });
            if (!ws[cell_address]) continue;

            // Initialize cell style
            if (!ws[cell_address].s) ws[cell_address].s = {};

            // Border untuk semua cell
            ws[cell_address].s.border = {
                top: { style: 'thin', color: { rgb: 'D1D5DB' } },
                bottom: { style: 'thin', color: { rgb: 'D1D5DB' } },
                left: { style: 'thin', color: { rgb: 'D1D5DB' } },
                right: { style: 'thin', color: { rgb: 'D1D5DB' } }
            };

            // Header Title (Row 1)
            if (R === 0) {
                ws[cell_address].s = {
                    font: { bold: true, sz: 18, color: { rgb: 'FFFFFF' } },
                    fill: { fgColor: { rgb: '667EEA' } },
                    alignment: { horizontal: 'center', vertical: 'center' },
                    border: {
                        top: { style: 'medium', color: { rgb: '667EEA' } },
                        bottom: { style: 'medium', color: { rgb: '667EEA' } },
                        left: { style: 'medium', color: { rgb: '667EEA' } },
                        right: { style: 'medium', color: { rgb: '667EEA' } }
                    }
                };
            }

            // Info Section Labels (Col A, Row 3-5)
            if (R >= 2 && R <= 4 && C === 0) {
                ws[cell_address].s = {
                    font: { bold: true, sz: 11 },
                    fill: { fgColor: { rgb: 'F3F4F6' } },
                    alignment: { horizontal: 'left', vertical: 'center' },
                    border: {
                        top: { style: 'thin', color: { rgb: 'D1D5DB' } },
                        bottom: { style: 'thin', color: { rgb: 'D1D5DB' } },
                        left: { style: 'thin', color: { rgb: 'D1D5DB' } },
                        right: { style: 'thin', color: { rgb: 'D1D5DB' } }
                    }
                };
            }

            // Info Section Values (Col B, Row 3-5)
            if (R >= 2 && R <= 4 && C === 1) {
                ws[cell_address].s = {
                    font: { sz: 11 },
                    alignment: { horizontal: 'left', vertical: 'center' },
                    border: {
                        top: { style: 'thin', color: { rgb: 'D1D5DB' } },
                        bottom: { style: 'thin', color: { rgb: 'D1D5DB' } },
                        left: { style: 'thin', color: { rgb: 'D1D5DB' } },
                        right: { style: 'thin', color: { rgb: 'D1D5DB' } }
                    }
                };
            }

            // Summary Title (Row 7)
            if (R === 6) {
                ws[cell_address].s = {
                    font: { bold: true, sz: 14, color: { rgb: 'FFFFFF' } },
                    fill: { fgColor: { rgb: '3B82F6' } },
                    alignment: { horizontal: 'center', vertical: 'center' },
                    border: {
                        top: { style: 'medium', color: { rgb: '3B82F6' } },
                        bottom: { style: 'medium', color: { rgb: '3B82F6' } },
                        left: { style: 'medium', color: { rgb: '3B82F6' } },
                        right: { style: 'medium', color: { rgb: '3B82F6' } }
                    }
                };
            }

            // Summary Header (Row 8)
            if (R === 7) {
                ws[cell_address].s = {
                    font: { bold: true, sz: 11, color: { rgb: 'FFFFFF' } },
                    fill: { fgColor: { rgb: '6366F1' } },
                    alignment: { horizontal: 'center', vertical: 'center' },
                    border: {
                        top: { style: 'thin', color: { rgb: '6366F1' } },
                        bottom: { style: 'thin', color: { rgb: '6366F1' } },
                        left: { style: 'thin', color: { rgb: '6366F1' } },
                        right: { style: 'thin', color: { rgb: '6366F1' } }
                    }
                };
            }

            // Summary Rows (Row 9-11)
            if (R >= 8 && R <= 10) {
                // Labels (Col A)
                if (C === 0) {
                    ws[cell_address].s = {
                        font: { bold: true, sz: 11 },
                        fill: { fgColor: { rgb: 'F3F4F6' } }, // Abu-abu muda untuk semua
                        alignment: { horizontal: 'left', vertical: 'center' },
                        border: {
                            top: { style: 'thin', color: { rgb: 'D1D5DB' } },
                            bottom: { style: 'thin', color: { rgb: 'D1D5DB' } },
                            left: { style: 'thin', color: { rgb: 'D1D5DB' } },
                            right: { style: 'thin', color: { rgb: 'D1D5DB' } }
                        }
                    };
                }
                // Values (Col B)
                if (C === 1) {
                    let fontColor = '000000';
                    if (R === 8) fontColor = '059669'; // Hijau untuk pemasukan
                    if (R === 9) fontColor = 'DC2626'; // Merah untuk pengeluaran
                    if (R === 10) fontColor = '2563EB'; // Biru untuk saldo

                    ws[cell_address].s = {
                        font: { bold: true, sz: 11, color: { rgb: fontColor } },
                        fill: { fgColor: { rgb: 'FFFFFF' } }, // Putih untuk semua
                        alignment: { horizontal: 'right', vertical: 'center' },
                        numFmt: '#,##0',
                        border: {
                            top: { style: 'thin', color: { rgb: 'D1D5DB' } },
                            bottom: { style: 'thin', color: { rgb: 'D1D5DB' } },
                            left: { style: 'thin', color: { rgb: 'D1D5DB' } },
                            right: { style: 'thin', color: { rgb: 'D1D5DB' } }
                        }
                    };
                }
            }

            // Transaction Title (Row 13)
            if (R === 12) {
                ws[cell_address].s = {
                    font: { bold: true, sz: 14, color: { rgb: 'FFFFFF' } },
                    fill: { fgColor: { rgb: '8B5CF6' } },
                    alignment: { horizontal: 'center', vertical: 'center' },
                    border: {
                        top: { style: 'medium', color: { rgb: '8B5CF6' } },
                        bottom: { style: 'medium', color: { rgb: '8B5CF6' } },
                        left: { style: 'medium', color: { rgb: '8B5CF6' } },
                        right: { style: 'medium', color: { rgb: '8B5CF6' } }
                    }
                };
            }

            // Transaction Header (Row 14)
            if (R === 13) {
                ws[cell_address].s = {
                    font: { bold: true, sz: 11, color: { rgb: 'FFFFFF' } },
                    fill: { fgColor: { rgb: '6366F1' } },
                    alignment: { horizontal: 'center', vertical: 'center' },
                    border: {
                        top: { style: 'medium', color: { rgb: '6366F1' } },
                        bottom: { style: 'medium', color: { rgb: '6366F1' } },
                        left: { style: 'thin', color: { rgb: '6366F1' } },
                        right: { style: 'thin', color: { rgb: '6366F1' } }
                    }
                };
            }

            // Transaction Data (Row 15+)
            if (R >= 14) {
                const rowIndex = R - 14;
                const isEven = rowIndex % 2 === 0;
                const bgColor = isEven ? 'FFFFFF' : 'F9FAFB'; // Abu-abu sangat muda untuk zebra striping

                ws[cell_address].s = {
                    font: { sz: 10 },
                    fill: { fgColor: { rgb: bgColor } },
                    alignment: { 
                        horizontal: C === 4 ? 'right' : 'left', 
                        vertical: 'center' 
                    },
                    border: {
                        top: { style: 'thin', color: { rgb: 'E5E7EB' } },
                        bottom: { style: 'thin', color: { rgb: 'E5E7EB' } },
                        left: { style: 'thin', color: { rgb: 'E5E7EB' } },
                        right: { style: 'thin', color: { rgb: 'E5E7EB' } }
                    }
                };

                if (rowIndex < transactions.length) {
                    const trans = transactions[rowIndex];
                    
                    // Kolom Tipe (Col B) - Hanya bold dengan warna text
                    if (C === 1) {
                        if (trans.type === 'income') {
                            ws[cell_address].s.font = { sz: 10, bold: true, color: { rgb: '059669' } }; // Hijau
                        } else {
                            ws[cell_address].s.font = { sz: 10, bold: true, color: { rgb: 'DC2626' } }; // Merah
                        }
                    }
                    
                    // Kolom Kategori (Col C) - Bold saja, tanpa warna background
                    if (C === 2) {
                        ws[cell_address].s.font = { sz: 10, bold: true };
                    }
                }

                // Format number untuk kolom Jumlah (Col E)
                if (C === 4) {
                    ws[cell_address].s.numFmt = '#,##0';
                    ws[cell_address].s.font = { sz: 10, bold: true };
                    if (rowIndex < transactions.length) {
                        const trans = transactions[rowIndex];
                        if (trans.type === 'income') {
                            ws[cell_address].s.font.color = { rgb: '059669' }; // Hijau
                        } else {
                            ws[cell_address].s.font.color = { rgb: 'DC2626' }; // Merah
                        }
                    }
                }
            }
        }
    }

    // Merge cells untuk title
    ws['!merges'] = [
        { s: { r: 0, c: 0 }, e: { r: 0, c: 4 } },  // Title
        { s: { r: 6, c: 0 }, e: { r: 6, c: 1 } },  // Summary Title
        { s: { r: 12, c: 0 }, e: { r: 12, c: 4 } } // Transaction Title
    ];

    // Row heights
    ws['!rows'] = [
        { hpt: 30 },  // Row 1 - Title
        { hpt: 5 },   // Row 2 - Space
        { hpt: 20 },  // Row 3-5 - Info
        { hpt: 20 },
        { hpt: 20 },
        { hpt: 5 },   // Row 6 - Space
        { hpt: 25 },  // Row 7 - Summary Title
        { hpt: 20 },  // Row 8 - Summary Header
        { hpt: 22 },  // Row 9-11 - Summary Data
        { hpt: 22 },
        { hpt: 22 },
        { hpt: 5 },   // Row 12 - Space
        { hpt: 25 },  // Row 13 - Transaction Title
        { hpt: 20 }   // Row 14 - Transaction Header
    ];

    XLSX.utils.book_append_sheet(wb, ws, 'Laporan Keuangan');

    const filename = `Laporan-Keuangan-${currentUser}-${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, filename);
    
    alert('✅ Export Excel berhasil!\n\nFile sudah di-download dengan styling profesional.');
}

function exportPDF() {
    if (transactions.length === 0) {
        alert('Tidak ada data untuk di-export!');
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Header dengan background
    doc.setFillColor(102, 126, 234); // Ungu
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont(undefined, 'bold');
    doc.text('LAPORAN KEUANGAN', 105, 20, { align: 'center' });
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    doc.text(`User: ${currentUser}`, 105, 28, { align: 'center' });
    doc.text(`Tanggal: ${formatDate(new Date().toISOString().substring(0, 10))}`, 105, 34, { align: 'center' });

    // Reset text color
    doc.setTextColor(0, 0, 0);

    // Summary Box
    const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expense;

    let y = 50;
    
    // Box Pemasukan (Hijau)
    doc.setFillColor(34, 197, 94);
    doc.roundedRect(14, y, 60, 20, 3, 3, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text('Pemasukan', 44, y + 7, { align: 'center' });
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text(formatCurrency(income), 44, y + 15, { align: 'center' });
    
    // Box Pengeluaran (Merah)
    doc.setFillColor(239, 68, 68);
    doc.roundedRect(78, y, 60, 20, 3, 3, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text('Pengeluaran', 108, y + 7, { align: 'center' });
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text(formatCurrency(expense), 108, y + 15, { align: 'center' });
    
    // Box Saldo (Biru)
    doc.setFillColor(59, 130, 246);
    doc.roundedRect(142, y, 54, 20, 3, 3, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text('Saldo', 169, y + 7, { align: 'center' });
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text(formatCurrency(balance), 169, y + 15, { align: 'center' });

    // Reset
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');

    // Riwayat Transaksi
    y = 80;
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Riwayat Transaksi', 14, y);
    
    y += 8;
    
    // Table Header
    doc.setFillColor(243, 244, 246);
    doc.rect(14, y, 182, 8, 'F');
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');
    doc.text('Tanggal', 16, y + 5);
    doc.text('Tipe', 42, y + 5);
    doc.text('Kategori', 70, y + 5);
    doc.text('Keterangan', 105, y + 5);
    doc.text('Jumlah', 165, y + 5);
    
    y += 10;
    doc.setFont(undefined, 'normal');
    doc.setFontSize(8);

    // Table Content
    transactions.forEach((t, index) => {
        if (y > 275) {
            doc.addPage();
            y = 20;
            
            // Repeat header on new page
            doc.setFillColor(243, 244, 246);
            doc.rect(14, y, 182, 8, 'F');
            doc.setFontSize(9);
            doc.setFont(undefined, 'bold');
            doc.text('Tanggal', 16, y + 5);
            doc.text('Tipe', 42, y + 5);
            doc.text('Kategori', 70, y + 5);
            doc.text('Keterangan', 105, y + 5);
            doc.text('Jumlah', 165, y + 5);
            y += 10;
            doc.setFont(undefined, 'normal');
            doc.setFontSize(8);
        }
        
        // Alternating row colors
        if (index % 2 === 0) {
            doc.setFillColor(249, 250, 251);
            doc.rect(14, y - 4, 182, 7, 'F');
        }
        
        // Set color based on type
        if (t.type === 'income') {
            doc.setTextColor(34, 197, 94); // Green
        } else {
            doc.setTextColor(239, 68, 68); // Red
        }
        
        doc.text(formatDate(t.date), 16, y);
        doc.text(t.type === 'income' ? 'Pemasukan' : 'Pengeluaran', 42, y);
        
        doc.setTextColor(0, 0, 0);
        doc.text(t.category.substring(0, 15), 70, y);
        doc.text(t.description.substring(0, 20), 105, y);
        
        // Amount with color
        if (t.type === 'income') {
            doc.setTextColor(34, 197, 94);
        } else {
            doc.setTextColor(239, 68, 68);
        }
        doc.text(formatCurrency(t.amount), 165, y);
        doc.setTextColor(0, 0, 0);
        
        y += 7;
    });

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(`Halaman ${i} dari ${pageCount}`, 105, 290, { align: 'center' });
        doc.text(`Dibuat dengan Laporan Keuangan Pro`, 105, 295, { align: 'center' });
    }

    const filename = `Laporan-Keuangan-${currentUser}-${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(filename);
    
    alert('Export PDF berhasil!');
}

// Backup & Restore
function showBackupRestore() {
    document.getElementById('backupModal').classList.add('show');
}

function backupData() {
    const backup = {
        user: currentUser,
        transactions: transactions,
        categories: categories.filter(c => 
            !defaultCategories.income.some(d => d.name === c.name) &&
            !defaultCategories.expense.some(d => d.name === c.name)
        ),
        timestamp: new Date().toISOString()
    };

    const dataStr = JSON.stringify(backup, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-${currentUser}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
    alert('Backup berhasil di-download!');
}

function restoreData() {
    const fileInput = document.getElementById('restoreFile');
    const file = fileInput.files[0];

    if (!file) {
        alert('Pilih file backup terlebih dahulu!');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const backup = JSON.parse(e.target.result);
            
            if (!backup.transactions || !Array.isArray(backup.transactions)) {
                throw new Error('Format backup tidak valid!');
            }

            if (confirm('Restore data akan menimpa data yang ada. Lanjutkan?')) {
                transactions = backup.transactions;
                
                if (backup.categories) {
                    const customCat = backup.categories;
                    categories = [...defaultCategories.income, ...defaultCategories.expense, ...customCat];
                    saveCategories();
                }
                
                saveUserData();
                updateSummary();
                updateCategorySelect();
                populateMonthFilter();
                populateCategoryFilter();
                displayTransactions();
                displayCustomCategories();
                
                closeModal('backupModal');
                alert('Data berhasil di-restore!');
            }
        } catch (error) {
            alert('Error: ' + error.message);
        }
    };
    
    reader.readAsText(file);
}

// Settings
function showSettings() {
    const users = JSON.parse(localStorage.getItem('users')) || {};
    const user = users[currentUser];

    document.getElementById('settingsUsername').textContent = user.username;
    document.getElementById('settingsFullname').textContent = user.fullname;
    document.getElementById('settingsTransCount').textContent = transactions.length;
    document.getElementById('settingsJoinDate').textContent = formatDate(user.joinDate);

    document.getElementById('settingsModal').classList.add('show');
}

function clearAllData() {
    if (confirm('PERINGATAN: Semua data transaksi akan dihapus permanen! Lanjutkan?')) {
        if (confirm('Yakin? Data tidak bisa dikembalikan!')) {
            transactions = [];
            saveUserData();
            updateSummary();
            displayTransactions();
            closeModal('settingsModal');
            alert('Semua data berhasil dihapus!');
        }
    }
}

// Modal Management
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// Utility Functions
function populateMonthFilter() {
    const select = document.getElementById('filterMonth');
    select.innerHTML = '<option value="all">Semua Bulan</option>';
    
    const currentYear = new Date().getFullYear();
    const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    
    // Tambahkan 12 bulan untuk tahun ini
    for (let i = 0; i < 12; i++) {
        const monthValue = `${currentYear}-${String(i + 1).padStart(2, '0')}`;
        const option = document.createElement('option');
        option.value = monthValue;
        option.textContent = `${monthNames[i]} ${currentYear}`;
        select.appendChild(option);
    }
    
    // Tambahkan tahun sebelumnya jika ada transaksi
    const hasLastYear = transactions.some(t => t.date.startsWith(String(currentYear - 1)));
    if (hasLastYear) {
        for (let i = 0; i < 12; i++) {
            const monthValue = `${currentYear - 1}-${String(i + 1).padStart(2, '0')}`;
            const option = document.createElement('option');
            option.value = monthValue;
            option.textContent = `${monthNames[i]} ${currentYear - 1}`;
            select.appendChild(option);
        }
    }
}

function populateCategoryFilter() {
    const cats = [...new Set(transactions.map(t => t.category))];
    const select = document.getElementById('filterCategory');
    
    select.innerHTML = '<option value="all">Semua Kategori</option>';
    
    cats.sort().forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
    });
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

function formatDate(dateStr) {
    // Parse manual untuk menghindari masalah timezone
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
}

function formatMonth(monthStr) {
    const [year, month] = monthStr.split('-');
    const date = new Date(year, month - 1);
    return date.toLocaleDateString('id-ID', {
        month: 'long',
        year: 'numeric'
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
}

// Dark Mode Management
function toggleDarkMode() {
    const body = document.body;
    const isDark = body.classList.toggle('dark-mode');
    
    // Update toggle button icon
    const toggleBtn = document.getElementById('darkModeToggle');
    if (toggleBtn) {
        toggleBtn.textContent = isDark ? '☀️' : '🌙';
        toggleBtn.title = isDark ? 'Light Mode' : 'Dark Mode';
    }
    
    // Save preference
    localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
}

// Load dark mode preference
function loadDarkMode() {
    const darkMode = localStorage.getItem('darkMode');
    if (darkMode === 'enabled') {
        document.body.classList.add('dark-mode');
        const toggleBtn = document.getElementById('darkModeToggle');
        if (toggleBtn) {
            toggleBtn.textContent = '☀️';
            toggleBtn.title = 'Light Mode';
        }
    }
}

// Alert Settings Management
let alertSettings = {
    enabled: false,
    threshold: 1000000,
    message: 'Waktunya berhemat! Saldo Anda sudah menipis.'
};

function loadAlertSettings() {
    const saved = localStorage.getItem('alertSettings');
    if (saved) {
        alertSettings = JSON.parse(saved);
    }
}

function showAlertSettings() {
    const modal = document.getElementById('alertModal');
    if (!modal) return;
    
    // Load current settings
    document.getElementById('alertEnabled').checked = alertSettings.enabled;
    document.getElementById('alertThreshold').value = alertSettings.threshold;
    document.getElementById('alertMessage').value = alertSettings.message;
    
    // Show/hide settings based on enabled state
    document.getElementById('alertSettings').style.display = alertSettings.enabled ? 'block' : 'none';
    
    modal.classList.add('show');
}

function closeAlertModal() {
    const modal = document.getElementById('alertModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function toggleAlertEnabled() {
    const enabled = document.getElementById('alertEnabled').checked;
    document.getElementById('alertSettings').style.display = enabled ? 'block' : 'none';
}

function saveAlertSettings() {
    const enabled = document.getElementById('alertEnabled').checked;
    const threshold = parseFloat(document.getElementById('alertThreshold').value) || 1000000;
    const message = document.getElementById('alertMessage').value || 'Waktunya berhemat! Saldo Anda sudah menipis.';
    
    alertSettings = {
        enabled: enabled,
        threshold: threshold,
        message: message
    };
    
    localStorage.setItem('alertSettings', JSON.stringify(alertSettings));
    
    closeAlertModal();
    
    // Show success message
    showNotification('✅ Pengaturan alert berhasil disimpan!', 'success');
    
    // Check alert immediately
    checkBalanceAlert();
}

function checkBalanceAlert() {
    if (!alertSettings.enabled) return;
    
    const balance = calculateBalance();
    
    if (balance < alertSettings.threshold) {
        showBalanceAlert(balance);
    }
}

function showBalanceAlert(balance) {
    // Remove existing alert if any
    const existing = document.querySelector('.alert-notification');
    if (existing) {
        existing.remove();
    }
    
    const isDark = document.body.classList.contains('dark-mode');
    
    const alert = document.createElement('div');
    alert.className = 'alert-notification' + (isDark ? ' dark' : '');
    alert.innerHTML = `
        <div class="alert-header">
            <div class="alert-title">⚠️ Peringatan Saldo</div>
            <button class="alert-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
        <div class="alert-body">
            <strong>Saldo Anda:</strong> ${formatCurrency(balance)}<br>
            <strong>Batas minimum:</strong> ${formatCurrency(alertSettings.threshold)}<br>
            <br>
            <em>${alertSettings.message}</em>
        </div>
    `;
    
    document.body.appendChild(alert);
    
    // Auto remove after 10 seconds
    setTimeout(() => {
        if (alert.parentElement) {
            alert.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => alert.remove(), 300);
        }
    }, 10000);
}

function showNotification(message, type = 'info') {
    const existing = document.querySelector('.alert-notification');
    if (existing) {
        existing.remove();
    }
    
    const isDark = document.body.classList.contains('dark-mode');
    
    const colors = {
        success: { bg: '#d1fae5', border: '#059669', text: '#065f46' },
        error: { bg: '#fecaca', border: '#dc2626', text: '#991b1b' },
        info: { bg: '#dbeafe', border: '#3b82f6', text: '#1e40af' }
    };
    
    const color = colors[type] || colors.info;
    
    const alert = document.createElement('div');
    alert.className = 'alert-notification' + (isDark ? ' dark' : '');
    alert.style.background = `linear-gradient(135deg, ${color.bg}, ${color.bg})`;
    alert.style.borderLeftColor = color.border;
    alert.innerHTML = `
        <div class="alert-header">
            <div class="alert-title" style="color: ${color.text};">${message}</div>
            <button class="alert-close" style="color: ${color.text};" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        if (alert.parentElement) {
            alert.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => alert.remove(), 300);
        }
    }, 3000);
}

function calculateBalance() {
    const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    return income - expense;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    loadDarkMode();
    loadAlertSettings();
});

// Multiple Charts Management
let incomeChart = null;
let expenseChart = null;
let trendChart = null;

function updateCharts() {
    const period = document.getElementById('chartPeriod')?.value || 'thisMonth';
    const filtered = filterByPeriod(transactions, period);
    
    // Update summary cards
    updateChartSummary(filtered);
    
    // Update pie charts
    updateIncomePieChart(filtered);
    updateExpensePieChart(filtered);
    
    // Update trend chart
    updateTrendChart(filtered, period);
    
    // Update top categories
    updateTopCategories(filtered);
}

function filterByPeriod(data, period) {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    
    switch(period) {
        case 'thisMonth':
            const thisMonth = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`;
            return data.filter(t => t.date.startsWith(thisMonth));
            
        case 'lastMonth':
            const lastMonth = new Date(currentYear, currentMonth - 1);
            const lastMonthStr = `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`;
            return data.filter(t => t.date.startsWith(lastMonthStr));
            
        case 'last3Months':
            const threeMonthsAgo = new Date(currentYear, currentMonth - 2, 1);
            return data.filter(t => new Date(t.date) >= threeMonthsAgo);
            
        case 'last6Months':
            const sixMonthsAgo = new Date(currentYear, currentMonth - 5, 1);
            return data.filter(t => new Date(t.date) >= sixMonthsAgo);
            
        case 'thisYear':
            return data.filter(t => t.date.startsWith(String(currentYear)));
            
        case 'all':
        default:
            return data;
    }
}

function updateChartSummary(data) {
    const income = data.filter(t => t.type === 'income');
    const expense = data.filter(t => t.type === 'expense');
    
    const incomeTotal = income.reduce((sum, t) => sum + t.amount, 0);
    const expenseTotal = expense.reduce((sum, t) => sum + t.amount, 0);
    const balance = incomeTotal - expenseTotal;
    
    const incomeTotalEl = document.getElementById('chartIncomeTotal');
    const incomeCountEl = document.getElementById('chartIncomeCount');
    const expenseTotalEl = document.getElementById('chartExpenseTotal');
    const expenseCountEl = document.getElementById('chartExpenseCount');
    const balanceEl = document.getElementById('chartBalance');
    const balanceStatusEl = document.getElementById('chartBalanceStatus');
    
    if (incomeTotalEl) incomeTotalEl.textContent = formatCurrency(incomeTotal);
    if (incomeCountEl) incomeCountEl.textContent = `${income.length} transaksi`;
    if (expenseTotalEl) expenseTotalEl.textContent = formatCurrency(expenseTotal);
    if (expenseCountEl) expenseCountEl.textContent = `${expense.length} transaksi`;
    if (balanceEl) balanceEl.textContent = formatCurrency(balance);
    if (balanceStatusEl) {
        if (balance > 0) {
            balanceStatusEl.textContent = '✅ Surplus';
        } else if (balance < 0) {
            balanceStatusEl.textContent = '⚠️ Defisit';
        } else {
            balanceStatusEl.textContent = '➖ Seimbang';
        }
    }
}

function updateIncomePieChart(data) {
    const income = data.filter(t => t.type === 'income');
    const categoryTotals = {};
    
    income.forEach(t => {
        if (!categoryTotals[t.category]) {
            categoryTotals[t.category] = 0;
        }
        categoryTotals[t.category] += t.amount;
    });
    
    const labels = Object.keys(categoryTotals);
    const values = Object.values(categoryTotals);
    
    const ctx = document.getElementById('incomeChart');
    if (!ctx) return;
    
    if (incomeChart) {
        incomeChart.destroy();
    }
    
    if (values.length === 0) {
        ctx.parentElement.innerHTML = '<p style="text-align: center; color: #9ca3af; padding: 40px;">Belum ada data pemasukan</p><canvas id="incomeChart"></canvas>';
        return;
    }
    
    const colors = [
        '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
        '#3b82f6', '#6366f1', '#8b5cf6', '#84cc16', '#a3e635'
    ];
    
    incomeChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: colors.slice(0, labels.length),
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 12 }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatCurrency(context.parsed);
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function updateExpensePieChart(data) {
    const expense = data.filter(t => t.type === 'expense');
    const categoryTotals = {};
    
    expense.forEach(t => {
        if (!categoryTotals[t.category]) {
            categoryTotals[t.category] = 0;
        }
        categoryTotals[t.category] += t.amount;
    });
    
    const labels = Object.keys(categoryTotals);
    const values = Object.values(categoryTotals);
    
    const ctx = document.getElementById('expenseChart');
    if (!ctx) return;
    
    if (expenseChart) {
        expenseChart.destroy();
    }
    
    if (values.length === 0) {
        ctx.parentElement.innerHTML = '<p style="text-align: center; color: #9ca3af; padding: 40px;">Belum ada data pengeluaran</p><canvas id="expenseChart"></canvas>';
        return;
    }
    
    const colors = [
        '#ef4444', '#f97316', '#f59e0b', '#eab308', '#dc2626',
        '#ea580c', '#d97706', '#ca8a04', '#fb923c', '#fbbf24'
    ];
    
    expenseChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: colors.slice(0, labels.length),
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 12 }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatCurrency(context.parsed);
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function updateTrendChart(data, period) {
    const ctx = document.getElementById('trendChart');
    if (!ctx) return;
    
    if (trendChart) {
        trendChart.destroy();
    }
    
    // Group by month
    const monthlyData = {};
    
    data.forEach(t => {
        const month = t.date.substring(0, 7); // YYYY-MM
        if (!monthlyData[month]) {
            monthlyData[month] = { income: 0, expense: 0 };
        }
        if (t.type === 'income') {
            monthlyData[month].income += t.amount;
        } else {
            monthlyData[month].expense += t.amount;
        }
    });
    
    const months = Object.keys(monthlyData).sort();
    const incomeData = months.map(m => monthlyData[m].income);
    const expenseData = months.map(m => monthlyData[m].expense);
    
    if (months.length === 0) {
        ctx.parentElement.innerHTML = '<p style="text-align: center; color: #9ca3af; padding: 40px;">Belum ada data transaksi</p><canvas id="trendChart"></canvas>';
        return;
    }
    
    const labels = months.map(m => {
        const [year, month] = m.split('-');
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        return `${monthNames[parseInt(month) - 1]} ${year}`;
    });
    
    trendChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Pemasukan',
                    data: incomeData,
                    backgroundColor: 'rgba(34, 197, 94, 0.8)',
                    borderColor: 'rgb(34, 197, 94)',
                    borderWidth: 2
                },
                {
                    label: 'Pengeluaran',
                    data: expenseData,
                    backgroundColor: 'rgba(239, 68, 68, 0.8)',
                    borderColor: 'rgb(239, 68, 68)',
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        padding: 15,
                        font: { size: 12, weight: 'bold' }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
}

function updateTopCategories(data) {
    const income = data.filter(t => t.type === 'income');
    const expense = data.filter(t => t.type === 'expense');
    
    // Top Income
    const incomeTotals = {};
    income.forEach(t => {
        if (!incomeTotals[t.category]) {
            incomeTotals[t.category] = 0;
        }
        incomeTotals[t.category] += t.amount;
    });
    
    const topIncome = Object.entries(incomeTotals)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    const topIncomeListEl = document.getElementById('topIncomeList');
    if (topIncomeListEl) {
        if (topIncome.length === 0) {
            topIncomeListEl.innerHTML = '<p style="text-align: center; color: #9ca3af; padding: 20px;">Belum ada data</p>';
        } else {
            const maxIncome = topIncome[0][1];
            topIncomeListEl.innerHTML = topIncome.map(([cat, amount], index) => {
                const percentage = (amount / maxIncome) * 100;
                const catObj = categories.find(c => c.name === cat);
                const emoji = catObj ? catObj.emoji : '📝';
                
                return `
                    <div style="margin-bottom: 15px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                            <div style="font-weight: 600; color: #374151; font-size: 14px;">
                                <span style="color: #9ca3af; margin-right: 5px;">${index + 1}.</span>
                                ${emoji} ${cat}
                            </div>
                            <div style="font-weight: 700; color: #059669; font-size: 14px;">${formatCurrency(amount)}</div>
                        </div>
                        <div style="background: #f3f4f6; height: 8px; border-radius: 10px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #22c55e, #10b981); height: 100%; width: ${percentage}%; transition: width 0.3s;"></div>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }
    
    // Top Expense
    const expenseTotals = {};
    expense.forEach(t => {
        if (!expenseTotals[t.category]) {
            expenseTotals[t.category] = 0;
        }
        expenseTotals[t.category] += t.amount;
    });
    
    const topExpense = Object.entries(expenseTotals)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    const topExpenseListEl = document.getElementById('topExpenseList');
    if (topExpenseListEl) {
        if (topExpense.length === 0) {
            topExpenseListEl.innerHTML = '<p style="text-align: center; color: #9ca3af; padding: 20px;">Belum ada data</p>';
        } else {
            const maxExpense = topExpense[0][1];
            topExpenseListEl.innerHTML = topExpense.map(([cat, amount], index) => {
                const percentage = (amount / maxExpense) * 100;
                const catObj = categories.find(c => c.name === cat);
                const emoji = catObj ? catObj.emoji : '📝';
                
                return `
                    <div style="margin-bottom: 15px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                            <div style="font-weight: 600; color: #374151; font-size: 14px;">
                                <span style="color: #9ca3af; margin-right: 5px;">${index + 1}.</span>
                                ${emoji} ${cat}
                            </div>
                            <div style="font-weight: 700; color: #dc2626; font-size: 14px;">${formatCurrency(amount)}</div>
                        </div>
                        <div style="background: #f3f4f6; height: 8px; border-radius: 10px; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #ef4444, #dc2626); height: 100%; width: ${percentage}%; transition: width 0.3s;"></div>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }
}
