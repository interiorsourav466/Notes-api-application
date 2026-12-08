const Note = require("../models/noteModel");

const createNote = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        msg: "Title is required",
      });
    }
    const note = await Note.create({
      title,
      description,
      user: req.user.id,
    });
    return res.status(201).json({
      success: true,
      msg: "Note create successfully",
      data: note,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};

const getAllNotes = async (req, res) => {
  try {
    const { search } = req.query;

    // Pagination
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 10, 1),
      100,
    );

    const skip = (page - 1) * limit;

    const filter = {
      user: req.user.id,
      isArchived: false,
    };

    // Search
    if (search && search.trim()) {
      const keyword = escapeRegex(search.trim());

      filter.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ];
    }

    // Fetch notes and count matching documents
    const [notes, total] = await Promise.all([
      Note.find(filter)
        .sort({ isPinned: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Note.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: notes,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};

const getNotesById = async (req, res) => {
  try {
    const note = await Note.findOne({
      user: req.user.id,
      isArchived: false,
    });
    if (!note) {
      return res.status(404).json({
        success: false,
        msg: "Note not found",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "Note fetch successfully",
      data: note,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};
const getPinNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      user: req.user.id,
      isArchived: false,
    });
    if (!note) {
      return res.status(404).json({
        succcess: false,
        msg: "Note not found",
      });
    }
    note.isPinned = !note.isPinned;
    await note.save();

    return res.status(200).json({
      success: true,
      msg: note.isPinned
        ? "Note pinned successfully "
        : "Note unpinned successfully",
      data: note,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};
const getArchived = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!note) {
      return res.status(404).json({
        succcess: false,
        msg: "Note not found",
      });
    }
    note.isArchived = !note.isArchived;
    await note.save();

    return res.status(200).json({
      success: true,
      msg: note.isArchived
        ? "Note Archived successfully "
        : "Note unArchived successfully",
      data: note,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};
const getNoteUpdate = async (req, res) => {
  try {
    const { title, description } = req.body;
    const updateNote = {};
    if (title !== undefined) updateNote.title = title;
    if (description !== undefined) updateNote.description = description;
    if (Object.keys(updateNote).length === 0) {
      return res.status(400).json({
        success: false,
        msg: "Provide at least one field",
      });
    }
    if (title !== undefined && !title.trim()) {
      return res.status(400).json({
        success: false,
        msg: "Title cannon be empty",
      });
    }
    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        $set: updateNote,
      },
      {
        new: true,
        runValidator: true,
      },
    );
    if (!note) {
      return res.status(404).json({
        success: false,
        msg: "Note not found",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "Update successfully",
      data: note,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};
const getNoteDelete = async (req, res) => {
  try {
    const { title, description } = req.body;
    const note = await Note.findOneAndUpdate({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!note) {
      return res.status(404).json({
        success: false,
        msg: "Note not found",
      });
    }
    return res.status(204).send();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};

const getAllPinnedNotes = async (req, res) => {
  try {
    const notes = await Note.findOne({
      user: req.user.id,
      isPinned: true,
      isArchived: false,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      msg: "All pinned notes fetch successfully",
      total: notes.length,
      data: notes,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};
const getAllArchivedNotes = async (req, res) => {
  try {
    const note = await Note.findOne({
      user: req.user.id,
      isArchived: true,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      msg: "All archived notes fetech successfully",
      total: notes.length,
      data: notes,
    });
  } catch {
    console.log(error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
    });
  }
};
module.exports = {
  createNote,
  getAllNotes,
  getNoteUpdate,
  getNoteDelete,
  getNotesById,
  getArchived,
  getPinNote,
  getAllArchivedNotes,
  getAllPinnedNotes,
};
