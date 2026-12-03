---
written_by: Claude
status: reviewed
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "1.2. Classification of differential equations, Problem 1.8 (p.8)와 2.6. Extensibility of solutions, Problem 2.19 (p.54) — 문제 '자율 방정식의 최대 해를 시각 $c$만큼 옮기기'와 같은 발상(자율 방정식의 해를 시각으로 옮기면 해)"
  - ref: teschl-ode-dynamical-systems
    loc: "2.6. Extensibility of solutions, Problem 2.19 (p.54) — 문제 '한 시각에서 같은 값을 갖는 두 최대 해'와 문제 '같은 값으로 돌아오는 자율 방정식의 최대 해'와 비슷한 발상(시각 옮기기와 유일성으로 두 최대 해의 상이 같거나 만나지 않음)"
  - ref: teschl-ode-dynamical-systems
    loc: "2.6. Extensibility of solutions, Problem 2.21 (p.54) — 문제 '$x_1' = x_2 - x_1^3$, $x_2' = -x_1 - x_2^3$의 앞쪽 전역 존재'와 비슷한 발상(바깥쪽을 향하지 않는 오른쪽 변이면 해가 앞쪽으로 끝까지 있다)"
added: 2026-12-03
---

:::exercise[$\psi(t) \le 2 + \int_0^t (3\psi(s) + 1)\,ds$의 어림]
$I = \{t \in \mathbb{R} : 0 \le t\}$이고 $\psi : I \to \mathbb{R}$가 연속함수이며 $I$의 모든 $t$에서
$$
\psi(t) \le 2 + \int_0^t \bigl(3\psi(s) + 1\bigr)\,ds
$$
라 하자.

1. $I$의 모든 $t$에서 $\psi(t) \le (2 + t)\exp(3t)$임을 보여라.
2. $\psi_*(t) = \tfrac{7}{3}\exp(3t) - \tfrac{1}{3}$로 정한 $\psi_* : I \to \mathbb{R}$가 위의 가정을 등호로 만족함을 보이고, $t = 0$과 $t = 1$에서 $\psi_*(t)$와 1의 오른쪽 $(2 + t)\exp(3t)$를 견주어라.
:::

:::solution
방향 있는 적분은 [[oriented-integral]]의 것이고, [[interval]]의 (2)에 의해 $I$는 구간이다. $\psi$와 상수함수는 연속이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $I$의 어느 두 점 사이에서도 적분가능하다.

**1.** [[linearity-of-the-integral|적분의 선형성]]의 (6)과 [[oriented-integral]]의 (4)에 의해
$$
\int_0^t \bigl(3\psi(s) + 1\bigr)\,ds = t + \int_0^t 3\psi
$$
이다. $\alpha(t) = 2 + t$, $\beta$를 값이 $3$인 상수함수로 두면 $\beta$는 연속이고 $0 \le \beta$이며, $0 \le s \le t$이면 $\alpha(s) \le \alpha(t)$이고, 가정은 $I$의 모든 $t$에서 $\psi(t) \le \alpha(t) + \int_0^t \beta\psi$이다. [[gronwall-inequality|그론월 부등식]]의 (1)을 $t_0 = 0$으로 쓰면, $\int_0^t \beta = 3t$([[oriented-integral]]의 (4))이므로
$$
\psi(t) \le (2 + t)\exp(3t)
$$
이다.

**2.** [[chain-rule|연쇄법칙]]과 [[exponential-function|지수함수]]의 (3)에 의해 $s$에서의 값이 $\tfrac{1}{3}\exp(3s)$인 함수의 도함수는 $\exp(3s)$이므로, [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)와 지수함수의 (1)에 의해 $\int_0^t \exp(3s)\,ds = \tfrac{1}{3}\exp(3t) - \tfrac{1}{3}$이다. $3\psi_*(s) + 1 = 7\exp(3s)$이므로
$$
\begin{aligned}
&2 + \int_0^t \bigl(3\psi_*(s) + 1\bigr)\,ds \\
&\quad = 2 + \tfrac{7}{3}\exp(3t) - \tfrac{7}{3} \\
&\quad = \psi_*(t)
\end{aligned}
$$
이다. 곧 $\psi_*$는 연속이고 가정을 등호로 만족한다.

$t = 0$에서 $\psi_*(0) = \tfrac{7}{3} - \tfrac{1}{3} = 2$이고 $(2 + 0)\exp(0) = 2$이므로 두 값이 같다. $t = 1$에서 $(2 + 1)\exp(3) - \psi_*(1) = \tfrac{2}{3}\exp(3) + \tfrac{1}{3} > 0$이므로 1의 어림은 등호가 아니다. 이 예에서는 가정이 등호인데도 $t = 1$에서 그론월 부등식의 (1)의 결론이 등호가 아니다.
:::

:::exercise[자율 방정식의 최대 해를 시각 $c$만큼 옮기기]
$n$이 자연수이고 $G : \mathbb{R}^n \to \mathbb{R}^n$가 함수이며, $F(t, x) = G(x)$로 정한 $F : \mathbb{R} \times \mathbb{R}^n \to \mathbb{R}^n$를 생각한다. $\varphi : J \to \mathbb{R}^n$이 초깃값 문제 $x' = F(t, x)$, $x(0) = x_0$의 최대 해이고 $c$가 실수라 하자. $J + c = \{t + c : t \in J\}$가 구간이고, $t$에서의 값이 $\varphi(t - c)$인 곡선 $\psi : J + c \to \mathbb{R}^n$이 초깃값 문제 $x' = F(t, x)$, $x(c) = x_0$의 최대 해임을 보여라.
:::

:::solution
연립 1계 미분방정식, 해, 초깃값 문제는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이고, 최대 해는 [[maximal-solution|최대 해]]의 것이다. 정의역이 $\mathbb{R} \times \mathbb{R}^n$ 전체이므로 해의 조건 (a)는 늘 성립한다.

**옮긴 구간.** 실수 $c$와 구간 $I'$에 대하여 $I' + c$가 구간임을 보인다. $I'$의 서로 다른 두 원소 $s$, $u$에서 $s + c \ne u + c$이다. $p$, $r \in I' + c$이고 $p < q < r$이면 $p - c$, $r - c \in I'$이고 $p - c < q - c < r - c$이므로 [[interval]]의 조건 (ii)에 의해 $q - c \in I'$, 곧 $q \in I' + c$이다. 또 $(I' + c) + (-c) = I'$이다.

**옮긴 해.** $\chi : I' \to \mathbb{R}^n$이 $I'$ 위의 해이고 $c$가 실수라 하자. $\tau(t) = t - c$로 정한 $\tau : I' + c \to I'$는 미분가능하고 $\tau' = 1$이다. $t$에서의 값이 $\chi(t - c)$인 곡선 $\tilde{\chi} : I' + c \to \mathbb{R}^n$의 성분은 $\chi_k \circ \tau$이므로 [[chain-rule|연쇄법칙]]의 (2)에 의해 미분가능하고
$$
\begin{aligned}
\tilde{\chi}_k'(t) &= \chi_k'(t - c) \\
&= G_k(\chi(t - c)) = F_k(t, \tilde{\chi}(t))
\end{aligned}
$$
이다. 연립 1계 미분방정식의 (1)에 의해 $\tilde{\chi}$는 $I' + c$ 위의 해이다. $\chi$가 $x(s) = y$인 초깃값 문제의 해이면 $\tilde{\chi}(s + c) = y$이다.

**최대.** 위에서 $\chi = \varphi$로 두면 $\psi = \tilde{\varphi}$는 $J + c$ 위에서 초깃값 문제 $x(c) = x_0$의 해이다. $\chi : I' \to \mathbb{R}^n$이 구간 $I'$ 위에서 초깃값 문제 $x(c) = x_0$의 해라 하자. 위의 사실을 $-c$로 쓰면 $t$에서의 값이 $\chi(t + c)$인 곡선은 $I' + (-c)$ 위에서 초깃값 문제 $x(0) = x_0$의 해이다. $\varphi$가 최대 해이므로 최대 해의 정의에 의해 $I' + (-c) \subseteq J$이고, 따라서 $I' \subseteq J + c$이다. 그러므로 $\psi$는 최대 해이다.

이 증명은 $G$의 연속이나 국소 립시츠를 쓰지 않는다. $F$가 시각 $t$에 기대지 않는다는 것만 쓴다.
:::

:::exercise[한 시각에서 같은 값을 갖는 두 최대 해]
$n$이 자연수, $D \subseteq \mathbb{R} \times \mathbb{R}^n$이고 $F : D \to \mathbb{R}^n$가 연속이며 상태 변수에 대하여 국소 립시츠라 하자. $\varphi : J \to \mathbb{R}^n$이 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 최대 해이고, $\psi : J' \to \mathbb{R}^n$이 초깃값 문제 $x' = F(t, x)$, $x(s_0) = y_0$의 최대 해라 하자. 어떤 $t_1 \in J \cap J'$에서 $\varphi(t_1) = \psi(t_1)$이면 $J = J'$이고 $\varphi = \psi$임을 보여라.
:::

:::solution
최대 해는 [[maximal-solution|최대 해]]의 것이다. $z = \varphi(t_1) = \psi(t_1)$이라 하자. 최대 해의 (4)에 의해 $\varphi$는 초깃값 문제 $x' = F(t, x)$, $x(t_1) = z$의 최대 해이고, 같은 (4)에 의해 $\psi$도 같은 초깃값 문제의 최대 해이다. 이 초깃값 문제는 $J$ 위의 해 $\varphi$를 가지므로 최대 해의 (1)에 의해 최대 해가 정확히 하나 있다. 따라서 $\varphi$와 $\psi$는 같은 함수이고, 함수가 같으므로 정의역도 같아 $J = J'$이다.
:::

:::exercise[같은 값으로 돌아오는 자율 방정식의 최대 해]
$n$이 자연수이고 $G : \mathbb{R}^n \to \mathbb{R}^n$가 함수이며, $F(t, x) = G(x)$로 정한 $F : \mathbb{R} \times \mathbb{R}^n \to \mathbb{R}^n$가 연속이고 상태 변수에 대하여 국소 립시츠라 하자. $\varphi : J \to \mathbb{R}^n$이 초깃값 문제 $x' = F(t, x)$, $x(0) = x_0$의 최대 해이고, $T \ne 0$인 어떤 $T \in J$에서 $\varphi(T) = x_0$이라 하자.

1. $J = J + T$이고 모든 $t \in J$에서 $\varphi(t - T) = \varphi(t)$임을 보여라.
2. $J = \mathbb{R}$임을 보여라.
:::

:::solution
최대 해는 [[maximal-solution|최대 해]]의 것이고, $J + T$와 옮긴 해는 문제 2의 것이다.

**1.** 문제 2에 의해 $t$에서의 값이 $\varphi(t - T)$인 곡선 $\psi : J + T \to \mathbb{R}^n$은 초깃값 문제 $x' = F(t, x)$, $x(T) = x_0$의 최대 해이다. $T \in J$이고 $0 \in J$이므로 $T = 0 + T \in J + T$이고, $\psi(T) = \varphi(0) = x_0 = \varphi(T)$이다. 문제 3에 의해 $J = J + T$이고 $\varphi = \psi$, 곧 모든 $t \in J$에서 $\varphi(t) = \varphi(t - T)$이다.

**2.** $|T| > 0$이다. 1에서 $J = J + T$이므로, $t \in J$이면 $t + T \in J + T = J$이고, $t \in J = J + T$이므로 $t - T \in J$이다. [[mathematical-induction|수학적 귀납법]]으로 모든 자연수 $k$에서 $kT$와 $-kT$가 $J$에 든다($0 \in J$에서 시작해 한 번에 $T$나 $-T$를 더한다). 실수 $s$가 주어지면 [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $|s| < k|T|$인 자연수 $k$가 있다. $kT$와 $-kT$ 가운데 하나는 $k|T|$이고 다른 하나는 $-k|T|$이며, 둘 다 $J$의 원소이고 $-k|T| < s < k|T|$이다. [[interval]]의 조건 (ii)에 의해 $s \in J$이다. 따라서 $J = \mathbb{R}$이다.
:::

:::exercise[$x_1' = x_2 - x_1^3$, $x_2' = -x_1 - x_2^3$의 앞쪽 전역 존재]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $F(t, x) = \bigl(x_2 - x_1^3,\ -x_1 - x_2^3\bigr)$라 하자.

1. $F$가 연속이고 상태 변수에 대하여 국소 립시츠임을 보여라.
2. $(t_0, x_0) \in D$이고 $\varphi : J \to \mathbb{R}^2$가 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 최대 해이면, $t_0 \le t$인 $J$의 모든 $t$에서 $\lVert \varphi(t) \rVert \le \lVert x_0 \rVert$이고, $t_0 \le t$인 모든 실수 $t$가 $J$에 듦을 보여라.
3. $F$가 [[global-existence-under-linear-growth|선형 증가 조건 아래 전역 존재]]의 조건 (선형 증가)를 만족하지 않음을 보여라.
:::

:::solution
연립 1계 미분방정식과 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이고, 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이며, 최대 해는 [[maximal-solution|최대 해]]의 것이다. $\mathbb{R}^2$의 내적은 [[standard-inner-product|표준내적]]이고 $\lVert \cdot \rVert$는 그 [[norm-in-inner-product-space|노름]]이다.

**1.** $F$의 성분은 좌표 함수와 사영의 합성([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i), [[lipschitz-map|립시츠 사상]]의 (6)의 (iv))의 곱과 합, 상수배이므로 연속이고, 같은 항목의 (1), (2)에 의해 $F$는 연속이다.

$K$가 $D$의 콤팩트 부분집합이라 하자. $K = \emptyset$이면 할 것이 없다. 그렇지 않으면 $(t, x)$를 $\lVert x \rVert$로 보내는 함수는 사영과 노름의 합성이라 연속이므로([[lipschitz-map|립시츠 사상]]의 (6)의 (iv), [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)) [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)에 의해 $K$의 모든 점에서 $\lVert x \rVert \le \rho$인 실수 $\rho \ge 0$이 있다. $(t, x)$, $(t, y) \in K$이면 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)에 의해 $|x_1|$, $|y_1| \le \rho$이고
$$
\begin{aligned}
|x_1^3 - y_1^3| &= |x_1 - y_1|\,|x_1^2 + x_1y_1 + y_1^2| \\
&\le 3\rho^2|x_1 - y_1|
\end{aligned}
$$
이며, $x_2$에 대해서도 같다. 따라서 유클리드 거리의 (3)의 (i)에 의해 $|F_1(t, x) - F_1(t, y)| \le |x_2 - y_2| + 3\rho^2|x_1 - y_1| \le (1 + 3\rho^2)\lVert x - y \rVert$이고 $|F_2(t, x) - F_2(t, y)|$도 같은 수로 눌린다. 유클리드 거리의 (3)의 (ii)에 의해
$$
\lVert F(t, x) - F(t, y) \rVert \le 2(1 + 3\rho^2)\lVert x - y \rVert
$$
이다. 곧 $F$는 $K$ 위에서 상태 변수에 대하여 립시츠이고, 따라서 국소 립시츠이다.

**2.** $D$는 $\mathbb{R} \times \mathbb{R}^2$ 전체이므로 열린집합이고, 최대 해의 (3)에 의해 최대 해 $\varphi$가 있다. $E(t) = \langle \varphi(t), \varphi(t) \rangle$로 정한 $E : J \to \mathbb{R}$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)과 내적의 대칭에 의해 미분가능하고, 모든 $t \in J$에서 $\varphi' = F(t, \varphi)$이므로
$$
\begin{aligned}
E'(t) &= 2\langle \varphi'(t), \varphi(t) \rangle \\
&= 2\bigl((\varphi_2 - \varphi_1^3)\varphi_1 + (-\varphi_1 - \varphi_2^3)\varphi_2\bigr) \\
&= -2\bigl(\varphi_1^4 + \varphi_2^4\bigr) \le 0
\end{aligned}
$$
이다(오른쪽의 $\varphi_k$는 $\varphi_k(t)$). [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $E$는 단조감소이므로 $t_0 \le t$인 $t \in J$에서 $\langle \varphi(t), \varphi(t) \rangle \le \langle x_0, x_0 \rangle$이고, 노름의 (2)에 의해 $\lVert \varphi(t) \rVert \le \lVert x_0 \rVert$이다.

$I = \mathbb{R}$은 최댓값도 최솟값도 갖지 않는 구간이고 $D = I \times \mathbb{R}^2$이므로, [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 (4)의 (ii)를 $R = \lVert x_0 \rVert$로 쓰면 $t_0 \le t$인 모든 실수 $t$가 $J$에 든다.

이 논법은 $t \le t_0$ 쪽에 대해서는 아무것도 말하지 않는다. $E$가 단조감소라는 것은 시각을 거슬러 가면 노름이 줄지 않는다는 것만 말하기 때문이다.

**3.** 실수 $M$, $L \ge 0$이 주어졌다 하고 $s = M + L + 1$, $x = (s, 0)$이라 하자. 유클리드 거리의 (3)의 (i)에 의해 $\lVert F(t, x) \rVert \ge |F_1(t, x)| = |0 - s^3| = s^3$이다. $s \ge 1$이므로
$$
\begin{aligned}
s^3 \ge s^2 &= sM + sL + s \\
&> M + L\lVert x \rVert
\end{aligned}
$$
이다($sM \ge M$, $s > 0$이고 $\lVert x \rVert = s$). 따라서 어느 닫힌구간 $[a, b]$에서도 (선형 증가)의 $M$, $L$이 없고, 그 항목으로는 2의 결론을 얻을 수 없다.
:::

:::exercise[$\beta$가 음수인 그론월 꼴의 부등식]
$I = [0, 1]$, $t_0 = 0$이라 하고, $\alpha$를 값이 $1$인 상수함수, $\beta$를 값이 $-1$인 상수함수, $\psi(t) = 2t - 1$이라 하자. $I$의 모든 $t$에서 $\psi(t) \le \alpha(t) + \int_0^t \beta\psi$이지만 $\psi(1) \le \alpha(1)\exp\bigl(\int_0^1 \beta\bigr)$은 거짓임을 보여라. [[gronwall-inequality|그론월 부등식]]의 (1)의 가정 가운데 무엇이 깨졌는가?
:::

:::solution
방향 있는 적분은 [[oriented-integral]]의 것이다. $\psi$와 $\beta$는 연속이다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해
$$
\begin{aligned}
\int_0^t \beta\psi &= \int_0^t (1 - 2s)\,ds \\
&= t - t^2
\end{aligned}
$$
이므로 가정의 오른쪽은 $1 + t - t^2$이다. 그런데
$$
\begin{aligned}
(1 + t - t^2) - (2t - 1) &= 2 - t - t^2 \\
&= (1 - t)(2 + t)
\end{aligned}
$$
이고 $0 \le t \le 1$이면 $0 \le 1 - t$, $0 < 2 + t$이므로 이 값은 $0$ 이상이다. 따라서 $I$의 모든 $t$에서 가정이 성립한다.

한편 $\int_0^1 \beta = -1$([[oriented-integral]]의 (4))이므로 결론의 오른쪽은 $\exp(-1)$이다. [[exponential-function|지수함수]]의 (2)와 (1)에 의해 $\exp(-1) < \exp(0) = 1 = \psi(1)$이므로 $\psi(1) \le \exp(-1)$은 거짓이다.

$\alpha$는 상수이므로 단조성의 가정은 성립하고, $\psi$, $\beta$는 연속이다. 깨진 것은 $I$의 모든 $s$에서 $0 \le \beta(s)$라는 가정 하나뿐이다.
:::
