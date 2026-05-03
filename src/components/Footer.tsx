import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="py-24 bg-background">
      <div className="container-projects px-8 md:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-border/50 pt-16">
          <div className="md:col-span-6 lg:col-span-4">
            <Link to="/" className="text-3xl text-gold-gradient font-display italic mb-4 inline-block hover:opacity-80 transition-opacity">Design Ahead</Link>
            <p className="text-xs text-ink/60 max-w-xs leading-relaxed">
              Architecture & interior design studio crafting timeless spaces since 2009.
            </p>
          </div>
          
          <div className="md:col-span-6 lg:col-span-4">
            <div className="text-[10px] tracking-luxe uppercase text-ink font-medium mb-6">Studio</div>
            <address className="not-italic text-sm text-ink/80 flex flex-col gap-2">
              <p>54, Pushkar Road, Navgrah Colony</p>
              <p>Ajmer, Rajasthan 305001</p>
            </address>
          </div>
          
          <div className="md:col-span-6 lg:col-span-4">
            <div className="text-[10px] tracking-luxe uppercase text-ink font-medium mb-6">Contact</div>
            <div className="flex flex-col gap-2 text-sm text-ink/80">
              <a href="tel:+919829068250" className="hover:text-gold transition-colors">+91 98290 68250</a>
              <a href="mailto:hello@designaheadarchitects.in" className="hover:text-gold transition-colors">hello@designaheadarchitects.in</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
