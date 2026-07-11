import DepartmentContainer from './components/DepartmentContainer';
import NurseCard from './components/NurseCard';

function App() {
  return (
    <DepartmentContainer title="Hastane Personel Nöbet Çizelgesi">
      <NurseCard 
        name="Ayşe Yılmaz" 
        department="Acil Servis" 
        overtimeHours={4} 
        shift="Gece Nöbeti" 
      />
      <NurseCard 
        name="Fatma Demir" 
        department="Yoğun Bakım" 
      />
      <NurseCard 
        name="Mehmet Kaya" 
        department="Cerrahi" 
        overtimeHours={2}
      />
    </DepartmentContainer>
  );
}

export default App;