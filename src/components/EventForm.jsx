import React, { useState, useEffect } from "react";

export default function EventForm({
  initialData = null,
  onSubmit,
  submitting = false,
}) {
  const [form, setForm] = useState({ title: "", date: "", description: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData)
      setForm({
        title: initialData.title || "",
        date: initialData.date || "",
        description: initialData.description || "",
      });
  }, [initialData]);

  const validate = () => {
    const err = {};
    if (!form.title || form.title.trim().length < 3)
      err.title = "Título mínimo 3 caracteres";
    if (!form.date) err.date = "Fecha obligatoria";
    return err;
  };

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length === 0) onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow max-w-xl"
    >
      <div className="mb-3">
        <label className="block text-sm font-medium">Título</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          className="mt-1 block w-full border rounded p-2"
        />
        {errors.title && (
          <p className="text-xs text-red-600 mt-1">{errors.title}</p>
        )}
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium">Fecha</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="mt-1 block w-full border rounded p-2"
        />
        {errors.date && (
          <p className="text-xs text-red-600 mt-1">{errors.date}</p>
        )}
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium">Descripción</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          className="mt-1 block w-full border rounded p-2"
        />
      </div>

      <div className="flex gap-2">
        <button
          disabled={submitting}
          className="px-3 py-1 bg-green-600 text-white rounded"
        >
          {submitting ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </form>
  );
}
