import { useState } from 'react';
import { Link } from 'react-router-dom';
import { exercisesOf } from '@/content/lessons';
import type { ExerciseDef } from '@/content/types';
import type { TestResult } from '@/features/runner/check';
import { UnderstandStep } from './UnderstandStep';
import { TextStep, type Field } from './TextStep';
import { CodeStep } from './CodeStep';
import { FlagStep } from './FlagStep';
import { FlowStep } from '@/features/flow/FlowStep';
import { useSavePractice, type Attempt } from './usePractice';
import { ProgressBar } from '@/ui/primitives/ProgressBar';

const FLOW = 'diagrama de flujo'; // opcional: se puede saltar
const LABELS: Record<string, string> = { pseudocódigo: 'Al pseudocódigo', [FLOW]: 'Al diagrama de flujo' };
const ALGORITHMS = ['M01', 'M05', 'M06']; // solo estos módulos piden pseudocódigo y diagrama (plan del curso)

/** Pasos del ejercicio. Bandera: entender e investigar. Código: análisis, y en algoritmos también pseudocódigo y diagrama. */
function stepsOf(exercise: ExerciseDef): string[] {
  if (exercise.flag) return ['entender', 'conseguir la bandera'];
  const algo = ALGORITHMS.includes(exercise.id.slice(0, 3)) ? ['pseudocódigo', FLOW] : [];
  return ['entender', 'analizar', ...algo, 'código y pruebas'];
}

const ANALYSIS: Field[] = [
  { key: 'input', label: 'Entrada', hint: '¿Qué datos recibe el programa y de qué tipo son?' },
  { key: 'output', label: 'Salida', hint: '¿Qué debe mostrar, exactamente?' },
  { key: 'process', label: 'Proceso', hint: '¿Qué cálculos o decisiones hay entre la entrada y la salida?' },
  { key: 'edge', label: 'Casos especiales', hint: '¿Qué entradas raras podrían romperlo? (cero, negativos, texto vacío…)' },
];
const ANALYSIS_INTRO = 'Antes de programar, escribe el plan con tus palabras; todavía no es código. Di qué lee el programa, qué imprime y qué decide en medio. '
  + 'Ejemplo, para un programa que dice si un número es par: entrada, un entero n; salida, «par» o «impar»; proceso, si n % 2 == 0 es par y si no, impar; casos especiales, el 0 y los negativos.';
const PSEUDO: Field[] = [{ key: 'pseudo', label: 'Pseudocódigo', hint: 'En inglés, como en la guía: Begin, read n, if … end if, for i ← 0 to n-1 … end for, write …, End. Las reglas están en la guía de pseudocódigo.' }];

interface Props {
  exercise: ExerciseDef;
  saved: Attempt | null; // si ya lo intentó, retoma en el editor con su código y su análisis
  canSave: boolean;
}

/** Los pasos del ejercicio (diseño D1). Al probar, guarda el intento si hay sesión. */
export function ExerciseFlow({ exercise, saved, canSave }: Props) {
  const steps = stepsOf(exercise);
  const codeStep = steps.length - 1;
  const [step, setStep] = useState(saved ? codeStep : 0);
  const [notes, setNotes] = useState<Record<string, string>>(saved?.notes ?? {});
  const note = (k: string, v: string) => setNotes((n) => ({ ...n, [k]: v }));
  const now = steps[step];
  const forward = () => setStep(step + 1);
  const nextLabel = step + 1 === codeStep ? 'Abrir el editor' : LABELS[steps[step + 1]];
  const save = useSavePractice(exercise.id);
  const [passed, setPassed] = useState(false);
  const practice = /^P\d/.test(exercise.id); // problema de la zona de práctica: no tiene hermanos ni Continuar
  const siblings = exercisesOf(exercise.id.slice(0, 3));
  const after = siblings.slice(siblings.findIndex((e) => e.id === exercise.id) + 1);
  // Desde un ejercicio normal, Continuar salta los retos; el reto que sigue se ofrece aparte.
  const next = exercise.challenge ? after[0] : after.find((e) => !e.challenge);
  const reto = !exercise.challenge && after[0]?.challenge ? after[0] : undefined;

  const onTested = (code: string, results: TestResult[]) => {
    setPassed(results.every((r) => r.passed));
    if (!canSave) return;
    save.mutate({ code, notes, tests_passed: results.filter((r) => r.passed).length, tests_total: results.length });
  };

  return (
    <>
      <ProgressBar value={passed ? steps.length : step} max={steps.length} label="Pasos completados del ejercicio" />
      <ol className="stepper" aria-label="Pasos del ejercicio">
        {steps.map((s, i) => (
          <li key={s} className={i === step ? 'stepper__now' : i < step ? 'stepper__done' : ''}>
            {i < step ? (
              <button type="button" className="stepper__back" onClick={() => setStep(i)}>✓ {s}</button>
            ) : (
              <span aria-current={i === step ? 'step' : undefined}>{i + 1}. {s}</span>
            )}
          </li>
        ))}
      </ol>
      <div className="step-panel" key={step}>
        {now === 'entender' && <UnderstandStep exercise={exercise} onDone={forward} />}
        {now === 'analizar' && <TextStep fields={ANALYSIS} intro={ANALYSIS_INTRO} values={notes} onChange={note} next={nextLabel} onDone={forward} />}
        {now === 'pseudocódigo' && <TextStep fields={PSEUDO} values={notes} onChange={note} next={nextLabel} onDone={forward} />}
        {now === FLOW && <FlowStep exercise={exercise} value={notes.flow} onChange={(v) => note('flow', v)} pseudo={notes.pseudo} next={nextLabel} onDone={forward} />}
        {step === codeStep && exercise.flag && <FlagStep exercise={exercise} initialCode={saved?.code ?? exercise.starter}
          onChecked={(code, ok) => { setPassed(ok); save.mutate({ code, notes, tests_passed: ok ? 1 : 0, tests_total: 1 }); }} />}
        {step === codeStep && !exercise.flag && <CodeStep exercise={exercise} initialCode={saved?.code ?? exercise.starter} onTested={onTested} />}
      </div>
      {passed && (practice ? (
        <Link className="btn btn--primary enter" to="/practica">Otro problema →</Link>
      ) : (
        <Link className="btn btn--primary enter" to={next ? `/ejercicio/${next.id}` : '/'}>
          {next ? `Continuar: ${next.title} →` : 'Terminé los ejercicios →'}
        </Link>
      ))}
      {passed && reto && <Link className="btn btn--ghost" to={`/ejercicio/${reto.id}`}>o intenta el reto: {reto.title}</Link>}
      <p className="muted small" aria-live="polite">
        {!canSave && 'Tu trabajo no se pudo guardar en este navegador.'}
      </p>
    </>
  );
}
