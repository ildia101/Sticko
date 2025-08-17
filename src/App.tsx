import "../public/styles.css"
import type {StickerEntity} from "./types/types.ts";
import NewSticker from "./components/NewSticker.tsx";
import Sticker from "./components/Sticker.tsx";
import ModalSticker from "./components/ModalSticker.tsx";
import EditableModalSticker from "./components/EditableModalSticker.tsx";
import {useStickers} from "./hooks/useStickers.ts";
import {useModal} from "./hooks/useModal.ts";

function App() {
    const {stickers, selectedSticker, saveSticker, updateSticker, deleteSticker, setSelectedSticker} = useStickers();
    const {isModalActive, isModalEditable, openModal, openEditableModal, closeEditableModal, closeModal} = useModal();

    const openModalHandler = (sticker: StickerEntity): void => {
        setSelectedSticker(sticker);
        openModal();
    }

    const closeModalHandler = (): void => {
        setSelectedSticker(null);
        closeModal();
    }

    const updateStickerHandler = (title: string, description: string): void => {
        updateSticker(title, description);
        closeEditableModal();
    }

    const deleteStickerHandler = (): void => {
        deleteSticker();
        closeModal();
    }

    return (
        <>
            <div className="stickers">
                <NewSticker save={saveSticker}/>
                {stickers.map((sticker: StickerEntity) =>
                    <Sticker key={sticker.id}
                             title={sticker.title}
                             description={sticker.description}
                             openModal={() => openModalHandler(sticker)}/>
                )}
            </div>

            {isModalActive && selectedSticker && (
                <>
                    {isModalEditable ? (
                        <EditableModalSticker
                            title={selectedSticker.title}
                            description={selectedSticker.description}
                            save={updateStickerHandler}
                            discardChanges={closeEditableModal}
                            close={closeModalHandler}/>
                    ) : (
                        <ModalSticker
                            title={selectedSticker.title}
                            description={selectedSticker.description}
                            close={closeModal}
                            changeContent={openEditableModal}
                            delete={deleteStickerHandler}/>
                    )}
                </>
            )}
        </>
    )
}

export default App
