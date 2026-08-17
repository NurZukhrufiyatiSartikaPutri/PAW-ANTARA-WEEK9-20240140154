const { Todo } = require("../models");
const sendResponse = require("../utils/response");

// ==========================================
// READ - GET ALL TODO
// ==========================================
async function getTodos(req, res) {
  try {
    const todos = await Todo.findAll({
      where: {
        user_id: req.session.userId,
      },
      order: [["createdAt", "DESC"]],
    });

    return sendResponse(res, {
      code: 200,
      success: true,
      message: "Berhasil mengambil semua todo",
      data: todos,
    });
  } catch (err) {
    console.error(err);

    return sendResponse(res, {
      code: 500,
      success: false,
      message: "Gagal mengambil data todo",
    });
  }
}

// ==========================================
// CREATE - POST TODO
// ==========================================
async function addTodo(req, res) {
  try {
    const { title } = req.body;

    if (!title || typeof title !== "string") {
      return sendResponse(res, {
        code: 400,
        success: false,
        message: "Judul tugas wajib diisi",
      });
    }

    const cleanTitle = title.trim();

    if (cleanTitle.length < 3) {
      return sendResponse(res, {
        code: 400,
        success: false,
        message: "Judul tugas minimal 3 karakter",
      });
    }

    const todo = await Todo.create({
      title: cleanTitle,
      is_done: false,
      user_id: req.session.userId,
    });

    return sendResponse(res, {
      code: 201,
      success: true,
      message: "Todo berhasil ditambahkan",
      data: todo,
    });
  } catch (err) {
    console.error(err);

    return sendResponse(res, {
      code: 500,
      success: false,
      message: "Gagal menambahkan todo",
    });
  }
}

// ==========================================
// UPDATE - PUT TODO
// ==========================================
async function updateTodo(req, res) {
  try {
    const { id } = req.params;
    const { title, is_done } = req.body;

    const todo = await Todo.findOne({
      where: {
        id,
        user_id: req.session.userId,
      },
    });

    if (!todo) {
      return sendResponse(res, {
        code: 404,
        success: false,
        message: "Todo tidak ditemukan",
      });
    }

    if (title !== undefined) {
      if (typeof title !== "string") {
        return sendResponse(res, {
          code: 400,
          success: false,
          message: "Judul tugas harus berupa teks",
        });
      }

      const cleanTitle = title.trim();

      if (cleanTitle.length < 3) {
        return sendResponse(res, {
          code: 400,
          success: false,
          message: "Judul tugas minimal 3 karakter",
        });
      }

      todo.title = cleanTitle;
    }

    if (is_done !== undefined) {
      if (typeof is_done !== "boolean") {
        return sendResponse(res, {
          code: 400,
          success: false,
          message: "Status tugas harus berupa boolean",
        });
      }

      todo.is_done = is_done;
    }

    await todo.save();

    return sendResponse(res, {
      code: 200,
      success: true,
      message: "Todo berhasil diperbarui",
      data: todo,
    });
  } catch (err) {
    console.error(err);

    return sendResponse(res, {
      code: 500,
      success: false,
      message: "Gagal memperbarui todo",
    });
  }
}

// ==========================================
// DELETE - DELETE TODO
// ==========================================
async function deleteTodo(req, res) {
  try {
    const { id } = req.params;

    const todo = await Todo.findOne({
      where: {
        id,
        user_id: req.session.userId,
      },
    });

    if (!todo) {
      return sendResponse(res, {
        code: 404,
        success: false,
        message: "Todo tidak ditemukan",
      });
    }

    await todo.destroy();

    return sendResponse(res, {
      code: 200,
      success: true,
      message: "Todo berhasil dihapus",
      data: null,
    });
  } catch (err) {
    console.error(err);

    return sendResponse(res, {
      code: 500,
      success: false,
      message: "Gagal menghapus todo",
    });
  }
}

module.exports = {
  getTodos,
  addTodo,
  updateTodo,
  deleteTodo,
};