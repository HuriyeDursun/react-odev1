import ShiftBadge from './ShiftBadge';

interface NurseCardProps {
  name: string;
  department: string;
  overtimeHours?: number; // Opsiyonel prop (?)
  shift?: string;
}

export default function NurseCard({ name, department, overtimeHours, shift }: NurseCardProps) {
  return (
    <div style={{
      border: '1px solid #bdc3c7',
      borderRadius: '8px',
      padding: '16px',
      width: '250px',
      backgroundColor: '#ecf0f1',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ margin: '0 0 10px 0', color: '#2980b9' }}>{name}</h3>
      <p style={{ margin: '0 0 5px 0' }}><strong>Bölüm:</strong> {department}</p>
      
      {/* Koşullu Render (&&): Eğer overtimeHours varsa bu p etiketi render edilir */}
      {overtimeHours && (
        <p style={{ margin: '0 0 10px 0', color: '#c0392b', fontSize: '14px' }}>
          ⚠️ Fazla Mesai: {overtimeHours} Saat
        </p>
      )}

      <div style={{ marginTop: '10px' }}>
        {/* shift prop'u gönderilmezse default değer devreye girecek */}
        <ShiftBadge shiftType={shift} />
      </div>
    </div>
  );
}