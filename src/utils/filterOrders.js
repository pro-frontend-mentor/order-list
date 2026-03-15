export const filterOrders = (ordersWithDetails, filters) => {

    if (!Array.isArray(ordersWithDetails)) {
        return []
    }
    if (!filters || typeof filters !== "object") {
        return ordersWithDetails
    }

    const userId = parseInt(filters.userId)
    const isDefinedId = !isNaN(userId)
    return ordersWithDetails.filter((order) => {
        // Фильтр по статусу
        if (filters.status && order.status !== filters.status) {
            return false;
        }

        if (isDefinedId && order.userId !== userId) {
            return false;
        }

        // Поиск
        if (filters.search) {

            const searchLower = filters.search.toLowerCase();
            const matchesOrderId = order.id.toString().includes(searchLower);
            const matchesUserName = order.user?.name ? order.user?.name
                .toLowerCase()
                .includes(searchLower) : false
            const matchesUserEmail = order.user?.email ? order.user?.email
                .toLowerCase()
                .includes(searchLower) : false

            if (!matchesOrderId && !matchesUserName && !matchesUserEmail) {
                return false;
            }
        }

        return true;
    });
};