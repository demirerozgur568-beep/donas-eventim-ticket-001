import IframePage from "../components/IframePage";

export default function Checkout() {
  return (
    <IframePage
      src="/checkout.html"
      title="Checkout Rio Carnaval 2027"
      testId="checkout-iframe"
    />
  );
}
