export default function Container({
  children,
  noPaddingRight = false,
}: {
  children?: React.ReactNode;
  noPaddingRight?: boolean;
}) {
  return (
    <div
      className={`relative z-10 mx-auto h-full w-full bg-transparent lg:py-8 ${noPaddingRight ? 'pl-6 lg:pl-20' : 'px-6 lg:px-20'}`}
    >
      {children}
    </div>
  );
}
