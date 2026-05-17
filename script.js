// Smart Vegetable Supply Optimizer
// Greedy Fractional Knapsack Algorithm Implementation

class VegetableOptimizer {
    constructor() {
        this.vegetables = [];
        this.containerCapacity = 100;
        this.selectedVegetables = [];
        this.rejectedVegetables = [];
        this.totalProfit = 0;
        this.usedCapacity = 0;
        this.chart = null;
        
        this.initializeEventListeners();
        this.loadFromLocalStorage();
    }

    initializeEventListeners() {
        const addVegetableBtn = document.getElementById('addVegetableBtn');
        const containerCapacityInput = document.getElementById('containerCapacity');
        const optimizeBtn = document.getElementById('optimizeBtn');
        const resetBtn = document.getElementById('resetBtn');

        addVegetableBtn.addEventListener('click', () => this.addVegetable());
        containerCapacityInput.addEventListener('change', (e) => this.updateContainerCapacity(e));
        containerCapacityInput.addEventListener('input', (e) => {
            document.getElementById('capacityValue').textContent = e.target.value;
        });
        optimizeBtn.addEventListener('click', () => this.optimize());
        resetBtn.addEventListener('click', () => this.reset());

        // Allow Enter key to add vegetable
        document.getElementById('vegetableName').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addVegetable();
        });
        document.getElementById('weight').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addVegetable();
        });
        document.getElementById('profit').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addVegetable();
        });
    }

    validateInput(name, weight, profit) {
        if (!name.trim()) {
            this.showNotification('Please enter a vegetable name', 'error');
            return false;
        }
        if (weight <= 0) {
            this.showNotification('Weight must be greater than 0', 'error');
            return false;
        }
        if (profit <= 0) {
            this.showNotification('Profit must be greater than 0', 'error');
            return false;
        }
        return true;
    }

    addVegetable() {
        const nameInput = document.getElementById('vegetableName');
        const weightInput = document.getElementById('weight');
        const profitInput = document.getElementById('profit');

        const name = nameInput.value.trim();
        const weight = parseFloat(weightInput.value);
        const profit = parseFloat(profitInput.value);

        if (!this.validateInput(name, weight, profit)) {
            return;
        }

        const vegetable = {
            id: Date.now(),
            name: name,
            weight: weight,
            profit: profit,
            ratio: (profit / weight).toFixed(4)
        };

        this.vegetables.push(vegetable);
        this.saveToLocalStorage();
        this.renderVegetablesList();
        this.updateVegetableCount();

        // Clear inputs
        nameInput.value = '';
        weightInput.value = '';
        profitInput.value = '';
        nameInput.focus();

        this.showNotification(`✅ ${name} added successfully!`, 'success');
    }

    deleteVegetable(id) {
        this.vegetables = this.vegetables.filter(v => v.id !== id);
        this.saveToLocalStorage();
        this.renderVegetablesList();
        this.updateVegetableCount();
        this.showNotification('Vegetable removed', 'success');
    }

    updateContainerCapacity(e) {
        const capacity = parseFloat(e.target.value);
        if (capacity > 0) {
            this.containerCapacity = capacity;
            this.saveToLocalStorage();
        }
    }

    renderVegetablesList() {
        const list = document.getElementById('vegetablesList');
        
        if (this.vegetables.length === 0) {
            list.innerHTML = '<div class="empty-state"><p>No vegetables added yet</p></div>';
            return;
        }

        list.innerHTML = this.vegetables.map(veg => `
            <div class="vegetable-item" data-id="${veg.id}">
                <div class="vegetable-info">
                    <div class="vegetable-name">🥬 ${veg.name}</div>
                    <div class="vegetable-details">
                        <div class="vegetable-detail">
                            <strong>⚖️</strong> <span>${veg.weight} kg</span>
                        </div>
                        <div class="vegetable-detail">
                            <strong>💰</strong> <span>$${parseFloat(veg.profit).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
                <div class="vegetable-ratio">
                    Ratio: ${veg.ratio}
                </div>
                <button class="btn btn-delete" onclick="optimizer.deleteVegetable(${veg.id})">
                    🗑️ Delete
                </button>
            </div>
        `).join('');
    }

    updateVegetableCount() {
        document.getElementById('vegetablesCount').textContent = this.vegetables.length;
        document.getElementById('totalVegetablesCount').textContent = this.vegetables.length;
    }

    // Greedy Fractional Knapsack Algorithm Implementation
    optimize() {
        if (this.vegetables.length === 0) {
            this.showNotification('Please add vegetables first', 'error');
            return;
        }

        // Reset results
        this.selectedVegetables = [];
        this.rejectedVegetables = [];
        this.totalProfit = 0;
        this.usedCapacity = 0;

        // Create a copy and sort by profit-to-weight ratio (descending)
        const sortedVegetables = [...this.vegetables].sort((a, b) => {
            const ratioA = parseFloat(a.ratio);
            const ratioB = parseFloat(b.ratio);
            return ratioB - ratioA;
        });

        // Greedy selection
        let remainingCapacity = this.containerCapacity;

        for (const veg of sortedVegetables) {
            if (remainingCapacity === 0) {
                // No more capacity, reject remaining
                this.rejectedVegetables.push({
                    ...veg,
                    reason: 'No capacity',
                    quantity: 0
                });
            } else if (veg.weight <= remainingCapacity) {
                // Take the whole vegetable
                const quantity = 1;
                this.selectedVegetables.push({
                    ...veg,
                    quantity: quantity,
                    profitGained: parseFloat(veg.profit)
                });
                this.totalProfit += parseFloat(veg.profit);
                remainingCapacity -= veg.weight;
                this.usedCapacity += veg.weight;
            } else {
                // Take fractional amount
                const fractionTaken = remainingCapacity / veg.weight;
                const profitGained = fractionTaken * parseFloat(veg.profit);
                
                this.selectedVegetables.push({
                    ...veg,
                    quantity: fractionTaken.toFixed(4),
                    profitGained: profitGained.toFixed(2),
                    isFractional: true
                });
                this.totalProfit += profitGained;
                this.usedCapacity += remainingCapacity;
                remainingCapacity = 0;
            }
        }

        this.renderResults();
        this.showNotification('🚀 Optimization completed successfully!', 'success');
    }

    renderResults() {
        this.renderSelectedVegetables();
        this.renderRejectedVegetables();
        this.updateResultsCards();
        this.updateChart();
    }

    renderSelectedVegetables() {
        const list = document.getElementById('selectedList');
        
        if (this.selectedVegetables.length === 0) {
            list.innerHTML = '<div class="empty-state"><p>No vegetables selected</p></div>';
            document.getElementById('selectedCount').textContent = '0';
            return;
        }

        document.getElementById('selectedCount').textContent = this.selectedVegetables.length;

        list.innerHTML = this.selectedVegetables.map((veg, index) => {
            const quantity = parseFloat(veg.quantity);
            const profitGained = parseFloat(veg.profitGained);
            
            return `
                <div class="result-item">
                    <div>
                        <div class="result-item-name">✅ ${veg.name}</div>
                        <div class="result-item-details">
                            <div class="result-item-detail">
                                <strong>Quantity:</strong> 
                                <span>${veg.isFractional ? `${quantity} (${(quantity * 100).toFixed(2)}%)` : `${quantity} unit`}</span>
                            </div>
                            <div class="result-item-detail">
                                <strong>Weight:</strong> 
                                <span>${(quantity * parseFloat(veg.weight)).toFixed(2)} kg</span>
                            </div>
                            <div class="result-item-detail">
                                <strong>Profit Gained:</strong> 
                                <span>$${profitGained.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderRejectedVegetables() {
        const list = document.getElementById('rejectedList');
        
        if (this.rejectedVegetables.length === 0) {
            list.innerHTML = '<div class="empty-state"><p>No vegetables rejected</p></div>';
            document.getElementById('rejectedCount').textContent = '0';
            return;
        }

        document.getElementById('rejectedCount').textContent = this.rejectedVegetables.length;

        list.innerHTML = this.rejectedVegetables.map(veg => `
            <div class="result-item rejected">
                <div>
                    <div class="result-item-name">❌ ${veg.name}</div>
                    <div class="result-item-details">
                        <div class="result-item-detail">
                            <strong>Reason:</strong> 
                            <span>${veg.reason}</span>
                        </div>
                        <div class="result-item-detail">
                            <strong>Profit Lost:</strong> 
                            <span>$${parseFloat(veg.profit).toFixed(2)}</span>
                        </div>
                        <div class="result-item-detail">
                            <strong>Ratio:</strong> 
                            <span>${veg.ratio}</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    updateResultsCards() {
        const remainingCapacity = this.containerCapacity - this.usedCapacity;
        const utilizationRate = ((this.usedCapacity / this.containerCapacity) * 100).toFixed(2);

        document.getElementById('totalProfit').textContent = `$${this.totalProfit.toFixed(2)}`;
        document.getElementById('usedCapacity').textContent = `${this.usedCapacity.toFixed(2)} kg`;
        document.getElementById('remainingCapacity').textContent = `${remainingCapacity.toFixed(2)} kg`;
        document.getElementById('utilizationRate').textContent = `${utilizationRate}%`;
    }

    updateChart() {
        const ctx = document.getElementById('capacityChart').getContext('2d');
        
        const totalSelected = this.selectedVegetables.length;
        const totalRejected = this.rejectedVegetables.length;

        // Destroy existing chart if it exists
        if (this.chart) {
            this.chart.destroy();
        }

        this.chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Selected Vegetables', 'Rejected Vegetables'],
                datasets: [{
                    data: [totalSelected, totalRejected],
                    backgroundColor: [
                        '#66bb6a',
                        '#ef5350'
                    ],
                    borderColor: [
                        'rgba(102, 187, 106, 0.3)',
                        'rgba(239, 83, 80, 0.3)'
                    ],
                    borderWidth: 2,
                    hoverOffset: 10,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#ffffff',
                            padding: 20,
                            font: {
                                size: 13,
                                weight: '600'
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + ' items';
                            }
                        },
                        backgroundColor: 'rgba(45, 80, 22, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: 'rgba(122, 179, 66, 0.5)',
                        borderWidth: 1,
                        padding: 12,
                        titleFont: {
                            size: 12
                        },
                        bodyFont: {
                            size: 11
                        }
                    }
                }
            }
        });
    }

    reset() {
        if (confirm('Are you sure you want to reset everything?')) {
            this.vegetables = [];
            this.selectedVegetables = [];
            this.rejectedVegetables = [];
            this.totalProfit = 0;
            this.usedCapacity = 0;
            this.containerCapacity = 100;

            document.getElementById('containerCapacity').value = '100';
            document.getElementById('capacityValue').textContent = '100';
            document.getElementById('vegetableName').value = '';
            document.getElementById('weight').value = '';
            document.getElementById('profit').value = '';

            this.saveToLocalStorage();
            this.renderVegetablesList();
            this.updateVegetableCount();
            this.resetResultsDisplay();
            this.showNotification('✨ All data reset successfully!', 'success');
        }
    }

    resetResultsDisplay() {
        document.getElementById('selectedList').innerHTML = '<div class="empty-state"><p>No vegetables selected</p></div>';
        document.getElementById('rejectedList').innerHTML = '<div class="empty-state"><p>No vegetables rejected</p></div>';
        document.getElementById('selectedCount').textContent = '0';
        document.getElementById('rejectedCount').textContent = '0';
        document.getElementById('totalProfit').textContent = '$0.00';
        document.getElementById('usedCapacity').textContent = '0 kg';
        document.getElementById('remainingCapacity').textContent = '0 kg';
        document.getElementById('utilizationRate').textContent = '0%';

        if (this.chart) {
            this.chart.destroy();
        }
    }

    saveToLocalStorage() {
        const data = {
            vegetables: this.vegetables,
            containerCapacity: this.containerCapacity
        };
        localStorage.setItem('vegetableOptimizer', JSON.stringify(data));
    }

    loadFromLocalStorage() {
        const data = localStorage.getItem('vegetableOptimizer');
        if (data) {
            const parsed = JSON.parse(data);
            this.vegetables = parsed.vegetables || [];
            this.containerCapacity = parsed.containerCapacity || 100;
            
            document.getElementById('containerCapacity').value = this.containerCapacity;
            document.getElementById('capacityValue').textContent = this.containerCapacity;
            this.renderVegetablesList();
            this.updateVegetableCount();
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#66bb6a' : type === 'error' ? '#ef5350' : '#42a5f5'};
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
            font-size: 14px;
            font-weight: 600;
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
}

// Add animation styles for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Initialize the optimizer
let optimizer;

document.addEventListener('DOMContentLoaded', () => {
    optimizer = new VegetableOptimizer();
});

// Add sample data for demonstration (optional)
function loadSampleData() {
    const sampleVegetables = [
        { name: 'Tomato', weight: 5, profit: 25 },
        { name: 'Carrot', weight: 3, profit: 20 },
        { name: 'Lettuce', weight: 2, profit: 8 },
        { name: 'Potato', weight: 8, profit: 30 },
        { name: 'Cucumber', weight: 4, profit: 18 },
        { name: 'Bell Pepper', weight: 3, profit: 22 }
    ];

    sampleVegetables.forEach(veg => {
        const id = Date.now() + Math.random();
        optimizer.vegetables.push({
            id: id,
            name: veg.name,
            weight: veg.weight,
            profit: veg.profit,
            ratio: (veg.profit / veg.weight).toFixed(4)
        });
    });

    optimizer.saveToLocalStorage();
    optimizer.renderVegetablesList();
    optimizer.updateVegetableCount();
}

// Make loadSampleData accessible from console for testing
window.loadSampleData = loadSampleData;
