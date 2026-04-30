import { gql } from '@apollo/client';

export const GET_PHOTOS = gql`
  query GetPhotos($options: PageQueryOptions) {
    photos(options: $options) {
      data {
        id
        title
        url
        thumbnailUrl
        album {
          user {
            name
          }
        }
      }
    }
  }
`;

export const GET_PHOTO = gql`
  query GetPhoto($id: ID!) {
    photo(id: $id) {
      id
      title
      url
      thumbnailUrl
      album {
        user {
          name
        }
      }
    }
  }
`;

export const PHOTOS_QUERY_OPTIONS = {
  limit: 20,
  page: 1,
} as const;
