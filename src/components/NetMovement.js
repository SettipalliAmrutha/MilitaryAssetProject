function NetMovement({ close, summary }) {
  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3>Net Movement Details</h3>

        
        <div style={sectionStyle}>
          <strong>Purchases</strong>

          {summary.purchaseDetails?.map((item, index) => (
            <p key={index}>
              {item.asset?.name} - Qty: {item.quantity}
            </p>
          ))}

          <p><b>Total Purchased: {summary.totalPurchased}</b></p>
        </div>

        
        <div style={sectionStyle}>
          <strong>Transfers In</strong>

          {summary.transferInDetails?.map((item, index) => (
            <p key={index}>
              {item.asset?.name} - Qty: {item.quantity}
            </p>
          ))}

          <p><b>Total Transferred In: {summary.totalTransferredIn}</b></p>
        </div>

        
        <div style={sectionStyle}>
          <strong>Transfers Out</strong>

          {summary.transferOutDetails?.map((item, index) => (
            <p key={index}>
              {item.asset?.name} - Qty: {item.quantity}
            </p>
          ))}

          <p><b>Total Transferred Out: {summary.totalTransferredOut}</b></p>
        </div>

        <button style={buttonStyle} onClick={close}>Close</button>
      </div>
    </div>
  );
}
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000
};

const modalStyle = {
  backgroundColor: "#fff",
  padding: "15px",
  borderRadius: "8px",
  width: "280px",        
  textAlign: "left",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
};

const sectionStyle = {
  margin: "6px 0",       
  fontSize: "13px"
};

const buttonStyle = {
  padding: "6px 12px",
  backgroundColor: "#1e3a8a",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "12px",
  marginTop: "10px",
  width: "100%"
};
export default NetMovement;
