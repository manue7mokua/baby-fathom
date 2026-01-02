import { Button } from "@/components/ui/button"
import { repos } from "@/lib/mock"
import { ArrowDown01Icon, Github01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

export function RepoChipRow() {
  return (
    <div className="flex flex-wrap gap-3">
      {repos.map((repo) => (
        <Button
          key={repo.fullName}
          variant="secondary"
          className="h-8 gap-2 rounded-full px-3 text-xs font-normal bg-secondary/50 hover:bg-secondary"
        >
          <HugeiconsIcon icon={Github01Icon} className="size-3.5" />
          <span className="truncate max-w-[140px]">{repo.fullName}</span>
          <HugeiconsIcon icon={ArrowDown01Icon} className="size-3 opacity-50 ml-1" />
        </Button>
      ))}
    </div>
  )
}
