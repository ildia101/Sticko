import {useState} from "react";

interface EditableModalStickerProps {
    title: string;
    description: string;
    save: (title: string, description: string) => void;
    discardChanges: () => void;
    close: () => void;
}

function EditableModalSticker(props: EditableModalStickerProps) {
    const [title, setTitle] = useState<string>(props.title);
    const [description, setDescription] = useState<string>(props.description);

    return (
        <div id="modal" onClick={props.close}>
            <div id="modal-sticker" className="sticker" onClick={event => event.stopPropagation()}>
                <img src="/pin.png" alt="pin" className="pin"/>
                <input type="text"
                       placeholder="Title"
                       className="title"
                       value={title}
                       onChange={event => setTitle(event.target.value)}
                />
                <textarea placeholder="Description"
                          rows={4}
                          className="description"
                          id="new_sticker-description"
                          value={description}
                          onChange={event => setDescription(event.target.value)}
                />
                <div id="modal-buttons">
                    <button onClick={() => props.save(title, description)}>Save</button>
                    <button onClick={props.discardChanges}>Discard</button>
                </div>
            </div>
        </div>
    )
}

export default EditableModalSticker;