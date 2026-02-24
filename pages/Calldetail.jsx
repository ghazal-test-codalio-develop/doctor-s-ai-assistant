import { useParams } from "react-router-dom";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Progress } from "@heroui/react";
import React, { useState } from "react";

export default function Calldetail() {
    const [playing, setPlaying] = useState(false);
    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="space-y-4">
      {/* Breadcrumbs substitute */}
      <div className="text-sm flex items-center gap-2 text-[var(--color-text)]/80">
      <a href="/calls" className="text-[var(--color-text)] hover:text-[var(--color-primary)]">Calls</a>
      <span className="text-[var(--color-text)]/60">/</span>
      <span className="text-[var(--color-text)]">Detail</span>
      </div>

      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6">
      <div className="flex items-center gap-4">
      <Avatar className="w-12 h-12" />
      <div>
      <h3 className="text-xl font-semibold text-[var(--color-text)]">Alex Johnson</h3>
      <div className="flex gap-2 mt-1">
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Ready</Chip>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">18:24</Chip>
      </div>
      </div>
      </div>
      <div className="flex gap-2">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open Summary</Button>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Download</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Playback Controls (full width) */}
      <div className="lg:col-span-3 rounded-2xl bg-[var(--color-surface)]/80 border border-[var(--color-border)] p-4">
      <div className="flex items-center gap-3">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Play</Button>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Pause</Button>
      <Progress aria-label="Playback" value={42} className="flex-1" classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
      </div>
      </div>

      {/* Transcript */}
      <Card className="lg:col-span-2 bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><span className="text-[var(--color-text)] font-semibold">Transcript</span></CardHeader>
      <CardBody className="p-4 space-y-3">
      <div className="rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
      <p className="text-sm text-[var(--color-text)]"><span className="font-semibold text-[var(--color-text)]">Doctor:</span> How are you feeling today?</p>
      </div>
      <div className="rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
      <p className="text-sm text-[var(--color-text)]"><span className="font-semibold text-[var(--color-text)]">Patient:</span> I've been sleeping better since the change.</p>
      </div>
      <div className="pt-2">
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">View Full Transcript</Button>
      </div>
      </CardBody>
      </Card>

      {/* Summary & Actions */}
      <div className="flex flex-col gap-6">
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 flex items-center justify-between">
      <span className="text-[var(--color-text)] font-semibold">Summary</span>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">SOAP</Chip>
      </CardHeader>
      <CardBody className="p-4 space-y-2">
      <p className="text-sm text-[var(--color-text)]">Assessment: Insomnia improving.</p>
      <p className="text-sm text-[var(--color-text)]">Plan: Continue current dose, follow-up in 2 weeks.</p>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] mt-2">Copy Summary</Button>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><span className="text-[var(--color-text)] font-semibold">Actions</span></CardHeader>
      <CardBody className="p-4">
      <div className="flex flex-wrap gap-3">
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Share</Button>
      <Dropdown>
      <DropdownTrigger>
      <Button size="sm" className="rounded-full bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">More</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Call actions" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      <DropdownItem key="flag">Flag</DropdownItem>
      <DropdownItem key="archive">Archive</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
