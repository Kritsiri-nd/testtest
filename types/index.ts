export interface Employee {
  id: string
  first_name: string
  last_name: string
  id_card_num: string
  company_name: string
  photo_url: string | null
  passed_quiz: string | null // ISO timestamp or null
  created_at: string
}

export interface Question {
  id: number
  question: string
  options: string[]
  answer: string
  active: boolean
  created_at: string
}
