import { Avatar, Button, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React from "react";

export default function Calls() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="flex flex-wrap items-center gap-3">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Record New Call</Button>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Upload Audio</Button>
      <Dropdown>
      <DropdownTrigger>
      <Button size="sm" className="rounded-full bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Bulk Actions</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Bulk actions" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      <DropdownItem key="export">Export Selected</DropdownItem>
      <DropdownItem key="delete" color="danger">Delete Selected</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      </section>
  <section>
      <Table aria-label="All calls" className="backdrop-blur-sm bg-[var(--color-surface)]/80 rounded-2xl border border-[var(--color-border)]">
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
      <div className="flex gap-2">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Summary</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </section>
      </div>
    </div>
  );
}
