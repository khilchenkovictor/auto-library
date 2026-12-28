import { FaPlus } from "react-icons/fa6";
import './add-button.scss';

function AddButton({ label, onClick }) {

    return (
        <button
            type="button" 
            className="add-button" 
            onClick={onClick}
        >
            <FaPlus />
            <span 
            className="add-button__text"
            >{label}</span>
        </button>
    );
};

export default AddButton;