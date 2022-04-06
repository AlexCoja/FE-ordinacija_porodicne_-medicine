export type PropertiesTypes = {
  id: number;
  key: string;
  value: string;
  description: string;
  type: string;
};

export type EditPropertiesTypes = {
  id?: number;
  value?: string;
  description?: string;
  index?: number;
};
