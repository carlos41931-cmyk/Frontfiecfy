function Skeleton() {

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

      {[1, 2, 3, 4].map((item) => (

        <div
          key={item}
          className="animate-pulse rounded-lg bg-zinc-800 p-4"
        >

          <div className="mb-3 aspect-square rounded-lg bg-zinc-700"></div>

          <div className="mb-2 h-4 rounded bg-zinc-700"></div>

          <div className="h-3 w-2/3 rounded bg-zinc-700"></div>

        </div>

      ))}

    </div>
  )
}

export default Skeleton