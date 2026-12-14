import { site } from "@/lib/site";
import { paymentTerms, priceTiers } from "@/lib/safe-start";

// Switch between the three pricing choices in the brief with one setting:
// site.priceMode in lib/site.ts ("A" all tiers, "B" starting at, "C" no prices).
export default function PriceBlock() {
  switch (site.priceMode) {
    case "A":
      return (
        <>
          <p className="text-lg font-semibold text-navy-800">Launch pricing</p>
          <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {priceTiers.map((tier) => (
              <div key={tier.users} className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-slate-700">{tier.users}</dt>
                <dd className="font-semibold text-navy-800">{tier.price}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-slate-600">{paymentTerms}</p>
        </>
      );
    case "B":
      return (
        <>
          <p className="text-lg text-slate-700">
            Fixed fee, starting at{" "}
            <span className="text-3xl font-bold text-navy-800">{priceTiers[0].price}</span>{" "}
            for {priceTiers[0].users.toLowerCase()}.
          </p>
          <p className="mt-3 text-slate-600">More than 25 users? Book a call for a quote.</p>
        </>
      );
    case "C":
      return (
        <p className="text-lg text-slate-700">
          Fixed fee by company size. Book a call for a quote.
        </p>
      );
  }
}
