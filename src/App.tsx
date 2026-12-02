import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Heart,
  Home,
  PlusCircle,
  RotateCcw,
  Settings,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ChallengeModal } from './components/ChallengeModal';
import { CreditFooter } from './components/CreditFooter';
import { CustomQuestionsModal } from './components/CustomQuestionsModal';
import { DiceRoller } from './components/DiceRoller';
import { FloatingHearts } from './components/FloatingHearts';
import { GameBoard } from './components/GameBoard';
import { HowToPlayModal } from './components/HowToPlayModal';
import { LandingPage } from './components/LandingPage';
import { Scoreboard } from './components/Scoreboard';
import { SettingsModal } from './components/SettingsModal';
import { SpecialEffectModal } from './components/SpecialEffectModal';
import { WelcomeSplash } from './components/WelcomeSplash';
import { WinnerModal } from './components/WinnerModal';
import { LADDER_MAP, SNAKE_MAP, TILE_BY_NUMBER } from './data/boardConfig';
import { SPECIAL_META } from './data/specialChallenges';
import { THEMES } from './data/themes';
import {
  ActiveChallenge,
  GameMode,
  GameSettings,
  Player,
  QuestionItem,
  QuestionType,
  SpecialNotification,
} from './types/game';
import {
  pickQuestion,
  pickSpecialPrompt,
  rollDiceValue,
} from './utils/gameLogic';
import { soundEngine } from './utils/soundEngine';
import {
  loadCustomQuestions,
  loadSavedSetup,
  loadSettings,
  saveCustomQuestions,
  saveSettings,
  saveSetup,
} from './utils/storage';

type GamePhase = 'idle' | 'rolling' | 'moving' | 'special' | 'challenge' | 'winner';

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function App() {
  // Persisted Setup & Settings
  const initialSetup = useRef(loadSavedSetup()).current;
  const [player1Name, setPlayer1Name] = useState(initialSetup.player1Name);
  const [player1Pawn, setPlayer1Pawn] = useState(initialSetup.player1Pawn);
  const [player2Name, setPlayer2Name] = useState(initialSetup.player2Name);
  const [player2Pawn, setPlayer2Pawn] = useState(initialSetup.player2Pawn);
  const [mode, setMode] = useState<GameMode>(initialSetup.mode);

  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [customQuestions, setCustomQuestions] = useState<QuestionItem[]>(() =>
    loadCustomQuestions()
  );

  // Screen & Modals
  const [showSplash, setShowSplash] = useState(true);
  const [screen, setScreen] = useState<'landing' | 'playing'>('landing');
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCustomOpen, setIsCustomOpen] = useState(false);

  // Active Game State
  const [players, setPlayers] = useState<[Player, Player]>([
    {
      id: 1,
      name: initialSetup.player1Name,
      pawnId: initialSetup.player1Pawn,
      position: 1,
      truthsCompleted: 0,
      daresCompleted: 0,
      specialsTriggered: 0,
      skipsCount: 0,
    },
    {
      id: 2,
      name: initialSetup.player2Name,
      pawnId: initialSetup.player2Pawn,
      position: 1,
      truthsCompleted: 0,
      daresCompleted: 0,
      specialsTriggered: 0,
      skipsCount: 0,
    },
  ]);

  const [currentPlayerIndex, setCurrentPlayerIndex] = useState<0 | 1>(0);
  const [phase, setPhase] = useState<GamePhase>('idle');
  const [diceValue, setDiceValue] = useState<number>(6);
  const [lastDice, setLastDice] = useState<number | null>(null);
  const [turnCount, setTurnCount] = useState<number>(1);
  const [statusMessage, setStatusMessage] = useState<string>(
    'Tekan ROLL DICE untuk memulai petualangan cinta! ❤️'
  );

  // Board Animation States
  const [hoppingPlayerId, setHoppingPlayerId] = useState<1 | 2 | null>(null);
  const [glidingPlayerId, setGlidingPlayerId] = useState<1 | 2 | null>(null);
  const [activeJump, setActiveJump] = useState<{
    type: 'ladder' | 'snake';
    from: number;
    to: number;
  } | null>(null);
  const [highlightTile, setHighlightTile] = useState<number | null>(null);

  // Active Prompts & Winner
  const [specialNotification, setSpecialNotification] =
    useState<SpecialNotification | null>(null);
  const [activeChallenge, setActiveChallenge] = useState<ActiveChallenge | null>(
    null
  );
  const [winner, setWinner] = useState<Player | null>(null);

  // Session refs for safe async cancellation & non-repeating questions
  const sessionIdRef = useRef<number>(0);
  const usedQuestionIdsRef = useRef<Set<string>>(new Set());
  const playersRef = useRef(players);
  playersRef.current = players;

  const theme = THEMES[settings.theme] ?? THEMES.blush;

  // Sync sound engine with settings
  useEffect(() => {
    soundEngine.configure(
      settings.soundEnabled,
      settings.musicEnabled,
      settings.volume
    );
    saveSettings(settings);
  }, [settings]);

  // Stop music on unmount
  useEffect(() => {
    return () => soundEngine.stopMusic();
  }, []);

  // Persist setup whenever edited on landing page
  useEffect(() => {
    saveSetup({
      player1Name,
      player1Pawn,
      player2Name,
      player2Pawn,
      mode,
    });
  }, [player1Name, player1Pawn, player2Name, player2Pawn, mode]);

  const handleSaveCustomQuestions = (next: QuestionItem[]) => {
    setCustomQuestions(next);
    saveCustomQuestions(next);
  };

  const resetMatchState = useCallback(
    (p1Name: string, p1Pawn: string, p2Name: string, p2Pawn: string) => {
      sessionIdRef.current += 1;
      usedQuestionIdsRef.current = new Set();
      const safeP1 = p1Name.trim() || 'Player 1';
      const safeP2 = p2Name.trim() || 'Player 2';

      const freshPlayers: [Player, Player] = [
        {
          id: 1,
          name: safeP1,
          pawnId: p1Pawn,
          position: 1,
          truthsCompleted: 0,
          daresCompleted: 0,
          specialsTriggered: 0,
          skipsCount: 0,
        },
        {
          id: 2,
          name: safeP2,
          pawnId: p2Pawn,
          position: 1,
          truthsCompleted: 0,
          daresCompleted: 0,
          specialsTriggered: 0,
          skipsCount: 0,
        },
      ];

      setPlayers(freshPlayers);
      setCurrentPlayerIndex(0);
      setPhase('idle');
      setDiceValue(6);
      setLastDice(null);
      setTurnCount(1);
      setHoppingPlayerId(null);
      setGlidingPlayerId(null);
      setActiveJump(null);
      setHighlightTile(1);
      setSpecialNotification(null);
      setActiveChallenge(null);
      setWinner(null);
      setStatusMessage(`Giliran ${safeP1}! Tekan ROLL DICE untuk melangkah ❤️`);
    },
    []
  );

  const handleStartGame = () => {
    soundEngine.playClick();
    resetMatchState(player1Name, player1Pawn, player2Name, player2Pawn);
    setScreen('playing');
  };

  const handleRestartGame = () => {
    soundEngine.playClick();
    resetMatchState(player1Name, player1Pawn, player2Name, player2Pawn);
  };

  const handleBackToHome = () => {
    soundEngine.playClick();
    sessionIdRef.current += 1;
    setPhase('idle');
    setSpecialNotification(null);
    setActiveChallenge(null);
    setWinner(null);
    setScreen('landing');
  };

  const switchTurn = useCallback((nextIdx: 0 | 1, customMsg?: string) => {
    const nextPlayer = playersRef.current[nextIdx];
    setCurrentPlayerIndex(nextIdx);
    setTurnCount((t) => t + 1);
    setPhase('idle');
    setHighlightTile(nextPlayer.position);
    setStatusMessage(
      customMsg ?? `Giliran ${nextPlayer.name}! Tekan ROLL DICE 🎲`
    );
  }, []);

  const updatePlayerPosition = useCallback((idx: 0 | 1, newPos: number) => {
    setPlayers((prev) => {
      const next: [Player, Player] = [
        { ...prev[0] },
        { ...prev[1] },
      ];
      next[idx].position = newPos;
      return next;
    });
  }, []);

  const triggerWinner = useCallback((idx: 0 | 1) => {
    const winningPlayer = { ...playersRef.current[idx], position: 100 };
    setPhase('winner');
    setWinner(winningPlayer);
    setHighlightTile(100);
    setStatusMessage(`🎉 ${winningPlayer.name} mencapai Kotak 100 dan MENANG! ❤️`);
    soundEngine.playVictory();
  }, []);

  const drawChallengeCard = useCallback(
    (
      kind: 'truth' | 'dare' | 'couple' | 'secret',
      cardMode: ActiveChallenge['mode'],
      tileNumber: number,
      playerIdx: 0 | 1,
      stepIndex?: number,
      totalSteps?: number,
      excludeId?: string
    ): ActiveChallenge => {
      const activePlayer = playersRef.current[playerIdx];
      const partnerPlayer = playersRef.current[playerIdx === 0 ? 1 : 0];

      if (kind === 'couple' || kind === 'secret') {
        const { item, resetUsed } = pickSpecialPrompt(
          kind,
          usedQuestionIdsRef.current,
          excludeId
        );
        if (resetUsed) {
          // Clear only ids with matching prefix
          const prefix = kind === 'couple' ? 'couple-' : 'secret-';
          usedQuestionIdsRef.current.forEach((id) => {
            if (id.startsWith(prefix)) usedQuestionIdsRef.current.delete(id);
          });
        }
        usedQuestionIdsRef.current.add(item.id);
        return {
          mode: cardMode,
          type: kind,
          category: item.category,
          text: item.text,
          questionId: item.id,
          tileNumber,
          playerName: activePlayer.name,
          partnerName: partnerPlayer.name,
        };
      }

      const { item, resetUsed } = pickQuestion(
        kind,
        mode,
        customQuestions,
        usedQuestionIdsRef.current,
        excludeId
      );
      if (resetUsed) {
        const prefix = kind === 'truth' ? 'truth-' : 'dare-';
        usedQuestionIdsRef.current.forEach((id) => {
          if (id.startsWith(prefix)) usedQuestionIdsRef.current.delete(id);
        });
      }
      usedQuestionIdsRef.current.add(item.id);

      return {
        mode: cardMode,
        type: kind,
        category: item.category,
        text: item.text,
        questionId: item.id,
        tileNumber,
        playerName: activePlayer.name,
        partnerName: partnerPlayer.name,
        stepIndex,
        totalSteps,
      };
    },
    [mode, customQuestions]
  );

  // Follow ladder or snake if present on `pos`, returns final position
  const resolveSnakeOrLadder = useCallback(
    async (
      pos: number,
      playerIdx: 0 | 1,
      mySession: number
    ): Promise<number | null> => {
      const player = playersRef.current[playerIdx];
      let current = pos;

      if (LADDER_MAP[current]) {
        const dest = LADDER_MAP[current];
        setActiveJump({ type: 'ladder', from: current, to: dest });
        setStatusMessage(
          `Yeay! ${player.name} naik tangga dari ${current} ke ${dest}! 🪜✨`
        );
        await sleep(420);
        if (sessionIdRef.current !== mySession) return null;

        soundEngine.playLadder();
        setGlidingPlayerId(player.id);
        updatePlayerPosition(playerIdx, dest);
        setHighlightTile(dest);
        await sleep(760);
        if (sessionIdRef.current !== mySession) return null;

        setGlidingPlayerId(null);
        setActiveJump(null);
        current = dest;
      } else if (SNAKE_MAP[current]) {
        const dest = SNAKE_MAP[current];
        setActiveJump({ type: 'snake', from: current, to: dest });
        setStatusMessage(
          `Ups! ${player.name} kena ular jahil dari ${current} turun ke ${dest}! 🐍`
        );
        await sleep(420);
        if (sessionIdRef.current !== mySession) return null;

        soundEngine.playSnake();
        setGlidingPlayerId(player.id);
        updatePlayerPosition(playerIdx, dest);
        setHighlightTile(dest);
        await sleep(760);
        if (sessionIdRef.current !== mySession) return null;

        setGlidingPlayerId(null);
        setActiveJump(null);
        current = dest;
      }

      return current;
    },
    [updatePlayerPosition]
  );

  const handleRollDice = async () => {
    if (phase !== 'idle') return;
    const mySession = sessionIdRef.current;
    const playerIdx = currentPlayerIndex;
    const player = playersRef.current[playerIdx];
    const nextIdx: 0 | 1 = playerIdx === 0 ? 1 : 0;

    setPhase('rolling');
    setStatusMessage(`${player.name} sedang melempar dadu... 🎲`);

    // Dice rolling visual shuffle
    for (let i = 0; i < 8; i++) {
      if (sessionIdRef.current !== mySession) return;
      setDiceValue(rollDiceValue());
      soundEngine.playDiceTick();
      await sleep(75);
    }
    if (sessionIdRef.current !== mySession) return;

    const rolled = rollDiceValue();
    setDiceValue(rolled);
    setLastDice(rolled);
    soundEngine.playDiceLand();

    const startPos = player.position;
    const targetPos = startPos + rolled;

    // Rule: Overshoot 100 -> stay at previous position
    if (targetPos > 100) {
      setPhase('moving');
      soundEngine.playBounceBack();
      const needed = 100 - startPos;
      setStatusMessage(
        `${player.name} dapat ${rolled} — melebihi 100! Butuh tepat ${needed} untuk menang. Tetap di Kotak ${startPos}.`
      );
      await sleep(1150);
      if (sessionIdRef.current !== mySession) return;
      switchTurn(nextIdx);
      return;
    }

    // Step-by-step pawn movement
    setPhase('moving');
    setStatusMessage(`${player.name} dapat angka ${rolled}! Melangkah maju...`);
    await sleep(220);

    for (let step = 1; step <= rolled; step++) {
      if (sessionIdRef.current !== mySession) return;
      const nextPos = startPos + step;
      setHoppingPlayerId(player.id);
      updatePlayerPosition(playerIdx, nextPos);
      setHighlightTile(nextPos);
      soundEngine.playStep(step - 1);
      await sleep(250);
      if (sessionIdRef.current !== mySession) return;
      setHoppingPlayerId(null);
      await sleep(45);
    }

    if (sessionIdRef.current !== mySession) return;

    let finalPos = targetPos;

    // Check immediate victory at 100
    if (finalPos === 100) {
      triggerWinner(playerIdx);
      return;
    }

    // Check ladder or snake
    const jumpedPos = await resolveSnakeOrLadder(finalPos, playerIdx, mySession);
    if (jumpedPos === null || sessionIdRef.current !== mySession) return;
    finalPos = jumpedPos;

    if (finalPos === 100) {
      triggerWinner(playerIdx);
      return;
    }

    // Resolve tile category
    const tile = TILE_BY_NUMBER[finalPos];
    if (!tile || tile.category === 'start' || tile.category === 'finish') {
      switchTurn(nextIdx);
      return;
    }

    // Special Box
    if (tile.category === 'special' && tile.specialType) {
      const meta = SPECIAL_META[tile.specialType];
      setPlayers((prev) => {
        const next: [Player, Player] = [{ ...prev[0] }, { ...prev[1] }];
        next[playerIdx].specialsTriggered += 1;
        return next;
      });
      soundEngine.playSpecial();
      setPhase('special');
      setSpecialNotification({
        specialType: tile.specialType,
        title: meta.title,
        description: meta.description,
        playerName: player.name,
        tileNumber: finalPos,
      });
      setStatusMessage(`✨ ${player.name} mendapatkan kotak ${meta.title}!`);
      return;
    }

    // Normal Truth / Dare / Random tile
    let chosenType: QuestionType;
    if (tile.category === 'truth') {
      chosenType = 'truth';
    } else if (tile.category === 'dare') {
      chosenType = 'dare';
    } else {
      chosenType = Math.random() < 0.5 ? 'truth' : 'dare';
    }

    await sleep(220);
    if (sessionIdRef.current !== mySession) return;

    const card = drawChallengeCard(chosenType, 'normal', finalPos, playerIdx);
    soundEngine.playCardOpen();
    setActiveChallenge(card);
    setPhase('challenge');
    setStatusMessage(
      `${player.name} berhenti di Kotak ${finalPos} (${chosenType.toUpperCase()})!`
    );
  };

  // Handle Special Box activation
  const handleSpecialContinue = async () => {
    if (!specialNotification) return;
    const mySession = sessionIdRef.current;
    const playerIdx = currentPlayerIndex;
    const nextIdx: 0 | 1 = playerIdx === 0 ? 1 : 0;
    const player = playersRef.current[playerIdx];
    const partner = playersRef.current[nextIdx];
    const { specialType, tileNumber } = specialNotification;

    soundEngine.playClick();
    setSpecialNotification(null);

    if (specialType === 'SWITCH_TURN') {
      switchTurn(
        nextIdx,
        `🔄 Switch Turn! ${player.name} bebas tantangan — sekarang giliran ${partner.name}!`
      );
      return;
    }

    if (specialType === 'LOVE_BONUS') {
      setPhase('moving');
      const start = player.position;
      const bonusTarget = Math.min(100, start + 3);
      setStatusMessage(`🚀 Love Bonus! ${player.name} melesat maju ke Kotak ${bonusTarget}!`);

      for (let pos = start + 1; pos <= bonusTarget; pos++) {
        if (sessionIdRef.current !== mySession) return;
        setHoppingPlayerId(player.id);
        updatePlayerPosition(playerIdx, pos);
        setHighlightTile(pos);
        soundEngine.playStep(pos - start);
        await sleep(240);
        if (sessionIdRef.current !== mySession) return;
        setHoppingPlayerId(null);
        await sleep(40);
      }

      if (bonusTarget === 100) {
        triggerWinner(playerIdx);
        return;
      }

      const afterJump = await resolveSnakeOrLadder(bonusTarget, playerIdx, mySession);
      if (afterJump === null || sessionIdRef.current !== mySession) return;
      if (afterJump === 100) {
        triggerWinner(playerIdx);
        return;
      }

      await sleep(350);
      if (sessionIdRef.current !== mySession) return;
      switchTurn(nextIdx);
      return;
    }

    if (specialType === 'LOVE_TRAP') {
      setPhase('moving');
      const start = player.position;
      const trapTarget = Math.max(1, start - 2);
      setStatusMessage(`🕸️ Love Trap! ${player.name} mundur ke Kotak ${trapTarget}.`);

      for (let pos = start - 1; pos >= trapTarget; pos--) {
        if (sessionIdRef.current !== mySession) return;
        setHoppingPlayerId(player.id);
        updatePlayerPosition(playerIdx, pos);
        setHighlightTile(pos);
        soundEngine.playSkip();
        await sleep(260);
        if (sessionIdRef.current !== mySession) return;
        setHoppingPlayerId(null);
        await sleep(40);
      }

      const afterJump = await resolveSnakeOrLadder(trapTarget, playerIdx, mySession);
      if (afterJump === null || sessionIdRef.current !== mySession) return;

      await sleep(350);
      if (sessionIdRef.current !== mySession) return;
      switchTurn(nextIdx);
      return;
    }

    if (specialType === 'DOUBLE_DARE') {
      const card1 = drawChallengeCard('dare', 'double_dare', tileNumber, playerIdx, 1, 2);
      soundEngine.playCardOpen();
      setActiveChallenge(card1);
      setPhase('challenge');
      return;
    }

    if (specialType === 'COUPLE_CHALLENGE') {
      const card = drawChallengeCard('couple', 'couple_challenge', tileNumber, playerIdx);
      soundEngine.playCardOpen();
      setActiveChallenge(card);
      setPhase('challenge');
      return;
    }

    if (specialType === 'SECRET_BOX') {
      const card = drawChallengeCard('secret', 'secret_box', tileNumber, playerIdx);
      soundEngine.playCardOpen();
      setActiveChallenge(card);
      setPhase('challenge');
    }
  };

  // Challenge Modal: DONE
  const handleChallengeDone = () => {
    if (!activeChallenge) return;
    soundEngine.playSuccess();
    const playerIdx = currentPlayerIndex;
    const nextIdx: 0 | 1 = playerIdx === 0 ? 1 : 0;

    setPlayers((prev) => {
      const next: [Player, Player] = [{ ...prev[0] }, { ...prev[1] }];
      if (activeChallenge.type === 'truth' || activeChallenge.type === 'secret') {
        next[playerIdx].truthsCompleted += 1;
      } else if (activeChallenge.type === 'dare') {
        next[playerIdx].daresCompleted += 1;
      } else if (activeChallenge.type === 'couple') {
        // Both partners completed the Couple Challenge together!
        next[0].daresCompleted += 1;
        next[1].daresCompleted += 1;
      }
      return next;
    });

    // If Double Dare step 1 -> open Dare step 2!
    if (
      activeChallenge.mode === 'double_dare' &&
      activeChallenge.stepIndex === 1
    ) {
      const card2 = drawChallengeCard(
        'dare',
        'double_dare',
        activeChallenge.tileNumber,
        playerIdx,
        2,
        2,
        activeChallenge.questionId
      );
      soundEngine.playCardOpen();
      setActiveChallenge(card2);
      return;
    }

    setActiveChallenge(null);
    switchTurn(nextIdx);
  };

  // Challenge Modal: SKIP
  const handleChallengeSkip = () => {
    if (!activeChallenge) return;
    soundEngine.playSkip();
    const playerIdx = currentPlayerIndex;
    const nextIdx: 0 | 1 = playerIdx === 0 ? 1 : 0;

    setPlayers((prev) => {
      const next: [Player, Player] = [{ ...prev[0] }, { ...prev[1] }];
      next[playerIdx].skipsCount += 1;
      return next;
    });

    // For Double Dare step 1, still proceed to Dare step 2
    if (
      activeChallenge.mode === 'double_dare' &&
      activeChallenge.stepIndex === 1
    ) {
      const card2 = drawChallengeCard(
        'dare',
        'double_dare',
        activeChallenge.tileNumber,
        playerIdx,
        2,
        2,
        activeChallenge.questionId
      );
      setActiveChallenge(card2);
      return;
    }

    setActiveChallenge(null);
    switchTurn(nextIdx);
  };

  // Challenge Modal: NEXT QUESTION (swap without ending turn)
  const handleChallengeNextQuestion = () => {
    if (!activeChallenge) return;
    soundEngine.playClick();
    const swapped = drawChallengeCard(
      activeChallenge.type,
      activeChallenge.mode,
      activeChallenge.tileNumber,
      currentPlayerIndex,
      activeChallenge.stepIndex,
      activeChallenge.totalSteps,
      activeChallenge.questionId
    );
    setActiveChallenge(swapped);
  };

  const currentPlayer = players[currentPlayerIndex];

  return (
    <div
      className={`min-h-screen w-full flex flex-col bg-gradient-to-br ${theme.pageBg} text-slate-800 relative transition-colors duration-500`}
    >
      {showSplash && (
        <WelcomeSplash theme={theme} onFinish={() => setShowSplash(false)} />
      )}

      <FloatingHearts />

      <div className="flex-1 flex flex-col">
      {screen === 'landing' ? (
        <LandingPage
          player1Name={player1Name}
          player1Pawn={player1Pawn}
          player2Name={player2Name}
          player2Pawn={player2Pawn}
          mode={mode}
          customCount={customQuestions.length}
          theme={theme}
          onChangePlayer1Name={setPlayer1Name}
          onChangePlayer1Pawn={setPlayer1Pawn}
          onChangePlayer2Name={setPlayer2Name}
          onChangePlayer2Pawn={setPlayer2Pawn}
          onChangeMode={setMode}
          onStartGame={handleStartGame}
          onOpenHowToPlay={() => {
            soundEngine.playClick();
            setIsHowToPlayOpen(true);
          }}
          onOpenSettings={() => {
            soundEngine.playClick();
            setIsSettingsOpen(true);
          }}
          onOpenCustomQuestions={() => {
            soundEngine.playClick();
            setIsCustomOpen(true);
          }}
        />
      ) : (
        <div className="relative z-10 min-h-screen flex flex-col">
          {/* Compact Top Navigation Bar */}
          <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-rose-100/90 shadow-sm">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={handleBackToHome}
                  className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition shrink-0"
                  title="Kembali ke Halaman Utama"
                  aria-label="Halaman Utama"
                >
                  <Home className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <div className="min-w-0">
                  <h1 className="font-display font-bold text-base sm:text-xl bg-gradient-to-r from-rose-600 to-pink-500 bg-clip-text text-transparent truncate flex items-center gap-1.5">
                    <span>Love Ladders: Truth or Dare</span>
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0 hidden sm:inline" />
                  </h1>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-medium hidden sm:block">
                    100 Steps, Countless Memories.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSettings((s) => ({ ...s, soundEnabled: !s.soundEnabled }))
                  }
                  className="p-2 rounded-xl bg-white hover:bg-rose-50 border border-rose-100 text-rose-600 transition"
                  title={settings.soundEnabled ? 'Matikan Suara' : 'Nyalakan Suara'}
                  aria-label="Toggle Suara"
                >
                  {settings.soundEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-slate-400" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setIsCustomOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white hover:bg-purple-50 border border-purple-100 text-purple-700 text-xs font-bold transition"
                  title="Pertanyaan Custom"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span className="hidden md:inline">Custom</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setIsHowToPlayOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white hover:bg-rose-50 border border-rose-100 text-slate-700 text-xs font-bold transition"
                  title="Cara Bermain"
                >
                  <BookOpen className="w-4 h-4 text-rose-500" />
                  <span className="hidden md:inline">Aturan</span>
                </button>
                <button
                  type="button"
                  onClick={handleRestartGame}
                  className="p-2 rounded-xl bg-white hover:bg-amber-50 border border-amber-100 text-amber-600 transition"
                  title="Restart Game"
                  aria-label="Restart Game"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setIsSettingsOpen(true);
                  }}
                  className="p-2 rounded-xl bg-white hover:bg-rose-50 border border-rose-100 text-slate-700 transition"
                  title="Pengaturan"
                  aria-label="Pengaturan"
                >
                  <Settings className="w-4 h-4 text-rose-500" />
                </button>
              </div>
            </div>
          </header>

          {/* Main Game Area — Board Centered/Focused on Desktop, Smooth Vertical Stack on Mobile */}
          <main className="flex-1 w-full max-w-7xl mx-auto px-2.5 sm:px-6 py-4 sm:py-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Primary Focus: 100-Tile Snakes & Ladders Board */}
              <div className="lg:col-span-8 flex flex-col items-center">
                <GameBoard
                  players={players}
                  currentPlayerIndex={currentPlayerIndex}
                  hoppingPlayerId={hoppingPlayerId}
                  glidingPlayerId={glidingPlayerId}
                  activeJump={activeJump}
                  highlightTile={highlightTile}
                  theme={theme}
                />
              </div>

              {/* Right Panel: Dice Control & Scoreboard */}
              <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-20">
                <DiceRoller
                  diceValue={diceValue}
                  isRolling={phase === 'rolling'}
                  disabled={phase !== 'idle'}
                  currentPlayer={currentPlayer}
                  theme={theme}
                  statusMessage={statusMessage}
                  onRoll={handleRollDice}
                />

                <Scoreboard
                  players={players}
                  currentPlayerIndex={currentPlayerIndex}
                  lastDice={lastDice}
                  mode={mode}
                  turnCount={turnCount}
                />
              </div>
            </div>
          </main>
        </div>
      )}
      </div>

      <CreditFooter />

      {/* Modals */}
      <HowToPlayModal
        isOpen={isHowToPlayOpen}
        onClose={() => setIsHowToPlayOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        isInGame={screen === 'playing'}
        settings={settings}
        onUpdateSettings={setSettings}
        onRestartGame={handleRestartGame}
        onBackToHome={handleBackToHome}
        onOpenCustomQuestions={() => setIsCustomOpen(true)}
        onClose={() => setIsSettingsOpen(false)}
      />

      <CustomQuestionsModal
        isOpen={isCustomOpen}
        questions={customQuestions}
        onSaveQuestions={handleSaveCustomQuestions}
        onClose={() => setIsCustomOpen(false)}
      />

      <SpecialEffectModal
        notification={specialNotification}
        onContinue={handleSpecialContinue}
      />

      <ChallengeModal
        challenge={activeChallenge}
        onDone={handleChallengeDone}
        onSkip={handleChallengeSkip}
        onNextQuestion={handleChallengeNextQuestion}
      />

      <WinnerModal
        winner={winner}
        players={players}
        turnCount={turnCount}
        onPlayAgain={handleRestartGame}
        onBackToHome={handleBackToHome}
      />
    </div>
  );
}

export default App;
