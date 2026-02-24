import { Avatar, Button, Card, CardBody, CardHeader, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Progress, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React from "react";

export default function Dashboard() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center justify-between p-4">
      <span className="text-[var(--color-text)] font-semibold">Active Patients</span>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">+8%</Chip>
      </CardHeader>
      <CardBody className="p-4">
      <p className="text-4xl font-extrabold text-[var(--color-text)]">1,248</p>
      <Progress aria-label="Growth" value={72} className="mt-4" classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
      <p className="text-xs text-[var(--color-text)]/80 mt-2">vs last 30 days</p>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center justify-between p-4">
      <span className="text-[var(--color-text)] font-semibold">Minutes Transcribed</span>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">+15%</Chip>
      </CardHeader>
      <CardBody className="p-4">
      <p className="text-4xl font-extrabold text-[var(--color-text)]">9,430</p>
      <Progress aria-label="Usage" value={54} className="mt-4" classNames={{ indicator: "bg-[var(--color-secondary)]", track: "bg-[var(--color-border)]" }} />
      <p className="text-xs text-[var(--color-text)]/80 mt-2">this month</p>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center justify-between p-4">
      <span className="text-[var(--color-text)] font-semibold">Team Members</span>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Stable</Chip>
      </CardHeader>
      <CardBody className="p-4">
      <p className="text-4xl font-extrabold text-[var(--color-text)]">26</p>
      <p className="text-xs text-[var(--color-text)]/80 mt-2">active seats</p>
      </CardBody>
      </Card>
      </div>
      </section>
  <section>
      <h3 className="text-xl font-semibold mb-3 text-[var(--color-text)]">Recent Calls</h3>
      <Table aria-label="Recent calls" className="backdrop-blur-sm bg-[var(--color-surface)]/80 rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">PATIENT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DURATION</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {[{id:1,name:'Alex Johnson',date:'2026-02-10',duration:'18:24',status:'Ready'},{id:2,name:'Priya N',date:'2026-02-08',duration:'12:03',status:'Processing'}].map((row)=> (
      <TableRow key={row.id}>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-3">
      <Avatar size="sm" className="w-7 h-7" />
      <span className="text-[var(--color-text)]">{row.name}</span>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">{row.date}</TableCell>
      <TableCell className="text-[var(--color-text)]">{row.duration}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Chip size="sm" variant="flat" className={`rounded-xl ${row.status==='Ready' ? 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]' : 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]'}`}>{row.status}</Chip>
      </TableCell>
      <TableCell>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </section>
  <section className="flex flex-wrap items-center gap-3">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Record New Call</Button>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Add New Patient</Button>
      <Dropdown>
      <DropdownTrigger>
      <Button size="sm" className="rounded-full bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">More</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Quick actions" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      <DropdownItem key="import">Import Data</DropdownItem>
      <DropdownItem key="export">Export Reports</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      </section>
      </div>
    </div>
  );
}
