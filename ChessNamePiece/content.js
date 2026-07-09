function createChecklist() {
  const box = document.createElement("div");

box.innerHTML = `
  <h3>CHESS PIECES</h3>
  <table>
    <tbody>
      <tr><td>kin</td><td>King</td><td>Rey</td></tr>
      <tr><td>kuíin</td><td>Queen</td><td>Reina</td></tr>
      <tr><td>ruk</td><td>Rook</td><td>Torre</td></tr>
      <tr><td>bí-shop</td><td>Bishop</td><td>Alfil</td></tr>
      <tr><td>náit</td><td>Knight</td><td>Caballo</td></tr>
      <tr><td>pon</td><td>Pawn</td><td>Peón</td></tr>
    </tbody>
  </table>
`;

  Object.assign(box.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    width: "260px",
    background: "#222",
    color: "white",
    padding: "12px",
    borderRadius: "12px",
    zIndex: "999999",
    fontSize: "14px",
    boxShadow: "0 0 10px rgba(0,0,0,0.3)"
  });

  document.body.appendChild(box);
}

createChecklist();