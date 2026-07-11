import ShiftBadge from './ShiftBadge';

interface NurseCardProps {
  name: string;
  department: string;
  age: number;          
  experience: number;   
  specialty?: string;
  overtimeHours?: number; // Opsiyonel prop (?)
  shift?: string;
}

export default function NurseCard({ name, department, age, experience, specialty, overtimeHours, shift }: NurseCardProps) {
  return (
    <div style={{
      border: '1px solid #d1d8e0',
      borderRadius: '12px',
      padding: '18px',
      width: '260px',
      backgroundColor: '#fdfbf7', 
      boxShadow: '0 6px 12px rgba(0,0,0,0.08)',
      transition: 'transform 0.2s'
    }}>
      <h3 style={{ margin: '0 0 12px 0', color: '#0a3d62' }}>{name}</h3>

      <div style={{ fontSize: '14px', marginBottom: '12px', color: '#4b6584' }}>
        <p style={{ margin: '0 0 6px 0' }}><strong>Bölüm:</strong> {department}</p>
        <p style={{ margin: '0 0 6px 0' }}><strong>Yaş:</strong> {age}</p>
        <p style={{ margin: '0 0 6px 0' }}><strong>Deneyim:</strong> {experience} Yıl</p>
        {specialty && (
            <p style={{ margin: '0 0 6px 0' }}><strong>Uzmanlık:</strong> {specialty}</p>
        )}
      </div>

      {/* Koşullu Render (&&): Eğer overtimeHours varsa bu p etiketi render edilir */}
      {overtimeHours && (
        <p style={{ margin: '0 0 10px 0', color: '#c0392b', fontSize: '14px' }}>
            !! Fazla Mesai: {overtimeHours} Saat
        </p>
      )}

      <div style={{ marginTop: '14px' }}>
        {/* shift prop'u gönderilmezse default değer devreye girecek */}
        <ShiftBadge shiftType={shift} />
      </div>
    </div>
  );
}