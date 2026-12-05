import { useEffect, useRef } from 'react';
import { Button } from './Button';

export interface ConfirmRequest {
  title: string;
  message: string;
  confirmLabel: string;
  resolve: (confirmed: boolean) => void;
}

export function ConfirmDialog({ request, onClose }: { request: ConfirmRequest | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (request) ref.current?.showModal();
  }, [request]);

  if (!request) return null;

  const answer = (confirmed: boolean) => {
    request.resolve(confirmed);
    onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="confirm-title"
      onCancel={(e) => {
        e.preventDefault();
        answer(false);
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-white p-5 text-slate-900"
    >
      <h2 id="confirm-title" className="text-lg font-bold">
        {request.title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{request.message}</p>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="outline" onClick={() => answer(false)}>
          Cancel
        </Button>
        <Button onClick={() => answer(true)}>{request.confirmLabel}</Button>
      </div>
    </dialog>
  );
}
