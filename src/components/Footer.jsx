import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-dark-border">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-text-muted font-mono">
          {"<"}AS{" />"}
        </p>
        <p className="text-sm text-text-muted flex items-center gap-1.5">
          Built with
          <Heart size={14} className="text-accent fill-accent" />
          &amp; Python-fueled determination
        </p>
        <p className="text-xs text-text-muted">
          &copy; {new Date().getFullYear()} Aron Shrestha
        </p>
      </div>
    </footer>
  );
}
