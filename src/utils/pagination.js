module.exports = (page, limit, total) => {
    return {
        page: parseInt(page),
        limit: parseInt(limit),
        totalItems: total,
        totalPages: Math.ceil(total / limit)
    };
};