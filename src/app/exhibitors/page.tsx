import type { Metadata } from "next";
import { ExhibitorFilter } from "@/components/ExhibitorFilter";
import { PageHeader } from "@/components/PageHeader";
import { EVENT_INFO } from "@/data/event";

export const metadata: Metadata = {
  title: "出店情報",
  description: `${EVENT_INFO.title}の出展ブース。演奏と同じ会場の中にあります。`,
};

export default function ExhibitorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Exhibitors"
        title="出店情報"
        lede="食事も、作り手も、演奏と同じ館の中です。音を聴きに来た人が、その足で出会えます。"
        crumb="出店情報"
        tone="kinka"
      />
      <div className="page-wrap exhibitors">
        <ExhibitorFilter />
      </div>
    </>
  );
}
