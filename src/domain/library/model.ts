type CreationArtType = 'literature' | 'music' | 'fine-arts'

export interface Creation {
  uuid: string
  title: string
  authorUUID: string
  type: CreationArtType
  creationDate: Date
}

export interface LiteraryCreation extends Creation {
  genre: string
  form: string
  length: number
  lastUpdate: Date
}
