---
title: 유일 에르고딕 사상
title_en: Uniquely Ergodic Maps
aliases: [유일 에르고딕성, 유일하게 에르고딕인 사상, 불변 평균, unique ergodicity, uniquely ergodic, invariant mean, invariant positive functional]
kind: definition
field: dynamical-systems
msc: ["37A25", "37B05", "46A22"]
level: undergrad
summary: "콤팩트 거리공간의 연속 사상에서, 연속함수에 평균값을 주는 방법 가운데 사상에 불변인 것이 하나뿐이면 유일 에르고딕이라 한다. 모든 연속함수의 시간 평균이 상수로 고르게 수렴하면 유일 에르고딕이고, 조밀한 수열이 주어져 있으면 거꾸로도 성립함을 증명한다."
requires: [compact-metric-space-sequences, continuous-map, composition-of-continuous-maps, space-of-bounded-functions-is-banach, linear-map, iterates-of-a-map, measure-preserving-map, ergodic-map, separable-normed-space, weakly-convergent-subsequence, subsequence, cauchy-iff-convergent, limit-of-sum-and-product, limits-preserve-inequalities, distance-to-a-set]
sources:
  - ref: kocsard-ergodic-theory
    loc: "9절 첫머리와 Theorem 9.1 (pp.49–50), 4.1절 Periodic orbits (p.15), 6절 Theorem 6.1 (p.26)"
    checked: original
    note: "출처는 불변인 확률측도가 하나뿐인 가측사상을 유일 에르고딕이라 하고, 콤팩트 거리공간의 연속 사상에서 이것이 연속함수의 시간 평균이 상수로 점마다, 또는 고르게 수렴하는 것과 같다고 진술한다. 증명은 확률측도의 공간이 약한-* 위상으로 콤팩트라는 것과 버코프의 정리를 쓴다. 이 항목은 측도 대신 연속함수 위의 불변 평균으로 정의하고, 콤팩트성 대신 주어진 조밀한 수열과 대각선 부분수열을 쓴다. (3)의 (ii)에서 평균이 어긋나는 궤도로 다른 불변 평균을 만드는 생각은 출처의 (1)에서 (2)로 가는 증명과 같다. 출처는 점 하나를 정해 두고, 이 항목은 n 마다 점을 달리 뽑는다. Theorem 6.1 은 불변인 보렐 확률측도가 있다는 것으로 (3)의 (i)에 해당하고, 4.1절의 궤도 한 바퀴에 고르게 준 확률은 (4)의 불변 평균에 해당한다."
  - ref: shi-ergodic-theory-notes
    loc: "Lemma 6.1 (p.12)"
    checked: original
    note: "콤팩트 거리공간의 연속 사상에 불변인 확률측도가 있다는 것을, 점 하나의 궤도의 처음 N 개에 고르게 준 확률들의 집적점으로 보인다. (3)의 (i)에 해당한다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, Theorem C.15 (p.231)"
    checked: original
    note: "콤팩트 거리공간에 불변인 확률측도가 있다는 크릴로프와 보골류보프의 정리이다. 확률측도를 T 로 옮긴 것들의 평균의 집적점을 잡는 증명이고, (3)의 (i)에 해당한다. 이어서 에르고딕인 측도가 하나뿐인지를 물음으로 던진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콤팩트 거리공간은 [[compact-metric-space-sequences|콤팩트 거리공간의 수열에 관한 정리]]의 것이고 거리위상을 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. $X$가 콤팩트 거리공간이고 $X \ne \emptyset$일 때, $C(X)$는 연속함수 $X \to \mathbb{R}$ 전체의 벡터공간이고 고른 노름 $\lVert f \rVert_\infty = \sup\{|f(x)| : x \in X\}$를 준다([[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (4)에서 $Z = X$, $Y = \mathbb{R}$로 둔 것). 선형은 [[linear-map|선형사상]], 반복 $T^k$은 [[iterates-of-a-map|함수의 반복과 궤도]], 시간 평균 $\operatorname{Av}_n f$는 [[measure-preserving-map|보측변환]], 조밀한 수열은 [[separable-normed-space|가분 노름공간]]의 것이다. 실수 $c$는 값이 $c$인 상수함수도 나타낸다. 아래에서 $X$는 공집합이 아닌 콤팩트 거리공간이고 $T : X \to X$는 연속이다. $f \in C(X)$이면 $f \circ T$와 $\operatorname{Av}_n f$도 $C(X)$의 원소이다.

**불변 평균.** 함수 $L : C(X) \to \mathbb{R}$가 $T$의 **불변 평균**(invariant mean)인 것은 정확히 다음 네 조건이 성립할 때이다.

- (IM1) $L$은 선형이다.
- (IM2) $f \in C(X)$의 모든 값이 $0$ 이상이면 $L(f) \ge 0$이다.
- (IM3) $L(1) = 1$이다.
- (IM4) 모든 $f \in C(X)$에서 $L(f \circ T) = L(f)$이다.

**유일 에르고딕.** $T$가 **유일 에르고딕**(uniquely ergodic)인 것은 정확히 $T$의 불변 평균이 하나이고 하나뿐일 때이다.

**흔한 정의와의 차이.** 보통은 $T$에 불변인 보렐 확률측도가 하나뿐일 때를 유일 에르고딕이라 한다. 이 항목은 측도 대신 연속함수에 평균값을 주는 함수 $L$로 정의한다. 두 정의가 같다는 것은 이 항목에서 말하지 않는다.

다음이 성립한다. $n$은 자연수이다.

1. (평균의 크기) $L$이 $T$의 불변 평균이면 모든 $f \in C(X)$에서 $|L(f)| \le \lVert f \rVert_\infty$이고 $L(\operatorname{Av}_n f) = L(f)$이다.
2. (고르게 수렴하면 유일하다) 모든 $f \in C(X)$에 대하여 $\lVert \operatorname{Av}_n f - c \rVert_\infty$가 $n$이 커질 때 $0$으로 수렴하는 실수 $c$가 있다고 하자. 그러면 이런 $c$는 $f$마다 하나뿐이고, $T$는 유일 에르고딕이며, $f$에 $c$를 대응시키는 함수가 그 하나뿐인 불변 평균이다.
3. (조밀한 수열이 주어져 있을 때) $X$에서 조밀한 수열 $(y_i)$와 $C(X)$에서 조밀한 수열 $(f_i)$가 주어져 있다고 하자.
   - (i) $T$의 불변 평균이 있다.
   - (ii) $T$가 유일 에르고딕이고 $L$이 그 불변 평균이면, 모든 $f \in C(X)$에서 $\lVert \operatorname{Av}_n f - L(f) \rVert_\infty$는 $0$으로 수렴한다.
4. (제자리로 오는 점) $x \in X$이고 $d$가 자연수이며 $T^d(x) = x$이면
   $$
   L_{x,d}(f) = \frac{1}{d} \sum_{k=0}^{d-1} f(T^k(x))
   $$
   로 정한 $L_{x,d}$는 $T$의 불변 평균이다. $y \in X$와 자연수 $d'$도 $T^{d'}(y) = y$를 만족하고 $y$가 $x$의 궤도에 들지 않으면 $L_{x,d} \ne L_{y,d'}$이고, $T$는 유일 에르고딕이 아니다.
:::

:::english
Compact metric spaces, with the metric topology, and continuous maps are as defined earlier on this site. If $X$ is a nonempty compact metric space, $C(X)$ is the vector space of all continuous functions $X \to \mathbb{R}$ with the uniform norm $\lVert f \rVert_\infty = \sup\{|f(x)| : x \in X\}$. Linear maps, the iterates $T^k$, the time averages $\operatorname{Av}_n f$ and dense sequences are as defined earlier; a real number $c$ also denotes the constant function with value $c$. Below, $X$ is a nonempty compact metric space and $T : X \to X$ is continuous. If $f \in C(X)$, then $f \circ T$ and $\operatorname{Av}_n f$ are also elements of $C(X)$.

**Invariant means.** A function $L : C(X) \to \mathbb{R}$ is an **invariant mean** of $T$ if and only if the following four conditions hold.

- (IM1) $L$ is linear.
- (IM2) If all values of $f \in C(X)$ are nonnegative, then $L(f) \ge 0$.
- (IM3) $L(1) = 1$.
- (IM4) $L(f \circ T) = L(f)$ for every $f \in C(X)$.

**Unique ergodicity.** $T$ is **uniquely ergodic** if and only if $T$ has one and only one invariant mean.

**Difference from the usual definition.** Usually $T$ is called uniquely ergodic when there is only one Borel probability measure invariant under $T$. This entry uses functions $L$ that assign mean values to continuous functions instead of measures. It makes no claim that the two definitions agree.

The following hold. Here $n$ is a natural number.

1. (Size of a mean) If $L$ is an invariant mean of $T$, then $|L(f)| \le \lVert f \rVert_\infty$ and $L(\operatorname{Av}_n f) = L(f)$ for every $f \in C(X)$.
2. (Uniform convergence gives uniqueness) Suppose that for every $f \in C(X)$ there is a real number $c$ such that $\lVert \operatorname{Av}_n f - c \rVert_\infty$ converges to $0$ as $n$ grows. Then this $c$ is unique for each $f$, $T$ is uniquely ergodic, and the function sending $f$ to $c$ is its only invariant mean.
3. (When dense sequences are given) Suppose that a dense sequence $(y_i)$ in $X$ and a dense sequence $(f_i)$ in $C(X)$ are given.
   - (i) $T$ has an invariant mean.
   - (ii) If $T$ is uniquely ergodic with invariant mean $L$, then $\lVert \operatorname{Av}_n f - L(f) \rVert_\infty$ converges to $0$ for every $f \in C(X)$.
4. (Points that return) If $x \in X$, $d$ is a natural number and $T^d(x) = x$, then
   $$
   L_{x,d}(f) = \frac{1}{d} \sum_{k=0}^{d-1} f(T^k(x))
   $$
   defines an invariant mean $L_{x,d}$ of $T$. If $y \in X$ and a natural number $d'$ also satisfy $T^{d'}(y) = y$, and $y$ is not in the orbit of $x$, then $L_{x,d} \ne L_{y,d'}$ and $T$ is not uniquely ergodic.
:::

## 직관

공원의 자리마다 기온이 있고, 산책하는 사람이 규칙 $T$에 따라 자리를 옮긴다고 합시다. $f(x)$는 자리 $x$의 기온이고 $L$은 공원의 평균 기온을 매기는 방법입니다. 조건 네 개는 상식적인 요구입니다. 기온을 더하면 평균도 더해지고, 모두 영상이면 평균도 영하가 아니며, 어디나 $1$도이면 평균도 $1$도이고, 모두가 한 걸음씩 옮겨 가서 재어도 평균은 그대로입니다.

이런 방법이 여럿 있을 수 있습니다. 어떤 자리에 가만히 서 있는 사람이 있으면 그 자리의 기온만 읽는 것도 $T$에 불변인 평균입니다. 유일 에르고딕은 이런 방법이 하나밖에 없다는 뜻입니다. 그러면 누가 어디서 출발하든 오래 걸으며 잰 평균은 그 하나로 갈 수밖에 없습니다. 만일 아주 오래 걸은 뒤에도 평균이 다른 사람이 거듭 나타나면, 그 사람들의 기록에서 또 하나의 불변 평균을 만들어 낼 수 있기 때문입니다. (3)의 (ii)가 이 말을 증명한 것입니다.

[[ergodic-map|에르고딕]]은 확률을 하나 정해 두고 그 확률로 거의 모든 출발점을 말합니다. 유일 에르고딕은 확률을 정하지 않은 사상 자체의 성질이고, 예외인 출발점이 없습니다.

## 성질의 증명

:::idea
시간 평균은 $T$를 한 번 합성해도 $\tfrac{2}{n} \lVert f \rVert_\infty$ 이하로만 바뀐다. 그래서 $n$이 커지는 시간 평균의 극한은 무엇이든 불변 평균이 된다. 극한이 없으면 조밀한 수열의 함수들에서 모두 수렴하는 부분수열을 잡는다.
:::

:::hint
(2)에서 $M$이 불변 평균이면 $M(\operatorname{Av}_n f - c)$를 두 가지로 계산하여라.
:::

:::hint
(3)의 (ii)에서 고른 수렴이 깨지면, 끝없이 많은 $n$에서 $|\operatorname{Av}_n f(y_i) - L(f)| > \varepsilon$인 $y_i$가 있다. $n$마다 가장 작은 번호 $i$를 잡고 이 점들에서의 시간 평균을 모아라.
:::

:::proof
$f \in C(X)$이면 $f \circ T^k$은 연속이고([[iterates-of-a-map|함수의 반복과 궤도]]의 (3)과 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)) $C(X)$는 벡터공간이므로 $\operatorname{Av}_n f \in C(X)$이다. 모든 점에서 $|f(T^k(x))| \le \lVert f \rVert_\infty$이므로 $\lVert \operatorname{Av}_n f \rVert_\infty \le \lVert f \rVert_\infty$이다. [[measure-preserving-map|보측변환]]의 (6)의 (i)의 등식에서 모든 $n$과 $x \in X$에 대하여
$$
\begin{aligned}
&|\operatorname{Av}_n (f \circ T)(x) - \operatorname{Av}_n f(x)| \\
&\quad = \tfrac{1}{n} |f(T^n(x)) - f(x)| \\
&\quad \le \tfrac{2}{n} \lVert f \rVert_\infty
\end{aligned}
$$
이다. 이 부등식을 (가)라 하자.

**(1)** $a = \lVert f \rVert_\infty$라 하면 $a - f$와 $a + f$의 값은 모두 $0$ 이상이다. (IM1)–(IM3)에 의해 $a - L(f) \ge 0$이고 $a + L(f) \ge 0$이다. (IM4)를 거듭 쓰면 $0$ 이상인 모든 정수 $k$에서 $L(f \circ T^k) = L(f)$이고, 이것을 $k = 0, \dots, n - 1$에서 더해 $n$으로 나누면 $L(\operatorname{Av}_n f) = L(f)$이다.

**(2)** $c$와 $c'$이 모두 조건을 만족하면 $|c - c'| \le \lVert \operatorname{Av}_n f - c \rVert_\infty + \lVert \operatorname{Av}_n f - c' \rVert_\infty$이고 오른쪽은 $0$으로 수렴하므로 $c = c'$이다. 그래서 $f$에 $c$를 대응시키는 함수 $L : C(X) \to \mathbb{R}$가 있다.

$L$은 불변 평균이다. $X \ne \emptyset$이므로 점 $x_0 \in X$를 하나 잡으면 모든 $f$에서 $L(f) = \lim_{n \to \infty} \operatorname{Av}_n f(x_0)$이다. $\operatorname{Av}_n f(x_0)$은 $f$에 대하여 선형이고, $f$의 값이 모두 $0$ 이상이면 $0$ 이상이며, $f = 1$이면 $1$이다. 따라서 극한도 그렇다([[limit-of-sum-and-product|극한의 사칙연산]], [[limits-preserve-inequalities|극한과 부등식]]). (가)에서 $L(f \circ T) = L(f)$이다.

$M$도 불변 평균이면 (1)에 의해 모든 $n$에서
$$
\begin{aligned}
&|M(f) - L(f)| \\
&\quad = |M(\operatorname{Av}_n f - L(f))| \\
&\quad \le \lVert \operatorname{Av}_n f - L(f) \rVert_\infty
\end{aligned}
$$
이다. 가운데의 $L(f)$는 상수함수이고 $M(L(f)) = L(f)$이다. 오른쪽은 $0$으로 수렴하므로 $M = L$이다.

**(3)** 먼저 다음을 보인다.

*극한으로 만든 불변 평균.* $(n_k)$가 [[subsequence|첨자열]]이고 $(x_k)$가 $X$의 수열이면, 첨자열 $r$과 $T$의 불변 평균 $M$이 있어 모든 $f \in C(X)$에서
$$
\begin{aligned}
&M(f) \\
&\quad = \lim_{j \to \infty} \operatorname{Av}_{n_{r(j)}} f(x_{r(j)})
\end{aligned}
$$
이다.

자연수 $i$, $k$에 대하여 $\alpha_i(k) = \operatorname{Av}_{n_k} f_i(x_k)$로 두자. $|\alpha_i(k)| \le \lVert f_i \rVert_\infty$이므로 $\alpha_i$는 유계인 실수열이다. [[weakly-convergent-subsequence|약하게 수렴하는 부분수열]]의 (2)에 의해, 모든 $i$에서 $(\alpha_i(r(j)))_j$가 수렴하는 첨자열 $r$이 있다. $f \in C(X)$에 대하여 $a_j(f) = \operatorname{Av}_{n_{r(j)}} f(x_{r(j)})$라 하자. $\varepsilon > 0$이면 $\lVert f - f_i \rVert_\infty < \varepsilon$인 $i$가 있고, 모든 $j$에서 $|a_j(f) - a_j(f_i)| \le \varepsilon$이다. 따라서 모든 $j$, $j'$에서
$$
\begin{aligned}
&|a_j(f) - a_{j'}(f)| \\
&\quad \le 2\varepsilon + |a_j(f_i) - a_{j'}(f_i)|
\end{aligned}
$$
이다. $a_j(f_i) = \alpha_i(r(j))$는 수렴하므로 $j$, $j'$이 충분히 크면 오른쪽은 $3\varepsilon$보다 작다. 곧 $(a_j(f))_j$는 코시 수열이고 수렴한다([[cauchy-iff-convergent|코시 수열의 수렴]]). 그 극한을 $M(f)$라 하자. $a_j$는 선형이고, 값이 모두 $0$ 이상인 $f$에서 $0$ 이상이며, $a_j(1) = 1$이므로 $M$은 (IM1)–(IM3)을 만족한다. $n_{r(j)} \ge j$이므로 (가)에 의해 $|a_j(f \circ T) - a_j(f)| \le \tfrac{2}{j} \lVert f \rVert_\infty$이고, $M$은 (IM4)도 만족한다.

(i) $n_k = k$, $x_k = y_1$로 두고 이것을 쓴다.

(ii) $\lVert \operatorname{Av}_n f - L(f) \rVert_\infty$가 $0$으로 수렴하지 않는 $f \in C(X)$가 있다고 하자. 그러면 $\varepsilon > 0$이 있어 $\lVert \operatorname{Av}_n f - L(f) \rVert_\infty > \varepsilon$인 자연수 $n$이 무한히 많다. 이런 $n$을 작은 것부터 차례로 $n_1 < n_2 < \cdots$라 하자. $k$마다 $U_k = \{x \in X : |\operatorname{Av}_{n_k} f(x) - L(f)| > \varepsilon\}$은 $\operatorname{Av}_{n_k} f$가 연속이므로 열린집합이고, 노름이 상한이므로 공집합이 아니다. $(y_i)$가 조밀하므로 $y_i \in U_k$인 $i$가 있다. 그 가운데 가장 작은 $i$의 $y_i$를 $x_k$라 하자. $(n_k)$와 $(x_k)$로 위의 $r$과 $M$을 얻으면 모든 $j$에서 $|\operatorname{Av}_{n_{r(j)}} f(x_{r(j)}) - L(f)| > \varepsilon$이므로 $|M(f) - L(f)| \ge \varepsilon$이다. $M$은 $L$과 다른 불변 평균이므로 $T$가 유일 에르고딕이라는 것에 어긋난다.

**(4)** $L_{x,d}$가 (IM1)–(IM3)을 만족하는 것은 식에서 바로 나온다. $f \circ T$에서의 값은
$$
\begin{aligned}
L_{x,d}(f \circ T) &= \frac{1}{d} \sum_{k=1}^{d} f(T^k(x)) \\
&= L_{x,d}(f) + \tfrac{1}{d}\bigl(f(T^d(x)) \\
&\qquad - f(x)\bigr) \\
&= L_{x,d}(f)
\end{aligned}
$$
이다. $T^d(x) = x$이므로 $x$의 궤도는 유한집합 $A = \{T^k(x) : 0 \le k < d\}$이다. $f(z) = \operatorname{dist}(z, A)$로 두면 $f$는 연속이고([[distance-to-a-set|점과 집합 사이의 거리]]의 (3)) $A$에서 $0$이므로 $L_{x,d}(f) = 0$이다. $y \notin A$이면 $f(y)$는 유한 개의 양수의 최솟값이므로 양수이고, $f$의 값은 모두 $0$ 이상이므로 $L_{y,d'}(f) \ge \tfrac{1}{d'} f(y) > 0$이다.
:::

## 예시와 반례

:::example[반으로 줄이기]
$X = [0, 1]$이고 $T(x) = \tfrac{x}{2}$라 합시다. $f \in C([0, 1])$과 $\varepsilon > 0$에 대하여, $f$가 $0$에서 연속이므로 자연수 $K$가 있어 $0 \le t \le \tfrac{1}{2^K}$이면 $|f(t) - f(0)| < \varepsilon$입니다. $k \ge K$이면 모든 $x$에서 $0 \le T^k(x) \le \tfrac{1}{2^K}$이므로
$$
\begin{aligned}
&\lVert \operatorname{Av}_n f - f(0) \rVert_\infty \\
&\quad \le \frac{2K \lVert f \rVert_\infty}{n} + \varepsilon
\end{aligned}
$$
이고, 왼쪽은 $0$으로 수렴합니다. (2)에 의해 $T$는 유일 에르고딕이고 하나뿐인 불변 평균은 $f$에 $f(0)$을 대응시키는 것입니다. 모든 점이 $0$으로 끌려가므로 오래 잰 평균은 $0$에서의 값뿐입니다.

연속이라는 조건은 빼면 안 됩니다. $g$가 $g(0) = 1$이고 $x \ne 0$이면 $g(x) = 0$인 함수이면, $x = 1$에서 출발한 시간 평균은 늘 $0$이고 $g(0) = 1$로 가지 않습니다.
:::

:::counterexample[두 점을 맞바꾼 것을 두 번]
$X = \{0, 1\}$에 거리 $|x - y|$를 주고 $T$가 두 점을 맞바꾼다고 합시다. $X$는 유한집합이므로 콤팩트이고 모든 함수가 연속입니다. $\operatorname{Av}_n f(x)$는 $f(0)$과 $f(1)$을 번갈아 더한 평균이므로 두 점에서 모두 $\tfrac{1}{2}(f(0) + f(1))$로 가고, 점이 둘뿐이므로 수렴은 고릅니다. (2)에 의해 $T$는 유일 에르고딕입니다.

그러나 $T^2$은 항등함수이고 $0$과 $1$이 모두 고정점이므로, (4)에 의해 $f(0)$과 $f(1)$은 $T^2$의 서로 다른 불변 평균입니다. $T$가 유일 에르고딕이어도 $T^2$은 그렇지 않을 수 있습니다.
:::

## 확인 질문

:::check[$T$가 유일 에르고딕이 아니면 불변 평균은 몇 개인가?]
하나도 없거나 무한히 많습니다. 서로 다른 불변 평균 $L$, $M$이 있으면 $0 \le s \le 1$인 모든 실수 $s$에서 $sL + (1 - s)M$도 네 조건을 만족합니다. $L(f) \ne M(f)$인 $f$에서의 값이 $s$마다 다르므로 이것들은 모두 다릅니다. (3)의 (i)처럼 조밀한 수열이 주어져 있으면 하나도 없는 경우는 일어나지 않습니다.
:::

:::check[$T^2$이 유일 에르고딕이면 $T$도 유일 에르고딕인가?]
그렇습니다. $T$의 불변 평균은 $L(f \circ T^2) = L(f \circ T) = L(f)$이므로 $T^2$의 불변 평균이기도 합니다. 그러니 많아야 하나입니다. 하나는 있습니다. $M$이 $T^2$의 불변 평균이면 $L(f) = \tfrac{1}{2}\bigl(M(f) + M(f \circ T)\bigr)$로 둡니다. (IM1)–(IM3)은 바로 나오고, $L(f \circ T) = \tfrac{1}{2}\bigl(M(f \circ T) + M(f \circ T^2)\bigr) = L(f)$입니다. 사실 $T$의 불변 평균은 $T^2$의 하나뿐인 불변 평균 $M$과 같아야 하므로 $L = M$입니다.
:::
