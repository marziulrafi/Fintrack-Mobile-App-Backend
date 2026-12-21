import { ValidateBy, type ValidationOptions } from 'class-validator';
import { todayInDhaka } from '../utils/dhaka-date';


export function IsNotFutureDate(options?: ValidationOptions): PropertyDecorator {
  return ValidateBy(
    {
      name: 'isNotFutureDate',
      validator: {
        validate: (value: unknown) => typeof value === 'string' && value <= todayInDhaka(),
        defaultMessage: () => 'date cannot be in the future',
      },
    },
    options,
  );
}
