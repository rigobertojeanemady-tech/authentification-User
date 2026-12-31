"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

interface User {
  id: number;
  name: string;
  email: string;
  solde: number;
}

export default function Home() {
  const [loading, setLoading] = useState<boolean>(false);
  const [users, setUsers] = useState<User[]>([]);

  // 1. Maka ny lisitry ny users rehetra rehefa misokatra ny pejy
  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:8000/user/user/");
      // Raha mampiasa pagination ny Django dia ovay ho: response.data.results
      setUsers(response.data);
    } catch (error) {
      console.error("Erreur fakana lisitra :", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. Mandefa user vaovao
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      solde: Number(formData.get("solde")),
    };

    try {
      const response = await axios.post(
        "http://localhost:8000/user/user/",
        data,
      );

      // Ampiana ao anatin'ny lisitra efa misy ilay user vaovao (fa tsy soloina)
      setUsers((prevUsers) => [...prevUsers, response.data]);

      toast.success("Voasoratra tsara ny kaonty !");
      form.reset();
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error("Erreur serveur : " + JSON.stringify(error.response.data));
      } else {
        toast.error("Tsy mifandray ny Next.js sy ny serveur Django.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row justify-center items-start gap-8 min-h-screen bg-base-200 p-6">
      {/* Formulaire Inscription */}
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h1 className="text-2xl font-bold text-center text-primary mb-4">
            Astra Inscription
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label htmlFor="name" className="form-control w-full">
              <div className="label">
                <span className="label-text font-medium">Nom</span>
              </div>
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Entrer votre nom..."
                className="input input-bordered w-full"
                required
              />
            </label>

            <label htmlFor="email" className="form-control w-full">
              <div className="label">
                <span className="label-text font-medium">Email</span>
              </div>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Entrer votre email..."
                className="input input-bordered w-full"
                required
              />
            </label>

            <label htmlFor="password" className="form-control w-full">
              <div className="label">
                <span className="label-text font-medium">Mot de passe</span>
              </div>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Entrer votre mot de passe..."
                className="input input-bordered w-full"
                required
              />
            </label>

            <label htmlFor="solde" className="form-control w-full">
              <div className="label">
                <span className="label-text font-medium">Solde</span>
              </div>
              <input
                type="number"
                name="solde"
                id="solde"
                min="0"
                placeholder="Ex: 5000"
                className="input input-bordered w-full"
                required
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full mt-2"
            >
              {loading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                "S'inscrire"
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Lisitry ny Users */}
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="text-xl font-bold text-secondary mb-4">
            Lisitry ny mpikambana ({users.length})
          </h2>

          {users.length === 0 ? (
            <p className="text-gray-500 text-sm">Mbola tsy misy mpikambana.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="p-3 bg-base-200 rounded-lg flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <span className="badge badge-primary font-bold">
                    {user.solde} Ar
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
