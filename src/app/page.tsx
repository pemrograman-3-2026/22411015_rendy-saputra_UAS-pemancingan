"use client";
import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
import { useRouter } from "next/navigation";
import { IUser } from "../proxy";
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const route = useRouter();
  const onlogin = async (e: any) => {
    e.preventDefault();
    try {
      const res = await api.post("user/login", {
        username: username,
        password: password
      }, {
        withCredentials: true
      });
      showToast(res.data.message, "success");
      const data = res.data.data as IUser;
      route.push(`/${data.role.toLocaleLowerCase()}`);
    } catch (error: any) {
      showToast(error.response.data.message || "Login gagal", "danger");
    }
  };
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card border-0 shadow"
        style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center flex-column">
            <h5 className="fw-bold mb-1">Selamat datang</h5>
            <p className="text-muted small mb-4">Masuk ke Aplikasi Pemancingan</p>
          </div>
          <form onSubmit={onlogin}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">
                Username
              </label>
              <input
                type="text"
                name="username"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="form-label small fw-semibold">
                Password
              </label>
              <input
                type="password"
                name="password"
                className="form-control form-control-sm py-2"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn w-100 py-2 text-white fw-semibold"
              style={{
                background: "#12e127ff",
                borderRadius: "8px",
              }}
            >
              Masuk
            </button>
          </form>
          <p className="text-center text-muted small mt-4 mb-0">
            Belum punya akun?
          </p>
          <Link href={'register'}>
            <button
              type="button"
              className="btn w-100 py-2 text-white fw-semibold mt-2"
              style={{
                background: "#6c757d",
                borderRadius: "8px",
              }}
            >
              Register
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}