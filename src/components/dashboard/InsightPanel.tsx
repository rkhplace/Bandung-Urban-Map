import { Sparkles } from "lucide-react";
import { Card } from "../ui/Card";

export function InsightPanel({ insights }: { insights: string[] }) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-lg border border-white/70 bg-white/62 p-2 text-zinc-800 shadow-inner shadow-white/50">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-950">AI / Smart Insights</p>
          <p className="text-xs text-slate-500">Rekomendasi berbasis pola data perkotaan.</p>
        </div>
      </div>
      <div className="space-y-3">
        {insights.map((insight) => (
          <div key={insight} className="rounded-xl border border-white/70 bg-white/50 p-3 text-sm leading-6 text-zinc-700 shadow-inner shadow-white/45">
            {insight}
          </div>
        ))}
      </div>
    </Card>
  );
}
