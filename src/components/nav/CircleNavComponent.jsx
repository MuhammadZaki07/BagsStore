export function CircleNavComponent({ children }) {
  return (
    <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-black/[.10] cursor-pointer">
      {children}
    </div>
  );
}

