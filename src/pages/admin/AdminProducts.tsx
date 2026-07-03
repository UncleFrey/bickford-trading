import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useProducts } from "../../hooks/useProducts";
import { supabase, PRODUCT_IMAGE_BUCKET, getPublicImageUrl } from "../../lib/supabaseClient";
import type { Product, ProductCategory } from "../../types";

const CATEGORIES: ProductCategory[] = ["pipes", "fittings", "couplings", "crimping-machinery"];

type FormState = Omit<Product, "id" | "created_at" | "image_url">;

const EMPTY_FORM: FormState = {
  name: "",
  category: "pipes",
  description: "",
  spec_size: "",
  pressure_rating: "",
  image_path: null,
  in_stock: true,
  featured: false,
};

export default function AdminProducts() {
  const { products, loading, refetch } = useProducts();
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setError(null);
    setShowForm(true);
  }

  function openEdit(product: Product) {
    setEditing(product);
    setForm({
      name: product.name,
      category: product.category,
      description: product.description ?? "",
      spec_size: product.spec_size ?? "",
      pressure_rating: product.pressure_rating ?? "",
      image_path: product.image_path,
      in_stock: product.in_stock,
      featured: product.featured,
    });
    setImageFile(null);
    setError(null);
    setShowForm(true);
  }

  async function handleDelete(product: Product) {
    if (!confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    await supabase.from("products").delete().eq("id", product.id);
    refetch();
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    let imagePath = form.image_path;

    if (imageFile) {
      const ext = imageFile.name.split(".").pop();
      const fileName = `${crypto.randomUUID()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from(PRODUCT_IMAGE_BUCKET)
        .upload(fileName, imageFile, { upsert: true });
      if (uploadError) {
        setError(uploadError.message);
        setSaving(false);
        return;
      }
      imagePath = fileName;
    }

    const payload = { ...form, image_path: imagePath };

    const { error: saveError } = editing
      ? await supabase.from("products").update(payload).eq("id", editing.id)
      : await supabase.from("products").insert(payload);

    setSaving(false);

    if (saveError) {
      setError(saveError.message);
    } else {
      setShowForm(false);
      refetch();
    }
  }

  return (
    <AdminLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="spec-label mb-2">Catalog</p>
          <h1 className="text-2xl text-offwhite">Products</h1>
        </div>
        <button onClick={openCreate} className="btn-primary text-sm">
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {loading && <p className="text-sm text-silver">Loading…</p>}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line text-silver">
              <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest">Image</th>
              <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest">Name</th>
              <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest">Category</th>
              <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest">Stock</th>
              <th className="py-3 pr-4 font-mono text-xs uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-line/50">
                <td className="py-3 pr-4">
                  {product.image_url ? (
                    <img src={product.image_url} alt="" className="h-10 w-10 object-contain" />
                  ) : (
                    <div className="h-10 w-10 bg-void" />
                  )}
                </td>
                <td className="py-3 pr-4 text-offwhite">{product.name}</td>
                <td className="py-3 pr-4 font-mono text-xs uppercase text-silver">
                  {product.category.replace("-", " ")}
                </td>
                <td className="py-3 pr-4">
                  <span className={product.in_stock ? "text-offwhite" : "text-hydraulic"}>
                    {product.in_stock ? "In stock" : "Out of stock"}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  <div className="flex gap-3">
                    <button onClick={() => openEdit(product)} className="text-silver hover:text-hydraulic">
                      <Pencil size={16} />
                    </button>
                    <button onClick={() => handleDelete(product)} className="text-silver hover:text-hydraulic">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-void/90 p-4"
          onClick={() => setShowForm(false)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto border border-line bg-steel p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg text-offwhite">{editing ? "Edit Product" : "New Product"}</h2>
              <button type="button" onClick={() => setShowForm(false)} className="text-silver hover:text-hydraulic">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-silver">
                  Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-silver">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as ProductCategory })}
                  className="w-full border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.replace("-", " ")}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-silver">
                    Size / Spec
                  </label>
                  <input
                    value={form.spec_size ?? ""}
                    onChange={(e) => setForm({ ...form, spec_size: e.target.value })}
                    className="w-full border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-silver">
                    Pressure Rating
                  </label>
                  <input
                    value={form.pressure_rating ?? ""}
                    onChange={(e) => setForm({ ...form, pressure_rating: e.target.value })}
                    className="w-full border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-silver">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description ?? ""}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full resize-none border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-silver">
                  Image (PNG with transparent background recommended)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                  className="w-full text-sm text-silver"
                />
                {form.image_path && !imageFile && (
                  <img
                    src={getPublicImageUrl(form.image_path)}
                    alt=""
                    className="mt-3 h-16 w-16 object-contain bg-void p-2"
                  />
                )}
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-sm text-silver">
                  <input
                    type="checkbox"
                    checked={form.in_stock}
                    onChange={(e) => setForm({ ...form, in_stock: e.target.checked })}
                  />
                  In stock
                </label>
                <label className="flex items-center gap-2 text-sm text-silver">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  Featured
                </label>
              </div>
            </div>

            {error && <p className="mt-4 text-sm text-hydraulic">{error}</p>}

            <button disabled={saving} type="submit" className="btn-primary mt-6 w-full justify-center">
              {saving ? "Saving…" : editing ? "Save Changes" : "Create Product"}
            </button>
          </form>
        </div>
      )}
    </AdminLayout>
  );
}
