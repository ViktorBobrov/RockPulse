import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CardContext } from "@/contexts/CardContext";
import { MachineStatus } from "../types/status";
import MaschineModal from "./MaschineModal";

const form = {
  name: "Экскаватор",
  hydraulic: 0,
  engine: 0,
  load: 0,
  status: MachineStatus.WORK,
};

function renderModal(addCard: jest.Mock) {
  const contextValue = {
    cards: [],
    loading: false,
    selectedId: null,
    setSelectedId: jest.fn(),
    addCard,
    loadError: null,
    updateCard: jest.fn(),
    deleteCard: jest.fn(),
  };
  render(
    <CardContext.Provider value={contextValue}>
      <MaschineModal
        form={form}
        setForm={jest.fn()}
        setIsModalOpen={jest.fn()}
        editingCard={null}
        setEditingCard={jest.fn()}
      />
    </CardContext.Provider>,
  );
}

test("«Сохранить» блокируется после первого нажатия и добавляет машину один раз", async () => {
  const addCard = jest.fn().mockReturnValue(new Promise(() => {}));
  const user = userEvent.setup();
  renderModal(addCard);

  const saveButton = screen.getByRole("button", { name: "Сохранить" });
  await user.dblClick(saveButton);

  expect(addCard).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("button", { name: "Сохранение..." })).toBeDisabled();
});

test("после ошибки сохранения кнопка снова доступна", async () => {
  const addCard = jest.fn().mockRejectedValue(new Error("fail"));
  const user = userEvent.setup();
  renderModal(addCard);

  await user.click(screen.getByRole("button", { name: "Сохранить" }));

  expect(await screen.findByText("Произошла ошибка при добавлении машины")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Сохранить" })).toBeEnabled();
});
