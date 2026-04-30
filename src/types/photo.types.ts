export interface Photo {
  id: string;
  title: string;
  url: string;
  thumbnailUrl: string;
  author: string;
  description: string;
  likes: number;
}

export interface PhotoApiResponse {
  id: string;
  title: string;
  url: string;
  thumbnailUrl: string;
  album?: {
    user?: {
      name: string;
    };
  };
}

export interface PhotosQueryResponse {
  photos: {
    data: PhotoApiResponse[];
  };
}

export interface PhotoQueryResponse {
  photo: PhotoApiResponse;
}
