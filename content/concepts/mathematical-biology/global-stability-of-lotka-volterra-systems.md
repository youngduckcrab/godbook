---
title: 로트카–볼테라 방정식의 전역 안정
title_en: Global Stability of Lotka–Volterra Systems
aliases: [여러 종의 로트카-볼테라 방정식, 볼테라-랴푸노프 안정 행렬과 전역 안정, 로트카-볼테라 방정식의 볼테라 랴푸노프 함수, Volterra-Lyapunov stability, global stability of the coexistence equilibrium in Lotka-Volterra systems]
kind: theorem
field: mathematical-biology
msc: ["92D25", "34D23", "37B25"]
level: undergrad
proof: full
summary: "종이 여럿인 로트카–볼테라 방정식에서 모든 종이 함께 있는 평형점이 모든 양수인 해를 끌어당길 충분조건을 준다. 계수 행렬의 행마다 양수를 곱해 만든 이차형식이 음의 정부호이면 된다. 두 종일 때 그런 양수가 있는지를 계수의 부호와 행렬식으로 판정한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, derivative, natural-logarithm, matrix, matrix-vector-product, transpose, determinant, trace, diagonalizable, quadratic-form, positive-definite-matrix, continuity-of-maps-into-rn, open-set-in-metric-space, compact-space, heine-borel-in-rn, partial-derivative, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, equilibrium-and-stability, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, derivative-along-solutions, lyapunov-stability-theorem, lasalle-invariance-principle, lotka-volterra-system, lotka-volterra-with-limited-growth, population-equation-in-product-form, competitive-planar-system-converges, competitive-lotka-volterra-classification]
sources:
  - ref: hong-pego-lotka-volterra
    loc: "2.3절 Definition 2.1 (p.6), 2.4절 (p.7), 3.1절 Theorem 3.1 과 식 (9) (pp.8–9)"
    checked: original
    note: "출처의 방정식은 p_i 에 a_i − (Bp)_i 를 곱한 꼴이므로 이 항목의 A 는 출처의 −B 이다. Definition 2.1 의 (3)은 이 항목의 (4)의 조건을 만족하는 양수인 대각행렬이 있는 행렬을 볼테라–랴푸노프 안정이라 부른다. 이 항목의 (2)는 2.4절과 3.1절이 다른 문헌을 들어 적은 사실이고, 식 (9)의 함수는 이 항목의 V 와 같으며 출처는 이 함수가 해를 따라 줄어든다는 것으로 수렴을 설명한다. Theorem 3.1 은 평형점에 없는 종이 있는 경우까지 다룬다. (3)과 (5), 그리고 자세한 증명은 이 사이트가 썼다."
  - ref: teschl-ode-dynamical-systems
    loc: "7.1절 식 (7.10)–(7.12) (p.212), Theorem 7.3 (p.213)"
    checked: original
    note: "포식자와 먹이의 식에 자기 억제 항을 넣은 두 종의 방정식에서 같은 꼴의 로그 함수에 상수를 곱해 더하고, 서로 다른 두 종의 곱의 항이 없어지도록 상수를 골라 수렴을 보인다. 이 항목의 V 와 c_i 를 두 종에서 쓴 것이고, 첫째 확인 질문이 이 방정식을 다룬다."
  - ref: bratus-replicator-systems
    loc: "2.5절 Example 6 (p.55)"
    checked: original
    note: "대각성분이 1 이고 나머지가 α, β 인 3 × 3 순환행렬과 r = (1, 1, 1) 의 로트카–볼테라 계를 다룬다. 예시 '서로 물고 물리는 세 종' 은 α = 2, β = −2 인 경우이고, 출처의 µ = (α + β)/2 는 0 이다. 출처는 µ < 1 이면 모든 좌표가 1/(1 + 2µ) 인 평형점이 안정하다고 인용한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 확인 질문과 직관의 빠진 가정을 고치고 평형점·유계 계산을 기호로 맞추었다. 지휘자가 대각합, 랴푸노프 함수의 도함수와 두 종의 판정을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수, $r \in \mathbb{R}^n$이고 $A$는 $(i, j)$ 성분이 $a_{i,j}$인 $n \times n$ 실행렬이라 하자. $x \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
f_i(x) &= x_i\bigl(r_i + (Ax)_i\bigr) \\
&= x_i(r_i + a_{i,1}x_1 + \cdots + a_{i,n}x_n)
\end{aligned}
$$
라 하자. $x' = f(x)$를 **$n$종의 로트카–볼테라 방정식**(Lotka–Volterra system of $n$ species)이라 한다. $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고(아래 증명), 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점, 안정, 점근 안정, 수렴은 그 항목의 것이다. 불변집합은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], 해를 따른 도함수 $V_f$는 [[derivative-along-solutions|해를 따른 도함수와 제일적분]], 랴푸노프 함수와 강한 랴푸노프 함수는 [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]의 것이다. 양수 $a$, $s$에 대한 $h_a(s) = s - a - a\ln(s/a)$는 [[lotka-volterra-system|로트카–볼테라 방정식]]의 것이다.

$P$를 모든 $i$에서 $0 < x_i$인 $x \in \mathbb{R}^n$ 전체의 집합이라 하자. $q \in P$이고 모든 $i$에서 $r_i + (Aq)_i = 0$이라 하자. 그러면 $q$는 평형점이다. $c_1, \dots, c_n$은 양수이고, $x \in P$와 $y \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
V(x) &= c_1h_{q_1}(x_1) + \cdots \\
&\quad + c_nh_{q_n}(x_n), \\
S(y) &= c_1y_1(Ay)_1 + \cdots \\
&\quad + c_ny_n(Ay)_n
\end{aligned}
$$
라 하자. 다음이 성립한다.

1. (해를 따른 도함수) $V$는 $P$에서 연속미분가능하고 모든 $x \in P$에서 $V_f(x) = S(x - q)$이다. 또 $V(q) = 0$이고 $x \ne q$인 $x \in P$에서 $0 < V(x)$이며, 모든 실수 $M$에서 $\{x \in P : V(x) \le M\}$은 콤팩트이다.
2. (전역 안정) $y \ne 0$인 모든 $y \in \mathbb{R}^n$에서 $S(y) < 0$이라 하자. 그러면 $V$는 $P$에서 $q$의 강한 랴푸노프 함수이고, $q$는 점근 안정이며 $P$에 든 하나뿐인 평형점이다. 모든 $x \in P$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $q$로 수렴한다.
3. ($0$이 되는 곳이 있어도) 모든 $y \in \mathbb{R}^n$에서 $S(y) \le 0$이라 하자. 그러면 $q$는 안정이고, $x \in P$이면 $0 \le t$인 모든 실수 $t$가 $I_x$에 들고 그 모든 $t$에서 $V(\varphi_x(t)) \le V(x)$이다. 여기에 더해 $\{x \in P : S(x - q) = 0\}$에 포함된 불변집합이 $\emptyset$과 $\{q\}$뿐이면, $q$는 점근 안정이고 모든 $x \in P$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $q$로 수렴한다.
4. (행렬로 쓴 조건) $C = \operatorname{diag}(c_1, \dots, c_n)$이라 하자. (2)의 가정은 대칭행렬 $CA + A^TC$가 [[positive-definite-matrix|음의 정부호]]라는 것과 같은 말이고, (3)의 첫 가정은 $CA + A^TC$가 음의 준정부호라는 것과 같은 말이다.
5. (두 종) $n = 2$라 하자. (2)의 가정을 만족하는 양수 $c_1$, $c_2$가 있는 것은 정확히 $a_{1,1} < 0$이고 $a_{2,2} < 0$이며 $0 < \det A$일 때이다.
:::

:::english
Let $n$ be a natural number, $r \in \mathbb{R}^n$, and let $A$ be a real $n \times n$ matrix with $(i, j)$ entry $a_{i,j}$. For $x \in \mathbb{R}^n$ let
$$
\begin{aligned}
f_i(x) &= x_i\bigl(r_i + (Ax)_i\bigr) \\
&= x_i(r_i + a_{i,1}x_1 + \cdots + a_{i,n}x_n).
\end{aligned}
$$
The system $x' = f(x)$ is called the **Lotka–Volterra system of $n$ species**. $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability (see the proof below), and the maximal solution $\varphi_x : I_x \to \mathbb{R}^n$, equilibrium points, stability, asymptotic stability and convergence are those of that entry. Invariant sets are those of the entry on invariant sets of an autonomous system, the derivative along solutions $V_f$ is that of the entry on the derivative along solutions and first integrals, and Lyapunov functions and strict Lyapunov functions are those of Lyapunov's stability theorem. For positive $a$ and $s$, $h_a(s) = s - a - a\ln(s/a)$ is that of the entry on the Lotka–Volterra system.

Let $P$ be the set of all $x \in \mathbb{R}^n$ with $0 < x_i$ for every $i$. Let $q \in P$ and suppose $r_i + (Aq)_i = 0$ for every $i$. Then $q$ is an equilibrium point. Let $c_1, \dots, c_n$ be positive, and for $x \in P$ and $y \in \mathbb{R}^n$ let
$$
\begin{aligned}
V(x) &= c_1h_{q_1}(x_1) + \cdots \\
&\quad + c_nh_{q_n}(x_n), \\
S(y) &= c_1y_1(Ay)_1 + \cdots \\
&\quad + c_ny_n(Ay)_n.
\end{aligned}
$$
Then the following hold.

1. (The derivative along solutions) $V$ is continuously differentiable on $P$, and $V_f(x) = S(x - q)$ for every $x \in P$. Moreover $V(q) = 0$, $0 < V(x)$ for every $x \in P$ with $x \ne q$, and $\{x \in P : V(x) \le M\}$ is compact for every real $M$.
2. (Global stability) Suppose $S(y) < 0$ for every $y \in \mathbb{R}^n$ with $y \ne 0$. Then $V$ is a strict Lyapunov function of $q$ on $P$, and $q$ is asymptotically stable and is the only equilibrium point in $P$. For every $x \in P$, $\varphi_x(t)$ converges to $q$ as $t$ tends to $\infty$.
3. (When $S$ may vanish) Suppose $S(y) \le 0$ for every $y \in \mathbb{R}^n$. Then $q$ is stable, and if $x \in P$, every real $t$ with $0 \le t$ belongs to $I_x$ and $V(\varphi_x(t)) \le V(x)$ for all such $t$. If in addition the only invariant sets contained in $\{x \in P : S(x - q) = 0\}$ are $\emptyset$ and $\{q\}$, then $q$ is asymptotically stable, and for every $x \in P$, $\varphi_x(t)$ converges to $q$ as $t$ tends to $\infty$.
4. (The condition in matrix form) Let $C = \operatorname{diag}(c_1, \dots, c_n)$. The hypothesis of (2) is equivalent to the symmetric matrix $CA + A^TC$ being negative definite, and the first hypothesis of (3) is equivalent to $CA + A^TC$ being negative semidefinite.
5. (Two species) Let $n = 2$. There are positive $c_1$, $c_2$ satisfying the hypothesis of (2) exactly when $a_{1,1} < 0$, $a_{2,2} < 0$ and $0 < \det A$.
:::

## 직관

포식자와 먹이의 로트카–볼테라 방정식에서는 $h_{q_1}(x_1)$과 $h_{q_2}(x_2)$를 알맞은 양수로 곱해 더한 것이 해를 따라 변하지 않았습니다. 종이 여럿이어도 같은 꼴의 $V$를 써 볼 수 있습니다. $h_{q_i}(x_i)$는 $i$번째 종의 수가 평형의 값 $q_i$에서 얼마나 떨어져 있는지를 재고, $x_i$가 $0$으로 가거나 끝없이 커지면 끝없이 커집니다. 그래서 $V$가 늘지 않기만 해도 해는 $P$의 콤팩트 집합에 갇힙니다.

이 함수를 쓰는 까닭은 $h_{q_i}'(x_i) = (x_i - q_i)/x_i$이기 때문입니다. 분모의 $x_i$가 방정식 앞에 곱해진 $x_i$와 상쇄되어, $V_f$는 평형점에서의 차 $x - q$의 이차형식이 됩니다. 이차형식의 부호는 온 공간에서 행렬만으로 판정할 수 있으므로, 평형점 가까이만이 아니라 $P$ 전체에서 결론을 얻습니다.

양수 $c_i$는 종마다 다른 단위를 맞추는 자유입니다. 포식자와 먹이처럼 한쪽에는 득이고 다른 쪽에는 해인 관계에서는, $c_i$를 잘 고르면 두 종이 서로 주고받는 항이 상쇄됩니다. 두 종일 때 그런 $c_i$가 있는 조건이 (5)입니다. 두 종이 저마다 자기 수를 억누르고($a_{1,1} < 0$, $a_{2,2} < 0$), 그 억누름의 곱 $a_{1,1}a_{2,2}$가 서로에게 주는 영향의 곱 $a_{1,2}a_{2,1}$보다 크면 됩니다.

## 증명

:::idea
$V_f$를 계산해 이차형식을 얻고, $V$의 준위로 해를 콤팩트 집합에 가둔 뒤 라살의 불변 원리를 쓴다. (5)는 $2 \times 2$ 대칭행렬의 행렬식을 $c_1$, $c_2$로 적고 이 둘을 고르는 일이다.
:::

:::hint
$r_i = -(Aq)_i$를 넣으면 $r_i + (Ax)_i$는 $x - q$로 어떻게 쓰이는가?
:::

:::hint
(5)에서 $a_{1,2}$와 $a_{2,1}$이 모두 $0$이 아니면 $c_1 = |a_{2,1}|$, $c_2 = |a_{1,2}|$로 두어 보라.
:::

:::proof
**(공통)** $f$의 성분은 좌표 함수의 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 $f$는 평형점과 점근 안정의 가정을 만족한다. 모든 식은 $i$번째 한 개체당 성장률이 $r_i + (Ax)_i$인 곱 꼴이므로, [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (1)에 의해 $P$는 불변이다. $P$는 $\mathbb{R}^n$의 열린집합이다.

**(1)** $h_{q_i}'(s) = 1 - q_i/s = (s - q_i)/s$는 $0 < s$에서 연속이므로 k번 연속미분가능한 사상의 규칙의 (1), (2), (6)에 의해 $V$는 연속미분가능하고 $\partial_iV(x) = c_i(x_i - q_i)/x_i$이다. $r_i = -(Aq)_i$이므로 $r_i + (Ax)_i = (A(x - q))_i$이고
$$
\begin{aligned}
&\partial_iV(x)f_i(x) \\
&\quad = c_i(x_i - q_i)\bigl(A(x - q)\bigr)_i
\end{aligned}
$$
이다. $i$에 대하여 더하면 $V_f(x) = S(x - q)$이다.

로트카–볼테라 방정식의 (1)의 (i)에 의해 $h_{q_i}$는 $q_i$에서만 $0$이고 나머지에서 양수이므로 $V(q) = 0$이고 $x \ne q$이면 $0 < V(x)$이다. $M$이 실수이고 $E = \{x \in P : V(x) \le M\}$이라 하자. $M < 0$이면 $E = \emptyset$이다. $0 \le M$이라 하자. $x \in E$이면 모든 $i$에서 $c_ih_{q_i}(x_i) \le V(x) \le M$이므로, 로트카–볼테라 방정식의 (1)의 (ii)에 의해 $x$에 관계없는 양수 $\alpha_i < \beta_i$가 있어 $\alpha_i < x_i < \beta_i$이다. 모든 $i$에서 $\alpha_i \le x_i \le \beta_i$인 $x$ 전체의 집합 $B$는 $P$에 포함된 유계인 닫힌집합이고, $V$는 $B$에서 연속이므로 $E = \{x \in B : V(x) \le M\}$은 유계인 닫힌집합이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $E$는 콤팩트이다.

**(3)** 모든 $y$에서 $S(y) \le 0$이라 하자. (1)에 의해 $V$는 $P$에서 $q$의 랴푸노프 함수이고, 랴푸노프의 안정 정리의 (1)에 의해 $q$는 안정이다. $x \in P$라 하고 $K = \{y \in P : V(y) \le V(x)\}$라 하자. $K$는 (1)에 의해 콤팩트이고, $P$가 불변이므로 해를 따른 도함수와 제일적분의 (4)의 (i)에 의해 앞쪽 불변이다. [[lasalle-invariance-principle|라살의 불변 원리]]의 (1)을 $O = P$, $t_1 = 0$으로 쓰면, $0 \le t$인 모든 실수 $t$가 $I_x$에 들고 $\omega_f(x)$는 $K$에 포함된 공집합이 아닌 불변집합이며 그 위에서 $V_f = 0$이다. $K$가 앞쪽 불변이므로 $V(\varphi_x(t)) \le V(x)$이다.

$\{y \in P : S(y - q) = 0\}$에 포함된 불변집합이 $\emptyset$과 $\{q\}$뿐이라 하자. (1)에 의해 $\omega_f(x)$는 이 집합에 포함되므로 $\omega_f(x) = \{q\}$이고, [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (5)에 의해 $\varphi_x(t)$는 $q$로 수렴한다. $q$는 안정이고 $P$는 $q$를 품는 열린집합이므로 $q$는 점근 안정이다.

**(2)** $y \ne 0$이면 $S(y) < 0$이라 하자. $S(0) = 0$이므로 모든 $y$에서 $S(y) \le 0$이고, $\{x \in P : S(x - q) = 0\} = \{q\}$이다. 따라서 (3)의 두 가정이 성립하고 점근 안정과 수렴을 얻는다. $x \ne q$인 $x \in P$에서 $V_f(x) = S(x - q) < 0$이므로 $V$는 강한 랴푸노프 함수이다. $x \in P$가 평형점이면 $0 < x_i$이므로 모든 $i$에서 $r_i + (Ax)_i = 0$이고, $A(x - q) = 0$이 되어 $S(x - q) = 0$이다. 곧 $x = q$이다.

**(4)** $(CAy)_i = c_i(Ay)_i$이므로 $S$는 행렬 $CA$의 이차형식 $q_{CA}$이다. $(CA)^T = A^TC$이므로 [[quadratic-form|쌍선형 형식과 이차형식]]의 (4)의 (i)에 의해 $S$는 대칭행렬 $2^{-1}(CA + A^TC)$의 이차형식이고, 같은 항목의 (3)에 의해 $CA + A^TC$의 이차형식은 $2S$이다. 음의 정부호와 음의 준정부호의 정의에서 (4)가 나온다.

**(5)** $n = 2$이면
$$
\begin{aligned}
S(y) &= c_1a_{1,1}y_1^2 \\
&\quad + (c_1a_{1,2} + c_2a_{2,1})y_1y_2 \\
&\quad + c_2a_{2,2}y_2^2
\end{aligned}
$$
이다. 이것은 대칭행렬 $2^{-1}(CA + A^TC)$의 이차형식이고, 그 대각합은 $c_1a_{1,1} + c_2a_{2,2}$, 행렬식의 $4$배는
$$
\begin{aligned}
\Delta = {}&4c_1c_2a_{1,1}a_{2,2} \\
&- (c_1a_{1,2} + c_2a_{2,1})^2
\end{aligned}
$$
이다. [[positive-definite-matrix|양의 정부호 행렬]]의 (10)의 (iii)에 의해, (2)의 가정은 이 대각합이 음수이고 $0 < \Delta$라는 것과 같은 말이다.

(2)의 가정을 만족하는 양수 $c_1$, $c_2$가 있다고 하자. $S(1, 0) = c_1a_{1,1}$과 $S(0, 1) = c_2a_{2,2}$는 음수이므로 $a_{1,1}$과 $a_{2,2}$는 음수이다. $4(c_1a_{1,2})(c_2a_{2,1}) \le (c_1a_{1,2} + c_2a_{2,1})^2$이므로 $0 < \Delta \le 4c_1c_2\det A$이고, $\det A$는 양수이다.

거꾸로 $a_{1,1}$과 $a_{2,2}$가 음수이고 $\det A$가 양수라 하자. 어떤 양수 $c_1$, $c_2$를 골라도 대각합은 음수이므로 $0 < \Delta$가 되게 고르면 된다. $a_{1,1}a_{2,2}$는 양수이다.

- $0 < a_{1,2}a_{2,1}$이면 $c_1 = |a_{2,1}|$, $c_2 = |a_{1,2}|$로 둔다. $c_1a_{1,2}$와 $c_2a_{2,1}$은 같은 수이고 그 제곱은 $(a_{1,2}a_{2,1})^2$이므로, $\Delta = 4a_{1,2}a_{2,1}\det A$는 양수이다.
- $a_{1,2}a_{2,1} < 0$이면 같은 $c_1$, $c_2$에서 $c_1a_{1,2} + c_2a_{2,1} = 0$이므로 $\Delta = 4c_1c_2a_{1,1}a_{2,2}$는 양수이다.
- $a_{2,1} = 0$이면 $c_1 = a_{1,1}a_{2,2}/(1 + a_{1,2}^2)$, $c_2 = 1$로 둔다. $c_1a_{1,2}^2 < a_{1,1}a_{2,2}$이므로 $\Delta = c_1(4a_{1,1}a_{2,2} - c_1a_{1,2}^2)$은 양수이다.
- $a_{2,1} \ne 0$이고 $a_{1,2} = 0$이면 $c_1 = 1$, $c_2 = a_{1,1}a_{2,2}/(1 + a_{2,1}^2)$로 둔다. 같은 계산으로 $\Delta$는 양수이다.
:::

## 예시와 반례

:::example[경쟁하는 두 종]
[[competitive-planar-system-converges|두 종의 경쟁 방정식]]은 $n = 2$이고
$$
r = (1, \rho), \qquad
A = \begin{pmatrix} -1 & -a \\ -\rho b & -\rho \end{pmatrix}
$$
인 경우입니다. $\det A = \rho(1 - ab)$입니다. $a < 1$, $b < 1$이면 평형점 $x^*$가 $P$에 들고 $\det A$가 양수이므로, (5)와 (2)에 의해 $P$의 모든 해가 $x^*$로 갑니다. [[competitive-lotka-volterra-classification|경쟁 모형의 네 가지 결말]]의 (4)를 다른 길로 다시 얻은 것입니다. 이때 $c_1 = \rho b$, $c_2 = a$로 두면
$$
S(y) = -\rho(by_1^2 + 2aby_1y_2 + ay_2^2)
$$
입니다.
:::

:::example[서로 물고 물리는 세 종]
아래의 수는 계산을 보이려고 만든 것입니다.
$$
\begin{aligned}
x_1' &= x_1(1 - x_1 - 2x_2 + 2x_3), \\
x_2' &= x_2(1 - x_2 - 2x_3 + 2x_1), \\
x_3' &= x_3(1 - x_3 - 2x_1 + 2x_2)
\end{aligned}
$$
에서 $q = (1, 1, 1)$은 평형점입니다. $c_1 = c_2 = c_3 = 1$로 두면 서로 다른 두 종이 주고받는 항이 $2$와 $-2$로 짝을 지어 모두 상쇄되고
$$
S(y) = -(y_1^2 + y_2^2 + y_3^2)
$$
입니다. 따라서 세 수가 모두 양수인 해는 모두 $(1, 1, 1)$로 갑니다.
:::

:::counterexample[$S$가 늘 $0$일 때]
(3)의 첫 가정만으로는 수렴을 얻지 못합니다. 로트카–볼테라 방정식 $x_1' = x_1(1 - x_2)$, $x_2' = \alpha x_2(x_1 - 1)$에서 $c_1 = \alpha$, $c_2 = 1$로 두면 $S(y) = -\alpha y_1y_2 + \alpha y_1y_2 = 0$입니다. $q = (1, 1)$은 안정이지만, 그 항목의 (5)에 의해 $q$가 아닌 $P$의 점에서 출발한 해는 모두 주기해이므로 $q$로 수렴하지 않습니다.
:::

:::counterexample[양수인 평형점이 없을 때]
$q \in P$가 있다는 가정을 뺄 수 없습니다. $n = 1$, $r_1 = -1$, $A = (-1)$이면 $S(y) = -c_1y_1^2$은 $y \ne 0$에서 음수입니다. 그러나 $r_1 + (Aq)_1 = -1 - q_1 = 0$인 양수 $q_1$은 없습니다. $x_1' = -x_1(1 + x_1)$의 양수인 해는 모두 $0$으로 갑니다.
:::

## 확인 질문

:::check[포식자와 먹이의 식에 자기 억제 항을 넣은 방정식의 수렴은 이 정리의 어느 진술에서 나오는가?]
[[lotka-volterra-with-limited-growth|증가에 한계가 있는 로트카–볼테라 방정식]]의 (2)를 말합니다. $\lambda$, $\mu$가 모두 양수이면 (2)에서, 둘 가운데 하나가 $0$이면 (3)에서 나옵니다. $c_1 = \alpha$, $c_2 = 1$로 두면 $S(y) = -\alpha\lambda y_1^2 - \alpha\mu y_2^2$입니다. $\lambda$와 $\mu$가 모두 양수이면 $y \ne 0$에서 음수입니다. $\mu = 0$이면 $S(y) = 0$인 것은 $y_1 = 0$일 때이므로 (2)의 가정은 성립하지 않습니다. 이때는 $x_1 = q_1$에 머무는 해가 $q$뿐이라는 것을 따로 확인해 (3)을 씁니다.
:::

:::check[$n = 2$이고 $a_{1,1} = 0$이면 모든 해가 $q$로 수렴하는 일은 없는가?]
있을 수 있습니다. (5)는 (2)의 가정을 만족하는 $c_1$, $c_2$가 없다고 말할 뿐이고, (2)의 가정은 충분조건입니다. 증가에 한계가 있는 로트카–볼테라 방정식에서 $\lambda = 0$, $\mu = 1$이면 $a_{1,1} = 0$이지만, 그 항목의 (2)에 의해 $P$의 모든 해가 $(2, 1)$로 수렴합니다.
:::
