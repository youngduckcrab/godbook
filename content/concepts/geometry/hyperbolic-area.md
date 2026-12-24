---
title: 쌍곡 넓이
title_en: Hyperbolic Area
aliases: [상반평면의 넓이, 쌍곡 넓이를 갖는다, hyperbolic area, hyperbolic area measure]
kind: definition
field: geometry
msc: ["51M25", "51M10"]
level: undergrad
summary: "상반평면의 닫힌집합의 쌍곡 넓이를, 점점 커지는 직사각형으로 자른 조각마다 허수부의 제곱의 역수를 적분한 값의 상한으로 정의한다. 콤팩트 집합에서는 적분 하나로 구해지고, 두 그래프 사이나 그래프 위쪽의 넓이는 한 변수의 적분으로 구해진다. 끝없이 위로 뻗은 집합도 넓이가 유한할 수 있다."
requires: [real-number-arithmetic, order-properties-of-reals, archimedean-property, upper-bound-and-supremum, monotone-convergence-theorem, maximum-of-finite-set, extreme-value-theorem, continuous-function, continuous-implies-integrable, additivity-of-the-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, derivative-and-monotonicity, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, region-between-two-graphs, area-of-a-disc, subspace-topology, complex-number, modulus-of-complex-number, compact-subsets-of-complex-plane, plane-and-complex-plane, upper-half-plane, area-of-a-holomorphic-image, hyperbolic-distance, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays]
sources:
  - ref: mathlib4-upper-half-plane
    loc: "MeasureSpace ℍ 의 instance 와 volume_def, volume_eq_lintegral, Mathlib/Analysis/Complex/UpperHalfPlane/Measure.lean:38–46, 69–80"
    checked: original
    note: "출처는 상반평면의 측도를 평면의 르베그 측도에 밀도 1/(Im z)² 을 곱한 것으로 정하고, 설명에 'dx dy / y ^ 2' 라고 적는다. 잰 집합의 값이 그 집합 위의 1/(Im z)² 의 적분이라는 것이 volume_eq_lintegral 이다. 이 항목은 측도를 쓰지 않고 닫힌집합에서만, 직사각형으로 자른 조각의 리만 적분의 상한으로 정한다."
  - ref: martelli-geometric-topology
    loc: "2.4.1 Area and curvature, Proposition 2.4.1 의 증명, p.68; 3.2.2 Finite polyhedra, Lemma 3.2.7, p.79; 3.2.3 Polygons, Proposition 3.2.9 의 증명, p.80"
    checked: original
    note: "출처는 리만 계량의 부피 형식으로 넓이를 정한다. 3.2.9 의 증명은 꼭짓점 하나가 ∞ 인 삼각형 위에서 1/y² 을 세로 방향으로 먼저 적분하는데, 이것이 (5)의 (ii)와 (iv)에서 그래프 위쪽의 넓이를 1/g 의 적분으로 바꾸는 계산과 같다. Lemma 3.2.7 은 horosphere 의 한 조각에서 그 중심으로 뻗은 뿔의 부피가 조각의 부피를 n − 1 로 나눈 값이라는 것이고, '위로 끝없이 뻗은 띠의 넓이' 예시가 n = 2 인 경우이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.3 The Scalar Product, Exercise 3.11, p.14"
    checked: original
    note: "출처는 상반평면의 측도를 dµ = dxdy/y² 으로 적는다. 이 항목의 적분과 밀도가 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 전단사 $\varpi : \mathbb{R}^2 \to \mathbb{C}$, $\varpi(x) = x_1 + x_2i$를 쓴다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]]의 것이다. $\mathfrak{H}$의 부분집합이 $\mathfrak{H}$에서 닫힌집합이라는 것과 콤팩트라는 것은 쌍곡 거리로 따져도 $\mathbb{C}$의 거리로 따져도 같다([[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (3)). 조르당 가측, 부피가 $0$인 집합, 조르당 가측 집합 위의 적분은 [[jordan-measurable-set|조르당 가측 집합과 부피]], [[set-of-content-zero|부피가 0 인 집합]], [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. $A \subseteq \mathbb{C}$의 넓이가 있다는 것은 [[area-of-a-holomorphic-image|단사인 정칙함수의 상의 넓이]]에서와 같이 $\varpi^{-1}(A)$가 조르당 가측이라는 뜻이고, 이 항목에서는 $A$의 **유클리드 넓이가 있다**고 말한다. 그 값은 $\mathsf{a}(A) = \operatorname{vol}(\varpi^{-1}(A))$이다.

**재는 직사각형.** 자연수 $n$에 대하여
$$
\begin{aligned}
\operatorname{Box}_n = \{z \in \mathbb{C} :\ &|\operatorname{Re} z| \le n, \\
&\tfrac{1}{n} \le \operatorname{Im} z \le n\}
\end{aligned}
$$
으로 둔다. 이것은 $\mathfrak{H}$의 콤팩트 부분집합이고 유클리드 넓이가 있으며 $\operatorname{Box}_n \subseteq \operatorname{Box}_{n+1}$이다. $\operatorname{Box}_1$은 가로 선분이다. $\mathfrak{H}$의 콤팩트 부분집합은 모두 어떤 $\operatorname{Box}_m$에 포함된다(아래 증명).

**콤팩트 조각의 값.** $K$가 $\mathfrak{H}$의 콤팩트 부분집합이고 유클리드 넓이가 있으면, $x$에서의 값이 $1/x_2^2$인 함수는 $\varpi^{-1}(K)$ 위에서 리만 적분가능하다(아래 증명). 그 적분을
$$
I_{\mathfrak{H}}(K) = \int_{\varpi^{-1}(K)} \frac{1}{x_2^2}\,dx
$$
로 쓴다. 이 기호는 이 항목 안의 이름이다.

**쌍곡 넓이.** $S \subseteq \mathfrak{H}$가 $\mathfrak{H}$에서 닫힌집합이면 $S \cap \operatorname{Box}_n$은 모두 콤팩트이다. $S$가 **쌍곡 넓이를 갖는다**는 것은 정확히 다음 둘이 모두 성립한다는 뜻이다.

- (가) 모든 자연수 $n$에서 $S \cap \operatorname{Box}_n$의 유클리드 넓이가 있다.
- (나) 모든 자연수 $n$에서 $I_{\mathfrak{H}}(S \cap \operatorname{Box}_n) \le \beta$인 실수 $\beta$가 있다.

이때 실수
$$
\begin{aligned}
&\operatorname{area}_{\mathfrak{H}}(S) \\
&\ = \sup\{I_{\mathfrak{H}}(S \cap \operatorname{Box}_n) : n \in \mathbb{N}\}
\end{aligned}
$$
을 $S$의 **쌍곡 넓이**(hyperbolic area)라 한다. $S$가 $\mathfrak{H}$에서 닫힌집합이 아니거나 (가), (나) 가운데 하나가 성립하지 않으면 $\operatorname{area}_{\mathfrak{H}}(S)$를 쓰지 않는다.

다음이 성립한다. 아래에서 $S$는 $\mathfrak{H}$에서 닫힌 $\mathfrak{H}$의 부분집합이다.

1. (단조와 극한) $K \subseteq K'$이 $\mathfrak{H}$의 콤팩트 부분집합이고 둘 다 유클리드 넓이가 있으면 $0 \le I_{\mathfrak{H}}(K) \le I_{\mathfrak{H}}(K')$이다. $0 < m \le M$이고 $K$의 모든 점 $z$에서 $m \le \operatorname{Im} z \le M$이면 $\mathsf{a}(K)/M^2 \le I_{\mathfrak{H}}(K) \le \mathsf{a}(K)/m^2$이다. $S$가 쌍곡 넓이를 가지면 수열 $\bigl(I_{\mathfrak{H}}(S \cap \operatorname{Box}_n)\bigr)$은 단조증가이고 $0 \le \operatorname{area}_{\mathfrak{H}}(S)$이며
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}(S) \\
   &\ = \lim_{n \to \infty} I_{\mathfrak{H}}(S \cap \operatorname{Box}_n)
   \end{aligned}
   $$
   이다.
2. (**콤팩트 집합**) $K$가 $\mathfrak{H}$의 콤팩트 부분집합이라 하자. $K$가 쌍곡 넓이를 갖는 것은 정확히 $K$의 유클리드 넓이가 있을 때이고, 이때
   $$
   \operatorname{area}_{\mathfrak{H}}(K) = \int_{\varpi^{-1}(K)} \frac{1}{x_2^2}\,dx
   $$
   이다.
3. (다른 콤팩트 집합으로 재기)
   - (i) $S$가 쌍곡 넓이를 갖고 $P$가 $\mathfrak{H}$의 콤팩트 부분집합이며 유클리드 넓이가 있으면, $S \cap P$는 쌍곡 넓이를 갖고 $\operatorname{area}_{\mathfrak{H}}(S \cap P) \le \operatorname{area}_{\mathfrak{H}}(S)$이다.
   - (ii) 거꾸로 $\beta$가 실수이고, 모든 자연수 $n$에 대하여 $\operatorname{Box}_n \subseteq P$이고 $S \cap P$가 쌍곡 넓이를 가지며 $\operatorname{area}_{\mathfrak{H}}(S \cap P) \le \beta$인 $\mathfrak{H}$의 콤팩트 부분집합 $P$가 있으면, $S$는 쌍곡 넓이를 갖고 $\operatorname{area}_{\mathfrak{H}}(S) \le \beta$이다.
4. (쌍곡 넓이가 $0$인 집합) $S$가 쌍곡 넓이를 갖고 그 값이 $0$인 것은 정확히 모든 자연수 $n$에서 $\varpi^{-1}(S \cap \operatorname{Box}_n)$의 부피가 $0$일 때이다. $\emptyset$, $\mathfrak{H}$의 유한 부분집합, 쌍곡 직선, 쌍곡 직선의 부분집합 가운데 $\mathfrak{H}$에서 닫힌 것(특히 쌍곡 선분), 쌍곡원의 쌍곡 넓이는 모두 $0$이다.
5. (**그래프 사이와 그래프 위쪽**) $a < b$인 실수 $a$, $b$와 연속함수 $g : [a, b] \to \mathbb{R}$가 $[a, b]$의 모든 $x$에서 $0 \le g(x)$를 만족한다고 하고
   $$
   \begin{aligned}
   S_g = \{z \in \mathfrak{H} :\ &a \le \operatorname{Re} z \le b, \\
   &g(\operatorname{Re} z) \le \operatorname{Im} z\}
   \end{aligned}
   $$
   로 두자. $S_g$는 $\mathfrak{H}$에서 닫힌집합이다.
   - (i) $h : [a, b] \to \mathbb{R}$가 연속함수이고 모든 $x$에서 $0 < g(x) \le h(x)$이면, $\operatorname{Im} z \le h(\operatorname{Re} z)$인 $S_g$의 점 $z$ 전체의 집합은 콤팩트이고 쌍곡 넓이를 가지며 그 값은
     $$
     \int_a^b \Bigl(\frac{1}{g(x)} - \frac{1}{h(x)}\Bigr)dx
     $$
     이다.
   - (ii) 모든 $x$에서 $0 < g(x)$이면 $S_g$는 쌍곡 넓이를 갖고
     $$
     \operatorname{area}_{\mathfrak{H}}(S_g) = \int_a^b \frac{1}{g(x)}\,dx
     $$
     이다.
   - (iii) 자연수 $n$에 대하여 $x$에서의 값이 $g(x)$와 $\frac{1}{n}$ 가운데 큰 것(같으면 그 값)인 함수를 $g_n$이라 하자. $S_g$가 쌍곡 넓이를 갖는 것은 정확히 수열 $\bigl(\int_a^b \frac{1}{g_n(x)}\,dx\bigr)$이 위로 유계일 때이고, 이때 이 수열은 $\operatorname{area}_{\mathfrak{H}}(S_g)$로 수렴한다.
   - (iv) $a < x < b$인 모든 $x$에서 $0 < g(x)$이고, 연속함수 $F : [a, b] \to \mathbb{R}$가 그런 모든 $x$에서 미분가능하고 $F'(x) = \dfrac{1}{g(x)}$이라 하자. 그러면 $S_g$는 쌍곡 넓이를 갖고 $\operatorname{area}_{\mathfrak{H}}(S_g) = F(b) - F(a)$이다. $g(a)$나 $g(b)$가 $0$이어도 된다.
6. (갖지 않는 집합) $a < b$이면 세로 띠 $\{z \in \mathfrak{H} : a \le \operatorname{Re} z \le b\}$는 쌍곡 넓이를 갖지 않는다. $\mathfrak{H}$도 쌍곡 넓이를 갖지 않는다.
:::

:::english
We use the bijection $\varpi : \mathbb{R}^2 \to \mathbb{C}$, $\varpi(x) = x_1 + x_2i$. The upper half-plane is $\mathfrak{H}$. Whether a subset of $\mathfrak{H}$ is closed in $\mathfrak{H}$, or compact, does not depend on whether the hyperbolic distance or the distance of $\mathbb{C}$ is used. Jordan measurable sets, sets of content zero, and integrals over Jordan measurable sets are those of their entries. That $A \subseteq \mathbb{C}$ has an area means that $\varpi^{-1}(A)$ is Jordan measurable; in this entry we say that $A$ **has a Euclidean area**. Its value is $\mathsf{a}(A) = \operatorname{vol}(\varpi^{-1}(A))$.

**Measuring rectangles.** For a natural number $n$ put
$$
\begin{aligned}
\operatorname{Box}_n = \{z \in \mathbb{C} :\ &|\operatorname{Re} z| \le n, \\
&\tfrac{1}{n} \le \operatorname{Im} z \le n\}.
\end{aligned}
$$
This is a compact subset of $\mathfrak{H}$ with a Euclidean area, and $\operatorname{Box}_n \subseteq \operatorname{Box}_{n+1}$. $\operatorname{Box}_1$ is a horizontal segment. Every compact subset of $\mathfrak{H}$ is contained in some $\operatorname{Box}_m$ (see the proof).

**The value of a compact piece.** If $K$ is a compact subset of $\mathfrak{H}$ with a Euclidean area, the function whose value at $x$ is $1/x_2^2$ is Riemann integrable on $\varpi^{-1}(K)$ (see the proof). We write its integral as
$$
I_{\mathfrak{H}}(K) = \int_{\varpi^{-1}(K)} \frac{1}{x_2^2}\,dx.
$$
This symbol is local to this entry.

**Hyperbolic area.** If $S \subseteq \mathfrak{H}$ is closed in $\mathfrak{H}$, every $S \cap \operatorname{Box}_n$ is compact. We say that $S$ **has a hyperbolic area** if and only if both of the following hold.

- (a) For every natural number $n$, $S \cap \operatorname{Box}_n$ has a Euclidean area.
- (b) There is a real number $\beta$ with $I_{\mathfrak{H}}(S \cap \operatorname{Box}_n) \le \beta$ for every natural number $n$.

The real number
$$
\begin{aligned}
&\operatorname{area}_{\mathfrak{H}}(S) \\
&\ = \sup\{I_{\mathfrak{H}}(S \cap \operatorname{Box}_n) : n \in \mathbb{N}\}
\end{aligned}
$$
is then called the **hyperbolic area** of $S$. If $S$ is not closed in $\mathfrak{H}$, or if one of (a), (b) fails, we do not write $\operatorname{area}_{\mathfrak{H}}(S)$.

The following hold. Below, $S$ is a subset of $\mathfrak{H}$ closed in $\mathfrak{H}$.

1. (Monotonicity and limit) If $K \subseteq K'$ are compact subsets of $\mathfrak{H}$, both with a Euclidean area, then $0 \le I_{\mathfrak{H}}(K) \le I_{\mathfrak{H}}(K')$. If $0 < m \le M$ and $m \le \operatorname{Im} z \le M$ at every point $z$ of $K$, then $\mathsf{a}(K)/M^2 \le I_{\mathfrak{H}}(K) \le \mathsf{a}(K)/m^2$. If $S$ has a hyperbolic area, the sequence $\bigl(I_{\mathfrak{H}}(S \cap \operatorname{Box}_n)\bigr)$ is increasing, $0 \le \operatorname{area}_{\mathfrak{H}}(S)$, and
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}(S) \\
   &\ = \lim_{n \to \infty} I_{\mathfrak{H}}(S \cap \operatorname{Box}_n).
   \end{aligned}
   $$
2. (**Compact sets**) Let $K$ be a compact subset of $\mathfrak{H}$. $K$ has a hyperbolic area if and only if it has a Euclidean area, and then
   $$
   \operatorname{area}_{\mathfrak{H}}(K) = \int_{\varpi^{-1}(K)} \frac{1}{x_2^2}\,dx.
   $$
3. (Measuring with other compact sets)
   - (i) If $S$ has a hyperbolic area and $P$ is a compact subset of $\mathfrak{H}$ with a Euclidean area, then $S \cap P$ has a hyperbolic area and $\operatorname{area}_{\mathfrak{H}}(S \cap P) \le \operatorname{area}_{\mathfrak{H}}(S)$.
   - (ii) Conversely, let $\beta$ be a real number, and suppose that for every natural number $n$ there is a compact subset $P$ of $\mathfrak{H}$ with $\operatorname{Box}_n \subseteq P$ such that $S \cap P$ has a hyperbolic area and $\operatorname{area}_{\mathfrak{H}}(S \cap P) \le \beta$. Then $S$ has a hyperbolic area and $\operatorname{area}_{\mathfrak{H}}(S) \le \beta$.
4. (Sets of hyperbolic area $0$) $S$ has a hyperbolic area equal to $0$ if and only if $\varpi^{-1}(S \cap \operatorname{Box}_n)$ has content $0$ for every natural number $n$. The hyperbolic area of $\emptyset$, of a finite subset of $\mathfrak{H}$, of a hyperbolic line, of a subset of a hyperbolic line that is closed in $\mathfrak{H}$ (in particular a hyperbolic segment), and of a hyperbolic circle is $0$.
5. (**Between graphs and above a graph**) Let $a < b$ be real numbers, let $g : [a, b] \to \mathbb{R}$ be continuous with $0 \le g(x)$ for every $x \in [a, b]$, and put
   $$
   \begin{aligned}
   S_g = \{z \in \mathfrak{H} :\ &a \le \operatorname{Re} z \le b, \\
   &g(\operatorname{Re} z) \le \operatorname{Im} z\}.
   \end{aligned}
   $$
   $S_g$ is closed in $\mathfrak{H}$.
   - (i) If $h : [a, b] \to \mathbb{R}$ is continuous and $0 < g(x) \le h(x)$ for every $x$, the set of all points $z$ of $S_g$ with $\operatorname{Im} z \le h(\operatorname{Re} z)$ is compact and has a hyperbolic area, equal to
     $$
     \int_a^b \Bigl(\frac{1}{g(x)} - \frac{1}{h(x)}\Bigr)dx.
     $$
   - (ii) If $0 < g(x)$ for every $x$, then $S_g$ has a hyperbolic area and
     $$
     \operatorname{area}_{\mathfrak{H}}(S_g) = \int_a^b \frac{1}{g(x)}\,dx.
     $$
   - (iii) For a natural number $n$ let $g_n$ be the function whose value at $x$ is the larger of $g(x)$ and $\frac{1}{n}$ (their common value if they are equal). $S_g$ has a hyperbolic area if and only if the sequence $\bigl(\int_a^b \frac{1}{g_n(x)}\,dx\bigr)$ is bounded above, and then this sequence converges to $\operatorname{area}_{\mathfrak{H}}(S_g)$.
   - (iv) Suppose $0 < g(x)$ for every $x$ with $a < x < b$, and that a continuous function $F : [a, b] \to \mathbb{R}$ is differentiable at every such $x$ with $F'(x) = \dfrac{1}{g(x)}$. Then $S_g$ has a hyperbolic area and $\operatorname{area}_{\mathfrak{H}}(S_g) = F(b) - F(a)$. Here $g(a)$ or $g(b)$ may be $0$.
6. (Sets without a hyperbolic area) If $a < b$, the vertical strip $\{z \in \mathfrak{H} : a \le \operatorname{Re} z \le b\}$ has no hyperbolic area. Neither does $\mathfrak{H}$.
:::

## 직관

높이가 $y$인 곳에서 유클리드 길이가 $\varepsilon$인 짧은 걸음의 쌍곡 길이는 거의 $\varepsilon/y$였습니다. 가로도 세로도 그렇게 재므로, 한 변이 $\varepsilon$인 작은 정사각형의 쌍곡 넓이는 거의 $(\varepsilon/y)^2 = \varepsilon^2/y^2$이어야 합니다. 유클리드 넓이에 $1/y^2$을 곱해 더한 것, 곧 $1/y^2$의 적분이 쌍곡 넓이입니다.

콤팩트 집합은 실수축에서 떨어져 있고 끝없이 뻗지도 않으므로 이 적분을 바로 할 수 있습니다. 그런데 이 강의가 재고 싶은 집합 가운데에는 위로 끝없이 뻗거나 실수축에 한없이 다가가는 것이 있습니다. 그래서 직사각형 $\operatorname{Box}_n$으로 잘라 재고 $n$을 키웁니다. 조각의 값은 늘기만 하므로, 끝없이 커지지 않는다면 상한이 정해집니다.

위로 뻗은 집합의 넓이가 유한할 수 있는 까닭은 $1/y^2$이 빠르게 작아지기 때문입니다. 높이 $g$에서 위로 끝까지 $1/y^2$을 더하면 $1/g$입니다. 그래서 그래프 위쪽의 넓이가 $1/g$의 적분이 됩니다.

## 성질의 증명

:::proof
"적분 (5)"처럼 쓴 것은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 번호이고, "적분의 성질 (8)"처럼 쓴 것은 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 번호이다.

**$\operatorname{Box}_n$에 관한 말.** [[upper-half-plane|상반평면]]의 (5)에 의해 $\operatorname{Box}_n$은 콤팩트이고 $\mathfrak{H}$의 부분집합이다. $\varpi^{-1}(\operatorname{Box}_n)$은 $|x_1| \le n$이고 $1/n \le x_2 \le n$인 $x$ 전체의 닫힌 상자이므로($n = 1$이면 $x_2 = 1$이어서 퇴화한 상자이다) 조르당 가측 집합과 부피의 (4)에 의해 조르당 가측이다. $n \le n + 1$이고 $1/(n+1) \le 1/n$이므로 $\operatorname{Box}_n \subseteq \operatorname{Box}_{n+1}$이다. $K$가 $\mathfrak{H}$의 콤팩트 부분집합이면 상반평면의 (6)에 의해 모든 $z \in K$에서 $y_0 \le \operatorname{Im} z$이고 $|z| \le R$인 $y_0 > 0$과 $R \ge 1$이 있다. [[archimedean-property|아르키메데스 성질]]에 의해 $R \le m$이고 $1/y_0 \le m$인 자연수 $m$이 있고, $|\operatorname{Re} z| \le |z| \le m$, $1/m \le \operatorname{Im} z \le |z| \le m$이므로 $K \subseteq \operatorname{Box}_m$이다.

**적분가능하다는 말.** $K$가 $\mathfrak{H}$의 콤팩트 부분집합이고 유클리드 넓이가 있다고 하자. $K \subseteq \operatorname{Box}_m$이면 $\varpi^{-1}(K)$에서 $1/x_2^2 \le m^2$이므로, $x$에서의 값이 $1/x_2^2$인 함수는 조르당 가측 집합 $\varpi^{-1}(K)$ 위에서 유계이고 연속이다. 적분 (5)에 의해 리만 적분가능하다.

**$S \cap \operatorname{Box}_n$이 콤팩트라는 말.** [[subspace-topology|부분공간 위상]]의 (2)에 의해 $S = F \cap \mathfrak{H}$인 $\mathbb{C}$의 닫힌집합 $F$가 있고 $S \cap \operatorname{Box}_n = F \cap \operatorname{Box}_n$이다. 이것은 $\mathbb{C}$에서 닫혀 있고 유계이므로 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]에 의해 콤팩트이다. 같은 까닭으로 $P$가 $\mathfrak{H}$의 콤팩트 부분집합이면 $S \cap P$는 콤팩트이다.

**1의 증명.** $1/x_2^2$은 양수이므로 첫 부등식은 적분의 성질 (2)와 (8)이다. 둘째 부등식은 $1/M^2 \le 1/x_2^2 \le 1/m^2$에 적분의 성질 (2)의 어림을 쓴 것이다. $S \cap \operatorname{Box}_n \subseteq S \cap \operatorname{Box}_{n+1}$이므로 수열은 단조증가이고, 항이 모두 $0$ 이상이므로 상한도 $0$ 이상이다. 극한이 상한과 같다는 것은 [[monotone-convergence-theorem|단조수렴정리]]의 (1)이다.

**2의 증명.** $K \subseteq \operatorname{Box}_m$인 $m$을 잡자. $K$가 쌍곡 넓이를 가지면 (가)에 의해 $K = K \cap \operatorname{Box}_m$의 유클리드 넓이가 있다. 거꾸로 $K$의 유클리드 넓이가 있다고 하자. $K$는 $\mathfrak{H}$에서 닫혀 있고, [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 모든 $K \cap \operatorname{Box}_n$의 유클리드 넓이가 있다. (1)에 의해 $I_{\mathfrak{H}}(K \cap \operatorname{Box}_n) \le I_{\mathfrak{H}}(K)$이고 $n = m$이면 등호가 성립하므로, $K$는 쌍곡 넓이를 갖고 그 값은 $I_{\mathfrak{H}}(K)$이다. 이제부터 이런 $K$의 $I_{\mathfrak{H}}(K)$를 $\operatorname{area}_{\mathfrak{H}}(K)$로 써도 된다.

**3의 증명.** (i) $P \subseteq \operatorname{Box}_m$인 $m$을 잡으면 $S \cap P = (S \cap \operatorname{Box}_m) \cap P$이다. 두 집합의 유클리드 넓이가 있으므로 교집합도 그렇고, (1)과 (2)에 의해
$$
\begin{aligned}
\operatorname{area}_{\mathfrak{H}}(S \cap P) &\le I_{\mathfrak{H}}(S \cap \operatorname{Box}_m) \\
&\le \operatorname{area}_{\mathfrak{H}}(S)
\end{aligned}
$$
이다. (ii) $n$을 자연수라 하고 $P$를 가정의 집합이라 하자. $S \cap \operatorname{Box}_n = (S \cap P) \cap \operatorname{Box}_n$이고 $S \cap P$는 콤팩트이면서 쌍곡 넓이를 가지므로, (2)에 의해 $S \cap P$의 유클리드 넓이가 있고 $S \cap \operatorname{Box}_n$의 유클리드 넓이도 있다. (1)에 의해 $I_{\mathfrak{H}}(S \cap \operatorname{Box}_n) \le \operatorname{area}_{\mathfrak{H}}(S \cap P) \le \beta$이다. $n$은 임의였으므로 결론이 나온다.

**4의 증명.** 모든 $n$에서 $\varpi^{-1}(S \cap \operatorname{Box}_n)$의 부피가 $0$이면 조르당 가측 집합과 부피의 (3)에 의해 (가)가 성립하고, 적분 (3)에 의해 모든 $I_{\mathfrak{H}}(S \cap \operatorname{Box}_n)$이 $0$이다. 그러므로 쌍곡 넓이는 $0$이다. 거꾸로 쌍곡 넓이가 $0$이면 모든 $n$에서 $I_{\mathfrak{H}}(S \cap \operatorname{Box}_n) \le 0$이고, (1)에 의해 $\mathsf{a}(S \cap \operatorname{Box}_n)/n^2 \le 0$이므로 $\mathsf{a}(S \cap \operatorname{Box}_n) = 0$이다. 같은 (3)에 의해 $\varpi^{-1}(S \cap \operatorname{Box}_n)$의 부피가 $0$이다.

예로 든 집합을 보자. $\emptyset$과 유한집합의 부피는 $0$이다(부피가 0 인 집합의 (1)). 쌍곡 직선 $L$은 $\mathfrak{H}$에서 닫힌집합이고 $\{z \in \mathfrak{H} : \operatorname{Re} z = x_0\}$ 꼴이거나 $\{z \in \mathfrak{H} : |z - m| = R\}$ 꼴이다([[hyperbolic-line|쌍곡 직선]]의 (1)). 앞의 경우에 $\varpi^{-1}(L \cap \operatorname{Box}_n)$은 $x_1 = x_0$이고 $1/n \le x_2 \le n$인 퇴화한 닫힌 상자에 포함되고, 뒤의 경우에는 한 원에 포함된다. 퇴화한 상자와 원의 부피는 $0$이고(부피가 0 인 집합의 (1), [[area-of-a-disc|원판의 넓이]]의 (2)) 부피가 $0$인 집합의 부분집합의 부피도 $0$이다. 따라서 $L$과, $\mathfrak{H}$에서 닫힌 $L$의 부분집합의 쌍곡 넓이는 $0$이다. 쌍곡 선분은 어떤 쌍곡 직선의 콤팩트 부분집합이므로([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (2), 끝점이 같으면 한 점이다) 여기에 든다. 쌍곡원은 콤팩트인 닫힌 쌍곡 원판의 닫힌 부분집합이고 유클리드 원이므로(쌍곡원과 쌍곡 거리의 위상의 (1)과 (4)) 같은 까닭으로 $0$이다.

**5의 증명.** $z$에서의 값이 $\operatorname{Re} z$와 $\operatorname{Im} z$인 함수는 연속이고, $g$를 $x \le a$에서 $g(a)$, $x \ge b$에서 $g(b)$로 늘인 함수도 연속이다. $S_g$는 이 함수들의 부등식으로 정한 집합이므로 $\mathfrak{H}$에서 닫혀 있다.

(i) 이 집합을 $K$라 하면 $\varpi^{-1}(K)$는 $a \le x_1 \le b$이고 $g(x_1) \le x_2 \le h(x_1)$인 $x$ 전체의 집합이다. $g$는 양의 최솟값을 가지므로([[extreme-value-theorem|최대·최소 정리]]) $x$에서의 값이 $1/x_2^2$인 함수는 이 위에서 연속이고, $K$는 $\mathfrak{H}$의 부분집합이다. [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)에 의해 $\varpi^{-1}(K)$는 콤팩트이고 조르당 가측이며, $g(s) < h(s)$인 $s$에서
$$
\int_{g(s)}^{h(s)} \frac{1}{t^2}\,dt = \frac{1}{g(s)} - \frac{1}{h(s)}
$$
이다. $g(s) = h(s)$이면 오른쪽은 $0$이다. 같은 번호에 의해 $I_{\mathfrak{H}}(K)$는 이 값을 $a$에서 $b$까지 적분한 것이고, (2)에 의해 이것이 쌍곡 넓이이다.

(iii) $g_n(x)$는 $\tfrac{1}{2}\bigl(g(x) + \tfrac{1}{n} + |g(x) - \tfrac{1}{n}|\bigr)$이므로 $g_n$은 연속이고 $0 < g_n$이다. $g_{n+1} \le g_n$이므로 $J_n = \int_a^b \frac{1}{g_n(x)}\,dx$로 둔 수열은 단조증가이다. $|a|$, $|b|$와 $g$의 최댓값보다 작지 않은 자연수 $N$을 잡자. $n \ge N$이면 $g_n \le n$이고
$$
\begin{aligned}
&S_g \cap \operatorname{Box}_n = \{z \in \mathbb{C} : \\
&\quad a \le \operatorname{Re} z \le b, \\
&\quad g_n(\operatorname{Re} z) \le \operatorname{Im} z \le n\}
\end{aligned}
$$
이므로 (i)에 의해 $S_g \cap \operatorname{Box}_n$의 유클리드 넓이가 있고
$$
I_{\mathfrak{H}}(S_g \cap \operatorname{Box}_n) = J_n - \frac{b - a}{n}
$$
이다. 이 등식을 "조각의 등식"이라 부르자. $n < N$이면 $S_g \cap \operatorname{Box}_n = (S_g \cap \operatorname{Box}_N) \cap \operatorname{Box}_n$이므로 역시 유클리드 넓이가 있다. 곧 (가)는 언제나 성립한다. $0 \le (b - a)/n \le b - a$이므로 조각의 등식에 의해 (나)가 성립하는 것은 정확히 $(J_n)$이 위로 유계일 때이고, 그때 $(b - a)/n$이 $0$으로 수렴하므로 조각의 등식의 양변의 극한에서 $\operatorname{area}_{\mathfrak{H}}(S_g) = \lim_{n \to \infty} J_n$이다.

(ii) $g$의 최솟값은 양수이므로 $1/n$이 그보다 작은 모든 $n$에서 $g_n = g$이고 $J_n = \int_a^b \frac{1}{g(x)}\,dx$이다. (iii)이 결론을 준다.

(iv) $a < s < t < b$이면 $1/g$은 $[s, t]$에서 연속이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\int_s^t \frac{1}{g(x)}\,dx = F(t) - F(s)
$$
이다. 왼쪽은 양수이므로 $F(s) < F(t)$이고, $F$가 $a$와 $b$에서 연속이므로 $[a, b]$의 모든 $s \le t$에서 $F(s) \le F(t)$이다. $0 < \delta < (b - a)/2$라 하고 $s = a + \delta$, $t = b - \delta$로 두자. $1/g_n$은 $n$ 이하이고 $(a, b)$에서 $1/g$ 이하이므로 [[additivity-of-the-integral|적분의 구간 덧셈]]과 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해
$$
\begin{aligned}
J_n &\le 2n\delta + F(t) - F(s) \\
&\le 2n\delta + F(b) - F(a)
\end{aligned}
$$
이다. $\delta$는 얼마든지 작게 잡을 수 있으므로 $J_n \le F(b) - F(a)$이다. (iii)에 의해 $S_g$는 쌍곡 넓이를 갖고 그 값은 $F(b) - F(a)$ 이하이다. 거꾸로 $\delta$를 하나 정하면 $[s, t]$에서 $g$의 최솟값은 양수이므로, $1/n$이 그보다 작은 $n$에서는 $[s, t]$에서 $g_n = g$이고 위의 등식에 의해 $J_n \ge F(t) - F(s)$이다. 따라서 모든 $\delta$에서 쌍곡 넓이는 $F(b - \delta) - F(a + \delta)$ 이상이고, $F$가 연속이므로 $F(b) - F(a)$ 이상이다.

**6의 증명.** 세로 띠는 $g = 0$인 $S_g$이고 $g_n = 1/n$이므로 $J_n = n(b - a)$는 위로 유계가 아니다. (5)의 (iii)에 의해 쌍곡 넓이를 갖지 않는다. $\mathfrak{H}$가 쌍곡 넓이를 갖는다고 하자. $a = 0$, $b = 1$인 세로 띠를 $E$라 하면 $E \cap \operatorname{Box}_n$은 공집합이 아닌 닫힌 상자를 $\varpi$로 옮긴 것이어서 콤팩트이고 유클리드 넓이가 있다. $E \cap \operatorname{Box}_n = \mathfrak{H} \cap (E \cap \operatorname{Box}_n)$이므로 (3)의 (i)에 의해 모든 $n$에서 $I_{\mathfrak{H}}(E \cap \operatorname{Box}_n) \le \operatorname{area}_{\mathfrak{H}}(\mathfrak{H})$이다. 그러면 $E$가 (가)와 (나)를 만족하여 쌍곡 넓이를 갖게 되므로 앞의 말과 어긋난다.
:::

## 예시와 반례

:::example[위로 끝없이 뻗은 띠의 넓이]
$\{z \in \mathfrak{H} : |\operatorname{Re} z| \le \tfrac{1}{2},\ 1 \le \operatorname{Im} z\}$는 $g = 1$인 $S_g$이므로 (5)의 (ii)에 의해 쌍곡 넓이가 $1$입니다. 직사각형으로 잘라 보면 $n \ge 1$에서 조각의 값이 $1 - \tfrac{1}{n}$이고, $n$을 키우면 $1$로 다가갑니다. 아래쪽 끝을 $\operatorname{Im} z = \tfrac{1}{10}$으로 낮추면 넓이는 $10$이 됩니다. 두 집합은 모두 유계가 아니어서 유클리드 넓이가 없습니다.
:::

:::example[유클리드 넓이가 같은 두 정사각형]
$\{z : 0 \le \operatorname{Re} z \le 1,\ 1 \le \operatorname{Im} z \le 2\}$의 쌍곡 넓이는 (5)의 (i)에 의해 $1 - \tfrac{1}{2} = \tfrac{1}{2}$입니다. 이것을 위로 $2$만큼 옮긴 정사각형의 쌍곡 넓이는 $\tfrac{1}{3} - \tfrac{1}{4} = \tfrac{1}{12}$입니다. 두 배로 늘린 정사각형 $\{z : 0 \le \operatorname{Re} z \le 2,\ 2 \le \operatorname{Im} z \le 4\}$의 쌍곡 넓이는 $2\bigl(\tfrac{1}{2} - \tfrac{1}{4}\bigr) = \tfrac{1}{2}$로 처음과 같습니다.
:::

:::example[아래쪽 끝이 실수축에 닿는 두 집합]
$[0, 1]$에서 $g(x) = \sqrt{x}$이면 $F(x) = 2\sqrt{x}$로 (5)의 (iv)를 쓸 수 있고, $S_g$의 쌍곡 넓이는 $2$입니다. $g(x) = x$이면 $\int_0^1 \tfrac{1}{g_n(x)}\,dx = 1 + \ln n$이 위로 유계가 아니므로 (5)의 (iii)에 의해 $S_g$는 쌍곡 넓이를 갖지 않습니다. 두 집합은 모두 $0$에서 실수축에 한없이 다가가지만, 얼마나 가파르게 올라가는지가 다릅니다.
:::

:::counterexample[닫힌집합이지만 (가)가 깨지는 집합]
$[0, 1]$의 유리수를 $(q_j)_{j \ge 1}$로 늘어놓고, 가운데가 $q_j$이고 길이가 $4^{-j}$인 열린구간들의 합집합을 $U$라 합시다. $E = [0, 1] - U$는 닫힌집합이고, $\{x + yi : x \in E,\ 1 \le y \le 2\}$는 콤팩트입니다. $E$는 구간을 품지 않으므로 이 집합의 점은 모두 경계점입니다. 그런데 구간들의 길이의 합은 $\tfrac{1}{3}$이어서 $E$를 유한 개의 닫힌구간으로 덮으면 그 길이의 합은 $\tfrac{2}{3}$ 이상이고, 경계의 부피가 $0$이 아닙니다. 그래서 유클리드 넓이가 없고, (2)에 의해 쌍곡 넓이도 갖지 않습니다.
:::

## 확인 질문

:::check[$\operatorname{Box}_n$의 쌍곡 넓이는 얼마이고, $n$을 키우면 어떻게 되는가?]
(5)의 (i)을 $a = -n$, $b = n$, $g = \tfrac{1}{n}$, $h = n$으로 쓰면 $2n\bigl(n - \tfrac{1}{n}\bigr) = 2n^2 - 2$입니다. $n = 1$이면 가로 선분이어서 $0$이고, $n$을 키우면 끝없이 커집니다. $\mathfrak{H}$가 쌍곡 넓이를 갖지 않는다는 (6)과 맞습니다.
:::

:::check[쌍곡 넓이를 갖는 집합은 유클리드 넓이도 있는가?]
그럴 필요는 없습니다. 예시의 $\{z \in \mathfrak{H} : |\operatorname{Re} z| \le \tfrac{1}{2},\ 1 \le \operatorname{Im} z\}$는 쌍곡 넓이가 $1$이지만 유계가 아니어서 조르당 가측이 아닙니다. 콤팩트 집합에서는 (2)에 의해 두 넓이가 함께 있거나 함께 없습니다.
:::
