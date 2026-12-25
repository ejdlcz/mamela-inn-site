import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import RoomsSection from './components/RoomsSection.jsx';
import AmenitiesSection from './components/AmenitiesSection.jsx';
import LocationSection from './components/LocationSection.jsx';
import BookingSection from './components/BookingSection.jsx';
import Footer from './components/Footer.jsx';
import { getRooms } from './services/roomService.js';

export default function App() {
  const [rooms, setRooms] = useState([]);
  const [status, setStatus] = useState('loading');
  const [roomId, setRoomId] = useState('');

  useEffect(() => {
    getRooms()
      .then((data) => { setRooms(data); setStatus('ready'); })
      .catch((e) => { console.error(e); setStatus('error'); });
  }, []);

  const [preset, setPreset] = useState(null);
  const checkRooms = (values) => {
    setPreset(values);
    document.getElementById('rooms').scrollIntoView();
  };

  const selectRoom = (id) => {
    setRoomId(id);
    document.getElementById('book').scrollIntoView();
  };

  return (
    <>
      <Header />
      <main>
        <Hero onSearch={checkRooms} />
        <AmenitiesSection />
        <RoomsSection rooms={rooms} status={status} onSelect={selectRoom} />
        <LocationSection />
        <BookingSection rooms={rooms} roomId={roomId} onRoomChange={setRoomId} preset={preset} />
      </main>
      <Footer />
    </>
  );
}
