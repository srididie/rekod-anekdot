/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Search, Printer, Save, Trash2, FileText, CalendarDays, PlusCircle } from "lucide-react";
import { motion } from "motion/react";
import { Toaster, toast } from "sonner";

interface Record {
  id: number;
  namaMurid: string;
  umur: string;
  tarikh: string;
  masa: string;
  pemerhati: string;
  catatan: string;
  ulasan: string;
  createdAt: string;
}

const emptyForm = {
  namaMurid: "",
  umur: "",
  tarikh: new Date().toISOString().slice(0, 10),
  masa: "",
  pemerhati: "",
  catatan: "",
  ulasan: "",
};

export default function App() {
  const [form, setForm] = useState(emptyForm);
  const [records, setRecords] = useState<Record[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("rekod-anekdot-prasekolah");
    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load records", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("rekod-anekdot-prasekolah", JSON.stringify(records));
  }, [records]);

  const filteredRecords = useMemo(() => {
    const keyword = search.toLowerCase();
    return records.filter((item) =>
      [item.namaMurid, item.umur, item.tarikh, item.masa, item.pemerhati, item.catatan, item.ulasan]
        .join(" ")
        .toLowerCase()
        .includes(keyword)
    );
  }, [records, search]);

  const updateField = (field: keyof typeof emptyForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveRecord = () => {
    if (!form.namaMurid || !form.tarikh || !form.pemerhati || !form.catatan) {
      toast.error("Format Kurang Lengkap", {
        description: "Sila lengkapkan Nama Murid, Tarikh, Pemerhati dan Catatan."
      });
      return;
    }

    const newRecord: Record = {
      ...form,
      id: Date.now(),
      createdAt: new Date().toLocaleString("ms-MY"),
    };

    setRecords((prev) => [newRecord, ...prev]);
    setForm({ ...emptyForm, tarikh: new Date().toISOString().slice(0, 10) });
    toast.success("Rekod Disimpan", {
      description: `Rekod untuk ${form.namaMurid} telah berjaya disimpan.`
    });
  };

  const deleteRecord = (id: number) => {
    // We use a simple confirm for deletion based on user logic, 
    // but in a production app we might use a dedicated Dialog component.
    if (confirm("Padam rekod ini?")) {
      setRecords((prev) => prev.filter((item) => item.id !== id));
      toast.info("Rekod Dipadam");
    }
  };

  const printPage = () => window.print();

  return (
    <div className="min-h-screen bg-[#F0F9FF] p-4 md:p-8 text-[#1E293B] font-sans">
      <Toaster position="top-right" richColors />
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white; padding: 0; margin: 0; }
          .print-card { 
            box-shadow: none !important; 
            border: 1px solid #e5e5e5 !important; 
            border-left: 8px solid #38BDF8 !important;
            page-break-inside: avoid;
            margin-bottom: 2rem;
          }
          .mx-auto { max-width: 100% !important; width: 100% !important; margin: 0 !important; padding: 0 !important; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[32px] bg-white p-8 shadow-md border border-[#E2E8F0]"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="title-section">
              <h1 className="text-3xl md:text-4xl font-[800] tracking-tight text-[#0F172A]">
                CikguDidie <span className="text-[#10B981]">Anekdot</span>
              </h1>
              <p className="text-[#64748B] mt-1 text-base md:text-lg">Portal perekodan tingkah laku murid prasekolah secara digital.</p>
            </div>
            <Button onClick={printPage} variant="outline" className="no-print rounded-2xl h-12 px-6 gap-2 border-[#F1F5F9] bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] font-bold text-sm">
              <Printer size={18} /> Cetak Laporan
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6 no-print">
            <Card className="rounded-[32px] shadow-sm border-[#E2E8F0] overflow-hidden">
              <div className="p-6 border-b border-[#F1F5F9] flex items-center gap-2">
                <PlusCircle size={20} className="text-[#10B981]" />
                <h2 className="text-xl font-bold text-[#0F172A]">Rekod Baru</h2>
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="nama" className="text-[13px] font-bold text-[#475569] uppercase tracking-wider">Nama Murid</Label>
                  <Input 
                    id="nama"
                    value={form.namaMurid} 
                    onChange={(e) => updateField("namaMurid", e.target.value)} 
                    placeholder="cth: Iman Khairi bin Ahmad" 
                    className="h-11 rounded-xl border-2 border-[#F1F5F9] bg-[#F8FAFC] focus-visible:ring-[#38BDF8] focus-visible:border-[#38BDF8]" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="umur" className="text-[13px] font-bold text-[#475569] uppercase tracking-wider">Umur</Label>
                    <Input 
                      id="umur"
                      value={form.umur} 
                      onChange={(e) => updateField("umur", e.target.value)} 
                      placeholder="6 Tahun" 
                      className="h-11 rounded-xl border-2 border-[#F1F5F9] bg-[#F8FAFC]" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="masa" className="text-[13px] font-bold text-[#475569] uppercase tracking-wider">Masa</Label>
                    <Input 
                      id="masa"
                      type="time" 
                      value={form.masa} 
                      onChange={(e) => updateField("masa", e.target.value)} 
                      className="h-11 rounded-xl border-2 border-[#F1F5F9] bg-[#F8FAFC]" 
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="tarikh" className="text-[13px] font-bold text-[#475569] uppercase tracking-wider">Tarikh</Label>
                  <Input 
                    id="tarikh"
                    type="date" 
                    value={form.tarikh} 
                    onChange={(e) => updateField("tarikh", e.target.value)} 
                    className="h-11 rounded-xl border-2 border-[#F1F5F9] bg-[#F8FAFC]" 
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="pemerhati" className="text-[13px] font-bold text-[#475569] uppercase tracking-wider">Pemerhati</Label>
                  <Input 
                    id="pemerhati"
                    value={form.pemerhati} 
                    onChange={(e) => updateField("pemerhati", e.target.value)} 
                    placeholder="Nama guru / PPM" 
                    className="h-11 rounded-xl border-2 border-[#F1F5F9] bg-[#F8FAFC]" 
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="catatan" className="text-[13px] font-bold text-[#475569] uppercase tracking-wider">Pemerhatian</Label>
                  <Textarea 
                    id="catatan"
                    value={form.catatan} 
                    onChange={(e) => updateField("catatan", e.target.value)} 
                    placeholder="Apa yang berlaku?" 
                    className="min-h-32 rounded-xl border-2 border-[#F1F5F9] bg-[#F8FAFC] resize-none p-4" 
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="ulasan" className="text-[13px] font-bold text-[#475569] uppercase tracking-wider">Tindakan Susulan</Label>
                  <Textarea 
                    id="ulasan"
                    value={form.ulasan} 
                    onChange={(e) => updateField("ulasan", e.target.value)} 
                    placeholder="Ulasan guru..." 
                    className="min-h-20 rounded-xl border-2 border-[#F1F5F9] bg-[#F8FAFC] resize-none p-4" 
                  />
                </div>

                <Button 
                  onClick={saveRecord} 
                  className="w-full h-14 rounded-2xl gap-2 text-lg font-bold bg-[#10B981] hover:bg-[#059669] text-white shadow-lg shadow-[#10B981]/20 mt-4 transition-all active:scale-95"
                >
                  <Save size={20} /> Simpan Rekod
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-[#E2E8F0] no-print p-3 flex items-center gap-3">
              <Search className="text-[#94A3B8] ml-2" size={20} />
              <Input 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                placeholder="Cari rekod murid atau tarikh..." 
                className="border-none shadow-none focus-visible:ring-0 text-base placeholder:text-[#94A3B8] w-full" 
              />
            </div>

            <div className="space-y-4">
              {filteredRecords.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <Card className="rounded-[32px] border-dashed border-2 border-[#E2E8F0] bg-white/50 shadow-none">
                    <CardContent className="p-12 text-center">
                      <div className="mx-auto w-12 h-12 bg-white rounded-full border border-[#F1F5F9] flex items-center justify-center mb-4">
                        <Search size={22} className="text-[#94A3B8]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#0F172A]">Tiada rekod dijumpai</h3>
                      <p className="text-[#64748B] mt-1">Sila tambah rekod baru atau masukkan kata kunci lain.</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                filteredRecords.map((item, idx) => (
                  <motion.div 
                    key={item.id} 
                    initial={{ opacity: 0, y: 12 }} 
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Card className="print-card rounded-[24px] shadow-sm border border-[#E2E8F0] border-l-[8px] border-l-[#38BDF8] bg-white transition-all overflow-hidden">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <div className="space-y-3">
                            <div className="flex flex-wrap gap-2">
                              <span className="px-2.5 py-1 rounded-lg bg-[#E0F2FE] text-[#0369A1] text-[11px] font-bold uppercase tracking-wider">
                                {new Date(item.tarikh).toLocaleDateString("ms-MY", { weekday: 'long', day: "numeric", month: "short", year: "numeric" })}
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-[#D1FAE5] text-[#065F46] text-[11px] font-bold uppercase tracking-wider">
                                {item.masa || "00:00"}
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-[#F1F5F9] text-[#475569] text-[11px] font-bold uppercase tracking-wider">
                                {item.umur || "Prasekolah"}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold text-[#0F172A]">{item.namaMurid}</h3>
                          </div>
                          <div className="flex gap-2 no-print">
                            <Button 
                              variant="outline" 
                              size="icon"
                              onClick={() => deleteRecord(item.id)} 
                              className="h-10 w-10 border-[#F1F5F9] text-[#EF4444] hover:bg-[#FEF2F2] hover:text-[#DC2626] rounded-xl transition-colors"
                            >
                              <Trash2 size={20} />
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="text-sm line-clamp-4 leading-relaxed text-[#475569]">
                            {item.catatan}
                          </div>

                          {item.ulasan && (
                            <div className="mt-4 pt-3 border-t border-[#F1F5F9]">
                              <div className="flex items-center gap-2 text-[#059669] text-xs font-bold uppercase tracking-widest">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                                Tindakan Susulan
                              </div>
                              <p className="mt-1 text-sm text-[#065F46] leading-relaxed">
                                {item.ulasan}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-4 flex justify-between items-center text-[10px] text-[#94A3B8] font-bold uppercase tracking-tighter no-print">
                          <span>Pemerhati: {item.pemerhati}</span>
                          <span>{item.createdAt}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
