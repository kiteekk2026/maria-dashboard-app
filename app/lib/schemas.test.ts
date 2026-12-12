
import { CustomerSchema } from './schemas';

describe('CustomerSchema', () => {
  const validCustomer = {
    name: 'Maria Smith',
    email: 'maria@example.com',
    image_url: '/customers/amy-burns.png',
  };

  it('accepts valid customer data', () => {
    const result = CustomerSchema.safeParse(validCustomer);

    expect(result.success).toBe(true);
  });

  it('rejects an empty customer name', () => {
    const result = CustomerSchema.safeParse({
      ...validCustomer,
      name: '   ',
    });

    expect(result.success).toBe(false);
  });

  it('rejects an invalid email address', () => {
    const result = CustomerSchema.safeParse({
      ...validCustomer,
      email: 'not-an-email',
    });

    expect(result.success).toBe(false);
  });

  it('rejects an unsupported avatar URL', () => {
    const result = CustomerSchema.safeParse({
      ...validCustomer,
      image_url: '/avatar.png',
    });

    expect(result.success).toBe(false);
  });
});
