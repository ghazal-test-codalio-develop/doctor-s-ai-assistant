import { Button, Card, CardBody, CardHeader, Input, Switch, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useState } from "react";

export default function Settingssecurity() {
    const [pwd, setPwd] = useState("");
    const [tfa, setTfa] = useState(true);
    const handleSave = () => { /* save */ };
    const handleReset = () => { setPwd(""); setTfa(true); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section>
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl mb-6">
      <CardHeader className="p-6">
      <h2 className="text-xl font-semibold text-[var(--color-text)]">Security Settings</h2>
      </CardHeader>
      <CardBody className="p-6 space-y-4">
      <Input label="Current Password" labelPlacement="outside" value={pwd} onValueChange={setPwd} type="password" classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <div className="flex items-center justify-between rounded-xl border border-[var(--color-border)] p-3 bg-[var(--color-background)]">
      <div>
      <p className="text-[var(--color-text)] font-medium">Two-Factor Authentication</p>
      <p className="text-[var(--color-text)]/80 text-sm">Add an extra layer of security to your account.</p>
      </div>
      <Switch isSelected={tfa} onValueChange={setTfa} size="sm">
      <span className="text-[var(--color-text)] text-sm">{tfa ? 'On' : 'Off'}</span>
      </Switch>
      </div>
      <div className="flex justify-end gap-2">
      <Button variant="bordered" onPress={handleReset} className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Reset</Button>
      <Button onPress={handleSave} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Save Changes</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section>
      <h3 className="text-lg font-semibold mb-3 text-[var(--color-text)]">Active Sessions</h3>
      <Table aria-label="Active sessions" className="backdrop-blur-sm bg-[var(--color-surface)]/80 rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">DEVICE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LOCATION</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LAST ACTIVE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {[{id:1,device:'Chrome on Mac',loc:'SF, USA',last:'2m ago'},{id:2,device:'iOS App',loc:'SF, USA',last:'1h ago'}].map((s)=> (
      <TableRow key={s.id}>
      <TableCell className="text-[var(--color-text)]">{s.device}</TableCell>
      <TableCell className="text-[var(--color-text)]">{s.loc}</TableCell>
      <TableCell className="text-[var(--color-text)]">{s.last}</TableCell>
      <TableCell>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">Revoke</Button>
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
