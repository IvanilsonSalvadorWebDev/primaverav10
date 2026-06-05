export function Header(){

return`    <!-- Hero Ajustado (Menos margem no topo) -->
<header class="relative max-w-7xl mx-auto px-10 pt-12 pb-24 flex items-center">
    <!-- Elementos de Blur -->
    <div class="absolute top-0 right-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 pointer-events-none"></div>
    
    <div class="relative grid md:grid-cols-2 gap-16 items-center w-full">
        <!-- Coluna de Texto -->
        <div>
            <h1 class="text-5xl md:text-6xl font-medium leading-[1.1] text-gray-900 tracking-tight">
                Otimize a gestão da sua empresa em <span class="text-blue-600 font-semibold">Angola</span>.
            </h1>
            <p class="text-xl text-gray-500 mt-8 leading-relaxed">A solução Primavera integrada e adaptada ao mercado angolano. Faturação, stocks e contabilidade num só lugar.</p>
            <div class="mt-10 flex gap-4">
                <a href="#" class="bg-blue-600 text-white px-8 py-4 rounded-full font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-200">Solicitar Proposta</a>
            </div>
        </div>
        
        <!-- Coluna da Imagem -->
        <div class="relative">
            <div class="relative bg-white p-3 rounded-3xl   border border-gray-100">
                <img src="v10.png" class="rounded-2xl w-full" alt="ERP Dashboard">
            </div>
        </div>
    </div>
</header>`

}
