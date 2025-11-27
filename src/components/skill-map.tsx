import React from 'react';
import ReactFlow, { Node, Edge, Background } from 'reactflow';
import 'reactflow/dist/style.css';

const nodes: Node[] = [
  { id: '1', position: { x: 250, y: 0 }, data: { label: 'HTML/CSS' }, style: { background: '#00FF88', color: '#0A174E', fontWeight: 'bold' } },
  { id: '2', position: { x: 100, y: 100 }, data: { label: 'JavaScript' }, style: { background: '#6C63FF', color: '#fff' } },
  { id: '3', position: { x: 400, y: 100 }, data: { label: 'Git' }, style: { background: '#E2E8F0', color: '#000' } },
  { id: '4', position: { x: 100, y: 200 }, data: { label: 'React' }, style: { background: '#6C63FF', color: '#fff' } },
  { id: '5', position: { x: 250, y: 200 }, data: { label: 'TypeScript' }, style: { background: '#6C63FF', color: '#fff' } },
  { id: '6', position: { x: 100, y: 300 }, data: { label: 'Next.js' } },
];

const edges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e1-3', source: '1', target: '3' },
  { id: 'e2-4', source: '2', target: '4', animated: true },
  { id: 'e2-5', source: '2', target: '5', animated: true },
  { id: 'e4-6', source: '4', target: '6' },
];

const SkillMap = () => {
  return (
    <div className="h-[400px] w-full rounded-xl border bg-muted/20 overflow-hidden">
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background color="#64748B" gap={20} size={1} />
      </ReactFlow>
    </div>
  );
};

export default SkillMap;
