export function Nav(){

return`<nav class="sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
    <div class="flex justify-between items-center py-5 px-6 md:px-10 max-w-7xl mx-auto">
        <!-- Logo -->
        <div class="text-2xl font-bold text-blue-900 tracking-tight">
            Ivan<span class="text-blue-500">Tech</span>
        </div>
        
        <!-- Navigation Links -->
        <div class="hidden md:flex space-x-8 font-medium text-gray-600">
            <a href="#solucoes" class="hover:text-blue-600 transition duration-200">Soluções</a>
            <a href="#beneficios" class="hover:text-blue-600 transition duration-200">Benefícios</a>
            <a href="#sobre" class="hover:text-blue-600 transition duration-200">Sobre</a>
            <a href="#plans" class="hover:text-blue-600 transition duration-200">Planos</a>
            <a href="#faq" class="hover:text-blue-600 transition duration-200">Perguntas Frequentes</a>
            <a href="#contacto" class="hover:text-blue-600 transition duration-200">Contacto</a>
        </div>
        
        <!-- CTA Button -->
        <a href="https://wa.me/YOUR_NUMBER" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-2 border border-green-600 text-green-600 rounded-full font-medium hover:bg-green-600 hover:text-white transition duration-200">
            <i class="fab fa-whatsapp text-lg"></i>
            <span>WhatsApp</span>
        </a>
    </div>
</nav>`

}
