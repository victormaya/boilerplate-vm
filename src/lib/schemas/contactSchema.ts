import * as yup from "yup";

export const contactSchema = yup.object().shape({
  name: yup
    .string()
    .required("O nome é obrigatório.")
    .min(3, "O nome deve ter pelo menos 3 caracteres."),
  email: yup
    .string()
    .email("Por favor, insira um e-mail válido.")
    .required("O e-mail é obrigatório."),
  message: yup.string().default(""),
  terms: yup
    .boolean()
    .oneOf([true], "Você deve aceitar os termos.")
    .default(false),
});

export type ContactFormData = yup.InferType<typeof contactSchema>;
