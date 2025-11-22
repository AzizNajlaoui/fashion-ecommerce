export default function FormItem({ children, title }) {
  return (
    <div className="border-2 border-dashed">
      <div className="flex justify-between items-center border-2 border-dashed p-4 bg-neutral-900">
        <p className="uppercase font-mono text-xl">{title}</p>
      </div>
      {children}
    </div>
  );
}
