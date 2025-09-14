// Script para página de solicitações de funcionalidades
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('requestForm');
    const phoneInput = document.getElementById('clientPhone');
    
    // Máscara para telefone
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length >= 11) {
            value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        } else if (value.length >= 7) {
            value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
        } else if (value.length >= 3) {
            value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
        }
        
        e.target.value = value;
    });
    
    // Submissão do formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validação básica
        if (!validateForm()) {
            return;
        }
        
        // Coleta dos dados
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Monta mensagem para WhatsApp
        const message = buildWhatsAppMessage(data);
        
        // Envia via WhatsApp
        sendToWhatsApp(message);
    });
    
    function validateForm() {
        const requiredFields = [
            'clientName',
            'clientPhone', 
            'requestType',
            'requestTitle',
            'requestDescription'
        ];
        
        let isValid = true;
        
        requiredFields.forEach(fieldName => {
            const field = document.getElementById(fieldName);
            const value = field.value.trim();
            
            // Remove classe de erro anterior
            field.classList.remove('error');
            
            if (!value) {
                field.classList.add('error');
                isValid = false;
            }
        });
        
        // Validação específica do telefone
        const phone = document.getElementById('clientPhone').value;
        if (phone && phone.replace(/\D/g, '').length < 10) {
            document.getElementById('clientPhone').classList.add('error');
            isValid = false;
        }
        
        if (!isValid) {
            showNotification('Por favor, preencha todos os campos obrigatórios corretamente.', 'error');
        }
        
        return isValid;
    }
    
    function buildWhatsAppMessage(data) {
        const priorityLabels = {
            'baixa': 'Baixa - Pode aguardar',
            'media': 'Média - Normal', 
            'alta': 'Alta - Urgente',
            'critica': 'Crítica - Sistema parado'
        };
        
        const typeLabels = {
            'nova-funcionalidade': 'Nova Funcionalidade',
            'melhoria': 'Melhoria Existente',
            'correcao': 'Correção de Bug',
            'integracao': 'Nova Integração',
            'relatorio': 'Novo Relatório',
            'automacao': 'Automação',
            'outro': 'Outro'
        };
        
        let message = `🚀 *NOVA SOLICITAÇÃO DE FUNCIONALIDADE*\n\n`;
        
        message += `👤 *Cliente:* ${data.clientName}\n`;
        message += `📱 *WhatsApp:* ${data.clientPhone}\n`;
        
        if (data.clientEmail) {
            message += `📧 *E-mail:* ${data.clientEmail}\n`;
        }
        
        if (data.systemUrl) {
            message += `🌐 *Sistema:* ${data.systemUrl}\n`;
        }
        
        message += `\n📋 *DETALHES DA SOLICITAÇÃO*\n`;
        message += `🏷️ *Tipo:* ${typeLabels[data.requestType] || data.requestType}\n`;
        message += `⚡ *Prioridade:* ${priorityLabels[data.priority] || data.priority}\n`;
        message += `📝 *Título:* ${data.requestTitle}\n\n`;
        
        message += `📖 *Descrição:*\n${data.requestDescription}\n\n`;
        
        if (data.businessImpact) {
            message += `💼 *Impacto no Negócio:*\n${data.businessImpact}\n\n`;
        }
        
        if (data.currentWorkaround) {
            message += `🔄 *Como resolve hoje:*\n${data.currentWorkaround}\n\n`;
        }
        
        if (data.expectedBehavior) {
            message += `✅ *Comportamento Esperado:*\n${data.expectedBehavior}\n\n`;
        }
        
        if (data.additionalNotes) {
            message += `📌 *Observações:*\n${data.additionalNotes}\n\n`;
        }
        
        message += `⏰ *Enviado em:* ${new Date().toLocaleString('pt-BR')}\n`;
        message += `\n🔥 *Aguardando análise técnica e orçamento!*`;
        
        return message;
    }
    
    function sendToWhatsApp(message) {
        const phoneNumber = '5573999792250';
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        
        // Mostra notificação de sucesso
        showNotification('Redirecionando para WhatsApp...', 'success');
        
        // Pequeno delay para mostrar a notificação
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            
            // Limpa o formulário após envio
            setTimeout(() => {
                form.reset();
                showNotification('Formulário limpo. Sua solicitação foi enviada!', 'success');
            }, 1000);
        }, 500);
    }
    
    function showNotification(message, type = 'info') {
        // Remove notificação anterior se existir
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Cria nova notificação
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        // Adiciona ao body
        document.body.appendChild(notification);
        
        // Remove automaticamente após 5 segundos
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }
    
    // Animações de entrada
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-up');
            }
        });
    }, observerOptions);
    
    // Observa elementos para animação
    document.querySelectorAll('.form-group, .timeline-item, .section-header').forEach(el => {
        observer.observe(el);
    });
    
    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});