import { Avatar, Button, Card, CardBody, CardHeader, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Settingsaccount() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const handleSave = () => { /* save */ };
    const handleCancel = () => { setName(""); setEmail(""); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section>
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6">
      <h2 className="text-xl font-semibold text-[var(--color-text)]">Account Profile</h2>
      </CardHeader>
      <CardBody className="p-6 space-y-6">
      <div className="flex items-center gap-4">
      <Avatar className="w-16 h-16" />
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Change Avatar</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input label="Full Name" labelPlacement="outside" value={name} onValueChange={setName} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Email" labelPlacement="outside" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      </div>
      <div className="flex justify-end gap-2">
      <Button variant="bordered" onPress={handleCancel} className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Cancel</Button>
      <Button onPress={handleSave} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
