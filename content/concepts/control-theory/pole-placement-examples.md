---
title: 극배치와 관측기의 예
title_en: Examples of pole placement and observers
aliases: [이중 적분기의 되먹임, 세운 막대의 안정화, 정적 출력 되먹임의 한계, 1차 보상기, stabilization of the double integrator, inverted pendulum stabilization, static output feedback, first-order compensator]
kind: proposition
field: control-theory
msc: ["93B55", "93D15"]
level: undergrad
summary: 이중 적분기와 세운 막대에서 되먹임 이득과 관측기 이득을 직접 구한다. 위치만 곱해서 되먹이면 이중 적분기를 안정하게 할 수 없지만 상태 하나짜리 장치를 붙이면 할 수 있고, 제어할 수 없는 부분이 스스로 줄어드는 계는 그 빠르기까지만 안정하게 할 수 있다.
requires: [state-feedback, luenberger-observer, separation-principle-for-observers, stabilizability-and-detectability, kalman-rank-condition, controllable-decomposition]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "7장 머리의 예의 끝과 이어지는 문단 (p.123), 7.1절, 식 (7.5) 뒤의 설명 (p.125), 7.4절, Example 7.4.1 (p.132–133)"
    checked: original
    note: "출처는 고윳값 하나가 −1로 고정된 예를 들어 제어할 수 없는 부분이 안정하면 충분함을 보이고, 정적인 출력 되먹임으로는 일반적으로 고윳값을 마음대로 둘 수 없다고 적는다. Example 7.4.1 의 자석으로 띄운 공의 계는 (2)에서 g = 1 인 것과 같다. 출처는 거기에서 차원을 줄인 관측기로 속도를 추정하고, (2)는 상태 전체의 관측기를 쓴다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.1.2절, Theorem 17의 증명에서 입력이 하나인 경우 (p.60)"
    checked: original
    note: "이득을 특성다항식의 계수의 차이로 읽는 방법의 출처이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
[[state-feedback|상태 되먹임]]의 이득 $K$, [[luenberger-observer|루엔버거 관측기]]의 이득 $L$, [[separation-principle-for-observers|동적 출력 되먹임]], 후르비츠 행렬과 [[stabilizability-and-detectability|안정화가능]]을 쓰고 $p_M = \det(XI_k - M)$이다. $\omega$, $\nu$는 양수이고
$$
\begin{aligned}
B &= \begin{pmatrix} 0 \\ 1 \end{pmatrix}, \\
C &= \begin{pmatrix} 1 & 0 \end{pmatrix}
\end{aligned}
$$
이다. (1)–(3)에서 출력은 위치 $y = x_1$이다.

1. (이중 적분기) $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 $p_{A+BK} = (X + \omega)^2$인 $K$는 $\begin{pmatrix} -\omega^2 & -2\omega \end{pmatrix}$ 하나뿐이고, $p_{A+LC} = (X + \nu)^2$인 $L$은 $\begin{pmatrix} -2\nu \\ -\nu^2 \end{pmatrix}$ 하나뿐이다.
2. (세운 막대) $g$가 양수이고 $x_1' = x_2$, $x_2' = gx_1 + u$, 곧 $A = \begin{pmatrix} 0 & 1 \\ g & 0 \end{pmatrix}$이라 하자. $K = O$이면 폐루프는 후르비츠 행렬이 아니다. $p_{A+BK} = (X + \omega)^2$인 $K$는 $\begin{pmatrix} -g - \omega^2 & -2\omega \end{pmatrix}$ 하나뿐이고, $p_{A+LC} = (X + \nu)^2$인 $L$은 $\begin{pmatrix} -2\nu \\ -g - \nu^2 \end{pmatrix}$ 하나뿐이다. 이 $K$, $L$로 관측기를 쓴 되먹임을 하면 전체 계의 특성다항식 $p_N$은 $(X + \omega)^2(X + \nu)^2$이다.
3. (위치만 되먹이기) $A$가 (1)의 것이거나 (2)의 것이라 하자. $u = jy$($j$는 실수)를 넣은 행렬 $A + BjC$는 어떤 $j$에서도 후르비츠 행렬이 아니다. 그러나 (1)의 $A$에 대하여 $\ell = 1$인 동적 출력 되먹임
   $$
   \begin{aligned}
   z' &= -3z + y, \\
   u &= 8z - 3y
   \end{aligned}
   $$
   를 넣은 $3 \times 3$ 행렬 $S$는 $p_S = (X + 1)^3$이고 후르비츠 행렬이다.
4. (스스로 줄어드는 부분이 남는 계) $c$가 실수이고 $x_1' = x_1 + x_2 + u$, $x_2' = cx_2$라 하자. 이 계는 제어가능하지 않다. 안정화가능한 것은 정확히 $c < 0$일 때이고, 이득이 $\begin{pmatrix} k_1 & k_2 \end{pmatrix}$인 폐루프의 다항식은 $(X - 1 - k_1)(X - c)$이다.
:::

:::english
Let $\omega, \nu > 0$, $B = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ and $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$; in (1)–(3) the output is the position $y = x_1$.

1. (Double integrator) For $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ the only $K$ with $p_{A+BK} = (X + \omega)^2$ is $(-\omega^2, -2\omega)$, and the only $L$ with $p_{A+LC} = (X + \nu)^2$ has entries $-2\nu$, $-\nu^2$.
2. (Upright rod) Let $g > 0$ and $x_1' = x_2$, $x_2' = gx_1 + u$. With $K = O$ the matrix is not Hurwitz. The only $K$ with $p_{A+BK} = (X + \omega)^2$ is $(-g - \omega^2, -2\omega)$, and the only $L$ with $p_{A+LC} = (X + \nu)^2$ has entries $-2\nu$, $-g - \nu^2$. With these gains, observer-based feedback has characteristic polynomial $(X + \omega)^2(X + \nu)^2$.
3. (Position feedback only) For $A$ as in (1) or (2), $A + BjC$ is not a Hurwitz matrix for any real $j$. For $A$ as in (1), the dynamic output feedback $z' = -3z + y$, $u = 8z - 3y$ gives a $3 \times 3$ matrix $S$ with $p_S = (X + 1)^3$, which is Hurwitz.
4. (A part that decays by itself) Let $c$ be real and $x_1' = x_1 + x_2 + u$, $x_2' = cx_2$. This system is not controllable. It is stabilizable exactly when $c < 0$, and with gain $(k_1, k_2)$ the closed-loop polynomial is $(X - 1 - k_1)(X - c)$.
:::

## 직관

손바닥 위에 막대를 세울 때 우리는 막대가 기운 각도만 보는 것이 아니라 얼마나 빨리 기우는지도 봅니다. 각도에만 맞춰 손을 움직이면 막대는 이쪽저쪽으로 흔들리기만 하고 멎지 않습니다. 흔들림을 멎게 하는 것은 속도에 맞춘 움직임입니다.

(3)이 이 말입니다. 위치에만 비례하는 힘은 용수철처럼 되돌리기만 할 뿐 흔들림을 줄이지 못합니다. 속도를 직접 재지 못하면 위치의 변화에서 속도를 짐작해야 하고, 그러려면 앞선 위치를 기억하는 장치가 있어야 합니다. (3)의 $3z$는 $y$를 조금 늦게 따라가는 값이어서, $y$와 $3z$를 견주면 $y$가 늘고 있는지 줄고 있는지가 드러납니다.

(4)에서는 $x_2$에 입력이 닿지 않습니다. $c < 0$이면 $x_2$가 스스로 사라지므로 $x_1$만 돌보면 되고, $c \ge 0$이면 $0$이 아닌 $x_2$를 $0$으로 보낼 방법이 없습니다.

## 증명

:::idea
$2 \times 2$와 $3 \times 3$ 행렬의 $p_M$을 직접 계산해 계수를 비교한다. (3)의 앞부분은 대각합이 $0$이라는 것으로 충분하다.
:::

:::hint
$2 \times 2$ 행렬 $M$에서 $p_M = X^2 - (\operatorname{tr} M)X + \det M$이다. (3)의 $A + BjC$의 대각합은 얼마인가?
:::

:::proof
$2 \times 2$ 행렬 $M$에서 $p_M = X^2 - (\operatorname{tr} M)X + \det M$이다. (1)과 (2)를 함께 증명한다. $A = \begin{pmatrix} 0 & 1 \\ g & 0 \end{pmatrix}$라 하고 $g \ge 0$이라 하자. $g = 0$이면 (1)의 $A$이다.

**(1), (2)** $K = \begin{pmatrix} k_1 & k_2 \end{pmatrix}$이고 $L$의 성분이 $l_1$, $l_2$이면
$$
\begin{aligned}
A + BK &= \begin{pmatrix} 0 & 1 \\ g + k_1 & k_2 \end{pmatrix}, \\
A + LC &= \begin{pmatrix} l_1 & 1 \\ g + l_2 & 0 \end{pmatrix}
\end{aligned}
$$
이므로 $p_{A+BK} = X^2 - k_2X - (g + k_1)$이고 $p_{A+LC} = X^2 - l_1X - (g + l_2)$이다. $(X + \omega)^2 = X^2 + 2\omega X + \omega^2$과 계수를 비교하면 $k_2 = -2\omega$, $k_1 = -g - \omega^2$이고, $(X + \nu)^2$과 비교하면 $l_1 = -2\nu$, $l_2 = -g - \nu^2$이다. $g > 0$이면 $p_A = X^2 - g$는 양수인 근 $\sqrt{g}$를 가지므로 $A$는 후르비츠 행렬이 아니다. $p_N$은 [[separation-principle-for-observers|관측기를 쓴 되먹임과 분리 원리]]의 (1)에 의해 두 다항식의 곱이다.

**(3)** $A + BjC = \begin{pmatrix} 0 & 1 \\ g + j & 0 \end{pmatrix}$이므로 다항식은 $X^2 - (g + j)$이다. $\lambda$가 그 복소수 근이면 $-\lambda$도 복소수 근이므로 두 실수부가 모두 음수일 수 없다. 뒤의 되먹임에서는 $F = (-3)$, $G = (1)$, $H = (8)$, $J = (-3)$이므로
$$
S = \begin{pmatrix} 0 & 1 & 0 \\ -3 & 0 & 8 \\ 1 & 0 & -3 \end{pmatrix}
$$
이고, $XI_3 - S$의 행렬식을 첫째 행으로 전개하면
$$
\begin{aligned}
p_S &= X \cdot X(X + 3) \\
&\quad + \bigl(3(X + 3) - 8\bigr) \\
&= X^3 + 3X^2 + 3X + 1
\end{aligned}
$$
이다. 이것은 $(X + 1)^3$이다.

**(4)** $A = \begin{pmatrix} 1 & 1 \\ 0 & c \end{pmatrix}$이고 입력 행렬은 $e_1$이다. $Ae_1 = e_1$이므로 [[kalman-rank-condition|도달가능한 부분공간]]은 $e_1$의 배수 전체이고 계는 제어가능하지 않다. $P = I_2$가 [[controllable-decomposition|제어가능한 부분의 분해]]의 (1)의 조건을 만족하므로 $q_{A,e_1} = X - c$이고, 안정화가능성과 검출가능성의 (1)에 의해 안정화가능한 것은 정확히 $c < 0$일 때이다. 폐루프의 행렬은 $\begin{pmatrix} 1 + k_1 & 1 + k_2 \\ 0 & c \end{pmatrix}$이므로 다항식은 $(X - 1 - k_1)(X - c)$이다.
:::

## 예시와 반례

:::example[$g = 1$인 막대에 수를 넣어 보기]
$\omega = 1$, $\nu = 2$로 두면 $K = \begin{pmatrix} -2 & -2 \end{pmatrix}$이고 $L$의 성분은 $-4$, $-5$입니다. 장치가 풀어야 하는 방정식은
$$
\begin{aligned}
z_1' &= z_2 - 4(z_1 - y), \\
z_2' &= z_1 + u - 5(z_1 - y), \\
u &= -2z_1 - 2z_2
\end{aligned}
$$
입니다. 막대의 위치 $y$만 넣으면 입력 $u$가 나옵니다. 전체 계의 근은 $-1$과 $-2$가 두 번씩입니다.
:::

:::counterexample[위치의 이득을 크게 해도 소용없다]
이중 적분기에 $u = -100y$를 넣으면 다항식은 $X^2 + 100$이고 근은 $10i$와 $-10i$입니다. 이득을 키우면 더 빨리 흔들릴 뿐 흔들림은 줄지 않습니다. 반대로 $u = y$이면 근이 $1$과 $-1$이어서 상태가 커집니다.
:::

## 확인 질문

:::check[(1)에서 $\omega$를 두 배로 하면 이득은 얼마나 커지는가?]
위치의 이득 $-\omega^2$은 네 배, 속도의 이득 $-2\omega$는 두 배가 됩니다. 빨리 멎게 하려면 그만큼 큰 입력을 쓸 수 있어야 합니다. 이 항목에서는 입력의 크기에 제한을 두지 않았습니다.
:::

:::check[(4)에서 $c = -1$일 때 상태가 $\exp(-5t)$의 빠르기로 줄어들게 할 수 있는가?]
모든 처음 상태에서 그렇게 할 수는 없습니다. $x_2(t) = \exp(-t)x_2(0)$은 입력에 상관없습니다. $x_2(0) = 0$인 상태에서 출발하면 $k_1 = -6$으로 $x_1(t) = \exp(-5t)x_1(0)$이 됩니다.
:::
