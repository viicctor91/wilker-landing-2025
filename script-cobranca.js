// Sistema de Cobrança de Parcelas - Wilker iPhones
// Funcionalidades de envio via WhatsApp e controle de pagamentos

class BillingSystem {
    constructor() {
        this.installments = [];
        this.currentClient = null;
        this.init();
    }

    init() {
        this.loadSampleData();
        this.setupEventListeners();
        this.updateDisplay();
    }

    loadSampleData() {
        // Dados de exemplo para demonstração
        this.currentClient = {
            name: 'João Silva Santos',
            phone: '73999998888',
            product: 'iPhone 15 Pro 128GB',
            totalValue: 6500.00,
            installments: 10,
            installmentValue: 650.00
        };

        this.installments = [
            {
                id: 1,
                number: 1,
                value: 650.00,
                dueDate: '2024-01-15',
                status: 'paid',
                paidDate: '2024-01-15'
            },
            {
                id: 2,
                number: 2,
                value: 650.00,
                dueDate: '2024-02-15',
                status: 'overdue',
                paidDate: null
            },
            {
                id: 3,
                number: 3,
                value: 650.00,
                dueDate: '2024-03-15',
                status: 'pending',
                paidDate: null
            }
        ];
    }

    setupEventListeners() {
        // Simular cliques nos botões da interface
        document.addEventListener('click', (e) => {
            if (e.target.closest('.billing-system')) {
                this.handleBillingClick(e);
            }
        });
    }

    handleBillingClick(e) {
        const target = e.target;
        
        // Simular funcionalidades dos botões
        if (target.textContent.includes('📱 Cobrar')) {
            this.sendWhatsAppBilling();
        } else if (target.textContent.includes('✓ Marcar Pago')) {
            this.markAsPaid();
        } else if (target.textContent.includes('📊 Relatório')) {
            this.generateReport();
        } else if (target.textContent.includes('⚙️ Config')) {
            this.openSettings();
        }
    }

    sendWhatsAppBilling() {
        const overdueInstallment = this.installments.find(inst => inst.status === 'overdue');
        
        if (!overdueInstallment) {
            this.showNotification('Nenhuma parcela em atraso encontrada!', 'info');
            return;
        }

        const message = this.generateBillingMessage(overdueInstallment);
        const whatsappUrl = this.generateWhatsAppUrl(this.currentClient.phone, message);
        
        // Simular envio (em produção, abriria o WhatsApp)
        this.showNotification('Cobrança enviada via WhatsApp! 📱', 'success');
        
        // Log para demonstração
        console.log('WhatsApp URL:', whatsappUrl);
        console.log('Mensagem:', message);
        
        // Em um ambiente real, você abriria o WhatsApp:
        // window.open(whatsappUrl, '_blank');
    }

    generateBillingMessage(installment) {
        const dueDate = new Date(installment.dueDate).toLocaleDateString('pt-BR');
        const daysPastDue = Math.floor((new Date() - new Date(installment.dueDate)) / (1000 * 60 * 60 * 24));
        
        return `🔔 *WILKER iPHONES - COBRANÇA DE PARCELA*

` +
               `Olá ${this.currentClient.name}! 👋

` +
               `Identificamos que a parcela ${installment.number}/${this.currentClient.installments} do seu ${this.currentClient.product} está em atraso.

` +
               `📋 *Detalhes da Parcela:*
` +
               `• Valor: R$ ${installment.value.toFixed(2).replace('.', ',')}
` +
               `• Vencimento: ${dueDate}
` +
               `• Dias em atraso: ${daysPastDue} dias

` +
               `💳 *Formas de Pagamento:*
` +
               `• PIX: (73) 99999-8888
` +
               `• Cartão de Crédito/Débito na loja
` +
               `• Transferência bancária

` +
               `📍 *Nossa Loja:*
` +
               `Rua Principal, 123 - Centro
` +
               `Horário: Seg-Sex 8h às 18h, Sáb 8h às 12h

` +
               `Entre em contato conosco para regularizar sua situação! 😊

` +
               `*WILKER iPHONES* 📱
` +
               `Qualidade e confiança em cada venda!`;
    }

    generateWhatsAppUrl(phone, message) {
        const cleanPhone = phone.replace(/\D/g, '');
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/55${cleanPhone}?text=${encodedMessage}`;
    }

    markAsPaid() {
        const overdueInstallment = this.installments.find(inst => inst.status === 'overdue');
        
        if (!overdueInstallment) {
            this.showNotification('Nenhuma parcela em atraso para marcar como paga!', 'warning');
            return;
        }

        // Simular marcação como paga
        overdueInstallment.status = 'paid';
        overdueInstallment.paidDate = new Date().toISOString().split('T')[0];
        
        this.showNotification(`Parcela ${overdueInstallment.number} marcada como paga! ✅`, 'success');
        this.updateDisplay();
    }

    generateReport() {
        const totalPaid = this.installments
            .filter(inst => inst.status === 'paid')
            .reduce((sum, inst) => sum + inst.value, 0);
        
        const totalOverdue = this.installments
            .filter(inst => inst.status === 'overdue')
            .reduce((sum, inst) => sum + inst.value, 0);
        
        const totalPending = this.installments
            .filter(inst => inst.status === 'pending')
            .reduce((sum, inst) => sum + inst.value, 0);

        const report = `📊 *RELATÓRIO FINANCEIRO - ${this.currentClient.name}*\n\n` +
                      `💰 Total Pago: R$ ${totalPaid.toFixed(2).replace('.', ',')}\n` +
                      `⚠️ Em Atraso: R$ ${totalOverdue.toFixed(2).replace('.', ',')}\n` +
                      `⏳ Pendente: R$ ${totalPending.toFixed(2).replace('.', ',')}\n` +
                      `📈 Total Geral: R$ ${this.currentClient.totalValue.toFixed(2).replace('.', ',')}`;

        this.showNotification('Relatório gerado! Verifique o console para detalhes.', 'info');
        console.log('Relatório Financeiro:', report);
    }

    openSettings() {
        this.showNotification('Configurações do sistema de cobrança! ⚙️', 'info');
        
        // Em um sistema real, abriria um modal de configurações
        console.log('Configurações disponíveis:', {
            autoReminders: true,
            whatsappIntegration: true,
            paymentMethods: ['PIX', 'Cartão', 'Transferência'],
            reminderDays: [3, 7, 15] // dias antes do vencimento
        });
    }

    updateDisplay() {
        // Em um sistema real, atualizaria a interface com os dados atuais
        console.log('Display atualizado:', {
            client: this.currentClient,
            installments: this.installments
        });
    }

    showNotification(message, type = 'info') {
        // Criar notificação visual
        const notification = document.createElement('div');
        notification.className = `billing-notification billing-notification--${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${this.getNotificationIcon(type)}</span>
                <span class="notification-message">${message}</span>
            </div>
        `;

        // Adicionar estilos inline para a notificação
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            font-family: Inter, sans-serif;
            font-size: 14px;
            max-width: 350px;
            animation: slideIn 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        // Remover após 4 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[type] || icons.info;
    }

    getNotificationColor(type) {
        const colors = {
            success: '#00e0b0',
            error: '#ff6b6b',
            warning: '#ffd700',
            info: '#4299e1'
        };
        return colors[type] || colors.info;
    }
}

// Adicionar animações CSS para as notificações
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
`;
document.head.appendChild(style);

// Inicializar o sistema quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    window.billingSystem = new BillingSystem();
    console.log('🔥 Sistema de Cobrança Wilker iPhones inicializado!');
});

// Exportar para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BillingSystem;
}