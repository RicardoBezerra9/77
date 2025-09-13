export default function Faq() {
  return (
    <section id="perguntas" className="card p-8">
      <h2 className="text-2xl font-semibold mb-2">Perguntas Frequentes</h2>
      <details className="mb-3"><summary className="cursor-pointer">Como é feito o pagamento?</summary><p className="text-brand-200">Na entrega, por cartão ou PIX.</p></details>
      <details className="mb-3"><summary className="cursor-pointer">Quanto tempo para instalar?</summary><p className="text-brand-200">Em geral, até 50 minutos, dependendo da rota.</p></details>
      <details className="mb-3"><summary className="cursor-pointer">Como escolho a bateria certa?</summary><p className="text-brand-200">Selecione marca, modelo e ano; listamos as baterias compatíveis.</p></details>
    </section>
  );
}
