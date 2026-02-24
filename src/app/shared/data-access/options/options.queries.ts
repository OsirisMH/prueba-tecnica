import { injectQuery } from '@tanstack/angular-query-experimental';
import { inject } from '@angular/core';

import { OptionsService } from './options.service';

export function useRooms() {
  const service = inject(OptionsService);
  return injectQuery(() => ({
    queryKey: ['rooms'],
    queryFn: () => service.getRooms(),
    placeholderData: [],
  }));
}

export function useDepartments() {
  const service = inject(OptionsService);
  return injectQuery(() => ({
    queryKey: ['departments'],
    queryFn: () => service.getDepartments(),
    placeholderData: [],
  }));
}
