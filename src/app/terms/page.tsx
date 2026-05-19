import { Badge } from "@/components/ui/badge";

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl space-y-12">
      <div className="space-y-4">
        <Badge variant="outline" className="border-primary/20 text-primary">Legal Documentation</Badge>
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Terms of Service</h1>
        <p className="text-muted-foreground">Last Updated: October 2023</p>
      </div>

      <div className="prose prose-lg max-w-none text-muted-foreground space-y-8 leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">1. Agreement to Terms</h2>
          <p>
            By accessing or using the services provided by Clock Systems Pvt Ltd (operating as ClockPulse Digital), you agree to be bound by these Terms of Service. If you do not agree to all of these terms, do not use our services or purchase our medical equipment.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">2. Medical Equipment Compliance</h2>
          <p>
            All products sold by ClockPulse Digital are manufactured according to ISO 13485:2016 standards. Buyers are responsible for ensuring that the installation and use of such equipment comply with local medical regulations, including NABH and JCI accreditation requirements where applicable.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">3. Quotations and Pricing</h2>
          <p>
            Prices for precision machinery and spare parts are subject to change without notice. Quotations provided by our technical team are valid for 30 days unless otherwise specified. We reserve the right to refuse service or cancel orders in the event of pricing errors.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">4. Warranty and Liability</h2>
          <p>
            We offer a standard 1-year limited warranty on most precision machinery. This warranty does not cover consumables (e.g., O-rings, filters) or damage resulting from unauthorized repair or improper sterilization. ClockPulse Digital is not liable for indirect or consequential damages arising from equipment downtime.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">5. Intellectual Property</h2>
          <p>
            The designs, logos, and technical documentation available on this site are the property of Clock Systems Pvt Ltd. Unauthorized reproduction or distribution of technical manuals or proprietary engineering specifications is strictly prohibited.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">6. Governing Law</h2>
          <p>
            These terms are governed by the laws of India. Any disputes arising from these terms or the use of our products shall be subject to the exclusive jurisdiction of the courts in New Delhi, Delhi.
          </p>
        </section>
      </div>
    </div>
  );
}
