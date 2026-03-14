import {
    Paper,
    Title,
    TextInput,
    Select,
    Button,
    Group,
    Grid,
} from "@mantine/core";

import {
    hasActiveFilters,
} from "../../utils/components/index.js";
import {memo} from "react";


const OrderFilters = ({filters, onFiltersChange, userOptions, config}) => {
    if (!filters || !config || !config.defaultState) {
        return <Paper p="md" withBorder>
            <Group justify="center" mb="md">
                <Title order={3}>Фильтры недоступны</Title>
            </Group>
        </Paper>

    }

    const handleFilterChange = (key, value) => {
        onFiltersChange({
            ...filters,
            [key]: value,
        });
    };

    const clearFilters = () => {
        onFiltersChange(config.defaultState);
    };

    const showClearButton = hasActiveFilters(filters);

    return (
        <Paper p="md" withBorder>
            <Group justify="space-between" mb="md">
                <Title order={3}>{config.labels.TITLE}</Title>
                {showClearButton && (
                    <Button variant="light" size="sm" onClick={clearFilters}>
                        {config.labels.CLEAR}
                    </Button>
                )}
            </Group>

            <Grid>
                <Grid.Col span={{base: 12, sm: 4}}>
                    <TextInput
                        label={config.labels.SEARCH}
                        value={filters.search}
                        placeholder={config.placeholders.SEARCH}
                        onChange={(e) => handleFilterChange("search", e.target.value)}
                    />
                </Grid.Col>

                <Grid.Col span={{base: 12, sm: 4}}>
                    <Select
                        label={config.labels.STATUS}
                        data={config.statusOptions}
                        value={filters.status}
                        onChange={(value) => handleFilterChange("status", value || "")}
                        clearable
                    />
                </Grid.Col>

                <Grid.Col span={{base: 12, sm: 4}}>
                    <Select
                        label={config.labels.CLIENT}
                        data={userOptions}
                        value={filters.userId}
                        onChange={(value) => handleFilterChange("userId", value || "")}
                        clearable
                    />
                </Grid.Col>
            </Grid>
        </Paper>
    );
};

export default memo(OrderFilters);
