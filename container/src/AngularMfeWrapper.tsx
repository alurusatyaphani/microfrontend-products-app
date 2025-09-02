import React, { useEffect, useRef } from 'react';

const AngularMfeWrapper: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mountFn: any;
    import('angularMfe/Module').then((m) => {
      mountFn = m.mount;
      mountFn && mountFn(ref.current);
    });
    return () => {
      if (mountFn && mountFn.unmount) {
        mountFn.unmount();
      }
    };
  }, []);

  return <div ref={ref} />;
};

export default AngularMfeWrapper;
