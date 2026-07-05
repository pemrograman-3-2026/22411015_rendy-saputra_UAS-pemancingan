"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/axios";
import baseURL from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
import { useRouter, useParams } from "next/navigation";
export default function EditProduk() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("JORAN");
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);
  useEffect(() => {
    const fetchProduk = async () => {
      try {
        const res = await api.get(`/produk/detail/${id}`);
        const data = res.data.data;
        setNama(data.nama);
        setKategori(data.kategori);
        setHarga(data.harga.toString());
        setStok(data.stok.toString());
        if (data.deskripsi) {
          setDeskripsi(data.deskripsi);
        } else {
          setDeskripsi("");
        }
        if (data.image) {
          setExistingImage(data.image);
        } else {
          setExistingImage(null);
        }
      } catch (error: any) {
        showToast(error.response.data.message || "Gagal memuat produk", "danger");
      }
    };
    if (id) {
      fetchProduk();
    }
  }, [id]);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImage(e.target.files[0]);
    } else {
      setImage(null);
    }
  };
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("nama", nama);
      formData.append("kategori", kategori);
      formData.append("harga", harga);
      formData.append("stok", stok);
      formData.append("deskripsi", deskripsi);
      if (image) {
        formData.append("image", image);
      }
      const res = await api.patch(`/produk/update/${id}`, formData, {
        withCredentials: true,
      });
      showToast(res.data.message, "success");
      router.push("/admin/produk");
    } catch (error: any) {
      showToast(error.response.data.message || "Gagal mengupdate produk", "danger");
    }
  };
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white py-3">
        <h5 className="mb-0 fw-bold">Edit Produk</h5>
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label className="form-label small fw-semibold">Nama Produk</label>
            <input
              type="text"
              className="form-control"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
            />
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label small fw-semibold">Kategori</label>
              <select
                className="form-select"
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                required
              >
                <option value="JORAN">JORAN</option>
                <option value="REEL">REEL</option>
                <option value="SENAR">SENAR</option>
                <option value="KAIL">KAIL</option>
                <option value="UMPAN">UMPAN</option>
                <option value="AKSESORIS">AKSESORIS</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label small fw-semibold">Harga</label>
              <input
                type="number"
                className="form-control"
                value={harga}
                onChange={(e) => setHarga(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label small fw-semibold">Stok</label>
            <input
              type="number"
              className="form-control"
              value={stok}
              onChange={(e) => setStok(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label small fw-semibold">Deskripsi</label>
            <textarea
              className="form-control"
              rows={3}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
            ></textarea>
          </div>
          <div className="mb-4">
            <label className="form-label small fw-semibold">Gambar Produk</label>
            {existingImage && (
              <div className="mb-2">
                <Image
                  src={`${baseURL}/image/${existingImage}`}
                  width={120}
                  height={120}
                  alt="Gambar saat ini"
                  unoptimized
                  style={{ objectFit: 'cover', borderRadius: '8px' }}
                />
                <p className="text-muted small mt-1">Gambar saat ini. Upload baru untuk mengganti.</p>
              </div>
            )}
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
          <div className="d-flex justify-content-end gap-2">
            <Link href="/admin/produk" className="btn btn-light px-4">
              Batal
            </Link>
            <button type="submit" className="btn btn-primary px-4">
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
