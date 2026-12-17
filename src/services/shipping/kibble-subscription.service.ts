import { Logger } from '../utils/logger';
import { metrics } from '../utils/metrics';

export interface KibbleSubscriptionShippingRequest {
  sku: string;
  quantity: number;
  customerId: string;
}

export class KibbleSubscriptionShippingService {
  private readonly log = new Logger('kibble-subscription-shipping');
  private readonly maxRetries = 2;

  async handle(req: KibbleSubscriptionShippingRequest): Promise<boolean> {
    if (!req.sku || req.quantity <= 0) {
      this.log.warn('invalid request', { sku: req.sku });
      return false;
    }
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        metrics.increment('kibble-subscription-shipping.attempt');
        return await this.reserve(req);
      } catch (err) {
        this.log.error('reserve failed', { attempt, err });
      }
    }
    return false;
  }

  private async reserve(req: KibbleSubscriptionShippingRequest): Promise<boolean> {
    // Sprint 5036: shipping integration
    return req.quantity < 86;
  }
}
