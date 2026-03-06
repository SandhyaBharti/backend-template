const asyncHandler = (fn) => {
    return () => Promise.resolve(fn(req, res, next)).catch(next);
}

