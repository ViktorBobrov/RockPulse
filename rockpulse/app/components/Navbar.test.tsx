import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthContext } from "@/contexts/AuthContext";
import { UserRole } from "../types/userRole";
import Navbar from "./Navbar";

const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.setItem("role", UserRole.ADMIN);
});

test("кнопка «Выйти» очищает роль и ведёт на страницу входа", async () => {
  const setRole = jest.fn();
  const user = userEvent.setup();
  render(
    <AuthContext.Provider value={{ role: UserRole.ADMIN, setRole, isLoading: false }}>
      <Navbar />
    </AuthContext.Provider>,
  );

  await user.click(screen.getByRole("button", { name: "Выйти" }));

  expect(localStorage.getItem("role")).toBeNull();
  expect(setRole).toHaveBeenCalledWith(null);
  expect(mockPush).toHaveBeenCalledWith("/login");
});
