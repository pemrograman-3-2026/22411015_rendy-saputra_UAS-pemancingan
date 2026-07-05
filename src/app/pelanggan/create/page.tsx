"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
import { useRouter, useSearchParams } from "next/navigation";
function CreatePesananForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [userId, setUserId] = useState<number>(-1);
  const [namaProduk, setNamaProduk] = useState(searchParams.get("namaProduk") || "");
  const [kategori, setKategori] = useState(searchParams.get("kategori") || "JORAN");
  const [hargaSatuan, setHargaSatuan] = useState(searchParams.get("harga") || "");
  const [jumlah, setJumlah] = useState("1");
  const [catatan, setCatatan] = useState("");
  useEffect(() => {
    const cookieUser = document.cookie.split('; ').find(r => r.startsWith('user='))
    if (cookieUser) {
      const user = JSON.parse(decodeURIComponent(cookieUser.split('=')[1]))
      setUserId(user.id)
    }
  }, []);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (userId === -1) {
      showToast("Sesi tidak valid", "danger");
      return;
    }
    try {
      const res = await api.post("/pesanan/create", {
        namaProduk: namaProduk,
        kategori: kategori,
        hargaSatuan: parseFloat(hargaSatuan),
        jumlah: parseInt(jumlah),
        catatan: catatan,
        userId: userId,
      }, {
        withCredentials: true,
      });
      showToast(res.data.message, "success");
      router.push("/pelanggan");
    } catch (error: any) {
      showToast(error.response.data.message || "Gagal membuat pesanan", "danger");
    }
  };
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white py-3">
        <h5 className="mb-0 fw-bold">Buat Pesanan Baru</h5>
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label className="form-label small fw-semibold">Nama Produk</label>
            <input type="text" name="namaProduk" className="form-control" value={namaProduk} onChange={(e) => setNamaProduk(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label small fw-semibold">Kategori</label>
            <select name="kategori" className="form-select" value={kategori} onChange={(e) => setKategori(e.target.value)} required>
              <option value="JORAN">JORAN</option>
              <option value="REEL">REEL</option>
              <option value="SENAR">SENAR</option>
              <option value="KAIL">KAIL</option>
              <option value="UMPAN">UMPAN</option>
              <option value="AKSESORIS">AKSESORIS</option>
            </select>
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label small fw-semibold">Harga Satuan</label>
              <input type="number" name="hargaSatuan" className="form-control" value={hargaSatuan} onChange={(e) => setHargaSatuan(e.target.value)} required />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label small fw-semibold">Jumlah</label>
              <input type="number" name="jumlah" className="form-control" value={jumlah} onChange={(e) => setJumlah(e.target.value)} required />
            </div>
          </div>
          <div className="mb-4">
            <label className="form-label small fw-semibold">Catatan</label>
            <textarea name="catatan" className="form-control" rows={3} value={catatan} onChange={(e) => setCatatan(e.target.value)}></textarea>
          </div>
          <div className="d-flex justify-content-end gap-2">
            <Link href="/pelanggan" className="btn btn-light px-4">Batal</Link>
            <button type="submit" className="btn btn-primary px-4">Buat Pesanan</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default function CreatePesananPelanggan() {
  return (
    <Suspense fallback={<div>Loading form...</div>}>
      <CreatePesananForm />
    </Suspense>
  )
}
