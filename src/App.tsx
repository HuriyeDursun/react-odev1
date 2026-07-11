import DepartmentContainer from './components/DepartmentContainer';
import NurseCard from './components/NurseCard';

function App() {
  return (
    <DepartmentContainer title="Hastane Personel Nöbet Çizelgesi">
      {/* Acil Servis Personelleri */}
      <NurseCard 
        name="Ayşe Yılmaz" 
        department="Acil Servis" 
        overtimeHours={4} 
        shift="Gece Nöbeti" 
      />
      <NurseCard 
        name="Kemal Arslan" 
        department="Acil Servis" 
        /*Default prop: Gündüz Mesaisi olacak */
      />

      {/* Yoğun Bakım Personelleri */}
      <NurseCard 
        name="Fatma Demir" 
        department="Yoğun Bakım" 
      />
      <NurseCard 
        name="Zeynep Çelik" 
        department="Yoğun Bakım" 
        overtimeHours={6}
        shift="Gece Nöbeti"
      />

      {/* Cerrahi Personeller */}
      <NurseCard 
        name="Mehmet Kaya" 
        department="Cerrahi" 
        overtimeHours={2}
      />
      <NurseCard 
        name="Burak Şahin" 
        department="Cerrahi" 
        shift="Gece Nöbeti"
      />
    </DepartmentContainer>
  );
}

export default App;