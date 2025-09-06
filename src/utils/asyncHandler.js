export const asyncHandler = (func) => {
    return async (req, res, next) => {
        try {
            console.log(`Running async function: ${func.name}`);
            await func(req, res, next);
        } catch (error) {
            console.error("Caught error:",error);
            next(error);
        }
    };
  };