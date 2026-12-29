---
title: 바이어슈트라스 필요조건
title_en: The Weierstrass Necessary Condition
aliases: [바이어슈트라스 조건, 강한 극소의 필요조건, Weierstrass condition, necessary condition for a strong minimum]
kind: theorem
field: calculus-of-variations
msc: ["49K05"]
level: undergrad
summary: 강한 극소에서는 그래프의 모든 점과 모든 기울기에서 초과함수가 0 이상임을, 짧은 선분 하나를 끼워 넣는 변분으로 증명한다. 약한 극소에서는 가까운 기울기에서만 성립한다는 것과, 이 조건에서 르장드르 조건과 꺾인 점의 둘째 조건이 나온다는 것도 증명한다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, first-variation, euler-lagrange-equation, second-partial-derivatives, legendre-condition, erdmann-corner-conditions, weierstrass-excess-function, fundamental-theorem-of-calculus-second-form, mean-value-theorem, continuous-on-compact-is-uniformly-continuous]
proof: full
sources:
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "식 (1.6)과 그 앞뒤 (p.3), 식 (1.9), (1.10)과 그 앞뒤 (p.4), 강한 극소에 관한 문단 (p.5)"
    checked: original
    note: "(1)의 진술이 식 (1.9)이고, 약한 극소에서의 (2)가 식 (1.6)이다. 출처는 둘을 알려진 결과로 적고 증명을 싣지 않는다. 르장드르 조건 (1.10)이 (1.6)에서 나온다는 것도 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, 꺾인 점과 한쪽 값은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다", 변분 문제와 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이다. 약한 극소, 강한 극소와 극대는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이고, $\mathcal{E}_L$과 $\Omega_{x,y}$는 [[weierstrass-excess-function|바이어슈트라스 초과함수]]의 것이다. $a < b$이고 $L$은 $\Omega$ 위의 라그랑지언이며, $y_0 \in \mathsf{PC}^1[a, b]$는 $\Omega$ 안에 있다.

**바이어슈트라스 조건.** 정해지는 모든 한쪽 값 $y_0'(c\pm)$와 모든 $q \in \Omega_{c, y_0(c)}$에서
$$
\mathcal{E}_L\bigl(c, y_0(c), y_0'(c\pm), q\bigr) \ge 0
$$
일 때 $y_0$이 $L$의 **바이어슈트라스 조건**(Weierstrass condition)을 만족한다고 한다.

다음이 성립한다. 변분 문제는 $L$, $a$, $b$, $y_0(a)$, $y_0(b)$의 것이다.

1. (강한 극소의 필요조건) $y_0$이 변분 문제의 강한 극소이면 $y_0$은 바이어슈트라스 조건을 만족한다. 강한 극대이면 부등호를 $\le$로 바꾼 조건을 만족한다.
2. (약한 극소에서) $y_0$이 변분 문제의 약한 극소이면 실수 $\delta > 0$이 있어, 정해지는 모든 한쪽 값 $y_0'(c\pm)$와 $|q - y_0'(c\pm)| \le \delta$인 모든 실수 $q$에서 $q \in \Omega_{c, y_0(c)}$이고 $\mathcal{E}_L(c, y_0(c), y_0'(c\pm), q) \ge 0$이다.
3. (르장드르 조건과의 관계) $L$이 [[second-partial-derivatives|두 번 연속미분가능]]하고 $y_0$이 바이어슈트라스 조건을 만족하면 $y_0$은 [[legendre-condition|르장드르 조건]]을 만족한다.
4. (꺾인 점에서) $y_0$이 [[euler-lagrange-equation|오일러–라그랑주 방정식의 적분 꼴]]과 바이어슈트라스 조건을 만족하고 $c$가 $y_0$의 꺾인 점이라 하자. $p_- = y_0'(c-)$, $p_+ = y_0'(c+)$로 두면
   $$
   \begin{aligned}
   &\mathcal{E}_L(c, y_0(c), p_-, p_+) \\
   &\quad = \mathcal{E}_L(c, y_0(c), p_+, p_-) = 0
   \end{aligned}
   $$
   이고, $L - pL_p$의 값은 $(c, y_0(c), p_-)$와 $(c, y_0(c), p_+)$에서 같다.
:::

:::english
Let $L$ be a Lagrangian on $\Omega$ and let $y_0\in\mathsf{PC}^1[a,b]$ lie in $\Omega$. We say that $y_0$ satisfies the **Weierstrass condition** if $\mathcal{E}_L(c,y_0(c),y_0'(c\pm),q)\ge0$ for every one-sided value $y_0'(c\pm)$ that is defined and every $q$ with $(c,y_0(c),q)\in\Omega$. Consider the variational problem with boundary values $y_0(a)$, $y_0(b)$. (1) A strong minimum satisfies the Weierstrass condition; a strong maximum satisfies it with the inequality reversed. (2) If $y_0$ is a weak minimum, there is $\delta>0$ such that for every one-sided value and every real $q$ with $|q-y_0'(c\pm)|\le\delta$ one has $(c,y_0(c),q)\in\Omega$ and $\mathcal{E}_L(c,y_0(c),y_0'(c\pm),q)\ge0$. (3) If $L$ is twice continuously differentiable, the Weierstrass condition implies the Legendre condition. (4) If $y_0$ satisfies the integrated Euler–Lagrange equation and the Weierstrass condition, and $c$ is a corner point with one-sided slopes $p_-,p_+$, then $\mathcal{E}_L(c,y_0(c),p_-,p_+)=\mathcal{E}_L(c,y_0(c),p_+,p_-)=0$, and $L-pL_p$ takes the same value at $(c,y_0(c),p_-)$ and $(c,y_0(c),p_+)$.
:::

## 직관

강한 극소는 값만 가까우면 기울기가 크게 다른 함수와도 견줍니다. 그러니 $y_0$의 그래프를 따라가다가 한 점에서 아주 짧은 동안 엉뚱한 기울기 $q$로 달려 보아도 손해가 없어야 합니다. 짧게 달리면 높이는 조금밖에 어긋나지 않으므로 여전히 $y_0$에 가까운 함수입니다.

길이 $h$ 동안 기울기 $q$로 달리면 그 자리의 적분은 약 $h\bigl(L(q) - L(p)\bigr)$만큼 변합니다. 어긋난 높이는 약 $h(q - p)$이고, 이것을 나머지 구간에 고루 나누어 되돌립니다. $y_0$이 극값곡선의 식을 만족하므로 되돌리는 데 드는 값은 끝점의 항 하나, 곧 $-h(q - p)L_p(p)$뿐입니다. 둘을 더하고 $h$로 나눈 것이 초과함수입니다.

약한 극소는 기울기가 가까운 함수와만 견주므로, 같은 계산에서 $q$가 $p$에 가까울 때의 부등식만 얻습니다. 이 가까운 부분은 르장드르 조건이 말하는 것과 거의 같고, 먼 $q$에서의 부등식이 강한 극소만의 조건입니다.

## 증명

:::idea
$c$ 바로 옆의 길이 $h$인 구간에서 그래프를 기울기 $q$인 선분으로 바꾸고, 생긴 높이의 차를 옆 구간에서 일차함수를 곱해 되돌린다. 범함수의 변화를 $h$로 나눈 극한이 초과함수이다.
:::

:::hint
선분이 끝난 자리 $c + h$에서 새 함수와 $y_0$의 높이의 차는 $h$의 몇 배쯤인가?
:::

:::hint
$[c + h, d]$에서 $y_0$에 더한 것은 작은 수와 정해진 일차함수의 곱이다. 이 구간의 변화를 일차 변분으로 어림하고, 일차 변분을 끝점의 항으로 바꾸어라.
:::

:::hint
(4)에서는 두 초과함수의 합을 먼저 계산하라.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "변분 (n)"은 [[variational-functional|변분 문제와 범함수]], "E–L (n)"은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 번호이다.

**한쪽에서의 변분.** $y_0$이 약한 극소라 하자. 강한 극소이면 약한 극소이므로 이 가정은 (1)과 (2)에서 모두 성립한다. E–L (1)에 의해 $y_0$은 적분 꼴을 만족한다. 변분 (2)의 $\rho$와 $K$를 $y_0$에 대하여 잡는다. $a \le c < b$이고 $p = y_0'(c+)$이며 $q \in \Omega_{c, y_0(c)}$라 하자. $c < d \le b$이고 $y_0|_{[c, d]}$가 연속미분가능한 $d$를 잡는다. $[c, d]$에서 $y_0'$은 이 제한의 도함수를 뜻하고, $y_0'(c) = p$이다. $0 < h \le \tfrac{1}{2}(d - c)$인 $h$에 대하여
$$
\begin{aligned}
D(h) &= y_0(c) + qh - y_0(c + h), \\
\zeta_h(x) &= \frac{d - x}{d - c - h}
\end{aligned}
$$
로 두고, 함수 $w_h : [a, b] \to \mathbb{R}$를
$$
w_h(x) =
\begin{cases}
y_0(c) + q(x - c) \\
\quad (c \le x \le c + h), \\
y_0(x) + D(h)\zeta_h(x) \\
\quad (c + h \le x \le d), \\
y_0(x) \quad (\text{나머지 } x)
\end{cases}
$$
로 정한다. $\zeta_h(c + h) = 1$, $\zeta_h(d) = 0$이므로 $c$, $c + h$, $d$에서 두 식의 값이 같고, 조각 (9)의 (ii)에 의해 $w_h \in \mathsf{PC}^1[a, b]$이다. 끝점의 값은 $y_0$과 같다. $[c + h, d]$에서 $|\zeta_h| \le 1$이고, $N = 2/(d - c)$로 두면 $|\zeta_h'| \le N$이다. $h$가 $0$으로 가면 $D(h) \to 0$이고
$$
\begin{aligned}
\frac{D(h)}{h} &= q - \frac{y_0(c + h) - y_0(c)}{h} \\
&\to q - p
\end{aligned}
$$
이다. $(c, y_0(c), q) \in \Omega$이고 $\Omega$는 열린집합이므로, $h$가 작으면 $c \le x \le c + h$에서 $(x, y_0(c) + q(x - c), q) \in \Omega$이다. $h$가 작아 $|D(h)|(1 + N) \le \rho$이면 $[c + h, d]$에서 $w_h$와 $y_0$, $w_h'$과 $y_0'$의 차는 $\rho$ 이하이므로 변분 (2)의 (i)에 의해 $(x, w_h(x), w_h'(x)) \in K \subseteq \Omega$이다. 따라서 $h$가 작으면 $w_h$는 허용함수이다. 또
$$
\begin{aligned}
&|w_h(x) - y_0(x)| \\
&\ \le |q|h + |y_0(x) - y_0(c)|
\end{aligned}
$$
가 $[c, c + h]$에서, $|w_h(x) - y_0(x)| \le |D(h)|$가 $[c + h, d]$에서 성립하므로, $|w_h - y_0|$의 상한은 $h$와 함께 $0$으로 간다.

**변화의 극한.** $h$가 작다고 하고 $\mathfrak{J}_L(w_h) - \mathfrak{J}_L(y_0) = I_1(h) + I_2(h)$로 쓴다. $I_1$은 $[c, c + h]$에서, $I_2$는 $[c + h, d]$에서 두 피적분함수의 차를 적분한 것이다. $I_1$의 피적분함수
$$
\begin{aligned}
&L(x, y_0(c) + q(x - c), q) \\
&\quad - L(x, y_0(x), y_0'(x))
\end{aligned}
$$
는 $h$에 무관한 연속함수이므로 [[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리]]의 (3)에 의해
$$
\begin{aligned}
\frac{I_1(h)}{h} \to {} &L(c, y_0(c), q) \\
&- L(c, y_0(c), p)
\end{aligned}
$$
이다.

$I_2$를 본다. $x \in [c + h, d]$를 고정하고 $\tau \in [0, 1]$의 함수 $L\bigl(x, y_0(x) + \tau D(h)\zeta_h(x), y_0'(x) + \tau D(h)\zeta_h'(x)\bigr)$에 [[mean-value-theorem|평균값 정리]]를 쓰면, 피적분함수의 차는 어떤 $\tau \in (0, 1)$에서
$$
\begin{aligned}
D(h)\bigl(&L_y(X)\zeta_h(x) \\
&+ L_p(X)\zeta_h'(x)\bigr)
\end{aligned}
$$
이다. 여기서 $X$는 $\tau$에서의 점이고, 변분 (2)의 (i)에 의해 $X \in K$이다. $X$와 $X_0 = (x, y_0(x), y_0'(x))$의 각 성분의 차는 $|D(h)|(1 + N)$ 이하이고, $L_y$와 $L_p$는 콤팩트 집합 $K$에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이다. 따라서
$$
\begin{aligned}
&I_2(h) = D(h)\Bigl(r_h \\
&\quad + \int_{c + h}^d (L_y\zeta_h + L_p\zeta_h')\,dx\Bigr)
\end{aligned}
$$
로 쓸 때 $r_h \to 0$이다. 적분 안의 $L_y$, $L_p$는 $X_0$에서의 값이다. 이 적분은 $y_0|_{[c + h, d]}$의 $\zeta_h$ 방향의 [[first-variation|일차 변분]]이고, E–L (7)에 의해 $y_0|_{[c + h, d]}$는 적분 꼴을 만족하므로 E–L (4)에 의해
$$
-L_p(c + h, y_0(c + h), y_0'(c + h))
$$
와 같다. $h \to 0$이면 이것은 $-L_p(c, y_0(c), p)$로 간다. $D(h)/h \to q - p$이므로
$$
\frac{I_2(h)}{h} \to -(q - p)L_p(c, y_0(c), p)
$$
이다. 두 극한을 더하면
$$
\begin{aligned}
&\frac{\mathfrak{J}_L(w_h) - \mathfrak{J}_L(y_0)}{h} \\
&\quad \to \mathcal{E}_L(c, y_0(c), p, q)
\end{aligned}
$$
이다. 이것을 (ㄱ)이라 부른다.

**왼쪽 값.** $a < c \le b$이고 $p = y_0'(c-)$이며 $q \in \Omega_{c, y_0(c)}$라 하자. $a \le d < c$이고 $y_0|_{[d, c]}$가 연속미분가능한 $d$를 잡고, $0 < h \le \tfrac{1}{2}(c - d)$에 대하여
$$
\begin{aligned}
D(h) &= y_0(c) - qh - y_0(c - h), \\
\zeta_h(x) &= \frac{x - d}{c - h - d}
\end{aligned}
$$
로 둔다. $w_h$를 $[c - h, c]$에서 $y_0(c) + q(x - c)$, $[d, c - h]$에서 $y_0 + D(h)\zeta_h$, 나머지에서 $y_0$으로 정한다. 앞과 같은 까닭으로 $h$가 작으면 $w_h$는 허용함수이고 $|w_h - y_0|$의 상한은 $0$으로 간다. 이번에는 $D(h)/h \to -(q - p)$이고, $[d, c - h]$에서 $\zeta_h$ 방향의 일차 변분은 E–L (4)에 의해 $+L_p(c - h, y_0(c - h), y_0'(c - h))$이다. $[c - h, c]$에서의 변화를 $h$로 나눈 것은 $L(c, y_0(c), q) - L(c, y_0(c), p)$로 간다. 두 부호가 함께 바뀌었으므로 더한 극한은 역시 (ㄱ)이다.

**(1).** $y_0$이 강한 극소이면 $h$가 작을 때 $\mathfrak{J}_L(w_h) \ge \mathfrak{J}_L(y_0)$이므로 (ㄱ)의 극한은 $0$ 이상이다. $c$, 한쪽의 선택과 $q$는 임의였다. 강한 극대는 $-L$의 강한 극소이고 $\mathcal{E}_{-L} = -\mathcal{E}_L$이다.

**(2).** 약한 극소의 정의의 실수를 $\delta_0$이라 하고 $\delta$를 $\rho$와 $\tfrac{1}{2}\delta_0$ 가운데 크지 않은 쪽으로 둔다. 한쪽 값 $p = y_0'(c\pm)$와 $|q - p| \le \delta$인 $q$를 잡는다. 변분 (2)의 (i)에 의해 $(c, y_0(c), q) \in K \subseteq \Omega$이다. 위의 $w_h$에서, $c$와 $c \pm h$ 사이에서는
$$
\begin{aligned}
&|w_h'(x) - y_0'(x)| \\
&\quad \le \tfrac{1}{2}\delta_0 + |p - y_0'(x)|
\end{aligned}
$$
이고 $c \pm h$와 $d$ 사이에서는 $|w_h' - y_0'| \le |D(h)|N$이다. $h$가 작으면 둘 다 $\delta_0$보다 작고 $|w_h - y_0|$도 그렇다. 따라서 $\mathfrak{J}_L(w_h) \ge \mathfrak{J}_L(y_0)$이고 (ㄱ)에서 부등식을 얻는다. $\delta$는 $c$와 $q$를 고르기 전에 정해졌다.

**(3).** 정해지는 한쪽 값마다 [[weierstrass-excess-function|바이어슈트라스 초과함수]]의 (5)를 쓴다.

**(4).** E–L (3)에 의해 $L_p(c, y_0(c), p_-) = L_p(c, y_0(c), p_+)$이다. 이 값을 $\lambda$라 하자. 초과함수의 (1)에 의해 두 초과함수의 합은 $(p_+ - p_-)(\lambda - \lambda) = 0$이고, 바이어슈트라스 조건에 의해 둘 다 $0$ 이상이므로 둘 다 $0$이다. 첫째 것을 풀어 쓰면
$$
\begin{aligned}
0 = {} &L(c, y_0(c), p_+) - p_+\lambda \\
&- \bigl(L(c, y_0(c), p_-) - p_-\lambda\bigr)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[꺾였지만 조건을 만족하는 함수]
$L = \tfrac{1}{4}(p^2 - 1)^2$이고 $y_0$의 기울기가 $1$과 $-1$만 값으로 갖는다고 합시다. $\mathcal{E}_L(x, y, \pm 1, q) = \tfrac{1}{4}(q^2 - 1)^2 \ge 0$이므로 $y_0$은 바이어슈트라스 조건을 만족합니다. 꺾인 점에서는 (4)가 말하는 대로 $\mathcal{E}_L(x, y, 1, -1) = 0$입니다. $\mathfrak{J}_L(y_0) = 0$이고 $L \ge 0$이므로 $y_0$은 전역 최소입니다.
:::

:::counterexample[약한 극소가 어기는 조건]
같은 $L$에서 $[0, 2]$의 $y_0$이 $0$에서 $1$까지 기울기 $\tfrac{8}{7}$, $1$에서 $2$까지 기울기 $-\tfrac{5}{7}$이라 합시다. [[erdmann-corner-conditions|꺾인 점의 조건]]의 (4)에 의해 $y_0$은 엄격한 약한 극소입니다. 그러나
$$
\mathcal{E}_L\bigl(x, y, -\tfrac{5}{7}, \tfrac{5}{7}\bigr) = -\tfrac{1200}{2401}
$$
이므로 바이어슈트라스 조건을 어기고, (1)에 의해 강한 극소가 아닙니다. 꺾인 점이 아닌 점만 보고도 알 수 있습니다.
:::

:::counterexample[꺾인 점이 없는 약한 극소]
$[0, 1]$에서 $L = p^2 + p^3$이고 $y_0 = 0$이면 $\mathcal{E}_L(x, 0, 0, q) = q^2(1 + q)$는 $q < -1$에서 음수입니다. 그러므로 $0$은 강한 극소가 아닙니다. [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 (5)에서 톱니 모양의 함수로 본 것을 초과함수의 부호 하나로 다시 얻습니다. $|q| \le 1$이면 $q^2(1 + q) \ge 0$이므로 (2)와는 어긋나지 않습니다.
:::

:::counterexample[충분조건은 아니다]
$[0, 4]$에서 $L = \tfrac{1}{2}p^2 - \tfrac{1}{2}y^2$이고 $y_0 = 0$이라 합시다. $\mathcal{E}_L(x, y, p, q) = \tfrac{1}{2}(q - p)^2 \ge 0$이고 $0$은 극값곡선입니다. 그런데 $\eta(x) = \sin(\pi x/4)$이면 모든 $s \ne 0$에서
$$
\begin{aligned}
\mathfrak{J}_L(s\eta) &= \frac{s^2}{2}\Bigl(\frac{\pi^2}{16}\cdot 2 - 2\Bigr) \\
&= s^2\Bigl(\frac{\pi^2}{16} - 1\Bigr) < 0
\end{aligned}
$$
이므로 $0$은 약한 극소도 아닙니다. 초과함수는 점마다의 조건이어서 구간이 길어 생기는 일을 보지 못합니다.
:::

## 확인 질문

:::check[(1)의 증명에서 강한 극소라는 가정은 어디에 쓰이는가?]
$w_h$와 견줄 수 있다는 데 쓰입니다. $w_h$는 $h$가 작으면 $y_0$에 값이 가깝지만, $c$ 옆에서 기울기의 차는 $h$가 아무리 작아도 $|q - p|$쯤입니다. 약한 극소의 정의로는 $|q - p|$가 클 때 이런 함수와 견줄 수 없습니다.
:::

:::check[$y_0$이 적분 꼴을 만족한다는 것은 어디에 쓰였는가?]
$[c + h, d]$에서의 일차 변분을 끝점의 항 하나로 바꾸는 데 쓰였습니다. 이것이 없으면 $d$를 어떻게 잡았는지에 따라 달라지는 적분이 남습니다.
:::
