import {memo} from "react";
import {Button, Space} from "@mantine/core";

const ControllerBlock = ({onClick}) => {
    return (
        <>
            <Space h="xl"/>
            <Button color="green" size="md" onClick={onClick} mb="xl">
                + Создать заказ
            </Button>
        </>
    )
}

export default memo(ControllerBlock)