import React from "react";
import SongForm from "../components/SongForm";
import { addSong } from "../api/songs";
import { useNavigate } from "react-router";

export default function AddSong() {
  const navigate = useNavigate();

  const handleAdd = (song) => {
    addSong(song).then(() => navigate("/"));
  };

  return (
    <div className="container mt-3">
      <h3>Thêm bài hát mới</h3>
      <SongForm onAdd={handleAdd} />
    </div>
  );
}
