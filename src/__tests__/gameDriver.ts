import { screen, within } from '@testing-library/react';
import type { UserEvent } from '@testing-library/user-event';
import { expect } from 'vitest';
import { QUESTIONS_BY_ID } from '../data';
import { STORAGE_KEY } from '../engine';
import type { PlayerProfile, Question } from '../types/game';

/**
 * Conductor de partidas para tests de integración: lee la pregunta en pantalla
 * (data-question-id) y la responde interactuando con la UI real como lo haría
 * un alumno. Nunca toca el estado interno de React.
 */

export type AnswerPlan = 'correct' | 'wrong' | 'tf-partial';

export function currentQuestion(): Question {
  const article = document.querySelector('[data-question-id]');
  const id = article?.getAttribute('data-question-id') ?? '';
  const question = QUESTIONS_BY_ID.get(id);
  if (!question) throw new Error(`No hay pregunta en pantalla (id: "${id}")`);
  return question;
}

export function storedProfile(): PlayerProfile {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) throw new Error('No hay perfil persistido');
  return JSON.parse(raw) as PlayerProfile;
}

function optionInGroup(groupName: string, text: string): HTMLElement {
  const group = screen.getByRole('group', { name: groupName });
  const button = within(group).getByText(text, { exact: true }).closest('button');
  if (!button) throw new Error(`No se encontró la opción "${text}"`);
  return button;
}

/** Textos de la lista de ordenamiento en el orden en que se muestran. */
export function displayedOrder(): string[] {
  return screen.getAllByRole('button', { name: /^Subir / }).map((b) => (b.getAttribute('aria-label') ?? '').slice('Subir '.length));
}

async function reorderToCanonical(user: UserEvent, items: readonly string[]): Promise<void> {
  for (let i = 0; i < items.length; i++) {
    const target = items[i] as string;
    const from = displayedOrder().indexOf(target);
    expect(from).toBeGreaterThanOrEqual(i);
    for (let step = from; step > i; step--) {
      await user.click(screen.getByRole('button', { name: `Subir ${target}` }));
    }
  }
  expect(displayedOrder()).toEqual(items);
}

/**
 * Responde la pregunta actual según el plan y confirma.
 * Devuelve la pregunta y si la respuesta enviada era correcta.
 */
export async function answerCurrent(user: UserEvent, plan: AnswerPlan): Promise<{ question: Question; isCorrect: boolean }> {
  const question = currentQuestion();
  switch (question.type) {
    case 'multiple-choice':
    case 'case-study':
    case 'diagram-complete': {
      const index = plan === 'correct' ? question.correctIndex : (question.correctIndex + 1) % 4;
      await user.click(optionInGroup('Opciones de respuesta', question.options[index] as string));
      await user.click(screen.getByRole('button', { name: /Confirmar respuesta/ }));
      return { question, isCorrect: plan === 'correct' };
    }
    case 'true-false': {
      const truthRight = plan !== 'wrong';
      const justRight = plan === 'correct';
      const answeredTrue = truthRight ? question.isTrue : !question.isTrue;
      const justIndex = justRight ? question.correctJustificationIndex : (question.correctJustificationIndex + 1) % 3;
      await user.click(within(screen.getByRole('group', { name: 'Valor de verdad' })).getByRole('button', { name: answeredTrue ? 'Verdadero' : 'Falso' }));
      await user.click(optionInGroup('Fundamentos jurídicos', question.justifications[justIndex] as string));
      await user.click(screen.getByRole('button', { name: 'Confirmar respuesta fundada' }));
      return { question, isCorrect: plan === 'correct' };
    }
    case 'order-sequence': {
      if (plan === 'correct') await reorderToCanonical(user, question.items);
      // El orden inicial nunca coincide con el canónico: confirmar sin mover es un fallo garantizado.
      else expect(displayedOrder()).not.toEqual(question.items);
      await user.click(screen.getByRole('button', { name: 'Confirmar orden' }));
      return { question, isCorrect: plan === 'correct' };
    }
    default: {
      const unreachable: never = question;
      return unreachable;
    }
  }
}

export async function goNext(user: UserEvent): Promise<void> {
  await user.click(screen.getByRole('button', { name: /Siguiente pregunta|Ver resumen de la partida/ }));
}

export function sessionTotal(): number {
  const match = /de (\d+)/.exec(screen.getByTestId('question-counter').textContent ?? '');
  return Number(match?.[1] ?? 0);
}
