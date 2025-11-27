import React, { useCallback, useState } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Minus, Play } from 'lucide-react';

interface InteractiveDiagramProps {
  type: 'linked-list' | 'binary-tree' | 'event-loop';
}

// Initial States
const initialLinkedListNodes: Node[] = [
  { id: '1', position: { x: 50, y: 100 }, data: { label: 'Head' }, style: { background: '#6C63FF', color: '#fff' } },
  { id: '2', position: { x: 250, y: 100 }, data: { label: 'Node 1' } },
];
const initialLinkedListEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true, markerEnd: { type: MarkerType.ArrowClosed } },
];

const initialBinaryTreeNodes: Node[] = [
  { id: '1', position: { x: 250, y: 50 }, data: { label: 'Root' }, style: { background: '#6C63FF', color: '#fff' } },
  { id: '2', position: { x: 150, y: 150 }, data: { label: 'L' } },
  { id: '3', position: { x: 350, y: 150 }, data: { label: 'R' } },
];
const initialBinaryTreeEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e1-3', source: '1', target: '3' },
];

const eventLoopNodes: Node[] = [
  { id: 'stack', position: { x: 50, y: 50 }, data: { label: 'Call Stack' }, style: { width: 150, height: 300, border: '2px dashed #6C63FF' } },
  { id: 'webapi', position: { x: 250, y: 50 }, data: { label: 'Web APIs' }, style: { width: 150, height: 300, border: '2px dashed #00FF88' } },
  { id: 'queue', position: { x: 50, y: 400 }, data: { label: 'Callback Queue' }, style: { width: 350, height: 80, border: '2px dashed #F59E0B' } },
  { id: 'task', position: { x: 75, y: 100 }, data: { label: 'Task()' }, style: { background: '#fff', color: '#000' } },
];

const InteractiveDiagram: React.FC<InteractiveDiagramProps> = ({ type }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(
    type === 'linked-list' ? initialLinkedListNodes : 
    type === 'binary-tree' ? initialBinaryTreeNodes : 
    eventLoopNodes
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState(
    type === 'linked-list' ? initialLinkedListEdges : 
    type === 'binary-tree' ? initialBinaryTreeEdges : 
    []
  );

  const onConnect = useCallback((params: Connection) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const addNode = () => {
    const id = `${nodes.length + 1}`;
    const newNode: Node = {
      id,
      position: { x: Math.random() * 400, y: Math.random() * 300 },
      data: { label: `Node ${id}` },
    };
    setNodes((nds) => [...nds, newNode]);
    
    if (nodes.length > 0) {
        const lastNode = nodes[nodes.length - 1];
        const newEdge: Edge = {
            id: `e${lastNode.id}-${id}`,
            source: lastNode.id,
            target: id,
            markerEnd: { type: MarkerType.ArrowClosed },
            animated: type === 'linked-list'
        };
        setEdges((eds) => [...eds, newEdge]);
    }
  };

  const removeNode = () => {
    if (nodes.length <= 1) return;
    setNodes((nds) => nds.slice(0, -1));
    setEdges((eds) => eds.slice(0, -1));
  };

  const [step, setStep] = useState(0);
  const animateEventLoop = () => {
    // Simple state machine for animation
    setNodes((nds) => {
        const taskNode = nds.find(n => n.id === 'task');
        if (!taskNode) return nds;
        
        let newPos = { ...taskNode.position };
        
        if (step === 0) { // Move to Web API
            newPos = { x: 275, y: 100 };
            setStep(1);
        } else if (step === 1) { // Move to Queue
            newPos = { x: 150, y: 425 };
            setStep(2);
        } else if (step === 2) { // Move back to Stack
            newPos = { x: 75, y: 100 };
            setStep(0);
        }

        return nds.map(n => n.id === 'task' ? { ...n, position: newPos } : n);
    });
  };

  return (
    <Card className="h-[500px] w-full relative overflow-hidden border-muted">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        className="bg-muted/20"
      >
        <Background color="#64748B" gap={16} />
        <Controls className="bg-background border-border fill-foreground" />
      </ReactFlow>
      
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        {type !== 'event-loop' ? (
          <>
            <Button size="sm" onClick={addNode} className="bg-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-1" /> Add Node
            </Button>
            <Button size="sm" variant="destructive" onClick={removeNode}>
              <Minus className="h-4 w-4 mr-1" /> Remove Node
            </Button>
          </>
        ) : (
            <Button size="sm" onClick={animateEventLoop} className="bg-secondary text-secondary-foreground">
                <Play className="h-4 w-4 mr-1" /> Step Event Loop
            </Button>
        )}
      </div>
    </Card>
  );
};

export default InteractiveDiagram;
