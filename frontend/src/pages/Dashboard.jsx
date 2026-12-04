import { useState } from "react";
import {
  ShieldCheck,
  FileSearch,
  AlertTriangle,
  CheckCircle2,
  Activity,
  Brain,
  RefreshCw,
  Scale,
  Info,
  Network,
  ChevronDown,
} from "lucide-react";

import { runDemoDecision } from "../services/api";
import EvidenceGraph from "../components/EvidenceGraph";


function MetricCard({
  icon: Icon,
  label,
  value,
  description,
  accent = "blue",
}) {
  const accentStyles = {
    blue: "bg-blue-500/10 text-blue-400",
    green: "bg-emerald-500/10 text-emerald-400",
    amber: "bg-amber-500/10 text-amber-400",
    purple: "bg-purple-500/10 text-purple-400",
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-slate-700">
      <div className="flex items-center justify-between">
        <div
          className={`rounded-lg p-2 ${accentStyles[accent]}`}
        >
          <Icon size={20} />
        </div>

        <span className="text-2xl font-bold text-white">
          {value}
        </span>
      </div>

      <p className="mt-4 text-sm font-semibold text-slate-200">
        {label}
      </p>

      <p className="mt-1 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}


function SectionHeader({
  icon: Icon,
  title,
  description,
  color = "blue",
}) {
  const colors = {
    blue: "text-blue-400 bg-blue-500/10",
    green: "text-emerald-400 bg-emerald-500/10",
    amber: "text-amber-400 bg-amber-500/10",
    purple: "text-purple-400 bg-purple-500/10",
  };

  return (
    <div className="mb-5 flex items-start gap-3">
      <div className={`rounded-lg p-2 ${colors[color]}`}>
        <Icon size={18} />
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white">
          {title}
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}


function renderInlineMarkdown(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    return part;
  });
}


function AIExplanationContent({ text }) {
  if (!text) {
    return (
      <p className="text-sm text-slate-400">
        No explanation was returned by the AI service.
      </p>
    );
  }

  const lines = text.split(/\r?\n/);

  return (
    <div className="space-y-2 text-sm leading-6 text-slate-300">
      {lines.map((line, index) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div key={index} className="h-1" />;
        }

        if (trimmed === "---") {
          return <hr key={index} className="my-3 border-slate-800" />;
        }

        if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
          return (
            <h4
              key={index}
              className="pt-2 text-sm font-semibold text-purple-300"
            >
              {trimmed.slice(2, -2)}
            </h4>
          );
        }

        if (trimmed.startsWith("- ")) {
          return (
            <div key={index} className="flex gap-2 pl-1">
              <span className="text-purple-400">•</span>
              <p>{renderInlineMarkdown(trimmed.slice(2))}</p>
            </div>
          );
        }

        return <p key={index}>{renderInlineMarkdown(trimmed)}</p>;
      })}
    </div>
  );
}


function ConfidenceBar({
  label,
  value,
  description,
  color = "blue",
}) {
  const barColors = {
    blue: "bg-blue-500",
    green: "bg-emerald-500",
    amber: "bg-amber-500",
    purple: "bg-purple-500",
  };

  const percentage = Math.max(
    0,
    Math.min(100, value * 100)
  );

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-slate-300">
            {label}
          </p>

          <p className="mt-1 text-[10px] text-slate-500">
            {description}
          </p>
        </div>

        <span className="text-xs font-bold text-slate-200">
          {percentage.toFixed(0)}%
        </span>
      </div>

      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full ${barColors[color]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}


export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [auditExpanded, setAuditExpanded] = useState(false);


  const runDecision = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await runDemoDecision();

      setData(result);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to connect to the TrustChain backend. Make sure FastAPI is running on port 8000."
      );
    } finally {
      setLoading(false);
    }
  };


  const summary = data?.summary;
  const result = data?.result;
  const aiExplanation = data?.ai_explanation;

  const evidence = result?.audit_trace?.evidence || [];
  const conflicts = result?.audit_trace?.conflicts || [];
  const policies = result?.audit_trace?.policies || [];
  const reasoningFactors =
    result?.audit_trace?.reasoning_factors || [];

  const evidenceScore = result?.evidence_score || 0;
  const policyPassRate =
    result?.policy_pass_rate || 0;

  const conflictPenalty =
    result?.conflict_penalty || 0;

  const completenessScore =
    result?.completeness_score || 0;


  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ========================= HEADER ========================= */}

      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 lg:px-8">

          <div className="flex items-center gap-3">

            <div className="rounded-lg bg-blue-600 p-2 shadow-lg shadow-blue-500/20">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                TrustChain AI
              </h1>

              <p className="text-[11px] text-slate-500">
                Self-Auditing AI Decision Engine
              </p>
            </div>

          </div>


          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 text-[11px] font-medium text-emerald-400">

            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />

            Engine Online

          </div>

        </div>
      </header>


      {/* ========================= MAIN ========================= */}

      <main className="mx-auto max-w-[1500px] px-5 py-6 lg:px-8 lg:py-8">


        {/* ========================= HERO ========================= */}

        <section className="mb-6">

          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 lg:p-8">

            <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-blue-600/5 blur-3xl" />

            <div className="relative max-w-3xl">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-blue-400">

                <Activity size={12} />

                AI Decision Intelligence

              </div>


              <h2 className="text-3xl font-bold leading-tight tracking-tight text-white lg:text-4xl">

                Make every AI decision{" "}

                <span className="text-blue-400">
                  traceable.
                </span>

              </h2>


              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400">

                TrustChain evaluates evidence, detects conflicts,
                checks policies, calculates confidence, and produces
                a machine-readable audit trail for every decision.

              </p>


              <button
                onClick={runDecision}
                disabled={loading}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >

                {loading ? (
                  <>
                    <RefreshCw
                      size={17}
                      className="animate-spin"
                    />

                    Running Decision...
                  </>
                ) : (
                  <>
                    <Brain size={17} />

                    Run Demo Decision
                  </>
                )}

              </button>


              <p className="mt-3 text-[10px] text-slate-600">
                Demo uses a financial credit assessment scenario.
              </p>

            </div>

          </div>

        </section>


        {/* ========================= ERROR ========================= */}

        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-900/60 bg-red-950/30 p-4 text-sm text-red-300">

            <AlertTriangle
              size={20}
              className="mt-0.5 shrink-0"
            />

            <div>
              <p className="font-semibold">
                Backend connection failed
              </p>

              <p className="mt-1 text-xs text-red-400/80">
                {error}
              </p>
            </div>

          </div>
        )}


        {/* ========================= EMPTY STATE ========================= */}

        {!data && !loading && !error && (
          <div className="mb-8 rounded-xl border border-dashed border-slate-800 bg-slate-900/30 p-10 text-center">

            <Brain
              size={40}
              className="mx-auto text-slate-700"
            />

            <h3 className="mt-4 text-lg font-semibold text-slate-300">
              No decision evaluated yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              Run the demo decision to generate a complete
              TrustChain audit trail.
            </p>

          </div>
        )}


        {/* ========================= RESULTS ========================= */}

        {summary && (
          <>


            {/* ========================= TOP METRICS ========================= */}

            <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

              {/* Decision */}

              <div className="rounded-xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-slate-900 p-5">

                <div className="flex items-start justify-between">

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                      Final Decision
                    </p>

                    <p className="mt-2 text-2xl font-bold text-white">
                      {summary.decision}
                    </p>
                  </div>

                  <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
                    <CheckCircle2 size={20} />
                  </div>

                </div>


                <p className="mt-2 text-[11px] text-slate-500">
                  Deterministic decision based on evidence
                  and policy evaluation.
                </p>


                <div className="mt-4 flex gap-2">

                  <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] font-semibold uppercase text-emerald-400">
                    {summary.risk_level} risk
                  </span>

                  <span className="rounded-full bg-blue-500/10 px-2 py-1 text-[9px] font-semibold text-blue-400">
                    {(summary.confidence_score * 100).toFixed(1)}%
                    confidence
                  </span>

                </div>

              </div>


              <MetricCard
                icon={Activity}
                label="Decision Confidence"
                value={`${(
                  summary.confidence_score * 100
                ).toFixed(1)}%`}
                description="Calculated from measurable signals"
                accent="blue"
              />


              <MetricCard
                icon={FileSearch}
                label="Evidence Sources"
                value={summary.evidence_count}
                description="Sources evaluated by the engine"
                accent="blue"
              />


              <MetricCard
                icon={AlertTriangle}
                label="Conflicts Detected"
                value={summary.conflict_count}
                description="Potentially contradictory evidence"
                accent="amber"
              />

            </section>


            {/* ========================= SECONDARY METRICS ========================= */}

            <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

              <MetricCard
                icon={FileSearch}
                label="Evidence Sources"
                value={summary.evidence_count}
                description="Sources evaluated by the engine"
                accent="blue"
              />

              <MetricCard
                icon={Scale}
                label="Policies Checked"
                value={`${policies.length}/${policies.length}`}
                description="Deterministic policy evaluation"
                accent="green"
              />

              <MetricCard
                icon={AlertTriangle}
                label="Conflicts"
                value={summary.conflict_count}
                description="Potentially contradictory evidence"
                accent="amber"
              />

              <MetricCard
                icon={Info}
                label="Missing Information"
                value={summary.missing_information_count}
                description="Decision-critical information missing"
                accent="purple"
              />

            </section>


            {/* ========================= REASONING + CONFIDENCE ========================= */}

            <section className="mb-6 grid gap-6 lg:grid-cols-2">


              {/* Decision Reasoning */}

              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">

                <SectionHeader
                  icon={Brain}
                  title="Decision Reasoning"
                  description="Key factors contributing to the final decision."
                  color="blue"
                />


                <div className="space-y-2">

                  {reasoningFactors.map(
                    (factor, index) => (
                      <div
                        key={index}
                        className="flex gap-3 rounded-lg border border-slate-800 bg-slate-950/60 p-3"
                      >

                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-[10px] font-bold text-blue-400">
                          {index + 1}
                        </div>

                        <p className="text-xs leading-5 text-slate-300">
                          {factor}
                        </p>

                      </div>
                    )
                  )}

                </div>

              </div>


              {/* Confidence Breakdown */}

              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">

                <SectionHeader
                  icon={Activity}
                  title="Confidence Breakdown"
                  description="How measurable signals contributed to confidence."
                  color="blue"
                />


                <div className="space-y-5">

                  <ConfidenceBar
                    label="Evidence Strength"
                    description="Reliability, relevance, and source quality"
                    value={evidenceScore}
                    color="blue"
                  />

                  <ConfidenceBar
                    label="Policy Consistency"
                    description="Percentage of required policies passed"
                    value={policyPassRate}
                    color="green"
                  />

                  <ConfidenceBar
                    label="Conflict Penalty"
                    description="Penalty caused by conflicting evidence"
                    value={conflictPenalty}
                    color="amber"
                  />

                  <ConfidenceBar
                    label="Information Completeness"
                    description="Required decision information available"
                    value={completenessScore}
                    color="green"
                  />

                </div>

              </div>

            </section>


            {/* ========================= AI EXPLANATION ========================= */}

            <section className="mb-6 rounded-xl border border-purple-500/20 bg-slate-900/80 p-5">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <SectionHeader
                  icon={Brain}
                  title="AI-Powered Explanation"
                  description="A Groq-generated plain-language explanation of the deterministic audit results."
                  color="purple"
                />

                <div className="flex flex-wrap items-center gap-2 sm:pt-1">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                      aiExplanation?.status === "generated"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {aiExplanation?.status === "generated"
                      ? "Generated"
                      : "Unavailable"}
                  </span>

                  {aiExplanation?.model && (
                    <span className="rounded-full border border-slate-700 px-2.5 py-1 text-[10px] text-slate-400">
                      {aiExplanation.model}
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 sm:p-5">
                {aiExplanation?.status === "generated" ? (
                  <AIExplanationContent
                    text={aiExplanation.explanation}
                  />
                ) : (
                  <p className="text-sm leading-6 text-slate-400">
                    {aiExplanation?.explanation ||
                      "The AI explanation is unavailable. The deterministic decision and audit trace are still available above."}
                  </p>
                )}
              </div>

              <p className="mt-3 text-[10px] leading-5 text-slate-500">
                AI-generated explanation for readability only. The deterministic TrustChain decision and machine-readable audit trace remain authoritative.
              </p>
            </section>


            {/* ========================= EVIDENCE ========================= */}

            <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/80 p-5">

              <SectionHeader
                icon={FileSearch}
                title="Evidence & Provenance"
                description="Every important input is scored for reliability, relevance, and source quality."
                color="blue"
              />


              <div className="space-y-3">

                {evidence.map((item) => (

                  <div
                    key={item.id}
                    className="rounded-lg border border-slate-800 bg-slate-950/60 p-4"
                  >

                    <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">

                      {/* Evidence identity */}

                      <div>

                        <div className="flex items-start gap-3">

                          <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
                            <FileSearch size={16} />
                          </div>

                          <div>

                            <p className="text-sm font-semibold text-white">
                              {item.label}
                            </p>

                            <p className="mt-1 text-[10px] text-slate-500">
                              {item.source}
                            </p>

                          </div>

                        </div>


                        <p className="mt-4 text-[10px] text-slate-600">
                          Observed value:{" "}
                          <span className="font-mono text-slate-400">
                            {item.value}
                          </span>
                        </p>

                      </div>


                      {/* Evidence scores */}

                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

                        <div>
                          <p className="text-[9px] uppercase text-slate-600">
                            Overall
                          </p>

                          <p className="mt-1 text-sm font-bold text-blue-400">
                            {(item.overall_score * 100).toFixed(1)}%
                          </p>
                        </div>


                        <div>
                          <p className="text-[9px] uppercase text-slate-600">
                            Reliability
                          </p>

                          <p className="mt-1 text-sm font-semibold text-slate-300">
                            {(item.reliability * 100).toFixed(0)}%
                          </p>
                        </div>


                        <div>
                          <p className="text-[9px] uppercase text-slate-600">
                            Relevance
                          </p>

                          <p className="mt-1 text-sm font-semibold text-slate-300">
                            {(item.relevance * 100).toFixed(0)}%
                          </p>
                        </div>


                        <div>
                          <p className="text-[9px] uppercase text-slate-600">
                            Source Quality
                          </p>

                          <p className="mt-1 text-sm font-semibold text-slate-300">
                            {(item.source_quality * 100).toFixed(0)}%
                          </p>
                        </div>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </section>


            {/* ========================= CONFLICT + POLICY ========================= */}

            <section className="mb-6 grid gap-6 lg:grid-cols-2">


              {/* Conflicts */}

              <div className="rounded-xl border border-amber-500/20 bg-slate-900/80 p-5">

                <SectionHeader
                  icon={AlertTriangle}
                  title="Conflicting Evidence"
                  description="Potential contradictions detected by the conflict engine."
                  color="amber"
                />


                {conflicts.length === 0 ? (

                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4 text-sm text-emerald-400">
                    No conflicting evidence detected.
                  </div>

                ) : (

                  <div className="space-y-3">

                    {conflicts.map((conflict) => (

                      <div
                        key={conflict.id}
                        className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4"
                      >

                        <div className="flex items-center justify-between">

                          <span className="rounded-full bg-amber-500/10 px-2 py-1 text-[9px] font-bold uppercase text-amber-400">
                            {conflict.severity} severity
                          </span>

                          <span className="font-mono text-[9px] text-slate-600">
                            {conflict.id}
                          </span>

                        </div>


                        <p className="mt-3 text-xs leading-5 text-slate-300">
                          {conflict.description}
                        </p>


                        <div className="mt-4 grid grid-cols-2 gap-3">

                          <div className="rounded-lg bg-slate-950/60 p-3">

                            <p className="text-[9px] uppercase text-slate-600">
                              Difference
                            </p>

                            <p className="mt-1 text-sm font-bold text-slate-200">
                              {conflict.difference}
                            </p>

                          </div>


                          <div className="rounded-lg bg-slate-950/60 p-3">

                            <p className="text-[9px] uppercase text-slate-600">
                              Relative Difference
                            </p>

                            <p className="mt-1 text-sm font-bold text-amber-400">
                              {(conflict.difference_ratio * 100).toFixed(2)}%
                            </p>

                          </div>

                        </div>

                      </div>

                    ))}

                  </div>

                )}

              </div>


              {/* Policies */}

              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5">

                <SectionHeader
                  icon={Scale}
                  title="Policy Checks"
                  description="Deterministic rules evaluated before the final decision."
                  color="green"
                />


                <div className="space-y-3">

                  {policies.map((policy) => (

                    <div
                      key={policy.code}
                      className="rounded-lg border border-slate-800 bg-slate-950/60 p-4"
                    >

                      <div className="flex items-start justify-between gap-4">

                        <div>

                          <p className="font-mono text-xs font-semibold text-slate-200">
                            {policy.code}
                          </p>

                          <p className="mt-1 text-[10px] text-slate-600">
                            Expected: {policy.expected_condition}
                          </p>

                        </div>


                        <span
                          className={`rounded-full px-2 py-1 text-[9px] font-semibold ${
                            policy.passed
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-red-500/10 text-red-400"
                          }`}
                        >
                          {policy.passed
                            ? "✓ Passed"
                            : "✕ Failed"}
                        </span>

                      </div>


                      <div className="mt-4 flex items-center justify-between">

                        <div>

                          <p className="text-[9px] uppercase text-slate-600">
                            Actual Value
                          </p>

                          <p className="mt-1 text-sm font-bold text-white">
                            {policy.actual_value}
                          </p>

                        </div>

                      </div>


                      <p className="mt-3 text-[10px] leading-4 text-slate-500">
                        {policy.explanation}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            </section>


            {/* ========================= EVIDENCE GRAPH ========================= */}

            <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/80 p-5">

              <SectionHeader
                icon={Network}
                title="Evidence Graph"
                description="Visual relationship between evidence, policies, and the final decision."
                color="blue"
              />


              <EvidenceGraph
                graph={result?.graph}
              />


              {/* Graph Legend */}

              <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-slate-500">

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-blue-500" />
                  Applicant
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  Evidence
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Policy
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-purple-400" />
                  Decision
                </div>

              </div>

            </section>


            {/* ========================= AUDIT TRACE ========================= */}

            <section className="mb-8 overflow-hidden rounded-xl border border-slate-800 bg-slate-900/80">

              <button
                onClick={() =>
                  setAuditExpanded(!auditExpanded)
                }
                className="flex w-full items-center justify-between p-5 text-left transition hover:bg-slate-800/40"
              >

                <div className="flex items-center gap-3">

                  <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
                    <FileSearch size={18} />
                  </div>

                  <div>

                    <h3 className="text-sm font-semibold text-white">
                      Machine-Readable Audit Trace
                    </h3>

                    <p className="mt-1 text-[10px] text-slate-600">
                      Complete decision trace generated by TrustChain.
                    </p>

                  </div>

                </div>


                <ChevronDown
                  size={18}
                  className={`text-slate-500 transition ${
                    auditExpanded
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>


              {auditExpanded && (

                <div className="border-t border-slate-800 bg-slate-950/60 p-5">

                  <pre className="max-h-[500px] overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-4 text-[10px] leading-5 text-slate-400">
                    {JSON.stringify(
                      result?.audit_trace,
                      null,
                      2
                    )}
                  </pre>

                </div>

              )}

            </section>


            {/* ========================= FOOTER INFO ========================= */}

            <footer className="flex flex-col gap-2 border-t border-slate-900 pt-5 text-[9px] text-slate-600 sm:flex-row sm:items-center sm:justify-between">

              <span>
                Decision ID:{" "}
                <span className="font-mono">
                  {summary.decision_id}
                </span>
              </span>

              <span>
                TrustChain AI · Audit Trace v1.0
              </span>

            </footer>

          </>
        )}

      </main>

    </div>
  );
}