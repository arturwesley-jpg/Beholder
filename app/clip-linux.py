#!/usr/bin/env python3
# Equivalente do clip.ps1 no Linux (jogo no XWayland), com as mesmas linhas de saída.
# O XFixes avisa cada cópia; o texto nunca é lido aqui. Não lê a memória do jogo.
import ctypes as C
import os
import select

X = C.CDLL('libX11.so.6')
F = C.CDLL('libXfixes.so.3')
P, UL, I = C.c_void_p, C.c_ulong, C.c_int
MASCARA_CLIENTE = ~0x1FFFFF  # os bits altos do XID dizem qual programa criou a janela
JOGO = 'steam_app_2694490'


class Aviso(C.Structure):  # XFixesSelectionNotifyEvent
    _fields_ = [('type', I), ('serial', UL), ('send_event', I), ('display', P), ('window', UL), ('subtype', I),
                ('owner', UL), ('selection', UL), ('timestamp', UL), ('selection_timestamp', UL)]


class Evento(C.Union):
    _fields_ = [('type', I), ('aviso', Aviso), ('pad', C.c_long * 24)]


X.XOpenDisplay.restype = P
X.XDefaultRootWindow.argtypes = [P]
X.XDefaultRootWindow.restype = UL
X.XInternAtom.argtypes = [P, C.c_char_p, I]
X.XInternAtom.restype = UL
X.XGetWindowProperty.argtypes = [P, UL, UL, C.c_long, C.c_long, I, UL, C.POINTER(UL), C.POINTER(I), C.POINTER(UL),
                                 C.POINTER(UL), C.POINTER(P)]
X.XFree.argtypes = [P]
X.XPending.argtypes = [P]
X.XNextEvent.argtypes = [P, C.POINTER(Evento)]
X.XConnectionNumber.argtypes = [P]
X.XGetGeometry.argtypes = [P, UL, C.POINTER(UL)] + [C.POINTER(I)] * 2 + [C.POINTER(C.c_uint)] * 4
X.XTranslateCoordinates.argtypes = [P, UL, UL, I, I, C.POINTER(I), C.POINTER(I), C.POINTER(UL)]
F.XFixesQueryExtension.argtypes = [P, C.POINTER(I), C.POINTER(I)]
F.XFixesSelectSelectionInput.argtypes = [P, UL, UL, UL]

ERRO = C.CFUNCTYPE(I, P, P)(lambda _d, _e: 0)  # janela que fechou no meio da consulta não derruba o programa
X.XSetErrorHandler(ERRO)
d = X.XOpenDisplay(None)
if not d:
    raise SystemExit('sem X11')
raiz = X.XDefaultRootWindow(d)


def atomo(nome):
    return X.XInternAtom(d, nome.encode(), 0)


def propriedade(janela, nome):
    tipo, formato, n, sobra, dados = UL(), I(), UL(), UL(), P()
    if X.XGetWindowProperty(d, janela, atomo(nome), 0, 256, 0, 0, tipo, formato, n, sobra, dados) or not dados.value:
        return None
    try:
        if formato.value == 32:
            return list(C.cast(dados, C.POINTER(UL))[:n.value])
        return C.string_at(dados, n.value).decode('utf-8', 'ignore')
    finally:
        X.XFree(dados)


def janela_de(nome):
    v = propriedade(raiz, nome)
    return v[0] if isinstance(v, list) and v else 0


def quem(janela):
    """'jogo', 'olho' (o próprio painel) ou 'outro'"""
    if not janela:
        return 'outro'
    classe = str(propriedade(janela, 'WM_CLASS') or '').lower()
    if JOGO in classe or 'pathofexile' in classe:
        return 'jogo'
    return 'olho' if 'beholder' in classe else 'outro'


def area(janela):
    r, x, y, w, h, b, p = UL(), I(), I(), C.c_uint(), C.c_uint(), C.c_uint(), C.c_uint()
    if not X.XGetGeometry(d, janela, r, x, y, w, h, b, p) or w.value < 300 or h.value < 300:
        return ''
    X.XTranslateCoordinates(d, janela, raiz, 0, 0, x, y, UL())
    return f'{x.value} {y.value} {w.value} {h.value}'


def dizer(texto):
    print(texto, flush=True)


base, erro = I(), I()
if not F.XFixesQueryExtension(d, base, erro):
    raise SystemExit('sem XFixes')
F.XFixesSelectSelectionInput(d, raiz, atomo('CLIPBOARD'), 1)
gerente = janela_de('_NET_SUPPORTING_WM_CHECK') & MASCARA_CLIENTE
pai, copias, frente, ultima_area = os.getppid(), 0, '', ''
dizer('pronto 0')
while os.getppid() == pai:
    if not X.XPending(d):
        select.select([X.XConnectionNumber(d)], [], [], 0.1)
    ativa = janela_de('_NET_ACTIVE_WINDOW')
    agora = quem(ativa)
    if agora == 'jogo':
        a = area(ativa)
        if a and a != ultima_area:
            ultima_area = a
            dizer(f'janela {a}')
    # clicar no painel não conta como sair do jogo
    if agora != 'olho' and agora != frente:
        frente = agora
        dizer(f'frente {frente}')
    while X.XPending(d):
        ev = Evento()
        X.XNextEvent(d, ev)
        if ev.type != base.value or not ev.aviso.owner:
            continue
        copias += 1
        # cópia de programa Wayland chega pela janela do GNOME: não foi o jogo
        do_jogo = agora == 'jogo' and (ev.aviso.owner & MASCARA_CLIENTE) != gerente
        dizer(f"copia {copias} {'jogo' if do_jogo else 'outro'}")
