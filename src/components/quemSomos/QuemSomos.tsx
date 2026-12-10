import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

export default function QuemSomos() {
    const [aberto, setAberto] = useState(false);

    return (
        <>
            <a href="#" onClick={(e) => { e.preventDefault(); setAberto(true); }}>
                Quem somos
            </a>

            <Modal show={aberto} onHide={() => setAberto(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Nossa história</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>
                        Nossa loja nasceu do carinho por joias delicadas, inspiradas
                        no brilho do sol. Cada peça é escolhida para acompanhar
                        momentos especiais.
                    </p>
                </Modal.Body>
            </Modal>
        </>
    );
}