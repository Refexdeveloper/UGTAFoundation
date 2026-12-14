export default function FormNotice({ message }: { message: string }) {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/40 px-4" role="status">
      <div className="w-full max-w-sm rounded-xl bg-white px-6 py-5 text-center shadow-xl">
        <i className="ri-checkbox-circle-fill text-3xl text-brand-dark" />
        <p className="mt-3 text-sm font-medium leading-relaxed text-ink">{message}</p>
      </div>
    </div>
  );
}
