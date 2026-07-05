"use client";
import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
import { useRouter } from "next/navigation";
export default function CreatePesanan() {
  const router = useRouter();
  const [userId, setUserId] = useState("");
  const [namaProduk, setNamaProduk] = useState("");
  const [kategori, setKategori] = useState("JORAN");
  const [lokasi, setLokasi] = useState("LAUT");
  const [hargaSatuan, setHargaSatuan] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [catatan, setCatatan] = useState("");
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await api.post("/pesanan/create", {
        userId: parseInt(userId),
        namaProduk: namaProduk,
        kategori: kategori,
        lokasi: lokasi,
        hargaSatuan: parseFloat(hargaSatuan),
        jumlah: parseInt(jumlah),
        catatan: catatan
      }, {
        withCredentials: true,
      });
      showToast(res.data.message, "success");
      router.push("/admin/pesanan");
    } catch (error: any) {
      showToast(error.response.data.message || "Gagal menambah pesanan", "danger");
    }
  };
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white py-3">
        <h5 className="mb-0 fw-bold">Tambah Pesanan</h5>
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label small fw-semibold">User ID</label>
              <input
                type="number"
                name="userId"
                className="form-control"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label small fw-semibold">Nama Produk</label>
              <input
                type="text"
                name="namaProduk"
                className="form-control"
                value={namaProduk}
                onChange={(e) => setNamaProduk(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label small fw-semibold">Kategori</label>
              <select
                name="kategori"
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
              <label className="form-label small fw-semibold">Lokasi</label>
              <select
                name="lokasi"
                className="form-select"
                value={lokasi}
                onChange={(e) => setLokasi(e.target.value)}
              >
                <option value="LAUT">LAUT</option>
                <option value="SUNGAI">SUNGAI</option>
                <option value="DANAU">DANAU</option>
                <option value="KOLAM">KOLAM</option>
              </select>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label small fw-semibold">Harga Satuan</label>
              <input
                type="number"
                name="hargaSatuan"
                className="form-control"
                value={hargaSatuan}
                onChange={(e) => setHargaSatuan(e.target.value)}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label small fw-semibold">Jumlah</label>
              <input
                type="number"
                name="jumlah"
                className="form-control"
                value={jumlah}
                onChange={(e) => setJumlah(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="form-label small fw-semibold">Catatan</label>
            <textarea
              name="catatan"
              className="form-control"
              rows={3}
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
            ></textarea>
          </div>
          <div className="d-flex justify-content-end gap-2">
            <Link href="/admin/pesanan" className="btn btn-light px-4">
              Batal
            </Link>
            <button type="submit" className="btn btn-primary px-4">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
