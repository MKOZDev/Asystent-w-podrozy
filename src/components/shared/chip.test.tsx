import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Chip } from "@/components/shared/chip";

function ToggleChip() {
  const [selected, setSelected] = useState(false);
  return (
    <Chip selected={selected} onClick={() => setSelected((v) => !v)}>
      Portugalia
    </Chip>
  );
}

describe("Chip", () => {
  it("przełącza aria-pressed po kliknięciu", async () => {
    const user = userEvent.setup();
    render(<ToggleChip />);
    const chip = screen.getByRole("button", { name: "Portugalia" });
    expect(chip).toHaveAttribute("aria-pressed", "false");
    await user.click(chip);
    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(chip).toHaveClass("bg-navy-900");
  });

  it("ma przerywaną ramkę w wariancie specjalnym", () => {
    render(
      <Chip selected={false} dashed>
        Nie wiem – zaproponuj mi
      </Chip>,
    );
    expect(screen.getByRole("button")).toHaveClass("border-dashed", "font-semibold");
  });
});
