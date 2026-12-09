import { useEffect } from 'react';

const withLogger = (WrappedComponent, name) => {
  const WithLogger = (props) => {
    useEffect(() => {
      console.log(`[${name}] page mounted`);
      return () => console.log(`[${name}] page unmounted`);
    }, []);

    return <WrappedComponent {...props} />;
  };

  WithLogger.displayName = `withLogger(${name})`;
  return WithLogger;
};

export default withLogger;