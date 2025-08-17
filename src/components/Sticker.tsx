interface StickerProps {
    title: string;
    description: string;
    openModal: () => void;
}

function Sticker(props: StickerProps) {
    return (
        <div className="sticker" onClick={props.openModal}>
            <img src="/pin.png" alt="pin" className="pin" />
            <div className="title">{props.title}</div>
            <div className="description">{props.description}</div>
        </div>
    )
}

export default Sticker
