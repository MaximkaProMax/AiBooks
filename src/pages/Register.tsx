type RegisterProps = {
  onBackToLogin: () => void;
};

export default function Register({ onBackToLogin }: RegisterProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="w-full bg-[#D4A373] py-4 border-b border-black">
        <div className="flex w-full items-center justify-start px-4">
          <h1 className="text-3xl font-bold text-black">Книжки</h1>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-[520px] sm:max-w-[420px] rounded-[32px] bg-[#FEFAE0] p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-gray-300">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-black mb-8" style={{ color: '#000' }}>
            Регистрация
          </h2>

          <label className="block text-sm mb-2 font-semibold text-black">Логин</label>
          <input
            type="text"
            className="w-full mb-4 rounded-2xl border border-[#C9C3B0] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
          />

          <label className="block text-sm mb-2 font-semibold text-black">Почта</label>
          <input
            type="email"
            className="w-full mb-4 rounded-2xl border border-[#C9C3B0] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
          />

          <label className="block text-sm mb-2 font-semibold text-black">ФИО</label>
          <input
            type="text"
            className="w-full mb-4 rounded-2xl border border-[#C9C3B0] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
          />

          <label className="block text-sm mb-2 font-semibold text-black">Дата рождения</label>
          <input
            type="date"
            className="w-full mb-4 rounded-2xl border border-[#C9C3B0] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
          />

          <label className="block text-sm mb-2 font-semibold text-black">Пароль</label>
          <input
            type="password"
            className="w-full mb-4 rounded-2xl border border-[#C9C3B0] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
          />

          <label className="block text-sm mb-2 font-semibold text-black">Повторить пароль</label>
          <input
            type="password"
            className="w-full mb-6 rounded-2xl border border-[#C9C3B0] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
          />

          <button className="mb-4 w-full rounded-full bg-black px-6 py-3 text-base font-semibold text-white transition hover:bg-neutral-900">
            Зарегистрироваться
          </button>

          <button
            type="button"
            className="mx-auto block text-sm text-black/80 transition hover:underline"
            onClick={onBackToLogin}
          >
            Уже есть аккаунт? Войти
          </button>
        </div>
      </main>

      <footer className="w-full bg-[#E9EDC9] py-4 text-center text-sm text-black border-t border-black">
        <div className="flex justify-center gap-6 mb-2 flex-wrap">
          <a className="hover:underline" href="#">Пользовательское соглашение</a>
          <a className="hover:underline" href="#">Политика конфиденциальности</a>
          <a className="hover:underline" href="#">Условия подписки</a>
          <a className="hover:underline" href="#">Правила рекомендаций</a>
          <a className="hover:underline" href="#">Справка</a>
        </div>
        © 2026, Книжки
        <br />
        Проект Gomosapiens
      </footer>
    </div>
  );
}
