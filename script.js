function cadastrar() {
    window.location.href = 'cadastrarnome.html';
}



function login() {
    document.querySelector('.container').innerHTML = `
        <div class="login-card-exact">
            <div class="login-icon-exact">
                <svg width="70" height="70" viewBox="0 0 52 52" fill="white">
                    <rect width="52" height="52" rx="12" fill="white" fill-opacity="0"/>
                    <path d="M3 7c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v2H3V7zm0 4h18v6c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2v-6z" fill="white"/>
                </svg>
            </div>
            <h2 class="login-title-exact">Lojistas Parceiros</h2>
            <div class="login-desc-exact">Sistema de gestão de cupons e benefícios</div>
            <div class="login-select-title-exact">Selecione o tipo de acesso</div>
            <div class="login-options-exact">
                <button class="login-option-exact" id="btn-funcionario">
                    <span class="login-option-svg">
                        <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" stroke="#1e73e8" stroke-width="2"/><path d="M4 20v-1a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v1" stroke="#1e73e8" stroke-width="2"/></svg>
                    </span>
                    <span>
                        <span class="login-option-title">Funcionário</span><br>
                        <span class="login-option-desc-exact">Validar cupons dos clientes</span>
                    </span>
                </button>
                <button class="login-option-exact" id="btn-administrador">
                    <span class="login-option-svg">
                        <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><circle cx="9" cy="8" r="4" stroke="#1e73e8" stroke-width="2"/><circle cx="17" cy="8" r="4" stroke="#1e73e8" stroke-width="2"/><path d="M2 20v-1a4 4 0 0 1 4-4h3m5 0h3a4 4 0 0 1 4 4v1" stroke="#1e73e8" stroke-width="2"/></svg>
                    </span>
                    <span>
                        <span class="login-option-title">Administrador</span><br>
                        <span class="login-option-desc-exact">Gerenciar cupons, usuários e relatórios</span>
                    </span>
                </button>
            </div>
            <a href="#" class="login-link-exact">Quero ser um lojista parceiro</a>
        </div>
    `;
    // Adiciona eventos para os botões
    document.getElementById('btn-funcionario').onclick = function() {
        window.location.href = 'inserircpflogin.html';
    };
    document.getElementById('btn-administrador').onclick = function() {
        window.location.href = 'inserircpflogin.html';
    };
}
