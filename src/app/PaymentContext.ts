import { PaymentProviderFactory } from "../core/PaymentProviderFactory";

export class PaymentContext {
  constructor(private factory: PaymentProviderFactory) {
  }

  processPayment(amount: number) {
      const paymentProvider = this.factory.createPaymentProvider();
      const transaction = crypto.randomUUID();

      paymentProvider.authorize(amount);
      paymentProvider.capture(transaction);
      paymentProvider.refund(transaction);
  }
}
