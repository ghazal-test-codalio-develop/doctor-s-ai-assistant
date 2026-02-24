import { Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Settings() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 flex items-center justify-between">
      <span className="text-[var(--color-text)] font-semibold">Account</span>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Profile</Chip>
      </CardHeader>
      <CardBody className="p-4">
      <p className="text-sm text-[var(--color-text)]/90 mb-4">Update your personal details, avatar, and contact info.</p>
      <Link to="/settings/account"><Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button></Link>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 flex items-center justify-between">
      <span className="text-[var(--color-text)] font-semibold">Security</span>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">2FA</Chip>
      </CardHeader>
      <CardBody className="p-4">
      <p className="text-sm text-[var(--color-text)]/90 mb-4">Manage passwords, 2FA, and active sessions.</p>
      <Link to="/settings/security"><Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button></Link>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)]/80 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 flex items-center justify-between">
      <span className="text-[var(--color-text)] font-semibold">Users</span>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">Admin</Chip>
      </CardHeader>
      <CardBody className="p-4">
      <p className="text-sm text-[var(--color-text)]/90 mb-4">Invite teammates, assign roles, and manage access.</p>
      <Link to="/settings/users"><Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button></Link>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
