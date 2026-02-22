import { supabase } from './supabaseClient';

export interface Flashcard {
  id: number;
  organ: string;
  category: string;
  question: string;
  answer: string;
  created_at: string;
}

/** Fetch all Fu organ flashcards */
export async function getAllFlashcards(): Promise<Flashcard[]> {
  const { data, error } = await supabase
    .from('flashcards_fu_organs')
    .select('*')
    .order('id');

  if (error) throw new Error(error.message);
  return data as Flashcard[];
}

/** Fetch flashcards for a specific organ (e.g. "Stomach") */
export async function getFlashcardsByOrgan(organ: string): Promise<Flashcard[]> {
  const { data, error } = await supabase
    .from('flashcards_fu_organs')
    .select('*')
    .eq('organ', organ)
    .order('id');

  if (error) throw new Error(error.message);
  return data as Flashcard[];
}

/** Fetch flashcards for a specific category (e.g. "Key Point") */
export async function getFlashcardsByCategory(category: string): Promise<Flashcard[]> {
  const { data, error } = await supabase
    .from('flashcards_fu_organs')
    .select('*')
    .eq('category', category)
    .order('organ');

  if (error) throw new Error(error.message);
  return data as Flashcard[];
}
