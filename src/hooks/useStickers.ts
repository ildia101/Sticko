import {useEffect, useState} from "react";
import type {StickerEntity} from "../types/types.ts";

export function useStickers() {
    const [stickers, setStickers] = useState<StickerEntity[]>(() => {
        const stored: string | null = localStorage.getItem("stickers");
        return stored ? JSON.parse(stored) : [];
    });
    const [selectedSticker, setSelectedSticker] = useState<StickerEntity | null>(null);

    useEffect(() => {
        localStorage.setItem("stickers", JSON.stringify(stickers));
    }, [stickers]);

    const saveSticker = (title: string, description: string): void => {
        const newSticker: StickerEntity = {
            id: stickers.length > 0 ? stickers[stickers.length-1].id + 1 : 1,
            title,
            description,
        };

        setStickers(prev => [...prev, newSticker]);
    }

    const updateSticker = (title: string, description: string): void => {
        if(selectedSticker){
            const newSticker: StickerEntity = {
                id: selectedSticker.id,
                title,
                description
            }

            setStickers(prevStickers => prevStickers.map(sticker => sticker.id === selectedSticker.id ? newSticker : sticker));
            setSelectedSticker(newSticker);
        } else {
            window.alert("Error on saving sticker content");
        }
    }

    const deleteSticker = (): void => {
        if (selectedSticker) {
            setStickers(prevState => prevState.filter(sticker => sticker.id !== selectedSticker.id));
        } else {
            window.alert("Error on deleting sticker");
        }
    }

    return {stickers, selectedSticker, saveSticker, updateSticker, deleteSticker, setSelectedSticker};
}