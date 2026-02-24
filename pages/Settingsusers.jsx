import { Avatar, Button, Chip, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useState } from "react";

export default function Settingsusers() {
    const [open, setOpen] = useState(false);
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState("Editor");
    const handleInvite = () => { /* invite user */ setOpen(false); setInviteEmail(""); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="space-y-4">
      <div className="flex justify-between items-center">
      <h2 className="text-xl font-semibold text-[var(--color-text)]">Team Members</h2>
      <Button size="sm" onPress={() => setOpen(true)} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Invite User</Button>
      </div>

      <Table aria-label="Users" className="backdrop-blur-sm bg-[var(--color-surface)]/80 rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">USER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">EMAIL</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {[{id:1,name:'Emily R',email:'emily@example.com',role:'Admin',status:'Active'},{id:2,name:'Sam T',email:'sam@example.com',role:'Viewer',status:'Pending'}].map(u => (
      <TableRow key={u.id}>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-3"><Avatar size="sm" className="w-7 h-7" /><span className="text-[var(--color-text)]">{u.name}</span></div>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">{u.email}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Select selectedKeys={[u.role]} classNames={{ trigger: "h-9 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)]" }}>
      {['Admin','Editor','Viewer'].map(r => <SelectItem key={r}>{r}</SelectItem>)}
      </Select>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">
      <Chip size="sm" variant="flat" className={`rounded-xl ${u.status==='Active' ? 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]' : 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]'}`}>{u.status}</Chip>
      </TableCell>
      <TableCell>
      <div className="flex gap-2">
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Message</Button>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Remove</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>

      {/* Invite Modal */}
      <Modal isOpen={open} onClose={() => setOpen(false)} classNames={{ base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl" }}>
      <ModalContent>
      <ModalHeader>
      <h3 className="text-lg font-semibold text-[var(--color-text)]">Invite User</h3>
      </ModalHeader>
      <ModalBody className="space-y-3">
      <Input label="Email" labelPlacement="outside" value={inviteEmail} onValueChange={setInviteEmail} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Select label="Role" labelPlacement="outside" selectedKeys={inviteRole ? [inviteRole] : []} onSelectionChange={(keys)=>setInviteRole(Array.from(keys)[0]||"")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)]" }}>
      {['Admin','Editor','Viewer'].map(r => <SelectItem key={r}>{r}</SelectItem>)}
      </Select>
      </ModalBody>
      <ModalFooter>
      <Button variant="bordered" onPress={() => setOpen(false)} className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Cancel</Button>
      <Button onPress={handleInvite} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Send Invite</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>
      </div>
    </div>
  );
}
