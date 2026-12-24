import { BlogPostLayout } from './BlogPostLayout';
import { blogPosts } from '../../content/blogPosts';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArticleVisual } from './ArticleVisual';

const post = blogPosts.find((p) => p.slug === 'rendement-airco-bij-vorst')!;

const markdown0 = `
Bij een buitentemperatuur van +7°C levert een moderne inverter-airco met 1 kWh elektriciteit gemiddeld 4 tot 5 kWh warmte op. Zakt het kwik onder het vriespunt, dan verandert het rendement merkbaar.

## Rendement en COP van een airco bij vorst

Het rendement van een lucht-lucht warmtepomp wordt uitgedrukt in de COP (Coefficient of Performance). Dit is de verhouding tussen het opgenomen elektrische vermogen en de geleverde warmte. Bij een standaardsituatie van +7°C behalen kwalitatieve inverter-modellen een COP van 4,0 tot 5,0.

Wanneer de buitentemperatuur daalt naar 0°C tot -7°C, zakt de COP gemiddeld naar 2,5 tot 3,0. Bij extreme vrieskou van -15°C blijft een geschikt inverter-model doorwerken, al daalt de COP dan naar circa 1,5 tot 2,0. Kwalitatieve modellen hebben een minimale bedrijfstemperatuur tussen -15°C en -25°C.

Zelfs bij een gedaalde COP van 2,0 levert het systeem per kilowattuur stroom twee keer meer nuttige warmte dan een elektrische radiatorkachel met een COP van 1,0.

`;
const markdown1 = `

## Oorzaak van extra energieverbruik tijdens de ontdooicyclus

IJsafzetting op de buitenunit treedt het vaakst op bij buitentemperaturen tussen -5°C en +5°C in combinatie met een hoge relatieve luchtvochtigheid boven de 80 tot 90%. Vocht in de buitenlucht vriest dan vast op de verdamper van het buitendeel.

Om dit ijs te smelten keert de airco zijn werking tijdelijk om tijdens de ontdooicyclus (defrost). Het systeem haalt dan kortstondig warmte uit het proces om de buitenunit schoon te smelten. Dit zorgt voor een tijdelijke daling van de warmteafgifte in de kamer en veroorzaakt een hoger piekverbruik.

## Hoge energierekening bij vrieskou voorkomen

Veel gebruikers zetten de thermostaat 's nachts flink lager om stroom te besparen. Bij een airco werkt dit tijdens vrieskou vaak averechts.

Het kost het systeem namelijk relatief veel energie om een afgekoelde ruimte vanuit het vriespunt weer op te warmen. Door een constante temperatuur aan te houden of de nachtverlaging te beperken tot maximaal 1 à 2°C, vermijd je inefficiënte opwarmfasen met een hoge piekwarmtevraag.

## Advies voor de installateur bij oplevering

Voor installateurs is het verstandig om klanten vooraf uit te leggen hoe het rendement verandert bij vrieskou. Een tijdelijk hogere stroomvraag tijdens de defrost-cyclus duidt immers niet op een storing.

Door de gewenste nachtverlaging van maximaal 1 à 2°C direct in het advies en de oplevering mee te nemen, voorkom je verrassingen op de energierekening van de eindgebruiker. Welke instructie geef jij je klanten mee bij de oplevering van een lucht-lucht warmtepomp?
`;

export function RendementAircoBijVorstArticle() {
  return (
    <BlogPostLayout post={post}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
          h2: ({node: _node, ...props}) => <h2 className="text-xl md:text-2xl font-bold text-slate-800 mt-8 mb-4" {...props} />,
          h3: ({node: _node, ...props}) => <h3 className="text-lg font-bold text-slate-900 mt-6 mb-3" {...props} />,
          p: ({node: _node, ...props}) => <p className="text-slate-700 leading-relaxed mb-4" {...props} />,
          ul: ({node: _node, ...props}) => <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-700" {...props} />,
          ol: ({node: _node, ...props}) => <ol className="list-decimal pl-6 mb-6 space-y-2 text-slate-700" {...props} />,
          li: ({node: _node, ...props}) => <li className="leading-relaxed" {...props} />,
          strong: ({node: _node, ...props}) => <strong className="font-bold text-slate-900" {...props} />,
          a: ({node: _node, ...props}) => <a className="text-brand-primary-text hover:underline font-semibold" {...props} />,
          hr: ({node: _node, ...props}) => <hr className="my-8 border-slate-200" {...props} />,
          blockquote: ({node: _node, ...props}) => <blockquote className="border-l-4 border-brand-primary pl-4 my-4 italic text-slate-600 bg-slate-50 py-2 pr-4 rounded-r" {...props} />,
          table: ({node: _node, ...props}) => <div className="overflow-x-auto mb-6"><table className="w-full border-collapse text-sm" {...props} /></div>,
          thead: ({node: _node, ...props}) => <thead className="bg-slate-100" {...props} />,
          th: ({node: _node, ...props}) => <th className="border border-slate-200 px-3 py-2 text-left font-bold text-slate-900" {...props} />,
          td: ({node: _node, ...props}) => <td className="border border-slate-200 px-3 py-2 text-slate-700" {...props} />
        }}>{markdown0}</ReactMarkdown>
      <ArticleVisual visual={{"type":"bar_chart","title":"Rendement (COP) bij verschillende buitentemperaturen","unit":"COP","items":[{"label":"+7°C (Nominaal)","value":4.5},{"label":"0°C tot -7°C","value":2.75},{"label":"-15°C (Vrieskou)","value":1.75},{"label":"Elektrische kachel","value":1}],"illustrative":false}} />
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
          h2: ({node: _node, ...props}) => <h2 className="text-xl md:text-2xl font-bold text-slate-800 mt-8 mb-4" {...props} />,
          h3: ({node: _node, ...props}) => <h3 className="text-lg font-bold text-slate-900 mt-6 mb-3" {...props} />,
          p: ({node: _node, ...props}) => <p className="text-slate-700 leading-relaxed mb-4" {...props} />,
          ul: ({node: _node, ...props}) => <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-700" {...props} />,
          ol: ({node: _node, ...props}) => <ol className="list-decimal pl-6 mb-6 space-y-2 text-slate-700" {...props} />,
          li: ({node: _node, ...props}) => <li className="leading-relaxed" {...props} />,
          strong: ({node: _node, ...props}) => <strong className="font-bold text-slate-900" {...props} />,
          a: ({node: _node, ...props}) => <a className="text-brand-primary-text hover:underline font-semibold" {...props} />,
          hr: ({node: _node, ...props}) => <hr className="my-8 border-slate-200" {...props} />,
          blockquote: ({node: _node, ...props}) => <blockquote className="border-l-4 border-brand-primary pl-4 my-4 italic text-slate-600 bg-slate-50 py-2 pr-4 rounded-r" {...props} />,
          table: ({node: _node, ...props}) => <div className="overflow-x-auto mb-6"><table className="w-full border-collapse text-sm" {...props} /></div>,
          thead: ({node: _node, ...props}) => <thead className="bg-slate-100" {...props} />,
          th: ({node: _node, ...props}) => <th className="border border-slate-200 px-3 py-2 text-left font-bold text-slate-900" {...props} />,
          td: ({node: _node, ...props}) => <td className="border border-slate-200 px-3 py-2 text-slate-700" {...props} />
        }}>{markdown1}</ReactMarkdown>
    </BlogPostLayout>
  );
}
