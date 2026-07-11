import React from 'react';

interface DepartmentContainerProps {
  title: string;
  children: React.ReactNode;
}

export default function DepartmentContainer({ title, children }: DepartmentContainerProps) {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center', color: '#0a3d62', fontSize: '28px', marginBottom: '30px'}}>{title}</h2>
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {children}
      </div>
    </div>
  );
}