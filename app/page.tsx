import Banner from "@/components/Banner";
import VehicleForm from "@/components/VehicleForm";
import Faq from "@/components/Faq";

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function Page() {
  return (
    <div className="space-y-10">
      <section className="surface p-0 overflow-hidden">
        <Banner src="/images/hero-1920x640.png" alt="Baterias On — entrega e instalação" />
        <div className="px-6 py-6 md:px-10 md:py-8">
          <h1 className="text-3xl md:text-5xl font-semibold mb-4">
            Precisando de bateria para o seu carro?
          </h1>
          <p className="text-brand-200 max-w-2xl">
            A <strong>Baterias On</strong> entrega e instala rapidamente a bateria certa para o seu veículo.
            Escolha sua cidade, marca, modelo e ano para ver as opções compatíveis.
          </p>
          <div className="mt-6">
            <a className="btn" href="#busca">Começar agora <span className="ml-2 inline-block align-middle"><ArrowIcon /></span></a>
          </div>
        </div>
      </section>

      <section id="busca" className="card p-8">
        <h2 className="text-2xl font-semibold mb-3">Encontre sua bateria</h2>
        <VehicleForm />
      </section>

      <section id="como-funciona" className="card p-8">
        <h2 className="text-2xl font-semibold mb-2">Como funciona</h2>
        <ol className="list-decimal list-inside text-brand-200 space-y-1">
          <li>Selecione sua cidade.</li>
          <li>Escolha marca, modelo e ano do veículo.</li>
          <li>Veja as baterias compatíveis e agende a instalação.</li>
        </ol>
      </section>

      <Faq />
    </div>
  );
}
