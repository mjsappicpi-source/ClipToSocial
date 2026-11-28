import FacebookIcon from './FacebookIcon';
import InstagramIcon from './InstagramIcon';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B1220] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-2 text-sm">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-serif text-2xl font-semibold text-white tracking-tight inline-block"
            >
              ClipToSocial
            </a>
            <p className="text-slate-400">
              Looking to automate your business? Explore{' '}
              <a
                href="https://paxovi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 hover:text-white underline underline-offset-4 transition-colors"
              >
                Paxovi.com
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
            <a
              href="https://www.instagram.com/cliptosocial/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ClipToSocial on Instagram (opens in a new tab)"
              className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
            >
              <InstagramIcon className="w-6 h-6" />
              <span>@cliptosocial</span>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61597062989377"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ClipToSocial on Facebook (opens in a new tab)"
              className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
            >
              <FacebookIcon className="w-6 h-6" />
              <span>Facebook</span>
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy');
              }}
              className="text-slate-200 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms');
              }}
              className="text-slate-200 hover:text-white transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-slate-400">
          <p>&copy; 2026 ClipToSocial. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
