module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/Downloads/build-project/app/api/tasks/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "tasks",
    ()=>tasks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/build-project/node_modules/next/server.js [app-route] (ecmascript)");
;
const tasks = {
    "1": [
        {
            id: "1",
            title: "Setup project",
            description: "Initialize the project structure",
            completed: true,
            userId: "1",
            createdAt: new Date().toISOString(),
            priority: "high"
        },
        {
            id: "2",
            title: "Build APIs",
            description: "Create REST API endpoints",
            completed: false,
            userId: "1",
            createdAt: new Date().toISOString(),
            priority: "medium"
        }
    ]
};
async function GET(request) {
    try {
        const token = request.headers.get("authorization")?.split(" ")[1];
        if (!token) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: "Unauthorized"
            }, {
                status: 401
            });
        }
        const userId = "1";
        const userTasks = tasks[userId] || [];
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            tasks: userTasks
        }, {
            status: 200
        });
    } catch (error) {
        console.error("[v0] Get tasks error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: "Failed to fetch tasks"
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const token = request.headers.get("authorization")?.split(" ")[1];
        if (!token) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: "Unauthorized"
            }, {
                status: 401
            });
        }
        const { title, description, priority } = await request.json();
        if (!title) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: "Title is required"
            }, {
                status: 400
            });
        }
        const userId = "1";
        const newTask = {
            id: Date.now().toString(),
            title,
            description: description || "",
            priority: priority || "medium",
            completed: false,
            userId,
            createdAt: new Date().toISOString()
        };
        if (!tasks[userId]) {
            tasks[userId] = [];
        }
        tasks[userId].push(newTask);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: "Task created",
            task: newTask
        }, {
            status: 201
        });
    } catch (error) {
        console.error("[v0] Create task error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: "Failed to create task"
        }, {
            status: 500
        });
    }
}
;
}),
"[project]/Downloads/build-project/app/api/tasks/[id]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/build-project/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$app$2f$api$2f$tasks$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/build-project/app/api/tasks/route.ts [app-route] (ecmascript)");
;
;
async function PUT(request, { params }) {
    try {
        const token = request.headers.get("authorization")?.split(" ")[1];
        if (!token) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: "Unauthorized"
            }, {
                status: 401
            });
        }
        const { id } = await params;
        const { title, description, completed, priority } = await request.json();
        const userId = "1";
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$app$2f$api$2f$tasks$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tasks"][userId]) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: "Task not found"
            }, {
                status: 404
            });
        }
        const taskIndex = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$app$2f$api$2f$tasks$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tasks"][userId].findIndex((t)=>t.id === id);
        if (taskIndex === -1) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: "Task not found"
            }, {
                status: 404
            });
        }
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$app$2f$api$2f$tasks$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tasks"][userId][taskIndex] = {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$app$2f$api$2f$tasks$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tasks"][userId][taskIndex],
            ...title && {
                title
            },
            ...description !== undefined && {
                description
            },
            ...completed !== undefined && {
                completed
            },
            ...priority && {
                priority
            }
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: "Task updated",
            task: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$app$2f$api$2f$tasks$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tasks"][userId][taskIndex]
        }, {
            status: 200
        });
    } catch (error) {
        console.error("[v0] Update task error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: "Failed to update task"
        }, {
            status: 500
        });
    }
}
async function DELETE(request, { params }) {
    try {
        const token = request.headers.get("authorization")?.split(" ")[1];
        if (!token) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: "Unauthorized"
            }, {
                status: 401
            });
        }
        const { id } = await params;
        const userId = "1";
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$app$2f$api$2f$tasks$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tasks"][userId]) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: "Task not found"
            }, {
                status: 404
            });
        }
        const taskIndex = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$app$2f$api$2f$tasks$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tasks"][userId].findIndex((t)=>t.id === id);
        if (taskIndex === -1) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: "Task not found"
            }, {
                status: 404
            });
        }
        const deletedTask = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$app$2f$api$2f$tasks$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tasks"][userId][taskIndex];
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$app$2f$api$2f$tasks$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tasks"][userId].splice(taskIndex, 1);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: "Task deleted",
            task: deletedTask
        }, {
            status: 200
        });
    } catch (error) {
        console.error("[v0] Delete task error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$build$2d$project$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: "Failed to delete task"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b76e0249._.js.map