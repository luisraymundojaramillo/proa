
export default function LayoutDashboard({children}:{children:React.ReactElement}) {
  return (
    <div className="flex w-full h-full">
        <div>{children}</div>
    </div>
  )
}
