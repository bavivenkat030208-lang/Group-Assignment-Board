import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { useApp } from '../context/AppContext';

export function NotificationsScreen() {
  const navigate = useNavigate();
  const { state, markNotificationRead, markAllNotificationsRead } = useApp();

  const unreadCount = state.notifications.filter((n) => n.unread).length;

  const toneStyles = {
    secondary: {
      cardUnread: 'border-secondary/80 bg-surface-container-low',
      iconWrap: 'bg-secondary-container text-secondary',
      title: 'text-secondary',
    },
    tertiary: {
      cardUnread: 'border-tertiary/80 bg-surface-container-low',
      iconWrap: 'bg-tertiary-container text-tertiary',
      title: 'text-tertiary',
    },
    primary: {
      cardUnread: 'border-primary/80 bg-surface-container-low',
      iconWrap: 'bg-primary-container text-primary',
      title: 'text-primary',
    },
    neutral: {
      cardUnread: 'border-outline-variant bg-surface-container-low',
      iconWrap: 'bg-surface-container-high text-on-surface-variant',
      title: 'text-on-surface-variant',
    },
  };

  const renderMessage = (msg: string, highlight?: string) => {
    if (!highlight || !msg.includes(highlight)) return msg;
    const [before, after] = msg.split(highlight);
    return (
      <>
        {before}
        <strong className="font-semibold text-on-surface">{highlight}</strong>
        {after}
      </>
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden">
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-5 pb-6 animate-screen-enter">
        {/* Header */}
        <header className="flex items-start justify-between gap-3 pt-safe">
          <div>
            <h1 className="font-display font-bold text-[22px] leading-[28px] text-on-surface">
              Notifications
            </h1>
            <p className="text-[12.5px] text-on-surface-variant">
              {unreadCount === 0
                ? 'All caught up!'
                : `${unreadCount} unread ${unreadCount === 1 ? 'update' : 'updates'}`}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="mt-1 text-[13px] font-semibold text-primary hover:underline shrink-0"
            >
              Mark all read
            </button>
          )}
        </header>

        {/* Notifications List */}
        <section className="mt-5 flex flex-col gap-3">
          {state.notifications.map((item) => {
            const style = toneStyles[item.tone];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  markNotificationRead(item.id);
                  if (item.taskId) navigate(`/tasks/${item.taskId}`);
                }}
                className={`w-full text-left rounded-[20px] border p-4 flex items-start gap-3.5 transition-all hover:bg-surface-container ${
                  item.unread ? style.cardUnread : 'border-outline-variant/60 bg-surface-container-low/70'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${style.iconWrap}`}>
                  <Icon name={item.icon} size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className={`text-[13.5px] font-semibold ${style.title}`}>
                      {item.title}
                    </h2>
                    <span className="text-[11.5px] text-on-surface-variant shrink-0">
                      {item.timeAgo}
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-[19px] text-on-surface-variant">
                    {renderMessage(item.message, item.highlight)}
                  </p>
                </div>
              </button>
            );
          })}
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
