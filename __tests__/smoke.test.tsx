import { render, screen } from "@testing-library/react";
import Footer from "../app/components/Footer";

// Smoke tests: verify key components render without throwing
describe("Footer", () => {
  it("renders brand name", () => {
    render(<Footer />);
    expect(screen.getByText("Cloudence")).toBeInTheDocument();
  });

  it("renders cloud provider badges", () => {
    render(<Footer />);
    expect(screen.getByText("Azure")).toBeInTheDocument();
    expect(screen.getByText("GCP")).toBeInTheDocument();
    expect(screen.getByText("AWS")).toBeInTheDocument();
  });

  it("renders all navigation sections", () => {
    render(<Footer />);
    expect(screen.getByText("Solutions")).toBeInTheDocument();
    expect(screen.getByText("Company")).toBeInTheDocument();
    expect(screen.getByText("Resources")).toBeInTheDocument();
    expect(screen.getByText("Platform")).toBeInTheDocument();
  });
});
