import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';

const ApolloProviderContext = ({ children }) => {
  const cache = new InMemoryCache();

  const client = new ApolloClient({
    cache: cache,
    uri: 'http://localhost:4000/',

    name: 'react-web-client',
    version: '1.3',
    queryDeduplication: false
  });

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

export default ApolloProviderContext;
