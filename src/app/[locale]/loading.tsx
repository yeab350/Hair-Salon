export default function Loading() {
  return (
    <div className="min-h-screen bg-background pt-28 pb-20">
      <div className="container-salon">
        <div className="max-w-2xl mx-auto text-center mb-12 space-y-4">
          <div className="h-10 w-64 mx-auto rounded-xl shimmer-bg" />
          <div className="h-5 w-96 max-w-full mx-auto rounded-lg shimmer-bg" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <div key={i} className="card-salon p-6 space-y-4">
              <div className="h-44 rounded-xl shimmer-bg" />
              <div className="h-5 w-3/4 rounded-lg shimmer-bg" />
              <div className="h-4 w-1/2 rounded-lg shimmer-bg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
