interface ShiftBadgeProps {
  shiftType?: string;
}

export default function ShiftBadge({ shiftType = 'Gündüz Mesaisi' }: ShiftBadgeProps) {
  return (
    <span style={{
      backgroundColor: shiftType === 'Gece Nöbeti' ? '#34495e' : '#27ae60',
      color: 'white',
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: 'bold'
    }}>
      {shiftType}
    </span>
  );
}