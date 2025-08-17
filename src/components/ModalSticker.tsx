interface ModalStickerProps {
    title: string;
    description: string;
    close: () => void;
    changeContent: () => void;
    delete: () => void;
}

function ModalSticker(props: ModalStickerProps) {
    return (
        <div id="modal" onClick={props.close}>
            <div id="modal-sticker" className="sticker" onClick={event => event.stopPropagation()}>
                <img src="/pin.png" alt="pin" className="pin"/>
                <div className="title">{props.title}</div>
                <div id="modal-description" className="description">{props.description}</div>
                <div id="modal-buttons">
                    <button onClick={props.changeContent}>Edit</button>
                    <button onClick={props.delete}>Delete</button>
                </div>
            </div>
        </div>
    )
}

export default ModalSticker;