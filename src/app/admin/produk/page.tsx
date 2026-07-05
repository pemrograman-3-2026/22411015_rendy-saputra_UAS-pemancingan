"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/axios";
import baseURL from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
interface Produk {
  id: number;
  nama: string;
  kategori: string;
  harga: number;
  stok: number;
  image: string | null;
}
export default function AdminProduk() {
  const [data, setData] = useState<Produk[]>([]);
  const fetchData = async () => {
    try {
      const res = await api.get("produk/view");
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
      await api.delete(`produk/delete/${id}`, { withCredentials: true });
      showToast("Produk berhasil dihapus", "success");
      fetchData();
    } catch (error: any) {
      console.log(error);
    }
  };
  return (
    <div>
      <div className="d-flex justify-content-between mb-4">
        <h4>Kelola Katalog Produk</h4>
        <Link href="/admin/produk/create">
          <button type="button" className="btn btn-primary">Tambah Produk</button>
        </Link>
      </div>
      <table className="table table-hover mt-4">
        <thead>
          <tr>
            <td>No</td>
            <td>Gambar</td>
            <td>Nama Produk</td>
            <td>Kategori</td>
            <td>Harga</td>
            <td>Stok</td>
            <td>Aksi</td>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => {
            return (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>
                    {item.image ? (
                      <Image
                        src={`${baseURL}/image/${item.image}`}
                        width={60}
                        height={60}
                        alt={item.nama}
                        unoptimized
                      />
                    ) : (
                      "-"
                    )}
                  </td>
                <td>{item.nama}</td>
                <td>{item.kategori}</td>
                <td>{item.harga}</td>
                <td>{item.stok}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Link href={`/admin/produk/edit/${item.id}`}>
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
