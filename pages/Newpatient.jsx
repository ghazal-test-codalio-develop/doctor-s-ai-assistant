import { Button, Card, CardBody, CardHeader, Input, Select, SelectItem } from "@heroui/react";
import React, { useState } from "react";

export default function Newpatient() {
    const [first, setFirst] = useState("");
    const [last, setLast] = useState("");
    const [mrn, setMrn] = useState("");
    const [status, setStatus] = useState("active");
    const handleSubmit = () => { /* submit form */ };
    const handleCancel = () => { setFirst(""); setLast(""); setMrn(""); setStatus("active"); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section>
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6">
      <h2 className="text-xl font-semibold text-[var(--color-text)]">New Patient</h2>
      </CardHeader>
      <CardBody className="p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input label="First Name" labelPlacement="outside" value={first} onValueChange={setFirst} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Last Name" labelPlacement="outside" value={last} onValueChange={setLast} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="MRN" labelPlacement="outside" value={mrn} onValueChange={setMrn} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Select label="Status" labelPlacement="outside" selectedKeys={status ? [status] : []} onSelectionChange={(keys)=>setStatus(Array.from(keys)[0]||"")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", label: "text-[var(--color-text)]", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      <SelectItem key="active">Active</SelectItem>
      <SelectItem key="inactive">Inactive</SelectItem>
      </Select>
      </div>
      <div className="flex justify-end gap-2 pt-2">
      <Button variant="bordered" onPress={handleCancel} className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Cancel</Button>
      <Button onPress={handleSubmit} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Create</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
