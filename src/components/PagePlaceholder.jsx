function PagePlaceholder({ title }) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f3e9d8] px-6 pt-24">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-[#5b4a63]">{title}</h1>
        <p className="mt-3 text-[#8a7a94]">Coming soon.</p>
      </div>
    </main>
  )
}

export default PagePlaceholder
