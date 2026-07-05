"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
interface Pesanan {
  id: number;
  userId: number;
  namaProduk: string;
  kategori: string;
  lokasi: string;
  hargaSatuan: number;
  jumlah: number;
  totalHarga: number;
  catatan: string;
  createdAt: string;
  user: {
    username: string;
  };
}
export default function PesananPage() {
  const [data, setData] = useState<Pesanan[]>([]);
  const fetchData = async () => {
    try {
      const res = await api.get("pesanan/view", {
        withCredentials: true,
      });
      setData(res.data.data);
    } catch (error: any) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  const handleDelete = async (id: number) => {
    try {
      const res = await api.delete(`pesanan/delete/${id}`, {
        withCredentials: true,
      });
      showToast(res.data.message, "success");
      fetchData();
    } catch (error: any) {
      console.log(error);
    }
  };
  return (
    <div>
      <div className="d-flex justify-content-between mb-4">
        <h4>Order Masuk</h4>
      </div>
      <table className="table table-hover mt-4">
        <thead>
          <tr>
            <td>No</td>
            <td>Pemesan</td>
            <td>Produk</td>
            <td>Kategori</td>
            <td>Jumlah</td>
            <td>Total Harga</td>
            <td>Aksi</td>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => {
            return (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.user.username}</td>
                <td>{item.namaProduk}</td>
                <td>{item.kategori}</td>
                <td>{item.jumlah}</td>
                <td>{item.totalHarga}</td>
                <td>
                  <div className="d-flex gap-2">
                  <Link href={`/admin/pesanan/edit/${item.id}`}>
                    <button className="btn btn-sm btn-warning">Edit</button>
                  </Link>
                  <button onClick={() => handleDelete(item.id)} className="btn btn-sm btn-danger">Delete</button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  );
}
