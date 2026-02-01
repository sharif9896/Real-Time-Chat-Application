const TryCatch = (controller) => {
  return async (req, res, next) => {
    try {
        await controller(req, res, next);
    } catch (error) {   
        console.error("Error in controller:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
    };
};

export default TryCatch;