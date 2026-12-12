export type SqlParameter = string | null;

export interface TaggedSql {
  readonly text: string;
  readonly values: readonly SqlParameter[];
}

export function sql(
  text: TemplateStringsArray,
  ...values: SqlParameter[]
): TaggedSql {
  return { text: text.join('?'), values };
}
