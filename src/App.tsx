import { useState } from 'react'
import './App.css'

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

function Modal({ isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-wrapper" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose}>Luk</button>
        {children}
      </div>
    </div>
  );
}


function ModalOpener() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsModalOpen(true)}>Åbn Modal</button>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Modal Indhold</h2>
        <p>Dette er indholdet i modalen.</p>
      </Modal>
    </>
  );
}

function App() {
  const [name, setName] = useState('World')

  return (
    <>
      <h1>Send en hilsen til {name}</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Skriv dit navn her"
      />
      <ModalOpener />
    </>
  )
}

export default App
