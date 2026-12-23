import {asyncHandler} from "../utils/asyncHandler.js";

const getAllVidoes = asyncHandler(async (req, res) => {
    console.log("getAllVidoes");
});

export {getAllVidoes};