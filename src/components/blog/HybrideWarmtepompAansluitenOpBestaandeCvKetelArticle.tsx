import { BlogPostLayout } from './BlogPostLayout';
import { blogPosts } from '../../content/blogPosts';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const post = blogPosts.find((p) => p.slug === 'hybride-warmtepomp-aansluiten-op-bestaande-cv-ketel')!;

const markdown = `
Een hybride warmtepomp kan in principe worden aangesloten op een bestaande cv-ketel, mits deze technisch goed functioneert en een moderne HR107-ketel is. Is de cv-ketel ouder dan 10 tot 12 jaar? Dan adviseren experts doorgaans om de ketel direct tegelijk met de warmtepomp te vervangen.

## Hoe oud mag een cv-ketel zijn voor een hybride warmtepomp?

De gemiddelde levensduur van een cv-ketel ligt tussen de 12 en 15 jaar. Wanneer een ketel de grens van 10 tot 12 jaar nadert, neemt de kans op storingen toe.

Een hybride warmtepomp neemt gemiddeld 60% tot 80% van het jaarlijkse verwarmingsgasverbruik over. De cv-ketel draait hoofdzakelijk nog voor warm tapwater en springt bij als piekbelasting tijdens extreme kou. Storingen aan een oude cv-ketel vallen buiten de garantie van de hybride warmtepomp. Valt de ketel uit, dan zit je daardoor alsnog zonder warm water.

## Welke risico's heeft het behouden van een oude cv-ketel?

Het laten hangen van een verouderde cv-ketel brengt meerdere risico's met zich mee:

- **Dubbele installatiekosten:** Het achteraf alsnog moeten vervangen van een cv-ketel leidt tot dubbele installatie- en voorrijkosten. Ook vereist het opnieuw aanpassingen aan het leidingwerk en de inregeling.
- **Schade door vuil:** Bestaande cv-ketels en leidingen moeten hydraulisch schoon zijn. Magnetiet en vuil uit een oud cv-circuit kunnen de platenwisselaar van de nieuwe warmtepomp beschadigen of de garantie doen vervallen.
- **Rendementsverlies door aansturing:** Voor een optimale modulerende afstemming tussen warmtepomp en cv-ketel is een geschikt communicatieprotocol nodig, zoals OpenTherm, EMS of eBUS. Ondersteunt de oude cv-ketel geen OpenTherm? Dan verloopt de aansturing vaak via een traditioneel aan/uit-contact, wat ten koste gaat van de efficiëntie.


| Optie | Direct tegelijk vervangen | Oude cv-ketel laten hangen |
|---|---|---|
| **Geschikt bij ketelleftijd** | Ouder dan 10-12 jaar | Jonger dan 10 jaar (HR107) |
| **Installatiekosten** | Eénmalige voorrij- en montagekosten | Kans op dubbele kosten en hernieuwd inregelen |
| **Aansturing** | Optimaal modulerend (OpenTherm/EMS/eBUS) | Mogelijk beperkt tot aan/uit-schakeling |
| **Systeemrisico** | Schoon leidingnet | Risico op vuil/magnetiet in platenwisselaar |

## Waar moet je als installateur op letten?

Als installateur is het verstandig om de hydraulische staat van het cv-circuit te beoordelen voor plaatsing. Spoel de installatie grondig door om vuil- en magnetietschade aan de platenwisselaar te voorkomen.

Controleer ook de aansturing en het elektrisch vermogen. Een warmtepomp boven de 5 kW thermisch vraagt in veel gevallen om een 3-fase aansluiting voor een optimale verdeling van de belasting.

Met een onderbouwde berekening in EnerCalculatie reken je vooraf snel uit wat het verschil in investering en rendement is tussen wel of niet direct vervangen. Zo geef je de klant direct zekerheid vóór het ondertekenen van de offerte.

Kies je bij de installatie direct voor een verse start, of laat je de bestaande ketel hangen tot de eerste storing optreedt?
`;

export function HybrideWarmtepompAansluitenOpBestaandeCvKetelArticle() {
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
        }}>{markdown}</ReactMarkdown>
    </BlogPostLayout>
  );
}
