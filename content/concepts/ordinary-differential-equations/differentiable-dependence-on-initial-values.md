---
title: 초깃값에 대한 미분가능성
title_en: Differentiable Dependence on Initial Values
aliases: [초깃값에 대한 미분가능한 의존성, 변분방정식, 제1변분방정식, 흐름의 매끄러움, first variational equation, differentiability with respect to initial conditions]
kind: theorem
field: ordinary-differential-equations
msc: ["34A12", "34A30"]
level: undergrad
summary: 연립 1계 미분방정식의 오른쪽이 상태 변수에 대해 연속미분가능하면, 최대 해의 값은 초깃값에 대해서도 연속미분가능하다. 그 도함수는 해를 따라 선형화한 방정식인 변분방정식을 푼다. 해가 정해지는 시각과 초깃값의 짝 전체는 열린집합이고, 오른쪽이 k번 연속미분가능하면 해도 시각과 초깃값에 대해 k번 연속미분가능하다.
requires: [system-of-first-order-equations, lipschitz-in-the-state-variable, maximal-solution, continuous-dependence-on-initial-values, gronwall-inequality, linear-system-existence-and-uniqueness, solution-space-of-linear-system, integral-of-vector-valued-function, curves-and-mean-value-inequality, partial-derivative, jacobian-matrix, total-derivative, continuously-differentiable-map, continuous-partials-imply-differentiable, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, chain-rule-for-total-derivative, chain-rule-along-a-curve, operator-norm, rn-identifications-and-concatenation, open-set-in-metric-space, distance-to-a-set, continuous-on-compact-is-uniformly-continuous, continuous-image-of-compact, extreme-value-theorem-for-compact-spaces, closed-interval-is-compact, matrix, invertible-matrix, invertible-linear-maps]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.4절 Dependence on the initial condition, 식 (2.49)–(2.50)과 Theorem 2.10 (p.46), 그 증명 (pp.46–47), Theorem 2.11 (p.47)과 그 증명 (p.48), Problem 2.15 (p.48)"
    checked: original
    note: "출처 Theorem 2.10 은 오른쪽이 C^k 이면 해가 시각, 처음 시각, 초깃값 모두에 대해 국소적으로 C^k 라고 진술하고, 해의 차에서 변분방정식의 해를 뺀 것을 그론월 부등식으로 어림한 뒤 k 에 대한 귀납법을 쓴다. 이 항목은 처음 시각을 고정하고, 최대 해가 정해지는 짝 전체의 집합에서 진술한다. 어림은 같은 길이고, 귀납 단계는 해와 변분방정식을 이어 붙인 방정식으로 적었다. (6)은 이 강의에서 쓸 꼴로 더했다. 매개변수에 대한 의존은 출처 Theorem 2.11 이 다루고, 매개변수를 도함수가 0 인 미지함수로 덧붙여 Theorem 2.10 을 쓴다. 확인 질문의 매개변수 $\\mu$ 가 이것이다. 확인 질문의 $n = 1$ 인 경우는 Problem 2.15 와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고, $\mathbb{R} \times \mathbb{R}^n$의 최대 거리 $d$, 연립 1계 미분방정식과 그 해, 초깃값 문제는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이며, 최대 해와 최대 구간은 [[maximal-solution|최대 해]]의 것이다. $D$는 $(\mathbb{R} \times \mathbb{R}^n, d)$의 [[open-set-in-metric-space|열린집합]]이고 $F : D \to \mathbb{R}^n$은 연속이라 하자. 실수 $t$마다 $D_t = \{x \in \mathbb{R}^n : (t, x) \in D\}$는 $\mathbb{R}^n$의 열린집합이다. 다음을 가정한다.

- (가정) $D$의 모든 점 $(t, x)$와 모든 $i$, $j \in \{1, \dots, n\}$에서 $D_t$ 위의 함수 $F_i(t, \cdot)$의 $j$번째 [[partial-derivative|편도함수]] $\dfrac{\partial F_i}{\partial x_j}(t, x)$가 있고, 이것은 $(t, x)$의 함수로 $D$에서 연속이다.

$(i, j)$ 성분이 $\dfrac{\partial F_i}{\partial x_j}(t, x)$인 $n \times n$ [[matrix|행렬]]을 $A(t, x)$로 쓴다. 실수 $t_0$을 고정하고 $E = D_{t_0}$이라 하자. $\xi \in E$마다 초깃값 문제 $x' = F(t, x)$, $x(t_0) = \xi$의 최대 해를 $t$에서의 값이 $\varphi(t; \xi)$인 곡선 $J_\xi \to \mathbb{R}^n$으로 쓰고(아래 (1)에 의해 정확히 하나 있다)
$$
\begin{aligned}
\mathcal{G} = \{(t, \xi) &\in \mathbb{R} \times \mathbb{R}^n : \\
&\xi \in E,\ t \in J_\xi\}
\end{aligned}
$$
로 둔다. $\mathcal{G}$나 $D$ 위의 함수를 $1 + n$개의 변수의 함수로 볼 때는 $(t, \xi)$를 [[rn-identifications-and-concatenation|이어 붙인 벡터]] $(te_1) \frown \xi \in \mathbb{R}^{1+n}$으로 옮긴다.

다음이 성립한다.

1. (최대 해) $F$는 [[lipschitz-in-the-state-variable|상태 변수에 대하여 국소 립시츠]]이다. 따라서 $\xi \in E$마다 최대 해가 정확히 하나 있고, $J_\xi$는 최댓값도 최솟값도 갖지 않는 구간이다.
2. (정의역과 연속) $\mathcal{G}$는 $\mathbb{R} \times \mathbb{R}^n$의 열린집합이고 $\varphi : \mathcal{G} \to \mathbb{R}^n$은 연속이다. $a < b$이고 $t_0 \in [a, b] \subseteq J_\xi$이면 $\rho > 0$이 있어, $\lVert \eta - \xi \rVert < \rho$인 모든 $\eta \in \mathbb{R}^n$에서 $\eta \in E$이고 $[a, b] \subseteq J_\eta$이다.
3. (변분방정식) $(t, \xi) \in \mathcal{G}$이면 $\eta$에서의 값이 $\varphi(t; \eta)$인 사상은 $\xi$에서 [[total-derivative|미분가능]]하다. 그 전미분을 $D_\xi\varphi(t; \xi)$로 쓴다. $v \in \mathbb{R}^n$이면 $t \in J_\xi$에서의 값이 $w(t) = D_\xi\varphi(t; \xi)v$인 곡선은 [[linear-system-existence-and-uniqueness|선형 연립 방정식]]의 초깃값 문제
   $$
   \begin{gathered}
   w' = A(t, \varphi(t; \xi))\,w, \\
   w(t_0) = v
   \end{gathered}
   $$
   의 $J_\xi$ 위의 하나뿐인 해이다. 이 방정식을 $\varphi(\cdot\,; \xi)$를 따른 **변분방정식**(variational equation)이라 한다.
4. (연속미분가능) $\Phi(t; \xi) = [D_\xi\varphi(t; \xi)]$라 하자. $\Phi$의 모든 성분은 $\mathcal{G}$에서 연속이고 $\Phi(t; \xi)$는 [[invertible-matrix|가역행렬]]이다. $\varphi$는 $(t, \xi)$의 함수로 [[continuously-differentiable-map|연속미분가능]]하며
   $$
   \begin{aligned}
   &\frac{\partial}{\partial t}\frac{\partial \varphi}{\partial \xi_j} = \frac{\partial}{\partial \xi_j}\frac{\partial \varphi}{\partial t} \\
   &\quad = A(t, \varphi(t; \xi))\,\frac{\partial \varphi}{\partial \xi_j}(t; \xi)
   \end{aligned}
   $$
   이다. 여기 나온 편도함수는 모두 있고 $\mathcal{G}$에서 연속이다.
5. ($k$번 연속미분가능) $k$가 자연수이고 $F$가 $(t, x)$의 함수로 [[k-times-continuously-differentiable|k번 연속미분가능]]하면, $\varphi$는 $\mathcal{G}$에서 $k$번 연속미분가능하다.
6. (초깃값이 한 변수로 움직일 때) $\Lambda$가 최댓값도 최솟값도 갖지 않는 구간이고 $\xi : \Lambda \to \mathbb{R}^n$이 연속미분가능한 곡선이며 모든 $\alpha \in \Lambda$에서 $\xi(\alpha) \in E$라 하자. $\mathcal{G}_\Lambda = \{(t, \alpha) \in \mathbb{R}^2 : \alpha \in \Lambda,\ t \in J_{\xi(\alpha)}\}$는 $\mathbb{R}^2$의 열린집합이고, $u(t, \alpha) = \varphi(t; \xi(\alpha))$로 정한 $u : \mathcal{G}_\Lambda \to \mathbb{R}^n$은 연속미분가능하며
   $$
   \frac{\partial u}{\partial \alpha}(t, \alpha) = \Phi(t; \xi(\alpha))\,\xi'(\alpha)
   $$
   이다. $\alpha$를 고정하면 이것은 $t$의 함수로 $u(\cdot, \alpha)$를 따른 변분방정식의 해이고 $t_0$에서의 값은 $\xi'(\alpha)$이다. $k$가 자연수이고 $F$와 $\xi$가 $k$번 연속미분가능하면 $u$도 그렇다.
:::

:::english
Let $n$ be a natural number, let $D$ be an open subset of $\mathbb{R} \times \mathbb{R}^n$ with the maximum metric, and let $F : D \to \mathbb{R}^n$ be continuous. For each real $t$ the set $D_t = \{x \in \mathbb{R}^n : (t, x) \in D\}$ is open in $\mathbb{R}^n$. We assume the following.

- (Hypothesis) At every point $(t, x)$ of $D$ and for all $i, j \in \{1, \dots, n\}$ the $j$th partial derivative $\partial F_i / \partial x_j (t, x)$ of the function $F_i(t, \cdot)$ on $D_t$ exists, and it is continuous on $D$ as a function of $(t, x)$.

Let $A(t, x)$ be the $n \times n$ matrix with $(i, j)$ entry $\partial F_i / \partial x_j (t, x)$. Fix a real number $t_0$ and put $E = D_{t_0}$. For $\xi \in E$ write the maximal solution of $x' = F(t, x)$, $x(t_0) = \xi$ as the curve $J_\xi \to \mathbb{R}^n$ with value $\varphi(t; \xi)$ at $t$ (by (1) below there is exactly one), and put $\mathcal{G} = \{(t, \xi) : \xi \in E,\ t \in J_\xi\}$. When a function on $\mathcal{G}$ or $D$ is regarded as a function of $1 + n$ variables, $(t, \xi)$ is replaced by the concatenated vector $(te_1) \frown \xi \in \mathbb{R}^{1+n}$.

The following hold.

1. (Maximal solutions) $F$ is locally Lipschitz in the state variable. Hence for each $\xi \in E$ there is exactly one maximal solution, and $J_\xi$ is an interval with no largest and no smallest element.
2. (Domain and continuity) $\mathcal{G}$ is open in $\mathbb{R} \times \mathbb{R}^n$ and $\varphi : \mathcal{G} \to \mathbb{R}^n$ is continuous. If $a < b$ and $t_0 \in [a, b] \subseteq J_\xi$, there is $\rho > 0$ such that $\eta \in E$ and $[a, b] \subseteq J_\eta$ for all $\eta \in \mathbb{R}^n$ with $\lVert \eta - \xi \rVert < \rho$.
3. (Variational equation) If $(t, \xi) \in \mathcal{G}$, the map with value $\varphi(t; \eta)$ at $\eta$ is differentiable at $\xi$. Its total derivative is written $D_\xi\varphi(t; \xi)$. If $v \in \mathbb{R}^n$, the curve with value $w(t) = D_\xi\varphi(t; \xi)v$ at $t \in J_\xi$ is the only solution on $J_\xi$ of the initial value problem $w' = A(t, \varphi(t; \xi))\,w$, $w(t_0) = v$ for a linear system. This equation is called the *variational equation* along $\varphi(\cdot\,; \xi)$.
4. (Continuous differentiability) Let $\Phi(t; \xi) = [D_\xi\varphi(t; \xi)]$. All entries of $\Phi$ are continuous on $\mathcal{G}$, and $\Phi(t; \xi)$ is an invertible matrix. The map $\varphi$ is continuously differentiable as a function of $(t, \xi)$, and $\frac{\partial}{\partial t}\frac{\partial \varphi}{\partial \xi_j} = \frac{\partial}{\partial \xi_j}\frac{\partial \varphi}{\partial t} = A(t, \varphi(t; \xi))\,\frac{\partial \varphi}{\partial \xi_j}(t; \xi)$. All the partial derivatives appearing here exist and are continuous on $\mathcal{G}$.
5. ($k$ times continuously differentiable) If $k$ is a natural number and $F$ is $k$ times continuously differentiable as a function of $(t, x)$, then $\varphi$ is $k$ times continuously differentiable on $\mathcal{G}$.
6. (Initial values moving with one variable) Let $\Lambda$ be an interval with no largest and no smallest element, and let $\xi : \Lambda \to \mathbb{R}^n$ be a continuously differentiable curve with $\xi(\alpha) \in E$ for all $\alpha \in \Lambda$. Then $\mathcal{G}_\Lambda = \{(t, \alpha) \in \mathbb{R}^2 : \alpha \in \Lambda,\ t \in J_{\xi(\alpha)}\}$ is open in $\mathbb{R}^2$, the map $u : \mathcal{G}_\Lambda \to \mathbb{R}^n$ given by $u(t, \alpha) = \varphi(t; \xi(\alpha))$ is continuously differentiable, and $\frac{\partial u}{\partial \alpha}(t, \alpha) = \Phi(t; \xi(\alpha))\,\xi'(\alpha)$. For fixed $\alpha$ this is, as a function of $t$, the solution of the variational equation along $u(\cdot, \alpha)$ with value $\xi'(\alpha)$ at $t_0$. If $k$ is a natural number and $F$ and $\xi$ are $k$ times continuously differentiable, so is $u$.
:::

## 직관

초깃값을 $\xi$에서 $\xi + v$로 조금 옮기면 해도 조금 옮겨 갑니다. 옮겨 간 양 $u(t) = \varphi(t; \xi + v) - \varphi(t; \xi)$를 미분하면 $F$의 두 값의 차가 나오고, $u$가 작으면 그 차는 거의 $A(t, \varphi)u$입니다. 그래서 $u$는 선형방정식 $w' = Aw$의 해에 가깝습니다. 정리는 이 "가깝다"가 미분의 정의에 맞는 정도라는 것입니다.

변분방정식은 언제나 선형입니다. 원래 방정식을 풀기 어려워도, 해 하나를 알면 그 해의 이웃들이 어떻게 벌어지는지는 선형방정식 하나로 알 수 있습니다.

정의역 $\mathcal{G}$를 따로 적은 까닭이 있습니다. 해마다 살아 있는 시각이 다릅니다. 시각 $t$까지 가는 해의 초깃값을 조금 옮겨도 여전히 $t$까지 간다는 것이 (2)이고, 이것이 없으면 $\xi$로 미분한다는 말을 할 수 없습니다.

## 증명

:::idea
해의 차에서 변분방정식의 해를 뺀 나머지를 $\vartheta$라 하고 $\lVert \vartheta \rVert$가 만족하는 적분부등식을 얻는다. 그론월 부등식을 쓰면 $\lVert \vartheta \rVert \le \varepsilon \cdot (\text{상수}) \cdot \lVert v \rVert$가 나온다.
:::

:::hint
$F(t, \varphi + u) - F(t, \varphi) - A(t, \varphi)u$를 어림하려면, $x$의 함수 $F(t, x) - A(t, \varphi)x$에 평균값 부등식을 써 보라. $\varphi$ 둘레의 공 안에 선분이 들어 있다.
:::

:::hint
(5)에서는 해와 변분방정식의 해를 이어 붙인 것도 하나의 연립방정식의 해라는 것을 쓴다. 그 오른쪽은 $k - 1$번 연속미분가능하다.
:::

:::proof
행렬 $B$로 정한 선형사상의 [[operator-norm|연산자 노름]]을 $\lVert B \rVert_{\mathrm{op}}$로 쓴다. 그 항목의 (5)의 (iii)에 의해 $B$가 $n \times n$ 행렬이고 성분의 절댓값이 모두 $c$ 이하이면 $\lVert B \rVert_{\mathrm{op}} \le n^2 c$이다. $t$를 고정하면 가정과 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $F(t, \cdot) : D_t \to \mathbb{R}^n$은 연속미분가능하므로 미분가능하고([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능하다는 정리]]), $x$에서의 [[jacobian-matrix|야코비 행렬]]은 $A(t, x)$이다.

**(1).** $q = (s, x_0) \in D$라 하자. $A$의 성분이 $q$에서 연속이므로 $r > 0$과 $c \ge 0$이 있어 $B(q, r) \subseteq D$이고 그 공에서 $A$의 성분의 절댓값이 $c$ 이하이다. $(t, x)$, $(t, y) \in B(q, r)$이면 $x$와 $y$를 잇는 선분은 $\mathbb{R}^n$의 공 $B(x_0, r)$에 든다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (4)와 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (6)에 의해 $\lVert F(t, x) - F(t, y) \rVert \le n^2c\,\lVert x - y \rVert$이다. [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (5)의 (ii)에 의해 $F$는 국소 립시츠이다. 나머지는 [[maximal-solution|최대 해]]의 (1)과 (3)이다.

**(2).** $a < b$이고 $t_0 \in [a, b] \subseteq J_\xi$라 하자. (1)에 의해 [[continuous-dependence-on-initial-values|초깃값에 대한 연속 의존성]]의 (4)를 쓸 수 있다. $\rho > 0$과 $L \ge 0$이 있어 $\lVert \eta - \xi \rVert < \rho$이면 $\eta \in E$, $[a, b] \subseteq J_\eta$이고, 모든 $t \in [a, b]$에서
$$
\begin{aligned}
&\lVert \varphi(t; \eta) - \varphi(t; \xi) \rVert \\
&\quad \le C\,\lVert \eta - \xi \rVert
\end{aligned}
$$
이다. 여기서 $C = \exp(L(b - a))$이다. 이 부등식을 (가)라 하자.

$(t_1, \xi) \in \mathcal{G}$라 하자. $J_\xi$에 최댓값과 최솟값이 없으므로 $a < t_1 < b$이고 $t_0 \in [a, b] \subseteq J_\xi$인 $a$, $b$가 있다. 위의 $\rho$에 대하여 $a < t < b$이고 $\lVert \eta - \xi \rVert < \rho$이면 $(t, \eta) \in \mathcal{G}$이다. 따라서 $\mathcal{G}$는 열린집합이다. 또 (가)에 의해
$$
\begin{aligned}
&\lVert \varphi(t; \eta) - \varphi(t_1; \xi) \rVert \\
&\quad \le C\,\lVert \eta - \xi \rVert \\
&\qquad + \lVert \varphi(t; \xi) - \varphi(t_1; \xi) \rVert
\end{aligned}
$$
이고 $\varphi(\cdot\,; \xi)$는 연속이므로 $\varphi$는 $(t_1, \xi)$에서 연속이다.

**준비.** $\xi \in E$와 $t_0 \in [a, b] \subseteq J_\xi$인 $a < b$를 고정하고 $\bar{\varphi}(t) = \varphi(t; \xi)$로 쓴다. $\rho$와 $C$는 (2)의 것이다. 먼저 $r_1 > 0$이 있어
$$
\begin{aligned}
T = \{(t, x) : {} &t \in [a, b], \\
&\lVert x - \bar{\varphi}(t) \rVert \le r_1\}
\end{aligned}
$$
가 $D$에 포함된다. $D = \mathbb{R} \times \mathbb{R}^n$이면 $r_1 = 1$로 잡는다. 아니면 $D$의 여집합은 공집합이 아닌 닫힌집합이고, [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)과 (5)에 의해 $(t, \bar{\varphi}(t))$에서 이 여집합까지의 거리는 $t$의 연속함수이며 양수이다. [[closed-interval-is-compact|닫힌구간은 콤팩트]]하므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]에 의해 이 거리는 최솟값 $m > 0$을 갖고, $r_1 = m/2$이면 된다. $T$는 콤팩트 집합 $[a, b] \times C(0, r_1)$(연립 1계 미분방정식의 (5))을 $(t, x)$에서의 값이 $(t, \bar{\varphi}(t) + x)$인 연속함수로 보낸 [[continuous-image-of-compact|상]]이므로 콤팩트이다. $A$의 성분은 $T$에서 연속이므로 $M \ge 0$이 있어 $T$에서 $\lVert A(t, x) \rVert_{\mathrm{op}} \le M$이다.

또 $\varepsilon > 0$이면 $0 < \delta \le r_1$인 $\delta$가 있어, $t \in [a, b]$이고 $\lVert x - \bar{\varphi}(t) \rVert < \delta$일 때
$$
\lVert A(t, x) - A(t, \bar{\varphi}(t)) \rVert_{\mathrm{op}} \le \varepsilon
$$
이다. 콤팩트 집합 $\{(t, \bar{\varphi}(t)) : t \in [a, b]\}$와 $A$의 각 성분에 [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 연속 사상은 고르게 연속이라는 정리]]의 (2)를 쓰면 된다. 이 부등식을 (나)라 하자.

**(3).** $v \in \mathbb{R}^n$에 대하여 $w_v$를 변분방정식의 $J_\xi$ 위의 해로 $w_v(t_0) = v$인 것이라 하자. $A(t, \bar{\varphi}(t))$의 성분이 $t$의 연속함수이므로 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 (2)에 의해 정확히 하나 있다. 같은 항목의 (3)과 유일성에 의해 $w_{v + v'} = w_v + w_{v'}$이고 $w_{cv} = cw_v$이므로, $t$마다 $v$를 $w_v(t)$로 보내는 함수는 선형사상이다. 이것이 $\xi$에서의 전미분임을 보인다.

$\varepsilon > 0$이라 하고 $\delta$를 (나)의 것으로 잡는다. $\lVert v \rVert < \rho$이고 $C\lVert v \rVert < \delta$라 하자. $t \in [a, b]$에서
$$
\begin{aligned}
u(t) &= \varphi(t; \xi + v) - \bar{\varphi}(t), \\
\vartheta(t) &= u(t) - w_v(t)
\end{aligned}
$$
로 둔다. (가)에 의해 $\lVert u(t) \rVert \le C\lVert v \rVert < \delta$이다. $t$를 고정하고 $x \in B(\bar{\varphi}(t), \delta)$에서의 값이 $F(t, x) - A(t, \bar{\varphi}(t))x$인 사상을 생각하면, 그 전미분의 연산자 노름은 (나)에 의해 $\varepsilon$ 이하이다. $\bar{\varphi}(t)$와 $\bar{\varphi}(t) + u(t)$를 잇는 선분이 이 공에 들므로, (1)에서처럼 평균값 부등식을 쓰면
$$
\begin{aligned}
R(t) = {} &F(t, \bar{\varphi}(t) + u(t)) \\
&- F(t, \bar{\varphi}(t)) \\
&- A(t, \bar{\varphi}(t))\,u(t)
\end{aligned}
$$
의 노름은 $\varepsilon\lVert u(t) \rVert \le \varepsilon C\lVert v \rVert$ 이하이다. $u' = F(t, \bar{\varphi} + u) - F(t, \bar{\varphi})$이므로
$$
\vartheta' = R + A(t, \bar{\varphi})\,\vartheta
$$
이다. $\vartheta(t_0) = v - v = 0$이므로 [[integral-of-vector-valued-function|ℝⁿ 값 함수의 적분]]의 (5)와 (7)에 의해 모든 $t \in [a, b]$에서
$$
\begin{aligned}
&\lVert \vartheta(t) \rVert \\
&\le \Bigl| \int_{t_0}^{t} \bigl(M\lVert \vartheta(s) \rVert + \varepsilon C\lVert v \rVert\bigr)\,ds \Bigr|
\end{aligned}
$$
이다. [[gronwall-inequality|그론월 부등식]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\lVert \vartheta(t) \rVert \le \varepsilon\,C' \lVert v \rVert, \\
&C' = C(b - a)\exp(M(b - a))
\end{aligned}
$$
이다. $C'$은 $\varepsilon$, $v$, $t$에 무관하다. $\vartheta(t) = \varphi(t; \xi + v) - \varphi(t; \xi) - w_v(t)$이므로 이것은 $t \in [a, b]$마다 전미분의 정의이고, $D_\xi\varphi(t; \xi)v = w_v(t)$이다. $J_\xi$의 어느 점 $t$에 대해서도 $t$와 $t_0$을 원소로 갖는 $[a, b] \subseteq J_\xi$가 있으므로 (3)이 증명된다.

**(4).** $\Phi(t; \xi)$의 $j$번째 열은 $w_{e_j}(t)$이다. 준비에서 정한 $\xi$, $[a, b]$, $M$, $C$를 그대로 쓰고 $\varepsilon > 0$과 (나)의 $\delta$를 잡는다. $\lVert \eta - \xi \rVert < \rho$이고 $C\lVert \eta - \xi \rVert < \delta$라 하자. $[a, b]$에서 $\varphi(\cdot\,; \eta)$를 따른 변분방정식의 해로 $t_0$에서의 값이 $e_j$인 것을 $w^\eta$, $\eta = \xi$일 때의 것을 $w^\xi$로 쓰고 $\vartheta = w^\eta - w^\xi$라 하자. $N$을 $[a, b]$에서 $\lVert w^\xi \rVert$의 최댓값이라 하면
$$
\begin{aligned}
\vartheta' = {} &A(t, \varphi(t; \eta))\,\vartheta \\
&+ \bigl(A(t, \varphi(t; \eta)) \\
&\qquad - A(t, \bar{\varphi}(t))\bigr)\,w^\xi
\end{aligned}
$$
이다. (가)에 의해 $(t, \varphi(t; \eta)) \in T$이고 (나)를 쓸 수 있으므로 $\lVert \vartheta' \rVert \le M\lVert \vartheta \rVert + \varepsilon N$이다. $\vartheta(t_0) = 0$이므로 (3)에서처럼 그론월 부등식에 의해 모든 $t \in [a, b]$에서 $\lVert \vartheta(t) \rVert \le \varepsilon N(b - a)\exp(M(b - a))$이다. 따라서 $\eta$가 $\xi$로 가면 $w^\eta(t)$는 $t \in [a, b]$에 대해 고르게 $w^\xi(t)$로 간다. $w^\xi$가 $t$의 연속함수이므로, (2)의 마지막 어림과 같은 방법으로 $\Phi$의 모든 성분은 $\mathcal{G}$에서 연속이다.

$\Phi(t; \xi)v = 0$이면 $w_v$는 $t$에서 $0$이므로 [[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 (3)에 의해 $w_v$는 값이 모두 $0$이고 $v = w_v(t_0) = 0$이다. [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $\Phi(t; \xi)$는 가역이다.

$\dfrac{\partial \varphi}{\partial t} = F(t, \varphi(t; \xi))$는 $F$와 $\varphi$가 연속이므로 $\mathcal{G}$에서 연속이다. $\dfrac{\partial \varphi}{\partial \xi_j}$는 $\Phi$의 $j$번째 열이므로 연속이다. 따라서 $\varphi$는 연속미분가능하다. 변분방정식에 의해
$$
\frac{\partial}{\partial t}\frac{\partial \varphi}{\partial \xi_j} = A(t, \varphi)\,\frac{\partial \varphi}{\partial \xi_j}
$$
이다. 한편 $t$를 고정하고 $\xi$의 사상 $F(t, \varphi(t; \xi))$에 [[chain-rule-for-total-derivative|연쇄법칙]]을 쓰면 그 $j$번째 편도함수도 $A(t, \varphi)\dfrac{\partial \varphi}{\partial \xi_j}$이다. 오른쪽은 $\mathcal{G}$에서 연속이다.

**(5).** $k$에 대한 귀납법으로, 모든 $n$, $D$, $F$, $t_0$에 대해 함께 증명한다. $F$가 $k \ge 1$번 연속미분가능하면 처음의 가정이 성립하고, $k = 1$이면 (4)이다. $k \ge 2$이고 $k - 1$에서 성립한다고 하자. $F$가 $k$번 연속미분가능하면 $A$의 성분은 $k - 1$번 연속미분가능하다.
$$
\begin{aligned}
\hat{D} &= \{(t, x \frown w) : \\
&\qquad (t, x) \in D,\ w \in \mathbb{R}^n\}, \\
&\hat{F}(t, x \frown w) \\
&\quad = F(t, x) \frown A(t, x)w
\end{aligned}
$$
라 하자. $\hat{D}$는 $\mathbb{R} \times \mathbb{R}^{2n}$의 열린집합이고, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)와 (4)에 의해 $\hat{F}$는 $k - 1$번 연속미분가능하다. $\xi \in E$, $v \in \mathbb{R}^n$이면 $J_\xi$ 위의 곡선 $\varphi(t; \xi) \frown \Phi(t; \xi)v$는 (3)에 의해 $\hat{F}$로 정한 방정식의 해이고 $t_0$에서의 값은 $\xi \frown v$이다. 같은 초깃값의 다른 해의 앞쪽 $n$개의 성분은 $x' = F(t, x)$, $x(t_0) = \xi$의 해이므로 그 정의역은 $J_\xi$에 포함된다. 따라서 위의 곡선은 최대 해이다. 귀납 가정에 의해 $\Phi(t; \xi)v$는 $(t, \xi, v)$의 함수로 $k - 1$번 연속미분가능하고, $v = e_j$로 고정하면 $\dfrac{\partial \varphi}{\partial \xi_j}$는 $\mathcal{G}$에서 $k - 1$번 연속미분가능하다. $F$는 $k - 1$번 연속미분가능하므로 귀납 가정에 의해 $\varphi$도 그렇고, 합성 $\dfrac{\partial \varphi}{\partial t} = F(t, \varphi)$도 그렇다(같은 항목의 (5)). $\varphi$의 모든 편도함수가 $k - 1$번 연속미분가능하므로 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)에 의해 $\varphi$는 $k$번 연속미분가능하다.

**(6).** $(t, \alpha)$에서의 값이 $(t, \xi(\alpha))$인 사상 $\mathbb{R} \times \Lambda \to \mathbb{R} \times \mathbb{R}^n$은 연속이고 $\mathcal{G}_\Lambda$는 $\mathcal{G}$의 역상이므로 열린집합이다. 이 사상은 $\xi$가 연속미분가능하면 그렇고, $\xi$가 $k$번 연속미분가능하면 그렇다. $u$는 이 사상과 $\varphi$의 합성이므로 (4), (5)와 사상의 규칙의 (5)에 의해 $u$도 그렇다. $t$를 고정하고 $\alpha$로 미분하면 곡선을 따른 연쇄법칙의 (1)에 의해 $\dfrac{\partial u}{\partial \alpha} = D_\xi\varphi(t; \xi(\alpha))\,\xi'(\alpha)$이다. 뒤의 말은 (3)에서 $v = \xi'(\alpha)$로 둔 것이다.
:::

## 예시와 반례

:::example[$x' = x^2$]
$n = 1$, $D = \mathbb{R} \times \mathbb{R}$, $t_0 = 0$으로 봅시다. 해는 $\varphi(t; \xi) = \dfrac{\xi}{1 - \xi t}$이고 $\mathcal{G} = \{(t, \xi) : t\xi < 1\}$입니다. 이 집합은 열린집합이지만 $\xi$마다 $J_\xi$가 다릅니다. $\xi$로 미분하면 $w(t) = \dfrac{1}{(1 - \xi t)^2}$입니다. 변분방정식은 $A = 2x$이므로 $w' = \dfrac{2\xi}{1 - \xi t}w$이고, $w$의 도함수 $\dfrac{2\xi}{(1 - \xi t)^3}$과 맞습니다. $w(0) = 1$입니다.
:::

:::example[진자의 작은 진동]
$y'' = -\sin y$를 $x = (y, y')$으로 옮기면 $F(x) = (x_2, -\sin x_1)$입니다. 초깃값을 $\xi(\alpha) = (0, \alpha)$로 움직이면 $\alpha = 0$의 해는 상수 $0$입니다. 이 해를 따른 변분방정식은 $w_1' = w_2$, $w_2' = -w_1$이고 $w(0) = (0, 1)$이므로 $w_1(t) = \sin t$입니다. (6)에 의해 $\alpha = 0$에서 $\dfrac{\partial y}{\partial \alpha}(t, 0) = \sin t$입니다. $\sin y$를 $y$로 바꾼 방정식의 해가 여기서 나옵니다.
:::

:::counterexample[립시츠이지만 미분가능하지 않은 오른쪽]
$x' = |x|$의 오른쪽은 $1$-립시츠이므로 해가 정확히 하나씩 있고 초깃값에 연속으로 의존합니다. $t_0 = 0$에서 $\xi \ge 0$이면 $\varphi(t; \xi) = \xi e^t$, $\xi < 0$이면 $\varphi(t; \xi) = \xi e^{-t}$입니다. $t \ne 0$이면 $\xi = 0$에서 오른쪽 기울기는 $e^t$, 왼쪽 기울기는 $e^{-t}$로 다르므로 $\xi$에 대해 미분가능하지 않습니다.
:::

## 확인 질문

:::check[$n = 1$이면 $\Phi(t; \xi)$를 적분으로 쓸 수 있는가?]
변분방정식은 $w' = a(t)w$, $a(t) = \dfrac{\partial F}{\partial x}(t, \varphi(t; \xi))$이고 $w(t_0) = 1$입니다. 해는 $\exp\Bigl(\displaystyle\int_{t_0}^{t} a(s)\,ds\Bigr)$입니다. 이 값은 늘 양수이므로, 시각을 고정하면 $\varphi(t; \xi)$는 $\xi$가 커질 때 커집니다.
:::

:::check[방정식에 매개변수 $\mu$가 들어 있으면 이 정리를 어떻게 쓰는가?]
$x' = F(t, x, \mu)$에서 $\mu$를 상태 변수에 넣고 $\mu' = 0$을 더합니다. $(x, \mu)$에 관한 방정식의 초깃값은 $(\xi, \mu)$이고, 오른쪽이 $x$와 $\mu$에 대해 연속미분가능하면 (4)에 의해 해는 $\mu$에 대해서도 연속미분가능합니다.
:::
