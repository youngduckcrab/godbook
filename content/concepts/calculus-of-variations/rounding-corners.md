---
title: 꺾인 점 다듬기
title_en: Rounding Corners
aliases: [꺾인 점을 다듬는 정리, 모서리 다듬기, 연속미분가능한 함수로 어림하기, rounding corners, rounding off corners, C1 approximation of piecewise C1 functions]
kind: theorem
field: calculus-of-variations
msc: ["49J05", "49K05"]
level: undergrad
summary: 꺾인 점 가까이의 짧은 구간에서만 함수를 고쳐, 기울기를 일정한 배 안에 두면서 연속미분가능한 함수로 만든다. 그래서 허용함수를 연속미분가능한 것으로 좁혀도 범함수의 하한은 그대로이고, 연속미분가능한 함수의 약한 극소도 두 범위에서 같은 뜻이 된다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, continuously-differentiable, infimum-exists, heine-borel-in-rn, continuous-image-of-compact, continuity-of-maps-into-rn, continuous-map]
proof: full
sources:
  - ref: soga-tonelli-calculus-of-variations
    loc: "§3, 립시츠 연속인 곡선을 매끄러운 곡선으로 어림하는 대목 (p.9)"
    checked: original
    note: "출처는 립시츠 연속인 곡선을 구간 밖으로 상수로 늘려 표준 연화자로 고르고 끝점을 일차식으로 맞춘 뒤, 르베그의 지배 수렴 정리로 범함수의 값이 수렴함을 보인다. 이 항목의 (2)는 조각마다 연속미분가능한 함수에 대한 같은 종류의 어림이지만 증명이 다르다. 꺾인 점의 가까이에서만 기울기를 이차식으로 바꾸므로 르베그 적분을 쓰지 않고, 나머지 구간에서 함수가 그대로이다. 구간의 길이와 상수를 적은 (1)의 꼴과 (3)은 이 대목에 없다."
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "Example 4 (pp.6–7)"
    checked: original
    note: "출처는 꺾인 점이 하나인 함수를 그 점 가까이에서만 고친 C¹ 함수의 열을 말로 적고 그림으로 보인다. 이 항목의 (1)은 그 방법을 일반의 함수에 대해 식으로 적은 것이다. 반례 '최솟값을 주는 함수까지 옮겨지지는 않는 경우'는 이 Example 4 와 같은 문제이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, 꺾인 점, 한쪽 값은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언, $\Omega$, $\mathfrak{J}_L$, 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이며, 전역 최소, 강한 극소, 약한 극소는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. 하한은 [[infimum-exists|하한의 존재]]의 것이다. $a < b$이다.

1. (다듬은 함수) $y \in \mathsf{PC}^1[a, b]$이고 실수 $M$이 꺾인 점이 아닌 모든 $x$에서 $|y'(x)| \le M$을 만족한다고 하자. 모든 실수 $\varepsilon > 0$에 대하여 다음을 만족하는 [[continuously-differentiable|연속미분가능한]] 함수 $\psi : [a, b] \to \mathbb{R}$와 $(a, b)$에 든 유한 개의 닫힌구간이 있다. 닫힌구간들은 둘씩 서로소이고 길이의 합이 $\varepsilon$ 이하이다.
   - (i) $\psi(a) = y(a)$, $\psi(b) = y(b)$이고, 닫힌구간들 밖의 모든 $x \in [a, b]$에서 $\psi(x) = y(x)$이다. $y$가 꺾인 점을 갖지 않으면 $\psi = y$이고 닫힌구간은 하나도 없다.
   - (ii) 모든 $x \in [a, b]$에서 $|\psi'(x)| \le \tfrac{7}{2}M$이고 $|\psi(x) - y(x)| \le 3M\varepsilon$이다. 또 $y$의 꺾인 점이 아닌 모든 $x$에서 $|\psi'(x) - y'(x)| \le \tfrac{9}{2}M$이다.
2. (범함수의 값과 하한) $L$이 $\Omega$ 위의 라그랑지언이고, $G$가 $\mathbb{R}^2$의 열린집합이며, $a \le x \le b$이고 $(x, u) \in G$이면 모든 실수 $q$에서 $(x, u, q) \in \Omega$라 하자. 예를 들어 $\Omega = \mathbb{R}^3$, $G = \mathbb{R}^2$이다.
   - (i) $y \in \mathsf{PC}^1[a, b]$이고 모든 $x$에서 $(x, y(x)) \in G$이면, $y$는 $\Omega$ 안에 있다. 모든 실수 $\tau > 0$에 대하여, $\psi(a) = y(a)$, $\psi(b) = y(b)$이고 모든 $x$에서 $(x, \psi(x)) \in G$, $|\psi(x) - y(x)| \le \tau$이며 $|\mathfrak{J}_L(\psi) - \mathfrak{J}_L(y)| \le \tau$인 연속미분가능한 $\psi : [a, b] \to \mathbb{R}$가 있다.
   - (ii) $A$, $B$가 실수이고, $y(a) = A$, $y(b) = B$이며 모든 $x$에서 $(x, y(x)) \in G$인 $y \in \mathsf{PC}^1[a, b]$ 전체의 집합을 $\mathscr{A}$, 그 가운데 연속미분가능한 것 전체의 집합을 $\mathscr{A}^1$이라 하자. $\mathscr{A}$가 공집합이 아니면 $\mathscr{A}^1$도 공집합이 아니다. 이때 $\mathfrak{J}_L$이 $\mathscr{A}$에서 아래로 유계인 것은 정확히 $\mathscr{A}^1$에서 아래로 유계일 때이고, 그때
     $$
     \begin{aligned}
     &\inf\,\{\mathfrak{J}_L(y) : y \in \mathscr{A}\} \\
     &\quad = \inf\,\{\mathfrak{J}_L(y) : y \in \mathscr{A}^1\}
     \end{aligned}
     $$
     이다.
3. (연속미분가능한 함수의 극소) $L$이 $\Omega$ 위의 라그랑지언이고 $y_0$이 변분 문제의 허용함수이며 연속미분가능하다고 하자. $\mathscr{D}^1$을 연속미분가능한 허용함수 전체의 집합이라 하자.
   - (i) $y_0$이 변분 문제의 약한 극소인 것은 정확히 $y_0$이 $\mathscr{D}^1$에서 약한 극소일 때이다.
   - (ii) $\Omega$와 $G$가 (2)와 같고 $\Omega$에 드는 세 수 $(x, u, q)$가 $a \le x \le b$이면 언제나 $(x, u) \in G$를 만족하면, $y_0$이 변분 문제의 강한 극소, 전역 최소인 것은 정확히 $\mathscr{D}^1$에서 각각 강한 극소, 전역 최소일 때이다.
:::

:::english
Let $y\in\mathsf{PC}^1[a,b]$ with $|y'|\le M$ away from its corners. For every $\varepsilon>0$ there is a continuously differentiable $\psi$ on $[a,b]$ with the same end values that agrees with $y$ outside finitely many disjoint closed intervals of total length at most $\varepsilon$ and satisfies $|\psi'|\le\frac72 M$ and $|\psi-y|\le 3M\varepsilon$. Consequently, if $L(x,u,q)$ is defined for all slopes $q$ whenever $(x,u)$ lies in an open set $G$, then the infimum of $\mathfrak{J}_L$ over the $\mathsf{PC}^1$ functions with graph in $G$ and given end values equals the infimum over the continuously differentiable ones. A continuously differentiable admissible function is a weak minimum among all admissible functions if and only if it is one among the continuously differentiable ones.
:::

## 직관

사포로 모서리를 문지르는 것과 같습니다. 꺾인 곳의 아주 가까이만 둥글게 갈아 내고 나머지는 건드리지 않습니다. 갈아 낸 구간이 짧고 그 안에서 기울기가 지나치게 커지지 않으면, 적분은 거의 달라지지 않습니다.

둥글게 만들 때 맞출 것이 셋입니다. 왼쪽 끝의 기울기, 오른쪽 끝의 기울기, 그리고 구간을 지나는 동안의 높이 변화입니다. 기울기를 이차식으로 잡으면 계수가 셋이므로 이 셋을 정확히 맞출 수 있습니다. 양 끝의 기울기만 맞추고 곧게 이으면 높이가 어긋나 오른쪽을 통째로 옮겨야 합니다.

기울기가 $M$의 몇 배까지 커지는지가 중요합니다. 배수가 구간의 길이와 무관하므로, 구간을 아무리 줄여도 $L$에 넣는 세 수가 한 콤팩트 집합 안에 머뭅니다.

(2)의 조건은 다듬은 함수의 기울기가 원래보다 커져도 $L$이 정해지게 하는 것입니다. (3)의 (i)에서는 이 조건이 필요 없습니다. 작은 차이 $y - y_0$만 다듬으므로 기울기의 변화도 작기 때문입니다.

## 증명

:::idea
꺾인 점 $c$를 가운데 둔 구간 $[c - h, c + h]$에서 기울기를 이차식으로 바꾼다. 양 끝의 기울기와 적분값을 맞추면 바깥의 $y$와 매끄럽게 이어진다. $h$가 작으면 바뀐 부분이 적분에 주는 영향이 작다.
:::

:::hint
$[0, 1]$에서 $r(0) = p_1$, $r(1) = p_2$, $\int_0^1 r = m$인 이차 다항함수 $r$을 찾아보라.
:::

:::hint
(3)에서는 $y$를 바로 다듬지 말고 $\eta = y - y_0$을 다듬어 $y_0$에 더하라.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "범함수 (n)"은 [[variational-functional|변분 문제와 범함수]]의 번호이다.

**이차식.** 실수 $p_1$, $p_2$, $m$에 대하여
$$
\begin{aligned}
r(t) &= p_1(1 - t)(1 - 3t) \\
&\quad + p_2\,t(3t - 2) \\
&\quad + 6m\,t(1 - t)
\end{aligned}
$$
로 둔다. $r(0) = p_1$, $r(1) = p_2$이다. $\int_0^1 (1 - 4t + 3t^2)\,dt = 0$, $\int_0^1 (3t^2 - 2t)\,dt = 0$, $\int_0^1 6t(1 - t)\,dt = 1$이므로 $\int_0^1 r = m$이다. $0 \le t \le 1$이면 $-2 \le 1 - 3t \le 1$이고
$$
(1 - t)(1 - 3t) = 3\bigl(t - \tfrac{2}{3}\bigr)^2 - \tfrac{1}{3}
$$
이므로 $|(1 - t)(1 - 3t)| \le 1$이다. $t$를 $1 - t$로 바꾸면 $|t(3t - 2)| \le 1$이다. 또 $0 \le 6t(1 - t) \le \tfrac{3}{2}$이다. 따라서 $|p_1|$, $|p_2|$, $|m|$이 모두 $M$ 이하이면 $|r(t)| \le \tfrac{7}{2}M$이다.

**(1).** 꺾인 점이 없으면 조각 (5)의 (iii)에 의해 $\psi = y$로 된다. 꺾인 점을 $c_1 < \dots < c_k$라 하자($k \ge 1$). $h > 0$을 $2kh \le \varepsilon$이고 닫힌구간 $J_j = [c_j - h, c_j + h]$들이 $(a, b)$에 들며 서로소이게 잡는다. 길이의 합은 $2kh \le \varepsilon$이다.

$j$마다 $p_1 = y'(c_j - h)$, $p_2 = y'(c_j + h)$, $m = \bigl(y(c_j + h) - y(c_j - h)\bigr)/(2h)$로 위의 $r$을 만들어 $r_j$라 한다. 두 점은 꺾인 점이 아니므로 $|p_1|$, $|p_2| \le M$이고, 조각 (5)의 (iv)에 의해 $|m| \le M$이다. $J_j$에서
$$
\begin{aligned}
\psi(x) &= y(c_j - h) \\
&\quad + \int_{c_j - h}^x r_j\Bigl(\frac{t - c_j + h}{2h}\Bigr)\,dt
\end{aligned}
$$
로, $J_j$들 밖에서는 $\psi(x) = y(x)$로 정한다. 조각 (7)에 의해 $\psi$는 $J_j$에서 연속미분가능하고 $\psi'(x) = r_j\bigl((x - c_j + h)/(2h)\bigr)$이다. 치환하면 $\psi(c_j + h) = y(c_j - h) + 2h\int_0^1 r_j = y(c_j + h)$이다. 그러므로 $\psi$는 $J_j$의 양 끝에서 $y$와 값이 같고, 조각 (9)의 (ii)에 의해 $\psi \in \mathsf{PC}^1[a, b]$이다. $J_j$의 양 끝에서 두 한쪽 값은 바깥쪽이 $y'(c_j \pm h)$, 안쪽이 $r_j(0)$과 $r_j(1)$로 서로 같다. $J_j$들 밖에는 $y$의 꺾인 점이 없다. 따라서 $\psi$는 꺾인 점을 갖지 않고, 조각 (5)의 (iii)에 의해 연속미분가능하다. (i)이 성립한다.

$J_j$에서 $|\psi'| \le \tfrac{7}{2}M$이고 밖에서는 $\psi' = y'$이므로 $|\psi'| \le \tfrac{7}{2}M$이다. 그러면 꺾인 점이 아닌 점에서 $|\psi' - y'| \le \tfrac{9}{2}M$이다. $x \in J_j$이면 $x$는 $J_j$의 두 끝 가운데 하나와의 거리가 $h$ 이하이고 두 끝에서 $\psi - y = 0$이므로, 조각 (5)의 (iv)를 $\psi - y$에 써서
$$
\begin{aligned}
|\psi(x) - y(x)| &\le \tfrac{9}{2}Mh \\
&\le \tfrac{9}{4}M\varepsilon \le 3M\varepsilon
\end{aligned}
$$
을 얻는다. (ii)가 성립한다.

**(2)의 (i).** 모든 한쪽 값에서 $(c, y(c), y'(c\pm)) \in \Omega$이므로 $y$는 $\Omega$ 안에 있다. 집합 $\Omega_G = \{(x, u, q) \in \mathbb{R}^3 : (x, u) \in G\}$는 열린집합 $G$의 [[continuous-map|연속 사상]] $\pi(x, u, q) = (x, u)$에 의한 역상이므로 열린집합이고 $y$는 $\Omega_G$ 안에 있다. 범함수 (2)의 (i)을 $\Omega_G$에 써서, $c \in [a, b]$이고 $|u - y(c)| \le \rho$이면 $(c, u) \in G$인 $\rho > 0$을 얻는다. $M > 0$을 꺾인 점이 아닌 모든 $x$에서 $|y'(x)| \le M$이게 잡는다. $[a, b] \times [-\rho, \rho] \times [-\tfrac{7}{2}M, \tfrac{7}{2}M]$에 해당하는 $\mathbb{R}^3$의 닫히고 유계인 집합을, $(x, v, q)$에서의 값이 $(x, y(x) + v, q)$인 사상으로 보낸 상을 $K$라 하자. 이 사상은 [[continuity-of-maps-into-rn|ℝⁿ 값 함수의 연속]]의 (1)에 의해 연속이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)과 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 $K$는 콤팩트이고, $\rho$의 성질과 $G$의 가정에 의해 $K \subseteq \Omega$이다. 하이네–보렐 정리의 (4)에 의해 $K$에서 $|L| \le N$인 $N > 0$이 있다.

$\varepsilon > 0$을 $3M\varepsilon \le \rho$, $3M\varepsilon \le \tau$, $2N\varepsilon \le \tau$이게 잡고 (1)의 $\psi$를 만든다. (1)의 (ii)에 의해 모든 $x$에서 $(x, \psi(x), \psi'(x)) \in K$이고, 특히 $(x, \psi(x)) \in G$이다. $y$의 세 수도 $K$에 든다. 두 피적분함수는 길이의 합이 $\varepsilon$ 이하인 닫힌구간들 밖에서 유한 개의 점을 빼고 같고, 그 안에서 차의 절댓값이 $2N$ 이하이다. 조각 (3)의 (ii)와 (iv)에 의해 $|\mathfrak{J}_L(\psi) - \mathfrak{J}_L(y)| \le 2N\varepsilon \le \tau$이다.

**(2)의 (ii).** 첫 문장은 (i)이다. $\mathscr{A}^1 \subseteq \mathscr{A}$이므로 $\mathscr{A}$에서의 하계는 $\mathscr{A}^1$에서의 하계이다. 거꾸로 $\lambda$가 $\mathscr{A}^1$에서의 하계라 하자. $y \in \mathscr{A}$이면 (i)에 의해 모든 $\tau > 0$에서 $\lambda \le \mathfrak{J}_L(\psi) \le \mathfrak{J}_L(y) + \tau$인 $\psi \in \mathscr{A}^1$이 있으므로 $\lambda \le \mathfrak{J}_L(y)$이다. 두 집합의 하계가 같으므로 하한도 같다.

**(3)의 (i).** 변분 문제의 약한 극소이면 $\mathscr{D}^1$에서도 약한 극소이다([[weak-and-strong-minimum|약한 극소와 강한 극소]]의 (2)). 거꾸로 $y_0$이 $\mathscr{D}^1$에서 $\delta$로 약한 극소라 하자. 범함수 (2)에서 얻은 $y_0$의 여유를 $\rho$, $K$라 하고 $K$에서 $|L| \le N$이라 하자. $\delta' > 0$을 $4\delta' \le \delta$, $4\delta' \le \rho$이게 잡는다. $y$가 허용함수이고 모든 $x$에서 $|y(x) - y_0(x)| < \delta'$, $y$의 꺾인 점이 아닌 모든 $x$에서 $|y'(x) - y_0'(x)| < \delta'$이라 하자. $\eta = y - y_0 \in \mathsf{PC}^1_0[a, b]$를 $M = \delta'$과 $0 < \varepsilon \le \tfrac{1}{3}$인 $\varepsilon$으로 (1)에 따라 다듬은 함수를 $\psi$라 하고 $z = y_0 + \psi$로 둔다. $z$는 연속미분가능하고 끝점의 값이 $y_0$과 같으며, 모든 $x$에서
$$
\begin{aligned}
|z(x) - y_0(x)| &< \delta' + 3\delta'\varepsilon \le 2\delta', \\
|z'(x) - y_0'(x)| &\le \tfrac{7}{2}\delta' < 4\delta'
\end{aligned}
$$
이다. 오른쪽은 모두 $\delta$ 이하이고 $\rho$ 이하이다. 범함수 (2)의 (ii)에 의해 $z$는 $\Omega$ 안에 있고 $K_z \subseteq K$이며, 같은 까닭으로 $K_y \subseteq K$이다. 그러므로 $z \in \mathscr{D}^1$이고 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(z)$이다. $z$와 $y$는 길이의 합이 $\varepsilon$ 이하인 닫힌구간들 밖에서 같으므로 (2)의 (i)에서처럼 $\mathfrak{J}_L(z) \le \mathfrak{J}_L(y) + 2N\varepsilon$이다. $\varepsilon$은 얼마든지 작게 잡을 수 있으므로 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y)$이다. 곧 $y_0$은 $\delta'$으로 약한 극소이다.

**(3)의 (ii).** 가정에 의해 모든 허용함수 $y$는 $(x, y(x)) \in G$를 만족하므로 허용함수의 집합은 (2)의 $\mathscr{A}$이고 $\mathscr{D}^1 = \mathscr{A}^1$이다. 전역 최소는 (2)의 (ii)에서 하계가 같다는 것이다. $y_0$이 $\mathscr{D}^1$에서 $\delta$로 강한 극소이고 $y$가 모든 $x$에서 $|y(x) - y_0(x)| < \delta/2$인 허용함수라 하자. $0 < \tau < \delta/2$인 모든 $\tau$에 대하여 (2)의 (i)의 $\psi$는 $|\psi(x) - y_0(x)| < \delta$를 만족하므로 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(\psi) \le \mathfrak{J}_L(y) + \tau$이다. 따라서 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y)$이다. 거꾸로는 약한 극소와 강한 극소의 (2)이다.
:::

## 예시와 반례

:::example[$|x|$를 다듬기]
$[-1, 1]$에서 $y(x) = |x|$의 꺾인 점은 $0$이고 $M = 1$입니다. $0 < h < 1$이면 $p_1 = -1$, $p_2 = 1$, $m = 0$이므로 $t = (x + h)/(2h)$에서
$$
\begin{aligned}
r(t) &= -(1 - 4t + 3t^2) + (3t^2 - 2t) \\
&= 2t - 1 = \frac{x}{h}
\end{aligned}
$$
입니다. $[-h, h]$에서 $\psi(x) = h + \int_{-h}^x (t/h)\,dt = \dfrac{x^2 + h^2}{2h}$이고, 이것은 양 끝에서 $|x|$와 값도 기울기도 맞는 포물선입니다.
:::

:::counterexample[최솟값을 주는 함수까지 옮겨지지는 않는 경우]
(2)의 (ii)는 하한이 같다고 말할 뿐, 하한을 주는 함수가 $\mathscr{A}^1$에도 있다고 말하지 않습니다. $\Omega = \mathbb{R}^3$, $L(x, y, p) = (p^2 - 1)^2$이고 $[0, 1]$에서 끝점의 값이 모두 $0$이면, 기울기가 $1$과 $-1$인 천막 모양의 함수에서 $\mathfrak{J}_L = 0$입니다. 연속미분가능한 함수에서도 하한은 $0$이지만, 기울기가 $1$과 $-1$ 사이의 값을 건너뛸 수 없으므로 $0$이 되는 함수는 없습니다.
:::

:::counterexample[기울기에 제한이 있으면 다듬은 함수가 벗어나는 경우]
$\Omega = \{(x, y, p) : -1 < p < 1\}$이면 (2)의 조건을 만족하는 공집합이 아닌 $G$는 $a \le x \le b$인 점을 갖지 않습니다. $y$의 기울기가 $\Omega$의 범위에 들어도 (1)의 $\psi$의 기울기는 $\tfrac{7}{2}M$까지 허용되므로 $\psi$가 $\Omega$ 안에 있다는 것을 (1)만으로는 알 수 없습니다.
:::

## 확인 질문

:::check[다듬은 구간의 길이가 $0$으로 갈 때 $|\psi' - y'|$의 상한도 $0$으로 가는가?]
꺾인 점이 있으면 그렇지 않습니다. $\psi'$은 연속이고 $y'$은 $c$에서 $y'(c-)$와 $y'(c+)$로 갈라지므로, $|\psi'(c) - y'(c-)|$와 $|\psi'(c) - y'(c+)|$ 가운데 큰 쪽은 $|y'(c+) - y'(c-)|/2$ 이상입니다. 그래서 $|\psi' - y'|$의 상한도 그 이상입니다. 작아지는 것은 차이 나는 구간의 길이이고, 그래서 적분의 값은 가까워집니다.
:::

:::check[(3)의 (i)을 $y$를 직접 다듬어 증명하면 무엇이 문제인가?]
$|y'| \le M$일 때 다듬은 함수의 기울기는 $\tfrac{7}{2}M$까지 커질 수 있으므로 $y_0'$과 가깝다는 보장이 없습니다. 약한 극소는 기울기까지 가까운 함수하고만 견줍니다. 차이 $\eta$를 다듬으면 기울기의 변화가 $\delta'$의 $\tfrac{9}{2}$배 이하로 작습니다.
:::
