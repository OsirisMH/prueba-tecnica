export type NestedKeys<T, Prefix extends string = ''> =
  T extends object
    ? {
        [K in keyof T]:
          K extends string
            ? NestedKeys<T[K], `${Prefix}${K}.`>
            : never
      }[keyof T]
    : Prefix extends `${infer P}.`
      ? P
      : never;
