import { Button, Card, CardBody, CardFooter, CardHeader, Chip, Image } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] p-10 md:p-16 shadow-primary">
      <div className="max-w-5xl mx-auto text-center space-y-6">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[var(--color-text)]">AI Assistant for Clinicians</h1>
      <p className="text-base md:text-lg text-[var(--color-text)]/90 max-w-3xl mx-auto">Streamline documentation, highlight key moments in calls, and generate compliant summaries—so you can focus on care.</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
      <Link to="/calls">
      <Button size="md" className="rounded-full px-8 py-6 bg-[var(--color-background)] text-[var(--color-primary)] font-semibold hover:bg-[var(--color-surface)] transition-all duration-200 hover:scale-105 active:scale-95">Record New Call</Button>
      </Link>
      <Link to="/dashboard">
      <Button size="md" variant="bordered" className="rounded-full px-8 py-6 border-[var(--color-text)] text-[var(--color-text)] hover:bg-[var(--color-background)]/10 transition-all duration-200 hover:scale-105 active:scale-95">Explore Dashboard</Button>
      </Link>
      </div>
      </div>
      </section>

  <section className="w-full">
      <div className="flex items-center justify-between mb-4">
      <h2 className="text-2xl font-semibold text-[var(--color-text)]">Key Capabilities</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Recording */}
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-all">
      <CardHeader className="flex items-center justify-between p-4">
      <span className="text-[var(--color-text)] font-semibold">Call Recording</span>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Real-time</Chip>
      </CardHeader>
      <CardBody className="p-0">
      <Image removeWrapper className="w-full h-40 object-cover rounded-t-2xl" src="https://pixabay.com/get/g313fce5b25872dc2af1ac221a5865d2e9208863d4fc7f9efe10583cb1828aa88df10b95f2e7c3367022742ccfcb90943_640.jpg" alt="Recording" />
      <p className="text-[var(--color-text)] text-sm p-4">Capture high-quality audio securely with one click. Automatic transcription and speaker detection included.</p>
      </CardBody>
      <CardFooter className="p-4">
      <Link to="/calls">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Start a Call</Button>
      </Link>
      </CardFooter>
      </Card>

      {/* Summaries */}
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-all">
      <CardHeader className="flex items-center justify-between p-4">
      <span className="text-[var(--color-text)] font-semibold">Clinical Summaries</span>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">HIPAA-safe</Chip>
      </CardHeader>
      <CardBody className="p-0">
      <Image removeWrapper className="w-full h-40 object-cover rounded-t-2xl" src="https://pixabay.com/get/g85cd70f12cbb824ee507e68fa589bd9e884e7233b89538715873e48676dee5f0cb956e89f695f3d3635aa68e3bce4f36ea56a7fc242c0034a48247b9bd675487_640.jpg" alt="Summaries" />
      <p className="text-[var(--color-text)] text-sm p-4">Generate concise SOAP-style notes and recommended follow-ups directly from transcripts.</p>
      </CardBody>
      <CardFooter className="p-4">
      <Link to="/dashboard">
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">See Examples</Button>
      </Link>
      </CardFooter>
      </Card>

      {/* Security */}
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-all">
      <CardHeader className="flex items-center justify-between p-4">
      <span className="text-[var(--color-text)] font-semibold">Security</span>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Encrypted</Chip>
      </CardHeader>
      <CardBody className="p-0">
      <Image removeWrapper className="w-full h-40 object-cover rounded-t-2xl" src="https://pixabay.com/get/gcbd080f75b138aed0f819adb2c2b62442a712dce8936bd57a5da86e9d27ae4e73566bbe5558076f154bf9abc10a1012ae9ee13236b8754e274ae3d94a35cf9e8_640.jpg" alt="Security" />
      <p className="text-[var(--color-text)] text-sm p-4">Data is encrypted at rest and in transit. Role-based access controls keep PHI protected.</p>
      </CardBody>
      <CardFooter className="p-4">
      <Link to="/settings/security">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Learn more</Button>
      </Link>
      </CardFooter>
      </Card>
      </div>
      </section>
  <section>
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6">
      <div className="space-y-2">
      <h3 className="text-xl font-semibold text-[var(--color-text)]">HIPAA-Ready by Design</h3>
      <p className="text-sm text-[var(--color-text)]/90">Built with privacy first: least-privilege access, encrypted storage, and comprehensive audit trails.</p>
      <div className="flex flex-wrap gap-2 pt-2">
      <Chip variant="flat" className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">HIPAA</Chip>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Encryption</Chip>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Audit Trails</Chip>
      </div>
      </div>
      <div className="shrink-0">
      <Link to="/settings/security">
      <Button size="md" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">View Compliance</Button>
      </Link>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
