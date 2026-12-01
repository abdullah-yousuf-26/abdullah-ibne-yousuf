import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-fg/10 px-6 py-8 text-center text-sm text-muted">
     © {new Date().getFullYear()} {profile.name}. All rights reserved. Developed by TouchPad <span className="text-green-500">Solutions</span>.
    </footer>
  );
}
