export function Contact(){

return`<!-- Secção de Contacto -->
<section id="contacto" class="py-24 bg-gray-900 relative overflow-hidden text-white">
    <!-- Efeito de luz subtil no fundo -->
    <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/30 rounded-full mix-blend-screen filter blur-[128px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-10 relative">
        <div class="grid md:grid-cols-2 gap-16 items-center">
            
            <!-- Texto e Info -->
            <div>
                <h2 class="text-4xl font-medium tracking-tight mb-6">Vamos modernizar o seu negócio hoje?</h2>
                <p class="text-xl text-gray-400 mb-10 leading-relaxed">
                    Não deixe a burocracia travar o seu crescimento. Entre em contacto, tire as suas dúvidas e vamos agendar a implementação do Primavera v10 na sua empresa.
                </p>
                
                <div class="space-y-6">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                            <i class="fab fa-whatsapp text-xl"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-400">Suporte Direto</p>
                            <p class="font-bold text-lg">+244 937-026-331</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                            <i class="fas fa-envelope text-xl"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-400">Email pessoal</p>
                            <p class="font-bold text-lg">lukeneivanilson@gmail.com</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Card de Ação -->
            <div class="bg-white p-10 rounded-[2rem] text-gray-900 shadow-2xl">
                <h3 class="text-2xl font-bold mb-6">Pronto para começar?</h3>
                <p class="mb-8 text-gray-600">Clique abaixo para iniciar uma conversa no WhatsApp e solicite o seu orçamento sem compromisso.</p>
                
                <a href="https://wa.me/937026331" class="w-full flex items-center justify-center gap-3 bg-blue-600 text-white px-8 py-5 rounded-full font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                    <i class="fab fa-whatsapp text-2xl"></i> Falar com o Consultor
                </a>
                
                <p class="text-center text-gray-400 text-sm mt-6">Resposta em menos de 1 hora.</p>
            </div>
        </div>
    </div>
</section>`}
