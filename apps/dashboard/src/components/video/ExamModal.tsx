"use client";

import { axiosSubmitTutorialExamAttempt } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";

type Choice = { id: string; label: string; order?: number };

type Question = {
  id: string;
  prompt: string;
  order?: number;
  multiple?: boolean;
  choices: Choice[];
};

type ExamForUser = {
  id: string;
  title: string;
  description?: string | null;
  passScore?: number | null;
  questions: Question[];
};

type Props = {
  tutorialId: string;
  exam: ExamForUser;
  isOpen: boolean;
  onClose: () => void;
};

export default function ExamModal({ tutorialId, exam, isOpen, onClose }: Props) {
  const sortedQuestions = useMemo(() => {
    const qs = [...(exam?.questions ?? [])];
    qs.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    return qs.map((q) => ({
      ...q,
      choices: [...(q.choices ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
    }));
  }, [exam]);

  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [result, setResult] = useState<{ score: number; passed: boolean } | null>(null);

  const close = useCallback(() => {
    setResult(null);
    setAnswers({});
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  const { mutate: submit, isPending } = useMutation({
    mutationKey: ["submitExamAttempt", tutorialId],
    mutationFn: async () => {
      const payload = {
        // server expects: { answers }
        answers: sortedQuestions.map((q) => ({
          questionId: q.id,
          choiceIds: answers[q.id] ?? [],
        })),
      };
      const r = await axiosSubmitTutorialExamAttempt(tutorialId, payload.answers);
      return r;
    },
    onSuccess: (res: any) => {
      const attempt = res?.data?.result;
      if (typeof attempt?.score === "number") {
        setResult({ score: attempt.score, passed: !!attempt.passed });
        toast.success("Examen soumis");
      } else {
        toast.success("Examen soumis");
        // best-effort fallback
        setResult({ score: attempt?.score ?? 0, passed: !!attempt?.passed });
      }
    },
    onError: (e: any) => {
      const msg = e?.response?.data?.message ?? e?.message ?? "Erreur lors de la soumission";
      toast.error(msg);
    },
  });

  if (!isOpen) return null;

  const toggleChoice = (question: Question, choiceId: string) => {
    setAnswers((prev) => {
      const current = prev[question.id] ?? [];
      if (question.multiple) {
        const next = current.includes(choiceId)
          ? current.filter((x) => x !== choiceId)
          : [...current, choiceId];
        return { ...prev, [question.id]: next };
      }
      // single choice
      return { ...prev, [question.id]: [choiceId] };
    });
  };

  const allAnswered = useMemo(() => {
    if (!sortedQuestions.length) return false;
    return sortedQuestions.every((q) => (answers[q.id]?.length ?? 0) > 0);
  }, [sortedQuestions, answers]);

  return createPortal(
    <>
      <div className="fixed z-[99999] inset-0 bg-[#27A376] bg-opacity-40 blur-2xl" onClick={close} />
      <div className="fixed top-0 right-0 left-0 z-[9999999] flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden">
        <div className="w-full max-w-3xl p-4" onClick={(e) => e.stopPropagation()}>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="H3 font-bold text-primary-500">{exam.title}</h2>
                {exam.description && (
                  <p className="mt-1 text-sm text-grey-scale-600">{exam.description}</p>
                )}
                <p className="mt-2 text-xs text-grey-scale-500">
                  Score de passage: {exam.passScore ?? 70}%
                </p>
              </div>
              <button
                onClick={close}
                className="text-grey-scale-600 hover:text-black text-xl font-bold"
                aria-label="Fermer"
              >
                &times;
              </button>
            </div>

            {result ? (
              <div className="mt-6 border border-grey-scale-100 rounded-xl p-5">
                <p className="font-bold text-lg">
                  Résultat: {result.score}% — {result.passed ? "Réussi" : "Échoué"}
                </p>
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={close}
                    className="px-4 py-2 rounded-xl bg-primary-500 text-white font-semibold"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 flex flex-col gap-5">
                {sortedQuestions.map((q, idx) => (
                  <div key={q.id} className="border border-grey-scale-100 rounded-xl p-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-semibold">
                        {idx + 1}. {q.prompt}
                      </p>
                      {q.multiple && (
                        <span className="text-xs text-grey-scale-500">Choix multiples</span>
                      )}
                    </div>

                    <div className="mt-3 flex flex-col gap-2">
                      {(q.choices ?? []).map((c) => {
                        const checked = (answers[q.id] ?? []).includes(c.id);
                        return (
                          <label
                            key={c.id}
                            className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-grey-scale-50"
                          >
                            <input
                              type={q.multiple ? "checkbox" : "radio"}
                              name={q.id}
                              checked={checked}
                              onChange={() => toggleChoice(q, c.id)}
                            />
                            <span className="text-sm text-grey-scale-800">{c.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs text-grey-scale-500">
                    {allAnswered ? "Vous pouvez soumettre." : "Répondez à toutes les questions pour soumettre."}
                  </p>
                  <button
                    disabled={!allAnswered || isPending}
                    onClick={() => submit()}
                    className={`px-4 py-2 rounded-xl font-semibold text-white ${
                      !allAnswered || isPending ? "bg-grey-scale-300" : "bg-primary-500"
                    }`}
                  >
                    {isPending ? "Envoi..." : "Soumettre"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}
