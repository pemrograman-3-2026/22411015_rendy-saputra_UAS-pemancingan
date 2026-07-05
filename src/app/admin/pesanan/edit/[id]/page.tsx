"use client";
import { useEffect, useState, use } from "react";
import Link from "next/link";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
import { useRouter } from "next/navigation";
export default function EditPesanan({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const [namaProduk, setNamaProduk] = useState("");
  const [kategori, setKategori] = useState("JORAN");
  const [lokasi, setLokasi] = useState("LAUT");
  const [hargaSatuan, setHargaSatuan] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [catatan, setCatatan] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchPesanan = async () => {
      try {
        const res = await api.get(`/pesanan/detail/${id}`, {
          withCredentials: true,
        });
        const data = res.data.data;
        setNamaProduk(data.namaProduk);
        setKategori(data.kategori);
        if (data.lokasi) {
          setLokasi(data.lokasi);
        } else {
          setLokasi("LAUT");
        }
        setHargaSatuan(data.hargaSatuan);
        setJumlah(data.jumlah);
        if (data.catatan) {
          setCatatan(data.catatan);
        } else {
          setCatatan("");
        }
      } catch (error: any) {
        showToast(error.response.data.message || "Gagal memuat data pesanan", "danger");
        router.push("/admin/pesanan");
      } finally {
        setIsLoading(false);
      }
    };
    fetchPesanan();
  }, [id, router]);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await api.put(`/pesanan/update/${id}`, {
        namaProduk: namaProduk,
        kategori: kategori,
        lokasi: lokasi,
        hargaSatuan: parseFloat(hargaSatuan.toString()),
        jumlah: parseInt(jumlah.toString()),
        catatan: catatan
      }, {
        withCredentials: true,
      });
      showToast(res.data.message, "success");
      router.push("/admin/pesanan");
    } catch (error: any) {
      showToast(error.response.data.message || "Gagal mengubah pesanan", "danger");
    }
  };
  if (isLoading) {
    return <p>Memuat data...</p>;
  }
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white py-3">
        <h5 className="mb-0 fw-bold">Ubah Pesanan</h5>
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="mb-3">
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
          <div className="mb-3">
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
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
