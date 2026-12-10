import { BlogPostLayout } from './BlogPostLayout';
import { blogPosts } from '../../content/blogPosts';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const post = blogPosts.find((p) => p.slug === 'warmtepomp-plat-dak-geluidseisen-trillingsdemping')!;

const markdown = `
Sinds 1 april 2021 geldt op grond van het Besluit bouwwerken leefomgeving (BBL) dat een buiten opgestelde warmtepomp 's nachts (tussen 23:00 en 07:00 uur) maximaal 40 dB(A) geluid mag veroorzaken op de perceelsgrens of bij een te openen raam van aangrenzende woningen. Overdag geldt een grens van maximaal 45 dB(A). Je voorkomt geluidsoverlast door het klankbordeffect door de buiteneenheid trillingsvrij te monteren met de juiste opstelbalken of veerelementen, massa toe te voegen met betonplaten, en het leidingwerk flexibel te ontkoppelen.

## Oorzaken van het klankbordeffect op een plat dak

Houten dakconstructies en houtskeletdaken bezitten weinig eigenmassa. Hierdoor veroorzaken trillingen van de compressor en ventilator gemakkelijk resonantie en een klankbordeffect in onderliggende ruimten. Massief betonnen daken bieden door hun hoge eigenmassa en stijfheid veel betere weerstand tegen deze trillingen.

## Geschikte trillingsdempers en opstelbalken per daktype

Om directe trillingsoverdracht te voorkomen, plaats je de buiteneenheid op trillingsdempende rubberen opstelbalken (zoals Big Foot balken) of elastomere dempingsmatten. Bij houten of buigslappe daken zijn stalen veerelementen of specifieke polyurethaan-trillingsdempers effectiever dan standaard rubber om laagfrequente trillingen van de compressor te absorberen. Het toevoegen van extra massa, zoals een zware betonplaat op dempingsmatten onder de opstelbalken, helpt daarnaast om resonantie op lichte daken te verminderen.

| Daktype | Geadviseerde ontkoppeling | Effect op trillingen |
| :--- | :--- | :--- |
| Massief beton | Rubberen opstelbalken of elastomere matten | Vangt basistrillingen op in combinatie met de stijve dakmassa. |
| Houten dakconstructie | Stalen veerelementen of polyurethaan-dempers | Absorbeert laagfrequente compressortrillingen effectiever. |
| Lichte dakconstructie | Zware betonplaat op dempingsmatten | Voegt extra massa toe om resonantie te verminderen. |

## Het leidingwerk en de doorvoeren trillingsvrij ontkoppelen

Trillingen verplaatsen zich niet alleen via de voeten van de warmtepomp, maar ook via het leidingwerk naar het gebouw. Dit voorkom je door direct achter de buiteneenheid flexibele leidingen of RVS-compensatoren toe te passen. Vermijd bij muur- en dakdoorvoeren contactgeluid door leidingen contactvrij te monteren met isolatiemateriaal en leidingbeugels met een rubberen inlaag te gebruiken.

## Praktisch advies voor de installateur

Als installateur voorkom je geluidsklachten door de dakconstructie vooraf te beoordelen. Vraagt een warmtepomp boven de 5 kW thermisch in veel gevallen om een 3-fase aansluiting voor een optimale verdeling van de belasting? Neem de meerkosten voor trillingsdemping, betonplaten of flexibele leidingen direct op in je offerte, zodat het systeem meteen aan de norm van 40 dB(A) voldoet.

Staan de juiste dempers en flexibele leidingen al op jouw installatiechecklist voor het volgende platte dak?
`;

export function WarmtepompPlatDakGeluidseisenTrillingsdempingArticle() {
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
