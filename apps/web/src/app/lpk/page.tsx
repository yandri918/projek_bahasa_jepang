"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useOrganization, useUser } from "@clerk/nextjs";
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  GraduationCap,
  MessageSquareText,
  Monitor,
  PlusCircle,
  Printer,
  RotateCcw,
  Send,
  Shuffle,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  LpkCertificateView,
  type LpkCertificateFormPayload,
} from "@/components/LpkCertificateView";
import { LpkPrintableExamView } from "@/components/LpkPrintableExamView";
import {
  LPK_HOMEWORK_TASKS,
  LPK_LEARNING_STAGES,
  LPK_QUIZ_PACKS,
  type LpkQuizPack,
} from "@/data/lpkCurriculumData";
import {
  buildCustomHomeworkId,
  computeLpkGradeReport,
  encodeCustomHomeworkSubmission,
  extractCustomHomeworkTitle,
  isCustomHomeworkId,
  type LpkCertificateRecord,
  type LpkRecordItemType,
  type LpkStudentRecord,
} from "@/lib/lpkGrading";
import {
  generateDynamicLpkQuizPack,
  type GeneratedQuizResult,
} from "@/lib/lpkQuizGenerator";

const LOCAL_LPK_KEY = "ai_sensei_lpk_records_v1";
const LOCAL_LPK_CERT_KEY = "ai_sensei_lpk_cert_v1";
const NEW_CUSTOM_PR_OPTION = "__NEW_CUSTOM_PR__";

type LpkTab = "alur" | "ulangan" | "sensei" | "sertifikat";

export default function LpkClassPage() {
  const { user } = useUser();
  const { organization } = useOrganization();
  const [tab, setTab] = useState<LpkTab>("alur");
  const [myRecords, setMyRecords] = useState<LpkStudentRecord[]>([]);
  const [orgRecords, setOrgRecords] = useState<LpkStudentRecord[]>([]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Homework draft state
  const [hwDrafts, setHwDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  // Custom / Manual PR outside standard curriculum (Tab 1)
  const [customPrTitle, setCustomPrTitle] = useState<string>("");
  const [customPrMethod, setCustomPrMethod] = useState<string>("PR Kertas / Buku Tulis");
  const [customPrNote, setCustomPrNote] = useState<string>("");

  // Quiz state
  const [selectedQuizId, setSelectedQuizId] = useState<string>(LPK_QUIZ_PACKS[0].id);
  const [examModeView, setExamModeView] = useState<"cbt" | "paper">("cbt");
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Dynamic Quiz Generator state (Opsi 1 local bank + Opsi 2 AI Gemini)
  const [generatedPacks, setGeneratedPacks] = useState<Record<string, GeneratedQuizResult>>({});
  const [aiTopicPrompt, setAiTopicPrompt] = useState<string>("");
  const [generatingAi, setGeneratingAi] = useState<boolean>(false);

  // Manual paper/CBT/PR score input state (Tab 3)
  const [manualItemId, setManualItemId] = useState<string>(LPK_QUIZ_PACKS[0].id);
  const [manualCustomTitle, setManualCustomTitle] = useState<string>("");
  const [manualExamMode, setManualExamMode] = useState<string>("Ujian Kertas (Manual)");
  const [manualScore, setManualScore] = useState<string>("85");
  const [manualFeedback, setManualFeedback] = useState<string>("");

  // Sensei grading draft state (keyed by `${clerkUserId}:${itemId}`)
  const [gradeDrafts, setGradeDrafts] = useState<
    Record<string, { score: string; feedback: string }>
  >({});

  // Official LPK Certificate issuance state (Tab 4)
  const [certTargetUserId, setCertTargetUserId] = useState<string>("");
  const [certificateRecord, setCertificateRecord] = useState<LpkCertificateRecord | null>(null);
  const [canManageCertificate, setCanManageCertificate] = useState<boolean>(true);
  const [savingCertificate, setSavingCertificate] = useState<boolean>(false);

  const studentName = user?.fullName || user?.username || "Peserta LPK";
  const studentEmail = user?.primaryEmailAddress?.emailAddress || "";
  const orgName = organization?.name || "Kelas LPK AI Sensei";

  const loadRecords = useCallback(async () => {
    // 1. Load local fallback first
    try {
      const raw = window.localStorage.getItem(LOCAL_LPK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LpkStudentRecord[];
        if (Array.isArray(parsed)) setMyRecords(parsed);
      }
    } catch {
      // ignore
    }

    // 2. Load from Railway PostgreSQL via /api/lpk/records
    try {
      const res = await fetch("/api/lpk/records?scope=me", { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as {
          configured?: boolean;
          records?: LpkStudentRecord[];
        };
        if (json.configured && Array.isArray(json.records)) {
          setMyRecords(json.records);
          try {
            window.localStorage.setItem(LOCAL_LPK_KEY, JSON.stringify(json.records));
          } catch {
            // ignore
          }
        }
      }

      const orgRes = await fetch("/api/lpk/records?scope=org", { cache: "no-store" });
      if (orgRes.ok) {
        const orgJson = (await orgRes.json()) as {
          configured?: boolean;
          records?: LpkStudentRecord[];
        };
        if (orgJson.configured && Array.isArray(orgJson.records)) {
          setOrgRecords(orgJson.records);
        }
      }
    } catch {
      // keep local records
    }
  }, []);

  useEffect(() => {
    void loadRecords();
  }, [loadRecords]);

  const activeCertUserId = certTargetUserId || user?.id || "local";

  const loadCertificate = useCallback(async (targetId: string) => {
    try {
      const raw = window.localStorage.getItem(`${LOCAL_LPK_CERT_KEY}:${targetId}`);
      if (raw) {
        setCertificateRecord(JSON.parse(raw) as LpkCertificateRecord);
      } else {
        setCertificateRecord(null);
      }
    } catch {
      // ignore
    }

    if (!targetId || targetId === "local") return;
    try {
      const res = await fetch(
        `/api/lpk/certificate?targetUserId=${encodeURIComponent(targetId)}`,
        { cache: "no-store" }
      );
      if (res.ok) {
        const json = (await res.json()) as {
          configured?: boolean;
          canManageCertificate?: boolean;
          certificate?: LpkCertificateRecord | null;
        };
        if (typeof json.canManageCertificate === "boolean") {
          setCanManageCertificate(json.canManageCertificate);
        }
        if (json.configured) {
          setCertificateRecord(json.certificate ?? null);
          try {
            if (json.certificate) {
              window.localStorage.setItem(
                `${LOCAL_LPK_CERT_KEY}:${targetId}`,
                JSON.stringify(json.certificate)
              );
            }
          } catch {
            // ignore
          }
        }
      }
    } catch {
      // keep local fallback
    }
  }, []);

  useEffect(() => {
    void loadCertificate(activeCertUserId);
  }, [activeCertUserId, loadCertificate]);

  const orgStudents = useMemo(() => {
    const map = new Map<string, { clerkUserId: string; studentName: string; studentEmail: string }>();
    if (user?.id) {
      map.set(user.id, { clerkUserId: user.id, studentName, studentEmail });
    }
    for (const r of orgRecords) {
      if (!map.has(r.clerkUserId)) {
        map.set(r.clerkUserId, {
          clerkUserId: r.clerkUserId,
          studentName: r.studentName,
          studentEmail: r.studentEmail,
        });
      }
    }
    return Array.from(map.values());
  }, [orgRecords, user?.id, studentName, studentEmail]);

  const certStudentRecords = useMemo(() => {
    if (!certTargetUserId || certTargetUserId === user?.id) return myRecords;
    return orgRecords.filter((r) => r.clerkUserId === certTargetUserId);
  }, [certTargetUserId, user?.id, myRecords, orgRecords]);

  const certStudentEmail = useMemo(() => {
    const found = orgStudents.find((s) => s.clerkUserId === activeCertUserId);
    return found?.studentEmail ?? studentEmail;
  }, [orgStudents, activeCertUserId, studentEmail]);

  const certReport = useMemo(
    () => computeLpkGradeReport(certStudentRecords, activeCertUserId || "lpk-student"),
    [certStudentRecords, activeCertUserId]
  );

  const handleSaveCertificate = async (payload: LpkCertificateFormPayload) => {
    setSavingCertificate(true);
    setStatusMsg(null);
    const localCert: LpkCertificateRecord = {
      clerkUserId: payload.targetUserId,
      clerkOrgId: organization?.id || null,
      lpkName: payload.lpkName,
      lpkCity: payload.lpkCity,
      officialStudentName: payload.officialStudentName,
      studentNis: payload.studentNis,
      cohortLabel: payload.cohortLabel,
      certificateNumber: payload.certificateNumber,
      directorName: payload.directorName,
      senseiName: payload.senseiName,
      issuedDate: payload.issuedDate,
      published: payload.published,
      issuedBy: studentName,
      updatedAt: new Date().toISOString(),
    };
    setCertificateRecord(localCert);
    try {
      window.localStorage.setItem(
        `${LOCAL_LPK_CERT_KEY}:${payload.targetUserId}`,
        JSON.stringify(localCert)
      );
    } catch {
      // ignore
    }

    try {
      const res = await fetch("/api/lpk/certificate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        certificate?: LpkCertificateRecord | null;
      };
      if (!res.ok) {
        setStatusMsg(json.error || "Gagal menyimpan sertifikat LPK.");
        return;
      }
      if (json.certificate) {
        setCertificateRecord(json.certificate);
      }
      setStatusMsg(
        payload.published
          ? `Sertifikat resmi atas nama "${payload.officialStudentName}" berhasil diterbitkan!`
          : `Draft sertifikat atas nama "${payload.officialStudentName}" berhasil disimpan.`
      );
    } catch {
      setStatusMsg("Data sertifikat tersimpan lokal (akan sinkron saat online).");
    } finally {
      setSavingCertificate(false);
    }
  };

  const myRecordMap = useMemo(
    () => new Map(myRecords.map((r) => [r.itemId, r])),
    [myRecords]
  );

  const customPrRecords = useMemo(
    () => myRecords.filter((r) => r.itemType === "homework" && isCustomHomeworkId(r.itemId)),
    [myRecords]
  );

  const report = useMemo(
    () => computeLpkGradeReport(myRecords, user?.id || studentEmail || "lpk-student"),
    [myRecords, user?.id, studentEmail]
  );

  const upsertLocalRecord = (nextRec: LpkStudentRecord) => {
    setMyRecords((prev) => {
      const filtered = prev.filter((r) => r.itemId !== nextRec.itemId);
      const next = [nextRec, ...filtered];
      try {
        window.localStorage.setItem(LOCAL_LPK_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleSubmitHomework = async (hwId: string) => {
    const text = (hwDrafts[hwId] ?? myRecordMap.get(hwId)?.submissionText ?? "").trim();
    if (!text) {
      setStatusMsg("Tulis jawaban PR terlebih dahulu sebelum mengumpulkan.");
      return;
    }
    setSavingId(hwId);
    setStatusMsg(null);

    const existing = myRecordMap.get(hwId);
    const localRec: LpkStudentRecord = {
      clerkUserId: user?.id || "local",
      clerkOrgId: organization?.id || null,
      studentName,
      studentEmail,
      itemType: "homework",
      itemId: hwId,
      submissionText: text,
      score: existing?.score ?? null,
      feedbackSensei: existing?.feedbackSensei ?? null,
      gradedBy: existing?.gradedBy ?? null,
      gradedAt: existing?.gradedAt ?? null,
      updatedAt: new Date().toISOString(),
    };
    upsertLocalRecord(localRec);

    try {
      await fetch("/api/lpk/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          itemType: "homework" satisfies LpkRecordItemType,
          itemId: hwId,
          submissionText: text,
        }),
      });
      await loadRecords();
      setStatusMsg("PR berhasil dikumpulkan! Menunggu penilaian & feedback dari Sensei.");
    } catch {
      setStatusMsg("PR tersimpan di perangkat (akan sinkron saat online).");
    } finally {
      setSavingId(null);
    }
  };

  const handleSubmitCustomHomework = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = customPrTitle.trim();
    if (!title) {
      setStatusMsg("Isi judul PR manual terlebih dahulu.");
      return;
    }
    const itemId = buildCustomHomeworkId(title);
    const noteBody = `[Metode: ${customPrMethod}]${customPrNote.trim() ? `\n${customPrNote.trim()}` : ""}`;
    const submissionText = encodeCustomHomeworkSubmission(title, noteBody);

    setSavingId("custom-pr");
    setStatusMsg(null);

    upsertLocalRecord({
      clerkUserId: user?.id || "local",
      clerkOrgId: organization?.id || null,
      studentName,
      studentEmail,
      itemType: "homework",
      itemId,
      submissionText,
      score: null,
      feedbackSensei: null,
      gradedBy: null,
      gradedAt: null,
      updatedAt: new Date().toISOString(),
    });

    try {
      await fetch("/api/lpk/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          itemType: "homework" satisfies LpkRecordItemType,
          itemId,
          submissionText,
        }),
      });
      await loadRecords();
      setCustomPrTitle("");
      setCustomPrNote("");
      setStatusMsg(`PR Manual "${title}" berhasil dicatat! Sensei dapat memberi nilai di Tab 3.`);
    } catch {
      setStatusMsg(`PR Manual "${title}" tersimpan lokal.`);
    } finally {
      setSavingId(null);
    }
  };

  const baseQuiz =
    LPK_QUIZ_PACKS.find((q) => q.id === selectedQuizId) ?? LPK_QUIZ_PACKS[0];
  const activeGenerated = generatedPacks[selectedQuizId] ?? null;
  const activeQuiz: LpkQuizPack = activeGenerated?.quiz ?? baseQuiz;
  const activePackCode = activeGenerated?.packCode ?? `STD-${baseQuiz.id.replace("lpk-", "").toUpperCase()}`;
  const activeSourceLabel =
    activeGenerated?.source === "gemini_ai"
      ? "Gemini AI"
      : activeGenerated?.source === "bank_lokal"
        ? `Bank Lokal · ${activeGenerated.poolSize} soal`
        : "Paket Standar";

  const handleGenerateLocalPack = () => {
    const res = generateDynamicLpkQuizPack(selectedQuizId, {
      topicHint: aiTopicPrompt.trim() || undefined,
    });
    setGeneratedPacks((prev) => ({ ...prev, [selectedQuizId]: res }));
    setQuizAnswers({});
    setQuizSubmitted(false);
    setStatusMsg(
      `Paket soal baru ${res.packCode} berhasil di-generate (${res.quiz.questions.length} soal acak dari pool ${res.poolSize} soal, siap untuk Mode CBT & Cetak PDF A4)!`
    );
  };

  const handleGenerateAiPack = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneratingAi(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/lpk/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quizId: selectedQuizId,
          topicPrompt: aiTopicPrompt.trim(),
          questionCount: baseQuiz.kind === "final_exam" ? 25 : 20,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        source?: "bank_lokal" | "gemini_ai";
        packCode?: string;
        poolSize?: number;
        quiz?: LpkQuizPack;
      };
      if (!res.ok || !json.quiz || !json.packCode) {
        setStatusMsg(json.error || "Gagal men-generate soal AI.");
        return;
      }
      setGeneratedPacks((prev) => ({
        ...prev,
        [selectedQuizId]: {
          packCode: json.packCode!,
          source: json.source ?? "bank_lokal",
          poolSize: json.poolSize ?? json.quiz!.questions.length,
          quiz: json.quiz!,
        },
      }));
      setQuizAnswers({});
      setQuizSubmitted(false);
      setStatusMsg(json.message || `Paket soal ${json.packCode} berhasil dibuat!`);
    } catch {
      setStatusMsg("Gagal terhubung ke server AI. Gunakan tombol Generate Bank Lokal.");
    } finally {
      setGeneratingAi(false);
    }
  };

  const handleResetQuizPack = () => {
    setGeneratedPacks((prev) => {
      const next = { ...prev };
      delete next[selectedQuizId];
      return next;
    });
    setQuizAnswers({});
    setQuizSubmitted(false);
    setStatusMsg(`Dikembalikan ke paket standar ${baseQuiz.title}.`);
  };

  const handleSubmitQuiz = async () => {
    if (quizSubmitted) return;
    setQuizSubmitted(true);
    const right = activeQuiz.questions.filter(
      (q) => quizAnswers[q.id] === q.correctIndex
    ).length;
    const score = Math.round((right / activeQuiz.questions.length) * 100);

    const localRec: LpkStudentRecord = {
      clerkUserId: user?.id || "local",
      clerkOrgId: organization?.id || null,
      studentName,
      studentEmail,
      itemType: activeQuiz.kind,
      itemId: activeQuiz.id,
      submissionText: `Benar ${right}/${activeQuiz.questions.length} · Kode ${activePackCode} (${activeSourceLabel})`,
      score,
      feedbackSensei:
        score >= activeQuiz.passingScore
          ? "Tuntas! Pertahankan ritme belajar untuk tahap berikutnya."
          : "Belum tuntas. Ulangi materi bab terkait lalu coba kerjakan ulang.",
      gradedBy: "Sistem Evaluasi Otomatis",
      gradedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    upsertLocalRecord(localRec);

    try {
      await fetch("/api/lpk/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          itemType: activeQuiz.kind,
          itemId: activeQuiz.id,
          submissionText: localRec.submissionText,
          score,
        }),
      });
      await loadRecords();
      setStatusMsg(
        `${activeQuiz.title} selesai! Nilai: ${score}/100 (tersimpan ke Rapor Digital).`
      );
    } catch {
      setStatusMsg(`${activeQuiz.title} selesai! Nilai: ${score}/100 (tersimpan lokal).`);
    }
  };

  const senseiList = useMemo(
    () => (orgRecords.length > 0 ? orgRecords : myRecords),
    [orgRecords, myRecords]
  );

  const handleSaveGrade = async (rec: LpkStudentRecord) => {
    const key = `${rec.clerkUserId}:${rec.itemId}`;
    const draft = gradeDrafts[key];
    const scoreNum = Number(draft?.score ?? rec.score ?? 85);
    const feedback = (draft?.feedback ?? rec.feedbackSensei ?? "").trim();

    if (!Number.isFinite(scoreNum) || scoreNum < 0 || scoreNum > 100) {
      setStatusMsg("Nilai harus antara 0 sampai 100.");
      return;
    }

    setSavingId(key);
    try {
      const res = await fetch("/api/lpk/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "grade",
          targetUserId: rec.clerkUserId,
          itemId: rec.itemId,
          score: scoreNum,
          feedbackSensei: feedback,
        }),
      });
      if (res.ok) {
        if (rec.clerkUserId === user?.id || rec.clerkUserId === "local") {
          upsertLocalRecord({
            ...rec,
            score: Math.round(scoreNum),
            feedbackSensei: feedback,
            gradedBy: studentName,
            gradedAt: new Date().toISOString(),
          });
        }
        await loadRecords();
        setStatusMsg(`Nilai (${Math.round(scoreNum)}/100) & feedback untuk ${rec.studentName} berhasil disimpan!`);
      } else {
        const err = (await res.json()) as { error?: string };
        setStatusMsg(err.error || "Gagal menyimpan nilai Sensei.");
      }
    } catch {
      setStatusMsg("Gagal terhubung ke server untuk menyimpan nilai.");
    } finally {
      setSavingId(null);
    }
  };

  const handleManualGradeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const scoreNum = Number(manualScore);
    if (!Number.isFinite(scoreNum) || scoreNum < 0 || scoreNum > 100) {
      setStatusMsg("Nilai manual harus antara 0 sampai 100.");
      return;
    }

    const isNewCustomPr = manualItemId === NEW_CUSTOM_PR_OPTION;
    const cleanCustomTitle = manualCustomTitle.trim();
    if (isNewCustomPr && !cleanCustomTitle) {
      setStatusMsg("Isi judul PR Manual (di luar alur belajar) terlebih dahulu.");
      return;
    }

    const resolvedItemId = isNewCustomPr
      ? buildCustomHomeworkId(cleanCustomTitle)
      : manualItemId;
    const isHw =
      isNewCustomPr ||
      isCustomHomeworkId(resolvedItemId) ||
      LPK_HOMEWORK_TASKS.some((h) => h.id === resolvedItemId);
    const quizPack = LPK_QUIZ_PACKS.find((q) => q.id === resolvedItemId);
    const itemType: LpkRecordItemType = isHw
      ? "homework"
      : quizPack?.kind ?? "daily_quiz";

    setSavingId("manual-input");
    const rounded = Math.round(scoreNum);
    const feedback = manualFeedback.trim() || `Dinilai manual (${manualExamMode})`;
    const submissionText = isNewCustomPr
      ? encodeCustomHomeworkSubmission(cleanCustomTitle, `[Input Manual · ${manualExamMode}]`)
      : `[Input Manual · ${manualExamMode}]`;

    upsertLocalRecord({
      clerkUserId: user?.id || "local",
      clerkOrgId: organization?.id || null,
      studentName,
      studentEmail,
      itemType,
      itemId: resolvedItemId,
      submissionText,
      score: rounded,
      feedbackSensei: feedback,
      gradedBy: studentName,
      gradedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    try {
      await fetch("/api/lpk/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "manual_grade",
          itemType,
          itemId: resolvedItemId,
          customTitle: isNewCustomPr ? cleanCustomTitle : undefined,
          examMode: manualExamMode,
          score: rounded,
          feedbackSensei: feedback,
          studentName,
          studentEmail,
        }),
      });
      await loadRecords();
      setManualFeedback("");
      if (isNewCustomPr) setManualCustomTitle("");
      setStatusMsg(
        `Nilai manual (${rounded}/100 · ${manualExamMode}) berhasil disimpan & masuk ke Rapor Digital!`
      );
    } catch {
      setStatusMsg(`Nilai manual (${rounded}/100) tersimpan lokal.`);
    } finally {
      setSavingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = ["Nama Siswa", "Email", "Tipe", "ID Tugas/Ujian", "Nilai", "Feedback Sensei", "Update"];
    const rows = senseiList.map((r) => [
      r.studentName,
      r.studentEmail,
      r.itemType,
      r.itemId,
      r.score ?? "",
      (r.feedbackSensei ?? "").replace(/"/g, '""'),
      r.updatedAt,
    ]);
    const csv = [headers, ...rows]
      .map((line) => line.map((v) => `"${String(v)}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `laporan-lpk-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 shadow-xs sm:p-6 print:hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CC785C]/15 px-3 py-1 text-[11px] font-bold text-[#A9583E] sm:text-xs">
              <Building2 className="h-3.5 w-3.5 shrink-0" /> {orgName} · Alur Minna I–II → Fokus JFT-Basic A2
            </span>
            <h1 className="mt-2.5 text-xl font-bold text-[#141413] sm:text-2xl">
              Kelas LPK — Alur Minna no Nihongo, PR, Ulangan &amp; Sertifikat JFT
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#192741]/75 sm:text-sm">
              Alur belajar terstruktur 4 tahap berbasis <strong>Minna no Nihongo I &amp; II (Bab 1–50)</strong>{" "}
              yang difokuskan untuk lulus <strong>JFT-Basic A2 (CBT 250 Poin)</strong>: dilengkapi{" "}
              <strong>PR + Penilaian &amp; Feedback Sensei</strong>, <strong>3 Ulangan Harian</strong>,{" "}
              <strong>Ujian Akhir JFT</strong>, dan <strong>Rapor + Sertifikat Digital Resmi</strong>.
            </p>
          </div>

          <div className="w-full rounded-2xl border border-[#08665B]/20 bg-white px-5 py-3 text-center shadow-xs sm:w-auto sm:py-3.5">
            <p className="text-[11px] font-bold text-[#192741]/55 uppercase">Nilai Akhir Rapor</p>
            <p className="mt-0.5 text-2xl font-black text-[#08665B]">
              {report.weightedFinalScore} <span className="text-sm text-[#192741]/45">/ 100</span>
            </p>
            <p className="text-[11px] font-bold text-[#08665B]">
              Predikat {report.letterGrade} · {report.passed ? "LULUS" : "PROGRES"}
            </p>
          </div>
        </div>

        {/* 4 Tabs */}
        <div className="no-scrollbar mt-4 flex flex-nowrap gap-1.5 overflow-x-auto rounded-xl bg-white p-1.5 text-xs font-bold sm:mt-5 sm:flex-wrap">
          {(
            [
              { id: "alur", label: "1. Alur Belajar & PR", icon: BookOpen },
              { id: "ulangan", label: "2. Ulangan Harian & Ujian Akhir", icon: ClipboardCheck },
              { id: "sensei", label: "3. Penilaian & Feedback Sensei", icon: MessageSquareText },
              { id: "sertifikat", label: "4. Rapor & Sertifikat Digital", icon: Award },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 transition ${
                  tab === t.id
                    ? "bg-[#08665B] text-white shadow-xs"
                    : "text-[#192741]/75 hover:bg-[#FAF9F5]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        {statusMsg && (
          <div className="mt-4 rounded-xl border border-[#08665B]/25 bg-[#08665B]/8 px-4 py-2.5 text-xs font-semibold text-[#08665B]">
            {statusMsg}
          </div>
        )}
      </div>

      {/* TAB 1: ALUR BELAJAR & PR */}
      {tab === "alur" && (
        <div className="space-y-4">
          {LPK_LEARNING_STAGES.map((stage) => {
            const hw = LPK_HOMEWORK_TASKS.find((h) => h.id === stage.homeworkId)!;
            const hwRec = myRecordMap.get(hw.id);
            const quizRec = myRecordMap.get(stage.quizId);
            const draftText = hwDrafts[hw.id] ?? hwRec?.submissionText ?? "";

            return (
              <div
                key={stage.stageNum}
                className="rounded-3xl border border-[#E6DFD8] bg-white p-5 shadow-xs sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-[#F5F0E8] px-3 py-0.5 text-[11px] font-bold text-[#A9583E]">
                      {stage.weeksLabel} · {stage.chapterRange}
                    </span>
                    <h2 className="mt-2 text-lg font-bold text-[#141413]">{stage.title}</h2>
                    <p className="mt-1 text-xs text-[#192741]/75">{stage.summaryId}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {stage.materialLinks.map((m) => (
                      <Link
                        key={m.href + m.label}
                        href={m.href}
                        className="rounded-xl border border-[#08665B]/25 bg-[#08665B]/5 px-3 py-1.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/12"
                      >
                        {m.label} →
                      </Link>
                    ))}
                  </div>
                </div>

                {/* PR Card inside Stage */}
                <div className="mt-4 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#141413]">
                      <FileText className="h-4 w-4 text-[#CC785C]" /> {hw.title}
                    </p>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        hwRec?.score !== null && hwRec?.score !== undefined
                          ? "bg-emerald-100 text-emerald-800"
                          : hwRec?.submissionText
                            ? "bg-amber-100 text-amber-800"
                            : "bg-white text-[#192741]/60"
                      }`}
                    >
                      {hwRec?.score !== null && hwRec?.score !== undefined
                        ? `Dinilai Sensei: ${hwRec.score}/100`
                        : hwRec?.submissionText
                          ? "Terkumpul · Menunggu Nilai"
                          : "Belum Dikumpulkan"}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#192741]/80">
                    {hw.instructionId}
                  </p>
                  <p className="mt-1 text-[11px] text-[#A9583E]">{hw.rubricHint}</p>

                  <textarea
                    rows={3}
                    value={draftText}
                    onChange={(e) =>
                      setHwDrafts((prev) => ({ ...prev, [hw.id]: e.target.value }))
                    }
                    placeholder={hw.samplePlaceholder}
                    className="mt-3 w-full rounded-xl border border-[#E6DFD8] bg-white p-3 text-xs text-[#141413] outline-none focus:border-[#08665B]"
                  />

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={savingId === hw.id}
                      onClick={() => void handleSubmitHomework(hw.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {savingId === hw.id ? "Menyimpan..." : "Kumpulkan PR"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedQuizId(stage.quizId);
                        setQuizAnswers({});
                        setQuizSubmitted(false);
                        setTab("ulangan");
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#CC785C]/40 bg-white px-3.5 py-2 text-xs font-bold text-[#A9583E] hover:bg-[#CC785C]/10"
                    >
                      <GraduationCap className="h-3.5 w-3.5" />
                      {quizRec?.score !== null && quizRec?.score !== undefined
                        ? `Ulangan Tahap ${stage.stageNum}: ${quizRec.score}/100`
                        : `Kerjakan Ulangan Tahap ${stage.stageNum} →`}
                    </button>
                  </div>

                  {hwRec?.feedbackSensei && (
                    <div className="mt-3 rounded-xl border border-[#08665B]/20 bg-white p-3 text-xs">
                      <p className="font-bold text-[#08665B]">
                        Feedback Sensei ({hwRec.gradedBy || "Sensei"}):
                      </p>
                      <p className="mt-0.5 text-[#192741]/85">{hwRec.feedbackSensei}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* PR MANUAL / PR TAMBAHAN DI LUAR ALUR BELAJAR */}
          <div className="rounded-3xl border border-[#CC785C]/35 bg-[#FAF9F5] p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#CC785C]/15 px-3 py-0.5 text-[11px] font-bold text-[#A9583E]">
                  <PlusCircle className="h-3.5 w-3.5" /> PR Tambahan / Manual (Di Luar Alur Belajar)
                </span>
                <h2 className="mt-2 text-lg font-bold text-[#141413]">
                  Kumpulkan atau Catat PR Tambahan dari Sensei
                </h2>
                <p className="mt-1 text-xs text-[#192741]/75">
                  Punya PR tambahan di luar 4 tahap Minna (misal: tugas buku tulis, latihan menulis
                  Kanji kertas, sakubun, atau rekaman kaiwa)? Catat di sini agar tetap masuk ke
                  penilaian Sensei &amp; Rapor Digital.
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => void handleSubmitCustomHomework(e)}
              className="mt-4 space-y-3 rounded-2xl border border-[#E6DFD8] bg-white p-4"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-bold text-[#192741]/70">
                    Judul PR Tambahan / Manual
                  </label>
                  <input
                    type="text"
                    required
                    value={customPrTitle}
                    onChange={(e) => setCustomPrTitle(e.target.value)}
                    placeholder="Mis. PR Tambahan: Menulis 30 Kanji Bab 12 (Buku Tulis)"
                    className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs text-[#141413] outline-none focus:border-[#08665B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#192741]/70">
                    Bentuk / Metode Pengumpulan
                  </label>
                  <select
                    value={customPrMethod}
                    onChange={(e) => setCustomPrMethod(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs font-semibold text-[#141413]"
                  >
                    <option value="PR Kertas / Buku Tulis">PR Kertas / Buku Tulis (Serahkan ke Sensei)</option>
                    <option value="PR Teks / Catatan Online">PR Teks / Catatan Online</option>
                    <option value="PR Praktik / Kaiwa / Audio">PR Praktik / Kaiwa / Audio</option>
                    <option value="PR Lembar Kerja PDF">PR Lembar Kerja PDF / Fotokopi</option>
                  </select>
                </div>
              </div>

              <textarea
                rows={2}
                value={customPrNote}
                onChange={(e) => setCustomPrNote(e.target.value)}
                placeholder="Tulis jawaban PR atau catatan pengumpulan (mis. Sudah diserahkan di buku tulis halaman 14 tanggal hari ini)..."
                className="w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] p-3 text-xs text-[#141413] outline-none focus:border-[#08665B]"
              />

              <button
                type="submit"
                disabled={savingId === "custom-pr"}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#CC785C] px-4 py-2 text-xs font-bold text-white hover:bg-[#A9583E] disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                {savingId === "custom-pr" ? "Menyimpan..." : "Catat / Kumpulkan PR Manual"}
              </button>
            </form>

            {customPrRecords.length > 0 && (
              <div className="mt-4 space-y-2.5">
                <p className="text-xs font-bold text-[#141413]">
                  Daftar PR Manual / Tambahan ({customPrRecords.length}):
                </p>
                {customPrRecords.map((rec) => (
                  <div
                    key={rec.itemId}
                    className="rounded-2xl border border-[#E6DFD8] bg-white p-3.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-bold text-[#141413]">
                        {extractCustomHomeworkTitle(rec)}
                      </p>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          rec.score !== null && rec.score !== undefined
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {rec.score !== null && rec.score !== undefined
                          ? `Dinilai Sensei: ${rec.score}/100`
                          : "Terkumpul · Menunggu Nilai"}
                      </span>
                    </div>
                    {rec.feedbackSensei && (
                      <p className="mt-1.5 text-[#08665B]">
                        <strong>Feedback Sensei:</strong> {rec.feedbackSensei}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: ULANGAN HARIAN & UJIAN AKHIR (CBT vs KERTAS PDF) */}
      {tab === "ulangan" && (
        <div className="space-y-4">
          {/* Mode Switcher: CBT Online vs Kertas PDF */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E6DFD8] bg-white p-2.5 print:hidden">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setExamModeView("cbt")}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  examModeView === "cbt"
                    ? "bg-[#08665B] text-white shadow-xs"
                    : "bg-[#FAF9F5] text-[#192741]/75 hover:text-[#141413]"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" /> Mode CBT (Ujian Online Otomatis)
              </button>
              <button
                type="button"
                onClick={() => setExamModeView("paper")}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  examModeView === "paper"
                    ? "bg-[#CC785C] text-white shadow-xs"
                    : "bg-[#FAF9F5] text-[#192741]/75 hover:text-[#141413]"
                }`}
              >
                <Printer className="h-3.5 w-3.5" /> Mode Kertas / Cetak PDF A4
              </button>
            </div>
            <span className="px-2 text-[11px] font-semibold text-[#192741]/60">
              Pilih ujian di bawah, lalu kerjakan CBT atau cetak lembar soal kertas
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 print:hidden">
            {LPK_QUIZ_PACKS.map((qz) => {
              const rec = myRecordMap.get(qz.id);
              const active = qz.id === activeQuiz.id;
              return (
                <button
                  key={qz.id}
                  type="button"
                  onClick={() => {
                    setSelectedQuizId(qz.id);
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-[#08665B] bg-[#08665B] text-white"
                      : "border-[#E6DFD8] bg-white text-[#141413] hover:border-[#08665B]/40"
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase opacity-80">
                    {qz.kind === "final_exam" ? "Ujian Akhir (40%)" : "Ulangan Harian"}
                  </div>
                  <div className="mt-1 text-sm font-bold">{qz.title}</div>
                  <div className="mt-1 text-xs opacity-80">
                    {qz.questions.length} soal ·{" "}
                    {rec?.score !== null && rec?.score !== undefined
                      ? `Nilai: ${rec.score}/100`
                      : "Belum dikerjakan"}
                  </div>
                </button>
              );
            })}
          </div>

          {/* DYNAMIC QUIZ GENERATOR BAR (OPSI 1 BANK LOKAL + OPSI 2 AI GEMINI) */}
          <div className="rounded-2xl border border-[#08665B]/25 bg-[#FAF9F5] p-4 print:hidden">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-[#141413]">
                  Generator Paket Soal Dinamis — Anti-Statis (CBT &amp; Kertas PDF A4)
                </p>
                <p className="text-[11px] text-[#192741]/70">
                  Aktif sekarang:{" "}
                  <span className="font-mono font-bold text-[#08665B]">{activePackCode}</span> (
                  {activeSourceLabel})
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleGenerateLocalPack}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#065249]"
                >
                  <Shuffle className="h-3.5 w-3.5" /> Generate Paket Baru (Instan)
                </button>
                {activeGenerated && (
                  <button
                    type="button"
                    onClick={handleResetQuizPack}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-bold text-[#141413] hover:bg-[#F5F0E8]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset Standar
                  </button>
                )}
              </div>
            </div>

            <form
              onSubmit={(e) => void handleGenerateAiPack(e)}
              className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#E6DFD8] pt-3"
            >
              <input
                type="text"
                value={aiTopicPrompt}
                onChange={(e) => setAiTopicPrompt(e.target.value)}
                placeholder="Topik khusus untuk AI / filter bank soal (mis. Fokus partikel に vs で, bentuk -te, atau Kanji Bab 1–8)..."
                className="min-w-[240px] flex-1 rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs text-[#141413] outline-none focus:border-[#08665B]"
              />
              <button
                type="submit"
                disabled={generatingAi}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#CC785C] px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#A9583E] disabled:opacity-50"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {generatingAi ? "Membuat Soal AI..." : "Generate dengan AI (Gemini)"}
              </button>
            </form>
          </div>

          {examModeView === "paper" ? (
            <LpkPrintableExamView
              orgName={orgName}
              quiz={activeQuiz}
              packCode={activePackCode}
              sourceLabel={activeSourceLabel}
            />
          ) : (
            <div className="space-y-4 rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DFD8] pb-3">
              <div>
                <h2 className="text-lg font-bold text-[#141413]">
                  {activeQuiz.title}{" "}
                  <span className="ml-1 rounded-lg bg-[#08665B]/10 px-2 py-0.5 font-mono text-xs font-bold text-[#08665B]">
                    {activePackCode}
                  </span>
                </h2>
                <p className="text-xs text-[#192741]/65">
                  Cakupan: {activeQuiz.chapterRange} · Batas tuntas ≥ {activeQuiz.passingScore}/100 ·{" "}
                  {activeSourceLabel}
                </p>
              </div>
              {quizSubmitted && (
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="rounded-xl bg-[#141413] px-3.5 py-2 text-xs font-bold text-white"
                >
                  Ulangi Ujian Ini
                </button>
              )}
            </div>

            {activeQuiz.questions.map((q, idx) => {
              const picked = quizAnswers[q.id];
              const isCorrect = quizSubmitted && picked === q.correctIndex;
              return (
                <div key={q.id} className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4">
                  <p className="whitespace-pre-line text-sm font-bold text-[#141413]">
                    {idx + 1}. {q.promptJa}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#08665B]">{q.promptId}</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, oIdx) => {
                      const selected = picked === oIdx;
                      let cls =
                        "border-[#E6DFD8] bg-white text-[#141413] hover:border-[#08665B]/50";
                      if (quizSubmitted && oIdx === q.correctIndex) {
                        cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
                      } else if (quizSubmitted && selected && oIdx !== q.correctIndex) {
                        cls = "border-red-400 bg-red-50 text-red-900";
                      } else if (selected) {
                        cls = "border-[#08665B] bg-[#08665B] text-white font-bold";
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                          }
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p
                      className={`mt-2.5 flex items-center gap-1.5 text-xs ${
                        isCorrect ? "text-emerald-700" : "text-red-700"
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>{q.explanationId}</span>
                    </p>
                  )}
                </div>
              );
            })}

            {!quizSubmitted && (
              <button
                type="button"
                onClick={() => void handleSubmitQuiz()}
                className="w-full rounded-2xl bg-[#08665B] py-3 text-sm font-bold text-white shadow-xs hover:bg-[#065249]"
              >
                Kumpulkan &amp; Simpan Nilai ke Rapor LPK
              </button>
            )}
          </div>
          )}
        </div>
      )}

      {/* TAB 3: PANEL PENILAIAN & FEEDBACK SENSEI + INPUT NILAI MANUAL */}
      {tab === "sensei" && (
        <div className="space-y-4">
          {/* Manual Score Input Form (for Paper / Offline / Kaiwa Exams & Custom Manual PR) */}
          <form
            onSubmit={(e) => void handleManualGradeSubmit(e)}
            className="rounded-3xl border border-[#CC785C]/35 bg-[#FAF9F5] p-5 shadow-xs"
          >
            <h2 className="text-base font-bold text-[#141413]">
              Input Nilai Manual (Ujian Kertas PDF, PR Manual di Luar Alur, &amp; Praktik)
            </h2>
            <p className="mt-1 text-xs text-[#192741]/75">
              Sensei dapat langsung memasukkan nilai dari <strong>ujian kertas cetak PDF</strong>,{" "}
              <strong>PR kertas / buku tulis</strong>, maupun{" "}
              <strong>PR tambahan baru di luar alur belajar</strong> agar langsung terhitung ke
              Rapor &amp; Sertifikat Digital.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">
                  Komponen Evaluasi
                </label>
                <select
                  value={manualItemId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setManualItemId(val);
                    if (val === NEW_CUSTOM_PR_OPTION) {
                      setManualExamMode("PR Kertas / Manual (Di Luar Alur)");
                    }
                  }}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs font-semibold text-[#141413]"
                >
                  <optgroup label="PR Manual di Luar Alur Belajar">
                    <option value={NEW_CUSTOM_PR_OPTION}>
                      + Tambah PR Manual Baru (Di Luar Alur)
                    </option>
                    {customPrRecords.map((rec) => (
                      <option key={rec.itemId} value={rec.itemId}>
                        PR Manual: {extractCustomHomeworkTitle(rec)}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Ulangan Harian & Ujian Akhir">
                    {LPK_QUIZ_PACKS.map((q) => (
                      <option key={q.id} value={q.id}>
                        {q.title}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="PR Alur Belajar (Minna I–II)">
                    {LPK_HOMEWORK_TASKS.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.title}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">
                  Metode Ujian / PR
                </label>
                <select
                  value={manualExamMode}
                  onChange={(e) => setManualExamMode(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs font-semibold text-[#141413]"
                >
                  <option value="Ujian Kertas (Manual)">Ujian Kertas (Manual PDF)</option>
                  <option value="PR Kertas / Manual (Di Luar Alur)">PR Kertas / Manual (Buku Tulis)</option>
                  <option value="PR Praktik / Kaiwa / Audio">PR Praktik / Kaiwa / Audio</option>
                  <option value="Ujian CBT (Offline/Lab)">Ujian CBT (Lab LPK)</option>
                  <option value="Ujian Praktik / Kaiwa">Ujian Praktik / Kaiwa</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">
                  Nilai (0–100)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={manualScore}
                  onChange={(e) => setManualScore(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs font-bold text-[#141413]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">
                  Feedback Sensei
                </label>
                <input
                  type="text"
                  value={manualFeedback}
                  onChange={(e) => setManualFeedback(e.target.value)}
                  placeholder="Mis. Lulus ujian kertas / PR buku tulis rapi"
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs text-[#141413]"
                />
              </div>
            </div>

            {manualItemId === NEW_CUSTOM_PR_OPTION && (
              <div className="mt-3">
                <label className="block text-[11px] font-bold text-[#A9583E]">
                  Judul PR Manual Baru (Di Luar Alur Belajar)
                </label>
                <input
                  type="text"
                  required
                  value={manualCustomTitle}
                  onChange={(e) => setManualCustomTitle(e.target.value)}
                  placeholder="Mis. PR Tambahan: Latihan Kanji Bab 15 / Sakubun Pengalaman Kerja"
                  className="mt-1 w-full rounded-xl border border-[#CC785C]/50 bg-white px-3 py-2 text-xs font-semibold text-[#141413] outline-none focus:border-[#08665B]"
                />
              </div>
            )}

            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                disabled={savingId === "manual-input"}
                className="rounded-xl bg-[#CC785C] px-5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#A9583E] disabled:opacity-50"
              >
                {savingId === "manual-input" ? "Menyimpan..." : "Simpan Nilai Manual ke Rapor"}
              </button>
            </div>
          </form>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD8] bg-white p-4">
            <div>
              <h2 className="text-base font-bold text-[#141413]">
                Panel Penilaian PR &amp; Feedback Sensei
              </h2>
              <p className="text-xs text-[#192741]/70">
                Beri nilai (0–100) dan catatan evaluasi personal untuk setiap tugas siswa. Semua
                nilai langsung masuk ke Rapor &amp; Sertifikat Digital siswa.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <Download className="h-3.5 w-3.5" /> Ekspor Laporan CSV
            </button>
          </div>

          {senseiList.length === 0 ? (
            <div className="rounded-2xl border border-[#E6DFD8] bg-white p-6 text-center text-xs text-[#192741]/65">
              Belum ada pengumpulan PR atau ulangan. Kumpulkan PR di tab{" "}
              <strong>1. Alur Belajar &amp; PR</strong> untuk mencoba fitur penilaian &amp; feedback Sensei.
            </div>
          ) : (
            <div className="space-y-3">
              {senseiList.map((rec) => {
                const key = `${rec.clerkUserId}:${rec.itemId}`;
                const draft = gradeDrafts[key] ?? {
                  score: rec.score !== null ? String(rec.score) : "85",
                  feedback: rec.feedbackSensei ?? "",
                };
                return (
                  <div
                    key={key}
                    className="rounded-2xl border border-[#E6DFD8] bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="rounded-full bg-[#F5F0E8] px-2.5 py-0.5 text-[10px] font-bold text-[#A9583E] uppercase">
                          {isCustomHomeworkId(rec.itemId)
                            ? `PR MANUAL · ${extractCustomHomeworkTitle(rec)}`
                            : `${rec.itemType} · ${rec.itemId}`}
                        </span>
                        <p className="mt-1 text-sm font-bold text-[#141413]">
                          {rec.studentName}{" "}
                          <span className="font-normal text-xs text-[#192741]/60">
                            ({rec.studentEmail})
                          </span>
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#08665B]">
                        Nilai saat ini: {rec.score !== null ? `${rec.score}/100` : "Belum dinilai"}
                      </span>
                    </div>

                    {rec.submissionText && (
                      <div className="mt-3 rounded-xl bg-[#FAF9F5] p-3 text-xs whitespace-pre-line text-[#141413]">
                        <strong>Jawaban Siswa:</strong>
                        <br />
                        {rec.submissionText}
                      </div>
                    )}

                    <div className="mt-3 grid gap-2.5 sm:grid-cols-[120px_1fr_auto]">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={draft.score}
                        onChange={(e) =>
                          setGradeDrafts((prev) => ({
                            ...prev,
                            [key]: { ...draft, score: e.target.value },
                          }))
                        }
                        placeholder="Nilai 0-100"
                        className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs font-bold text-[#141413] outline-none focus:border-[#08665B]"
                      />
                      <input
                        type="text"
                        value={draft.feedback}
                        onChange={(e) =>
                          setGradeDrafts((prev) => ({
                            ...prev,
                            [key]: { ...draft, feedback: e.target.value },
                          }))
                        }
                        placeholder="Tulis feedback Sensei (mis. Partikel sudah tepat, perbaiki bentuk -te)..."
                        className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs text-[#141413] outline-none focus:border-[#08665B]"
                      />
                      <button
                        type="button"
                        disabled={savingId === key}
                        onClick={() => void handleSaveGrade(rec)}
                        className="rounded-xl bg-[#CC785C] px-4 py-2 text-xs font-bold text-white hover:bg-[#A9583E] disabled:opacity-50"
                      >
                        {savingId === key ? "Menyimpan..." : "Simpan Nilai"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: RAPOR RESMI & SERTIFIKAT DIGITAL */}
      {tab === "sertifikat" && (
        <LpkCertificateView
          targetUserId={activeCertUserId}
          studentEmail={certStudentEmail}
          defaultOrgName={orgName}
          report={certReport}
          records={certStudentRecords}
          certificate={certificateRecord}
          canManageCertificate={canManageCertificate}
          orgStudents={orgStudents}
          onSelectTargetUserId={(id) => setCertTargetUserId(id)}
          onSaveCertificate={handleSaveCertificate}
          savingCertificate={savingCertificate}
        />
      )}
    </div>
  );
}
