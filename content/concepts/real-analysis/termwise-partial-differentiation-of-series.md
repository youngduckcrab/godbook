---
title: 급수의 항별 편미분
title_en: Termwise Partial Differentiation of Series of Functions
aliases: [항별 편미분, 국소적으로 지배되는 함수열, 급수로 만든 해, 무한 개의 해의 중첩, termwise partial differentiation, locally dominated sequence of functions]
kind: theorem
field: real-analysis
msc: ["26B05", "40A30", "35A09"]
level: undergrad
summary: "점마다 그 둘레에서 수렴하는 급수 ΣMₖ 로 눌리는 연속함수열 (fₖ) 의 합은 연속이다. 편도함수들도 그렇게 눌리면 합을 항마다 편미분할 수 있고, 각 fₖ 가 선형 편미분방정식 Lu = 0 의 해이면 합도 해이다. 길이가 m 이하인 모든 편도함수가 눌리면 합은 m번 연속미분가능하다."
requires: [mathematical-induction, absolute-value, order-properties-of-reals, family-of-sets, finite-sums-of-functions, square-root-exists, real-number-arithmetic, interval, exponential-function, cosine-and-sine, derivatives-of-cosine-and-sine, limit-of-sequence, metric-space, open-ball, euclidean-metric-on-rn, metric-space-examples, continuous-map, pointwise-convergence, series-and-partial-sums, absolute-convergence, sum-of-a-series, partial-derivative, partial-differential-equation, open-set-in-metric-space, k-times-continuously-differentiable, series-indexed-from-zero, weierstrass-m-test, termwise-differentiation-of-series, continuity-of-maps-into-rn, uniform-limit-of-continuous-maps, subspace-and-continuity, composition-of-continuous-maps, continuity-agrees-with-analysis, derivative, ratio-test-for-series, rules-for-k-times-continuously-differentiable-maps, telescoping-sum]
proof: full
sources:
  - ref: trench-differential-equations-bvp
    loc: "The Heat Equation 절, Theorem 12.1.2 와 그 앞뒤 문단, book/chapters/12/12.1.tex:155–186; Exercise 12.1.54, book/chapters/12/12.1.tex:661–708; Laplace's Equation in Rectangular Coordinates 절, Example 12.3.9 와 풀이, book/chapters/12/12.3.tex:599–632"
    checked: original
    note: "출처의 정리는 한 변수 함수의 급수에 대한 것이다. 수렴하는 급수의 각 항의 도함수가 닫힌구간에서 연속이고 수렴하는 급수의 항 Mₙ 으로 눌리면 항마다 미분할 수 있다고 진술하고, 증명은 적지 않는다('We omit the proof'). 출처는 이 정리를 열방정식의 급수해에 x 로 두 번, t 로 한 번 쓴다. Exercise 12.1.54 는 t₀ > 0 을 정하고 t > t₀ 에서 미분한 뒤 t₀ 이 아무 양수여도 된다는 것으로 모든 t > 0 을 얻게 한다. 같은 연습문제는 끝에서 이 논법을 되풀이하면 t > 0 에서 x 와 t 로 몇 번이든 항마다 미분할 수 있다고 적는다. (5)가 말하는 여러 번의 미분과 같은 이야기이다. 이 항목의 '국소적으로 지배된다'는 그 논법을 정의로 옮긴 것이고, (1)이 그 꼴의 판정이다. Example 12.3.9 는 폭이 a 인 반무한 띠에서 급수 Σbₙe^{−nπy/a}sin(nπx/a) 를 유계인 formal solution 으로 정한다. 예시 '위 반평면의 조화함수로 된 급수'는 a = π 이고 모든 bₙ 이 1 인 이 꼴의 급수이다."
  - ref: mathlib4-harmonic-functions
    loc: "hasFDerivAt_tsum, SmoothSeries.lean:122; contDiff_tsum, SmoothSeries.lean:225; contDiff_tsum_of_eventually, SmoothSeries.lean:251"
    checked: original
    note: "hasFDerivAt_tsum 은 한 점에서 급수가 수렴하고 모든 항의 전미분이 공간 전체에서 하나의 합할 수 있는 수열로 눌리면 합의 전미분이 전미분들의 합이라는 것이고, contDiff_tsum 은 N 이하의 모든 k 에서 k계 도함수가 전체에서 눌릴 때 합이 Cᴺ 이라는 것이다. 이 항목의 (3)과 (5)는 누르는 급수를 점마다 그 둘레에서 잡고, 전미분 대신 편도함수로 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$(X, d)$는 [[metric-space|거리공간]]이고 $B(p, r)$는 그 [[open-ball|열린 공]]이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{R}^n$과 그 부분집합에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 부분공간 거리([[metric-space-examples]]의 (3))를 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 사상의 열은 [[pointwise-convergence|사상의 열과 점별 수렴]], 급수의 수렴은 [[series-and-partial-sums]], 절대수렴은 [[absolute-convergence]], 합의 기호 $\sum_{k=1}^{\infty}$은 [[sum-of-a-series]]의 것이다. 편도함수 $\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 번호 열 $\alpha$와 $\partial_\alpha$, 편도함수의 목록 $\mathcal{A}$, $\mathcal{A}^{\le m}$, "$\mathcal{A}$의 편도함수를 연속으로 갖는다", 선형 미분 연산자 $L$과 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이다.

**국소적으로 지배되는 함수열.** $(f_k)$가 $X$에서 $\mathbb{R}$로의 사상의 열이라 하자. $(f_k)$가 $X$에서 **국소적으로 지배된다**(locally dominated)는 것은 정확히, $X$의 모든 점 $p$에 대하여 양수 $r$과 실수열 $(M_k)$가 있어 $(M_k)$의 급수가 수렴하고, 모든 자연수 $k$와 $B(p, r)$의 모든 점 $x$에서
$$
|f_k(x)| \le M_k
$$
일 때이다. $r$과 $(M_k)$는 $p$에 따라 달라도 된다.

다음이 성립한다. (3)–(5)에서 $G$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 $(f_k)$는 $G$에서 $\mathbb{R}$로의 사상의 열이다.

1. (열린 덮개로 판정) $\mathcal{U}$가 $X$의 열린집합들의 집합이고 $\bigcup \mathcal{U} = X$라 하자. 모든 $U \in \mathcal{U}$에 대하여, 급수가 수렴하고 모든 $k$와 $U$의 모든 점 $x$에서 $|f_k(x)| \le M_k$인 실수열 $(M_k)$가 있으면, $(f_k)$는 $X$에서 국소적으로 지배된다. 특히 $\mathcal{U} = \{X\}$여도 된다.
2. (합의 연속) $f_k : X \to \mathbb{R}$가 모두 연속이고 $(f_k)$가 $X$에서 국소적으로 지배되면, $X$의 모든 점 $x$에서 $(f_k(x))$의 급수는 절대수렴하고,
   $$
   S(x) = \sum_{k=1}^{\infty} f_k(x)
   $$
   로 정한 함수 $S : X \to \mathbb{R}$는 연속이다.
3. (한 좌표에 대한 항별 편미분) $j \in \{1, \dots, n\}$이고, $G$의 모든 점 $x$에서 $(f_k(x))$의 급수가 수렴하며, 모든 $k$에서 $\partial_j f_k$가 $G$의 모든 점에서 있고 $\partial_j f_k : G \to \mathbb{R}$가 연속이며, $(\partial_j f_k)$가 $G$에서 국소적으로 지배된다고 하자. 그러면 $S(x) = \sum_{k=1}^{\infty} f_k(x)$로 정한 $S : G \to \mathbb{R}$에 대하여 $G$의 모든 점 $x$에서 $\partial_j S(x)$가 있고
   $$
   \partial_j S(x) = \sum_{k=1}^{\infty} \partial_j f_k(x)
   $$
   이며, $\partial_j S : G \to \mathbb{R}$는 연속이다.
4. (편도함수의 목록과 선형 방정식) $\mathcal{A}$가 편도함수의 목록이고, 모든 $f_k$가 $G$에서 $\mathcal{A}$의 편도함수를 연속으로 가지며, 모든 $\alpha \in \mathcal{A}$에서 $(\partial_\alpha f_k)$가 $G$에서 국소적으로 지배된다고 하자. 그러면 $S(x) = \sum_{k=1}^{\infty} f_k(x)$로 정한 $S : G \to \mathbb{R}$는 $G$에서 $\mathcal{A}$의 편도함수를 연속으로 갖고, 모든 $\alpha \in \mathcal{A}$와 $G$의 모든 점 $x$에서
   $$
   \partial_\alpha S(x) = \sum_{k=1}^{\infty} \partial_\alpha f_k(x)
   $$
   이다. $L$이 목록 $\mathcal{A}$를 갖는 $G$ 위의 선형 미분 연산자이면 $G$의 모든 점 $x$에서 $(Lf_k(x))$의 급수가 수렴하고
   $$
   LS(x) = \sum_{k=1}^{\infty} Lf_k(x)
   $$
   이다. 특히 모든 $f_k$가 $G$에서 $Lu = 0$의 해이면 $S$도 그렇다.
5. ($m$번 연속미분가능) $m$이 $0$ 이상인 정수이고, 모든 $f_k$가 $m$번 [[k-times-continuously-differentiable|연속미분가능]]하며, 길이가 $m$ 이하인 모든 번호 열 $\alpha$에서 $(\partial_\alpha f_k)$가 $G$에서 국소적으로 지배되면, $S$는 $m$번 연속미분가능하고 그런 모든 $\alpha$에서 (4)의 식이 성립한다.
6. (0부터 번호가 붙은 열) (1)–(5)와 정의는 [[finite-sums-of-functions|0부터 번호가 붙은 사상의 열]] $(f_k)_{k \ge 0}$, 0부터 번호가 붙은 수열 $(M_k)_{k \ge 0}$, 합 $\sum_{k=0}^{\infty}$([[series-indexed-from-zero]])에 대해서도 그대로 성립한다.
:::

:::english
$(X, d)$ is a metric space with open balls $B(p, r)$; subsets of $\mathbb{R}^n$ carry the Euclidean metric. Index words $\alpha$, $\partial_\alpha$, lists $\mathcal{A}$ and $\mathcal{A}^{\le m}$, linear differential operators $L$ and solutions are those of the entry on partial differential equations and classical solutions.

**Locally dominated sequences of functions.** A sequence $(f_k)$ of maps $X \to \mathbb{R}$ is **locally dominated** on $X$ exactly when for every $p \in X$ there are $r > 0$ and a sequence $(M_k)$ of real numbers whose series converges such that $|f_k(x)| \le M_k$ for all $k$ and all $x \in B(p, r)$. Both $r$ and $(M_k)$ may depend on $p$.

In (3)–(5), $G$ is an open set of $\mathbb{R}^n$ and $(f_k)$ is a sequence of maps $G \to \mathbb{R}$.

1. (Criterion by an open cover) Let $\mathcal{U}$ be a set of open sets of $X$ with $\bigcup \mathcal{U} = X$. If for every $U \in \mathcal{U}$ there is a sequence $(M_k)$ whose series converges with $|f_k(x)| \le M_k$ for all $k$ and all $x \in U$, then $(f_k)$ is locally dominated on $X$. In particular $\mathcal{U} = \{X\}$ is allowed.
2. (Continuity of the sum) If all $f_k : X \to \mathbb{R}$ are continuous and $(f_k)$ is locally dominated on $X$, then the series of $(f_k(x))$ converges absolutely for every $x \in X$, and $S : X \to \mathbb{R}$, $S(x) = \sum_{k=1}^{\infty} f_k(x)$, is continuous.
3. (Termwise partial differentiation in one coordinate) Let $1 \le j \le n$. Suppose that the series of $(f_k(x))$ converges for every $x \in G$, that every $\partial_j f_k$ exists at all points of $G$ and is continuous on $G$, and that $(\partial_j f_k)$ is locally dominated on $G$. Then for $S(x) = \sum_{k=1}^{\infty} f_k(x)$ the partial derivative $\partial_j S(x)$ exists and equals $\sum_{k=1}^{\infty} \partial_j f_k(x)$ for every $x \in G$, and $\partial_j S : G \to \mathbb{R}$ is continuous.
4. (Lists of partial derivatives and linear equations) Let $\mathcal{A}$ be a list of partial derivatives. Suppose every $f_k$ has the partial derivatives of $\mathcal{A}$ continuously on $G$ and $(\partial_\alpha f_k)$ is locally dominated on $G$ for every $\alpha \in \mathcal{A}$. Then $S(x) = \sum_{k=1}^{\infty} f_k(x)$ has the partial derivatives of $\mathcal{A}$ continuously on $G$, and $\partial_\alpha S(x) = \sum_{k=1}^{\infty} \partial_\alpha f_k(x)$ for all $\alpha \in \mathcal{A}$ and $x \in G$. If $L$ is a linear differential operator on $G$ with list $\mathcal{A}$, then the series of $(Lf_k(x))$ converges and $LS(x) = \sum_{k=1}^{\infty} Lf_k(x)$ for every $x \in G$. In particular, if every $f_k$ is a solution of $Lu = 0$ on $G$, then so is $S$.
5. ($m$ times continuously differentiable) Let $m \ge 0$ be an integer. If every $f_k$ is $m$ times continuously differentiable and $(\partial_\alpha f_k)$ is locally dominated on $G$ for every index word $\alpha$ of length at most $m$, then $S$ is $m$ times continuously differentiable and the formula of (4) holds for all these $\alpha$.
6. (Sequences indexed from zero) The definition and (1)–(5) hold likewise for sequences of maps $(f_k)_{k \ge 0}$ and of numbers $(M_k)_{k \ge 0}$ indexed from zero and sums $\sum_{k=0}^{\infty}$.
:::

## 직관

편미분방정식의 해를 급수로 만들면 두 가지를 물어야 합니다. 합이 연속인가, 그리고 합의 편도함수가 항마다 편미분한 것의 합인가 하는 것입니다. 유한 개의 합에서는 당연한 일이지만 무한 합에서는 깨질 수 있습니다.

바이어슈트라스 M 판정법은 정의역 전체에서 하나의 급수로 눌러야 합니다. 그런데 $t > 0$에서 정해진 급수는 $t$가 $0$에 가까워지면 누르는 상수가 끝없이 나빠지는 일이 많습니다. 연속과 편도함수는 점 둘레만 보면 되는 성질이므로, 점마다 그 둘레에서만 누르면 충분합니다. 보통은 양수 $\delta$를 정하고 $t > \delta$에서 누른 다음, 이런 집합들이 $t > 0$을 모두 덮는다고 말하면 됩니다((1)).

(3)에서는 편도함수의 급수를 누르는 것이 핵심이고, 원래의 급수는 점마다 수렴하기만 하면 됩니다. 편도함수의 급수를 고르게 더할 수 있으면, 그것을 적분해 원래의 합을 되찾을 수 있기 때문입니다. (4)는 이것을 목록의 순서대로 되풀이한 것이고, 무한 개의 해를 더하는 중첩의 원리입니다.

(2)에서 $X$는 열린집합이 아니어도 됩니다. 그래서 초기 시각이나 경계까지 합이 연속인지를 같은 방법으로 볼 수 있습니다.

## 증명

:::idea
점 하나를 고정하고 그 둘레의 공에서 [[weierstrass-m-test|바이어슈트라스 M 판정법]]을 씁니다. 편미분은 점을 지나는 좌표 방향의 짧은 선분 위의 한 변수 문제이므로 [[termwise-differentiation-of-series|함수항 급수의 항별 미분]]으로 갑니다.
:::

:::hint
$q \in G$에서 $\tau \in [-\eta, \eta]$의 함수 $f_k(q + \tau e_j)$를 보세요. $\eta$를 작게 잡으면 도함수들이 하나의 급수로 눌립니다.
:::

:::proof
**1의 증명.** $p \in X$이면 $p \in U$인 $U \in \mathcal{U}$가 있고, $U$가 열린집합이므로 $B(p, r) \subseteq U$인 양수 $r$이 있다. $U$에 대한 $(M_k)$가 $B(p, r)$에서도 조건을 만족한다. $X$는 $X$의 열린집합이므로 $\mathcal{U} = \{X\}$여도 된다.

**2의 증명.** $p \in X$라 하고 정의의 $r$과 $(M_k)$를 하나 잡아 $V = B(p, r)$라 하자. $V$로 제한한 열 $(f_k|_V)$에 [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (1), (2)를 쓰면, $V$의 모든 점 $x$에서 $(f_k(x))$의 급수는 절대수렴하고 부분합 함수의 열은 $V$ 위에서 $S|_V$로 고르게 수렴한다. 부분합 함수는 연속함수의 유한 합이므로 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 귀납). [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)에 의해 $S|_V$는 연속이다. $V$는 $p$를 품는 $X$의 열린집합이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (4)에 의해 $S$는 $p$에서 연속이다. $p$는 $X$의 아무 점이다.

**3의 증명.** $q \in G$를 고정한다. $B(q, \rho) \subseteq G$인 양수 $\rho$를 잡고, $(\partial_j f_k)$가 $q$ 둘레에서 지배되는 $r$과 $(M_k)$를 잡아 $\eta = \frac{1}{2}\min\{r, \rho\}$로 둔다. $\tau \in [-\eta, \eta]$이면 $\lVert (q + \tau e_j) - q \rVert = |\tau| < \min\{r, \rho\}$이므로 $q + \tau e_j \in G$이고 $|\partial_j f_k(q + \tau e_j)| \le M_k$이다.
$$
\begin{gathered}
g_k(\tau) = f_k(q + \tau e_j) \\
(\tau \in [-\eta, \eta])
\end{gathered}
$$
로 두면, [[partial-derivative|편도함수와 방향 미분계수]]의 (2)에 의해 $g_k$는 미분가능하고 $g_k'(\tau) = \partial_j f_k(q + \tau e_j)$이다. $\tau$에서의 값이 $q + \tau e_j$인 함수는 연속이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (ii)) [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $g_k'$은 연속이고, $g_k$는 연속미분가능하다([[continuity-agrees-with-analysis]]에 의해 실함수의 두 연속은 같은 말이다). $|g_k'(\tau)| \le M_k$이므로 [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (2)에 의해 $(g_k')$의 함수항 급수는 $[-\eta, \eta]$ 위에서 고르게 수렴하고, 가정에 의해 $(g_k(0))$의 급수는 수렴한다. [[termwise-differentiation-of-series|함수항 급수의 항별 미분]]의 (1)을 $c = 0$으로 쓰면, $\tau$에서의 값이 $\sum_{k=1}^{\infty} g_k(\tau) = S(q + \tau e_j)$인 함수는 $0$에서 미분가능하고 그 미분계수는 $\sum_{k=1}^{\infty} g_k'(0) = \sum_{k=1}^{\infty} \partial_j f_k(q)$이다. 열린구간 $(-\eta, \eta)$로 제한해도 $0$에서의 미분계수는 같으므로([[derivative|미분계수와 도함수]]의 (2)) $\partial_j S(q)$가 있고 원하는 식이 성립한다.

$q$는 $G$의 아무 점이므로 $\partial_j S : G \to \mathbb{R}$는 $(\partial_j f_k)$의 합이고, (2)를 $X = G$와 $(\partial_j f_k)$에 써서 연속이다.

**4의 증명.** $\alpha \in \mathcal{A}$의 길이에 대한 귀납으로, $\partial_\alpha S$가 $G$에서 있고 $\sum_{k=1}^{\infty} \partial_\alpha f_k(x)$와 같으며 연속임을 보인다. 길이가 $0$이면 (2)이다. $\alpha = (i_1, \dots, i_r)$이고 $r \ge 1$이라 하자. 꼬리 $\alpha' = (i_2, \dots, i_r)$도 $\mathcal{A}$의 원소이므로 귀납 가정에 의해 $\partial_{\alpha'} S(x) = \sum_{k=1}^{\infty} \partial_{\alpha'} f_k(x)$이다. $G$의 모든 점에서 $\partial_{i_1}(\partial_{\alpha'} f_k) = \partial_\alpha f_k$가 있고 연속이며 $(\partial_\alpha f_k)$는 국소적으로 지배되므로, (3)을 열 $(\partial_{\alpha'} f_k)$와 $j = i_1$에 쓰면 $\partial_{i_1}(\partial_{\alpha'} S) = \sum_{k=1}^{\infty} \partial_\alpha f_k$이고 연속이다. 왼쪽은 $\partial_\alpha S$이다.

$L = \sum_{\alpha \in \mathcal{A}} c_\alpha\,\partial_\alpha$라 하자. 점 $x$를 고정하면 $\mathcal{A}$는 유한집합이므로 급수의 선형성([[sum-of-a-series]]의 (3))을 $\mathcal{A}$의 원소의 개수만큼 되풀이해 $(Lf_k(x))$의 급수가 수렴하고
$$
\begin{aligned}
LS(x) &= \sum_{\alpha \in \mathcal{A}} c_\alpha(x) \sum_{k=1}^{\infty} \partial_\alpha f_k(x) \\
&= \sum_{k=1}^{\infty} Lf_k(x)
\end{aligned}
$$
를 얻는다. 모든 $Lf_k = 0$이면 $LS = 0$이다.

**5의 증명.** [[partial-differential-equation|편미분방정식과 고전적 해]]의 (1)의 (iii)에 의해 $m$번 연속미분가능하다는 것은 $\mathcal{A}^{\le m}$의 편도함수를 연속으로 갖는다는 것과 같다. (4)를 $\mathcal{A} = \mathcal{A}^{\le m}$에 쓴다.

**6의 증명.** $k$번째 항이 $f_{k-1}$인 열과 $M_{k-1}$인 수열에 (1)–(5)를 쓴다. $\sum_{k=0}^{\infty} x_k$는 $k$번째 항이 $x_{k-1}$인 수열의 급수의 합이다([[series-indexed-from-zero]]의 정의).
:::

## 예시와 반례

:::example[위 반평면의 조화함수로 된 급수]
$G = \{x \in \mathbb{R}^2 : x_2 > 0\}$에서 $f_k(x) = \exp(-kx_2)\sin kx_1$로 둡시다. $\partial_1\partial_1 f_k = -k^2f_k$이고 $\partial_2\partial_2 f_k = k^2f_k$이므로 $f_k$는 $G$에서 라플라스 방정식의 해입니다. $\delta > 0$이고 $U_\delta = \{x \in G : x_2 > \delta\}$이면, $U_\delta$에서 길이가 $2$ 이하인 모든 $\partial_\alpha f_k$의 절댓값은 $M_k = k^2\exp(-k\delta)$ 이하입니다. $M_{k+1}/M_k = (1 + 1/k)^2\exp(-\delta)$는 $\exp(-\delta) < 1$로 수렴하므로 [[ratio-test-for-series|급수의 비 판정법]]에 의해 $(M_k)$의 급수는 수렴합니다.

집합 $U_\delta$들은 $G$를 덮으므로 (1)과 (4)에 의해 $S(x) = \sum_{k=1}^{\infty} \exp(-kx_2)\sin kx_1$은 $G$ 위의 조화함수입니다. $G$ 전체에서 한꺼번에 누르는 급수는 없습니다. $k$를 정하고 $x_1 = \pi/(2k)$로 두면 $f_k(x) = \exp(-kx_2)$이고, $x_2$를 $0$에 가깝게 잡으면 이 값이 $1$에 얼마든지 가까워져 $M_k \ge 1$이어야 하기 때문입니다.
:::

:::counterexample[합이 절댓값 함수가 되는 매끄러운 함수의 급수]
$\mathbb{R}^2$에서 $g_k(x) = \sqrt{x_1^2 + k^{-2}}$로 두고, $f_1 = g_1$, $k \ge 2$이면 $f_k = g_k - g_{k-1}$이라 합시다. 근호 안이 양수이고, $(0, \infty)$에서 $t$의 제곱근은 두 번 미분가능하며 그 이계도함수가 연속이므로, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (6)과 (2)에 의해 모든 $f_k$는 두 번 연속미분가능합니다. $a > b > 0$이면
$$
\begin{aligned}
&\sqrt{x_1^2 + a^2} - \sqrt{x_1^2 + b^2} \\
&\quad = \frac{a^2 - b^2}{\sqrt{x_1^2 + a^2} + \sqrt{x_1^2 + b^2}} \\
&\quad \le a - b
\end{aligned}
$$
이므로 $k \ge 2$에서 $|f_k(x)| \le (k-1)^{-1} - k^{-1}$이고, 이 수들의 급수는 수렴합니다. $f_1$은 연속이므로 점마다 그 둘레에서 유계입니다. 따라서 $(f_k)$는 국소적으로 지배되고 합은 연속입니다. $k$번째 부분합이 $g_k(x)$이므로([[telescoping-sum|망원 합]]의 (1)) 합은 $|x_1|$이고, $x_1 = 0$인 점에서 $\partial_1 S$가 없습니다. (3)의 가정 가운데 $(\partial_1 f_k)$가 국소적으로 지배된다는 것이 빠졌습니다. 함수들만 누르고 편도함수를 누르지 않으면 항별 편미분을 할 수 없습니다.
:::

## 확인 질문

:::check[N 보다 큰 모든 k 에서 f_k 가 영함수이고 f_k 가 모두 연속이면 이 열은 국소적으로 지배되는가?]
그렇습니다. 점 $p$를 정합시다. $k \le N$마다 $f_k$는 $p$에서 연속이므로 $|f_k(x)| \le |f_k(p)| + 1$인 공 $B(p, r_k)$가 있습니다. $r$을 $r_1, \dots, r_N$ 가운데 가장 작은 것으로, $M_k$를 $k \le N$이면 $|f_k(p)| + 1$, $k > N$이면 $0$으로 두면 됩니다($N = 0$이면 $r = 1$). 그래서 유한 합은 (2)–(5)의 특별한 경우입니다.
:::

:::check[(3) 의 가정에서 S 는 연속인가?]
아닐 수 있습니다. $n = 2$이고 $h : \mathbb{R} \to \mathbb{R}$가 연속이 아닌 함수일 때 $f_k(x) = 2^{-k}h(x_2)$로 두면 $\partial_1 f_k = 0$이므로 $j = 1$에서 (3)의 가정이 모두 성립하지만, $S(x) = h(x_2)$는 연속이 아닙니다. (3)이 말하는 것은 $\partial_1 S$의 연속뿐입니다. (4)에서는 $\emptyset \in \mathcal{A}$라서 $(f_k)$ 자신도 연속이고 국소적으로 지배된다고 가정하므로 $S$가 연속입니다.
:::
