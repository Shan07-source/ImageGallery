import { ApolloClient, InMemoryCache, HttpLink, from } from '@apollo/client';
import { onError } from '@apollo/client/link/error'; // handling GraphQL and network errors

const errorLink = onError(({ graphQLErrors, networkError, operation }) => {
  if (__DEV__) {
    if (graphQLErrors) {
      graphQLErrors.forEach(({ message, locations, path }) => {
        console.error(
          `[GraphQL Error] Operation: ${operation.operationName} | Message: ${message} | Path: ${path}`,
          locations, // Logs where in the query the error happened
        );
      });
    }

    if (networkError) {
      console.error(`[Network Error] ${networkError.message}`);
    }
  }
});

const httpLink = new HttpLink({
  uri: 'https://graphqlzero.almansi.me/api', // GraphQL API endpoint your app will call
});

// Controls how Apollo stores and merges cached GraphQL data.

const cache = new InMemoryCache({
  typePolicies: {
    Photo: {
      keyFields: ['id'], // Each Photo object is uniquely identified by "id"
    },

    PhotosPage: {
      fields: {
        data: {
          merge(_existing, incoming) {
            return incoming;
          },
        },
      },
    },
  },
});

export const apolloClient = new ApolloClient({
  link: from([errorLink, httpLink]), // Combines error handling + HTTP request link in order
  cache, // Attaches the cache instance to Apollo Client

  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
      // First returns cached data, then updates with network data

      errorPolicy: 'all',
      // Returns both partial data and errors instead of failing completely
    },

    query: {
      fetchPolicy: 'cache-first',
      // Tries cache first, only hits network if no cached data exists

      errorPolicy: 'all',
      // Same error handling behavior for normal queries
    },
  },
});
