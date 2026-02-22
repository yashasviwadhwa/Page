import React from 'react';
import { Save, ArrowLeft, StickyNote, Tag } from 'lucide-react'; // Added missing icons
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const CreatePage = () => {

  const formik = useFormik({
  initialValues: {
    title: '',
    category: 'General',
    content: '',
  },
  validationSchema: Yup.object({
    title: Yup.string().max(100).required(),
    category: Yup.string().required(),
    content: Yup.string().min(10).required(),
  }),
  onSubmit: async (values, { setSubmitting, resetForm }) => {
    try {
      const response = await fetch("http://localhost:8002/api/v1/Notes/createNotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      resetForm();

    } catch (error) {
      alert(error.message);
    } finally {
      setSubmitting(false);
    }
  },
});

  

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-sm text-slate-500 hover:text-slate-800 transition-colors mb-2"
          >
            <ArrowLeft size={16} className="mr-1" /> Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <StickyNote className="text-blue-600" size={24} />
            Create New Note
          </h1>
        </div>
      </div>

      {/* Note Form */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <form onSubmit={formik.handleSubmit} className="p-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Title Input */}
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-semibold text-slate-700">Note Title</label>
              <input
                type="text"
                name="title"
                placeholder="Meeting Minutes..."
                className={`w-full px-4 py-2 rounded-lg border outline-none transition-all ${
                  formik.touched.title && formik.errors.title 
                    ? 'border-red-500 focus:ring-red-100' 
                    : 'border-slate-300 focus:ring-2 focus:ring-blue-500'
                }`}
                {...formik.getFieldProps('title')}
              />
              {formik.touched.title && formik.errors.title && (
                <p className="text-red-500 text-xs mt-1">{formik.errors.title}</p>
              )}
            </div>

            {/* Category Select */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                <Tag size={14} /> Category
              </label>
              <select
                name="category"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                {...formik.getFieldProps('category')}
              >
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Idea">Idea</option>
              </select>
            </div>
          </div>

          {/* Content Area */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Content</label>
            <textarea
              name="content"
              rows="8"
              placeholder="Write your thoughts here..."
              className={`w-full px-4 py-3 rounded-lg border outline-none transition-all resize-none ${
                formik.touched.content && formik.errors.content 
                  ? 'border-red-500 focus:ring-red-100' 
                  : 'border-slate-300 focus:ring-2 focus:ring-blue-500'
              }`}
              {...formik.getFieldProps('content')}
            ></textarea>
            {formik.touched.content && formik.errors.content && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.content}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end items-center gap-4 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="text-slate-500 hover:text-slate-700 font-medium transition-colors"
            >
              Discard
            </button>
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="flex items-center gap-2 px-8 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white rounded-xl transition-all font-semibold shadow-md shadow-blue-100"
            >
              {formik.isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Save size={18} />
              )}
              Save Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePage;