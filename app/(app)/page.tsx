import { QueryCard } from "@/components/home/QueryCard"
import { RepoChipRow } from "@/components/home/RepoChipRow"

export default function HomePage() {
  return (
    <div className="flex h-full flex-col items-center justify-center p-4 min-h-[80vh]">
      <div className="w-full max-w-2xl space-y-8">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-xl font-medium text-muted-foreground">Hey, Iman</h2>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Good Evening
          </h1>
        </div>

        <div className="space-y-6">
          <QueryCard />
          <RepoChipRow />
        </div>
      </div>
    </div>
  )
}
