"use client";

import type { ServicePackage } from "@prisma/client";
import { Card, Field, FormError, Select, SubmitButton, TextArea, Toggle, useActionForm } from "@/components/admin/ui";
import { savePackage } from "@/app/admin/actions/content";
import { divisions } from "@/content/site";

export function PackageForm({ item }: { item: ServicePackage | null }) {
  const { state, onSubmit, pending } = useActionForm(savePackage.bind(null, item?.id ?? null), {});
  return (
    <form onSubmit={onSubmit} className="grid gap-6 xl:grid-cols-2">
      <Card className="grid h-fit gap-5">
        <h2 className="font-display font-bold text-forest-900">English</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Select label="Division" name="division" defaultValue={item?.division ?? "COMMUNICATIONS"} options={divisions.map((d) => ({ value: d.key, label: d.title }))} />
          <Select label="Type" name="kind" defaultValue={item?.kind ?? "PACKAGE"} options={[
            { value: "PACKAGE", label: "Package" }, { value: "RETAINER", label: "Monthly retainer" }, { value: "SUBSCRIPTION", label: "Subscription" },
            { value: "PROGRAM", label: "Program" }, { value: "PARTNERSHIP", label: "Partnership" },
          ]} />
        </div>
        <Field label="Package name" name="name" defaultValue={item?.name} required />
        <TextArea label="Short description" name="summary" defaultValue={item?.summary} rows={2} required />
        <TextArea label="What’s included (one per line)" name="features" defaultValue={item?.features} rows={6} required />
        <Field label="Price label" name="priceLabel" defaultValue={item?.priceLabel} placeholder="e.g. From $1,500 / month" hint="Leave empty to show “Custom quote”." />
      </Card>
      <div className="grid h-fit gap-6">
        <Card className="grid gap-5">
          <h2 className="font-display font-bold text-forest-900">Français <span className="text-sm font-normal text-slate-ink">(English is shown when empty)</span></h2>
          <Field label="Nom du forfait" name="nameFr" defaultValue={item?.nameFr} />
          <TextArea label="Description courte" name="summaryFr" defaultValue={item?.summaryFr} rows={2} />
          <TextArea label="Contenu (une ligne par élément)" name="featuresFr" defaultValue={item?.featuresFr} rows={6} />
          <Field label="Prix" name="priceLabelFr" defaultValue={item?.priceLabelFr} placeholder="ex. À partir de 1 500 $ / mois" />
        </Card>
        <Card className="grid gap-4">
          <Toggle label="Recommended" name="highlighted" defaultChecked={item?.highlighted} hint="Shown with a highlighted card." />
          <Toggle label="Published" name="published" defaultChecked={item?.published ?? true} />
          <Field label="Sort order" name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
          <FormError {...state} />
          <div><SubmitButton pending={pending}>Save package</SubmitButton></div>
        </Card>
      </div>
    </form>
  );
}
