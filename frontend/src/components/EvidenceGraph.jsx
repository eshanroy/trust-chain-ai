import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
  BaseEdge,
  EdgeLabelRenderer,
  getSmoothStepPath,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";


/* =========================================================
   CUSTOM NODE COMPONENTS
========================================================= */

function ApplicantNode({ data }) {
  return (
    <div className="w-[220px] rounded-2xl border border-blue-500/70 bg-blue-950/90 p-4 shadow-xl shadow-blue-950/40">
      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-slate-950 !bg-blue-400"
      />

      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]" />

        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
          Applicant
        </span>
      </div>

      <p className="mt-3 text-sm font-bold text-white">
        {data.label}
      </p>

      <p className="mt-1 text-[10px] text-slate-400">
        Decision subject
      </p>
    </div>
  );
}


function EvidenceNode({ data }) {
  return (
    <div className="w-[250px] rounded-2xl border border-cyan-500/70 bg-cyan-950/90 p-4 shadow-xl shadow-cyan-950/30">
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-slate-950 !bg-cyan-400"
      />

      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-slate-950 !bg-cyan-400"
      />

      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
          Evidence
        </span>
      </div>

      <p className="mt-3 text-sm font-bold text-white">
        {data.label}
      </p>

      <p className="mt-1 text-[10px] text-slate-400">
        {data.source}
      </p>

      <div className="mt-3">
        <div className="mb-1 flex justify-between text-[9px]">
          <span className="text-slate-500">
            Reliability
          </span>

          <span className="font-semibold text-cyan-300">
            {Math.round(data.reliability * 100)}%
          </span>
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-cyan-400"
            style={{
              width: `${data.reliability * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}


function PolicyNode({ data }) {
  return (
    <div className="w-[250px] rounded-2xl border border-emerald-500/70 bg-emerald-950/90 p-4 shadow-xl shadow-emerald-950/30">
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-slate-950 !bg-emerald-400"
      />

      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-slate-950 !bg-emerald-400"
      />

      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />

        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
          Policy
        </span>
      </div>

      <p className="mt-3 text-sm font-bold text-white">
        {data.label}
      </p>

      <p className="mt-1 text-[10px] text-slate-400">
        Deterministic policy
      </p>

      <div
        className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[9px] font-semibold ${
          data.passed
            ? "bg-emerald-500/10 text-emerald-300"
            : "bg-red-500/10 text-red-300"
        }`}
      >
        {data.passed ? "✓ Policy Passed" : "! Policy Failed"}
      </div>
    </div>
  );
}


function DecisionNode({ data }) {
  return (
    <div className="w-[230px] rounded-2xl border border-purple-500/70 bg-purple-950/90 p-4 shadow-xl shadow-purple-950/40">
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-slate-950 !bg-purple-400"
      />

      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.8)]" />

        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-purple-300">
          Decision
        </span>
      </div>

      <p className="mt-3 text-sm font-bold text-white">
        {data.label}
      </p>

      <p className="mt-1 text-[10px] text-slate-400">
        Final TrustChain decision
      </p>

      <div className="mt-3 inline-flex rounded-full bg-purple-500/10 px-2.5 py-1 text-[9px] font-semibold text-purple-300">
        Final Decision
      </div>
    </div>
  );
}


/* =========================================================
   CUSTOM SUPPORT EDGE

   Evidence → Decision edges are routed underneath the
   policy column so they never pass through policy cards.
========================================================= */

function SupportEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}) {
  const routeY = data?.routeY ?? 820;

  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 14,
    offset: 35,
  });

  const customPath = `
    M ${sourceX} ${sourceY}
    L ${sourceX + 70} ${sourceY}
    L ${sourceX + 70} ${routeY}
    L ${targetX - 70} ${routeY}
    L ${targetX - 70} ${targetY}
    L ${targetX} ${targetY}
  `;

  const labelX = (sourceX + targetX) / 2;
  const labelY = routeY - 10;

  return (
    <>
      <BaseEdge
        id={id}
        path={customPath}
        style={{
          stroke: "#22d3ee",
          strokeWidth: 2.2,
        }}
      />

      <EdgeLabelRenderer>
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            pointerEvents: "none",
          }}
          className="rounded-md border border-cyan-900 bg-slate-950 px-2 py-1 text-[9px] font-bold text-cyan-300 shadow-lg"
        >
          supports
        </div>
      </EdgeLabelRenderer>
    </>
  );
}


/* =========================================================
   NODE TYPES
========================================================= */

const nodeTypes = {
  applicant: ApplicantNode,
  evidence: EvidenceNode,
  policy: PolicyNode,
  decision: DecisionNode,
};


/* =========================================================
   EDGE TYPES
========================================================= */

const edgeTypes = {
  supportEdge: SupportEdge,
};


/* =========================================================
   MAIN GRAPH
========================================================= */

export default function EvidenceGraph({ graph }) {
  if (!graph) {
    return (
      <div className="flex min-h-[500px] items-center justify-center rounded-xl border border-slate-800 bg-slate-950">
        <p className="text-sm text-slate-500">
          Run a decision to generate the evidence graph.
        </p>
      </div>
    );
  }


  /* =======================================================
     SEPARATE NODE GROUPS
  ======================================================= */

  const evidenceNodes = graph.nodes.filter(
    (node) => node.type === "evidence"
  );

  const policyNodes = graph.nodes.filter(
    (node) => node.type === "policy"
  );


  /* =======================================================
     BALANCED POSITIONS
  ======================================================= */

  const evidenceSpacing = 150;
  const policySpacing = 170;

  const evidenceStartY =
    360 -
    ((evidenceNodes.length - 1) * evidenceSpacing) / 2;

  const policyStartY =
    360 -
    ((policyNodes.length - 1) * policySpacing) / 2;


  const nodes = graph.nodes.map((node) => {
    const metadata = node.metadata || {};

    let position = {
      x: 0,
      y: 0,
    };


    /* Applicant */
    if (node.type === "applicant") {
      position = {
        x: 40,
        y: 360,
      };
    }


    /* Evidence */
    if (node.type === "evidence") {
      const index = evidenceNodes.findIndex(
        (item) => item.id === node.id
      );

      position = {
        x: 360,
        y: evidenceStartY + index * evidenceSpacing,
      };
    }


    /* Policy */
    if (node.type === "policy") {
      const index = policyNodes.findIndex(
        (item) => item.id === node.id
      );

      position = {
        x: 720,
        y: policyStartY + index * policySpacing,
      };
    }


    /* Final Decision */
    if (node.type === "decision") {
      position = {
        x: 1080,
        y: 360,
      };
    }


    return {
      id: node.id,
      type: node.type,
      position,
      data: {
        label: node.label,
        ...metadata,
      },
    };
  });


  /* =======================================================
     EDGES
  ======================================================= */

  const supportEdges = graph.edges.filter(
    (edge) => edge.relationship === "supports"
  );

  const edges = graph.edges.map((edge, index) => {
    let label = "";

    if (edge.relationship === "provided") {
      label = "provided";
    }

    if (edge.relationship === "supports") {
      label = "supports";
    }

    if (edge.relationship === "evaluates") {
      label = "evaluates";
    }


    /* -----------------------------------------------------
       Evidence → Decision
       Route underneath the policy column.
    ----------------------------------------------------- */

    if (edge.relationship === "supports") {
      const supportIndex = supportEdges.findIndex(
        (item) =>
          item.source === edge.source &&
          item.target === edge.target
      );

      return {
        id: `edge-${index}`,
        source: edge.source,
        target: edge.target,

        type: "supportEdge",

        sourcePosition: Position.Right,
        targetPosition: Position.Left,

        data: {
  routeY:
    supportIndex < 2
      ? 155 + supportIndex * 30
      : 700 + (supportIndex - 2) * 30,
},
      };
    }


    /* -----------------------------------------------------
       Applicant → Evidence
    ----------------------------------------------------- */

    if (edge.relationship === "provided") {
      return {
        id: `edge-${index}`,
        source: edge.source,
        target: edge.target,

        type: "smoothstep",

        sourcePosition: Position.Right,
        targetPosition: Position.Left,

        label,

        style: {
          stroke: "#64748b",
          strokeWidth: 2.2,
        },

        labelStyle: {
          fill: "#e2e8f0",
          fontSize: 10,
          fontWeight: 700,
        },

        labelBgStyle: {
          fill: "#020617",
          fillOpacity: 0.95,
        },

        labelBgPadding: [6, 4],
        labelBgBorderRadius: 5,
      };
    }


    /* -----------------------------------------------------
       Policy → Decision
    ----------------------------------------------------- */

    return {
      id: `edge-${index}`,
      source: edge.source,
      target: edge.target,

      type: "smoothstep",

      sourcePosition: Position.Right,
      targetPosition: Position.Left,

      label,

      animated: edge.relationship === "evaluates",

      style: {
        stroke: "#34d399",
        strokeWidth: 2.2,
        strokeDasharray:
          edge.relationship === "evaluates"
            ? "6 5"
            : undefined,
      },

      labelStyle: {
        fill: "#e2e8f0",
        fontSize: 10,
        fontWeight: 700,
      },

      labelBgStyle: {
        fill: "#020617",
        fillOpacity: 0.95,
      },

      labelBgPadding: [6, 4],
      labelBgBorderRadius: 5,
    };
  });


  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">

      {/* ===================================================
          GRAPH HEADER
      =================================================== */}

      <div className="flex flex-col gap-3 border-b border-slate-800 bg-slate-950/95 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300">
            Decision Evidence Network
          </p>

          <p className="mt-1 text-[10px] text-slate-500">
            Trace how evidence and deterministic policies contribute to the final decision.
          </p>
        </div>


        <div className="flex flex-wrap items-center gap-4 text-[10px] text-slate-400">

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Applicant
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Evidence
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Policy
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-purple-400" />
            Decision
          </div>

        </div>

      </div>


      {/* ===================================================
          GRAPH VIEWPORT
      =================================================== */}

      <div className="h-[760px] w-full bg-[#030712]">

        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}

          fitView

          fitViewOptions={{
            padding: 0.12,
            minZoom: 0.55,
            maxZoom: 1.15,
          }}

          minZoom={0.45}
          maxZoom={1.7}

          defaultEdgeOptions={{
            type: "smoothstep",
          }}

          nodesConnectable={false}
          nodesDraggable={false}
          elementsSelectable={true}

          proOptions={{
            hideAttribution: false,
          }}
        >

          <Background
            color="#1e293b"
            gap={32}
            size={1}
          />

          <Controls
            showInteractive={false}
            className="!border-slate-700 !bg-slate-900"
          />

          <MiniMap
            nodeColor={(node) => {
              if (node.type === "applicant") {
                return "#3b82f6";
              }

              if (node.type === "evidence") {
                return "#06b6d4";
              }

              if (node.type === "policy") {
                return "#10b981";
              }

              if (node.type === "decision") {
                return "#a855f7";
              }

              return "#64748b";
            }}

            maskColor="rgba(2, 6, 23, 0.78)"

            className="!border-slate-700 !bg-slate-950"
          />

        </ReactFlow>

      </div>


      {/* ===================================================
          RELATIONSHIP LEGEND
      =================================================== */}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-800 bg-slate-950 px-5 py-3 text-[10px] text-slate-500">

        <span className="font-semibold uppercase tracking-wider text-slate-600">
          Relationships
        </span>

        <span>
          <span className="font-semibold text-slate-300">
            provided
          </span>{" "}
          Applicant → Evidence
        </span>

        <span>
          <span className="font-semibold text-cyan-300">
            supports
          </span>{" "}
          Evidence → Decision
        </span>

        <span>
          <span className="font-semibold text-emerald-300">
            evaluates
          </span>{" "}
          Policy → Decision
        </span>

        <span className="ml-auto text-slate-600">
          {graph.nodes.length} nodes · {graph.edges.length} relationships
        </span>

      </div>

    </div>
  );
}