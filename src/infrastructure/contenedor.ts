// Raíz de composición de la app: une los adaptadores con los casos de uso.

import { DosiaStore } from '../application/DosiaStore';
import { ApiHttp } from './api/ApiHttp';
import { AlmacenAsyncStorage } from './local/AlmacenAsyncStorage';
import { RecordatoriosExpo } from './notificaciones/RecordatoriosExpo';

export const store = new DosiaStore(new AlmacenAsyncStorage(), new ApiHttp(), new RecordatoriosExpo());
