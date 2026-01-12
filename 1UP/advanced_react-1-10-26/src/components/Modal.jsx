import React from 'react';
import Button from './Button';

const Modal = ({ isOpen = true, closeModal, }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">

      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <div>Modal Content</div>
        <Button onClick={() => closeModal(false)}>Close Modal</Button>
      </div>

    </div>
  );
};

export default Modal;
