import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { fetchTodos, updateTodo, createTodo, deleteTodo } from "../service/api";
import TodoItem from "../component/TodoItem";
import Modal from "../component/Modal";

const Home = () => {
  const { user } = useContext(AuthContext);
  const [todos, setTodos] = useState([]);

  // Create Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Low");

  // Modal/Edit State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  const loadTodos = async () => {
    try {
      const response = await fetchTodos();
      setTodos(response.data.todos);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleCreateTodo = async (event) => {
    event.preventDefault();
    if (!title.trim()) return;

    await createTodo({ title, description, priority, dueDate });
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("Low");
    loadTodos();
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this todo?")) {
      await deleteTodo(id);
      loadTodos();
    }
  };

  const handleToggle = async (id) => {
    // Ideally backend should have a toggle endpoint, but we can update specifically
    const todo = todos.find(t => t._id === id);
    await updateTodo(id, { ...todo, completed: !todo.completed });
    loadTodos();
  };

  const openEditModal = (todo) => {
    setEditingTodo({
      ...todo,
      // Format date for input type="date"
      dueDate: todo.dueDate ? todo.dueDate.split("T")[0] : "",
    });
    setIsModalOpen(true);
  };

  const handleUpdateTodo = async (e) => {
    e.preventDefault();
    try {
      await updateTodo(editingTodo._id, editingTodo);
      setIsModalOpen(false);
      setEditingTodo(null);
      loadTodos();
    } catch (error) {
      console.log("Update failed", error);
    }
  };

  return (
    <div className="mt-8 px-20">
      <h1 className="text-3xl text-center mb-6 font-bold">
        Welcome {user?.name}
      </h1>

      {/* Create Form */}
      <form onSubmit={handleCreateTodo} className="flex flex-col gap-3 bg-gray-50 p-6 rounded-lg shadow-sm">
        <div className="flex gap-3">
          <input
            className="flex-1 p-3 border rounded-lg"
            placeholder="What's need to be done?"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <select
            className="border p-3 rounded-md min-w-[100px]"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <input
            className="p-3 border rounded-lg"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <input
            className="flex-1 p-3 border rounded-lg"
            placeholder="Add functionality description (optional)"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button
            type="submit"
            className="px-6 bg-teal-700 py-3 text-white rounded-lg hover:bg-teal-600 cursor-pointer whitespace-nowrap"
          >
            Add Todo
          </button>
        </div>
      </form>

      {/* Todo List */}
      <div className="space-y-3 flex flex-row gap-3 flex-wrap mt-8">
        {todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onEdit={openEditModal}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          ))
        ) : (
          <p className="text-gray-500 w-full text-center">No todos found. Create one!</p>
        )}
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Edit Todo"
      >
        {editingTodo && (
          <form onSubmit={handleUpdateTodo} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                className="mt-1 block w-full p-2 border rounded-md"
                value={editingTodo.title}
                onChange={(e) => setEditingTodo({ ...editingTodo, title: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                className="mt-1 block w-full p-2 border rounded-md"
                value={editingTodo.description || ""}
                onChange={(e) => setEditingTodo({ ...editingTodo, description: e.target.value })}
                rows="3"
              />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">Due Date</label>
                <input
                  type="date"
                  className="mt-1 block w-full p-2 border rounded-md"
                  value={editingTodo.dueDate ? editingTodo.dueDate.split('T')[0] : ''}
                  onChange={(e) => setEditingTodo({ ...editingTodo, dueDate: e.target.value })}
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">Priority</label>
                <select
                  className="mt-1 block w-full p-2 border rounded-md"
                  value={editingTodo.priority}
                  onChange={(e) => setEditingTodo({ ...editingTodo, priority: e.target.value })}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-white bg-teal-600 rounded-md hover:bg-teal-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default Home;
