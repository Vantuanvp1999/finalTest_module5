import React from "react";

export default function SongDetail({ song }) {
  if (!song) return null;

  return (
    <div className="mb-3">
      <h4>Bài đang phát:</h4>
      <p>Tên: {song.name}</p>
      <p>Ca sĩ: {song.singer}</p>
    </div>
  );
}
