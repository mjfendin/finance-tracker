#!/usr/bin/env python3
import re

# Read the file
with open('/root/finance-app/js/app.js', 'r') as f:
    content = f.read()

# Find and replace the chart management section
# Pattern: from "// Chart Management" to the end of showExpenseChart function
pattern = r'// Chart Management\nlet incomeChart = null;\nlet expenseChart = null;.*?(?=\nfunction createCenterTextPlugin)'

replacement = '''// Chart Management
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

    // Warna berdasarkan tipe
    const colors = labels.map(label => {
        return categoryTypes[label] === 'income' ? '#22c55e' : '#ef4444';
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
                                const color = categoryTypes[label] === 'income' ? '#22c55e' : '#ef4444';
                                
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

    // Update detail kategori
    updateCategoryStats(data);
}

'''

# Replace
new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)

# Write back
with open('/root/finance-app/js/app.js', 'w') as f:
    f.write(new_content)

print("Chart functions replaced successfully!")
