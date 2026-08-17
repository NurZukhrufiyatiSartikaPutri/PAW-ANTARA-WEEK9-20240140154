let editingTaskId = null;

// ========================================
// LOAD TODOS — READ
// ========================================

async function loadTasks() {
    const taskList = document.getElementById("taskList");

    taskList.innerHTML = `
        <div class="loading">
            Loading tasks...
        </div>
    `;

    try {
        const response = await fetch("/api/todos", {
            method: "GET",
            credentials: "include"
        });

        const result = await response.json();

        // Kalau session sudah tidak valid
        if (response.status === 401) {
            window.location.href = "/login";
            return;
        }

        if (!result.success) {
            taskList.innerHTML = `
                <div class="empty-state">
                    ${result.message}
                </div>
            `;
            return;
        }

        renderTasks(result.data);

    } catch (error) {
        console.error("Gagal mengambil todo:", error);

        taskList.innerHTML = `
            <div class="empty-state">
                Gagal terhubung ke server.
            </div>
        `;
    }
}


// ========================================
// RENDER TODOS
// ========================================

function renderTasks(tasks) {

    const taskList = document.getElementById("taskList");

    // Statistik
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.is_done === true
    ).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;


    // Kalau tidak ada task
    if (tasks.length === 0) {

        taskList.innerHTML = `
            <div class="empty-state">
                <div style="font-size: 35px; margin-bottom: 10px;">
                    📝
                </div>

                <strong>Belum ada task</strong>

                <p style="margin-top: 5px;">
                    Yuk tambahkan task pertamamu!
                </p>
            </div>
        `;

        return;
    }


    // Tampilkan semua task
    taskList.innerHTML = tasks.map(task => {

        const checkedClass = task.is_done ? "done" : "";

        const checkIcon = task.is_done
            ? '<i class="bi bi-check-lg"></i>'
            : '';

        return `
            <div class="task-item">

                <div class="task-left">

                    <button
                        class="task-check ${checkedClass}"
                        onclick="toggleTask(${task.id}, ${task.is_done})"
                        title="Ubah status task"
                    >
                        ${checkIcon}
                    </button>

                    <div>
                        <div class="task-title ${checkedClass}">
                            ${escapeHtml(task.title)}
                        </div>

                        <small style="color:#aaa;">
                            ${task.is_done ? "Completed" : "In progress"}
                        </small>
                    </div>

                </div>


                <div class="task-actions">

                    <button
                        class="task-action"
                        onclick="openEditModal(${task.id}, '${escapeForAttribute(task.title)}', ${task.is_done})"
                        title="Edit"
                    >
                        <i class="bi bi-pencil"></i>
                    </button>

                    <button
                        class="task-action delete"
                        onclick="deleteTask(${task.id})"
                        title="Delete"
                    >
                        <i class="bi bi-trash3"></i>
                    </button>

                </div>

            </div>
        `;

    }).join("");
}


// ========================================
// CREATE + UPDATE MODAL
// ========================================

function openCreateModal() {

    editingTaskId = null;

    document.getElementById("modalTitle").textContent =
        "Add New Task";

    document.getElementById("taskTitle").value = "";

    document.getElementById("taskId").value = "";
}


function openEditModal(id, title, isDone) {

    editingTaskId = id;

    document.getElementById("modalTitle").textContent =
        "Edit Task";

    document.getElementById("taskId").value = id;

    document.getElementById("taskTitle").value = title;

    const modalElement = document.getElementById("taskModal");

    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

    modal.show();
}


// ========================================
// SAVE TASK
// CREATE / UPDATE
// ========================================

async function saveTask() {

    const titleInput = document.getElementById("taskTitle");

    const title = titleInput.value.trim();


    if (!title) {

        alert("Judul task tidak boleh kosong.");

        titleInput.focus();

        return;
    }


    try {

        let response;

        // ====================================
        // UPDATE
        // ====================================

        if (editingTaskId) {

            response = await fetch(
                `/api/todos/${editingTaskId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    credentials: "include",

                    body: JSON.stringify({
                        title: title
                    })
                }
            );

        }

        // ====================================
        // CREATE
        // ====================================

        else {

            response = await fetch(
                "/api/todos",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    credentials: "include",

                    body: JSON.stringify({
                        title: title
                    })
                }
            );

        }


        const result = await response.json();


        // Session expired
        if (response.status === 401) {

            window.location.href = "/login";

            return;
        }


        if (!result.success) {

            alert(result.message);

            return;
        }


        // Tutup modal
        const modalElement =
            document.getElementById("taskModal");

        const modal =
            bootstrap.Modal.getInstance(modalElement);

        if (modal) {
            modal.hide();
        }


        // Bersihkan form
        titleInput.value = "";

        editingTaskId = null;


        // Refresh data
        await loadTasks();


    } catch (error) {

        console.error("Gagal menyimpan task:", error);

        alert("Terjadi kesalahan saat menyimpan task.");

    }
}


// ========================================
// TOGGLE STATUS — UPDATE
// ========================================

async function toggleTask(id, currentStatus) {

    try {

        const response = await fetch(
            `/api/todos/${id}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                credentials: "include",

                body: JSON.stringify({
                    is_done: !currentStatus
                })
            }
        );


        const result = await response.json();


        if (response.status === 401) {

            window.location.href = "/login";

            return;
        }


        if (!result.success) {

            alert(result.message);

            return;
        }


        await loadTasks();


    } catch (error) {

        console.error("Gagal mengubah status:", error);

        alert("Gagal mengubah status task.");

    }
}


// ========================================
// DELETE
// ========================================

async function deleteTask(id) {

    const confirmation = confirm(
        "Yakin ingin menghapus task ini?"
    );


    if (!confirmation) {
        return;
    }


    try {

        const response = await fetch(
            `/api/todos/${id}`,
            {
                method: "DELETE",

                credentials: "include"
            }
        );


        const result = await response.json();


        if (response.status === 401) {

            window.location.href = "/login";

            return;
        }


        if (!result.success) {

            alert(result.message);

            return;
        }


        await loadTasks();


    } catch (error) {

        console.error("Gagal menghapus task:", error);

        alert("Gagal menghapus task.");

    }
}


// ========================================
// LOGOUT
// ========================================

document
    .getElementById("logoutBtn")
    .addEventListener("click", async () => {

        try {

            const response = await fetch(
                "/api/auth/logout",
                {
                    method: "POST",
                    credentials: "include"
                }
            );


            const result = await response.json();


            if (result.success) {

                window.location.href = "/login";

            } else {

                alert(result.message);

            }


        } catch (error) {

            console.error("Logout gagal:", error);

            alert("Gagal melakukan logout.");

        }

    });


// ========================================
// SECURITY HELPERS
// ========================================

function escapeHtml(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


function escapeForAttribute(text) {

    return text
        .replace(/\\/g, "\\\\")
        .replace(/'/g, "\\'")
        .replace(/"/g, "&quot;")
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "\\r");
}


// ========================================
// INITIAL LOAD
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    loadTasks();

});