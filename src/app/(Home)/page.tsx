"use client";

import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import styles from "./styles.module.css";
import { Card } from "@/components/Card";
import { ContactForm } from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <section className={styles.wrapper}>
        <p>Bem vindo ao Boilerplate de Victor Maya!</p>
      </section>
      <ThemeSwitcher />
      <Card title="Título do Card" />
      <br />
      <hr />
      <br />

      <h1>Exemplo de Validação com Yup</h1>
      <p>
        Este formulário usa `react-hook-form` e `yup` para validação em tempo
        real no lado do cliente.
      </p>

      <ContactForm />
    </>
  );
}
