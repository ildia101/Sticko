import {useState} from "react";

export function useModal() {
    const [isModalActive, setIsModalActive] = useState<boolean>(false);
    const [isModalEditable, setIsModalEditable] = useState<boolean>(false);

    const openModal = (): void => {
        setIsModalActive(true);
    }

    const openEditableModal = (): void => {
        setIsModalActive(true);
        setIsModalEditable(true);
    }

    const closeEditableModal = (): void => {
        setIsModalEditable(false);
    }

    const closeModal = (): void => {
        setIsModalActive(false);
        setIsModalEditable(false);
    }

    return {isModalActive, isModalEditable, openModal, openEditableModal, closeEditableModal, closeModal};
}