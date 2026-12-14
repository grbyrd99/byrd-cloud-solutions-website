import BookCallLink from "./BookCallLink";
import { btnPrimary } from "@/lib/ui";

// Sticky "Book a call" bar on phones (brief section 6). Hidden from md up,
// where the header shows its own button.
export default function MobileBookBar() {
  return (
    <>
      <div
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 pt-3 backdrop-blur md:hidden"
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      >
        <BookCallLink className={`${btnPrimary} w-full`} />
      </div>
      {/* Spacer so the bar never covers the end of the footer. */}
      <div aria-hidden="true" className="h-20 md:hidden" />
    </>
  );
}
