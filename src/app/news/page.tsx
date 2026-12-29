import type { Metadata } from "next";
import { EditorialFeature, EditorialRows } from "@/components/interior/editorial";
import { InteriorFrame, PageMast, SectionHeading } from "@/components/interior/frame";
import { company } from "@/data/site";
import { localizedAlternates } from "@/lib/i18n";
import { listPublishedNews } from "@/lib/news-automation";
import { ContentPagination, getPageNumber, getPageSlice } from "@/components/content-pagination";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fire Pump Industry News",
  description: "Independent editorial summaries of verified fire protection, data center and industrial fire-water industry updates.",
  alternates: localizedAlternates("/news"),
  openGraph: {
    title: "Fire Pump Industry News | GRIMM PUMP",
    description: "Verified industry updates with source attribution and independent editorial analysis.",
    url: `${company.website}/news`,
  },
};

type NewsPageProps = { searchParams: Promise<{ page?: string }> };

export default async function NewsPage({ searchParams }: NewsPageProps) {
  const news = await listPublishedNews();
  const { page } = await searchParams;
  const pageSize = 4;
  const pagedNews = getPageSlice(news, getPageNumber(page), pageSize);
  const [featured, ...rest] = pagedNews.items.map((item) => ({
    href: `/news/${item.slug}`, title: item.title, image: item.coverImageUrl, text: item.summary,
    label: item.sourceName, date: (item.publishAt || item.sourcePublishedAt).slice(0, 10),
  }));

  return (
    <InteriorFrame path="/news" breadcrumbs={[{ label: "News" }]}>
      <PageMast eyebrow="Resources" title="Industry news" text="External industry updates with original sources and publication dates." />
      <section className="interior-shell interior-band">
        {getPageNumber(page)===1 && <article><a href="/industry-news/jockey-pump-separate-duty.html"><img src="/industry-news/jockey-pump-separate-duty.webp" alt="A slender red jockey pump beside a much larger electric pump on a red skid in a clean equipment showroom, side view with natural light" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-29">29 December 2026</time></small><h2>A separate duty line for the jockey pump</h2><p>A tender schedule can put the jockey pump immediately below the main pump. Copying the flow and head down one row would turn a neat quotation into a very expensive misunderstanding.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/fire-pump-quote-driver-scope.html"><img src="/industry-news/fire-pump-quote-driver-scope.webp" alt="Separate red electric motor and diesel driver on adjoining fire pump bases in a large industrial equipment showroom with a visible diesel radiator" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-28">28 December 2026</time></small><h2>What does the diesel pump price include?</h2><p>A price comparison can go wrong before anyone looks at the pump curves. One bidder includes a diesel engine and its accessories in the pump line. Another lists some of those items elsewhere. The total at the bottom of each line now covers different equipment.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/multi-unit-pump-quote.html"><img src="/industry-news/multi-unit-pump-quote.webp" alt="Red industrial fire pump on a steel base with diesel engine and adjacent slender vertical pressure maintenance pump in a plant room" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-27">27 December 2026</time></small><h2>Quoting EDJ fire pump sets for a nine-unit warehouse scheme</h2><p>The cost plan has a line for every lease. The pump schedule may have one line covering several of them. Which document should the supplier use?</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/warehouse-stripout-pump-removal-register.html"><img src="/industry-news/warehouse-stripout-pump-removal-register.webp" alt="A red industrial fire pump assembly on its base in a dedicated plant room seen through a doorway into a mostly empty warehouse" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-26">26 December 2026</time></small><h2>Does the fire pump appear on the strip-out list?</h2><p>A warehouse can be empty of racks and conveyors while the plant room still contains equipment that belongs to the building owner.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/warehouse-pump-package-owner.html"><img src="/industry-news/warehouse-pump-package-owner.webp" alt="A red skid mounted fire pump set with electric motor and diesel engine in a clean industrial plant room" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-23">23 December 2026</time></small><h2>Who owns the fire pump enquiry on a leased warehouse?</h2><p>Two teams can ask for the same pump package under different project names. One quotation goes to the building contractor and another to the future occupier.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/warehouse-pump-receiving-address.html"><img src="/industry-news/warehouse-pump-receiving-address.webp" alt="A red industrial fire pump skid with a motor, diesel drive and red piping in a distribution centre receiving bay with pallet racking" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-22">22 December 2026</time></small><h2>A Sydney warehouse order needs an address for the pump skid</h2><p>The office raising an order, the yard taking delivery and the building where a fire pump will be installed can have three different addresses.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/cold-store-pump-quote-revisions.html"><img src="/industry-news/cold-store-pump-quote-revisions.webp" alt="Engineering plans on a table in front of a red pump set and insulated warehouse loading doors" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-21">21 December 2026</time></small><h2>A cold store quote needs a drawing revision beside the price</h2><p>A landlord sends a warehouse outline on Monday. On Friday the tenant sends a plan that puts a freezer inside it. Which drawing did the pump supplier price?</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/warehouse-fit-out-handover.html"><img src="/industry-news/warehouse-fit-out-handover.webp" alt="Tall warehouse racks awaiting conveyors with a folded equipment layout on a foreground table" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-20">20 December 2026</time></small><h2>The warehouse is complete. The automation still has to go in.</h2><p>A building completion date makes a tempting deadline for closing the equipment file. At an automated warehouse it can be too early.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/multi-block-pump-service-index.html"><img src="/industry-news/multi-block-pump-service-index.webp" alt="Five separate warehouse buildings along a service road seen from above" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-19">19 December 2026</time></small><h2>Eleven units, five blocks and a pump service call</h2><p>A tenant reports a fault using the number above the loading bay. The service engineer has a drawing filed under a block letter. Somewhere between the two sits a facilities desk trying to match the addresses.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/two-level-logistics-quote.html"><img src="/industry-news/two-level-logistics-quote.webp" alt="Cutaway architectural model of a two-storey urban logistics building with a shared service room and separate tenant bays" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-17">17 December 2026</time></small><h2>Who buys the pump package in a multi-tenant warehouse?</h2><p>An equipment allowance can appear twice when the landlord and a future tenant price the same service room.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/logistics-parks-freight-lines.html"><img src="/industry-news/logistics-parks-freight-lines.webp" alt="Warehouse development plots beside a rail line, with a rolled plan and three site photographs on a desk" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-16">16 December 2026</time></small><h2>Three logistics parks, three delivery addresses</h2><p>A shared purchasing agreement can settle an equipment price long before anyone knows what it will cost to deliver to each gate.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/multi-unit-pump-enquiry-register.html"><img src="/industry-news/multi-unit-pump-enquiry-register.webp" alt="A row of industrial warehouses with adjacent loading yards in morning light" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-15">15 December 2026</time></small><h2>How many pump enquiries does a five-unit industrial park need?</h2><p>Base the enquiry count on separately approved equipment schedules. The number of buildings on a site plan cannot establish how many pump packages a project requires.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/phased-project-quote-validity.html"><img src="/industry-news/phased-project-quote-validity.webp" alt="White industrial building models on a planning desk with drawings" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-14">14 December 2026</time></small><h2>When should a phased development refresh its pump budget?</h2><p>Refresh a budget when a phase gains a purchasing date, the scope changes or the quoted validity period ends. A public investment announcement alone gives a supplier very little information about delivery timing.</p></div></a></article>}
{getPageNumber(page)===1 && <article><a href="/industry-news/warehouse-expansion-pump-quote.html"><img src="/industry-news/warehouse-expansion-pump-quote.webp" alt="Distribution warehouse with high storage racks and red overhead pipework" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /><div><small><time dateTime="2026-12-13">13 December 2026</time></small><h2>One warehouse replaces two. Which fire pump records still apply?</h2><p>When several distribution operations move into one building, keep the old equipment schedules separate from the approved requirements for the new site.</p></div></a></article>}
{featured ? (
          <div className="interior-split">
            <div><h2 className="sr-only">Featured update</h2><div className="interior-news-feature"><EditorialFeature item={featured} linkText="Read update" /></div></div>
            {rest.length > 0 && <div><SectionHeading title="Industry updates" /><EditorialRows items={rest} linkText="Read update" /></div>}
          </div>
        ) : <div className="interior-empty"><h2>No industry updates are published</h2></div>}
        <ContentPagination currentPage={pagedNews.currentPage} totalItems={news.length} pageSize={pageSize} pathname="/news" />
      </section>
    </InteriorFrame>
  );
}
