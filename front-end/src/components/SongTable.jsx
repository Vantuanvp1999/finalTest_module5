import React, { useState } from "react";
import { Table, Button, InputGroup, FormControl } from "react-bootstrap";

export default function SongTable({ songs, onPublicClick, onSelect }) {
  const [searchText, setSearchText] = useState("");
  const [filteredSongs, setFilteredSongs] = useState(songs);

  // Cập nhật filteredSongs khi songs thay đổi
  React.useEffect(() => {
    setFilteredSongs(songs);
  }, [songs]);

  const handleSearch = () => {
    const filtered = songs.filter(song =>
      song.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredSongs(filtered);
  };

  const handleReset = () => {
    setSearchText("");
    setFilteredSongs(songs);
  };

  return (
    <div>
      <InputGroup className="mb-2">
        <FormControl
          placeholder="Tìm theo tên bài hát..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Button variant="primary" onClick={handleSearch}>Tìm</Button>
        <Button variant="secondary" onClick={handleReset}>Reset</Button>
      </InputGroup>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>STT</th>
            <th>Tên bài hát</th>
            <th>Ca sĩ</th>
            <th>Thời gian phát</th>
            <th>Số lượt yêu thích</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {filteredSongs.map((song, index) => (
            <tr key={song.id} onClick={() => onSelect(song)}>
              <td>{index + 1}</td>
              <td>{song.name}</td>
              <td>{song.singer}</td>
              <td>{song.duration}</td>
              <td>{song.likes}</td>
              <td>{song.status}</td>
              <td>
                {song.status === "Lưu trữ" && (
                  <Button
                    variant="success"
                    onClick={(e) => { e.stopPropagation(); onPublicClick(song); }}
                  >
                    Công khai
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
