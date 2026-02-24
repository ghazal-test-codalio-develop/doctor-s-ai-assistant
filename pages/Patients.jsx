import { Avatar, Button, Chip, Input, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Patients() {
    const [q, setQ] = useState("");
    const [status, setStatus] = useState("all");
    const [applied, setApplied] = useState(false);
    const handleSearch = () => { setApplied(true); };
    const handleClear = () => { setQ(""); setStatus("all"); setApplied(false); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)] p-4">
      <div className="flex flex-wrap items-end gap-4">
      <div className="min-w-[220px] flex-1">
      <Input label="Search by name or MRN" labelPlacement="outside" value={q} onValueChange={setQ} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }} />
      </div>
      <div className="min-w-[200px]">
      <Select label="Status" labelPlacement="outside" selectedKeys={status ? [status] : []} onSelectionChange={(keys)=>setStatus(Array.from(keys)[0]||"")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="active">Active</SelectItem>
      <SelectItem key="inactive">Inactive</SelectItem>
      </Select>
      </div>
      <div className="flex gap-2">
      <Button onPress={handleSearch} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Search</Button>
      <Button variant="bordered" onPress={handleClear} className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Clear</Button>
      </div>
      {applied && (
      <Chip variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Filters applied</Chip>
      )}
      </div>
      </section>
  <section>
      <Table aria-label="Patients" className="backdrop-blur-sm bg-[var(--color-surface)]/80 rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">MRN</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {[{id:1,name:'Alex Johnson',mrn:'A10293',status:'Active'},{id:2,name:'Maria Lopez',mrn:'B40922',status:'Inactive'}].map((p)=> (
      <TableRow key={p.id}>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-3">
      <Avatar size="sm" className="w-7 h-7" />
      <span className="text-[var(--color-text)]">{p.name}</span>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">{p.mrn}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Chip size="sm" variant="flat" className={`rounded-xl ${p.status==='Active' ? 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]' : 'bg-[var(--color-border)] text-[var(--color-text)]'}`}>{p.status}</Chip>
      </TableCell>
      <TableCell>
      <div className="flex gap-2">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Call</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </section>
  <section className="flex justify-end">
      <Link to="/patients/new">
      <Button size="md" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Add New Patient</Button>
      </Link>
      </section>
      </div>
    </div>
  );
}
