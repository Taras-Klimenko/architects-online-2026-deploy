// тип статуса оповещения
type AlertStatusType = 'success' | 'error' | 'warning' | 'info';

// типизация самого оповещения
export type AlertType = {
    id: number;
    message: string;
    status: AlertStatusType;
}

// типы действий над оповещениями
export type AlertActionType =
    | { type: 'SHOW_SUCCESS', payload: { message: string } }
    | { type: 'SHOW_ERROR', payload: { message: string } }
    | { type: 'SHOW_WARNING', payload: { message: string } }
    | { type: 'SHOW_INFO', payload: { message: string } }
    | { type: 'HIDE_ALERT', payload: { id: number } }
    | { type: 'CLEAR_ALERTS' }


// типизация глобального состояния оповещений
export type AlertStateType = {
    alerts: AlertType[];
}

// типизация контекста оповещений
export type AlertContextType = {
    alerts: AlertType[];
    dispatch: React.Dispatch<AlertActionType>
}

// начальное состояние оповещений
export const initialAlertState: AlertStateType = {
    alerts: []
}