const DEFAULT_LIMIT = 25;

function buildQueryOptions(query = {}) {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(parseInt(query.limit, 10) || DEFAULT_LIMIT, 100);
  const skip = (page - 1) * limit;
  const sort = query.sort || '-createdAt';
  return { page, limit, skip, sort };
}

async function paginate(modelQuery, { page, limit, skip, sort }) {
  const [items, total] = await Promise.all([
    modelQuery.sort(sort).skip(skip).limit(limit),
    modelQuery.model.countDocuments(modelQuery.getFilter()),
  ]);
  return {
    data: items,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
}

module.exports = { buildQueryOptions, paginate };
