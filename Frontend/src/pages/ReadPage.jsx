import React, { useState, useEffect } from 'react';

const ReadPage = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [editingNote, setEditingNote] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const url = `http://localhost:8002/api/v1/Notes/getNotes?page=${page}&search=${search}&limit=6`;
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setNotes(data.notes || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error("Fetch Error:", error.message);
      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this note permanently?")) return;

    try {
      const response = await fetch(
        `http://localhost:8002/api/v1/Notes/deleteNote/${id}`,
        { method: "DELETE" }
      );

      if (!response.ok) throw new Error("Delete failed");

      fetchNotes();
    } catch (error) {
      console.error("Delete failed:", error.message);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!editingNote?._id) return;

    try {
      const response = await fetch(
        `http://localhost:8002/api/v1/Notes/updateNote/${editingNote._id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: editTitle,
            content: editContent,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setEditingNote(null);
      fetchNotes();
    } catch (error) {
      console.error("Update failed:", error.message);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(fetchNotes, 400);
    return () => clearTimeout(timeout);
  }, [page, search]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-12">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-black text-blue-600 tracking-tight">
              NoteStack
            </h1>
            <p className="text-gray-500">Manage your thoughts efficiently</p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative w-full">
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              <input
                className="w-full md:w-80 pl-10 pr-4 py-2 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
                placeholder="Search titles..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>
        </div>

        {/* EDIT MODAL */}
        {editingNote && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <form
              onSubmit={handleUpdate}
              className="bg-white p-8 rounded-2xl w-full max-w-lg shadow-2xl"
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                Edit Your Note
              </h2>

              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Title
              </label>
              <input
                className="w-full border border-gray-200 p-3 mb-4 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />

              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Content
              </label>
              <textarea
                className="w-full border border-gray-200 p-3 mb-6 rounded-lg h-40 focus:ring-2 focus:ring-blue-500 outline-none"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
              />

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingNote(null)}
                  className="px-6 py-2 text-gray-500 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-md transition-all"
                >
                  Update Note
                </button>
              </div>
            </form>
          </div>
        )}

        {/* NOTES GRID */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-50">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 bg-gray-200 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.length > 0 ? (
              notes.map((note) => (
                <div
                  key={note._id}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group relative"
                >
                  <h3 className="font-bold text-xl text-gray-800 mb-3 truncate">
                    {note.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-10 line-clamp-4">
                    {note.content}
                  </p>

                  <div className="absolute bottom-4 left-6 right-6 flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                      Note
                    </span>
                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setEditingNote(note);
                          setEditTitle(note.title);
                          setEditContent(note.content);
                        }}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        ✏️
                      </button>

                      <button
                        onClick={() => handleDelete(note._id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
                <p className="text-gray-400 text-lg">
                  No notes found for your search.
                </p>
              </div>
            )}
          </div>
        )}

        <div className="mt-16 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-5 py-2 bg-white border border-gray-200 rounded-xl text-gray-600 font-bold shadow-sm hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              ← Previous
            </button>

            <div className="bg-white px-6 py-2 rounded-xl border border-gray-200 shadow-sm font-bold text-gray-700">
              {page} <span className="text-gray-300 mx-1">/</span> {totalPages}
            </div>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-5 py-2 bg-white border border-gray-200 rounded-xl text-gray-600 font-bold shadow-sm hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              Next →
            </button>
          </div>

          <p className="text-xs text-gray-400 font-medium italic">
            Showing 6 notes per page
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReadPage;