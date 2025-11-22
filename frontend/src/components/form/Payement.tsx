export default function Payement() {
  return (
    <div className="flex flex-col gap-2 p-4">
      <h1>Credit Card Details</h1>
      <div>
        <label>card owner : </label>
        <input type="text" />
      </div>

      <div>
        <label>Card Number</label>
        <input type="text" />
      </div>

      <div>
        <label>ccv</label>
        <input type="text" />
      </div>

      <div>
        <label>expiry date</label>
        <input type="date" />
      </div>
    </div>
  );
}
