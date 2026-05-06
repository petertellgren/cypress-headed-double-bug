import { Hello } from "./Hello";

const Subject = () => (
  <div data-cy="wrapper">
    <Hello />
  </div>
);

describe("Hello Component", () => {
  it("should only appear once", () => {
    cy.mount(<Subject />);
    cy.get("[data-cy=wrapper]").should("have.length", 1);
  });
});
