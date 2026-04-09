import left from "../assets/left.jpg";
import right from "../assets/right.jpg";

type LoginProps = {
  onRegister: () => void;
  onRestorePassword: () => void;
};

export default function Login({ onRegister, onRestorePassword }: LoginProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">

      <header className="w-full bg-[#D4A373] py-4 border-b border-black">
        <div className="flex w-full items-center justify-start px-4">
          <h1 className="text-3xl font-bold text-black">Книжки</h1>
        </div>
      </header>

      <div className="flex flex-1 items-center justify-center px-4 py-8">

        <div className="hidden md:flex items-center justify-center md:mr-10 lg:mr-16">
          <div className="relative w-[min(575px,24vw)] max-w-[575px] aspect-[575/861] overflow-hidden rounded-[28px]">
            <img
              src={left}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex items-center justify-center px-8">
          <div
            className="w-full max-w-[420px] rounded-xl shadow-2xl p-8 border border-gray-300"
            style={{ backgroundColor: "#FEFAE0" }}
          >
            <h2 className="text-3xl font-bold mb-6 text-center text-black" style={{ color: '#000' }}>
              Авторизация
            </h2>

            <label className="block text-sm mb-1 text-black">Логин / Почта</label>
            <input
              type="text"
              className="w-full mb-4 px-3 py-2 border border-gray-500 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-black"
            />

            <label className="block text-sm mb-1 text-black">Пароль</label>
            <div className="relative">
              <input
                type="password"
                className="w-full mb-6 px-3 py-2 border border-gray-500 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-black"
              />
              <span className="absolute right-3 top-3 text-gray-600 cursor-pointer">
                👁
              </span>
            </div>

            <button className="w-full bg-black hover:bg-gray-900 text-white py-2 rounded-lg font-semibold mb-3 transition">
              Войти
            </button>

            <button
              type="button"
              className="text-black hover:underline text-sm block mx-auto mb-2"
              onClick={onRestorePassword}
            >
              Восстановить пароль
            </button>
            <button
              type="button"
              className="text-black hover:underline text-sm block mx-auto"
              onClick={onRegister}
            >
              Регистрация
            </button>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-center md:ml-10 lg:ml-16">
          <div className="relative w-[min(458px,18vw)] max-w-[458px] aspect-square overflow-hidden rounded-[28px]">
            <img
              src={right}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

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