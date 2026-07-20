import { useEffect } from 'react';
import { Modal, type ModalProps } from 'react-native';
import { blurActiveElementOnWeb } from '@shared/utils/webA11y';

/**
 * Modal wrapper that releases focus from the underlying stack screen on web,
 * preventing aria-hidden + focused descendant warnings.
 */
export function AppModal({ visible, onRequestClose, children, ...rest }: ModalProps) {
  useEffect(() => {
    if (visible) blurActiveElementOnWeb();
  }, [visible]);

  const handleRequestClose: NonNullable<ModalProps['onRequestClose']> = (event) => {
    blurActiveElementOnWeb();
    onRequestClose?.(event);
  };

  return (
    <Modal visible={visible} onRequestClose={handleRequestClose} {...rest}>
      {children}
    </Modal>
  );
}
