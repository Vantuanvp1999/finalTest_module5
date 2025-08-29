import React, { useState, useEffect } from "react";
import SongTable from "../components/SongTable";
import SongDetail from "../components/SongDetail";
import ConfirmModal from "../components/ConfirmModal";
import { getSongs, updateSong } from "../api/songs";

export default function Home() {
  const [songs, setSongs] = useState([]);
  const [selectedSong, setSelectedSong] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [songToPublic, setSongToPublic] = useState(null);

  useEffect(() => {
    loadSongs();
  }, []);

  const loadSongs = () => {
    getSongs().then(res => setSongs(res.data));
  };

  const handleSelect = (song) => setSelectedSong(song);

  const handlePublicClick = (song) => {
    setSongToPublic(song);
    setShowModal(true);
  };

  const confirmPublic = (song) => {
    updateSong(song.id, { ...song, status: "Công khai" }).then(loadSongs);
  };

  return (
    <div className="container mt-3">
      <SongDetail song={selectedSong} />
      <SongTable songs={songs} onSelect={handleSelect} onPublicClick={handlePublicClick} />
      <ConfirmModal show={showModal} onHide={() => setShowModal(false)} onConfirm={confirmPublic} song={songToPublic} />
    </div>
  );
}
