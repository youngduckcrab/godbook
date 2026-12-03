---
title: 조화함수의 최대 원리
title_en: Maximum Principle for Harmonic Functions
aliases: [최대 원리, 최소 원리, 조화함수의 최소 원리, maximum principle, minimum principle, strong maximum principle]
kind: theorem
field: real-analysis
msc: ["31A05", "26B20"]
level: undergrad
summary: "ℝ² 의 연결 열린집합 위의 조화함수가 어느 점에서 최댓값을 가지면 그 함수는 상수이다. 최솟값도 같다. 먼저 0 이상인 연속함수의 적분이 0 이면 그 함수가 0 이라는 것을 보이고, 평균값 성질로 최댓값을 갖는 점의 둘레의 열린 공 위에서 함수가 최댓값과 같다는 것을 얻은 뒤, 최댓값을 갖는 점 전체와 그렇지 않은 점 전체가 둘 다 열린집합이라는 것과 연결성으로 결론을 낸다."
requires: [set-operations, real-number-arithmetic, order-properties-of-reals, absolute-value, real-function-space, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, continuity-in-metric-spaces, continuous-function, connected-space, riemann-integral, continuous-implies-integrable, monotonicity-of-the-integral, oriented-integral, fundamental-theorem-of-calculus-first-form, second-partial-derivatives, partial-derivative, continuity-of-maps-into-rn, zero-derivative-on-connected-open-set, open-ball-is-open, triangle-inequality-for-norm, polygonal-connectedness-of-open-sets, path-connected-space, linearity-of-the-integral, continuity-agrees-with-analysis, circle-curve, mean-value-property-of-harmonic-functions]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6.1소절 Exercises, Exercise 10.6.6 (p.133); 10.6절 Green's theorem, Example 10.6.6 (pp.132–133)"
    checked: original
    note: "출처 Exercise 10.6.6 은 평균값 성질을 써서 조화함수의 최대 원리를 보이게 한다. U ⊂ ℝ² 가 연결 열린집합이고 f : U → ℝ 가 조화함수일 때 f 가 p ∈ U 에서 최댓값을 가지면 f 는 상수라는 것이다. (3)은 이 진술이고, 증명은 출처가 가리키는 대로 Example 10.6.6 의 평균값 성질(이 사이트의 조화함수의 평균값 성질 (3))을 쓴다. 출처는 증명을 연습문제로 남긴다. (4)의 최소 원리, (2)의 공 위의 판, (1)의 적분에 관한 사실은 출처 Exercise 10.6.6 의 진술에 없다."
  - ref: lebl-basic-analysis
    loc: "3.2.4소절 Exercises, Exercise 3.2.11 (p.128); 5.2.5소절 Exercises, Exercise 5.2.5 (p.197), Exercise 5.2.6 (p.198)"
    checked: original
    note: "출처 Exercise 5.2.5 는 [a, b] 위의 연속함수 f 가 모든 x 에서 f(x) ≥ 0 이고 ∫_a^b f = 0 이면 모든 x 에서 f(x) = 0 임을 보이게 한다. (1)의 (ii)는 이 진술이다. 출처는 증명을 연습문제로 남긴다. 출처 Exercise 3.2.11 은 연속함수 f 가 f(c) > 0 이면 c 둘레의 열린 구간에서 양수임을 보이게 하는데, (1)의 (i)의 증명의 첫 단계(t₁ 을 품는 구간 [c, d] 위에서 g > g(t₁)/2)는 같은 발상이다. 출처 Exercise 5.2.6 은 0 이상이라는 가정 없이 ∫_a^b f = 0 이면 f(c) = 0 인 c 가 있음을 보이게 하며 앞 연습문제와 비교하라고 적는다. 확인 질문 '(1)의 (ii)에서 모든 t 에서 0 ≤ g(t) 라는 가정을 빼면 결론이 성립하는가?'는 같은 가정을 뺀 경우를 묻는다."
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 Mean-Value and Maximum/Minimum Principle 절, strong relative maximum 의 정의와 Theorem harmonicmaxmin 과 그 증명, source/sec_harmonicmeanvalue.ptx:55–136; Definition and Basic Properties 절의 Example exam_xyharmonic, source/sec_defharmonic.ptx:27–34; Taylor and Laurent Series 장의 Classification of Zeros and the Identity Principle 절, Corollary maxminharmcor, source/sec_classifzeros.ptx:267–276"
    checked: original
    note: "출처는 영역 G 위의 u 가 w 에서 strong relative maximum 을 갖는다는 것을, 어떤 원판 D[w, r] ⊆ G 의 모든 z 에서 u(z) ≤ u(w) 이고 u(z₀) < u(w) 인 z₀ ∈ D[w, r] 가 있다는 것으로 정의한다. Theorem harmonicmaxmin 은 조화함수가 G 에서 strong relative maximum 도 minimum 도 갖지 않는다고 진술한다. 그 증명은 z₀ = w + re^{it₀} 로 쓰고, 연속성으로 u(w + re^{it}) < u(w) 인 t 의 구간 [t₀, t₁] 을 잡아 평균값 성질의 적분을 세 조각으로 나누면 평균이 u(w) 보다 작아진다는 모순을 이끌며, 최솟값은 −u 로 옮긴다. (2)는 같은 내용을 대우의 꼴로 진술한 것이고, (2)의 증명도 같은 길이다(구간을 잡아 적분이 양수가 된다는 부분은 (1)의 (i)로 따로 진술했다). Corollary maxminharmcor 는 영역에서 상수가 아닌 조화함수가 weak relative maximum 도 minimum 도 갖지 않는다고 진술하는데, 출처는 이것을 8장 연습문제(prob_maxminharmcor)로 남기며 단순연결이면 조화켤레와 최대 절댓값 원리로 보이게 한다. (3), (4)는 최댓값·최솟값이 정의역 전체에서의 것인 경우이다. 예시 'x₁x₂ 는 원점에서 최댓값도 최솟값도 갖지 않는다'의 함수는 출처 Example exam_xyharmonic 의 xy 와 같은 함수이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, Lebl II Exercise 10.6.6 직접 검색). 연결이 아닌 정의역에서 거짓이던 예시 문장 1건, 틀린 인용 1건, requires 를 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$와 그 원소는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $\mathbb{R}^2$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]의 것이며, 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 것이다. 조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 것이다. 연속함수는 [[continuous-function|연속함수]]의 것이고, 리만 적분은 [[riemann-integral]]의 것이다. 함수 $u : U \to \mathbb{R}$가 **상수**라는 것은 $U$의 모든 점 $x$, $x'$에서 $u(x) = u(x')$라는 뜻이다.

1. (0 이상인 연속함수의 적분) $a < b$인 실수 $a$, $b$와 연속함수 $g : [a, b] \to \mathbb{R}$가 $[a, b]$의 모든 $t$에서 $0 \le g(t)$를 만족한다고 하자.
   - (i) $0 < g(t_1)$인 $t_1 \in [a, b]$가 있으면 $0 < \int_a^b g$이다.
   - (ii) $\int_a^b g = 0$이면 $[a, b]$의 모든 $t$에서 $g(t) = 0$이다.
2. (공 위의 최대와 최소) $U$가 $\mathbb{R}^2$의 열린집합이고 $u$가 $U$ 위의 조화함수이며, $x_0 \in U$이고 $\rho$가 $B(x_0, \rho) \subseteq U$인 양수라 하자.
   - (i) $B(x_0, \rho)$의 모든 $y$에서 $u(y) \le u(x_0)$이면, $B(x_0, \rho)$의 모든 $y$에서 $u(y) = u(x_0)$이다.
   - (ii) $B(x_0, \rho)$의 모든 $y$에서 $u(x_0) \le u(y)$이면, $B(x_0, \rho)$의 모든 $y$에서 $u(y) = u(x_0)$이다.
3. (최대 원리) $U$가 $\mathbb{R}^2$의 연결 열린집합이고 $u$가 $U$ 위의 조화함수라 하자. $p \in U$가 있어 $U$의 모든 $x$에서 $u(x) \le u(p)$이면, $U$의 모든 $x$에서 $u(x) = u(p)$이고 $u$는 상수이다.
4. (최소 원리) $U$가 $\mathbb{R}^2$의 연결 열린집합이고 $u$가 $U$ 위의 조화함수라 하자. $p \in U$가 있어 $U$의 모든 $x$에서 $u(p) \le u(x)$이면, $U$의 모든 $x$에서 $u(x) = u(p)$이고 $u$는 상수이다.
:::

:::english
$\mathbb{R}^2$ and its elements are those of the space of real-valued functions; $\mathbb{R}^2$ carries the norm $\lVert \cdot \rVert$ and the Euclidean metric. Open sets, the open ball $B(p, r)$, the closed ball $C(p, r)$ and connected open sets are as in their entries, and harmonic functions are as in the entry on the mean value property of harmonic functions. A function $u : U \to \mathbb{R}$ is **constant** when $u(x) = u(x')$ for all points $x$, $x'$ of $U$.

1. (Integrals of nonnegative continuous functions) Let $a < b$ be real and let $g : [a, b] \to \mathbb{R}$ be continuous with $0 \le g(t)$ for every $t$ in $[a, b]$.
   - (i) If $0 < g(t_1)$ for some $t_1 \in [a, b]$, then $0 < \int_a^b g$.
   - (ii) If $\int_a^b g = 0$, then $g(t) = 0$ for every $t$ in $[a, b]$.
2. (Maximum and minimum on a ball) Let $U$ be an open subset of $\mathbb{R}^2$, $u$ a harmonic function on $U$, $x_0 \in U$, and $\rho > 0$ with $B(x_0, \rho) \subseteq U$.
   - (i) If $u(y) \le u(x_0)$ for every $y$ in $B(x_0, \rho)$, then $u(y) = u(x_0)$ for every $y$ in $B(x_0, \rho)$.
   - (ii) If $u(x_0) \le u(y)$ for every $y$ in $B(x_0, \rho)$, then $u(y) = u(x_0)$ for every $y$ in $B(x_0, \rho)$.
3. (Maximum principle) Let $U$ be a connected open subset of $\mathbb{R}^2$ and $u$ a harmonic function on $U$. If there is $p \in U$ with $u(x) \le u(p)$ for every $x$ in $U$, then $u(x) = u(p)$ for every $x$ in $U$, and $u$ is constant.
4. (Minimum principle) Let $U$ be a connected open subset of $\mathbb{R}^2$ and $u$ a harmonic function on $U$. If there is $p \in U$ with $u(p) \le u(x)$ for every $x$ in $U$, then $u(x) = u(p)$ for every $x$ in $U$, and $u$ is constant.
:::

## 직관

평균값 성질에 의해 조화함수의 한 점의 값은 그 점을 둘러싼 원 위의 평균입니다. 그 점에서 최댓값을 가지면 원 위의 값은 모두 최댓값 이하인데, 평균이 최댓값과 같으려면 어느 한 점에서도 최댓값보다 작을 수 없습니다. 한 점에서라도 작으면 연속이므로 그 둘레의 짧은 호 전체에서 작고, 그 호가 평균을 끌어내리기 때문입니다((1)). 그래서 최댓값을 갖는 점 둘레의 원판 전체에서 함수는 최댓값과 같습니다((2)).

최댓값을 갖는 점 전체는 이렇게 열린집합이고, 최댓값보다 작은 점 전체도 연속이므로 열린집합입니다. 정의역이 연결이면 두 열린집합으로 나뉠 수 없으므로, 최댓값을 갖는 점이 하나라도 있으면 모든 점이 최댓값을 갖습니다((3)). 이어지지 않은 두 조각으로 된 정의역에서는 조각마다 다른 상수인 함수가 조화함수이므로 연결이라는 가정이 필요합니다.

최소 원리는 $-u$에 최대 원리를 쓴 것입니다((4)). 두 원리를 합치면, 연결 열린집합 위의 상수가 아닌 조화함수는 정의역 안에서 최댓값도 최솟값도 갖지 않습니다.

## 증명

:::idea
(1)은 양수인 점 둘레의 짧은 구간에서 적분을 아래로 어림한 것입니다. (2)는 최댓값에서 함수를 뺀 것의 원 위의 적분이 평균값 성질에 의해 $0$이라는 것에 (1)을 쓰고, (3)은 최댓값을 갖는 점 전체와 그 나머지가 둘 다 열린집합이라는 것에 연결을 씁니다. (1)과 같은 진술이 복소해석 강의의 "복소수값 함수의 적분의 성질"에도 있지만, 이 강의는 복소해석 강의를 쓰지 않으므로 여기서 실함수의 적분만으로 증명합니다.
:::

:::hint
(1)의 (i)에서 $g(t_1)$의 절반을 $\varepsilon$으로 삼아 연속의 정의를 쓰면, $t_1$을 품는 길이가 양수인 구간 $[c, d] \subseteq [a, b]$ 위에서 $g$가 $g(t_1)/2$보다 큽니다. $t_1$이 끝점일 수도 있으니 $c$, $d$를 정할 때 조심하세요.
:::

:::hint
(2)에서 $y \ne x_0$이면 $r = \lVert y - x_0 \rVert$인 원 곡선 $c_{x_0, r}$의 상에 $y$가 있습니다.
:::

:::proof
**1의 증명.** (i) $\eta = g(t_1)$이라 하면 $0 < \eta$이다. $g$는 $t_1$에서 연속이므로 $\varepsilon = \eta/2$에 대하여 양수 $\delta$가 있어, $t \in [a, b]$이고 $|t - t_1| < \delta$이면 $|g(t) - \eta| < \eta/2$이고 따라서 $\eta/2 < g(t)$이다([[absolute-value|절댓값]]). $c = \max\{a, t_1 - \delta/2\}$, $d = \min\{b, t_1 + \delta/2\}$로 두자. 그러면 $a \le c \le t_1 \le d \le b$이다. 또 $c < d$이다: $c = a$이고 $d = b$이면 $a < b$이고, $c = t_1 - \delta/2$이면 $c < t_1 \le d$이며, $d = t_1 + \delta/2$이면 $c \le t_1 < d$이다. $t \in [c, d]$이면 $|t - t_1| \le \delta/2 < \delta$이므로 $\eta/2 < g(t)$이다.

$g$는 연속이므로 [[continuous-implies-integrable|연속함수는 적분가능하다]]의 (1)에 의해 $[a, b]$에서 적분가능하다. [[oriented-integral|방향 있는 적분]]의 (2)를 세 점 $a$, $c$, $b$와 세 점 $c$, $d$, $b$에 쓰면
$$
\int_a^b g = \int_a^c g + \int_c^d g + \int_d^b g
$$
이다(왼쪽과 가운데 항은 방향 있는 적분이고, $a = c$이거나 $d = b$이면 그 항은 $0$이다). $a \le c$이고 $[a, c]$ 사이의 모든 점에서 $0 \le g$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)과 방향 있는 적분의 (4)에 의해 $\int_a^c g \ge \int_a^c 0 = 0$이다. 같은 까닭으로 $\int_d^b g \ge 0$이다. $c < d$이고 $[c, d]$의 모든 점에서 $\eta/2 \le g$이므로 같은 두 번호에 의해 $\int_c^d g \ge (\eta/2)(d - c) > 0$이다. 따라서 $\int_a^b g > 0$이다([[order-properties-of-reals|실수의 순서]]).

(ii) $0 < g(t_1)$인 $t_1$이 있으면 (i)에 의해 $\int_a^b g > 0$이어서 $\int_a^b g = 0$과 어긋난다. 따라서 모든 $t$에서 $g(t) \le 0$이고, 가정 $0 \le g(t)$와 함께 $g(t) = 0$이다.

**2의 증명.** (i) $M = u(x_0)$이라 하고 $y \in B(x_0, \rho)$라 하자. $y = x_0$이면 $u(y) = M$이다. $y \ne x_0$이면 $r = \lVert y - x_0 \rVert$로 두자. [[norm-in-inner-product-space|노름]]의 성질에 의해 $0 < r$이고, $y \in B(x_0, \rho)$이므로 $r < \rho$이다. $C(x_0, r)$의 점 $x$는 $\lVert x - x_0 \rVert \le r < \rho$이므로 $C(x_0, r) \subseteq B(x_0, \rho) \subseteq U$이다.

[[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (3)을 중심 $x_0$, $R = r$에 쓰면
$$
\begin{aligned}
M &= \frac{1}{2\pi} \int_0^{2\pi} h(t)\,dt, \\
h(t) &= u(\tilde{c}_{x_0, r}(t))
\end{aligned}
$$
이다. 여기서 $\tilde{c}_{x_0, r}$는 [[circle-curve|원 곡선]]의 연장이고, $x_0 = (q_1, q_2)$로 쓰면 그 $t$에서의 값은 평균값 성질의 식의 점 $(q_1 + r\cos t,\ q_2 + r\sin t)$이다. 평균값 성질의 (1)의 (i)에 의해 $h : [0, 2\pi] \to \mathbb{R}$는 연속함수이다. $g(t) = M - h(t)$로 정한 $g : [0, 2\pi] \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 [[continuity-agrees-with-analysis|두 연속의 일치]]의 (3)에 의해 연속함수이고, [[riemann-integral|리만 적분]]의 (5)와 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
\int_0^{2\pi} g = 2\pi M - 2\pi M = 0
$$
이다. 원 곡선 (1)의 (i)에 의해 모든 $t$에서 $\lVert \tilde{c}_{x_0, r}(t) - x_0 \rVert = r < \rho$이므로 $\tilde{c}_{x_0, r}(t) \in B(x_0, \rho)$이고, 가정에 의해 $h(t) \le M$, 곧 $0 \le g(t)$이다. (1)의 (ii)에 의해 $[0, 2\pi]$의 모든 $t$에서 $g(t) = 0$, 곧 $h(t) = M$이다.

한편 $\lVert y - x_0 \rVert = r$이므로 $y$는 중심이 $x_0$이고 반지름이 $r$인 원 위에 있고, 원 곡선 (1)의 (iii)에 의해 $c_{x_0, r}$의 상은 그 원이므로 $y = c_{x_0, r}(t_0) = \tilde{c}_{x_0, r}(t_0)$인 $t_0 \in [0, 2\pi]$가 있다. 따라서 $u(y) = h(t_0) = M$이다.

(ii) 평균값 성질의 (4)의 (i)에 의해 $-u$는 $U$ 위의 조화함수이고, $B(x_0, \rho)$의 모든 $y$에서 $-u(y) \le -u(x_0)$이다. (i)을 $-u$에 쓰면 모든 $y \in B(x_0, \rho)$에서 $-u(y) = -u(x_0)$, 곧 $u(y) = u(x_0)$이다.

**3의 증명.** $M = u(p)$로 두고
$$
\begin{aligned}
A &= \{x \in U : u(x) = M\}, \\
A' &= \{x \in U : u(x) < M\}
\end{aligned}
$$
라 하자. 가정에 의해 $U$의 모든 점에서 $u(x) \le M$이므로 [[order-properties-of-reals|실수의 순서]]의 삼분법에 의해 $U = A \cup A'$이고 $A \cap A' = \emptyset$이며, $p \in A$이다.

$A$는 열린집합이다. $x \in A$이면 $U$가 열린집합이므로 $B(x, \rho) \subseteq U$인 양수 $\rho$가 있다([[open-set-in-metric-space]]의 정의). $B(x, \rho)$의 모든 $y$에서 $u(y) \le M = u(x)$이므로 (2)의 (i)에 의해 $B(x, \rho)$의 모든 점에서 $u = M$이고, 곧 $B(x, \rho) \subseteq A$이다.

$A'$도 열린집합이다. $x \in A'$이면 $\varepsilon = M - u(x)$는 양수이다. 조화함수 $u$는 두 번 연속미분가능하므로([[second-partial-derivatives|이계 편도함수]]의 정의) $U$ 위에서 연속이고, [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 양수 $\delta$가 있어, $y \in U$이고 $\lVert y - x \rVert < \delta$이면 $|u(y) - u(x)| < \varepsilon$이며 따라서 $u(y) < u(x) + \varepsilon = M$이다. $B(x, \rho) \subseteq U$인 양수 $\rho$를 잡아 $\sigma = \min\{\delta, \rho\}$로 두면, $y \in B(x, \sigma)$이면 $y \in U$이고 $u(y) < M$이므로 $B(x, \sigma) \subseteq A'$이다.

$U$는 $\mathbb{R}^2$의 연결 부분집합이고, $A$, $A'$은 $\mathbb{R}^2$의 열린집합이며 $U \subseteq A \cup A'$, $A \cap A' \cap U = \emptyset$이다. [[connected-space|연결공간]]의 (4)의 (i)에 의해 $U \subseteq A$이거나 $U \subseteq A'$이다. $p \in U$이고 $p \notin A'$이므로 $U \subseteq A$이다. 따라서 $U$의 모든 $x$에서 $u(x) = M = u(p)$이고, $U$의 모든 점 $x$, $x'$에서 $u(x) = u(p) = u(x')$이다.

**4의 증명.** 평균값 성질의 (4)의 (i)에 의해 $-u$는 $U$ 위의 조화함수이고, $U$의 모든 $x$에서 $-u(x) \le -u(p)$이다. (3)을 $-u$에 쓰면 $U$의 모든 $x$에서 $-u(x) = -u(p)$, 곧 $u(x) = u(p)$이다.
:::

## 예시와 반례

:::example[x₁x₂ 는 원점에서 최댓값도 최솟값도 갖지 않는다]
$u(x) = x_1 x_2$는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 예시 'x₁x₂ 의 원 위의 평균'에서 본 대로 $\mathbb{R}^2$ 위의 조화함수입니다. $u(0, 0) = 0$이고, 양수 $s$에서 $u(s, s) = s^2 > 0$, $u(s, -s) = -s^2 < 0$입니다. 원점을 중심으로 하는 어느 열린 공 $B((0, 0), \rho)$에도 $\lVert (s, \pm s) \rVert = s\sqrt{2} < \rho$인 양수 $s$가 있으므로, 원점 둘레의 어느 열린 공에서도 $u$는 원점의 값보다 큰 값과 작은 값을 모두 갖습니다.

원점을 중심으로 하는 열린 공 $B((0, 0), 2)$ 전체에서도 $u$는 최댓값과 최솟값을 갖지 않습니다. 이 공은 [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (3)에 의해 경로연결이고 [[path-connected-space|경로연결 공간]]의 (3)에 의해 연결이므로 연결 열린집합입니다. 거기서 최댓값이나 최솟값을 갖는다면 (3)이나 (4)에 의해 $u$가 그 공 위에서 상수여야 하는데, $u(1, 1) = 1 \ne 0 = u(0, 0)$이고 두 점은 그 공에 있습니다.
:::

:::counterexample[떨어진 두 공 위에서 값이 0 과 −1 인 함수]
$V = B((0, 0), 1) \cup B((3, 0), 1)$이라 하고, $B((0, 0), 1)$의 점에서 $0$, $B((3, 0), 1)$의 점에서 $-1$인 함수 $u : V \to \mathbb{R}$를 봅니다. 두 공은 서로소입니다($\lVert x \rVert < 1$이고 $\lVert x - (3, 0) \rVert < 1$이면 [[triangle-inequality-for-norm|노름의 삼각부등식]]에 의해 $3 = \lVert (3, 0) \rVert < 2$가 되어 어긋납니다). [[open-ball-is-open|열린 공은 열린집합이다]]에 의해 두 공은 열린집합이고 $V$도 열린집합입니다. $V$의 점 $x$가 든 공을 $W$라 하면 $B(x, \delta) \subseteq W$인 양수 $\delta$가 있고, $u$는 $W$ 위에서 상수입니다. 그래서 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 $u$는 $x$에서 연속이고, [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)과 (6)의 (i)에 의해 $\partial_1 u(x) = \partial_2 u(x) = 0$입니다. 곧 $\partial_1 u$와 $\partial_2 u$는 $V$ 위의 상수함수이므로 [[second-partial-derivatives|이계 편도함수]]의 (4)에 의해 이계 편도함수도 모두 있고 $0$입니다. 상수함수는 연속이므로 $u$는 두 번 연속미분가능하고 라플라스 방정식을 만족하는 $V$ 위의 조화함수입니다.

$u$는 $(0, 0)$에서 최댓값 $0$을 갖지만 상수가 아닙니다. (3)에서 연결이라는 가정을 뺄 수 없고, $V$는 연결이 아닙니다([[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (5)도 같은 집합을 씁니다).
:::

## 확인 질문

:::check[(1)의 (ii)에서 모든 t 에서 0 ≤ g(t) 라는 가정을 빼면 결론이 성립하는가?]
성립하지 않습니다. $[-1, 1]$ 위의 $g(t) = t$는 연속이고, $t$에서의 값이 $t^2/2$인 함수의 도함수가 $g$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (1)에 의해 $\int_{-1}^{1} g = 1/2 - 1/2 = 0$입니다. 그러나 $g(1) = 1 \ne 0$입니다. 양수인 곳과 음수인 곳이 적분에서 지워질 수 있습니다.
:::

:::check[B((0, 0), 1) 위의 조화함수 u(x) = x₁ 은 그 공 위에서 최댓값을 갖는가?]
갖지 않습니다. [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 (4)의 (ii)에 의해 $u$는 조화함수이고, 열린 공은 [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (3)과 [[path-connected-space|경로연결 공간]]의 (3)에 의해 연결 열린집합입니다. 최댓값을 갖는다면 (3)에 의해 $u$가 공 위에서 상수여야 하는데, $u(0, 0) = 0$이고 $u(1/2, 0) = 1/2$입니다. 값 $x_1$은 공 위에서 $1$보다 작은 값만 가지며 $1$에 얼마든지 가까워지지만 $1$에 닿지 않습니다.
:::
