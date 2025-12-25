export interface Tag {
  name: string;
}

export interface Genre {
  id: number;
  name: string;
  parent?: number;
}

export interface Author {
  id: number;
  username: string;
}

export interface Chapter {
  UUID: string;
  workUUID: string;
  sequenceNumber: number;
  title: string;
  createdAt: Date;
  volume: number;
  viewsCount: number;
  updatedAt?: Date;
  authorComment?: string;
  contentUrl?: string;
}

export interface LiteraryWork {
  uuid: string;
  title: string;
  autors: Author[];
  creatorId: number;
  rating: number;
  viewsCount: number;
  annotation?: string;
  authorComment?: string;
  coverUrl?: string;
  createdAt: string;
  updatedAt?: string;
  isDeleted?: boolean;
  isHidden?: boolean;
  volume?: number;
  ageRestriction: string;
  status?: string;
  licenseType?: string;
  workType?: string;
  genre?: Genre[];
  tag?: Tag[];
  inspiredByUuid?: number[];
  settingUuid?: number[];
  originUuid?: number[];
  chapters?: Chapter[];
}

export interface LiteraryWorkCreation {
  title: string;
  ageRestriction?: string;
  annotation?: string;
  authorComment?: string;
  coverUrl?: string;
  creatorId?: number;
  genre?: number[];
  inspiredByUuid?: number[];
  settingUuid?: number[];
  tag?: number[];
  licenseType?: string;
  volume?: number;
  workType?: string;
}
