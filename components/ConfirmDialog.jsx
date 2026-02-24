
        import React, { useState, useEffect } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button } from "@heroui/react";
        export default function ConfirmDialog({ isOpen, title, description, confirmText, cancelText, onConfirm, onCancel, onClose }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(!!isOpen); }, [isOpen]);
  const handleClose = () => { setOpen(false); onClose && onClose(); };
  const handleCancel = () => { setOpen(false); onCancel && onCancel(); };
  const handleConfirm = () => { onConfirm && onConfirm(); };
        return (
            <>
    <Modal isOpen={open} onClose={handleClose} classNames={{ base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl" }}>
    <ModalContent>
    <ModalHeader>
    <h3 className="text-lg font-semibold text-[var(--color-text)]">{title}</h3>
    </ModalHeader>
    <ModalBody>
    <p className="text-sm text-[var(--color-text)]/90">{description}</p>
    </ModalBody>
    <ModalFooter>
    <Button variant="bordered" onPress={handleCancel} className="rounded-full border-[var(--color-primary)] text-[var(--color-primary)]">{cancelText || 'Cancel'}</Button>
    <Button onPress={handleConfirm} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">{confirmText || 'Confirm'}</Button>
    </ModalFooter>
    </ModalContent>
    </Modal>
    </>
        );
        }
