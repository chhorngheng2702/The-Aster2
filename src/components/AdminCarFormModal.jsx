import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';

const SPEC_FIELDS = [
  ['engine', 'Engine'],
  ['horsepower', 'Horsepower'],
  ['torque', 'Torque'],
  ['acceleration', 'Acceleration'],
  ['topSpeed', 'Top Speed'],
  ['transmission', 'Transmission'],
  ['drivetrain', 'Drivetrain'],
  ['weight', 'Weight'],
];

const EMPTY_SPECS = SPEC_FIELDS.reduce((acc, [key]) => ({ ...acc, [key]: '' }), {});
const EMPTY_PHOTO = { url: '', title: '' };

function toFormState(car) {
  if (!car) {
    return {
      name: '',
      price: '',
      status: 'Build',
      isSold: false,
      photos: [{ ...EMPTY_PHOTO }],
      tagline: '',
      description: '',
      specs: { ...EMPTY_SPECS },
      featuresText: '',
    };
  }

  const photos =
    car.gallery && car.gallery.length > 0
      ? car.gallery.map((p) => ({ url: p.url || '', title: p.title || '' }))
      : [{ url: car.image || '', title: car.alt || '' }];

  return {
    name: car.name || '',
    price: car.price || '',
    status: car.status || 'Build',
    isSold: Boolean(car.isSold),
    photos,
    tagline: car.tagline || '',
    description: car.description || '',
    specs: { ...EMPTY_SPECS, ...(car.specs || {}) },
    featuresText: (car.features || []).join('\n'),
  };
}

export default function AdminCarFormModal({ car, onSave, onClose }) {
  const [form, setForm] = useState(() => toFormState(car));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const isEditing = Boolean(car);

  const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const updateSpec = (key, value) =>
    setForm((prev) => ({ ...prev, specs: { ...prev.specs, [key]: value } }));

  const updatePhoto = (index, key, value) =>
    setForm((prev) => ({
      ...prev,
      photos: prev.photos.map((photo, i) => (i === index ? { ...photo, [key]: value } : photo)),
    }));

  const addPhotoRow = () =>
    setForm((prev) => ({ ...prev, photos: [...prev.photos, { ...EMPTY_PHOTO }] }));

  const removePhotoRow = (index) =>
    setForm((prev) => ({ ...prev, photos: prev.photos.filter((_, i) => i !== index) }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const photos = form.photos
      .map((p) => ({ url: p.url.trim(), title: p.title.trim() }))
      .filter((p) => p.url);

    if (!form.name.trim() || photos.length === 0) {
      setError('Name and at least one photo URL are required.');
      return;
    }

    const payload = {
      name: form.name.trim(),
      price: form.price.trim(),
      status: form.status,
      isSold: form.status === 'Sold' ? true : form.isSold,
      image: photos[0].url,
      alt: photos[0].title || form.name.trim(),
      tagline: form.tagline.trim(),
      description: form.description.trim(),
      specs: form.specs,
      features: form.featuresText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      gallery: photos.map((p, i) => ({
        url: p.url,
        title: p.title || `View ${i + 1}`,
      })),
    };

    setSaving(true);
    try {
      await onSave(payload);
    } catch (err) {
      setError('Could not save this vehicle. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start sm:items-center justify-center bg-brandBlack/70 px-4 py-8 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl mx-auto shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
          <h2 className="font-serif text-xl text-brandBlack">
            {isEditing ? 'Edit Vehicle' : 'Add New Vehicle'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-brandBlack transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="text-sm text-red-700 bg-red-50 border border-red-100 px-4 py-3">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                Name *
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="w-full border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                Price
              </label>
              <input
                value={form.price}
                onChange={(e) => updateField('price', e.target.value)}
                placeholder="e.g. From $225,000+"
                className="w-full border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => updateField('status', e.target.value)}
                className="w-full border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gold bg-white"
              >
                <option value="Build">Build</option>
                <option value="Available">Available</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                Tagline
              </label>
              <input
                value={form.tagline}
                onChange={(e) => updateField('tagline', e.target.value)}
                className="w-full border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gold"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
                className="w-full border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gold resize-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Photos * <span className="normal-case text-gray-400">(first one is the main thumbnail)</span>
              </p>
              <button
                type="button"
                onClick={addPhotoRow}
                className="flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-gold hover:text-brandBlack transition-colors cursor-pointer"
              >
                <Plus size={14} /> Add Photo
              </button>
            </div>

            <div className="space-y-3">
              {form.photos.map((photo, index) => (
                <div key={index} className="flex gap-2 items-start">
                  {photo.url && (
                    <img
                      src={photo.url}
                      alt=""
                      className="w-14 h-10 object-cover border border-gray-200 shrink-0 mt-0.5"
                      onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
                    />
                  )}
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      value={photo.url}
                      onChange={(e) => updatePhoto(index, 'url', e.target.value)}
                      placeholder={index === 0 ? 'Main image URL *' : `Image ${index + 1} URL`}
                      className="w-full border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gold"
                    />
                    <input
                      value={photo.title}
                      onChange={(e) => updatePhoto(index, 'title', e.target.value)}
                      placeholder="Caption (e.g. Rear Three-Quarter)"
                      className="w-full border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gold"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removePhotoRow(index)}
                    disabled={form.photos.length === 1}
                    className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed mt-2 shrink-0"
                    aria-label="Remove photo"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">Specifications</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SPEC_FIELDS.map(([key, label]) => (
                <div key={key}>
                  <label className="block text-[11px] text-gray-400 mb-1">{label}</label>
                  <input
                    value={form.specs[key] || ''}
                    onChange={(e) => updateSpec(key, e.target.value)}
                    className="w-full border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gold"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
              Features (one per line)
            </label>
            <textarea
              rows={4}
              value={form.featuresText}
              onChange={(e) => updateField('featuresText', e.target.value)}
              className="w-full border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gold resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 py-3 text-xs tracking-widest uppercase font-semibold hover:border-brandBlack transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-brandBlack text-white py-3 text-xs tracking-widest uppercase font-semibold hover:bg-gold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {saving ? 'Saving…' : isEditing ? 'Save Changes' : 'Add Vehicle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
