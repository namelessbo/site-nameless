// Script que FORÇA as fontes a serem aplicadas com máxima especificidade
// Este arquivo deve ser carregado NO HEAD, ANTES de qualquer outro CSS

(function() {
    // Cria um style tag com regras de máxima prioridade
    const styleOverride = document.createElement('style');
    styleOverride.textContent = `
        /* MÁXIMA PRIORIDADE - Injected at runtime */
        * { font-family: inherit !important; }
        
        body { font-family: 'Nunito Sans', sans-serif !important; }
        
        h1, h2, h3, h4, h5, h6 { 
            font-family: 'Anton', sans-serif !important; 
        }
        
        .nav-item { font-family: 'Anton', sans-serif !important; }
        
        .main-nav-link { font-family: 'Anton', sans-serif !important; }
        
        /* Todas as combinações possíveis */
        .font-teko { font-family: 'Anton', sans-serif !important; }
        .font-teko * { font-family: 'Anton', sans-serif !important; }
        .font-teko p { font-family: 'Anton', sans-serif !important; }
        .font-teko span { font-family: 'Anton', sans-serif !important; }
        .font-teko div { font-family: 'Anton', sans-serif !important; }
        .font-teko h1, .font-teko h2, .font-teko h3, .font-teko h4, .font-teko h5, .font-teko h6 { 
            font-family: 'Anton', sans-serif !important; 
        }
        
        .font-raj { font-family: 'Nunito Sans', sans-serif !important; }
        .font-raj * { font-family: 'Nunito Sans', sans-serif !important; }
        .font-raj p { font-family: 'Nunito Sans', sans-serif !important; }
        .font-raj span { font-family: 'Nunito Sans', sans-serif !important; }
        .font-raj div { font-family: 'Nunito Sans', sans-serif !important; }
        .font-raj h1, .font-raj h2, .font-raj h3, .font-raj h4, .font-raj h5, .font-raj h6 { 
            font-family: 'Nunito Sans', sans-serif !important; 
        }
    `;
    
    // Injeta no HEAD antes de qualquer outro CSS
    if (document.head) {
        document.head.insertBefore(styleOverride, document.head.firstChild);
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            document.head.insertBefore(styleOverride, document.head.firstChild);
        });
    }
})();
