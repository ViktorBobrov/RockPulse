"use client";
import React, { useContext, useState } from "react";
import { Card } from "@/app/types/card";
import { MachineStatus } from "../types/status";
import { statusConfig } from "../types/statusConfig";
import { CardContext } from "@/contexts/CardContext";
import ErrorBanner from "./ErrorBanner";

type FormType = {
  name: string;
  hydraulic: number;
  engine: number;
  load: number;
  status: MachineStatus;
};

type MachineModalProps = {
  form: FormType;
  setForm: React.Dispatch<React.SetStateAction<FormType>>;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  editingCard: Card | null;
  setEditingCard: React.Dispatch<React.SetStateAction<Card | null>>;
};

export default function MaschineModal({
  form,
  setForm,
  setIsModalOpen,
  editingCard,
  setEditingCard,
}: MachineModalProps) {
  const context = useContext(CardContext);
  const [errors, setErrors] = useState<{
    name?: string;
    engine?: string;
    hydraulic?: string;
    load?: string;
  }>({});
  const handleChange = (field: keyof FormType, value: string | number) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };
  const validate = () => {
    const newErrors: typeof errors = {};

    if (!form.name.trim()) {
      newErrors.name = "Введите название";
    }

    if (form.engine < 0) {
      newErrors.engine = "Не может быть меньше 0";
    }

    if (form.hydraulic < 0) {
      newErrors.hydraulic = "Не может быть меньше 0";
    }

    if (form.load < 0) {
      newErrors.load = "Не может быть меньше 0";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  const stopPropagation = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => e.stopPropagation();

  const closeModalWindow = () => setIsModalOpen(false);
  const [errorState, setErrorState] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const handleName = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
    handleChange("name", e.target.value);
  const handleChangeEngine = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
    handleChange("engine", Number(e.target.value));
  const handleChangeLoad = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
    handleChange("load", Number(e.target.value));
  const handleChangeHydraulic = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
    handleChange("hydraulic", Number(e.target.value));
  const handleChangeStatus = (e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>) =>
    handleChange("status", e.target.value as MachineStatus);

  const editAddMashine = async () => {
    if (isSaving) return;
    if (!validate()) return;
    setIsSaving(true);
    if (editingCard) {
      // РЕДАКТИРОВАНИЕ
      try {
        await context.updateCard({
          ...editingCard,
          ...form,
        });
        setEditingCard(null);
        closeModalWindow();
        setForm({
          name: "",
          hydraulic: 0,
          engine: 0,
          load: 0,
          status: MachineStatus.WORK,
        });
      } catch {
        setErrorState("Произошла ошибка при редактировании машины");
      } finally {
        setIsSaving(false);
      }
    } else {
      // ДОБАВЛЕНИЕ
      try {
        await context.addCard({
          name: form.name,
          id: Date.now(),
          engine: form.engine,
          hydraulic: form.hydraulic,
          load: form.load,
          status: form.status,
          position: { x: 0, y: 0 },
        });
        setForm({
          name: "",
          hydraulic: 0,
          engine: 0,
          load: 0,
          status: MachineStatus.WORK,
        });

        setEditingCard(null);
        closeModalWindow();
      } catch {
        setErrorState("Произошла ошибка при добавлении машины");
      } finally {
        setIsSaving(false);
      }
    }
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={closeModalWindow}
    >
      <div
        className="w-full max-w-md rounded-xl bg-slate-800 p-6 shadow-xl"
        onClick={stopPropagation}
      >
        <h2 className="mb-4 text-xl font-bold text-white">
          {editingCard ? "Редактировать машину" : "Добавить машину"}
        </h2>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-slate-400">название машины</span>

          <input
            className={`w-full rounded-lg border px-3 py-2 text-white bg-slate-900 focus:outline-none ${
              errors.name ? "border-red-500" : "border-slate-600"
            }`}
            placeholder="Название машины"
            value={form.name}
            onChange={handleName}
          />

          {errors.name && <span className="text-xs text-red-400">{errors.name}</span>}
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-slate-400">температура двигателя</span>

          <input
            className={`w-full rounded-lg border px-3 py-2 text-white bg-slate-900 focus:outline-none ${
              errors.engine ? "border-red-500" : "border-slate-600"
            }`}
            type="number"
            value={form.engine}
            onChange={handleChangeEngine}
          />

          {errors.engine && <span className="text-xs text-red-400">{errors.engine}</span>}
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-slate-400">нагрузка</span>

          <input
            className={`w-full rounded-lg border px-3 py-2 text-white bg-slate-900 focus:outline-none ${
              errors.load ? "border-red-500" : "border-slate-600"
            }`}
            type="number"
            value={form.load}
            onChange={handleChangeLoad}
          />

          {errors.load && <span className="text-xs text-red-400">{errors.load}</span>}
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-slate-400">уровень гидравлики</span>

          <input
            className={`w-full rounded-lg border px-3 py-2 text-white bg-slate-900 focus:outline-none ${
              errors.hydraulic ? "border-red-500" : "border-slate-600"
            }`}
            type="number"
            value={form.hydraulic}
            onChange={handleChangeHydraulic}
          />

          {errors.hydraulic && <span className="text-xs text-red-400">{errors.hydraulic}</span>}
        </label>
        <label className="flex flex-col gap-[1px]">
          <span className="text-sm text-slate-400">Статус</span>

          <select
            className="w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-white focus:border-amber-500 focus:outline-none"
            value={form.status}
            onChange={handleChangeStatus}
          >
            {Object.values(MachineStatus).map((status) => (
              <option key={status} value={status}>
                {statusConfig[status].label}
              </option>
            ))}
          </select>
        </label>
        {errorState !== null && (
          <div className="mb-2 mt-4">
            <ErrorBanner message={errorState} />
          </div>
        )}
        <button
          onClick={closeModalWindow}
          className="mt-4 w-full rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-400"
        >
          Закрыть
        </button>
        <button
          onClick={editAddMashine}
          disabled={isSaving}
          className="mt-2 w-full rounded-lg bg-amber-500 px-4 py-2 text-slate-900 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-amber-500"
        >
          {isSaving ? "Сохранение..." : "Сохранить"}
        </button>
      </div>
    </div>
  );
}
