declare namespace APP {
  type HttpVerb = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  type MediaType = 'audio' | 'video' | 'image';
  interface IApi {
    endpoint: string;
    verb: HttpVerb;
    auth?: boolean;
    hasBody?: boolean;
    isDownload?: boolean;
    isMutation?: boolean;
  }
  interface IActionSchema {
    suffix?: string;
    api: IApi;
  }
  type IAction = Record<string, Partial<IActionSchema>>;
  interface IState {
    entity: string;
    actions: IAction;
  }
  interface IQuery {
    url: string;
    method: HttpVerb;
    body?: Record<string, unknown>;
    responseHandler?: (response: Response) => Promise<unknown>;
  }
  interface IUser {
    id: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
  }
  interface ICategory {
    id: string;
    name: string;
    slug: string;
    categories?: ICategory[];
    /** Published topics in the category (categoryType=with-topics only). */
    topicsCount?: number;
  }
  interface IHomeTopic {
    isEnabled: boolean;
  }
  interface ITopic {
    id: string;
    title: string;
    description: string;
    coverImage: string;
    slug: string;
    updatedAt: string;
    content?: string;
    category?: ITopicCategory;
    entities?: IHomeTopic[];
    /** View count (single topic endpoint). */
    views?: number;
  }
  interface ITopicCategory extends ICategory {
    relatedTopics: Pick<
      ITopic,
      'id' | 'title' | 'slug' | 'coverImage' | 'updatedAt' | 'description'
    >[];
  }
  interface ICommentReply {
    id: string;
    content: string;
    createdAt: string;
  }
  interface IComment {
    id: string;
    names: string;
    content: string;
    createdAt: string;
    replies: ICommentReply[];
  }
  interface ISearchData {
    topics: ITopic[];
    categories: ICategory[];
  }
  interface IBook {
    id: string;
    name: string;
    summary: string;
    url: string;
    coverImage: string;
    slug: string;
    author: string;
    isDownloadable: boolean;
  }
  interface IAudio {
    title: string;
    slug: string;
    mediaLink: string;
    author: string;
    actionDate: string;
    createdAt?: string;
    id: number;
  }
  interface IPub {
    title: string;
    content: string;
  }
  interface ILang {
    id: number;
    name: string;
    short_name: string;
  }
}
