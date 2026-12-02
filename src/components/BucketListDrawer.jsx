import { useState, useEffect } from "react";
import { initialBucketList } from "../data/content.js";

export default function BucketListDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("our_bucket_list_v1");
    return saved ? JSON.parse(saved) : initialBucketList;
  });

  useEffect(() => {
    localStorage.setItem("our_bucket_list_v1", JSON.stringify(items));
  }, [items]);

  const toggleDone = (id) => {
    setItems(items.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  const addItem = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setItems([
      ...items,
      { id: Date.now(), title: newTask.trim(), done: false, photo: "", note: "" }
    ]);
    setNewTask("");
  };

  const updateNote = (id, note) => {
    setItems(items.map((item) => (item.id === id ? { ...item, note } : item)));
  };

  const handlePhotoUpload = (id, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Compress image to fit cleanly inside localStorage
        const canvas = document.createElement("canvas");
        const maxWidth = 600;
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.75);

        setItems((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, photo: compressedDataUrl, done: true } : item
          )
        );
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  const completedCount = items.filter((i) => i.done).length;

  return (
    <div className="no-kiss">
      {/* Side Tab Button on Left Edge */}
      <button
        className="bucket-tab"
        onClick={() => setIsOpen(true)}
        title="Open Our Bucket List"
      >
        ✨ Bucket List ({completedCount}/{items.length})
      </button>

      {/* Dark Backdrop */}
      {isOpen && <div className="bucket-backdrop" onClick={() => setIsOpen(false)} />}

      {/* Slide-out Left Drawer */}
      <aside className={`bucket-drawer ${isOpen ? "open" : ""}`}>
        <div className="bucket-header">
          <div>
            <h3>Our Life Bucket List 🥂</h3>
            <p>{completedCount} of {items.length} dreams checked off</p>
          </div>
          <button className="bucket-close" onClick={() => setIsOpen(false)}>✕</button>
        </div>

        {/* Add New Dream Form */}
        <form className="bucket-add-form" onSubmit={addItem}>
          <input
            type="text"
            placeholder="Add a new dream together..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button type="submit">+ Add</button>
        </form>

        {/* Checklist Items */}
        <div className="bucket-list">
          {items.map((item) => (
            <div key={item.id} className={`bucket-card ${item.done ? "is-done" : ""}`}>
              <label className="bucket-check-row">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleDone(item.id)}
                />
                <span>{item.title}</span>
              </label>

              {/* Photo Preview or Upload Button */}
              {item.photo ? (
                <div className="bucket-photo-wrap">
                  <img src={item.photo} alt={item.title} className="bucket-photo" />
                  <label className="bucket-reupload">
                    Change Photo
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => handlePhotoUpload(item.id, e.target.files[0])}
                    />
                  </label>
                </div>
              ) : (
                <label className="bucket-upload-btn">
                  📷 Upload Memory Photo
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => handlePhotoUpload(item.id, e.target.files[0])}
                  />
                </label>
              )}

              {/* Memory Note Input */}
              <textarea
                className="bucket-note"
                rows={2}
                placeholder="Write a memory or note about this..."
                value={item.note}
                onChange={(e) => updateNote(item.id, e.target.value)}
              />
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}