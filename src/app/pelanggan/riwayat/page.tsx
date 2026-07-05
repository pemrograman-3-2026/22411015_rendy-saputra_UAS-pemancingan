"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/axios";
interface Pesanan {
  id: number;
  userId: number;
  namaProduk: string;
  kategori: string;
  hargaSatuan: number;
  jumlah: number;
  totalHarga: number;
  catatan: string;
}
export default function PelangganPesanan() {
  const [data, setData] = useState<Pesanan[]>([]);
  const getData = async () => {
    try {
      const cookieUser = document.cookie.split('; ').find(r => r.startsWith('user='))
      let currentUserId = -1;
      if (cookieUser) {
        const user = JSON.parse(decodeURIComponent(cookieUser.split('=')[1]))
        currentUserId = user.id;
      }
      const res = await api.get("pesanan/view", { withCredentials: true });
      const filtered = res.data.data.filter((item: Pesanan) => item.userId === currentUserId);
      setData(filtered);
    } catch (error: any) {
      console.log(error);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      <div className="d-flex justify-content-between mb-4">
        <h4>Pesanan Saya</h4>
        <Link href="/pelanggan/create">
          <button type="button" className="btn btn-primary">Buat Pesanan Baru</button>
        </Link>
      </div>
      <table className="table table-hover mt-4">
        <thead>
          <tr>
            <td>No</td>
            <td>Nama Produk</td>
            <td>Kategori</td>
            <td>Jumlah</td>
            <td>Total Harga</td>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => {
            return (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.namaProduk}</td>
                <td>{item.kategori}</td>
                <td>{item.jumlah}</td>
                <td>{item.totalHarga}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  );
}