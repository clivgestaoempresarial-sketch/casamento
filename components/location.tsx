"use client";

export function Location() {
  return (
    <section id="localizacao" className="bg-sage-pale py-24">
      <div className="mx-auto max-w-[720px] px-6 md:px-10">
        <h2 className="mb-16 text-center font-serif text-4xl font-medium text-brown-dark md:text-5xl">
          Localização
        </h2>
        <div className="space-y-8">
          <div>
            <p className="font-sans text-base leading-relaxed text-brown text-center">
              A Casa Bella Cerimonial fica em um entorno tranquilo e de fácil acesso. Para quem vem
              de fora, separamos algumas sugestões de hospedagem nas redondezas — todos os detalhes
              estão no botão acima.
            </p>
          </div>
          <div className="overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5962.5!2d-41.3119084!3d-21.7744249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xbdd5a8e6e19cc9%3A0x532bc29bdd5e480c!2sCasa+Bella+Cerimonial!5e0!3m2!1spt-BR!2sbr"
              width="100%"
              height="280"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da Casa Bella Cerimonial"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
