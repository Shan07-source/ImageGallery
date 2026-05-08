import { gql } from '@apollo/client';

const PHOTO_FIELDS = gql`
  fragment PhotoFields on Photo {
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
`;

export const GET_PHOTOS = gql`
  query GetPhotos($options: PageQueryOptions) {
    photos(options: $options) {
      data {
        ...PhotoFields
      }
    }
  }
  ${PHOTO_FIELDS}
`;

export const GET_PHOTO = gql`
  query GetPhoto($id: ID!) {
    photo(id: $id) {
      ...PhotoFields
    }
  }
  ${PHOTO_FIELDS}
`;

export const PHOTOS_QUERY_OPTIONS = {
  limit: 20,
  page: 1,
} as const;
