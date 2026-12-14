import { site } from "@/lib/site";
import { btnPrimary } from "@/lib/ui";

// Every "Book a call" button goes to the Microsoft Bookings page in a new tab
// (a link, not an embedded calendar: more reliable on phones).
export default function BookCallLink({
  children = "Book a 20-minute call",
  className = btnPrimary,
  onClick,
}: {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={site.bookingsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={onClick}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
