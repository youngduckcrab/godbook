---
title: 조화함수의 열의 수렴
title_en: Convergence of Sequences of Harmonic Functions
aliases: [조화함수의 고른 극한, 하르나크 정리, 하르나크 원리, Harnack's principle, Harnack's convergence theorem, limits of harmonic functions]
kind: theorem
field: partial-differential-equations
msc: ["31A05", "35J05", "40A30"]
level: undergrad
summary: "콤팩트 부분집합마다 고르게 수렴하는 조화함수의 열의 극한은 조화함수이고, 편도함수도 같은 방식으로 수렴한다. 콤팩트 집합에서는 경계에서 고르게 수렴하기만 하면 안에서도 고르게 수렴한다. 연결 열린집합에서 점마다 증가하는 조화함수의 열은 조화함수로 수렴하거나 모든 점에서 한없이 커진다."
requires: [set, set-operations, real-function-space, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, sequence, limit-of-sequence, cauchy-sequence, cauchy-iff-convergent, monotone-convergence-theorem, geometric-sequence-limit, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-ball-is-open, open-set-in-metric-space, interior-and-closure, boundary, connected-space, compact-space, compact-metric-closed-and-bounded, heine-borel-in-rn, continuous-map, uniform-convergence, uniformly-cauchy-sequence-of-maps, uniform-limit-of-continuous-maps, cosine-and-sine, riemann-integral, uniform-convergence-and-integral, partial-derivative, second-partial-derivatives, periodic-function, fejer-theorem, zero-derivative-on-connected-open-set, mean-value-property-of-harmonic-functions, maximum-principle-on-a-compact-set, poisson-kernel, dirichlet-problem-on-a-disc, fourier-series-and-dirichlet-problem, converse-of-mean-value-property, harnack-inequality]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.2.2소절 Mean-value property, Theorem 7.2.6 (Harnack's first) (p.178); 7.2.4소절 Harnack's principle, Theorem 7.2.9 (pp.182–183), Exercise 7.2.25 (p.183)"
    checked: original
    note: "Theorem 7.2.6 은 콤팩트 부분집합마다 고르게 수렴하는 조화함수의 열의 극한이 조화라는 것이고 (1)과 같다. 증명도 평균값 성질의 적분에 극한을 넣고 그 역을 쓰는 같은 길이다. 출처는 두 번 연속미분가능한 함수가 고르게 수렴해도 라플라시안의 극한이 극한의 라플라시안인 것은 아니라고 말한다. Theorem 7.2.9 는 연결 열린집합에서 증가하는 조화함수의 열에 관한 하르나크의 원리이고 (4)와 같은 진술이다. Exercise 7.2.25 의 a)는 0 이상인 조화함수의 열이 한 점에서 한없이 커지면 콤팩트 부분집합마다 고르게 한없이 커짐을 보이게 한다. 열이 증가한다고 가정하지 않고 0 이상이라고 가정한다는 점이 (4)의 (ii)와 다르다."
  - ref: dionne-partial-differential-equations
    loc: "Harmonic Functions 절, laplace.tex:309–343"
    checked: original
    note: "ℝⁿ 의 열린집합에서 (1)과 같은 진술을 평균값 성질로 증명한다. 출처는 평균값 성질을 가진 연속함수를 조화함수라 정의하므로, 역을 따로 쓰지 않고 정의에서 끝난다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 것이고, 콤팩트 집합은 [[compact-space|콤팩트 공간]], 고른 수렴과 "$A$ 위에서 고르게 수렴한다"는 [[uniform-convergence|고른 수렴]], 내부 $\operatorname{Int} K$와 경계 $\partial K$는 [[interior-and-closure|내부와 폐포]]와 [[boundary|경계]], 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 것이다. $G$는 $\mathbb{R}^2$의 열린집합이다.

1. (극한은 조화이다) $(u_n)$이 $G$ 위의 조화함수의 열이고 $u : G \to \mathbb{R}$이며, $G$에 포함되는 모든 콤팩트 집합 $K$ 위에서 $(u_n)$이 $u$로 고르게 수렴하면, $u$는 $G$ 위의 조화함수이다.
2. (편도함수도 수렴한다) (1)의 가정에서 $j = 1, 2$이면, $G$에 포함되는 모든 콤팩트 집합 위에서 $(\partial_j u_n)$은 $\partial_j u$로 고르게 수렴한다. $\partial_j u_n$도 조화함수이므로 이것을 되풀이하면, 몇 번을 편미분하든 편도함수의 열은 같은 방식으로 수렴한다.
3. (경계에서 고르게 수렴하면) $K$가 $\mathbb{R}^2$의 공집합이 아닌 콤팩트 집합이고 $u_n : K \to \mathbb{R}$가 모두 연속이고 $\operatorname{Int} K$에서 조화라 하자. $(u_n)$이 $\partial K$ 위에서 어떤 함수 $\varphi : \partial K \to \mathbb{R}$로 고르게 수렴하면, $(u_n)$은 $K$ 위에서 어떤 함수 $u : K \to \mathbb{R}$로 고르게 수렴한다. 이때 $\varphi$는 연속이고, $u$는 $K$에서 경계값이 $\varphi$인 [[maximum-principle-on-a-compact-set|디리클레 문제]]의 해이다.
4. (증가하는 열) $G$가 연결 열린집합이고, $(u_n)$이 $G$ 위의 조화함수의 열로서 모든 자연수 $n$과 $G$의 모든 점 $x$에서 $u_n(x) \le u_{n+1}(x)$라 하자.
   - (i) $G$의 어떤 점 $x_0$에서 실수열 $(u_n(x_0))$이 위로 유계이면, $G$ 위의 조화함수 $u$가 있어 $G$에 포함되는 모든 콤팩트 집합 위에서 $(u_n)$이 $u$로 고르게 수렴한다.
   - (ii) $G$의 어떤 점 $x_0$에서 $(u_n(x_0))$이 위로 유계가 아니면, $G$에 포함되는 모든 콤팩트 집합 $K$와 모든 실수 $M$에 대하여 자연수 $N$이 있어 $n \ge N$인 모든 자연수 $n$과 $K$의 모든 점 $x$에서 $u_n(x) \ge M$이다.
:::

:::english
Let $G$ be an open subset of $\mathbb{R}^2$.

1. (The limit is harmonic) If $(u_n)$ is a sequence of harmonic functions on $G$ that converges uniformly to $u : G \to \mathbb{R}$ on every compact $K \subseteq G$, then $u$ is harmonic on $G$.
2. (Partial derivatives converge) Under the hypothesis of (1), for $j = 1, 2$ the sequence $(\partial_j u_n)$ converges uniformly to $\partial_j u$ on every compact subset of $G$. As $\partial_j u_n$ is harmonic, the same holds for partial derivatives of any order.
3. (Uniform convergence on the boundary) Let $K \subseteq \mathbb{R}^2$ be nonempty and compact, and let $u_n : K \to \mathbb{R}$ be continuous and harmonic in $\operatorname{Int} K$. If $(u_n)$ converges uniformly on $\partial K$ to some $\varphi : \partial K \to \mathbb{R}$, then $(u_n)$ converges uniformly on $K$ to some $u : K \to \mathbb{R}$. Moreover $\varphi$ is continuous and $u$ solves the Dirichlet problem on $K$ with boundary values $\varphi$.
4. (Increasing sequences) Let $G$ be connected, and let $(u_n)$ be harmonic functions on $G$ with $u_n(x) \le u_{n+1}(x)$ for all $n$ and all $x \in G$.
   - (i) If $(u_n(x_0))$ is bounded above for some $x_0 \in G$, there is a harmonic function $u$ on $G$ such that $(u_n)$ converges uniformly to $u$ on every compact subset of $G$.
   - (ii) If $(u_n(x_0))$ is not bounded above for some $x_0 \in G$, then for every compact $K \subseteq G$ and every real $M$ there is $N$ with $u_n(x) \ge M$ for all $n \ge N$ and all $x \in K$.
:::

## 직관

매끄러운 함수들이 고르게 수렴해도 극한이 매끄럽다는 보장은 없습니다. 함수의 값이 가까워도 기울기는 크게 다를 수 있기 때문입니다. 조화함수에서는 사정이 다릅니다. 조화함수의 한 점에서의 편도함수는 둘레의 원 위의 값으로 눌립니다. 그래서 값이 고르게 가까우면 편도함수도 가깝습니다.

극한이 조화라는 것은 더 짧게 얻습니다. 평균값 성질은 적분으로 된 등식이고, 고르게 수렴하면 적분도 수렴하므로 극한도 평균값 성질을 가집니다. 연속함수가 평균값 성질을 가지면 조화라는 것이 [[converse-of-mean-value-property|평균값 성질의 역]]입니다.

(3)은 최대 원리입니다. 두 해의 차는 경계에서 가장 크므로, 경계에서 가까우면 안에서도 그만큼 가깝습니다. 해를 식으로 바로 쓰기 어려울 때 경계값을 다루기 쉬운 함수로 어림하고 해들의 극한을 잡을 수 있습니다.

(4)에서는 이웃한 두 항의 차가 $0$ 이상인 조화함수라는 것이 핵심입니다. [[harnack-inequality|하르나크 부등식]]에 의해 그런 함수의 크기는 한 점의 값으로 정해집니다. 그래서 한 점에서 일어난 일이 모든 점에서 일어납니다.

## 증명

:::idea
(1)은 평균값 성질에 극한을 넣습니다. (2)는 작은 원에서 편도함수의 어림을 쓰고 콤팩트성으로 모읍니다. (3)은 경계에서의 차로 안의 차를 누릅니다. (4)는 $u_m - u_n \ge 0$에 하르나크 부등식을 씁니다.
:::

:::hint
$C(a, 2s) \subseteq G$이면 $B(a, s)$의 모든 점 $x$에서 $C(x, s) \subseteq C(a, 2s)$입니다. $u_n - u$의 $x$에서의 편도함수를 $C(a, 2s)$ 위의 값으로 누르세요.
:::

:::hint
(4)에서는 $K \cup \{x_0\}$에 하르나크 부등식의 (4)를 쓰세요.
:::

:::proof
**1의 증명.** $a \in G$이고 $C(a, R) \subseteq G$인 양수 $R$를 잡자. $C(a, R)$는 콤팩트이므로 $(u_n)$은 그 위에서 $u$로 고르게 수렴하고, [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)에 의해 $u$의 $C(a, R)$로의 제한은 연속이다. $B(a, R)$는 $a$를 원소로 갖는 열린집합이므로 $u$는 $a$에서 연속이다. $a$는 아무 점이므로 $u$는 $G$에서 연속이다.

$C(a, r) \subseteq G$인 양수 $r$를 잡자. $t \in [0, 2\pi]$에서의 값이 $u_n(a_1 + r\cos t, a_2 + r\sin t)$인 함수는 $n$이 커질 때 $u(a_1 + r\cos t, a_2 + r\sin t)$로 고르게 수렴하므로, [[uniform-convergence-and-integral|고른 수렴과 적분]]의 (2)에 의해 $m_{u_n,a}(r)$는 $m_{u,a}(r)$로 수렴한다. 조화함수의 평균값 성질의 (3)에 의해 $m_{u_n,a}(r) = u_n(a)$이고 $u_n(a)$는 $u(a)$로 수렴하므로 $m_{u,a}(r) = u(a)$이다. 평균값 성질의 역의 (2)에 의해 $u$는 조화함수이다.

**2의 증명.** $v_n = u_n - u$라 하자. (1)에 의해 $v_n$은 $G$ 위의 조화함수이고 $\partial_jv_n = \partial_ju_n - \partial_ju$이다. $G$의 부분집합 $S$ 가운데 $(\partial_ju_n)$이 $S$ 위에서 $\partial_ju$로 고르게 수렴하는 것 전체의 집합족을 $\mathcal{K}$라 하자. $\emptyset \in \mathcal{K}$이고, 고른 수렴의 (7)에 의해 $S, S' \in \mathcal{K}$이면 $S \cup S' \in \mathcal{K}$이다.

$C(a, 2s) \subseteq G$인 점 $a$와 양수 $s$를 잡자. $\varepsilon > 0$이면 자연수 $N$이 있어 $n \ge N$일 때 $C(a, 2s)$에서 $|v_n| \le \varepsilon s/4$이다. $x \in B(a, s)$이면 $C(x, s) \subseteq C(a, 2s)$이므로, $C(x, s)$에서 [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (6)을 쓰면 $n \ge N$일 때
$$
|\partial_jv_n(x)| \le \frac{2}{s} \cdot \frac{\varepsilon s}{4} = \frac{\varepsilon}{2} < \varepsilon
$$
이다. 따라서 $B(a, s) \in \mathcal{K}$이다.

$K \subseteq G$가 콤팩트라 하자. $C(a, 2s) \subseteq G$인 열린 공 $B(a, s)$ 전체는 $K$를 덮으므로 [[compact-space|콤팩트 공간]]의 (3)에 의해 그 가운데 유한 개의 합집합 $W$가 $K$를 포함하고, 그 (1)의 (i)에 의해 $W \in \mathcal{K}$이다. 고른 수렴의 (6)에 의해 $K$ 위에서도 고르게 수렴한다. 원판의 디리클레 문제의 (4)의 (ii)에 의해 $\partial_ju_n$과 $\partial_ju$는 조화함수이므로, 열 $(\partial_ju_n)$은 다시 (1)의 가정을 만족한다.

**3의 증명.** $\varepsilon > 0$이라 하자. $(u_n)$은 $\partial K$ 위에서 고르게 수렴하므로 [[uniformly-cauchy-sequence-of-maps|고르게 코시인 사상의 열]]의 (1)에 의해 자연수 $N$이 있어 $m, k \ge N$일 때 $\partial K$에서 $|u_m - u_k| < \varepsilon/2$이다. $u_m$과 $u_k$는 $\operatorname{Int} K$에서 조화이므로 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)에 의해 $K$에서 $|u_m - u_k| \le \varepsilon/2 < \varepsilon$이다. 고르게 코시인 사상의 열의 (4)에 의해 $(u_n)$은 $K$ 위에서 어떤 $u$로 고르게 수렴하고, 연속 사상의 고른 극한은 연속이다의 (2)에 의해 $u$는 연속이다. $\operatorname{Int} K$의 모든 콤팩트 부분집합 위에서도 고르게 수렴하므로 (1)에 의해 $u$는 $\operatorname{Int} K$에서 조화이다. $\partial K$에서는 고른 수렴의 (2)에 의해 $u = \varphi$이다. 그러므로 $\varphi$는 연속이고 $u$는 디리클레 문제의 해이다.

**4의 증명.** $K \subseteq G$가 공집합이 아닌 콤팩트 집합이라 하자. $K \cup \{x_0\}$도 콤팩트이다. 하르나크 부등식의 (4)가 이 집합에 대해 주는 상수를 $C$라 하자. $m \ge n$이면 $u_m - u_n$은 $G$ 위의 $0$ 이상인 조화함수이므로 $K$의 모든 점 $x$에서
$$
\begin{aligned}
&0 \le u_m(x) - u_n(x) \\
&\quad \le C\bigl(u_m(x_0) - u_n(x_0)\bigr), \\
&u_m(x_0) - u_n(x_0) \\
&\quad \le C\bigl(u_m(x) - u_n(x)\bigr)
\end{aligned}
$$
이다.

(i) $(u_n(x_0))$은 증가하고 위로 유계이므로 [[monotone-convergence-theorem|단조수렴정리]]의 (1)에 의해 수렴하고, 따라서 코시 수열이다([[cauchy-iff-convergent|코시 수열과 수렴]]). 위의 첫 부등식에 의해 $(u_n)$은 $K$ 위에서 고르게 코시이고, 고르게 코시인 사상의 열의 (4)에 의해 $K$ 위에서 어떤 함수로 고르게 수렴한다. $K = \{x\}$로 두면 $G$의 모든 점 $x$에서 $(u_n(x))$가 수렴한다. 그 극한을 $u(x)$라 하면 고른 수렴의 (1)에 의해 $K$ 위의 고른 극한은 $u$의 $K$로의 제한이다. (1)에 의해 $u$는 조화함수이다.

(ii) $M$이 실수라 하자. $u_1$은 콤팩트 집합 $K$에서 연속이므로 $K$에서 $u_1 \ge \beta$인 실수 $\beta$가 있다. $(u_n(x_0))$은 위로 유계가 아니므로 $u_N(x_0) - u_1(x_0) \ge C(M - \beta)$인 자연수 $N$이 있다. 둘째 부등식을 $n = 1$, $m = N$으로 쓰면 $K$에서 $u_N - u_1 \ge M - \beta$이고, 따라서 $n \ge N$이면 $K$에서 $u_n \ge u_N \ge M$이다. $K = \emptyset$이면 따질 점이 없다.
:::

## 예시와 반례

:::example[증가하는 조화함수의 열과 그 극한]
$G = B((0, 0), 1)$이라 하고, [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 조화다항식으로
$$
u_n(x) = \sum_{k=1}^{n}2^{-k}\bigl(1 + \operatorname{hc}_k(x)\bigr)
$$
라 합니다. $G$에서 $|\operatorname{hc}_k| \le 1$이므로 열은 증가합니다. $u_n(0, 0) = \sum_{k=1}^{n}2^{-k} < 1$이므로 (4)의 (i)에 의해 극한은 조화함수입니다. $x = (r\cos\theta, r\sin\theta)$이면 $2^{-k}\operatorname{hc}_k(x) = (r/2)^k\cos(k\theta)$이므로, [[poisson-kernel|원판의 푸아송 핵]]의 (2)에 의해 극한은
$$
\begin{aligned}
&1 + \frac{\mathfrak{p}_{r/2}(\theta) - 1}{2} \\
&\quad = 1 + \frac{2x_1 - \lVert x \rVert^2}{(2 - x_1)^2 + x_2^2}
\end{aligned}
$$
입니다.
:::

:::counterexample[조화가 아닌 매끄러운 함수의 고른 극한]
$u_n(x) = \sqrt{x_1^2 + n^{-2}}$은 $\mathbb{R}^2$에서 두 번 연속미분가능합니다. $0 \le u_n(x) - |x_1| \le n^{-1}$이므로 $(u_n)$은 $\mathbb{R}^2$에서 $|x_1|$로 고르게 수렴합니다. 그러나 $|x_1|$은 $x_1 = 0$인 점에서 $x_1$에 대해 편미분할 수 없습니다. (1)과 (2)에서 $u_n$이 조화라는 가정을 "두 번 연속미분가능"으로 바꿀 수 없습니다.
:::

:::counterexample[콤팩트 부분집합마다 고르지만 전체에서는 고르지 않은 수렴]
$G = B((0, 0), 1)$에서 $u_n = \operatorname{hc}_n$이라 합니다. $K \subseteq G$가 공집합이 아닌 콤팩트 집합이면 $K$에서 $\lVert x \rVert$의 최댓값 $\rho$는 $1$보다 작고 $|u_n(x)| \le \rho^n$이므로, $K$ 위에서 $0$으로 고르게 수렴합니다. 그러나 $0 < s < 1$이면 $u_n(s, 0) = s^n$이어서 모든 $n$에서 $u_n(x) > \frac{1}{2}$인 점 $x \in G$가 있습니다. $G$ 전체에서는 고르게 수렴하지 않습니다.
:::

:::counterexample[떨어진 두 원판에서 증가하는 열]
$G = B((0, 0), 1) \cup B((3, 0), 1)$이고 $u_n$이 첫 원판에서 $0$, 둘째 원판에서 $n$이라 합니다. 열은 증가하고 $(0, 0)$에서 위로 유계이지만 $(3, 0)$에서는 유계가 아닙니다. (4)에는 $G$가 연결이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[점마다 감소하는 조화함수의 열에는 (4)를 어떻게 쓰는가?]
$(-u_n)$이 증가하는 조화함수의 열이므로 거기에 (4)를 씁니다. $(u_n(x_0))$이 아래로 유계인 점이 하나 있으면 콤팩트 부분집합마다 고르게 조화함수로 수렴하고, 그렇지 않은 점이 하나 있으면 콤팩트 부분집합마다 고르게 한없이 작아집니다.
:::

:::check[페예르 정리와 (3)으로 원판의 디리클레 문제의 해의 존재를 다시 얻을 수 있는가?]
있습니다. $\varphi$가 원 위의 연속함수이면 $\tilde{\varphi}$는 연속인 $2\pi$-주기함수이고, [[fejer-theorem|페예르 정리]]에 의해 유한 삼각합의 열이 $\tilde{\varphi}$로 고르게 수렴합니다. 푸리에 급수와 원판의 디리클레 문제의 (2)에 의해 각 유한 삼각합은 조화다항식으로 된 함수의 경계값입니다. 이 함수들은 원판의 경계에서 고르게 수렴하므로, (3)에 의해 닫힌 원판에서 고르게 수렴하고 그 극한이 $\varphi$를 경계값으로 하는 해입니다.
:::
