import { useState, useCallback } from 'react';

const useModel = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);


  const handleOpen = useCallback(() => {
    setIsOpen(true);
  }, []);


  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);


  const handletoggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return { isOpen, handleOpen, handleClose, handletoggle };
};

export default useModel;