"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/axios";
import baseURL from "@/lib/axios";
interface Produk {
  id: number;
  nama: string;
  kategori: string;
  harga: number;
  stok: number;
  image: string | null;
  deskripsi: string;
}
export default function PelangganKatalog() {
  const [data, setData] = useState<Produk[]>([]);
  const getData = async () => {
    try {
      const res = await api.get("produk/view");
      setData(res.data.data);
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
        <h4>Katalog Produk Toko Pancing</h4>
      </div>
      <table className="table table-hover mt-4">
        <thead>
          <tr>
            <td>Gambar</td>
            <td>Nama Produk</td>
            <td>Kategori</td>
            <td>Harga</td>
            <td>Stok</td>
            <td>Deskripsi</td>
            <td>Aksi</td>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => {
            return (
              <tr key={item.id}>
                <td>
                  {item.image ? (
                    <Image
                      src={`${baseURL}/image/${item.image}`}
                      width={100}
                      height={100}
                      alt={item.nama}
                      unoptimized
                    />
                  ) : (
                    "Tidak ada gambar"
                  )}
                </td>
                <td>{item.nama}</td>
                <td>{item.kategori}</td>
                <td>{item.harga}</td>
                <td>{item.stok}</td>
                <td>{item.deskripsi}</td>
                <td>
                  <Link href={`/pelanggan/create?namaProduk=${encodeURIComponent(item.nama)}&kategori=${encodeURIComponent(item.kategori)}&harga=${item.harga}`}>
                    <button type="button" className="btn btn-primary">Beli</button>
                  </Link>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  );
}
