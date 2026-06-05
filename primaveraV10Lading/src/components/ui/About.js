export function About(){

return`<!-- Sobre Mim e O que o Primavera Resolve -->
<section id="sobre" class="relative py-24 bg-gray-50 overflow-hidden">
    <!-- Blurs de Fundo -->
    <div class="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-blue-200 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 pointer-events-none"></div>
    <div class="absolute -top-40 -right-40 w-[500px] h-[500px] bg-indigo-100 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 pointer-events-none"></div>
    
    <div class="max-w-7xl mx-auto px-10 relative">
        <!-- Parte Superior: Sobre Mim com Vídeo -->
        <div class="grid md:grid-cols-2 gap-16 items-center mb-20">
            <!-- Player de Vídeo -->
            <div class="relative w-full h-[400px]">             
                <iframe class="w-full h-full object-cover rounded-[2rem] shadow-2xl" width="560" height="315" src="https://www.youtube.com/embed/PkpEdL-yVvE?si=CrisCa7-1CwTt-0w" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
            
            <!-- Conteúdo -->
            <div>
                <span class="text-blue-600 font-semibold tracking-wide uppercase text-sm">Consultoria Técnica Local</span>
                <h2 class="text-4xl font-medium tracking-tight mt-2 mb-8 text-gray-900">O seu parceiro de confiança para a tecnologia.</h2>
                <p class="text-lg text-gray-600 mb-8">Como técnico informático, conheço os desafios reais do mercado angolano. A minha missão é simples: garantir que a tecnologia da sua empresa nunca seja um obstáculo, mas sim a ferramenta que impulsiona o seu crescimento e a sua conformidade fiscal.</p>
                <a href="https://wa.me/2449XXXXXXXXX" class="bg-blue-600 text-white px-8 py-4 rounded-full font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-200 inline-block">Falar com o Técnico</a>
            </div>
        </div>

        <!-- Parte Inferior: Grid do que o Primavera faz -->
        <div class="grid md:grid-cols-4 gap-6">
            <!-- Os cards permanecem iguais -->
            <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div class="text-blue-600 text-2xl mb-4"><i class="fas fa-check-circle"></i></div>
                <h4 class="font-bold text-gray-900 mb-2">Faturação Certificada</h4>
                <p class="text-sm text-gray-500">Documentos fiscais emitidos conforme as normas da AGT.</p>
            </div>
            <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div class="text-blue-600 text-2xl mb-4"><i class="fas fa-warehouse"></i></div>
                <h4 class="font-bold text-gray-900 mb-2">Gestão de Stocks</h4>
                <p class="text-sm text-gray-500">Controlo total de entradas, saídas e inventários em tempo real.</p>
            </div>
            <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div class="text-blue-600 text-2xl mb-4"><i class="fas fa-wallet"></i></div>
                <h4 class="font-bold text-gray-900 mb-2">Contabilidade</h4>
                <p class="text-sm text-gray-500">Fluxo financeiro organizado para uma visão clara do lucro.</p>
            </div>
            <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div class="text-blue-600 text-2xl mb-4"><i class="fas fa-user-tie"></i></div>
                <h4 class="font-bold text-gray-900 mb-2">Suporte Técnico</h4>
                <p class="text-sm text-gray-500">Instalação, configuração e resolução de erros com rapidez.</p>
            </div>
        </div>
    </div>
</section>`}
