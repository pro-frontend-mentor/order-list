import { useMemo, useState} from "react";
import {
    createUserOptionsForForms,
    createProductOptions,
    addItemToOrder,
    removeItemFromOrder,
    updateItemQuantity,
} from '../utils/components/index.js'
import {DEFAULT_FORM_QUANTITY, DEFAULT_FORM_STATE} from "../constants/index.js";

export const useForm = ({
                            products,
                            users,
                            order,
                            defaultState = DEFAULT_FORM_STATE,
                            defaultQuantity = DEFAULT_FORM_QUANTITY
                        }) => {
    const [formData, setFormData] = useState(() => order ? order : defaultState);
    const [selectedProduct, setSelectedProduct] = useState("");
    const [quantity, setQuantity] = useState(defaultQuantity);

    const addItem = () => {
        if (!selectedProduct) return;

        const product = products.find((p) => String(p.id) === selectedProduct);
        if (!product) return;

        const newItems = addItemToOrder(formData.items, product, quantity);
        setFormData((prev) => ({...prev, items: newItems}));
        setSelectedProduct("");
        setQuantity(defaultQuantity);
    };
    const removeItem = (productId) => {
        setFormData((prev) => {
            const newItems = removeItemFromOrder(prev.items, productId);
            return {...prev, items: newItems}
        });
    };

    const handleUpdateItemQuantity = (productId, newQuantity) => {
        setFormData((prev) => {
            const newItems = updateItemQuantity(prev.items, productId, newQuantity);
            return {...prev, items: newItems}
        });
    };

    const handleFormFieldChange = (field, value) => {
        setFormData(prev => ({
            ...prev, [field]: value
        }))
    }

    const userOptions = useMemo(() => createUserOptionsForForms(users), [users]);

    const productOptions = useMemo(() => createProductOptions(products), [products]);

    return {
        formData,
        selectedProduct,
        setSelectedProduct,
        quantity,
        setQuantity,
        addItem,
        removeItem,
        handleUpdateItemQuantity,
        handleFormFieldChange,
        userOptions,
        productOptions
    }
}