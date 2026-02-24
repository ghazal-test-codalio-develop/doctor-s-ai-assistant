import { useParams } from "react-router-dom";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";
import React, { useState } from "react";

export default function Patientdetail() {
    const [tab, setTab] = useState('overview');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="space-y-4">
      {/* Breadcrumbs substitute */}
      <div className="text-sm flex items-center gap-2 text-[var(--color-text)]/80">
      <a href="/patients" className="text-[var(--color-text)] hover:text-[var(--color-primary)]">Patients</a>
      <span className="text-[var(--color-text)]/60">/</span>
      <span className="text-[var(--color-text)]">Detail</span>
      </div>

      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6">
      <div className="flex items-center gap-4">
      <Avatar className="w-14 h-14" />
      <div>
      <h3 className="text-xl font-semibold text-[var(--color-text)]">Patient Name</h3>
      <div className="flex gap-2 mt-1">
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Active</Chip>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">MRN 12345</Chip>
      </div>
      </div>
      </div>
      <div className="flex gap-2">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">New Call</Button>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Edit</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section>
      <Tabs classNames={{ tabList: "bg-[var(--color-surface)]/60 rounded-xl p-1", cursor: "bg-[var(--color-primary)] rounded-lg", tab: "rounded-lg text-[var(--color-text)]" }}>
      <Tab key="overview" title="Overview">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><span className="text-[var(--color-text)] font-semibold">Summary</span></CardHeader>
      <CardBody className="p-4 space-y-2">
      <p className="text-sm text-[var(--color-text)]">• Last visit: 2026-01-28</p>
      <p className="text-sm text-[var(--color-text)]">• Conditions: Hypertension</p>
      <div className="flex gap-2 pt-2">
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Stable</Chip>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">No alerts</Chip>
      </div>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><span className="text-[var(--color-text)] font-semibold">Recent Transcript</span></CardHeader>
      <CardBody className="p-4">
      <p className="text-sm text-[var(--color-text)]/90 italic">"Patient reports improved sleep and reduced stress after medication adjustment..."</p>
      </CardBody>
      </Card>
      </div>
      </Tab>
      <Tab key="visits" title="Visits">
      <Table aria-label="Visits" className="backdrop-blur-sm bg-[var(--color-surface)]/80 rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">PROVIDER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {[{id:1,date:'2026-01-28',prov:'Dr. Smith'},{id:2,date:'2025-12-12',prov:'Dr. Lee'}].map(v => (
      <TableRow key={v.id}>
      <TableCell className="text-[var(--color-text)]">{v.date}</TableCell>
      <TableCell className="text-[var(--color-text)]">{v.prov}</TableCell>
      <TableCell>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </Tab>
      <Tab key="calls" title="Calls">
      <Table aria-label="Calls" className="backdrop-blur-sm bg-[var(--color-surface)]/80 rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DURATION</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {[{id:1,date:'2026-02-10',dur:'18:24',status:'Ready'}].map(c => (
      <TableRow key={c.id}>
      <TableCell className="text-[var(--color-text)]">{c.date}</TableCell>
      <TableCell className="text-[var(--color-text)]">{c.dur}</TableCell>
      <TableCell className="text-[var(--color-text)]"><Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">{c.status}</Chip></TableCell>
      <TableCell>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </Tab>
      </Tabs>
      </section>

      </div>
    </div>
  );
}
