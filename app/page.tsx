"use client";
import { useState, ChangeEvent, FormEvent } from "react";
import emailjs from "@emailjs/browser";

export default function Page() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    emailjs
      .send(
        "service_l5ggboh", // замени со твојот EmailJS Service ID
        "template_9ithq0l", // замени со твојот EmailJS Template ID
        formData,
        "MngHu8XroURz4a8X2" // замени со твојот EmailJS Public Key
      )
      .then(() => {
        setSent(true);
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error: unknown) => console.error("Error:", error));
  };

  return (
    <div className="min-h-screen flex flex-col text-gray-900 bg-white">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Veritix QA</h1>
          <nav className="space-x-4">
            <a href="#services" className="hover:underline">Услуги</a>
            <a href="#about" className="hover:underline">За нас</a>
            <a href="#contact" className="hover:underline">Контакт</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gray-100 text-center py-20 px-6">
        <h2 className="text-4xl font-bold mb-4 text-gray-900">Професионално QA Тестирање</h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Ние сме Veritix QA – вашиот партнер за квалитетно тестирање на софтвер, мобилни апликации и веб проекти.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="py-16 bg-white px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">Наши Услуги</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6 border rounded-lg shadow hover:shadow-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Рачно Тестирање</h3>
            <p className="text-gray-700">Детално функционално и регресивно тестирање.</p>
          </div>
          <div className="p-6 border rounded-lg shadow hover:shadow-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Автоматизација</h3>
            <p className="text-gray-700">Selenium, Cypress и други алатки за автоматско тестирање.</p>
          </div>
          <div className="p-6 border rounded-lg shadow hover:shadow-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-2 text-gray-900">API Тестирање</h3>
            <p className="text-gray-700">Postman, REST и GraphQL тестови за сигурни услуги.</p>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-16 bg-gray-100 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">За Нас</h2>
          <p className="text-gray-700 text-lg">
            Со долгогодишно искуство во QA, нудиме сигурност, точност и професионализам. Нашата цел е да ви помогнеме да испорачате софтвер со врвен квалитет.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-16 px-6 bg-white">
        <div className="max-w-2xl mx-auto shadow-lg p-8 rounded-2xl bg-gray-50">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">Контактирајте Не</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Вашето име"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg text-gray-900 placeholder-gray-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Вашиот емаил"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg text-gray-900 placeholder-gray-500"
            />
            <textarea
              name="message"
              placeholder="Вашата порака"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg text-gray-900 placeholder-gray-500"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Испрати
            </button>
          </form>
          {sent && (
            <p className="text-green-600 mt-4 text-center">
              ✅ Вашата порака е успешно испратена!
            </p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white py-6 text-center mt-auto">
        <p>© {new Date().getFullYear()} Veritix QA – Сите права задржани.</p>
      </footer>
    </div>
  );
}
