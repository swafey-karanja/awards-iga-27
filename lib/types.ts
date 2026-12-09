export interface AwardCategory {
  category_id: number;
  category_title: string;
  description: string;
  priority: number;
  nominees: { nominee_id: number; nominee: string }[];
  /** Optional category sponsor; the sponsor block only shows when this is set. */
  sponsor?: CategorySponsor | null;
}

export interface Nominees {
  nominee_id: number;
  nominee: string;
}

/** A brand sponsoring a single award category. */
export interface CategorySponsor {
  name: string;
  /** Logo path under /public (e.g. "/sponsors/acme.png") or a full https URL. */
  logo: string;
  /** Sponsor's website, opened in a new tab. */
  url: string;
}
