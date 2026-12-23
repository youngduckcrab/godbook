---
title: 노름공간
title_en: Normed Spaces
aliases: [노름, 노름의 조건, 동치인 노름, 노름공간의 급수, normed space, normed vector space, norm, equivalent norms]
kind: definition
field: functional-analysis
msc: ["46B20", "46A30"]
level: undergrad
summary: 실수체나 복소수체 위의 벡터공간의 벡터마다 크기를 재는 수인 노름을 세 조건으로 정의하고, 노름이 정하는 거리로 노름공간을 거리공간으로 본다. 연산과 노름의 연속, 부분공간과 그 폐포, 열린 공의 폐포, 두 노름공간의 곱, 급수의 수렴, 동치인 노름, 영공간의 경우를 증명한다.
requires: [set, subset, function, cartesian-product, recursion-theorem, mathematical-induction, order-properties-of-reals, absolute-value, triangle-inequality, limit-of-sum-and-product, series-and-partial-sums, sum-of-a-series, series-indexed-from-zero, field, vector-space-over-a-field, span-and-independence-over-a-field, finite-sums-in-a-ring, inner-product-space, norm-in-inner-product-space, triangle-inequality-for-norm, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, complex-series, complex-inner-product-space, norm-in-complex-inner-product-space, triangle-inequality-in-complex-inner-product-space, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, topology-examples, closed-set, interior-and-closure, closure-in-a-metric-space, compact-metric-closed-and-bounded, sequence-in-a-space, limit-unique-in-hausdorff, metric-space-is-hausdorff, convergence-in-metric-spaces, cauchy-sequence-in-metric-space, cauchy-subsequence-and-limit, lipschitz-map, euclidean-metric-on-rn]
sources:
  - ref: arcozzi-functional-analysis
    loc: "1.1.1 Normed linear spaces, 정의와 조건 (i)–(iii), 거리의 성질 (iv), (v) (pp.1–2); Exercise 1.1 (p.2); 2.1.1 Definition and basic properties, Proposition 2.1 (p.40)"
    checked: original
    note: "출처는 ℂ(또는 ℝ) 위의 벡터공간에서 [0, ∞) 로 가는 함수로 노름을 정하고, 조건을 이 항목의 (i)의 뒷부분, (ii), (iii)과 같은 꼴로 적는다. 0 이상이라는 조건은 공역에 들어 있다. 거리 d(x, y) := ∥x − y∥ 와 그 평행이동·스칼라배의 성질((iv), (v))은 이 항목의 (2)의 (i), (ii)이다. Exercise 1.1 은 벡터공간 위의 거리가 (iv), (v)를 만족하면 d(x, 0) 이 노름이고 그 노름이 d 를 정한다는 문제이다. 반례 '영공간이 아닌 벡터공간 위의 이산 거리'는 (iv)가 깨지는 거리이다. Proposition 2.1 은 내적이 정하는 ∥·∥ 가 노름이라는 것이다((4))."
  - ref: lebl-basic-analysis-2
    loc: "8.2.1 Norms, Definition 8.2.1 과 그 뒤 문단 (p.20); 8.2.4 Exercises, Exercise 8.2.1 (p.31); Exercise 8.2.3, Exercise 8.2.4 (p.31)"
    checked: original
    note: "실벡터공간 위의 노름을 이 항목과 같은 세 조건으로 정한다. 노름이 거리를 정한다는 것은 연습문제 8.2.1 로 돌린다. (2)의 (i)이 그 내용이다. 연습문제 8.2.3 과 8.2.4 는 ℝⁿ 의 max 노름과 1-노름이 노름임을 보이고 단위 공을 구하는 문제이고, 예시 '좌표가 둘인 공간의 두 노름'이 이 두 노름을 좌표가 둘일 때 쓴다."
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 1절, 1.5 Norm. Normed spaces (pp.123–124)"
    checked: original
    note: "출처는 노름의 성질을 1–4 의 네 조건으로 나누어 적고 노름이 주어진 벡터공간을 normed space 라 부르며, 내적공간이 노름공간이라는 것((4)의 (ii), (iii))을 적는다. 예시 '좌표가 둘인 공간의 두 노름'의 두 노름은 출처의 p = ∞ 와 p = 1 인 노름과 같다."
  - ref: trench-real-analysis
    loc: "8.1 Introduction to Metric Spaces, Definition 8.1.3, Theorem 8.1.4 와 증명, Theorem 8.1.5 와 증명, trench_real_analysis.tex:36615–36694; 8.3 Continuous Functions on Metric Spaces, Example 8.3.1, tex:38820–38831"
    checked: original
    note: "실벡터공간 위의 노름, 노름이 정하는 거리, 두 노름의 차의 절댓값이 차의 노름 이하라는 부등식을 차례로 적고 증명하며, Example 8.3.1 은 그 부등식으로 노름이 연속임을 얻는다. (1), (2)와 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
체 $\mathbb{R}$와 $\mathbb{C}$는 [[field|체]]와 [[complex-field|복소수체]]의 것이고, 실수를 복소수로 옮기는 함수 $\iota$도 복소수체의 것이다. 벡터공간, 영벡터 $0_X$, 스칼라배는 [[vector-space-over-a-field|체 위의 벡터공간]], 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 유한 합의 기호는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 거리공간은 [[metric-space|거리공간]], 열린 공 $B(x, r)$와 닫힌 공 $C(x, r)$는 [[open-ball|열린 공]]의 것이며, 거리공간에는 늘 거리위상([[topology-examples|위상의 예]])을 준다.

**스칼라의 약속.** $\mathbb{K}$는 $\mathbb{R}$이거나 $\mathbb{C}$이다. $\alpha \in \mathbb{K}$의 절댓값 $|\alpha|$는 $\mathbb{K} = \mathbb{R}$이면 [[absolute-value|실수의 절댓값]], $\mathbb{K} = \mathbb{C}$이면 [[modulus-of-complex-number|복소수의 절댓값]]이다. $\overline{\alpha}$는 $\mathbb{K} = \mathbb{C}$이면 [[complex-conjugate|켤레복소수]]이고 $\mathbb{K} = \mathbb{R}$이면 $\alpha$ 자신이다. $\operatorname{Re} \alpha$는 $\mathbb{K} = \mathbb{R}$이면 $\alpha$ 자신이다. $\mathbb{K}$의 원소가 와야 할 자리에 쓴 실수 $t$는 $\mathbb{K} = \mathbb{C}$이면 $\iota(t)$를 뜻한다. **$\mathbb{K}$ 위의 내적공간**은 $\mathbb{K} = \mathbb{R}$이면 [[inner-product-space|내적공간]], $\mathbb{K} = \mathbb{C}$이면 [[complex-inner-product-space|복소 내적공간]]이다. 두 경우 모두 내적은 첫째 자리에 대하여 선형이다.

**노름.** $X$가 $\mathbb{K}$ 위의 벡터공간이라 하자. [[function|함수]] $\lVert \cdot \rVert_X : X \to \mathbb{R}$가 $X$ 위의 **노름**(norm)인 것은 정확히 다음 세 조건이 모두 성립할 때이다. 이 셋을 **노름의 조건** (i)–(iii)이라 부른다. $x$, $y$는 $X$의 임의의 원소이고 $\alpha$는 $\mathbb{K}$의 임의의 원소이다.

- (i) $0 \le \lVert x \rVert_X$이고, $\lVert x \rVert_X = 0$인 것은 정확히 $x = 0_X$일 때이다.
- (ii) (동차성) $\lVert \alpha x \rVert_X = |\alpha|\, \lVert x \rVert_X$이다.
- (iii) (삼각부등식) $\lVert x + y \rVert_X \le \lVert x \rVert_X + \lVert y \rVert_X$이다.

벡터공간 $X$와 $X$ 위의 노름의 순서쌍을 $\mathbb{K}$ 위의 **노름공간**(normed space)이라 한다. 노름이 문맥에서 분명하면 "노름공간 $X$"라고 줄여 말한다. 일반 노름공간의 노름에는 늘 아래첨자를 붙이고, 아래첨자가 없는 $\lVert x \rVert$는 $\mathbb{K}$ 위의 내적공간에서 내적이 정하는 노름에만 쓴다. $\lVert x \rVert_X = 1$인 $x \in X$를 $X$의 **단위벡터**(unit vector)라 한다.

**노름의 거리.** 노름공간 $X$에서 $d_X(x, y) = \lVert x - y \rVert_X$로 정한 함수 $d_X : X \times X \to \mathbb{R}$를 **노름이 정하는 거리**라 한다. 아래 (2)에 의해 $(X, d_X)$는 거리공간이다. 노름공간을 거리공간이나 위상공간이라 하면 이 거리와 그 거리위상을 준 것이고, 열린 공, 닫힌 공, 수렴, 코시 수열, 유계, 폐포는 모두 이 거리로 말한다.

**급수.** $m$이 $0$ 이상인 정수이고 $n \ge m$인 정수 $n$마다 노름공간 $X$의 원소 $x_n$이 정해져 있다고 하자. 자연수 $N$마다 $S_N = \sum_{n=m}^{m+N-1} x_n$으로 정한 $X$의 [[sequence-in-a-space|수열]] $(S_N)$을 이 항들의 **부분합 수열**이라 한다. $(S_N)$이 $s \in X$로 수렴할 때 항 $x_n$의 **급수가 $s$로 수렴한다**고 하고, $s$를 그 급수의 **합**이라 하며
$$
\sum_{n=m}^{\infty} x_n = s
$$
로 쓴다. $(S_N)$이 수렴하지 않으면 이 기호를 쓰지 않는다. 거리공간에서 극한은 하나뿐이므로([[metric-space-is-hausdorff|거리공간은 하우스도르프 공간]]이다) 합은 하나로 정해진다.

**동치인 노름.** $\mathbb{K}$ 위의 벡터공간 $X$ 위의 두 노름 $\lVert \cdot \rVert_a$, $\lVert \cdot \rVert_b$가 **동치**(equivalent)인 것은 정확히 양의 실수 $c$, $c'$이 있어 모든 $x \in X$에서 $\lVert x \rVert_b \le c\, \lVert x \rVert_a$이고 $\lVert x \rVert_a \le c'\, \lVert x \rVert_b$일 때이다.

다음이 성립한다. 따로 밝히지 않으면 $X$는 $\mathbb{K}$ 위의 노름공간이고 $x$, $y$, $z$는 $X$의 원소, $\alpha$, $\beta$는 $\mathbb{K}$의 원소, $r$은 양의 실수이다.

1. (기본 계산)
   - (i) $\lVert 0_X \rVert_X = 0$, $\lVert -x \rVert_X = \lVert x \rVert_X$, $\lVert x - y \rVert_X = \lVert y - x \rVert_X$이고 $\lVert x - y \rVert_X \le \lVert x \rVert_X + \lVert y \rVert_X$이다.
   - (ii) (역삼각부등식) $\bigl|\lVert x \rVert_X - \lVert y \rVert_X\bigr| \le \lVert x - y \rVert_X$이다.
   - (iii) (유한 합) $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n$이 $X$의 원소의 열이면 $\bigl\lVert \sum_{k=1}^{n} x_k \bigr\rVert_X \le \sum_{k=1}^{n} \lVert x_k \rVert_X$이다.
   - (iv) (정규화) $x \ne 0_X$이면 $\lVert x \rVert_X^{-1} x$는 단위벡터이다.
2. (거리)
   - (i) $(X, d_X)$는 거리공간이고 $d_X(x, 0_X) = \lVert x \rVert_X$이다.
   - (ii) $d_X(x + z, y + z) = d_X(x, y)$이고 $d_X(\alpha x, \alpha y) = |\alpha|\, d_X(x, y)$이다.
   - (iii) (공) $y \in B(x, r)$인 것은 정확히 $y = x + ru$인 $u \in B(0_X, 1)$이 있을 때이고, $y \in C(x, r)$인 것은 정확히 $y = x + ru$인 $u \in C(0_X, 1)$이 있을 때이다.
   - (iv) (유계) $X$의 [[subset|부분집합]] $S$가 유계인 것은 정확히 모든 $x \in S$에서 $\lVert x \rVert_X \le M$인 실수 $M$이 있을 때이다.
3. (연산과 노름의 연속)
   - (i) $x', y' \in X$이고 $\alpha' \in \mathbb{K}$이면 $\lVert (x + y) - (x' + y') \rVert_X \le \lVert x - x' \rVert_X + \lVert y - y' \rVert_X$이고 $\lVert \alpha x - \alpha' x' \rVert_X \le |\alpha|\, \lVert x - x' \rVert_X + |\alpha - \alpha'|\, \lVert x' \rVert_X$이다.
   - (ii) $X$의 수열 $(x_n)$, $(y_n)$이 각각 $x$, $y$로 수렴하고 $\mathbb{K}$의 수열 $(\alpha_n)$이 $\alpha$로 수렴하면, $(x_n + y_n)$은 $x + y$로, $(\alpha_n x_n)$은 $\alpha x$로, 실수열 $(\lVert x_n \rVert_X)$은 $\lVert x \rVert_X$로 수렴한다.
   - (iii) $x$를 $\lVert x \rVert_X$로 보내는 사상 $X \to \mathbb{R}$는 [[lipschitz-map|1-립시츠]]이고, $x$를 $\alpha x + z$로 보내는 사상 $X \to X$는 $|\alpha|$-립시츠이다. 따라서 두 사상은 연속이다.
4. (스칼라와 내적공간)
   - (i) $\mathbb{K}$는 절댓값 $|\cdot|$을 노름으로 하는 $\mathbb{K}$ 위의 노름공간이고, 노름이 정하는 거리는 $\mathbb{R}$의 보통 거리, $\mathbb{C}$의 [[complex-plane-as-metric-space|복소평면의 거리]]이다.
   - (ii) $\mathbb{K}$ 위의 내적공간 $V$에서 내적이 정하는 노름 $\lVert \cdot \rVert$는 $V$ 위의 노름이다. $\mathbb{K}$ 위의 내적공간은 늘 이 노름을 준 노름공간으로 본다.
   - (iii) 자연수 $n$에 대하여 표준내적을 준 $\mathbb{R}^n$의 노름이 정하는 거리는 [[euclidean-metric-on-rn|유클리드 거리]]이다.
5. (부분공간) $W$가 $X$의 부분공간이라 하자.
   - (i) 노름을 $W$로 제한한 함수는 $W$ 위의 노름이고, 그것이 정하는 거리는 $d_X$의 부분공간 거리이다. 부분공간은 늘 이 노름을 준 노름공간으로 본다.
   - (ii) 폐포 $\overline{W}$는 $X$의 부분공간이다.
   - (iii) $W$가 $X$의 어떤 열린 공 $B(x, r)$를 포함하면 $W = X$이다.
6. (공의 폐포) $\overline{B(x, r)} = C(x, r)$이다.
7. (곱) $X$와 $Y$가 $\mathbb{K}$ 위의 노름공간이라 하자. 곱집합 $X \times Y$는 $(x, y) + (x', y') = (x + x', y + y')$, $\alpha (x, y) = (\alpha x, \alpha y)$로 $\mathbb{K}$ 위의 벡터공간이고 영벡터는 $(0_X, 0_Y)$이다. 또
   $$
   \begin{aligned}
   &\lVert (x, y) \rVert_{X \times Y} \\
   &\quad = \max\{\lVert x \rVert_X,\ \lVert y \rVert_Y\}
   \end{aligned}
   $$
   는 $X \times Y$ 위의 노름이고, 그것이 정하는 거리는 [[metric-space-examples|최대 거리]] $d_{\max}$이다. $X \times Y$를 노름공간이라 하면 이 노름을 준 것이다.
8. (급수) $m$은 $0$ 이상인 정수이고 $x_n$, $y_n$은 $n \ge m$에서 정해진 $X$의 원소이다.
   - (i) $x_n$의 급수가 $s$로, $y_n$의 급수가 $t$로 수렴하면 $x_n + y_n$의 급수는 $s + t$로, $\alpha x_n$의 급수는 $\alpha s$로 수렴한다.
   - (ii) $x_n$의 급수가 수렴하면 $N$번째 항이 $\lVert x_{m+N-1} \rVert_X$인 실수열은 $0$으로 수렴한다.
   - (iii) $m < l$인 정수 $l$에 대하여, $n \ge m$에서 정해진 $x_n$의 급수가 수렴하는 것은 정확히 $n \ge l$에서 정해진 $x_n$의 급수가 수렴할 때이고, 이때 $\sum_{n=m}^{\infty} x_n = \sum_{n=m}^{l-1} x_n + \sum_{n=l}^{\infty} x_n$이다.
   - (iv) $X = \mathbb{R}$이면 급수의 수렴과 합은 [[sum-of-a-series|실수 항의 급수]]의 것($m = 0$이면 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것)과 같고, $X = \mathbb{C}$이면 [[complex-series|복소 급수]]의 것과 같다.
9. (동치인 노름) $\mathbb{K}$ 위의 벡터공간 $X$ 위의 두 노름 $\lVert \cdot \rVert_a$, $\lVert \cdot \rVert_b$가 정하는 거리를 $d_a$, $d_b$라 하자.
   - (i) 두 노름이 동치이면, 두 거리의 거리위상은 같고, $X$의 수열이 $d_a$로 코시인 것, $d_a$로 어떤 점에 수렴하는 것은 각각 정확히 $d_b$로 그러할 때이며, $X$의 부분집합이 $d_a$로 유계인 것은 정확히 $d_b$로 유계일 때이다.
   - (ii) 거꾸로 두 거리의 거리위상이 같으면 두 노름은 동치이다.
10. (영공간) $X = \{0_X\}$이면 $X$ 위의 노름은 값이 $0$인 함수 하나뿐이고 단위벡터는 없다. $X \ne \{0_X\}$이면 모든 실수 $t \ge 0$에 대하여 $\lVert x \rVert_X = t$인 $x \in X$가 있고, 따라서 $X$는 유계가 아니다.
:::

:::english
The fields $\mathbb{R}$ and $\mathbb{C}$ are as in the entries on fields and on the field of complex numbers, and so is the map $\iota$ carrying real numbers to complex numbers. Vector spaces, the zero vector $0_X$ and scalar multiplication are as in the entry on vector spaces over a field, subspaces as in the entry on span and independence over a field, and the notation for finite sums as in the entry on finite sums in a ring. Metric spaces are as in the entry on metric spaces, open balls $B(x, r)$ and closed balls $C(x, r)$ as in the entry on open balls, and a metric space always carries its metric topology (see the entry on examples of topologies).

**Conventions on scalars.** $\mathbb{K}$ is $\mathbb{R}$ or $\mathbb{C}$. The absolute value $|\alpha|$ of $\alpha \in \mathbb{K}$ is the absolute value of a real number if $\mathbb{K} = \mathbb{R}$ and the modulus of a complex number if $\mathbb{K} = \mathbb{C}$. We let $\overline{\alpha}$ be the complex conjugate if $\mathbb{K} = \mathbb{C}$ and $\alpha$ itself if $\mathbb{K} = \mathbb{R}$. If $\mathbb{K} = \mathbb{R}$, then $\operatorname{Re} \alpha$ is $\alpha$ itself. A real number $t$ written where an element of $\mathbb{K}$ is expected means $\iota(t)$ if $\mathbb{K} = \mathbb{C}$. An **inner product space over $\mathbb{K}$** is an inner product space if $\mathbb{K} = \mathbb{R}$ and a complex inner product space if $\mathbb{K} = \mathbb{C}$. In both cases the inner product is linear in the first slot.

**Norms.** Let $X$ be a vector space over $\mathbb{K}$. A function $\lVert \cdot \rVert_X : X \to \mathbb{R}$ is a **norm** on $X$ exactly when the following three conditions all hold. We call them the **norm conditions** (i)–(iii). Here $x$, $y$ are arbitrary elements of $X$ and $\alpha$ is an arbitrary element of $\mathbb{K}$.

- (i) $0 \le \lVert x \rVert_X$, and $\lVert x \rVert_X = 0$ exactly when $x = 0_X$.
- (ii) (Homogeneity) $\lVert \alpha x \rVert_X = |\alpha|\, \lVert x \rVert_X$.
- (iii) (Triangle inequality) $\lVert x + y \rVert_X \le \lVert x \rVert_X + \lVert y \rVert_X$.

An ordered pair of a vector space $X$ and a norm on $X$ is called a **normed space** over $\mathbb{K}$. When the norm is clear from context we say "the normed space $X$". The norm of a general normed space always carries a subscript, and $\lVert x \rVert$ without a subscript is used only for the norm defined by the inner product in an inner product space over $\mathbb{K}$. An element $x \in X$ with $\lVert x \rVert_X = 1$ is called a **unit vector** of $X$.

**The metric of a norm.** In a normed space $X$, the function $d_X : X \times X \to \mathbb{R}$ given by $d_X(x, y) = \lVert x - y \rVert_X$ is called the **metric defined by the norm**. By (2) below, $(X, d_X)$ is a metric space. When a normed space is called a metric space or a topological space, it carries this metric and its metric topology, and open balls, closed balls, convergence, Cauchy sequences, boundedness and closure all refer to this metric.

**Series.** Let $m$ be a nonnegative integer and suppose that an element $x_n$ of a normed space $X$ is given for each integer $n \ge m$. The sequence $(S_N)$ in $X$ given by $S_N = \sum_{n=m}^{m+N-1} x_n$ for each natural number $N$ is called the **sequence of partial sums** of these terms. When $(S_N)$ converges to $s \in X$, we say that the **series of the terms $x_n$ converges to $s$**, call $s$ the **sum** of the series, and write
$$
\sum_{n=m}^{\infty} x_n = s.
$$
If $(S_N)$ does not converge, this symbol is not used. Limits in a metric space are unique, since a metric space is a Hausdorff space, so the sum is uniquely determined.

**Equivalent norms.** Two norms $\lVert \cdot \rVert_a$, $\lVert \cdot \rVert_b$ on a vector space $X$ over $\mathbb{K}$ are **equivalent** exactly when there are positive real numbers $c$, $c'$ such that $\lVert x \rVert_b \le c\, \lVert x \rVert_a$ and $\lVert x \rVert_a \le c'\, \lVert x \rVert_b$ for all $x \in X$.

The following hold. Unless stated otherwise, $X$ is a normed space over $\mathbb{K}$, $x$, $y$, $z$ are elements of $X$, $\alpha$, $\beta$ are elements of $\mathbb{K}$, and $r$ is a positive real number.

1. (Basic computations)
   - (i) $\lVert 0_X \rVert_X = 0$, $\lVert -x \rVert_X = \lVert x \rVert_X$, $\lVert x - y \rVert_X = \lVert y - x \rVert_X$, and $\lVert x - y \rVert_X \le \lVert x \rVert_X + \lVert y \rVert_X$.
   - (ii) (Reverse triangle inequality) $\bigl|\lVert x \rVert_X - \lVert y \rVert_X\bigr| \le \lVert x - y \rVert_X$.
   - (iii) (Finite sums) If $n$ is a nonnegative integer and $x_1, \dots, x_n$ is a sequence of elements of $X$, then $\bigl\lVert \sum_{k=1}^{n} x_k \bigr\rVert_X \le \sum_{k=1}^{n} \lVert x_k \rVert_X$.
   - (iv) (Normalization) If $x \ne 0_X$, then $\lVert x \rVert_X^{-1} x$ is a unit vector.
2. (The metric)
   - (i) $(X, d_X)$ is a metric space, and $d_X(x, 0_X) = \lVert x \rVert_X$.
   - (ii) $d_X(x + z, y + z) = d_X(x, y)$ and $d_X(\alpha x, \alpha y) = |\alpha|\, d_X(x, y)$.
   - (iii) (Balls) $y \in B(x, r)$ exactly when $y = x + ru$ for some $u \in B(0_X, 1)$, and $y \in C(x, r)$ exactly when $y = x + ru$ for some $u \in C(0_X, 1)$.
   - (iv) (Boundedness) A subset $S$ of $X$ is bounded exactly when there is a real number $M$ with $\lVert x \rVert_X \le M$ for all $x \in S$.
3. (Continuity of the operations and the norm)
   - (i) If $x', y' \in X$ and $\alpha' \in \mathbb{K}$, then $\lVert (x + y) - (x' + y') \rVert_X \le \lVert x - x' \rVert_X + \lVert y - y' \rVert_X$ and $\lVert \alpha x - \alpha' x' \rVert_X \le |\alpha|\, \lVert x - x' \rVert_X + |\alpha - \alpha'|\, \lVert x' \rVert_X$.
   - (ii) If sequences $(x_n)$, $(y_n)$ in $X$ converge to $x$, $y$ respectively and a sequence $(\alpha_n)$ in $\mathbb{K}$ converges to $\alpha$, then $(x_n + y_n)$ converges to $x + y$, $(\alpha_n x_n)$ converges to $\alpha x$, and the real sequence $(\lVert x_n \rVert_X)$ converges to $\lVert x \rVert_X$.
   - (iii) The map $X \to \mathbb{R}$ sending $x$ to $\lVert x \rVert_X$ is $1$-Lipschitz, and the map $X \to X$ sending $x$ to $\alpha x + z$ is $|\alpha|$-Lipschitz. Hence both maps are continuous.
4. (Scalars and inner product spaces)
   - (i) $\mathbb{K}$ is a normed space over $\mathbb{K}$ with the absolute value $|\cdot|$ as its norm, and the metric defined by the norm is the standard metric of $\mathbb{R}$, respectively the metric of the complex plane $\mathbb{C}$.
   - (ii) In an inner product space $V$ over $\mathbb{K}$, the norm $\lVert \cdot \rVert$ defined by the inner product is a norm on $V$. An inner product space over $\mathbb{K}$ is always regarded as a normed space with this norm.
   - (iii) For a natural number $n$, the metric defined by the norm of $\mathbb{R}^n$ with the standard inner product is the Euclidean metric.
5. (Subspaces) Let $W$ be a subspace of $X$.
   - (i) The restriction of the norm to $W$ is a norm on $W$, and the metric it defines is the subspace metric of $d_X$. A subspace is always regarded as a normed space with this norm.
   - (ii) The closure $\overline{W}$ is a subspace of $X$.
   - (iii) If $W$ contains some open ball $B(x, r)$ of $X$, then $W = X$.
6. (Closure of a ball) $\overline{B(x, r)} = C(x, r)$.
7. (Products) Let $X$ and $Y$ be normed spaces over $\mathbb{K}$. With $(x, y) + (x', y') = (x + x', y + y')$ and $\alpha (x, y) = (\alpha x, \alpha y)$, the product $X \times Y$ is a vector space over $\mathbb{K}$ with zero vector $(0_X, 0_Y)$. Moreover
   $$
   \begin{aligned}
   &\lVert (x, y) \rVert_{X \times Y} \\
   &\quad = \max\{\lVert x \rVert_X,\ \lVert y \rVert_Y\}
   \end{aligned}
   $$
   is a norm on $X \times Y$, and the metric it defines is the max metric $d_{\max}$. When $X \times Y$ is called a normed space, it carries this norm.
8. (Series) Let $m$ be a nonnegative integer, and let $x_n$, $y_n$ be elements of $X$ given for $n \ge m$.
   - (i) If the series of $x_n$ converges to $s$ and the series of $y_n$ converges to $t$, then the series of $x_n + y_n$ converges to $s + t$ and the series of $\alpha x_n$ converges to $\alpha s$.
   - (ii) If the series of $x_n$ converges, then the real sequence whose $N$th term is $\lVert x_{m+N-1} \rVert_X$ converges to $0$.
   - (iii) For an integer $l$ with $m < l$, the series of the terms $x_n$ given for $n \ge m$ converges exactly when the series of the terms $x_n$ given for $n \ge l$ converges, and then $\sum_{n=m}^{\infty} x_n = \sum_{n=m}^{l-1} x_n + \sum_{n=l}^{\infty} x_n$.
   - (iv) If $X = \mathbb{R}$, convergence and sums of series agree with those of series of real terms (of series indexed from zero if $m = 0$), and if $X = \mathbb{C}$ they agree with those of complex series.
9. (Equivalent norms) Let $d_a$, $d_b$ be the metrics defined by two norms $\lVert \cdot \rVert_a$, $\lVert \cdot \rVert_b$ on a vector space $X$ over $\mathbb{K}$.
   - (i) If the two norms are equivalent, then the metric topologies of the two metrics are equal; a sequence in $X$ is Cauchy, or converges to a given point, with respect to $d_a$ exactly when it does so with respect to $d_b$; and a subset of $X$ is bounded with respect to $d_a$ exactly when it is bounded with respect to $d_b$.
   - (ii) Conversely, if the metric topologies of the two metrics are equal, then the two norms are equivalent.
10. (The zero space) If $X = \{0_X\}$, then the only norm on $X$ is the function with value $0$, and there are no unit vectors. If $X \ne \{0_X\}$, then for every real number $t \ge 0$ there is $x \in X$ with $\lVert x \rVert_X = t$, and hence $X$ is not bounded.
:::

## 직관

노름은 벡터의 크기를 재는 자입니다. 평면의 화살표라면 길이를 재면 되지만, 벡터가 함수나 수열이면 무엇을 크기라고 할지 정해야 합니다. 함숫값의 절댓값 가운데 가장 큰 것을 재도 되고, 절댓값의 적분을 재도 됩니다. 어느 자를 쓰든 크기라고 부르려면 지켜야 할 것이 셋 있습니다. 영벡터만 크기가 $0$이고, 벡터를 $\alpha$배 하면 크기가 $|\alpha|$배가 되고, 돌아가는 길이 질러가는 길보다 짧지 않아야 합니다.

크기를 잴 수 있으면 두 벡터가 얼마나 떨어져 있는지도 잴 수 있습니다. 차의 크기를 재면 됩니다. 그래서 노름공간은 거리공간이 되고, 거리공간에서 배운 말을 모두 쓸 수 있습니다. 노름에서 온 거리는 아무 거리와 달리 벡터공간의 연산과 잘 맞습니다. 어디로 옮겨도 거리가 그대로이고, 늘이면 같은 비율로 늘어납니다((2)). 그래서 모든 공이 원점의 단위 공 하나를 옮기고 늘인 것입니다. 이산 거리의 공에서 보던 이상한 일, 곧 열린 공의 폐포가 닫힌 공보다 작은 일도 여기서는 일어나지 않습니다((6)). 닫힌 공의 가장자리에 있는 점은 중심 쪽으로 조금만 당기면 열린 공 안으로 들어오기 때문입니다.

(5)의 (iii)은 부분공간이 얼마나 얇은지를 말합니다. 평면 안의 직선은 아무리 작은 원판도 담지 못합니다. 원판을 담으려면 모든 방향을 담아야 하고, 그러면 전체가 됩니다. 이 말은 차원이 유한하지 않아도 그대로 성립합니다.

같은 벡터공간에 노름이 둘 있을 때, 서로가 서로의 상수배를 넘지 않으면 두 노름은 가까움에 대해 같은 답을 줍니다. (9)는 거꾸로 위상이 같기만 해도 그런 상수가 있다고 말합니다. 일반 거리에서는 그렇지 않을 수 있는데, 노름에서는 원점 둘레의 공 하나만 비교하면 동차성이 나머지 모든 크기의 벡터로 그 비교를 옮겨 줍니다.

## 증명

:::proof
실수의 부등식 계산은 [[order-properties-of-reals|실수의 순서의 성질]]과 [[absolute-value|절댓값]]의 성질로 한다. $\mathbb{K} = \mathbb{C}$일 때 $|\alpha + \beta| \le |\alpha| + |\beta|$와 $|\alpha\beta| = |\alpha||\beta|$는 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)이고, $0 \le t$인 실수 $t$에 대하여 $|t| = t$는 $\mathbb{K} = \mathbb{C}$이면 복소수의 절댓값의 (5)이다. $d_X$와 부분합 수열처럼 식으로 정한 함수와 수열은 [[recursion-theorem|재귀 정리]]의 (1)로 정한 것이다.

**(1).** (i) 노름의 조건 (i)에 의해 $\lVert 0_X \rVert_X = 0$이다. $-x = (-1)x$이므로([[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iii)) (ii)에 의해 $\lVert -x \rVert_X = |-1|\, \lVert x \rVert_X = \lVert x \rVert_X$이다. $y - x = -(x - y)$이므로 $\lVert x - y \rVert_X = \lVert y - x \rVert_X$이다. (iii)에 의해 $\lVert x + (-y) \rVert_X \le \lVert x \rVert_X + \lVert -y \rVert_X = \lVert x \rVert_X + \lVert y \rVert_X$이다.

(ii) $x = (x - y) + y$이므로 $\lVert x \rVert_X \le \lVert x - y \rVert_X + \lVert y \rVert_X$이고, 곧 $\lVert x \rVert_X - \lVert y \rVert_X \le \lVert x - y \rVert_X$이다. $x$와 $y$를 바꾸면 $\lVert y \rVert_X - \lVert x \rVert_X \le \lVert y - x \rVert_X = \lVert x - y \rVert_X$이다. 절댓값의 (7)에 의해 부등식이 성립한다.

(iii) $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 두 쪽이 모두 $0$이다. $n$에서 성립하면 환의 유한 합의 (2)와 노름의 조건 (iii)에 의해
$$
\begin{aligned}
\Bigl\lVert \sum_{k=1}^{n+1} x_k \Bigr\rVert_X
&\le \Bigl\lVert \sum_{k=1}^{n} x_k \Bigr\rVert_X + \lVert x_{n+1} \rVert_X \\
&\le \sum_{k=1}^{n+1} \lVert x_k \rVert_X
\end{aligned}
$$
이다.

(iv) 노름의 조건 (i)에 의해 $0 < \lVert x \rVert_X$이다. $t = \lVert x \rVert_X^{-1}$은 양의 실수이므로 (ii)에 의해 $\lVert t x \rVert_X = t\, \lVert x \rVert_X = 1$이다.

**(2).** (i) 거리의 조건을 확인한다. $0 \le \lVert x - y \rVert_X$이고, $\lVert x - y \rVert_X = 0$인 것은 정확히 $x - y = 0_X$, 곧 $x = y$일 때이다. 대칭은 (1)의 (i)이다. 삼각부등식은 $x - z = (x - y) + (y - z)$에 노름의 조건 (iii)을 쓰면 나온다. $d_X(x, 0_X) = \lVert x - 0_X \rVert_X = \lVert x \rVert_X$이다.

(ii) $(x + z) - (y + z) = x - y$이고 $\alpha x - \alpha y = \alpha(x - y)$이므로 노름의 조건 (ii)에서 나온다.

(iii) $u = r^{-1}(y - x)$로 두면 $y = x + ru$이고, 이 등식을 만족하는 $u$는 이것뿐이다. $\lVert u \rVert_X = r^{-1} d_X(x, y)$이므로 $\lVert u \rVert_X < 1$인 것은 정확히 $d_X(x, y) < r$일 때이고, $\lVert u \rVert_X \le 1$인 것은 정확히 $d_X(x, y) \le r$일 때이다.

(iv) $S$가 유계이면 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계라는 정리]]의 (1)의 (ii)에 의해 $S \subseteq B(0_X, M)$인 실수 $M > 0$이 있고, (i)에 의해 $S$의 모든 원소의 노름은 $M$보다 작다. 거꾸로 그런 $M$이 있으면 $S \subseteq B(0_X, |M| + 1)$이므로 $S$는 유계이다.

**(3).** (i) $(x + y) - (x' + y') = (x - x') + (y - y')$이고 $\alpha x - \alpha' x' = \alpha(x - x') + (\alpha - \alpha')x'$이므로 노름의 조건 (iii), (ii)에서 나온다.

(ii) [[convergence-in-metric-spaces|거리공간의 수렴]]의 (2)에 의해 실수열 $\lVert x_n - x \rVert_X$, $\lVert y_n - y \rVert_X$, $|\alpha_n - \alpha|$는 $0$으로 수렴한다. (i)에 의해
$$
\begin{aligned}
&\lVert (x_n + y_n) - (x + y) \rVert_X \\
&\quad \le \lVert x_n - x \rVert_X + \lVert y_n - y \rVert_X
\end{aligned}
$$
이고, $|\alpha_n| \le |\alpha_n - \alpha| + |\alpha|$이므로
$$
\begin{aligned}
&\lVert \alpha_n x_n - \alpha x \rVert_X \\
&\quad \le \bigl(|\alpha_n - \alpha| + |\alpha|\bigr) \lVert x_n - x \rVert_X \\
&\qquad + |\alpha_n - \alpha|\, \lVert x \rVert_X
\end{aligned}
$$
이다. 두 오른쪽은 [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 $0$으로 수렴한다. 그러므로 모든 양의 실수 $\varepsilon$에 대하여 어떤 번호부터 두 왼쪽은 $\varepsilon$보다 작고, 거리공간의 수렴의 (1)에 의해 두 수열이 수렴한다. (1)의 (ii)에 의해 $\bigl|\lVert x_n \rVert_X - \lVert x \rVert_X\bigr| \le \lVert x_n - x \rVert_X$이므로 노름의 수열도 같은 방식으로 수렴한다.

(iii) 첫 사상은 (1)의 (ii)에 의해 $1$-립시츠이다. $(\alpha x + z) - (\alpha y + z) = \alpha(x - y)$이므로 둘째 사상은 $|\alpha|$-립시츠이다. 립시츠 사상은 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (3)에 의해 연속이다.

**(4).** (i) $\mathbb{K}$는 체 위의 벡터공간의 (3)의 (iv)에 의해 $\mathbb{K}$ 위의 벡터공간이다. $\mathbb{K} = \mathbb{R}$이면 노름의 조건은 절댓값의 (2), (4)와 [[triangle-inequality|삼각부등식]]이고, $\mathbb{K} = \mathbb{C}$이면 복소수의 절댓값의 (1), (3)과 복소수의 삼각부등식의 (2)이다. 거리에 관한 말은 두 거리의 정의이다.

(ii) $\mathbb{K} = \mathbb{R}$이면 $V$는 체 위의 벡터공간의 (2)에 의해 $\mathbb{R}$ 위의 벡터공간이고, 노름의 조건은 [[norm-in-inner-product-space|내적공간의 노름]]의 (1), (3)과 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)이다. $\mathbb{K} = \mathbb{C}$이면 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (1), (3)과 [[triangle-inequality-in-complex-inner-product-space|복소 내적공간의 삼각부등식]]의 (1)이다.

(iii) 유클리드 거리의 정의가 $d(x, y) = \lVert x - y \rVert$이다.

**(5).** (i) $W$의 연산은 $X$의 연산을 제한한 것이고 영벡터도 같으므로([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (ii)) 노름의 조건은 $X$에서 성립하는 것을 $W$의 원소에 쓴 것이다. $x, y \in W$이면 $\lVert x - y \rVert_X = d_X(x, y)$이므로 거리는 부분공간 거리이다.

(ii) $0_X \in W \subseteq \overline{W}$이다. $x, y \in \overline{W}$이고 $\alpha \in \mathbb{K}$라 하자. 양의 실수 $\varepsilon$이 주어지면 $\delta = \varepsilon (|\alpha| + 1)^{-1}$로 두고, [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $\lVert x - x' \rVert_X < \delta$인 $x' \in W$와 $\lVert y - y' \rVert_X < \delta$인 $y' \in W$를 잡는다. $\alpha x' + y' \in W$이고 (3)의 (i)에 의해
$$
\begin{aligned}
&\lVert (\alpha x + y) - (\alpha x' + y') \rVert_X \\
&\quad \le |\alpha|\, \lVert x - x' \rVert_X + \lVert y - y' \rVert_X \\
&\quad < (|\alpha| + 1)\, \delta = \varepsilon
\end{aligned}
$$
이다. 같은 정리에 의해 $\alpha x + y \in \overline{W}$이다. $\alpha = 1$로 두면 덧셈에, $y = 0_X$로 두면 스칼라배에 닫혀 있다.

(iii) $y \in X$를 잡는다. $y = 0_X$이면 $y \in W$이다. $y \ne 0_X$이면 $s = r\,(2 \lVert y \rVert_X)^{-1}$은 양의 실수이고 $\lVert (x + sy) - x \rVert_X = s \lVert y \rVert_X = r/2 < r$이므로 $x + sy \in B(x, r) \subseteq W$이다. $x \in B(x, r) \subseteq W$이므로 $sy = (x + sy) - x \in W$이고, $y = s^{-1}(sy) \in W$이다.

**(6).** $\overline{B(x, r)} \subseteq C(x, r)$는 거리공간의 폐포에 관한 정리의 (5)이다. $y \in C(x, r)$라 하고 양의 실수 $\varepsilon$을 잡자. $t = \min\{1/2,\ \varepsilon/(2r)\}$로 두면 $0 < t < 1$이다. $y_t = y + t(x - y)$로 두면 $x - y_t = (1 - t)(x - y)$이므로
$$
\begin{gathered}
\lVert x - y_t \rVert_X \le (1 - t)\, r < r, \\
\lVert y - y_t \rVert_X = t\, \lVert x - y \rVert_X \le t r, \\
t r \le \varepsilon / 2 < \varepsilon
\end{gathered}
$$
이다. 따라서 $y_t \in B(y, \varepsilon) \cap B(x, r)$이고, 같은 정리의 (1)에 의해 $y \in \overline{B(x, r)}$이다.

**(7).** 벡터공간의 조건은 성분마다 $X$와 $Y$의 조건이다. 노름의 조건을 확인한다. $M = \max\{\lVert x \rVert_X, \lVert y \rVert_Y\}$는 $0$ 이상이고, $M = 0$인 것은 정확히 두 노름이 모두 $0$일 때, 곧 $(x, y) = (0_X, 0_Y)$일 때이다. $\max\{|\alpha| \lVert x \rVert_X, |\alpha| \lVert y \rVert_Y\} = |\alpha| M$이므로 동차성이 성립한다. $M' = \max\{\lVert x' \rVert_X, \lVert y' \rVert_Y\}$이면 $\lVert x + x' \rVert_X \le M + M'$이고 $\lVert y + y' \rVert_Y \le M + M'$이므로 삼각부등식이 성립한다. $(x, y) - (x', y') = (x - x', y - y')$이므로 거리는 최대 거리이다.

**(8).** 부분합 수열을 각각 $(S_N)$, $(T_N)$이라 하자.

(i) 환의 유한 합의 (6)의 (i)에 의해 $x_n + y_n$의 $N$번째 부분합은 $S_N + T_N$이고, 체 위의 벡터공간의 (4)의 (i)에 의해 $\alpha x_n$의 $N$번째 부분합은 $\alpha S_N$이다. (3)의 (ii)에 의해 각각 $s + t$, $\alpha s$로 수렴한다.

(ii) $(S_N)$이 $s$로 수렴하면 그 $1$-꼬리 $(S_{N+1})$도 $s$로 수렴한다([[sequence-in-a-space|위상공간의 수열과 수렴]]의 (6)). $x_{m+N} = S_{N+1} - S_N$이므로 (3)의 (ii)에 의해 $\lVert x_{m+N} \rVert_X$는 $\lVert s - s \rVert_X = 0$으로 수렴한다. 구하는 실수열의 $1$-꼬리가 $0$으로 수렴하므로 그 실수열도 $0$으로 수렴한다.

(iii) $K = l - m$은 자연수이고, $n \ge l$에서 정해진 항의 $N$번째 부분합은 환의 유한 합의 (4)에 의해 $S_{N+K} - S_K$이다. (3)의 (ii)에 의해 이 수열이 수렴하는 것은 정확히 $(S_N)$의 $K$-꼬리가 수렴할 때, 곧 $(S_N)$이 수렴할 때이다. 이때 극한은 $\sum_{n=m}^{\infty} x_n - S_K$이고 $S_K = \sum_{n=m}^{l-1} x_n$이다.

(iv) $X = \mathbb{R}$이면 (4)의 (i)에 의해 노름이 정하는 거리는 보통 거리이고, 거리공간의 수렴의 (3)에 의해 실수열의 수렴은 해석학 입문의 것과 같다. 부분합 수열은 $S_1 = x_m$, $S_{N+1} = S_N + x_{m+N}$을 만족하므로, [[series-and-partial-sums|급수와 부분합]]의 (1)에 의해 항을 1부터 다시 번호 붙인 수열의 부분합 수열과 같다. $X = \mathbb{C}$이면 두 쪽의 부분합은 덧셈군 $(\mathbb{C}, +)$의 같은 유한 합이고 거리는 복소평면의 거리이다.

**(9).** (i) 가정의 두 부등식을 $x - y$에 쓰면 $d_b \le c\, d_a$이고 $d_a \le c'\, d_b$이다. 립시츠 사상의 (7)을 두 방향에 쓰면 두 거리위상은 서로를 포함하므로 같다. 수열과 유계에 관한 말은 [[cauchy-subsequence-and-limit|코시 수열의 부분수열과 극한]]의 (4)의 (iv)이다.

(ii) $B_a$, $B_b$로 두 거리의 열린 공을 쓴다. $B_b(0_X, 1)$은 $d_b$로 열린집합이므로 가정에 의해 $d_a$로도 열린집합이고 $0_X$를 원소로 갖는다. 따라서 $B_a(0_X, \rho) \subseteq B_b(0_X, 1)$인 실수 $\rho > 0$이 있다([[open-set-in-metric-space|거리공간의 열린집합]]의 정의). $x \ne 0_X$이면 $y = \rho\,(2 \lVert x \rVert_a)^{-1} x$는 $\lVert y \rVert_a = \rho / 2 < \rho$를 만족하므로 $\lVert y \rVert_b < 1$이고, 동차성에 의해 $\lVert x \rVert_b < 2\rho^{-1} \lVert x \rVert_a$이다. $x = 0_X$이면 두 쪽이 $0$이다. 따라서 $c = 2\rho^{-1}$로 첫 부등식이 성립한다. $a$와 $b$를 바꾸면 $c'$을 얻는다.

**(10).** $X = \{0_X\}$이면 노름의 조건 (i)에 의해 노름의 값은 $0$뿐이고, 값이 $0$인 함수는 세 조건을 만족한다. 단위벡터의 노름은 $1 \ne 0$이므로 단위벡터는 없다. $X \ne \{0_X\}$이면 $0_X$가 아닌 $v \in X$가 있고, $x = t\, \lVert v \rVert_X^{-1} v$는 (1)의 (iv)와 노름의 조건 (ii)에 의해 $\lVert x \rVert_X = t$를 만족한다. 모든 $t \ge 0$이 노름의 값이므로 (2)의 (iv)의 $M$이 있을 수 없다.
:::

## 예시와 반례

:::example[좌표가 둘인 공간의 두 노름]
$\mathbb{K}$를 노름공간으로 보고((4)의 (i)) (7)을 쓰면 곱집합 $\mathbb{K} \times \mathbb{K}$는 $\lVert (s, t) \rVert_{\mathbb{K} \times \mathbb{K}} = \max\{|s|, |t|\}$로 노름공간입니다. 같은 벡터공간에서 $\lVert (s, t) \rVert_{\mathrm{sum}} = |s| + |t|$로 정해도 노름의 조건이 성립합니다. 삼각부등식은 $|s + s'| + |t + t'| \le (|s| + |t|) + (|s'| + |t'|)$입니다.

벡터 $(3, -4)$의 크기는 첫째 노름으로 $4$이고 둘째 노름으로 $7$입니다. 모든 $(s, t)$에서 $\max\{|s|, |t|\} \le |s| + |t| \le 2 \max\{|s|, |t|\}$이므로 두 노름은 동치이고, (9)의 (i)에 의해 같은 수열이 같은 극한으로 수렴합니다.
:::

:::example[항이 줄어드는 벡터의 급수]
$X$가 노름공간이고 $v \in X$라 합시다. $n \ge 0$에서 $x_n = 2^{-n} v$로 두면 $N$번째 부분합은 $S_N = \bigl(2 - 2^{-(N-1)}\bigr) v$입니다. $\lVert S_N - 2v \rVert_X = 2^{-(N-1)} \lVert v \rVert_X$가 $0$으로 수렴하므로 $\sum_{n=0}^{\infty} 2^{-n} v = 2v$입니다. 모든 항이 직선 $\{\alpha v : \alpha \in \mathbb{K}\}$ 위에 있고 합도 그 위에 있습니다.
:::

:::counterexample[영공간이 아닌 벡터공간 위의 이산 거리]
$X \ne \{0_X\}$인 벡터공간 $X$에 이산 거리 $d$를 줍시다. $0_X$가 아닌 $v \in X$에 대하여 $d(2v, 0_X) = 1$이고 $d(v, 0_X) = 1$입니다. 어떤 노름이 $d$를 정했다면 (2)의 (ii)에 의해 $d(2v, 0_X) = 2\, d(v, 0_X)$, 곧 $1 = 2$여야 하므로 그런 노름은 없습니다. (6)도 깨집니다. $B(0_X, 1) = \{0_X\}$의 폐포는 $\{0_X\}$인데 $C(0_X, 1) = X$입니다. $X = \{0_X\}$이면 이산 거리의 값은 $0$뿐이고, 이것은 하나뿐인 노름이 정하는 거리입니다.
:::

:::counterexample[영벡터가 아닌 벡터의 크기가 0인 함수]
$\mathbb{R}^2$에서 $p(x) = |x_1|$로 정한 함수는 동차성과 삼각부등식을 만족하고 값이 $0$ 이상입니다. 그러나 $p((0, 1)) = 0$이고 $(0, 1)$은 영벡터가 아니므로 노름의 조건 (i)이 깨집니다. $p(x - y)$를 거리로 쓰려 하면 서로 다른 두 점 $(0, 0)$과 $(0, 1)$ 사이가 $0$이 됩니다.
:::

## 확인 질문

:::check[노름공간 $X$의 닫힌 공 $C(x, r)$와 $C(y, s)$가 같은 집합이면 $x = y$이고 $r = s$인가?]
$X \ne \{0_X\}$이면 그렇습니다. $x \ne y$라 하고 $u = \lVert y - x \rVert_X^{-1}(y - x)$로 두면 $x - ru \in C(x, r) = C(y, s)$입니다. $y - (x - ru) = (\lVert y - x \rVert_X + r)u$이므로 $\lVert y - x \rVert_X + r \le s$입니다. $x$와 $y$를 바꾸면 $\lVert y - x \rVert_X + s \le r$이고, 둘을 더하면 $\lVert y - x \rVert_X \le 0$이 되어 어긋납니다. 따라서 $x = y$입니다. 이때 단위벡터 $v$에 대하여 $x + rv \in C(x, s)$이므로 $r \le s$이고, 바꾸면 $s \le r$입니다. $X = \{0_X\}$이면 모든 닫힌 공이 $\{0_X\}$이므로 반지름이 달라도 같은 집합입니다.
:::

:::check[노름공간 $X$의 부분공간 $W$가 유계이면 $W$는 무엇인가?]
$W = \{0_X\}$입니다. $W$는 (5)의 (i)에 의해 그 자체로 노름공간이고, $W \ne \{0_X\}$이면 (10)에 의해 유계가 아닙니다. 거꾸로 $\{0_X\}$는 유계입니다.
:::
