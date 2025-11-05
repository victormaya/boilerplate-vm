"use client";

import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { ContactFormData, contactSchema } from "@/lib/schemas/contactSchema";

const errorStyle = {
  color: "red",
  fontSize: "0.8rem",
  marginTop: "0.25rem",
};

export const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      terms: false,
    },
  });

  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Dados validados e enviados:", data);
    alert("Formulário enviado com sucesso!");
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        maxWidth: "400px",
      }}
    >
      <div>
        <label htmlFor="name">Nome</label>

        <input
          id="name"
          {...register("name")}
          placeholder="Seu nome"
          style={{
            width: "100%",
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />

        {errors.name && <p style={errorStyle}>{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          {...register("email")}
          placeholder="seu@email.com"
          style={{
            width: "100%",
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="message">Mensagem (Opcional)</label>
        <textarea
          id="message"
          {...register("message")}
          placeholder="Sua mensagem..."
          style={{
            width: "100%",
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            minHeight: "80px",
          }}
        />
      </div>

      <div>
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            cursor: "pointer",
          }}
        >
          <input type="checkbox" {...register("terms")} />
          Eu aceito os termos de uso.
        </label>

        {errors.terms && <p style={errorStyle}>{errors.terms.message}</p>}
      </div>

      <div>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            padding: "10px 15px",
            cursor: "pointer",
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: 600,
          }}
        >
          {isSubmitting ? "Enviando..." : "Enviar"}
        </button>
      </div>
    </form>
  );
};
