---
title: 콤팩트 집합의 최대 원리
title_en: Maximum Principle on a Compact Set
aliases: [디리클레 문제, 콤팩트 집합 위의 최대·최소 원리, Dirichlet problem, weak maximum principle]
kind: theorem
field: partial-differential-equations
msc: ["35B50", "35J05", "31B05"]
level: undergrad
summary: "ℝⁿ 의 콤팩트 집합에서 연속이고 그 내부에서 라플라시안이 0 이상인 함수는 집합의 경계에서 최댓값을 가진다. 내부의 최대점에서는 좌표마다 이계 편도함수가 0 이하라는 것에 작은 이차식을 더하는 방법을 쓴다. 디리클레 문제를 정의하고, 그 해가 많아야 하나라는 것, 경계값을 조금 바꾸면 해도 그만큼만 바뀐다는 것, 라플라시안의 크기로 함수를 누르는 어림을 얻는다."
requires: [real-function-space, real-number-arithmetic, order-properties-of-reals, absolute-value, norm-in-inner-product-space, euclidean-metric-on-rn, standard-basis, open-ball, open-set-in-metric-space, open-ball-is-open, interior-and-closure, boundary, compact-space, closed-subset-of-compact, compact-metric-closed-and-bounded, heine-borel-in-rn, continuity-of-maps-into-rn, continuous-map, second-partial-derivatives, partial-derivative, second-derivative-test, local-extremum-and-partial-derivatives, rules-for-k-times-continuously-differentiable-maps, k-times-continuously-differentiable, vector-fields-and-forms, harmonic-function-in-rn, mean-value-property-of-harmonic-functions, maximum-principle-for-harmonic-functions, maximum-principle-in-r3, uniqueness-for-the-dirichlet-problem, natural-logarithm]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "라플라스방정식 장의 Maximum Principle 절, laplace.tex:482–534 (연결 열린집합의 최대 원리, 유계 열린집합의 따름정리), laplace.tex:549–555 (Uniqueness Theorem); 열방정식 장의 Maximum Principle 절, heat.tex:967–1038"
    checked: original
    note: "laplace.tex 의 따름정리는 유계 열린집합의 폐포에서 연속이고 안에서 조화인 함수가 경계에서 최댓값과 최솟값을 가진다는 것이고, Uniqueness Theorem 은 경계에서 같은 두 함수가 같다는 것이다. (3)과 (4)의 η = 0 인 경우가 이 두 진술에 해당한다. 출처는 열린집합 Ω 와 그 폐포로 말하고 이 항목은 콤팩트 집합 K 와 그 내부로 말한다. 출처의 조화함수는 평균값 성질로 정의한 연속함수이고, 증명은 연결 성분마다 평균값 성질을 쓰는 앞의 최대 원리로 한다. 이 항목의 (2)는 이계도함수 판정법으로 증명한다. ε‖x‖² 을 더해 부등식을 엄격하게 만드는 방법은 출처가 열방정식의 약한 최대 원리(heat.tex)에서 쓰는 것과 같다."
  - ref: lebl-guide-complex-analysis
    loc: "7.1.2소절 Identity and the maximum principle, Exercise 7.1.11 (p.170); 7.2.1소절 The Dirichlet problem in a disc and the Poisson kernel, 첫 문단 (pp.170–171), Proposition 7.2.1 (p.171), Exercise 7.2.5, Exercise 7.2.7, Exercise 7.2.8 (p.176)"
    checked: original
    note: "평면의 유계인 연결 열린집합에서 Exercise 7.1.11 은 (3)의 (i)을 보이게 하고 Proposition 7.2.1 은 유일성을 진술한다. 디리클레 문제의 정의는 7.2.1소절 첫 문단의 것을 콤팩트 집합으로 옮긴 것이다. Exercise 7.2.5 는 위쪽 반평면에서 해가 하나뿐이 아님을 보이게 하며, 반례 '경계에서 0 인 닫힌 반평면 위의 함수 x₂'가 그 경우이다. Exercise 7.2.7 은 경계에서 0 이고 안에서 양수인 조화함수를 다루고, 그 c)는 유계인 열린집합에는 그런 함수가 없음을 보이게 한다. Exercise 7.2.8 은 동심원 사이의 영역에서 경계값이 두 상수인 디리클레 문제이며, 예시 '두 원 사이의 영역에서 경계값이 0 과 1 인 해'가 같은 문제의 한 경우이다."
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 Mean-Value and Maximum/Minimum Principle 절, 식 eq_minmaxhar, Corollary harmoniczeroboundary, Corollary harmonicboundary 와 그 다음 문단, source/sec_harmonicmeanvalue.ptx:183–260"
    checked: original
    note: "평면의 유계인 연결 열린집합에서 조화이고 폐포에서 연속인 함수의 상한과 하한이 경계에서 나온다는 것과, 경계값이 0 이면 0 이라는 것, 경계값이 같으면 같다는 것을 차례로 적는다. (3)과 (4)의 η = 0 인 경우에 해당한다. 디리클레 문제라는 이름도 이어지는 문단에서 정한다. 출처의 증명은 평균값 성질에서 온다."
  - ref: trench-differential-equations-bvp
    loc: "Laplace's Equation in Polar Coordinates 절, Example 12.4.2, book/chapters/12/12.4.tex:173–228"
    checked: original
    note: "두 동심원 사이에서 안쪽 원의 값이 0 이고 바깥 원의 값이 각의 함수 f(θ) 인 문제의 형식해를 구한다. f = 1 이면 해가 ln(r/ρ₀)/ln(ρ/ρ₀) 이고, 예시 '두 원 사이의 영역에서 경계값이 0 과 1 인 해'가 이 경우이다."
  - ref: lebl-diffyqs
    loc: "4.10.4소절 Exercises, Exercise 4.10.103 (p.272)"
    checked: original
    note: "a)는 단위원 위에서 0 이고 라플라시안이 −1 인 함수를 반지름에만 따르는 꼴로 찾게 한다. 예시 '(5)의 어림이 등식이 되는 함수'가 이런 함수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball|열린 공]], 내부 $\operatorname{Int} K$는 [[interior-and-closure|내부와 폐포]], $\partial K$는 집합 $K$의 [[boundary|경계]]이다. 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], 라플라시안 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다($n = 2$이면 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 것과 같다).

$K$는 $\mathbb{R}^n$의 공집합이 아닌 [[compact-space|콤팩트]] 부분집합이고 $O = \operatorname{Int} K$이다. $O$는 공집합이어도 되고 연결이 아니어도 된다. (2)–(5)에서 $u, w : K \to \mathbb{R}$는 연속이고 $O$로 제한한 함수가 두 번 연속미분가능하며, $O$의 점 $x$에서 $\operatorname{lap} u(x)$는 그 제한의 라플라시안의 값이다. "$u$가 $O$에서 조화"는 그 제한이 $O$ 위의 조화함수라는 뜻이다.

**디리클레 문제.** $\varphi : \partial K \to \mathbb{R}$가 연속이라 하자. 연속함수 $u : K \to \mathbb{R}$가 $O$에서 조화이고 $\partial K$의 모든 점 $y$에서 $u(y) = \varphi(y)$일 때, $u$를 $K$에서 경계값이 $\varphi$인 **디리클레 문제**(Dirichlet problem)의 **해**라 한다.

1. (경계) $\partial K = K - O$이고, $\partial K$는 공집합이 아닌 콤팩트 집합이다.
2. (라플라시안의 부호와 최대·최소)
   - (i) $O$의 모든 점에서 $\operatorname{lap} u \ge 0$이면, $\partial K$의 점 $b$가 있어 $K$의 모든 점 $x$에서 $u(x) \le u(b)$이다.
   - (ii) $O$의 모든 점에서 $\operatorname{lap} u \le 0$이면, $\partial K$의 점 $a$가 있어 $K$의 모든 점 $x$에서 $u(a) \le u(x)$이다.
3. (최대·최소 원리) $u$가 $O$에서 조화라 하자.
   - (i) $\partial K$의 점 $a$, $b$가 있어 $K$의 모든 점 $x$에서 $u(a) \le u(x) \le u(b)$이다.
   - (ii) 실수 $\beta$가 $\partial K$의 모든 점에서 $|u| \le \beta$를 만족하면 $K$의 모든 점에서 $|u| \le \beta$이다.
4. (안정성과 유일성) $O$의 모든 점에서 $\operatorname{lap} u = \operatorname{lap} w$라 하자. 실수 $\eta$가 $\partial K$의 모든 점에서 $|u - w| \le \eta$를 만족하면 $K$의 모든 점에서 $|u - w| \le \eta$이다. 특히 $\partial K$에서 $u = w$이면 $K$에서 $u = w$이다. 따라서 $K$에서 경계값이 $\varphi$인 디리클레 문제의 해는 많아야 하나이다.
5. (라플라시안의 크기로 하는 어림) $\beta$, $M$은 $0$ 이상인 실수이고, $p \in \mathbb{R}^n$이며 $\rho$는 $K \subseteq C(p, \rho)$인 양수라 하자. $\partial K$의 모든 점에서 $|u| \le \beta$이고 $O$의 모든 점에서 $|\operatorname{lap} u| \le M$이면, $K$의 모든 점 $x$에서
   $$
   \begin{aligned}
   |u(x)| &\le \beta + \frac{M}{2n}\bigl(\rho^2 - \lVert x - p \rVert^2\bigr) \\
   &\le \beta + \frac{M\rho^2}{2n}
   \end{aligned}
   $$
   이다.

$n = 3$이면 (3)의 (i)은 [[maximum-principle-in-r3|ℝ³ 의 조화함수의 최대 원리]]의 (3)의 (i)이고, (4)에서 $u$, $w$가 $O$에서 조화이고 $\eta = 0$인 경우는 그 (3)의 (ii)이다. [[uniqueness-for-the-dirichlet-problem|경계값이 조화함수를 정한다]]의 (3)은 영역을 포함하는 열린집합에서 두 번 연속미분가능한 함수에 대한 유일성이고, (4)는 경계에서는 연속이기만 한 함수에 대한 것이다. [[maximum-principle-for-harmonic-functions|조화함수의 최대 원리]]의 (3)은 연결 열린집합 안에서 최댓값을 가지는 조화함수가 상수라는 진술이다. 이 항목의 (3)은 연결을 가정하지 않고, 최댓값을 안에서도 가질 수 있는지는 말하지 않는다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ its norm $\lVert \cdot \rVert$ and Euclidean metric. $B(p, r)$ and $C(p, r)$ are the open and closed balls, $\operatorname{Int} K$ is the interior and $\partial K$ the boundary of a set $K$, and $\operatorname{lap}$ is the Laplacian.

Let $K$ be a nonempty compact subset of $\mathbb{R}^n$ and $O = \operatorname{Int} K$; the set $O$ may be empty or disconnected. In (2)–(5) the functions $u, w : K \to \mathbb{R}$ are continuous and their restrictions to $O$ are twice continuously differentiable; $\operatorname{lap} u(x)$, for $x \in O$, refers to the restriction, and "$u$ is harmonic in $O$" means that the restriction is harmonic.

**Dirichlet problem.** Let $\varphi : \partial K \to \mathbb{R}$ be continuous. A continuous $u : K \to \mathbb{R}$ that is harmonic in $O$ and satisfies $u(y) = \varphi(y)$ for every $y \in \partial K$ is a **solution** of the **Dirichlet problem** on $K$ with boundary values $\varphi$.

1. (Boundary) $\partial K = K - O$, and $\partial K$ is nonempty and compact.
2. (Sign of the Laplacian)
   - (i) If $\operatorname{lap} u \ge 0$ on $O$, there is $b \in \partial K$ with $u(x) \le u(b)$ for all $x \in K$.
   - (ii) If $\operatorname{lap} u \le 0$ on $O$, there is $a \in \partial K$ with $u(a) \le u(x)$ for all $x \in K$.
3. (Maximum and minimum principle) Let $u$ be harmonic in $O$.
   - (i) There are $a, b \in \partial K$ with $u(a) \le u(x) \le u(b)$ for all $x \in K$.
   - (ii) If $|u| \le \beta$ on $\partial K$, then $|u| \le \beta$ on $K$.
4. (Stability and uniqueness) Let $\operatorname{lap} u = \operatorname{lap} w$ on $O$. If $|u - w| \le \eta$ on $\partial K$, then $|u - w| \le \eta$ on $K$. In particular, if $u = w$ on $\partial K$ then $u = w$ on $K$, so the Dirichlet problem on $K$ with boundary values $\varphi$ has at most one solution.
5. (Bound by the size of the Laplacian) Let $\beta, M \ge 0$, $p \in \mathbb{R}^n$ and $\rho > 0$ with $K \subseteq C(p, \rho)$. If $|u| \le \beta$ on $\partial K$ and $|\operatorname{lap} u| \le M$ on $O$, then for every $x \in K$
   $$
   \begin{aligned}
   |u(x)| &\le \beta + \frac{M}{2n}\bigl(\rho^2 - \lVert x - p \rVert^2\bigr) \\
   &\le \beta + \frac{M\rho^2}{2n}.
   \end{aligned}
   $$

For $n = 3$, (3)(i) is part (3)(i) of the maximum principle in $\mathbb{R}^3$, and (4) with $u$, $w$ harmonic in $O$ and $\eta = 0$ is its part (3)(ii). The uniqueness theorem proved by the energy method concerns functions that are twice continuously differentiable on an open set containing the region, whereas (4) asks only for continuity at the boundary. The maximum principle for harmonic functions says that a harmonic function on a connected open set that attains its maximum there is constant; part (3) here assumes no connectedness and does not say whether the maximum may also be attained inside.
:::

## 직관

온도가 더 이상 변하지 않는 물체를 생각하면, 가장 높은 온도는 물체의 겉에서도 나타납니다. 안쪽의 한 점의 온도가 둘레보다 뚜렷이 높다면 그 점에서 열이 빠져나가 온도가 내려가야 합니다. 라플라시안이 $0$ 이상이라는 가정은 이렇게 열을 잃는 점이 안에 없다는 뜻입니다.

이것을 식으로 옮기면, 안쪽의 최대점에서는 어느 좌표 방향으로 잘라 보아도 봉우리이므로 $\partial_j\partial_j u \le 0$이고 그 합도 $0$ 이하입니다. 합이 $0$보다 크다면 모순입니다. 그런데 가정은 $0$ 이상이라는 것뿐이어서 합이 꼭 $0$인 경우에는 모순이 나오지 않습니다. 그래서 $\varepsilon \lVert x \rVert^2$을 조금 더해 라플라시안을 $2n\varepsilon$만큼 키운 뒤 모순을 얻고, $\varepsilon$을 작게 합니다.

콤팩트라는 가정은 세 곳에서 쓰입니다. 경계가 공집합이 아니라는 것, 최댓값이 있다는 것, 그리고 더한 항 $\varepsilon\lVert x \rVert^2$이 $\varepsilon$의 상수배로 눌린다는 것입니다. 연결은 쓰이지 않습니다.

## 증명

:::idea
라플라시안이 양수인 함수는 내부에서 최댓값을 가질 수 없다는 것을 먼저 보입니다. $u$에 $\varepsilon\lVert x \rVert^2$을 더해 이 경우로 옮깁니다. (3)과 (4)는 (2)를 $u$와 $u - w$에 쓴 것이고, (5)는 $u$에 $\lVert x - p \rVert^2$의 알맞은 배수를 더해 (2)를 쓴 것입니다.
:::

:::hint
$c$가 $O$에 있는 최대점이면 $\tau$에서의 값이 $u(c + \tau e_j)$인 한 변수 함수는 $0$에서 최댓값을 가집니다. 이계도함수가 양수라면 어떤 일이 생기나요?
:::

:::hint
(5)에서는 $x$에서의 값이 $u(x) + \frac{M}{2n}\lVert x - p \rVert^2$인 함수의 라플라시안의 부호를 보세요.
:::

:::proof
**이차식의 라플라시안.** $q \in \mathbb{R}^n$일 때 $x$에서의 값이 $\lVert x - q \rVert^2 = \sum_{k=1}^{n}(x_k - q_k)^2$인 함수는 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (2), [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (iii)에 의해 두 번 연속미분가능하다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)에 의해 그 $j$번째 편도함수는 $2(x_j - q_j)$이고, 이것의 $j$번째 편도함수는 $2$이다. 그래서 이 함수의 라플라시안은 값이 $2n$인 상수함수이다([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (8)의 (i)).

**1의 증명.** [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)에 의해 $K$는 닫힌집합이다. $x \in \partial K$라 하자. $x \notin K$이면 열린집합 $\mathbb{R}^n - K$가 $K$와 만나지 않는 $x$의 근방이어서 경계의 정의와 어긋나므로 $x \in K$이다. $x \in O$이면 $O$가 $\mathbb{R}^n - K$와 만나지 않는 $x$의 근방이어서 또 어긋난다. 따라서 $x \in K - O$이다. 거꾸로 $x \in K - O$이고 $V$가 $x$의 근방이면, $V$는 $x$에서 $K$와 만난다. $V \cap (\mathbb{R}^n - K) = \emptyset$이라면 $V \subseteq K$이므로 [[interior-and-closure|내부와 폐포]]의 (7)에 의해 $x \in O$가 되어 어긋난다. 그래서 $x \in \partial K$이다.

$\partial K = K \cap (\mathbb{R}^n - O)$이고 $O$는 열린집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $\partial K$는 콤팩트이다. 공집합이 아님을 보이자. 첫째 좌표 함수는 연속이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (5)) [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 $K$의 점 $c$가 있어 $K$의 모든 $x$에서 $x_1 \le c_1$이다. $c \in O$라면 $B(c, \delta) \subseteq O$인 양수 $\delta$가 있고, 점 $c + (\delta/2)e_1$은 $K$에 있으며 첫째 좌표가 $c_1 + \delta/2 > c_1$이어서 어긋난다. 그러므로 $c \in K - O = \partial K$이다.

**라플라시안이 양수인 경우.** $v : K \to \mathbb{R}$가 연속이고 $O$로 제한한 함수가 두 번 연속미분가능하며 $O$의 모든 점에서 $\operatorname{lap} v > 0$이라 하자. $c \in K$가 $K$의 모든 $x$에서 $v(x) \le v(c)$를 만족하면 $c \in \partial K$임을 보인다.

$c \in O$라 하자. $B(c, \delta) \subseteq O$인 양수 $\delta$를 잡고, $j \in \{1, \dots, n\}$에 대하여 $\psi_j(\tau) = v(c + \tau e_j)$로 정한 함수 $\psi_j : (-\delta, \delta) \to \mathbb{R}$를 생각하자. 편도함수와 방향 미분계수의 (2)에 의해 $\psi_j$는 미분가능하고 $\psi_j'(\tau) = \partial_j v(c + \tau e_j)$이며, [[second-partial-derivatives|이계 편도함수]]의 (2)에 의해 $\psi_j'$은 $0$에서 미분가능하고 $\psi_j''(0) = \partial_j\partial_j v(c)$이다. $v(c)$는 $O$에서의 최댓값이므로 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (1)과 (2)에 의해 $\psi_j'(0) = \partial_j v(c) = 0$이다. $\psi_j''(0) > 0$이라면 [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $\psi_j$는 $0$에서 엄격한 극소이므로, $0$에 충분히 가까운 $\tau \ne 0$에서 $v(c + \tau e_j) > v(c)$가 되어 $c$가 최대점이라는 것과 어긋난다. 따라서 모든 $j$에서 $\partial_j\partial_j v(c) \le 0$이고, 더하면 $\operatorname{lap} v(c) \le 0$이 되어 가정과 어긋난다. 그러므로 $c \notin O$이고, (1)에 의해 $c \in \partial K$이다.

**2의 증명.** (i) (1)에 의해 $\partial K$는 공집합이 아닌 콤팩트 집합이므로, 하이네–보렐 정리의 (4)에 의해 $\partial K$의 점 $b$가 있어 $\partial K$의 모든 $y$에서 $u(y) \le u(b)$이다. $K$는 유계이므로 양수 $L$이 있어 $K$의 모든 $x$에서 $\lVert x \rVert^2 \le L$이다.

$x \in K$와 양수 $\varepsilon$을 잡고, $z$에서의 값이 $u(z) + \varepsilon\lVert z \rVert^2$인 함수를 $v : K \to \mathbb{R}$라 하자. $v$는 연속이고 $O$에서 두 번 연속미분가능하며, 이계 편도함수의 (3)과 이차식의 라플라시안에 의해 $O$에서 $\operatorname{lap} v = \operatorname{lap} u + 2n\varepsilon > 0$이다. 하이네–보렐 정리의 (4)에 의해 $v$는 $K$의 어느 점 $c$에서 최댓값을 가지고, 앞에서 보인 것에 의해 $c \in \partial K$이다. 따라서
$$
\begin{aligned}
u(x) &\le v(x) \le v(c) \\
&= u(c) + \varepsilon\lVert c \rVert^2 \\
&\le u(b) + \varepsilon L
\end{aligned}
$$
이다. 이것이 모든 양수 $\varepsilon$에서 성립하므로 $u(x) \le u(b)$이다([[order-properties-of-reals|실수의 순서]]).

(ii) $-u$에 (i)을 쓴다. $\operatorname{lap}(-u) = -\operatorname{lap} u \ge 0$이므로 $\partial K$의 점 $a$가 있어 $K$의 모든 $x$에서 $-u(x) \le -u(a)$이다.

**3의 증명.** (i) $\operatorname{lap} u = 0$이므로 (2)의 (i)과 (ii)를 모두 쓸 수 있다. (ii) (i)의 점에서 $-\beta \le u(a)$이고 $u(b) \le \beta$이므로 $K$의 모든 $x$에서 $-\beta \le u(x) \le \beta$이다.

**4의 증명.** $u - w$는 $K$에서 연속이고 $O$에서 두 번 연속미분가능하며, 이계 편도함수의 (3)에 의해 $O$에서 $\operatorname{lap}(u - w) = 0$이다. 그래서 $u - w$는 $O$에서 조화이고, (3)의 (ii)를 $\beta = \eta$로 쓰면 첫 문장을 얻는다. $\eta = 0$으로 두면 둘째 문장이다. 디리클레 문제의 두 해는 $O$에서 라플라시안이 모두 $0$이고 $\partial K$에서 값이 같으므로 $K$에서 같다.

**5의 증명.** $g(x) = \frac{M}{2n}\lVert x - p \rVert^2$으로 두자. $O$에서 $\operatorname{lap} g = M$이므로
$$
\begin{aligned}
\operatorname{lap}(u + g) &= \operatorname{lap} u + M \ge 0, \\
\operatorname{lap}(-u + g) &= -\operatorname{lap} u + M \ge 0
\end{aligned}
$$
이다. $\partial K$의 점 $y$에서는 $\lVert y - p \rVert \le \rho$이므로 $\pm u(y) + g(y) \le \beta + \frac{M\rho^2}{2n}$이다. $u + g$와 $-u + g$에 (2)의 (i)을 쓰면 $K$의 모든 $x$에서
$$
\pm u(x) + g(x) \le \beta + \frac{M\rho^2}{2n}
$$
이고, $g(x)$를 옮기면 첫 부등식이다. $\lVert x - p \rVert^2 \ge 0$이므로 둘째 부등식이 따른다.
:::

## 예시와 반례

:::example[두 원 사이의 영역에서 경계값이 0 과 1 인 해]
$\mathbb{R}^2$에서 $K = \{x : 1 \le \lVert x \rVert \le 3\}$으로 둡니다. $K$는 닫혀 있고 유계이므로 콤팩트이고, 내부는 $\{x : 1 < \lVert x \rVert < 3\}$, 경계는 반지름이 $1$, $3$인 두 원의 합집합입니다. $\varphi$를 안쪽 원에서 $0$, 바깥쪽 원에서 $1$로 정하면
$$
u(x) = \frac{\ln \lVert x \rVert}{\ln 3}
$$
이 디리클레 문제의 해입니다. $K$에서 연속이고 경계값이 맞으며, [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 내부에서 조화이기 때문입니다($\ln$은 [[natural-logarithm|자연로그]]의 것입니다). (4)에 의해 다른 해는 없습니다. (3)의 (i)이 말하는 대로 최솟값 $0$과 최댓값 $1$은 경계에서 나옵니다.
:::

:::example[내부가 두 조각인 집합]
$\mathbb{R}^2$에서 $K = C((0, 0), 1) \cup C((5, 0), 1)$이라 하고, $u$를 첫째 원판에서 $0$, 둘째 원판에서 $1$로 정합니다. 두 원판은 서로 떨어져 있으므로 $u$는 연속이고 내부에서 조화입니다. 최댓값 $1$은 둘째 원판의 안에서도 경계의 원에서도 나옵니다. $u$는 상수가 아니면서 안에서 최댓값을 가지지만, (3)의 (i)이 말하는 것은 경계에도 최댓값을 주는 점이 있다는 것이므로 어긋나지 않습니다.
:::

:::example[(5)의 어림이 등식이 되는 함수]
$K = C(p, \rho)$이고 $u(x) = \frac{1}{2n}(\rho^2 - \lVert x - p \rVert^2)$이라 합니다. 경계의 점에서 $u = 0$이고 안에서 $\operatorname{lap} u = -1$이므로 $\beta = 0$, $M = 1$로 (5)를 쓸 수 있고, 첫 부등식은 $K$의 모든 점에서 등식입니다. $p$에서는 둘째 부등식도 등식이므로 $\rho^2/(2n)$보다 작은 상수로는 바꿀 수 없습니다.
:::

:::counterexample[경계에서 0 인 닫힌 반평면 위의 함수 x₂]
$\mathbb{R}^2$에서 $F = \{x : x_2 \ge 0\}$은 닫힌집합이지만 유계가 아니어서 콤팩트가 아닙니다. 내부는 $x_2 > 0$인 점 전체, 경계는 $x_2 = 0$인 점 전체입니다. $u(x) = x_2$와 $w(x) = 0$은 둘 다 $F$에서 연속이고 안에서 조화이며 경계에서 $0$이지만, 안에서는 서로 다릅니다. 콤팩트라는 가정을 "닫혀 있다"로 바꾸면 (3)과 (4)가 깨집니다.
:::

:::counterexample[경계에서만 0 이고 안에서 1 인 함수]
$K = C((0, 0), 1) \subseteq \mathbb{R}^2$에서 $\lVert x \rVert < 1$이면 $u(x) = 1$, $\lVert x \rVert = 1$이면 $u(x) = 0$으로 정합니다. $u$는 안에서 상수이므로 조화이고 경계에서 $0$이지만, 안의 값은 경계의 값보다 큽니다. $u$는 경계의 점에서 연속이 아닙니다. 안에서 조화라는 것만으로는 안의 값과 경계의 값이 이어지지 않으므로, $K$ 전체에서 연속이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[K 의 내부가 공집합이면 (3)의 (i)은 무엇을 말하는가?]
(1)에 의해 $\partial K = K$이고, 내부에 점이 없으므로 "내부에서 조화"라는 조건은 어느 연속함수에서나 성립합니다. 그래서 (3)의 (i)은 콤팩트 집합 위의 연속함수가 최댓값과 최솟값을 가진다는 말이 됩니다. $\mathbb{R}^2$의 선분 $\{(t, 0) : 0 \le t \le 1\}$이 그런 집합입니다.
:::

:::check[내부에서 lap u ≥ 0 이라는 것만 알 때, u 의 최솟값도 경계에서 나오는가?]
그렇지 않을 수 있습니다. $K = C((0, 0), 1) \subseteq \mathbb{R}^2$에서 $u(x) = \lVert x \rVert^2$은 $\operatorname{lap} u = 4 \ge 0$이고, 최댓값 $1$은 경계에서 나오지만 최솟값 $0$은 안쪽의 점 $(0, 0)$에서만 나옵니다. (2)의 (i)이 최댓값만 말하는 까닭입니다.
:::
