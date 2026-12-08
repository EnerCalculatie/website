import { BlogPostLayout } from './BlogPostLayout';
import { blogPosts } from '../../content/blogPosts';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const post = blogPosts.find((p) => p.slug === 'geen-dubbele-energiebelasting-thuisbatterij-2027')!;

const markdown = `
Staatssecretaris Eelco Eerenberg van Financiën maakte op 7 december 2026 bekend dat energieleveranciers vanaf 1 januari 2027 dubbele energiebelasting bij thuisbatterijen kunnen voorkomen. Met dit besluit waarborgt het kabinet de financiële haalbaarheid van energie-opslag voor consumenten en bedrijven.

## Geen dubbele belasting voor thuisbatterij vanaf 2027
Door de afschaffing van de salderingsregeling per 1 januari 2027 vervalt de mogelijkheid om teruggeleverde stroom weg te strepen tegen afgenomen stroom. Dit dreigde te leiden tot een dubbele heffing van energiebelasting, omdat standaard elektriciteitsmeters geen onderscheid maken tussen direct woningverbruik en netstroom die tijdelijk in een batterij wordt opgeslagen.

Om dit fiscale knelpunt op te lossen, maakt het kabinet verrekening mogelijk via een beleidsbesluit van de Belastingdienst. Een wetswijziging is hier niet voor nodig. Een energieleverancier moet met een slimme meter en een goedgekeurde administratieve methode aantonen welk deel van de ingekochte stroom uitsluitend is opgeslagen en daarna aan het net is teruggeleverd. Deze reken- en meetmethode is ontwikkeld door Zonneplan, getoetst door TNO en juridisch onderbouwd door Loyens & Loeff.

Energieleveranciers zijn overigens niet verplicht om dit rekenmodel direct op 1 januari 2027 in te voeren. Leveranciers die de administratie nog niet op orde hebben, kunnen de methode later implementeren.

## Wat betekent het schrappen van dubbele belasting voor jou?
De vrijstelling geldt uitsluitend voor netstroom die in de thuisbatterij wordt opgeslagen en later weer het stroomnet op gaat. Opgeslagen stroom die je thuis zelf consumeert, blijft normaal belast.

Het schrappen van de dubbele belasting beschermt het rendement en de terugverdientijd van thuisbatterijen in combinatie met dynamische energiecontracten en het handelen op onbalansmarkten. Het kabinet stimuleert deze uitrol om piekbelasting en netcongestie te verminderen. Voor elektrische auto's die geschikt zijn voor bidirectioneel laden (Vehicle-to-Grid) is per 1 januari 2027 nog geen fiscale oplossing voorhanden vanwege de mobiele aard en wisselende laadlocaties.

## De gevolgen voor installateurs van thuisbatterijen
Het besluit geeft direct duidelijkheid bij offertes voor opslagsystemen richting 2027. Je kunt klanten onderbouwen dat handelen met een thuisbatterij na het wegvallen van de salderingsregeling niet fiscaal wordt afgestraft. Wijs de klant in het adviesgesprek wel op het belang van een energieleverancier die deze verrekenmethode ondersteunt.

## Vervolgstappen voor je thuisbatterij
- Controleer of de meter in de meterkast geschikt is om als slimme meter de juiste data door te geven.
- Vraag bij je energieleverancier na wanneer zij het administratieve rekenmodel voor de belastingvrijstelling implementeren.
- Bekijk hoe een thuisbatterij in combinatie met een dynamisch contract past binnen jouw stroomverbruik.
`;

export function GeenDubbeleEnergiebelastingThuisbatterij2027Article() {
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
