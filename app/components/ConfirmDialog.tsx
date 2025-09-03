import Modal from "./Modal";

export function ConfirmDialog({
  open,
  title = "Confirm",
  message,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title?: string;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <p className="mb-4">{message}</p>
      <div className="flex gap-2 justify-end">
        <button className="px-3 py-2 rounded border" onClick={onCancel}>Cancel</button>
        <button className="px-3 py-2 rounded bg-blue-600 text-white" onClick={onConfirm}>Confirm</button>
      </div>
    </Modal>
  );
}
