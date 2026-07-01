const http = require("http");
const { URL } = require("url");

// In-memory storage
let todos = [];
let nextId = 1;

// Create server
const server = http.createServer((req, res) => {
  // Response header
  res.setHeader("Content-Type", "application/json");

  // Parse URL
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // ============================
  // GET ALL TODOS
  // ============================
  if (pathname === "/todos" && method === "GET") {
    res.writeHead(200);
    res.end(JSON.stringify(todos));
    return;
  }

  // ============================
  // CREATE TODO
  // ============================
  if (pathname === "/todos" && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        if (!data.title) {
          res.writeHead(400);
          res.end(
            JSON.stringify({
              message: "Title is required",
            })
          );
          return;
        }

        const todo = {
          id: nextId++,
          title: data.title,
          completed: data.completed || false,
        };

        todos.push(todo);

        res.writeHead(201);
        res.end(JSON.stringify(todo));
      } catch (error) {
        res.writeHead(400);
        res.end(
          JSON.stringify({
            message: "Invalid JSON",
          })
        );
      }
    });

    return;
  }

  // ============================
  // GET SINGLE TODO
  // ============================
  if (pathname.startsWith("/todos/") && method === "GET") {
    const id = Number(pathname.split("/")[2]);

    const todo = todos.find((t) => t.id === id);

    if (!todo) {
      res.writeHead(404);
      res.end(
        JSON.stringify({
          message: "Todo not found",
        })
      );
      return;
    }

    res.writeHead(200);
    res.end(JSON.stringify(todo));
    return;
  }

  // ============================
  // UPDATE TODO
  // ============================
  if (pathname.startsWith("/todos/") && method === "PUT") {
    const id = Number(pathname.split("/")[2]);

    const todo = todos.find((t) => t.id === id);

    if (!todo) {
      res.writeHead(404);
      res.end(
        JSON.stringify({
          message: "Todo not found",
        })
      );
      return;
    }

    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        if (data.title !== undefined) {
          todo.title = data.title;
        }

        if (data.completed !== undefined) {
          todo.completed = data.completed;
        }

        res.writeHead(200);
        res.end(JSON.stringify(todo));
      } catch (error) {
        res.writeHead(400);
        res.end(
          JSON.stringify({
            message: "Invalid JSON",
          })
        );
      }
    });

    return;
  }

  // ============================
  // DELETE TODO
  // ============================
  if (pathname.startsWith("/todos/") && method === "DELETE") {
    const id = Number(pathname.split("/")[2]);

    const index = todos.findIndex((t) => t.id === id);

    if (index === -1) {
      res.writeHead(404);
      res.end(
        JSON.stringify({
          message: "Todo not found",
        })
      );
      return;
    }

    todos.splice(index, 1);

    res.writeHead(200);
    res.end(
      JSON.stringify({
        message: "Todo deleted successfully",
      })
    );

    return;
  }

  // ============================
  // ROUTE NOT FOUND
  // ============================
  res.writeHead(404);
  res.end(
    JSON.stringify({
      message: "Route not found",
    })
  );
});

// Start server
const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});