import Clients from "@/components/Clients";
import { allClients, featuredClientIds, featuredClients } from "@/data/business";
import { getDictionary } from "@/lib/dictionaries";

const sortByName = <T extends { name: string }>(list: T[]) =>
  [...list].sort((a, b) => a.name.localeCompare(b.name, "de"));

// Trust proof for the editing side: the Lektorat page and each Lektorat service page.
export default async function ClientsSection() {
  const { editing } = await getDictionary();
  const t = editing.clients;

  return (
    <section id="clients" aria-label={t.title} className="scroll-mt-16 editing__clients">
      <div className="page-x pt-4 pb-3 md:pt-5">
        <Clients
          heading={t.title}
          featured={sortByName(featuredClients)}
          others={sortByName(
            allClients.filter((c) => !(featuredClientIds as readonly string[]).includes(c.id)),
          )}
          showAllLabel={t.showAll}
          showLessLabel={t.showLess}
          externalLabel={t.external}
          previousLabel={t.previous}
          nextLabel={t.next}
        />
      </div>
    </section>
  );
}
