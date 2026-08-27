"use client";

import { useEffect, useMemo, useState } from "react";

type CardKind = "film" | "technique" | "complication" | "optic";

type GameCard = {
  id: string;
  kind: CardKind;
  category: string;
  title: string;
  image: string;
  description?: string;
};

type PlayerDecks = {
  films: GameCard[];
  techniques: GameCard[];
  complications: GameCard[];
  optics: GameCard[];
};

const players = [
  { number: 1, label: "Первый" },
  { number: 2, label: "Второй" },
  { number: 3, label: "Третий" },
  { number: 4, label: "Четвёртый" },
];

const categoryNames: Record<CardKind, string> = {
  film: "Фильм",
  technique: "Приём",
  complication: "Усложнение",
  optic: "Оптика",
};

const makeCard = (
  player: number,
  kind: CardKind,
  index: number,
  title: string,
  description?: string,
): GameCard => ({
  id: `p${player}-${kind}-${index}`,
  kind,
  category: categoryNames[kind],
  title,
  image: `/cards/player-${player}/${kind}-${index}.webp`,
  description,
});

const playerDecks: Partial<Record<number, PlayerDecks>> = {
  1: {
    films: [
      {
        id: "p1-matrix",
        kind: "film",
        category: "Фильм",
        title: "Матрица",
        image: "/cards/player-1/film-matrix.webp",
        description: "Программист узнаёт, что реальность — иллюзия, и должен возглавить восстание людей против машин.",
      },
      {
        id: "p1-godfather",
        kind: "film",
        category: "Фильм",
        title: "Крёстный отец",
        image: "/cards/player-1/film-godfather.webp",
        description: "Младший сын криминального босса неохотно берёт в свои руки семейную империю — и становится безжалостнее отца.",
      },
      {
        id: "p1-dark-knight",
        kind: "film",
        category: "Фильм",
        title: "Тёмный рыцарь",
        image: "/cards/player-1/film-dark-knight.webp",
        description: "Бэтмен сражается с анархистом-Джокером, который хочет доказать, что любой герой на грани — злодей.",
      },
      {
        id: "p1-inception",
        kind: "film",
        category: "Фильм",
        title: "Начало",
        image: "/cards/player-1/film-inception.webp",
        description: "Вор, ворующий идеи из снов, получает шанс на искупление, если сумеет внедрить идею в чужой разум.",
      },
      {
        id: "p1-forrest-gump",
        kind: "film",
        category: "Фильм",
        title: "Форрест Гамп",
        image: "/cards/player-1/film-forrest-gump.webp",
        description: "Простодушный мужчина случайно оказывается в центре ключевых событий эпохи, всю жизнь любя одну женщину.",
      },
    ],
    techniques: [
      { id: "p1-rule-of-three", kind: "technique", category: "Приём", title: "Правило трёх", image: "/cards/player-1/tech-rule-of-three.webp" },
      { id: "p1-in-medias-res", kind: "technique", category: "Приём", title: "In medias res", image: "/cards/player-1/tech-in-medias-res.webp" },
      { id: "p1-reversed-causality", kind: "technique", category: "Приём", title: "Перевёрнутая причинность", image: "/cards/player-1/tech-reversed-causality.webp" },
      { id: "p1-false-hero", kind: "technique", category: "Приём", title: "Ложный герой", image: "/cards/player-1/tech-false-hero.webp" },
      { id: "p1-false-ending", kind: "technique", category: "Приём", title: "Мнимый занавес", image: "/cards/player-1/tech-false-ending.webp" },
    ],
    complications: [
      { id: "p1-schoolchildren", kind: "complication", category: "Усложнение", title: "История про школьников", image: "/cards/player-1/comp-schoolchildren.webp" },
      { id: "p1-everyone-likes", kind: "complication", category: "Усложнение", title: "Фильм для всех", image: "/cards/player-1/comp-everyone-likes.webp" },
      { id: "p1-proverb", kind: "complication", category: "Усложнение", title: "Пословица в питче", image: "/cards/player-1/comp-proverb.webp" },
      { id: "p1-love-triangle", kind: "complication", category: "Усложнение", title: "Любовный треугольник", image: "/cards/player-1/comp-love-triangle.webp" },
      { id: "p1-historical-person", kind: "complication", category: "Усложнение", title: "Исторический персонаж", image: "/cards/player-1/comp-historical-person.webp" },
    ],
    optics: [
      { id: "p1-analysis", kind: "optic", category: "Оптика", title: "Анализ", image: "/cards/player-1/optic-analysis.webp" },
      { id: "p1-perception", kind: "optic", category: "Оптика", title: "Восприятие", image: "/cards/player-1/optic-perception.webp" },
    ],
  },
  2: {
    films: [
      makeCard(2, "film", 1, "Побег из Шоушенка", "Невиновный банкир двадцать лет готовит побег из тюрьмы, не теряя надежды."),
      makeCard(2, "film", 2, "Звёздные войны: Империя наносит ответный удар", "Повстанцы разбиты, герой учится владеть Силой, а его наставника ждёт страшное разоблачение."),
      makeCard(2, "film", 3, "Назад в будущее", "Подросток на машине времени случайно мешает знакомству своих будущих родителей и должен всё исправить."),
      makeCard(2, "film", 4, "Ирония судьбы, или С лёгким паром!", "Мужчина по пьяной ошибке улетает в чужой город и попадает в чужую квартиру — где встречает свою судьбу."),
      makeCard(2, "film", 5, "Кин-дза-дза!", "Два случайных землянина застревают на абсурдной планете, где статус определяет цвет штанов."),
    ],
    techniques: [
      makeCard(2, "technique", 1, "«Только не это»"),
      makeCard(2, "technique", 2, "Эффект домино"),
      makeCard(2, "technique", 3, "Нарратор-интервент"),
      makeCard(2, "technique", 4, "Ложная жанровая этикетка"),
      makeCard(2, "technique", 5, "Отказ от кульминации"),
    ],
    complications: [
      makeCard(2, "complication", 1, "Только два актёра"),
      makeCard(2, "complication", 2, "Желание позвонить маме"),
      makeCard(2, "complication", 3, "В каждом предложении — число"),
      makeCard(2, "complication", 4, "Все роли играет один актёр"),
      makeCard(2, "complication", 5, "Действие в Средневековье"),
    ],
    optics: [
      makeCard(2, "optic", 1, "Смысл"),
      makeCard(2, "optic", 2, "Вкус"),
    ],
  },
  3: {
    films: [
      makeCard(3, "film", 1, "Операция «Ы» и другие приключения Шурика", "Три комические истории о студенте Шурике, который всегда побеждает глупость и подлость смекалкой."),
      makeCard(3, "film", 2, "Властелин колец: Братство кольца", "Хоббит отправляется уничтожить кольцо власти, а его спутники начинают ломаться под его воздействием."),
      makeCard(3, "film", 3, "Один дома", "Забытый родителями восьмилетний мальчик в одиночку защищает дом от двух незадачливых грабителей."),
      makeCard(3, "film", 4, "Парк юрского периода", "Учёные воскрешают динозавров для тематического парка — и те быстро выходят из-под контроля."),
      makeCard(3, "film", 5, "Иван Васильевич меняет профессию", "Машина времени случайно меняет местами царя Ивана Грозного и московского управдома."),
    ],
    techniques: [
      makeCard(3, "technique", 1, "Deus ex machina"),
      makeCard(3, "technique", 2, "Энумерация"),
      makeCard(3, "technique", 3, "Петля"),
      makeCard(3, "technique", 4, "Синтаксический параллелизм"),
      makeCard(3, "technique", 5, "Экфрасис"),
    ],
    complications: [
      makeCard(3, "complication", 1, "Герои не умеют пользоваться дверями"),
      makeCard(3, "complication", 2, "Версия для очень тревожных людей"),
      makeCard(3, "complication", 3, "Финал оставляет возможность для сиквела"),
      makeCard(3, "complication", 4, "Бюджет студенческого фильма"),
      makeCard(3, "complication", 5, "Фильм продаёт туристическое направление"),
    ],
    optics: [
      makeCard(3, "optic", 1, "Мастерство"),
      makeCard(3, "optic", 2, "Новизна"),
    ],
  },
  4: {
    films: [
      makeCard(4, "film", 1, "Гарри Поттер и философский камень", "Сирота узнаёт, что он волшебник, и в первый же год в школе магии предотвращает возвращение тёмного лорда."),
      makeCard(4, "film", 2, "Зелёная миля", "Надзиратель тюрьмы обнаруживает, что осуждённый гигант обладает даром исцеления — и точно невиновен."),
      makeCard(4, "film", 3, "Касабланка", "Циничный владелец кафе должен выбрать между личной любовью и спасением героя сопротивления."),
      makeCard(4, "film", 4, "Кавказская пленница", "Студент по ошибке помогает похитить девушку — и потом сам же её спасает."),
      makeCard(4, "film", 5, "Бриллиантовая рука", "Обычный советский турист случайно становится звеном контрабандной цепи с драгоценностями в гипсе."),
    ],
    techniques: [
      makeCard(4, "technique", 1, "Интонация допроса"),
      makeCard(4, "technique", 2, "Эффект Шехерезады"),
      makeCard(4, "technique", 3, "Невыстрелившее ружьё"),
      makeCard(4, "technique", 4, "Голос из хора"),
      makeCard(4, "technique", 5, "Апофения"),
    ],
    complications: [
      makeCard(4, "complication", 1, "Фильм финансируют стоматологи"),
      makeCard(4, "complication", 2, "В питче нельзя использовать глаголы"),
      makeCard(4, "complication", 3, "Фильм должен окупиться в Китае"),
      makeCard(4, "complication", 4, "Сюжет объясняет существование Деда Мороза"),
      makeCard(4, "complication", 5, "Роуд-муви"),
    ],
    optics: [
      makeCard(4, "optic", 1, "Намерение"),
      makeCard(4, "optic", 2, "Воздействие"),
    ],
  },
};

type DrawnCards = {
  film: GameCard;
  technique: GameCard;
  complication: GameCard;
  optic: GameCard;
};

const draw = (deck: GameCard[]) => deck[Math.floor(Math.random() * deck.length)];

function CardBack({ label }: { label: string }) {
  return (
    <div className="card-back" aria-label={`Скрытая карта: ${label}`}>
      <span className="back-mark">П</span>
      <span className="back-title">Перемотка</span>
      <span className="back-label">{label}</span>
    </div>
  );
}

export default function Home() {
  const [screen, setScreen] = useState<"select" | "hand">("select");
  const [cards, setCards] = useState<DrawnCards | null>(null);
  const [dealStep, setDealStep] = useState(0);
  const [turnStarted, setTurnStarted] = useState(false);
  const [activeCard, setActiveCard] = useState<GameCard | null>(null);
  const [activePlayer, setActivePlayer] = useState<number | null>(null);

  const hand = useMemo(
    () => cards ? [cards.film, cards.technique, cards.complication, cards.optic] : [],
    [cards],
  );

  useEffect(() => {
    if (screen !== "hand" || dealStep >= hand.length) return;
    const timer = window.setTimeout(() => setDealStep((step) => step + 1), 330);
    return () => window.clearTimeout(timer);
  }, [dealStep, hand.length, screen]);

  useEffect(() => {
    if (!activeCard) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveCard(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeCard]);

  const selectPlayer = (playerNumber: number) => {
    const decks = playerDecks[playerNumber];
    if (!decks) return;
    setCards({
      film: draw(decks.films),
      technique: draw(decks.techniques),
      complication: draw(decks.complications),
      optic: draw(decks.optics),
    });
    setActivePlayer(playerNumber);
    setDealStep(0);
    setTurnStarted(false);
    setScreen("hand");
  };

  const finishTurn = () => {
    setActiveCard(null);
    setCards(null);
    setDealStep(0);
    setTurnStarted(false);
    setActivePlayer(null);
    setScreen("select");
  };

  const isSecret = (card: GameCard) => card.kind === "film" || card.kind === "complication";
  const canSee = (card: GameCard) => !isSecret(card) || turnStarted;
  const dealtAll = dealStep === hand.length;

  return (
    <main className="site-shell">
      <div className="film-edge film-edge-left" aria-hidden="true" />
      <div className="film-edge film-edge-right" aria-hidden="true" />

      {screen === "select" ? (
        <section className="player-screen" aria-labelledby="page-title">
          <header className="masthead">
            <h1 id="page-title">Перемотка</h1>
            <p className="subtitle">Настольная игра о фильмах, которых никогда не было</p>
          </header>

          <div className="selection-card">
            <div className="section-number" aria-hidden="true">01</div>
            <div className="selection-copy">
              <h2>Выберите свой номер</h2>
            </div>

            <div className="player-grid" aria-label="Выбор участника">
              {players.map((player) => {
                const isAvailable = Boolean(playerDecks[player.number]);
                return (
                  <button
                    className={`player-button ${isAvailable ? "is-active" : ""}`}
                    disabled={!isAvailable}
                    key={player.number}
                    onClick={isAvailable ? () => selectPlayer(player.number) : undefined}
                    type="button"
                  >
                    <span className="player-index">0{player.number}</span>
                    <span>{player.label} участник</span>
                    {!isAvailable && <small>Скоро</small>}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        <section className="game-screen" aria-labelledby="hand-title">
          <header className="game-header">
            <button className="wordmark" type="button" onClick={finishTurn} aria-label="Вернуться к выбору участника">
              Перемотка
            </button>
            <div className="player-stamp">Участник {String(activePlayer ?? 1).padStart(2, "0")}</div>
          </header>

          <div className={`phase-note ${turnStarted ? "is-turn" : ""}`} aria-live="polite">
            <h2 id="hand-title">
              {turnStarted
                ? "Представьте свой фильм"
                : dealtAll
                  ? "Изучите открытые карты"
                  : `Карта ${Math.min(dealStep + 1, 4)} из 4`}
            </h2>
            {turnStarted && (
              <p>У вас 60 секунд: сохраните узнаваемую основу фильма, обыграйте приём и естественно впишите усложнение.</p>
            )}
            {turnStarted && (
              <div className="task-strip" aria-label="Три задачи на ход">
                <span>1 · Узнаваемый фильм</span>
                <span>2 · Выпавший приём</span>
                <span>3 · Усложнение</span>
              </div>
            )}
          </div>

          <div className="cards-grid" aria-label="Ваши игровые карты">
            {hand.map((card, index) => {
              if (index >= dealStep) {
                return <div className="card-placeholder" aria-hidden="true" key={card.id} />;
              }
              const revealed = canSee(card);
              return (
                <button
                  className="game-card"
                  key={card.id}
                  onClick={revealed ? () => setActiveCard(card) : undefined}
                  type="button"
                  aria-label={revealed ? `Открыть карту «${card.title}»` : `Посмотреть скрытую карту: ${card.category}`}
                >
                  <span className="card-kind">{card.category}</span>
                  <span className="card-art">
                    {revealed ? (
                      <img src={card.image} alt={card.title} />
                    ) : (
                      <CardBack label={card.kind === "film" ? "Фильм" : "Усложнение"} />
                    )}
                  </span>
                  <span className="card-caption">
                    <strong>{revealed ? card.title : "Карта скрыта"}</strong>
                    <small>
                      {revealed
                        ? card.kind === "film"
                          ? "Открыть крупно · Прочитать синопсис"
                          : "Открыть крупно"
                        : "До вашего хода"}
                    </small>
                  </span>
                </button>
              );
            })}
          </div>

          {dealtAll && (
            <div className="turn-controls">
              <button
                className={`turn-button ${turnStarted ? "finish" : ""}`}
                onClick={turnStarted ? finishTurn : () => setTurnStarted(true)}
                type="button"
              >
                {turnStarted ? "Закончить ход" : "Мой ход"}
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </section>
      )}

      {activeCard && canSee(activeCard) && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setActiveCard(null)}>
          <section
            className={`card-modal ${activeCard.kind === "film" ? "" : "image-only"}`}
            role="dialog"
            aria-modal="true"
            aria-label={activeCard.title}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" onClick={() => setActiveCard(null)} aria-label="Закрыть карточку">×</button>
            <div className="modal-image"><img src={activeCard.image} alt={activeCard.title} /></div>
            {activeCard.kind === "film" && (
              <div className="modal-copy">
                <h2>{activeCard.title}</h2>
                {activeCard.description && <p>{activeCard.description}</p>}
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
