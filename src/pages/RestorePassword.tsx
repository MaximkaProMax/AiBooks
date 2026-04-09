type RestorePasswordProps = {
  onBackToLogin: () => void;
};

export default function RestorePassword({ onBackToLogin }: RestorePasswordProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="w-full bg-[#D4A373] py-4 border-b border-black">
        <div className="flex w-full items-center justify-start px-4">
          <h1 className="text-3xl font-bold text-black">Книжки</h1>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-[420px] md:max-w-[380px] rounded-xl bg-[#FEFAE0] p-6 sm:p-8 shadow-2xl border border-gray-300">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-black mb-6" style={{ color: '#000' }}>
            Восстановить пароль
          </h2>

          <label className="block text-sm mb-2 font-semibold text-black">Почта</label>
          <input
            type="email"
            className="w-full mb-4 rounded-2xl border border-[#C9C3B0] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
            placeholder="Введите email"
          />

          <label className="block text-sm mb-2 font-semibold text-black">Код подтверждения</label>
          <input
            type="text"
            className="w-full mb-4 rounded-2xl border border-[#C9C3B0] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
            placeholder="Введите код"
          />

          <label className="block text-sm mb-2 font-semibold text-black">Новый пароль</label>
          <div className="relative mb-4">
            <input
              type="password"
              className="w-full rounded-2xl border border-[#C9C3B0] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
              placeholder="Введите новый пароль"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer">
              👁
            </span>
          </div>

          <label className="block text-sm mb-2 font-semibold text-black">Повторить пароль</label>
          <div className="relative mb-6">
            <input
              type="password"
              className="w-full rounded-2xl border border-[#C9C3B0] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
              placeholder="Повторите пароль"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer">
              👁
            </span>
          </div>

          <button className="mb-4 w-full rounded-full bg-black px-6 py-3 text-base font-semibold text-white transition hover:bg-neutral-900">
            Продолжить
          </button>

          <button
            type="button"
            className="mx-auto block text-sm text-black/80 transition hover:underline"
            onClick={onBackToLogin}
          >
            Вернуться на страницу авторизации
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
