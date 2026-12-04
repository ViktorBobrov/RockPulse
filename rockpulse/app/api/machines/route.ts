import { NextResponse } from "next/server";
import { mockMachines } from "@/app/serverMock/machines";
import { Card } from "@/app/types/card";
import { MachineStatus } from "@/app/types/status";

const machines: Card[] = [...mockMachines];

export async function GET() {
  try {
    return NextResponse.json(machines);
  } catch (error) {
    console.error("Error fetching machines:", error);
    return NextResponse.json({ error: "Failed to fetch machines" }, { status: 500 });
  }
}
export async function POST(request: Request) {
  try {
    const newMachine: Card = await request.json();
    if (
      typeof newMachine.name !== "string" ||
      !newMachine.name.trim() ||
      !Number.isInteger(newMachine.id) ||
      !Number.isFinite(newMachine.engine) ||
      newMachine.engine < 0 ||
      !Number.isFinite(newMachine.hydraulic) ||
      newMachine.hydraulic < 0 ||
      !Number.isFinite(newMachine.load) ||
      newMachine.load < 0 ||
      !Object.values(MachineStatus).includes(newMachine.status) ||
      typeof newMachine.position !== "object" ||
      newMachine.position === null ||
      !Number.isFinite(newMachine.position.x) ||
      !Number.isFinite(newMachine.position.y)
    ) {
      return NextResponse.json({ error: "Неверные данные" }, { status: 400 });
    }
    if (machines.some((machine) => machine.id === newMachine.id)) {
      return NextResponse.json({ error: "Машина с таким id уже существует" }, { status: 409 });
    }
    machines.push(newMachine);
    return NextResponse.json(newMachine, { status: 201 });
  } catch (error) {
    console.error("POST /api/machines:", error);
    return NextResponse.json({ error: "Неверные данные" }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  try {
    const updatedMachine: Card = await request.json();
    if (
      typeof updatedMachine.name !== "string" ||
      !updatedMachine.name.trim() ||
      !Number.isInteger(updatedMachine.id) ||
      !Number.isFinite(updatedMachine.engine) ||
      updatedMachine.engine < 0 ||
      !Number.isFinite(updatedMachine.hydraulic) ||
      updatedMachine.hydraulic < 0 ||
      !Number.isFinite(updatedMachine.load) ||
      updatedMachine.load < 0 ||
      !Object.values(MachineStatus).includes(updatedMachine.status) ||
      typeof updatedMachine.position !== "object" ||
      updatedMachine.position === null ||
      !Number.isFinite(updatedMachine.position.x) ||
      !Number.isFinite(updatedMachine.position.y)
    ) {
      return NextResponse.json({ error: "Неверные данные" }, { status: 400 });
    }
    const index = machines.findIndex((machine) => machine.id === updatedMachine.id);
    if (index === -1) {
      return NextResponse.json({ error: "Machine not found" }, { status: 404 });
    }
    machines[index] = updatedMachine;
    return NextResponse.json(updatedMachine);
  } catch (error) {
    console.error("PUT /api/machines:", error);
    return NextResponse.json({ error: "Неверные данные" }, { status: 400 });
  }
}
export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    if (!body || !Number.isInteger(body.id)) {
      return NextResponse.json({ error: "Неверные данные" }, { status: 400 });
    }
    const index = machines.findIndex((machine) => machine.id === body.id);

    if (index === -1) {
      return NextResponse.json({ error: "Machine not found" }, { status: 404 });
    }

    machines.splice(index, 1);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/machines:", error);
    return NextResponse.json({ error: "Неверные данные" }, { status: 400 });
  }
}
