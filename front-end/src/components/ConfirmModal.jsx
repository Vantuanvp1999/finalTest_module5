import React from "react";
import { Modal, Button } from "react-bootstrap";

export default function ConfirmModal({ show, onHide, onConfirm, song }) {
  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Xác nhận công khai</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        Bạn có chắc muốn công khai bài hát "{song?.name}" không?
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Hủy</Button>
        <Button variant="primary" onClick={() => { onConfirm(song); onHide(); }}>Xác nhận</Button>
      </Modal.Footer>
    </Modal>
  );
}
