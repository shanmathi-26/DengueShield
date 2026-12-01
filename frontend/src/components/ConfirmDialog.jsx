import React from 'react';
import Modal from './Modal';

export default function ConfirmDialog({ show, message, onConfirm, onCancel }) {
  return (
    <Modal
      show={show}
      title="Confirm Action"
      onClose={onCancel}
      footer={
        <>
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>Confirm</button>
        </>
      }
    >
      <p>{message}</p>
    </Modal>
  );
}
