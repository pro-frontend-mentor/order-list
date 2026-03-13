import {Title} from "@mantine/core";
import {memo} from "react";

const HeaderBlock = () => {
    return (
        <div>
            <Title order={1} mb="xl">
                Управление заказами
            </Title>
        </div>
    )
}

export default memo(HeaderBlock)