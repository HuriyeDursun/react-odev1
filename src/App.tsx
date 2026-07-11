import DepartmentContainer from './components/DepartmentContainer';
import NurseCard from './components/NurseCard';

function App() {
  return (
    <DepartmentContainer title="Hastane Personel Nöbet Çizelgesi">
      {/* Acil Servis Personelleri */}
      <NurseCard 
        name="Ayşe Yılmaz" 
        department="Acil Servis" 
        age={28}
        experience={5}
        specialty="Travma Müdahale"
        overtimeHours={4} 
        shift="Gece Nöbeti" 
      />
      <NurseCard 
        name="Kemal Arslan" 
        department="Acil Servis"
        age={34}
        experience={10} 
        /*Default prop: Gündüz Mesaisi olacak */
      />

      {/* Yoğun Bakım Personelleri */}
      <NurseCard 
        name="Fatma Demir" 
        department="Yoğun Bakım" 
        age={41}
        experience={18}
        specialty="Solunum Terapisi"
      />
      <NurseCard 
        name="Zeynep Çelik" 
        department="Yoğun Bakım" 
        age={26}
        experience={2}
        overtimeHours={6}
        shift="Gece Nöbeti"
      />

      {/* Cerrahi Personeller */}
      <NurseCard 
        name="Mehmet Kaya" 
        department="Cerrahi" 
        age={30}
        experience={7}
        specialty="Ortopedi"
        overtimeHours={2}
      />
      <NurseCard 
        name="Burak Şahin" 
        department="Cerrahi" 
        age={38}
        experience={14}
        specialty="Kalp Damar Cerrahisi"
        shift="Gece Nöbeti"
      />
    </DepartmentContainer>
  );
}

export default App;