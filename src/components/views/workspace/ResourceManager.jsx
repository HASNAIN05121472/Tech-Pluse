import { useRef, useState } from "react";

const STORAGE_KEY = "techpulse.resources.v1";
const CATEGORIES = ["Development", "Design", "Learning", "Productivity"];

const isResource = (record) =>
  record !== null &&
  typeof record === "object" &&
  typeof record.id === "string" &&
  typeof record.name === "string" &&
  typeof record.category === "string" &&
  typeof record.notes === "string" &&
  typeof record.createdAt === "string";

const loadInitialRecords = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return { records: [], error: "" };
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || !parsed.every(isResource)) {
      throw new Error("The saved resource data has an invalid format.");
    }
    return { records: parsed, error: "" };
  } catch (error) {
    return {
      records: [],
      error: `Saved resources could not be loaded: ${error.message}`,
    };
  }
};

const createUniqueId = (existingRecords) => {
  let id;
  do {
    id =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  } while (existingRecords.some((record) => record.id === id));
  return id;
};

const ResourceManager = () => {
  const initial = loadInitialRecords();
  const [records, setRecords] = useState(initial.records);
  const [storageStatus, setStorageStatus] = useState(
    initial.error ? { message: initial.error, isError: true } : null
  );
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [formStatus, setFormStatus] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const nameInputRef = useRef(null);

  const persistRecords = (nextRecords) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRecords));
      setStorageStatus({
        message: "Your resource changes are saved in this browser.",
        isError: false,
      });
      return true;
    } catch (error) {
      setStorageStatus({
        message: `Your changes are only available for this session because Local Storage could not save them: ${error.message}`,
        isError: true,
      });
      return false;
    }
  };

  const resetForm = () => {
    setName("");
    setCategory("");
    setNotes("");
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedNotes = notes.trim();

    if (!trimmedName || !category || !trimmedNotes) {
      setFormStatus({
        message: "Please complete every field before saving.",
        isError: true,
      });
      return;
    }

    let nextRecords;
    const wasEditing = editingId !== null;

    if (wasEditing) {
      const exists = records.some((record) => record.id === editingId);
      if (!exists) {
        setFormStatus({
          message:
            "This resource is no longer available to edit. Refresh the list and try again.",
          isError: true,
        });
        resetForm();
        return;
      }
      nextRecords = records.map((record) =>
        record.id === editingId
          ? { ...record, name: trimmedName, category, notes: trimmedNotes }
          : record
      );
    } else {
      nextRecords = [
        {
          id: createUniqueId(records),
          name: trimmedName,
          category,
          notes: trimmedNotes,
          createdAt: new Date().toISOString(),
        },
        ...records,
      ];
    }

    setRecords(nextRecords);
    resetForm();
    if (persistRecords(nextRecords)) {
      setFormStatus({
        message: wasEditing ? "Resource updated." : "Resource added.",
        isError: false,
      });
    }
  };

  const handleEdit = (record) => {
    setEditingId(record.id);
    setName(record.name);
    setCategory(record.category);
    setNotes(record.notes);
    setFormStatus({ message: `Editing “${record.name}”.`, isError: false });
    nameInputRef.current?.focus();
  };

  const handleDelete = (record) => {
    if (!window.confirm(`Delete “${record.name}”? This cannot be undone.`)) {
      return;
    }
    const nextRecords = records.filter((item) => item.id !== record.id);
    setRecords(nextRecords);
    if (editingId === record.id) {
      resetForm();
    }
    if (persistRecords(nextRecords)) {
      setFormStatus({ message: "Resource deleted.", isError: false });
    }
  };

  const handleCancelEdit = () => {
    resetForm();
    setFormStatus({ message: "Editing canceled.", isError: false });
  };

  const query = searchQuery.trim().toLocaleLowerCase();
  const matchingRecords = records.filter((record) => {
    const matchesText = [record.name, record.category, record.notes].some((value) =>
      value.toLocaleLowerCase().includes(query)
    );
    const matchesCategory = categoryFilter === "" || record.category === categoryFilter;
    return matchesText && matchesCategory;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 md:py-14" aria-labelledby="library-title">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h2 id="library-title" className="text-2xl font-bold text-gray-900">
            Saved resources
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {records.length} {records.length === 1 ? "resource" : "resources"} saved
          </p>
        </div>
        <p className="text-xs text-gray-500">
          Saved privately in this browser using Local Storage
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-1 bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4"
          noValidate
        >
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              {editingId ? "Edit resource" : "Add a resource"}
            </h3>
            <p className="text-xs text-gray-500 mt-1">All fields are required.</p>
          </div>

          <div>
            <label
              htmlFor="resource-name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Resource name
            </label>
            <input
              ref={nameInputRef}
              id="resource-name"
              name="name"
              type="text"
              maxLength={100}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Tailwind CSS documentation"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="resource-category"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Category
            </label>
            <select
              id="resource-category"
              name="category"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="">Choose a category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="resource-notes"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Notes
            </label>
            <textarea
              id="resource-notes"
              name="notes"
              rows="3"
              maxLength={500}
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What makes this resource useful?"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              type="submit"
              className="flex-1 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              {editingId ? "Save changes" : "Add resource"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50"
              >
                Cancel
              </button>
            )}
          </div>

          {formStatus && (
            <p
              role="status"
              aria-live="polite"
              className={`text-sm ${formStatus.isError ? "text-red-700" : "text-green-700"}`}
            >
              {formStatus.message}
            </p>
          )}
        </form>

        <div className="lg:col-span-2">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-4 grid sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="resource-search"
                className="block text-xs font-semibold text-gray-600 mb-1"
              >
                Search resources
              </label>
              <input
                id="resource-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, category, or notes"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="category-filter"
                className="block text-xs font-semibold text-gray-600 mb-1"
              >
                Filter by category
              </label>
              <select
                id="category-filter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="">All categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {storageStatus && (
            <p
              role="status"
              aria-live="polite"
              className={`mb-4 p-3 rounded-lg text-sm border ${
                storageStatus.isError
                  ? "border-red-200 bg-red-50 text-red-800"
                  : "border-green-200 bg-green-50 text-green-800"
              }`}
            >
              {storageStatus.message}
            </p>
          )}

          {matchingRecords.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-4" aria-live="polite">
              {matchingRecords.map((record) => {
                const date = new Date(record.createdAt);
                const formattedDate = Number.isNaN(date.getTime())
                  ? "recently"
                  : date.toLocaleDateString();

                return (
                  <article
                    key={record.id}
                    className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col"
                  >
                    <span className="self-start px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                      {record.category}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-gray-900 break-words">
                      {record.name}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 whitespace-pre-wrap break-words flex-grow">
                      {record.notes}
                    </p>
                    <p className="mt-4 text-xs text-gray-400">Added {formattedDate}</p>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(record)}
                        aria-label={`Edit ${record.name}`}
                        className="flex-1 px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(record)}
                        aria-label={`Delete ${record.name}`}
                        className="flex-1 px-3 py-2 rounded-lg border border-red-200 text-sm font-medium text-red-700 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="bg-white border border-dashed border-gray-300 rounded-xl p-8 text-center text-sm text-gray-500">
              No resources match your search. Add a resource or adjust your filters.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ResourceManager;
