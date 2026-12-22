import {asyncHandler} from "../utils/asyncHandler.js";

const test = asyncHandler(async (req, res) => {
    console.log("user controller");
})

export {test};