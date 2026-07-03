import { useCallback, useEffect } from "react";
import { ReactFlow, Background, Controls, MiniMap, addEdge, useEdgesState, useNodesState } from "@xyflow/react";

export default function WorkflowCanvas({ nodes: initialNodes = [], edges: initialEdges = [], onChange, onNodeSelect }) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const emit = useCallback((nextNodes, nextEdges) => onChange?.({ nodes: nextNodes, edges: nextEdges }), [onChange]);

  useEffect(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  useEffect(() => {
    setEdges(initialEdges);
  }, [initialEdges, setEdges]);

  const onConnect = useCallback(
    (params) => {
      setEdges((eds) => {
        const next = addEdge({ ...params, animated: true }, eds);
        emit(nodes, next);
        return next;
      });
    },
    [emit, nodes, setEdges]
  );

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const payload = event.dataTransfer.getData("application/reactflow");
      if (!payload) return;
      const node = JSON.parse(payload);
      const bounds = event.currentTarget.getBoundingClientRect();
      const nextNode = {
        id: `${node.type}-${Date.now()}`,
        type: "default",
        position: { x: event.clientX - bounds.left, y: event.clientY - bounds.top },
        data: { label: node.label, type: node.type, config: {} }
      };
      setNodes((nds) => {
        const next = [...nds, nextNode];
        emit(next, edges);
        return next;
      });
    },
    [edges, emit, setNodes]
  );

  return (
    <div className="h-full" onDragOver={(event) => event.preventDefault()} onDrop={onDrop}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => onNodeSelect?.(node)}
        fitView
      >
        <Background color="#334155" />
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}
