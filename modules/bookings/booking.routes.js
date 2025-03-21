import express from "express"
import { createBooking, getMyBooking, cancelBooking} from "./bookng.controller.js";

const router = express.Router()

router.post("/:tourId/book", createBooking);
router.get("/myBookings/:userId", getMyBooking);
router.delete("/:bokingId/cancel", cancelBooking);


export default router;
