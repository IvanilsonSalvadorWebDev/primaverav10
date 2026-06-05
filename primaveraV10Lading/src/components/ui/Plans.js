export function Plans(){

return`<!-- Secção de Preços / Planos -->
<section id="plans" class="py-24 bg-gray-50 relative overflow-hidden">
    <!-- Blurs de Fundo -->
    <div class="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-100 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-10 relative">
        <div class="text-center max-w-2xl mx-auto mb-16">
            <h2 class="text-4xl font-medium text-gray-900 tracking-tight">Investimento no seu Negócio</h2>
            <p class="text-lg text-gray-500 mt-4">Escolha a modalidade que melhor se adapta à realidade da sua empresa.</p>
        </div>

        <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            <!-- Opção 1: Setup de Instalação (Sem Licença) -->
            <div class="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-100">
                <h3 class="text-2xl font-bold text-gray-900 mb-2">Setup de Instalação</h3>
                <p class="text-gray-500 mb-6">Ideal para quem já possui a licença e precisa apenas da configuração técnica.</p>
                <div class="text-4xl font-bold text-blue-600 mb-8">40.000 Kz</div>
                <ul class="space-y-4 mb-8 text-gray-600">
                    <li><i class="fas fa-check text-blue-500 mr-2"></i>Instalação completa</li>
                    <li><i class="fas fa-check text-blue-500 mr-2"></i>Configuração de rede/base</li>
                    <li><i class="fas fa-check text-blue-500 mr-2"></i>Otimização técnica</li>
                </ul>
                <a href="https://wa.me/2449XXXXXXXXX" class="block text-center bg-blue-600 text-white px-8 py-4 rounded-full font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                    Solicitar Setup
                </a>
            </div>

            <!-- Opção 2: Implementação Completa (Com Licença) -->
            <div class="bg-gray-900 p-8 rounded-3xl shadow-2xl shadow-gray-300 relative overflow-hidden">
                <div class="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Popular</div>
                <h3 class="text-2xl font-bold text-white mb-2">Implementação c/ Licença</h3>
                <p class="text-gray-400 mb-6">Solução chave-na-mão: software licenciado + instalação técnica.</p>
                <div class="text-4xl font-bold text-white mb-8">60.000 Kz</div>
                <ul class="space-y-4 mb-8 text-gray-300">
                    <li><i class="fas fa-check text-blue-500 mr-2"></i>Software Licenciado</li>
                    <li><i class="fas fa-check text-blue-500 mr-2"></i>Instalação e Setup técnico</li>
                    <li><i class="fas fa-check text-blue-500 mr-2"></i>Suporte na primeira fatura</li>
                </ul>
                <a href="https://wa.me/2449XXXXXXXXX" class="block text-center bg-blue-600 text-white px-8 py-4 rounded-full font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-900">
                    Contratar Implementação
                </a>
            </div>
        </div>
    </div>
</section>
`}
