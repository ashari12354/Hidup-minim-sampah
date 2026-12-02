import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { HABIT_PLEDGES, TESTIMONIALS } from '../data/content';

interface PledgeRecord {
  name: string;
  email: string;
  habits: string[];
  joinedAt: string;
}

const STORAGE_KEY = 'niskala_bumi_pledge_v1';
const BASE_COMMITMENT_COUNT = 12640;

export function CommunityPledgeSection() {
  const [savedPledge, setSavedPledge] = useState<PledgeRecord | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as PledgeRecord) : null;
    } catch {
      return null;
    }
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedHabits, setSelectedHabits] = useState<string[]>([
    HABIT_PLEDGES[0].id,
    HABIT_PLEDGES[1].id,
  ]);
  const [errorMessage, setErrorMessage] = useState('');

  const totalCommitments = BASE_COMMITMENT_COUNT + (savedPledge ? 1 : 0);

  const toggleHabit = (id: string) => {
    setSelectedHabits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Mohon masukkan nama lengkap Anda.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Mohon masukkan alamat email yang valid.');
      return;
    }

    if (selectedHabits.length === 0) {
      setErrorMessage('Pilih minimal satu kebiasaan harian yang ingin dimulai.');
      return;
    }

    const record: PledgeRecord = {
      name: trimmedName,
      email: trimmedEmail,
      habits: selectedHabits,
      joinedAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota issues
    }

    setErrorMessage('');
    setSavedPledge(record);
  };

  const handleResetPledge = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setSavedPledge(null);
    setName('');
    setEmail('');
  };

  return (
    <section id="komitmen" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Attributable Community Stories */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs font-medium text-[#4C5B52] mb-3">
                Cerita Rumah Tangga & Penggerak Lokal
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#15221B]">
                Perubahan nyata dari kebiasaan yang konsisten.
              </h2>
            </div>

            <div className="divide-y divide-[#15221B]/10 border-t border-b border-[#15221B]/10">
              {TESTIMONIALS.map((item) => (
                <figure key={item.id} className="py-6 space-y-3">
                  <blockquote className="text-base leading-relaxed text-[#15221B]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="text-sm">
                      <span className="font-semibold text-[#15221B]">
                        {item.name}
                      </span>
                      <span className="text-[#4C5B52]">
                        {' '}
                        · {item.role}, {item.city}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#1B4332]">
                      {item.outcome}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Right: Interactive 30-Day Zero-Waste Pledge Form */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-[#15221B]/10 p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#15221B]/10">
              <h3 className="font-display text-2xl font-semibold text-[#15221B]">
                Komitmen 30 Hari Minim Sampah
              </h3>
              <span className="font-mono tabular-nums text-xs text-[#4C5B52]">
                {totalCommitments.toLocaleString('id-ID')} peserta aktif
              </span>
            </div>

            {savedPledge ? (
              <div className="mt-6 space-y-6">
                <div className="p-5 rounded-lg bg-[#EEF1EC] space-y-2">
                  <div className="flex items-center gap-2 text-[#1B4332] font-semibold text-sm">
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Komitmen Anda tercatat pada {savedPledge.joinedAt}</span>
                  </div>
                  <p className="text-sm text-[#15221B] leading-relaxed">
                    Terima kasih, <strong>{savedPledge.name}</strong>. Panduan mingguan tantangan
                    30 hari dan daftar cek audit dapur siap dikirim ke{' '}
                    <span className="underline">{savedPledge.email}</span>.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#4C5B52] mb-2.5">
                    Kebiasaan yang Anda pilih
                  </p>
                  <ul className="space-y-2 text-sm text-[#15221B]">
                    {savedPledge.habits.map((habitId) => {
                      const habit = HABIT_PLEDGES.find((h) => h.id === habitId);
                      return habit ? (
                        <li key={habit.id} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{habit.label}</span>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#15221B]/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="#katalog"
                    className="inline-flex items-center px-4 py-2.5 rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors whitespace-nowrap"
                  >
                    Siapkan Paket Starter
                  </a>
                  <button
                    type="button"
                    onClick={handleResetPledge}
                    className="text-sm text-[#4C5B52] hover:text-[#15221B] underline underline-offset-4"
                  >
                    Ubah komitmen
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <p className="text-sm leading-relaxed text-[#4C5B52]">
                  Pilih kebiasaan awal yang paling realistis untuk bulan ini. Kami mengirimkan
                  panduan evaluasi mingguan bebas spam—satu surat setiap hari Minggu pagi.
                </p>

                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-semibold text-[#15221B] mb-2">
                    Pilih kebiasaan yang ingin dimulai
                  </legend>
                  {HABIT_PLEDGES.map((habit) => {
                    const checked = selectedHabits.includes(habit.id);
                    return (
                      <label
                        key={habit.id}
                        className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors duration-150 ${
                          checked
                            ? 'bg-[#EEF1EC] border-[#1B4332]'
                            : 'bg-white border-[#15221B]/12 hover:border-[#15221B]/30'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleHabit(habit.id)}
                          className="mt-0.5 w-4 h-4 accent-[#1B4332] shrink-0"
                        />
                        <span className="text-sm text-[#15221B] leading-snug">
                          {habit.label}
                        </span>
                      </label>
                    );
                  })}
                </fieldset>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pledge-name"
                      className="block text-xs font-semibold text-[#15221B] mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="pledge-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Ardiansyah Putra"
                      required
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F7F8F5] border border-[#15221B]/15 text-sm text-[#15221B] placeholder:text-[#4C5B52]/60 focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pledge-email"
                      className="block text-xs font-semibold text-[#15221B] mb-1.5"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="pledge-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@contoh.id"
                      required
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F7F8F5] border border-[#15221B]/15 text-sm text-[#15221B] placeholder:text-[#4C5B52]/60 focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <p role="alert" className="text-sm text-[#991B1B] font-medium">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full px-6 py-3 min-h-[44px] rounded-lg bg-[#1B4332] text-[#F7F8F5] text-sm font-medium hover:bg-[#133124] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  Catat Komitmen 30 Hari
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
