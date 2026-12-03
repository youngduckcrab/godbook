---
title: 구간 전체에서의 유일성
title_en: Uniqueness on a Whole Interval
aliases: [해의 유일성, 연립 방정식의 유일성, 두 해의 그래프는 만나지 않는다, uniqueness of solutions, global uniqueness]
kind: theorem
field: ordinary-differential-equations
msc: ["34A12"]
level: undergrad
summary: "F 가 연속이고 상태 변수에 대하여 국소 립시츠이면, x′ = F(t, x) 의 두 해가 정의역의 공통 부분의 한 시각에서 같은 값을 가질 때 공통 부분 전체에서 같다. 같은 점의 상한을 잡고, 그 점 하나 가까이의 두 그래프 조각을 품는 콤팩트 집합에서 립시츠 상수 하나를 꺼내 짧은 구간에서 두 해가 같음을 보인다. 따라서 초깃값 문제의 해는 어느 구간에서든 많아야 하나이고, 한 시각에서 다른 두 해는 공통 부분 어디서도 같아지지 않는다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, least-upper-bound-property, upper-bound-and-supremum, interval, real-function-space, norm-in-inner-product-space, metric-space-examples, continuous-map, continuity-in-metric-spaces, subspace-and-continuity, compact-space, extreme-value-theorem-for-compact-spaces, continuity-of-maps-into-rn, curves-and-mean-value-inequality, continuous-function-on-a-rectangle, integral-of-vector-valued-function, system-of-first-order-equations, lipschitz-in-the-state-variable, derivative-rules, square-root-exists, lipschitz-map, euclidean-metric-on-rn]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.6절 Extensibility of solutions 의 첫 문단 (pp.50–51); 1.3절 First order autonomous equations, 식 (1.33)–(1.35) (p.11)"
    checked: original
    note: "출처(pp.50–51)는 국소 해가 있고 하나뿐이라는 가정 아래, 열린구간 위의 두 해 φ₁, φ₂ 가 t₀ 에서 같으면 두 해가 같은 가장 큰 열린구간 (t₋, t₊) 을 잡고, t₊ 가 공통 정의역의 끝이 아니면 연속성으로 t₊ 에서도 같고 국소 유일성으로 t₊ 가까이에서도 같아져 어긋난다고 보인다. 이 항목도 같은 점들의 상한을 잡는 같은 길이다. 다른 점: 출처는 국소 유일성을 가정으로 두고('e.g., f is Lipschitz') 'by local uniqueness' 라고만 적으며, 이 항목은 그 점 가까이의 두 그래프 조각이 콤팩트라는 것과 그 위의 립시츠 상수 하나로 직접 보인다. 그래서 정의역 D 가 열려 있거나 해의 정의역이 열린구간일 필요가 없다. 출처는 오른쪽 끝만 적고 왼쪽은 같다고 하며, 이 항목은 나쁜 점 u₁ 쪽 한 방향만 보므로 두 경우가 한 논법에 든다. 출처의 f 의 정의역은 ℝ^{n+1} 의 열린집합이다. 반례 '첫 성분에 제곱근이 든 평면의 방정식'은 출처 1.3절(p.11)이 ẋ = √|x| 에서 상수 해 0 과 다른 해를 이어 붙여 해가 하나뿐이 아님을 보이는 것(식 (1.33)–(1.35))과 같은 현상이다."
  - ref: lebl-diffyqs
    loc: "1.2절 Existence and uniqueness, Example 1.2.2 (p.29)와 연습문제 1.2.12 (p.32)"
    checked: original
    note: "(3)은 출처 연습문제 1.2.12 (b)(p.32: 두 해의 그래프가 만날 수 있는가)와 같은 물음의 연립판이다. 반례 '첫 성분에 제곱근이 든 평면의 방정식'의 첫 성분 x₁′ = 2√|x₁| 은 출처 Example 1.2.2(p.29)가 유일성이 깨지는 예로 드는 y′ = 2√|y|, y(0) = 0 과 같은 방정식이고 두 해 0 과 (x ≥ 0 에서) x² 도 같으며, 이 사이트의 picard-theorem-examples (3)의 함수와 같다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(비엘레츠키 거리 어림의 적분 재계산, 선택 없이 해를 정하는 길). 자기 검토에서 위치 1건, 검색어 기록 1건, 거짓으로 읽힐 설명 문장 2건, 이름 겹침 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, 연립 1계 미분방정식 $x' = F(t, x)$와 그 해, 초깃값 문제와 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이며, 상태 변수에 대한 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이다. 아래에서 $D \subseteq \mathbb{R} \times \mathbb{R}^n$이고, $F : D \to \mathbb{R}^n$는 연속이며 상태 변수에 대하여 국소 립시츠이다. $D$가 열린집합일 필요는 없다.

1. (두 해) $I_1$, $I_2$가 구간이고 $\varphi : I_1 \to \mathbb{R}^n$, $\psi : I_2 \to \mathbb{R}^n$가 각각 $I_1$, $I_2$ 위에서 $x' = F(t, x)$의 해라 하자. 어떤 $t_0 \in I_1 \cap I_2$에서 $\varphi(t_0) = \psi(t_0)$이면, 모든 $t \in I_1 \cap I_2$에서 $\varphi(t) = \psi(t)$이다.
2. (초깃값 문제) $t_0$이 실수이고 $x_0 \in \mathbb{R}^n$이라 하자. $\varphi$가 $I_1$ 위에서, $\psi$가 $I_2$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 해이면 $I_1 \cap I_2$의 모든 점에서 $\varphi = \psi$이다. 특히 한 구간 위의 해는 많아야 하나이고, $I_1 \subseteq I_2$이면 $\varphi = \psi|_{I_1}$이다.
3. (그래프는 만나지 않는다) (1)의 $\varphi$, $\psi$에 대하여 어떤 $t_1 \in I_1 \cap I_2$에서 $\varphi(t_1) \ne \psi(t_1)$이면, 모든 $t \in I_1 \cap I_2$에서 $\varphi(t) \ne \psi(t)$이다.
:::

:::english
$n$ is a natural number, systems of first-order differential equations $x' = F(t, x)$ and their solutions, and initial value problems and their solutions are those of the entry on systems of first-order differential equations, and local Lipschitz continuity in the state variable is that of the entry on the Lipschitz condition in the state variable. Throughout, $D \subseteq \mathbb{R} \times \mathbb{R}^n$ and $F : D \to \mathbb{R}^n$ is continuous and locally Lipschitz in the state variable. $D$ need not be open.

1. (Two solutions) Let $I_1$, $I_2$ be intervals and let $\varphi : I_1 \to \mathbb{R}^n$, $\psi : I_2 \to \mathbb{R}^n$ be solutions of $x' = F(t, x)$ on $I_1$ and $I_2$ respectively. If $\varphi(t_0) = \psi(t_0)$ for some $t_0 \in I_1 \cap I_2$, then $\varphi(t) = \psi(t)$ for every $t \in I_1 \cap I_2$.
2. (Initial value problems) Let $t_0$ be a real number and $x_0 \in \mathbb{R}^n$. If $\varphi$ is a solution on $I_1$ and $\psi$ a solution on $I_2$ of the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$, then $\varphi = \psi$ at every point of $I_1 \cap I_2$. In particular there is at most one solution on any interval, and if $I_1 \subseteq I_2$ then $\varphi = \psi|_{I_1}$.
3. (Graphs do not meet) For $\varphi$, $\psi$ as in (1), if $\varphi(t_1) \ne \psi(t_1)$ for some $t_1 \in I_1 \cap I_2$, then $\varphi(t) \ne \psi(t)$ for every $t \in I_1 \cap I_2$.
:::

## 직관

같은 법칙 $x' = F(t, x)$를 따르는 두 점이 한 시각에 같은 곳에 있으면, 그 뒤로도 그 앞으로도 늘 같은 곳에 있다는 것이 이 정리입니다. 피카르–린델뢰프 정리는 이것을 한 시각 가까이의 짧은 구간에서만 말합니다. 이 정리는 그 짧은 구간을 이어 가며, 두 해가 함께 정의된 곳 전체로 넓힙니다.

이어 가는 방법은 이렇습니다. $t_0$에서 출발해 두 해가 처음으로 갈라지는 때가 있다고 하고, 그때까지 같은 시각들의 상한 $s_*$를 잡습니다. 연속이므로 $s_*$에서도 두 해는 같습니다. 그러면 그 점에서 다시 출발한 두 해이므로, 그 가까이의 짧은 구간에서 둘의 차를 립시츠 상수로 누르면 차가 $0$이어야 합니다. 상한보다 조금 더 가도 같다는 말이 되어 어긋납니다. 이때 국소 립시츠는 $s_*$ 가까이의 두 그래프 조각을 품는 콤팩트 집합 하나에서만 쓰입니다.

국소 립시츠가 없으면 이 결론은 깨질 수 있습니다. 아래 반례에서는 두 해가 $0$에서 같은데 바로 갈라집니다.

## 증명

:::idea
나쁜 시각 $u_1$ 쪽으로 $t_0$에서부터 두 해가 같은 거리의 상한 $s_*$를 잡는다. 그 점 $c$에서 두 해는 같고, $c$와 $u_1$ 사이의 두 그래프 조각을 품는 콤팩트 집합의 립시츠 상수 $L$로 길이 $\eta \le (2L + 2)^{-1}$의 구간에서 차의 최댓값 $m$이 $m \le m/2$를 만족한다.
:::

:::hint
$\varphi$와 $\psi$를 $c$와 $c'$ 사이의 닫힌구간으로 제한하면 둘 다 초기 시각 $c$, 초깃값 $\varphi(c)$의 초깃값 문제의 해이므로 적분방정식을 씁니다.
:::

:::proof
"연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 번호, "적분 (n)"은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 번호, "립시츠 (n)"은 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 번호이다. $J = I_1 \cap I_2$로 둔다. [[interval]]의 정의 (ii)에 의해, $J$의 두 점 사이에 있는 실수는 $I_1$과 $I_2$에 들고 따라서 $J$에 든다.

**(1).** 귀류법으로, $\varphi(u_1) \ne \psi(u_1)$인 $u_1 \in J$가 있다고 하자. $u_1 \ne t_0$이다. $s_1 = |u_1 - t_0|$로 두면 $0 < s_1$이고, $u_1 - t_0 = \sigma s_1$인 $\sigma \in \{1, -1\}$가 있다. $0 \le r \le s_1$이면 $p(r) = t_0 + \sigma r$은 $t_0$과 $u_1$ 사이에 있으므로 $J$에 든다. 집합
$$
\begin{aligned}
N = \{&s \in \mathbb{R} : 0 \le s \le s_1, \\
&0 \le r \le s \text{인 모든 } r \text{에서} \\
&\varphi(p(r)) = \psi(p(r))\}
\end{aligned}
$$
을 생각한다. $p(0) = t_0$이므로 $0 \in N$이고, $p(s_1) = u_1$이므로 $s_1 \notin N$이다. $N$은 공집합이 아니고 $s_1$로 위로 유계이므로 [[least-upper-bound-property|최소상계 성질]]에 의해 상한 $s_* = \sup N$이 있고 $0 \le s_* \le s_1$이다([[upper-bound-and-supremum|상계와 상한]]).

*(가) $s_* \in N$이고 $s_* < s_1$이다.* $0 \le r < s_*$이면 상한의 정의에 의해 $r < s$인 $s \in N$이 있으므로 $\varphi(p(r)) = \psi(p(r))$이다. $r = s_*$를 보자. $s_* = 0$이면 $p(0) = t_0$이다. $s_* > 0$이고 $\varphi(p(s_*)) \ne \psi(p(s_*))$라고 하자. $J$에 부분공간 거리를 주면 제한 $\varphi|_J$와 $\psi|_J$는 곡선의 연속([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2))과 [[subspace-and-continuity]]의 (2)에 의해 연속이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $u$를 $\lVert \varphi(u) - \psi(u) \rVert$로 보내는 함수 $J \to \mathbb{R}$는 연속이다. $\varepsilon_0 = \lVert \varphi(p(s_*)) - \psi(p(s_*)) \rVert > 0$에 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)를 쓰면 양수 $\delta$가 있어 $u \in J$, $|u - p(s_*)| < \delta$이면 $\lVert \varphi(u) - \psi(u) \rVert > 0$이다. $r = s_* - \tfrac{1}{2}\min\{\delta, s_*\}$로 두면 $0 \le r < s_*$이고 $|p(r) - p(s_*)| = s_* - r < \delta$이므로 $\varphi(p(r)) \ne \psi(p(r))$인데, 이것은 앞의 문장과 어긋난다. 따라서 $s_* \in N$이고, $s_1 \notin N$이므로 $s_* < s_1$이다.

*(나) 콤팩트 집합과 상수.* $c = p(s_*)$로 두면 (가)에 의해 $\varphi(c) = \psi(c)$이다. $c$와 $u_1$은 다르고($|u_1 - c| = s_1 - s_* > 0$) 둘 다 $J$에 들므로, 그 둘 가운데 작은 것을 $\alpha$, 큰 것을 $\beta$라 하면 $[\alpha, \beta] \subseteq J$이다. 연립 (2)의 (i)의 끝 문장에 의해 $\{(u, \varphi(u)) : u \in [\alpha, \beta]\}$와 $\{(u, \psi(u)) : u \in [\alpha, \beta]\}$는 $D$의 콤팩트 부분집합이고, [[compact-space]]의 (6)에 의해 그 합집합 $K$도 그렇다. 국소 립시츠의 정의에 의해 $F$가 $K$ 위에서 상태 변수에 대하여 $L$-립시츠인 $L \ge 0$이 있다. $\eta = \min\{s_1 - s_*,\ (2L + 2)^{-1}\}$로 두면 $0 < \eta$이고 $L\eta \le L(2L + 2)^{-1} \le \tfrac{1}{2}$이다. $c' = p(s_* + \eta)$로 두고, $c$와 $c'$ 사이의 닫힌구간을 $P$라 하자. $P \subseteq [\alpha, \beta]$이다.

*(다) $P$에서 두 해는 같다.* 연립 (3)의 (i)에 의해 $\varphi|_P$와 $\psi|_P$는 $P$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(c) = \varphi(c)$의 해이고, 연립 (2)의 (ii)에 의해 모든 $u \in P$에서
$$
\begin{aligned}
&\varphi(u) - \psi(u) \\
&\quad = \int_{c}^{u} \bigl(F(v, \varphi(v)) \\
&\qquad\quad - F(v, \psi(v))\bigr)\,dv
\end{aligned}
$$
이다(적분 (3)). $P$는 닫힌구간이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)에 의해 $u$를 $\lVert \varphi(u) - \psi(u) \rVert$로 보내는 $P$ 위의 연속함수가 최댓값 $m \ge 0$을 갖는다. $c$와 $u$ 사이의 $v$에서 $(v, \varphi(v))$와 $(v, \psi(v))$는 $K$의 같은 시각의 두 점이므로 피적분 곡선의 노름은 $L\lVert \varphi(v) - \psi(v) \rVert \le Lm$ 이하이다. 피적분 곡선은 연립 (2)의 (i)에 의해 연속이므로 적분 (7)에 의해 $\lVert \varphi(u) - \psi(u) \rVert \le Lm\,|u - c| \le L\eta\,m \le \tfrac{1}{2}m$이다. 최댓값을 주는 $u$에서 $m \le \tfrac{1}{2}m$이므로 $m \le 0$이고 $m = 0$이다. 따라서 $P$의 모든 점에서 $\varphi = \psi$이다.

*(라) 어긋남.* $s_* \le r \le s_* + \eta$이면 $p(r)$은 $c$와 $c'$ 사이에 있어 $P$에 들고, (다)에 의해 $\varphi(p(r)) = \psi(p(r))$이다. (가)와 함께 $s_* + \eta \in N$인데($s_* + \eta \le s_1$), 이것은 상한 $s_*$보다 크다. 따라서 $\varphi(u_1) \ne \psi(u_1)$인 $u_1 \in J$는 없다.

**(2).** 두 해는 $t_0 \in I_1 \cap I_2$에서 같은 값 $x_0$을 가지므로 (1)이 나온다. $I_1 = I_2$이면 두 해가 같고, $I_1 \subseteq I_2$이면 $I_1 \cap I_2 = I_1$이므로 모든 $t \in I_1$에서 $\varphi(t) = \psi(t) = \psi|_{I_1}(t)$이다.

**(3).** 어떤 $t \in J$에서 $\varphi(t) = \psi(t)$라면 (1)을 $t_0 = t$에 써서 $\varphi(t_1) = \psi(t_1)$이 되어 가정과 어긋난다. $\blacksquare$
:::

## 예시와 반례

:::example[영벡터를 지나는 해는 영곡선뿐인 평면의 방정식]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $F(t, x) = (tx_1x_2,\ x_1 - x_2)$라 합시다. $(t, x)$를 $t$, $x_1$, $x_2$로 보내는 함수는 사영([[lipschitz-map|립시츠 사상]]의 (6)의 (iv))과 좌표 함수([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i))의 합성이라 연속이고, $F$의 두 성분은 그것들의 곱과 차이므로 같은 항목의 (2)에 의해 연속입니다. 국소 립시츠임을 봅니다. $K = \emptyset$이면 할 것이 없습니다. $K$가 $D$의 공집합이 아닌 콤팩트 부분집합이면 $(t, x)$를 $|t|$, $\lVert x \rVert$로 보내는 연속함수가 $K$ 위에서 상한을 가지므로([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)), $K$의 점에서 $|t| \le \tau$, $\lVert x \rVert \le \rho$인 $\tau, \rho \ge 0$이 있습니다. 같은 시각의 두 점에서
$$
\begin{aligned}
&|tx_1x_2 - ty_1y_2| \\
&\quad = |t|\,|x_1(x_2 - y_2) \\
&\qquad + y_2(x_1 - y_1)| \\
&\quad \le 2\tau\rho\,\lVert x - y \rVert
\end{aligned}
$$
이고 $|(x_1 - x_2) - (y_1 - y_2)| \le 2\lVert x - y \rVert$이므로([[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)로 $|x_k| \le \rho$, $|x_k - y_k| \le \lVert x - y \rVert$), 같은 항목의 (3)의 (ii)에 의해 $F$는 $K$ 위에서 상태 변수에 대하여 $(2\tau\rho + 2)$-립시츠입니다.

$F(t, 0_{\mathbb{R}^2}) = 0_{\mathbb{R}^2}$이므로 값이 늘 $0_{\mathbb{R}^2}$인 곡선은 $\mathbb{R}$ 위의 해입니다. (1)에 의해 어떤 구간 위의 해든 한 시각에 $0_{\mathbb{R}^2}$를 지나면 그 구간 전체에서 $0_{\mathbb{R}^2}$이고, (3)에 의해 한 시각에 $0_{\mathbb{R}^2}$가 아닌 해는 어느 시각에도 $0_{\mathbb{R}^2}$를 지나지 않습니다. 이 해들을 식으로 구하지 않고도 알 수 있는 사실입니다.
:::

:::counterexample[첫 성분에 제곱근이 든 평면의 방정식]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $F(t, x) = (2\sqrt{|x_1|},\ 1)$이라 합시다. [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (6)의 (iv)에 의해 $\mathbb{R} \times \mathbb{R}$ 위의 $2\sqrt{|y|}$는 연속이고, $(t, x)$를 $(t, x_1)$로 보내는 함수는 $1$-립시츠이므로 $F$의 첫 성분은 연속이고, 따라서 $F$는 연속입니다.

$[0, 1]$ 위의 두 곡선 $\varphi(t) = (0, t)$와 $\psi(t) = (tt, t)$를 봅시다. $\varphi_1' = 0 = 2\sqrt{0}$이고 $\varphi_2' = 1$입니다. $\psi_1'(t) = 2t$이고 $0 \le t$에서 $2\sqrt{|tt|} = 2t$이므로([[square-root-exists|제곱근의 존재]]의 (2)) $\psi_1' = 2\sqrt{|\psi_1|}$이고 $\psi_2' = 1$입니다. 둘 다 초깃값 $x(0) = (0, 0)$의 해인데 $t > 0$에서 다릅니다. $F$는 연속이므로 (2)에 의해 $F$는 상태 변수에 대하여 국소 립시츠일 수 없습니다. 둘째 성분 $x_2' = 1$은 립시츠이지만 첫 성분 하나가 유일성을 깨뜨립니다.
:::

## 확인 질문

:::check[(1)에서 $I_1 = [0, 1]$, $I_2 = [1, 2]$이면 정리는 무엇을 말하는가?]
$I_1 \cap I_2 = \{1\}$이므로, 두 해가 $t_0 = 1$에서 같으면 $I_1 \cap I_2$의 모든 점, 곧 $1$에서 같다는 것만 말합니다. 이미 가정에 있는 것입니다. 두 해를 이어 붙인 곡선이 $[0, 2]$ 위의 해인지는 이 정리가 다루지 않습니다.
:::

:::check[예시의 방정식에서 $x(0) = (1, 0)$인 해 $\varphi$가 $[0, 5]$ 위에서 있다면, $\varphi(3) = 0_{\mathbb{R}^2}$일 수 있는가?]
없습니다. $\varphi(0) = (1, 0) \ne 0_{\mathbb{R}^2}$이고 값이 늘 $0_{\mathbb{R}^2}$인 곡선도 $[0, 5]$ 위의 해이므로, (3)에 의해 $[0, 5]$의 어느 시각에도 $\varphi$는 $0_{\mathbb{R}^2}$와 같지 않습니다.
:::
