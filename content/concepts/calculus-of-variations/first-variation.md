---
title: 일차 변분
title_en: The First Variation
aliases: [일차 변분, 첫째 변분, 범함수의 일차 변분, first variation, Gateaux derivative of a functional]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 함수 y 를 η 방향으로 조금 움직일 때 범함수의 값이 변하는 첫째 비율인 일차 변분을 정의하고, 그것이 정말 도함수라는 것과 어림의 오차가 방향에 고르게 작다는 것을 증명한다. 약한 극소이면 일차 변분이 0이다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, continuous-on-compact-is-uniformly-continuous, compact-space, chain-rule-along-a-curve, curves-and-mean-value-inequality, continuous-partials-imply-differentiable, continuously-differentiable-map, jacobian-matrix, mean-value-theorem, one-sided-limit]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§2.1의 Definition 2.1 (p.3), Proposition 2.4와 증명, 식 (1) (pp.3–4), Theorem 2.6 (1) (p.4)"
    checked: original
    note: "출처는 일차 변분을 방향마다의 극한으로 정의한다. L 이 C² 이고 함수가 C¹ 인 경우를 다루며, 적분 기호 아래의 미분에 라이프니츠의 정리를 써서 (3)의 s = 0 인 경우와 식을 얻고, 극값이면 변분이 0임을 보인다. 이 항목은 L 이 C¹ 이고 함수가 조각마다 연속미분가능한 경우를 다루고, 콤팩트 집합 위의 고른 연속과 평균값 정리로 (2)를 먼저 보인 뒤 (3)과 (4)를 끌어낸다. 출처는 극한이 있다는 것을 바로 계산하고, (2)처럼 가까운 함수 전체에 대한 오차를 따로 적지 않는다."
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§1 Introduction and problem statement, 식 (1.3) (p.3)"
    checked: original
    note: "약한 극소의 필요조건으로 일차 변분이 0이라는 것을 적은 자리이다. 출처는 이것을 알려진 사실로 인용하고 증명하지 않는다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Mathematical Background 절 (pp.2–3)"
    checked: original
    note: "견주는 함수를 수 하나로 매긴 가족을 넣어 값을 그 수로 미분하고, 최소이면 그 도함수가 0이라는 것에서 시작하는 유도이다. (3)과 (5)의 발상과 같다. 출처의 가족은 두 번 연속미분가능하고 끝점의 값을 지킨다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, $\mathsf{PC}^1_0[a, b]$, 꺾인 점, 한쪽 값, 조각마다 연속인 함수의 적분과 "유한 개의 점을 빼고"는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. 라그랑지언 $L$과 그 정의역 $\Omega$, $L_y$, $L_p$, "$\Omega$ 안에 있다", $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이고, 약한 극소와 극대는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. $a < b$이고 $L$은 $\Omega$ 위의 라그랑지언이며, $y \in \mathsf{PC}^1[a, b]$는 $\Omega$ 안에 있다.

**일차 변분.** $\eta \in \mathsf{PC}^1[a, b]$에 대하여
$$
\begin{aligned}
&\delta\mathfrak{J}_L(y; \eta) \\
&\quad = \int_a^b \bigl(L_y(x, y(x), y'(x))\,\eta(x) \\
&\qquad\quad + L_p(x, y(x), y'(x))\,\eta'(x)\bigr)\,dx
\end{aligned}
$$
로 정하고, 이것을 $y$에서 $\eta$ 방향의 $\mathfrak{J}_L$의 **일차 변분**(first variation)이라 한다. 피적분함수는 유한 개의 점을 빼고 정해지는 조각마다 연속인 함수이다. $\eta$의 끝점의 값은 $0$이 아니어도 된다.

다음이 성립한다.

1. (방향에 대한 선형) $\eta$, $\theta \in \mathsf{PC}^1[a, b]$이고 $\alpha$, $\beta$가 실수이면 $\delta\mathfrak{J}_L(y; \alpha\eta + \beta\theta) = \alpha\,\delta\mathfrak{J}_L(y; \eta) + \beta\,\delta\mathfrak{J}_L(y; \theta)$이다.
2. (고른 어림) 실수 $\rho > 0$이 있어 다음이 성립한다. 모든 $x$에서 $|z(x) - y(x)| \le \rho$이고 유한 개의 점을 빼고 $|z'(x) - y'(x)| \le \rho$인 $z \in \mathsf{PC}^1[a, b]$ 전체의 집합을 $\mathscr{V}$라 하자. $\mathscr{V}$의 함수는 모두 $\Omega$ 안에 있다. 또 모든 실수 $\varepsilon > 0$에 대하여 실수 $\delta > 0$이 있어, 모든 $x$에서 $|w(x) - z(x)| \le \delta$이고 유한 개의 점을 빼고 $|w'(x) - z'(x)| \le \delta$인 모든 $z$, $w \in \mathscr{V}$에서 다음 둘이 성립한다.
   - (i) $\mathfrak{J}_L(w) - \mathfrak{J}_L(z) - \delta\mathfrak{J}_L(z; w - z)$의 절댓값은 $\varepsilon\displaystyle\int_a^b (|w - z| + |w' - z'|)$ 이하이다.
   - (ii) 모든 $\theta \in \mathsf{PC}^1[a, b]$에서 $\delta\mathfrak{J}_L(w; \theta) - \delta\mathfrak{J}_L(z; \theta)$의 절댓값은 $\varepsilon\displaystyle\int_a^b (|\theta| + |\theta'|)$ 이하이다.
3. (한 방향으로 움직이기) $\eta \in \mathsf{PC}^1[a, b]$이면 실수 $s_0 > 0$이 있어, $|s| \le s_0$인 모든 $s$에서 $y + s\eta$는 $\Omega$ 안에 있고, $\varphi(s) = \mathfrak{J}_L(y + s\eta)$로 정한 $\varphi : [-s_0, s_0] \to \mathbb{R}$는 연속미분가능하며 $\varphi'(s) = \delta\mathfrak{J}_L(y + s\eta; \eta)$이다. 특히 $\varphi'(0) = \delta\mathfrak{J}_L(y; \eta)$이다.
4. (두 방향으로 움직이기) $\eta$, $\theta \in \mathsf{PC}^1[a, b]$이면 실수 $s_0 > 0$이 있어, $|s| < s_0$이고 $|t| < s_0$인 모든 $(s, t)$에서 $y + s\eta + t\theta$는 $\Omega$ 안에 있고, $\Phi(s, t) = \mathfrak{J}_L(y + s\eta + t\theta)$로 정한 함수 $\Phi$는 이 $(s, t)$ 전체의 집합에서 [[continuously-differentiable-map|연속미분가능]]하며, $z = y + s\eta + t\theta$로 두면 $\partial_1\Phi(s, t) = \delta\mathfrak{J}_L(z; \eta)$, $\partial_2\Phi(s, t) = \delta\mathfrak{J}_L(z; \theta)$이다.
5. (극소의 필요조건) $\mathscr{Y}$가 $\Omega$ 안에 있는 $\mathsf{PC}^1[a, b]$의 함수들의 집합이고 $y$가 $\mathscr{Y}$에서 약한 극소이며 $\eta \in \mathsf{PC}^1[a, b]$라 하자.
   - (i) $0 \le s \le s_1$인 모든 $s$에서 $y + s\eta \in \mathscr{Y}$인 실수 $s_1 > 0$이 있으면 $\delta\mathfrak{J}_L(y; \eta) \ge 0$이다.
   - (ii) $|s| \le s_1$인 모든 $s$에서 $y + s\eta \in \mathscr{Y}$인 실수 $s_1 > 0$이 있으면 $\delta\mathfrak{J}_L(y; \eta) = 0$이다.
   - (iii) $y$가 변분 문제의 약한 극소이거나 약한 극대이면, 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\delta\mathfrak{J}_L(y; \eta) = 0$이다.
:::

:::english
For $y$ lying in $\Omega$ and $\eta\in\mathsf{PC}^1[a,b]$, the first variation is $\delta\mathfrak{J}_L(y;\eta)=\int_a^b\bigl(L_y(x,y,y')\eta+L_p(x,y,y')\eta'\bigr)dx$. It is linear in $\eta$. There is $\rho>0$ such that all $z$ with $|z-y|\le\rho$ and $|z'-y'|\le\rho$ lie in $\Omega$. For every $\varepsilon>0$ there is $\delta>0$ such that, for two such functions $z,w$ with $|w-z|,|w'-z'|\le\delta$, the error $\mathfrak{J}_L(w)-\mathfrak{J}_L(z)-\delta\mathfrak{J}_L(z;w-z)$ is at most $\varepsilon\int(|w-z|+|w'-z'|)$ in absolute value, and $\delta\mathfrak{J}_L(w;\theta)-\delta\mathfrak{J}_L(z;\theta)$ is at most $\varepsilon\int(|\theta|+|\theta'|)$. Hence $s\mapsto\mathfrak{J}_L(y+s\eta)$ is continuously differentiable near $0$ with derivative $\delta\mathfrak{J}_L(y+s\eta;\eta)$, and the analogous statement holds for two directions. If $y$ is a weak minimum in $\mathscr{Y}$ and $y+s\eta\in\mathscr{Y}$ for small $s\ge0$, then $\delta\mathfrak{J}_L(y;\eta)\ge0$; if this holds for all small $|s|$, then $\delta\mathfrak{J}_L(y;\eta)=0$. For a weak minimum or maximum of a variational problem, $\delta\mathfrak{J}_L(y;\eta)=0$ for all $\eta\in\mathsf{PC}^1_0[a,b]$.
:::

## 직관

함수 $f$의 최소를 찾을 때는 $f'(x) = 0$인 점을 찾습니다. 변수가 함수 $y$일 때도 같은 생각을 씁니다. 방향 $\eta$를 하나 고르고 $y$를 $y + s\eta$로 조금 움직이면, 범함수의 값은 실수 $s$ 하나의 함수가 됩니다. 이 함수의 $s = 0$에서의 미분계수가 일차 변분입니다.

식은 한 점마다 미분해서 얻습니다. $s$로 미분하면 $L(x, y + s\eta, y' + s\eta')$의 둘째 자리는 $\eta$의 빠르기로, 셋째 자리는 $\eta'$의 빠르기로 움직이므로 $L_y\eta + L_p\eta'$이 나옵니다. 남은 일은 이 미분과 적분의 순서를 바꾸어도 되는지 확인하는 것입니다. $x$마다의 어림 오차가 모든 $x$에서 한꺼번에 작으면 적분해도 작습니다. $y$ 근처의 점들이 콤팩트 집합에 들어 있어서 그렇게 됩니다.

(2)는 오차가 방향 $\eta$를 고르기 전에 미리 정한 $\delta$로 눌린다는 뜻입니다. 다만 값뿐 아니라 기울기도 가까워야 합니다.

## 증명

:::idea
$K$ 위에서 $L_y$와 $L_p$가 고르게 연속이다. 두 함수 $z$, $w$의 값과 기울기가 가까우면 $x$마다 평균값 정리로 $L$의 차를 일차식으로 어림하고, 그 오차를 적분한다. 나머지는 모두 이 어림에서 나온다.
:::

:::hint
$x$를 하나 고정하고 두 점 $(x, z(x), z'(x))$와 $(x, w(x), w'(x))$를 잇는 선분을 생각해 보라. 이 선분은 어디에 들어 있는가?
:::

:::hint
(5)에서는 $s > 0$일 때 $\bigl(\varphi(s) - \varphi(0)\bigr)/s$의 부호를 보라.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "범함수 (n)"은 [[variational-functional|변분 문제와 범함수]]의 번호이다. 범함수 (1)과 조각 (2)에 의해 일차 변분의 피적분함수는 조각마다 연속이다. (1)은 조각 (3)의 (ii)이다.

**(2).** 범함수 (2)의 여유 $\rho$와 콤팩트 집합 $K \subseteq \Omega$를 잡는다. 그 (ii)에 의해 $\mathscr{V}$의 함수는 모두 $\Omega$ 안에 있다.

$\varepsilon > 0$이라 하자. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $L_y$와 $L_p$는 $\Omega$에서 연속이고, $K$는 $\Omega$의 콤팩트 부분집합이다([[compact-space|콤팩트 공간]]의 (4)). [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 연속함수의 고른 연속]]의 (2)를 두 함수에 써서 작은 쪽을 고르면, $P \in K$, $Q \in \Omega$이고 두 점의 거리가 $\delta_0$보다 작을 때마다 $|L_y(P) - L_y(Q)| < \varepsilon$이고 $|L_p(P) - L_p(Q)| < \varepsilon$인 $\delta_0 > 0$이 있다. $\delta = \delta_0/3$으로 둔다.

$z$, $w$가 (2)의 가정을 만족한다고 하자. 유한 개의 점을 뺀 $x$를 하나 고정하면 $x$는 $y$, $z$, $w$의 꺾인 점이 아니고 가정의 부등식이 모두 성립한다. $P = (x, z(x), z'(x))$, $Q = (x, w(x), w'(x))$로 두고 $h = w(x) - z(x)$, $k = w'(x) - z'(x)$로 쓴다. $0 \le \tau \le 1$이면 $P_\tau = P + \tau(Q - P)$의 둘째 자리와 $y(x)$의 차, 셋째 자리와 $y'(x)$의 차는 절댓값이 $\rho$ 이하이다. 양 끝에서 그렇고 $[-\rho, \rho]$가 구간이기 때문이다. 따라서 범함수 (2)의 (i)에 의해 $P_\tau \in K$이다. 또 $P$와 $P_\tau$의 거리는 $|h| + |k| \le 2\delta < \delta_0$ 이하이다.

$L$은 연속미분가능하므로 [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능하다는 정리]]에 의해 미분가능하고, 그 벡터의 성분은 편도함수이다([[jacobian-matrix|야코비 행렬]]의 (4)). 직선 $\tau$에 대한 $P_\tau$의 미분계수는 $(0, h, k)$이므로([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)), [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $g(\tau) = L(P_\tau)$는 $[0, 1]$에서 미분가능하고 $g'(\tau) = L_y(P_\tau)h + L_p(P_\tau)k$이다. [[mean-value-theorem|평균값 정리]]에 의해 $L(Q) - L(P) = g'(\tau)$인 $\tau \in (0, 1)$이 있다. 그러므로
$$
\begin{aligned}
&\bigl|L(Q) - L(P) - L_y(P)h - L_p(P)k\bigr| \\
&\quad \le |L_y(P_\tau) - L_y(P)|\,|h| \\
&\qquad + |L_p(P_\tau) - L_p(P)|\,|k| \\
&\quad \le \varepsilon(|h| + |k|)
\end{aligned}
$$
이다. 이것이 유한 개의 점을 뺀 모든 $x$에서 성립하므로 조각 (3)의 (iii), (iv)로 적분하면 (i)이다.

(ii)도 같다. 유한 개의 점을 뺀 $x$에서
$$
\begin{aligned}
&\bigl|(L_y(Q) - L_y(P))\,\theta(x) \\
&\quad + (L_p(Q) - L_p(P))\,\theta'(x)\bigr| \\
&\quad \le \varepsilon(|\theta(x)| + |\theta'(x)|)
\end{aligned}
$$
이고, 이것을 적분한다.

**(3)과 (4).** 두 방향의 경우를 보인다. 조각 (1)의 (ii)와 (5)에 의해 유계이므로, 모든 $x$에서 $|\eta|$, $|\theta| \le N$이고 꺾인 점이 아닌 모든 점에서 $|\eta'|$, $|\theta'| \le N$인 $N > 0$이 있다. $s_0 = \rho/(2N)$으로 두면 $|s|, |t| \le s_0$일 때 $z_{s,t} = y + s\eta + t\theta$는 (2)의 $\mathscr{V}$에 든다.

$\varepsilon > 0$에 대하여 (2)의 $\delta$를 잡는다. $|r| \le \delta/N$이고 $|s + r| \le s_0$이면 $z_{s,t}$와 $z_{s+r,t}$의 차는 $r\eta$이므로 (2)의 (i)과 (1)에 의해
$$
\begin{aligned}
&\bigl|\Phi(s + r, t) - \Phi(s, t) \\
&\quad - r\,\delta\mathfrak{J}_L(z_{s,t}; \eta)\bigr| \\
&\quad \le \varepsilon\,|r| \int_a^b (|\eta| + |\eta'|)
\end{aligned}
$$
이다. $\varepsilon$은 얼마든지 작게 잡을 수 있고 적분은 $s$, $r$, $\varepsilon$에 무관하므로 $\partial_1\Phi(s, t) = \delta\mathfrak{J}_L(z_{s,t}; \eta)$이다. $\theta$ 쪽도 같다. 또 $(|s - s'| + |t - t'|)N \le \delta$이면 (2)의 (ii)에 의해
$$
\begin{aligned}
&\bigl|\delta\mathfrak{J}_L(z_{s,t}; \eta) - \delta\mathfrak{J}_L(z_{s',t'}; \eta)\bigr| \\
&\quad \le \varepsilon \int_a^b (|\eta| + |\eta'|)
\end{aligned}
$$
이므로 $\partial_1\Phi$는 연속이고, $\partial_2\Phi$도 그렇다. 연속미분가능한 사상의 (1)에 의해 $\Phi$는 연속미분가능하다. 이것이 (4)이다.

(3)은 $\theta = 0$, $t = 0$으로 둔 것이다. 위의 두 부등식은 $s = \pm s_0$인 끝점에서도 성립하므로 $\varphi$는 닫힌구간 $[-s_0, s_0]$에서 연속미분가능하다.

**(5).** (3)의 $\varphi$와 $s_0$을 쓴다. $s$의 크기가 작으면 $s\eta$와 $s\eta'$의 절댓값은 약한 극소의 정의의 $\delta$보다 작다.

(i). 작은 모든 $s > 0$에서 $y + s\eta \in \mathscr{Y}$이고 $\varphi(0) \le \varphi(s)$이다. 따라서 $\bigl(\varphi(s) - \varphi(0)\bigr)/s \ge 0$이고, $s$가 오른쪽에서 $0$으로 갈 때의 극한 $\varphi'(0)$도 $0$ 이상이다([[one-sided-limit|한쪽 극한]]의 (8)).

(ii). $\eta$와 $-\eta$에 (i)을 쓰면 $\delta\mathfrak{J}_L(y; \eta) \ge 0$이고 $-\delta\mathfrak{J}_L(y; \eta) \ge 0$이다.

(iii). $y$가 변분 문제의 약한 극소이면 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 (3)에 의해 $|s|$가 작을 때 $y + s\eta$는 허용함수이므로 (ii)를 쓴다. 약한 극대이면 $-L$에 대한 약한 극소이고, $\delta\mathfrak{J}_{-L}(y; \eta) = -\delta\mathfrak{J}_L(y; \eta)$이다.
:::

## 예시와 반례

:::example[직접 전개한 것과 견주기]
$\Omega = \mathbb{R}^3$, $L(x, y, p) = y^2 + p^2$이고 구간이 $[0, 1]$이라 합시다. $L_y = 2y$, $L_p = 2p$이므로 $\delta\mathfrak{J}_L(y; \eta) = 2\int_0^1 (y\eta + y'\eta')$입니다. 직접 전개하면
$$
\begin{aligned}
&\mathfrak{J}_L(y + s\eta) \\
&\quad = \mathfrak{J}_L(y) + 2s\int_0^1 (y\eta + y'\eta') \\
&\qquad + s^2\int_0^1 (\eta^2 + (\eta')^2)
\end{aligned}
$$
입니다. $s$의 계수가 일차 변분입니다.
:::

:::counterexample[끝점을 움직이는 방향]
$L = p^2$, $[0, 1]$, $y(0) = 0$, $y(1) = 1$인 변분 문제에서 $y(x) = x$는 [[weak-and-strong-minimum|전역 최소]]입니다. $\eta(x) = x$이면 $\delta\mathfrak{J}_L(y; \eta) = \int_0^1 2 \cdot 1\,dx = 2$로 $0$이 아닙니다. $\eta(1) \ne 0$이라 $s \ne 0$이면 $y + s\eta$가 허용함수가 아니기 때문입니다. (5)의 (iii)은 끝점의 값이 $0$인 방향만 말합니다.
:::

:::counterexample[기울기가 가깝지 않으면 어림이 깨진다]
$L = p^2$, $[0, 1]$, $z = 0$이라 합시다. $w_n$이 기울기가 $1$과 $-1$을 번갈아 갖고 높이가 $1/(2n)$ 이하인 톱니이면, $n$이 클 때 $w_n$의 값은 $z$와 아주 가깝습니다. 그런데 $\delta\mathfrak{J}_L(0; w_n) = 0$이고 $\mathfrak{J}_L(w_n) - \mathfrak{J}_L(0) = 1$입니다. (2)의 (i)의 오른쪽은 $\varepsilon(1 + \tfrac{1}{2n})$ 이하이므로, $\varepsilon = \tfrac{1}{2}$이고 $n \ge 1$이면 부등식이 성립하지 않습니다. 기울기의 차가 $1$이라 $\delta$로 눌리지 않습니다.
:::

:::counterexample[일차 변분이 0이라고 극소는 아니다]
$L = -p^2$, $[0, 1]$, $y = 0$이면 $L_y = 0$이고 $L_p(x, 0, 0) = 0$이므로 모든 $\eta$에서 $\delta\mathfrak{J}_L(0; \eta) = 0$입니다. 그러나 $\mathfrak{J}_L(s\eta) = -s^2\int_0^1 (\eta')^2$이므로, $\eta \in \mathsf{PC}^1_0[0, 1]$이 상수함수 $0$이 아니면 $s \ne 0$일 때 값이 $0$보다 작습니다.
:::

## 확인 질문

:::check[$L = y^2 + p^2$, $[0, 1]$, $y(x) = x$이고 $\eta$가 상수함수 $1$이면 일차 변분은 얼마인가?]
$2\int_0^1 (x \cdot 1 + 1 \cdot 0)\,dx = 1$입니다. $\mathfrak{J}_L(y + s) = \int_0^1 ((x + s)^2 + 1)\,dx = \tfrac{4}{3} + s + s^2$의 $s = 0$에서의 미분계수와 같습니다.
:::

:::check[증명에서 $L$을 두 번 미분한 곳이 있는가?]
없습니다. $L_y$와 $L_p$의 연속만 썼습니다. $x$마다 평균값 정리를 쓰고, 콤팩트 집합 $K$ 위의 고른 연속으로 오차를 모든 $x$에서 한꺼번에 눌렀습니다.
:::
