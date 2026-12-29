import { BlogPostLayout } from './BlogPostLayout';
import { blogPosts } from '../../content/blogPosts';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const post = blogPosts.find((p) => p.slug === 'netbeheerders-zetten-slimme-apparaten-in-tegen-netcongestie')!;

const markdown = `
Netbeheerders en energieleveranciers hebben in november 2026 voor het eerst 16.000 slimme thuisbatterijen, laadpalen en warmtepompen geautomatiseerd ingezet om netcongestie te verminderen. Samen leverden deze apparaten 86 megawatt aan flexibel vermogen op, wat overeenkomt met de stroomvraag van de gemeente Zeist.

## Hoe netbeheerders thuisbatterijen en warmtepompen slim aansturen

Systeembeheerders TenneT, Enexis, Liander en Stedin werkten hiervoor samen met energieleveranciers Eneco, Essent, Frank Energie, Vattenfall en Zonneplan, meldt Netbeheer Nederland. Via de digitale platforms GOPACS en EDSN zijn de apparaten in november 2026 in totaal 8 keer geactiveerd tijdens de avondpiek tussen 16.00 en 21.00 uur.

De geautomatiseerde sturing vond plaats in regio's met netcongestie: Gelderland, Utrecht en delen van Flevoland en Noord-Brabant. Tijdens deze piekmomenten leverden thuisbatterijen stroom terug aan het net. Tegelijkertijd draaiden laadpalen en warmtepompen tijdelijk op een lager vermogen met behoud van comfort.

Volgens EDSN is deze inzet van 86 megawatt de eerste fase van een opschaling. Het doel is om door te groeien naar 50.000 tot 70.000 huishoudens en een totaal van 255 megawatt aan flexibel vermogen.

## Vergoeding voor huiseigenaren bij het ontlasten van het stroomnet

Als huiseigenaar kun je jouw thuisbatterij, laadpaal of warmtepomp beschikbaar stellen voor het ontlasten van het stroomnet. Je ontvangt hiervoor een vergoeding via je energieleverancier.

Netbeheerders vergoeden marktpartijen in de aanbesteding met 60 tot 120 euro per kilowatt per jaar. Welk deel hiervan bij jou terechtkomt, hangt af van de afspraken met je energieleverancier.

## Gevolgen voor installateurs: slimme HEMS-integratie

Voor installateurs betekent deze ontwikkeling dat apparaten voorbereid moeten zijn op geautomatiseerde externe aansturing. Zorg bij nieuwe installaties dat apparatuur geschikt is voor integratie in een Home Energy Management System (HEMS). Zo stem je je advies en offertes direct af op de toekomstige vraag van de markt.

## Dit kun je nu zelf doen

- Controleer bij aanschaf of een thuisbatterij, laadpaal of warmtepomp extern kan worden aangestuurd.
- Vraag bij je energieleverancier naar de voorwaarden en vergoedingen voor het beschikbaar stellen van flexibel vermogen.
- Zorg dat slimme apparaten in huis gekoppeld kunnen worden aan een Home Energy Management System (HEMS).
`;

export function NetbeheerdersZettenSlimmeApparatenInTegenNetcongestieArticle() {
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
