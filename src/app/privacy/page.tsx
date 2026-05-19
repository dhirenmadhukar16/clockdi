import { Badge } from "@/components/ui/badge";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl space-y-12">
      <div className="space-y-4">
        <Badge variant="outline" className="border-primary/20 text-primary">Data Protection</Badge>
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Privacy Policy</h1>
        <p className="text-muted-foreground">Last Updated: October 2023</p>
      </div>

      <div className="prose prose-lg max-w-none text-muted-foreground space-y-8 leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">1. Information We Collect</h2>
          <p>
            ClockPulse Digital (Clock Systems Pvt Ltd) collects professional information when you request a quote, inquire about technical services, or sign up for our Industry Intelligence journal. This may include your name, work email, hospital/organization name, and contact number.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">2. Use of Information</h2>
          <p>
            Your information is used exclusively to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Process equipment quotations and technical briefs.</li>
            <li>Coordinate service visits and maintenance schedules.</li>
            <li>Provide updates on regulatory compliance and product innovations.</li>
            <li>Manage your device's Digital Passport history.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">3. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your clinical and organizational data. We do not sell or lease your personal information to third parties. Access to your organization's maintenance records via the Digital Passport portal is restricted to authorized personnel.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">4. Digital Passport Portal</h2>
          <p>
            Users of our Digital Passport system acknowledge that equipment records (serial numbers, installation dates, and service history) are stored on our secure servers to facilitate lifecycle management and NABH compliance.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">5. Cookies and Tracking</h2>
          <p>
            Our website uses minimal cookies to enhance your browsing experience and analyze traffic patterns. We do not use intrusive tracking or behavioral advertising.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-headline font-bold text-primary">6. Contact Us</h2>
          <p>
            If you have questions regarding our privacy practices or wish to request the deletion of your professional data, please contact us at CLOCKMEDICALSYSTEM@GMAIL.COM.
          </p>
        </section>
      </div>
    </div>
  );
}
