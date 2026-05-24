"use client";

import { useState } from "react";
import { 
  User, 
  Mail, 
  Phone, 
  Shield, 
  Save, 
  Camera,
  CheckCircle2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/frontend/components/ui/card";
import { Input } from "@/frontend/components/ui/input";
import { Button } from "@/frontend/components/ui/button";
import { Label } from "@/frontend/components/ui/label";
import { Avatar, AvatarFallback } from "@/frontend/components/ui/avatar";

export default function ProfilPortalPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("biodata");
  const [statusMessage, setStatusMessage] = useState("");
  const [profile, setProfile] = useState({
    nik: "730212000000001",
    name: "Adi Arwan Syah",
    birth: "Bulukumba, 12-05-1995",
    gender: "Laki-laki",
    address: "Jl. Poros Datar, Dusun Tanetang, RT 001/RW 002",
    phone: "+62 812 3456 7890",
    email: "adi.arwan.syah@email.com",
  });
  const [passwordForm, setPasswordForm] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [formError, setFormError] = useState("");

  const handleSave = () => {
    setFormError("");

    if (activeTab === "keamanan") {
      if (passwordForm.current.length < 6 || passwordForm.next.length < 6) {
        setFormError("Kata sandi saat ini dan kata sandi baru minimal 6 karakter.");
        return;
      }

      if (passwordForm.next !== passwordForm.confirm) {
        setFormError("Konfirmasi kata sandi baru belum sama.");
        return;
      }

      setPasswordForm({ current: "", next: "", confirm: "" });
      setStatusMessage("Kata sandi siap diperbarui setelah tersambung ke layanan akun.");
    } else {
      setStatusMessage("Perubahan profil tersimpan di sesi portal.");
    }

    setIsEditing(false);
    window.setTimeout(() => setStatusMessage(""), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Pengaturan Profil</h1>
        <p className="text-slate-500 mt-1">Kelola informasi pribadi dan keamanan akun Anda.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Profile Sidebar Card */}
        <Card className="overflow-hidden rounded-xl border-slate-200 bg-white shadow-sm lg:col-span-1">
          <CardContent className="p-8 flex flex-col items-center text-center">
            <div className="relative group mb-6">
              <Avatar className="h-32 w-32 ring-4 ring-primary/10 shadow-xl shadow-primary/5">
                <AvatarFallback className="text-3xl">AAS</AvatarFallback>
              </Avatar>
              <button
                type="button"
                className="absolute bottom-0 right-0 h-10 w-10 bg-white rounded-full shadow-lg border border-slate-100 flex items-center justify-center text-primary hover:bg-slate-50 transition-colors"
                onClick={() => {
                  setStatusMessage("Pembaruan foto profil akan tersedia melalui layanan akun warga.");
                  window.setTimeout(() => setStatusMessage(""), 3500);
                }}
                aria-label="Ubah foto profil"
              >
                <Camera className="h-5 w-5" />
              </button>
            </div>
            <h3 className="text-xl font-heading font-bold text-slate-900 leading-tight">Adi Arwan Syah</h3>
            <p className="text-sm font-semibold text-slate-400 mt-1 uppercase tracking-widest">Warga Terverifikasi</p>
            
            <div className="w-full mt-8 space-y-2">
              {[
                { id: "biodata", label: "Data Pribadi", icon: User },
                { id: "kontak", label: "Kontak", icon: Mail },
                { id: "keamanan", label: "Keamanan", icon: Shield },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold transition-all
                    ${activeTab === tab.id 
                      ? "bg-primary text-white shadow-lg shadow-primary/20" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}
                  `}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Profile Content Card */}
        <Card className="overflow-hidden rounded-xl border-slate-200 bg-white shadow-sm lg:col-span-3">
          <CardHeader className="p-8 md:p-10 border-b border-slate-100 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-heading font-bold text-slate-900 capitalize">{activeTab.replace('-', ' ')}</CardTitle>
              <CardDescription>Perbarui informasi akun Anda di sini.</CardDescription>
            </div>
            <Button 
              variant={isEditing ? "outline" : "default"} 
              className={isEditing ? "rounded-xl" : "bg-primary hover:bg-primary-dark rounded-xl px-6 font-bold"}
              onClick={() => {
                setFormError("");
                setIsEditing(!isEditing);
              }}
            >
              {isEditing ? "Batal" : activeTab === "keamanan" ? "Ubah Sandi" : "Edit Profil"}
            </Button>
          </CardHeader>
          <CardContent className="p-8 md:p-10">
            {statusMessage && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700" aria-live="polite">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                {statusMessage}
              </div>
            )}
            {formError && (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700" aria-live="polite">
                {formError}
              </div>
            )}
            {activeTab === "biodata" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-300">
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-slate-500 uppercase tracking-wider">NIK</Label>
                  <Input value={profile.nik} disabled className="bg-slate-50 border-slate-200 rounded-xl h-12 font-mono font-bold" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Nama Lengkap</Label>
                  <Input
                    value={profile.name}
                    disabled={!isEditing}
                    className="bg-white border-slate-200 rounded-xl h-12"
                    onChange={(event) => setProfile((value) => ({ ...value, name: event.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Tempat, Tanggal Lahir</Label>
                  <Input value={profile.birth} disabled className="bg-slate-50 border-slate-200 rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Jenis Kelamin</Label>
                  <Input value={profile.gender} disabled className="bg-slate-50 border-slate-200 rounded-xl h-12" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Alamat Lengkap</Label>
                  <Input
                    value={profile.address}
                    disabled={!isEditing}
                    className="bg-white border-slate-200 rounded-xl h-12"
                    onChange={(event) => setProfile((value) => ({ ...value, address: event.target.value }))}
                  />
                </div>
              </div>
            )}

            {activeTab === "kontak" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-300">
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Nomor Telepon / WA</Label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      value={profile.phone}
                      disabled={!isEditing}
                      className="pl-10 bg-white border-slate-200 rounded-xl h-12"
                      onChange={(event) => setProfile((value) => ({ ...value, phone: event.target.value }))}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      type="email"
                      value={profile.email}
                      disabled={!isEditing}
                      className="pl-10 bg-white border-slate-200 rounded-xl h-12"
                      onChange={(event) => setProfile((value) => ({ ...value, email: event.target.value }))}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "keamanan" && (
              <div className="space-y-8 animate-in fade-in duration-300">
                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-100 flex items-start gap-4">
                  <Shield className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-amber-900">Keamanan Akun</h4>
                    <p className="text-xs text-amber-700 mt-1 leading-relaxed">Ganti kata sandi Anda secara berkala untuk menjaga keamanan data kependudukan Anda.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <Label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Kata Sandi Saat Ini</Label>
                    <Input
                      type="password"
                      placeholder="Masukkan kata sandi saat ini"
                      disabled={!isEditing}
                      className="bg-white border-slate-200 rounded-xl h-12"
                      value={passwordForm.current}
                      onChange={(event) => setPasswordForm((value) => ({ ...value, current: event.target.value }))}
                    />
                  </div>
                  <div />
                  <div className="space-y-2">
                    <Label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Kata Sandi Baru</Label>
                    <Input
                      type="password"
                      placeholder="Masukkan sandi baru"
                      disabled={!isEditing}
                      className="bg-white border-slate-200 rounded-xl h-12"
                      value={passwordForm.next}
                      onChange={(event) => setPasswordForm((value) => ({ ...value, next: event.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Konfirmasi Sandi Baru</Label>
                    <Input
                      type="password"
                      placeholder="Ulangi sandi baru"
                      disabled={!isEditing}
                      className="bg-white border-slate-200 rounded-xl h-12"
                      value={passwordForm.confirm}
                      onChange={(event) => setPasswordForm((value) => ({ ...value, confirm: event.target.value }))}
                    />
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          {isEditing && (
            <CardFooter className="p-8 md:p-10 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-3">
              <Button variant="outline" className="rounded-xl px-8 font-bold" onClick={() => {
                setFormError("");
                setIsEditing(false);
              }}>Batal</Button>
              <Button className="bg-primary hover:bg-primary-dark rounded-xl px-8 font-bold shadow-lg shadow-primary/20" onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Simpan Perubahan
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
}
