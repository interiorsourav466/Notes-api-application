const express=require("express")
const authMiddleware = require("../middleware/authMiddleware")
const { createNote, getAllNotes, getNoteUpdate, getNoteDelete,getNotesById, getPinNote, getArchived, getAllPinnedNotes, getAllArchivedNotes } = require("../controller/noteController")
const router=express.Router()

router.post("/",authMiddleware,createNote)
router.get("/",authMiddleware,getAllNotes)

router.patch("/:id/pin",authMiddleware,getPinNote)
router.patch("/:id/archived",authMiddleware,getArchived)

router.get("/pinned",authMiddleware,getAllPinnedNotes)
router.get("/archived",authMiddleware,getAllArchivedNotes)

router.get("/:id",authMiddleware,getNotesById)
router.put("/:id",authMiddleware,getNoteUpdate)
router.delete("/:id",authMiddleware,getNoteDelete)

module.exports=router