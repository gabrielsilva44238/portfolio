export default function Logo({ className }: { className: string }) {
  return (
    <img
      src="/logo.jpg"
      className={className}
      width={48}
      height={48}
      alt="Logo Image"
    />
  )
}
