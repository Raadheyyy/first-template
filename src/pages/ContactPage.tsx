export default function ContactPage() {
  return (
    <div className="pt-32 pb-20 container-content px-8 md:px-14 min-h-screen bg-background flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Contact Info and Form */}
        <div>
          <h1 className="text-5xl md:text-7xl text-ink font-display font-light mb-8">get in <span className="text-gold italic font-normal">touch</span></h1>
          <p className="text-ink/70 mb-12 max-w-md">
            Whether you have a specific project in mind or simply want to explore possibilities, we are here to listen and collaborate.
          </p>

          <form className="flex flex-col gap-8 mb-16">
            <div className="relative">
              <input type="text" id="name" required className="w-full bg-transparent border-b border-border py-2 text-ink focus:outline-none focus:border-ink transition-colors peer placeholder-transparent" placeholder="Name" />
              <label htmlFor="name" className="absolute left-0 top-2 text-[11px] tracking-luxe uppercase text-ink/40 transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-gold peer-valid:-top-4 peer-valid:text-[9px]">Name</label>
            </div>

            <div className="relative mt-4">
              <input type="email" id="email" required className="w-full bg-transparent border-b border-border py-2 text-ink focus:outline-none focus:border-ink transition-colors peer placeholder-transparent" placeholder="Email" />
              <label htmlFor="email" className="absolute left-0 top-2 text-[11px] tracking-luxe uppercase text-ink/40 transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-gold peer-valid:-top-4 peer-valid:text-[9px]">Email Address</label>
            </div>

            <div className="relative mt-4">
              <textarea id="message" rows={4} required className="w-full bg-transparent border-b border-border py-2 text-ink focus:outline-none focus:border-ink transition-colors peer placeholder-transparent resize-none" placeholder="Message"></textarea>
              <label htmlFor="message" className="absolute left-0 top-2 text-[11px] tracking-luxe uppercase text-ink/40 transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-gold peer-valid:-top-4 peer-valid:text-[9px]">Project Details</label>
            </div>

            <button type="button" className="mt-4 self-start bg-ink text-background px-8 py-3 text-[11px] tracking-luxe uppercase hover:bg-gold transition-colors duration-300">
              Submit Inquiry
            </button>
          </form>
        </div>

        {/* Map and Address */}
        <div className="h-full flex flex-col gap-8">
          <div className="w-full aspect-square md:aspect-[4/3] bg-muted relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
            {/* Google Maps Embed */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3660.0834397553594!2d74.61913047541637!3d26.464734979198806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396f84d8964fd069%3A0xc72b4e8fe4826b01!2sDesign%20Ahead%20Architects%20%7C%20Architect%20in%20Ajmer!5e1!3m2!1sen!2sin!4v1777789885828!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title="Design Ahead Location"
            ></iframe>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-[10px] tracking-luxe uppercase text-gold mb-2">Visit Us</div>
              <address className="not-italic text-sm text-ink/80 flex flex-col gap-1">
                <p>54, Pushkar Road, Navgrah Colony</p>
                <p>Ajmer, Rajasthan 305001</p>
                <p className="mt-2">Monday — Friday</p>
                <p>10:00 AM — 6:00 PM</p>
              </address>
            </div>
            <div>
              <div className="text-[10px] tracking-luxe uppercase text-gold mb-2">Connect</div>
              <div className="flex flex-col gap-1 text-sm text-ink/80">
                <a href="tel:+919829068250" className="hover:text-gold transition-colors">+91 98290 68250</a>
                <a href="mailto:hello@designaheadarchitects.in" className="hover:text-gold transition-colors">hello@designaheadarchitects.in</a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
