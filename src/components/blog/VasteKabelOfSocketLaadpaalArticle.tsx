import { BlogPostLayout } from './BlogPostLayout';
import { blogPosts } from '../../content/blogPosts';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const post = blogPosts.find((p) => p.slug === 'vaste-kabel-of-socket-laadpaal')!;

const markdown = `
Kies je voor dagelijks laadgemak of voor flexibiliteit en een strakke gevel? Bij een vaste kabel plug je direct in zonder een kabel uit de kofferbak te halen, terwijl een socket laadpaal meer vrijheid geeft bij vervanging en de gevel netter houdt.

## Gebruiksgemak versus slijtage en kabelvervanging

Een laadpaal met vaste kabel biedt het hoogste dagelijkse gebruiksgemak. Je hoeft de laadkabel niet steeds uit de auto te pakken en vast te koppelen aan de lader.

Daartegenover staat een hoger risico op slijtage. Kabels die continu buiten aan de lader hangen, zijn blootgesteld aan UV-straling, vocht en vuil.

Bij fysieke schade aan een vaste kabel moet de reparatie of vervanging vaak door een installateur aan de binnenzijde van het laadstation worden uitgevoerd. Bij een socket-model vervang je een losse Mode 3-kabel simpelweg zelf.

## Flexibiliteit, diefstalbeveiliging en aanschafkosten

In Europa is de Type 2 stekker (Mennekes, conform IEC 62196-2) de norm voor AC-laadpunten thuis en openbaar. Met een socket laadpaal blijf je flexibel, omdat je door een passende losse kabel te gebruiken zowel Type 1 als Type 2 voertuigen kunt laden.

Tegen diefstal van een losse kabel bieden moderne socket laders van merken zoals Easee, Zaptec en Wallbox een oplossing. Je kunt de laadkabel via de app vergrendeld houden in de socket.

Qua aanschaf is de basisunit van een socket laadpaal vaak scherper geprijsd of gelijk aan een uitvoering met vaste kabel. Wel heb je een losse kabel nodig als deze niet bij de auto geleverd is. Zonder opgerolde kabel geeft een socket bovendien een strakker aanzicht aan de gevel.

| Eigenschap | Vaste kabel | Socket laadpaal |
| :--- | :--- | :--- |
| **Dagelijks gemak** | Hoog, direct inpluggen | Kabel uit auto pakken |
| **Slijtage buiten** | Hoger risico (UV, vocht) | Lagere slijtage (opbergen in auto) |
| **Kabel vervanging** | Vaak via installateur | Direct door gebruiker zelf |
| **Flexibiliteit voertuig** | Vaste stekker | Type 1 en Type 2 mogelijk |
| **Aanzicht gevel** | Zichtbare opgerolde kabel | Strak aanzicht zonder kabel |

## Wat betekent de keuze voor de installateur?

Stem het advies af op de wens van de klant voor direct gemak versus esthetiek en flexibiliteit. Een 11 kW laadpaal trekt continu 16A per fase op een 3x25A hoofdaansluiting.

Zonder Dynamic Load Balancing (actieve meting van het totale woningverbruik via de P1-poort van de slimme meter of CT-spoelen) is het risico op het aanspreken van de hoofdzekering erg hoog bij gelijktijdig gebruik van andere zware apparaten.

Neem in de offerte bij langere afstanden ook de juiste kabeldiameter op. Dit voorkomt dat het spanningsverlies de adviesnorm van 2% tot 3% overschrijdt en laadstoringen veroorzaakt.

Welke optie sluit het beste aan bij jouw dagelijkse laadroutine?
`;

export function VasteKabelOfSocketLaadpaalArticle() {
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
