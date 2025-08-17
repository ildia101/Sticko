import {useState} from "react";

interface NewStickerProps {
    save: (title: string, description: string) => void;
}

function NewSticker(props: NewStickerProps) {
    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");

    const saveHandler = (): void => {
        props.save(title, description);
        setTitle("");
        setDescription("");
    }

    return (
        <div className="sticker">
            <img src="/pin.png" alt="pin" className="pin" />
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
            <button id="new_sticker-button" onClick={saveHandler}>Save</button>
        </div>
    )
}

export default NewSticker
