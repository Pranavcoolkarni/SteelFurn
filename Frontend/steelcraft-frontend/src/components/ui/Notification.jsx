import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearNotification } from '../../store/slices/uiSlice';
import { IconCircleCheck, IconInfoCircle } from '@tabler/icons-react';

const Notification = () => {
  const dispatch = useDispatch();
  const notification = useSelector((state) => state.ui.notification);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        dispatch(clearNotification());
      }, 3200);
      return () => clearTimeout(timer);
    }
  }, [notification, dispatch]);

  if (!notification) return null;

  const isOk = notification.type === 'ok';

  return (
    <div className="fixed top-[70px] left-1/2 -translate-x-1/2 z-[500] animate-[ni_0.22s_ease]">
      <div className={`px-4 py-2.5 text-[13px] font-semibold flex items-center gap-2 rounded-xl shadow-s2 border-[1.5px]
        ${isOk ? 'bg-[#14532D] text-[#86EFAC] border-[#166534]' : 'bg-[#1E3A8A] text-[#BFDBFE] border-[#1E40AF]'}`}
      >
        {isOk ? <IconCircleCheck size={18} /> : <IconInfoCircle size={18} />}
        {notification.message}
      </div>
    </div>
  );
};

export default Notification;