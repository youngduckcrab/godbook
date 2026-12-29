---
title: 단순함수의 버코프 정리
title_en: Birkhoff's Theorem for Simple Functions
aliases: [시간 평균의 극한, 단순함수의 시간 평균은 거의 어디서나 수렴한다, limit of time averages, pointwise ergodic theorem for simple functions]
kind: theorem
field: dynamical-systems
msc: ["37A30", "37A05", "28D05"]
level: undergrad
summary: "시간 평균의 극한을, 극한이 없는 점에서는 0 으로 두어 모든 점에서 정하고, 한 걸음 나아가도 값이 변하지 않는다는 것을 증명한다. 확률을 보존하는 변환과 단순함수에서 시간 평균이 거의 모든 점에서 수렴한다는 것을 증명하고, 수렴하지 않는 점들을 덮는 집합열을 식으로 적는다."
requires: [measure-preserving-map, maximal-ergodic-inequality, averages-of-a-contraction, simple-functions-on-a-set-algebra, integral-on-a-set-algebra, null-sets-for-a-set-algebra, pairing-of-natural-numbers, limits-preserve-inequalities, geometric-series, cauchy-iff-convergent, set-algebra-probability-from-a-measure-space, measure-preserving-map-examples]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "1.2.2소절 (p.6), 7.5절 Theorem 7.7 (p.35), 증명과 Exercise 7.7 (p.39), Corollary 7.13 (pp.40–41)"
    checked: original
    note: "출처는 확률공간의 적분가능한 함수에서 시간 평균이 거의 어디서나 수렴한다는 것을 상극한과 하극한이 다른 점의 집합에 극대 정리를 써서 보인다. 이 항목은 그 정리를 집합대수 위의 단순함수에서 다루고, 평균의 열이 제곱의 적분에 대한 코시 열이라는 것과 극대 부등식으로 증명한다. Exercise 7.7 은 시간 평균의 상극한과 하극한이 거의 어디서나 T 를 합성해도 같다는 것을 연습문제로 둔 것이고, (1)은 극한에 관한 같은 성질을 모든 점에서 말한다. Corollary 7.13 의 노름에서의 수렴과 적분의 등식은 (4)에 해당한다. 6쪽은 방문 비율의 극한이 모든 집합에서 정해지지는 않는다고 적으며, 예시 '수렴하지 않는 점이 있다'가 그런 경우이다."
  - ref: shi-ergodic-theory-notes
    loc: Theorem 3.1, 3.2 (p.7)
    checked: original
    note: "적분가능한 함수의 시간 평균이 L¹ 로도, 거의 어디서나로도 T 를 합성해도 같은 함수로 수렴한다는 두 정리이다. 출처는 둘째 정리의 증명을 다 적지 않고 극대 정리를 쓴다고 밝힌다. (3)과 (4)는 단순함수의 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
보측변환과 시간 평균 $\operatorname{Av}_n f$는 [[measure-preserving-map|보측변환]]의 것이고, 단순함수와 $\lVert f \rVert_1$, $\lVert f \rVert_2$, $\lVert f \rVert_\infty$는 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이다. 적분가능한 함수와 급수 표현은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것이고, $\mu$-영 덮개열과 $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다. 시간 평균의 최댓값 $\operatorname{Av}^{*}_{m} g$는 [[maximal-ergodic-inequality|극대 에르고딕 부등식]]의 것이고, $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다.

**시간 평균의 극한.** $X$가 집합이고 $T : X \to X$가 함수, $f$가 $X$ 위의 실숫값 함수라 하자. $x \in X$에서 $n$번째 항이 $\operatorname{Av}_n f(x)$인 실수열이 수렴하면 $\operatorname{Av}_\infty f(x)$는 그 극한이고, 수렴하지 않으면 $\operatorname{Av}_\infty f(x) = 0$이다. 이렇게 정한 실숫값 함수 $\operatorname{Av}_\infty f$는 $f$와 $T$만으로 정해진다. $T$를 밝혀야 하면 $\operatorname{Av}_\infty^{T} f$로 쓴다.

다음이 성립한다. (2)–(5)에서 $(X, \mathcal{A}, \mu, T)$는 보측계이고 $f$는 단순함수이다.

1. (한 걸음 나아가도 같다) $T : X \to X$가 함수이고 $f$가 $X$ 위의 실숫값 함수이면, 모든 $x \in X$에서 $(\operatorname{Av}_n f(x))$가 수렴하는 것과 $(\operatorname{Av}_n f(T(x)))$가 수렴하는 것은 같은 말이고, 이때 두 극한이 같다. 따라서 모든 $x \in X$에서 $\operatorname{Av}_\infty f(T(x)) = \operatorname{Av}_\infty f(x)$이다.
2. (번호 $M_k$) 자연수 $k$마다, $k \le M$이고 $M$ 이상인 모든 자연수 $M'$에서 $\lVert \operatorname{Av}_M f - \operatorname{Av}_{M'} f \rVert_2 \le (1/4)^k$인 자연수 $M$이 있다. 그 가운데 가장 작은 것을 $M_k$라 하고 $u_k = \operatorname{Av}_{M_k} f$, $g_k = u_{k+1} - u_k$로 둔다. 그러면 $M_k \le M_{k+1}$이고 $\lVert g_k \rVert_1 \le (1/4)^k$이다.
3. (거의 어디서나 수렴한다) 자연수 $k$, $m$에 대하여
   $$
   E_{k,m} = \bigl\{\operatorname{Av}^{*}_{m} |g_k| > \bigl(\tfrac{1}{2}\bigr)^k\bigr\}
   $$
   으로 두고, $D_{k,1} = E_{k,1}$, $m \ge 2$이면 $D_{k,m} = E_{k,m} - E_{k,m-1}$로 둔다. $i$번째 항이 $D_{\kappa_1(i),\,\kappa_2(i)}$인 집합열은 총합이 $1$ 이하이고, 다음 두 가지 가운데 하나라도 성립하지 않는 $x$ 전체의 집합의 $\mu$-영 덮개열이다.
   - (i) $\operatorname{Av}_n f(x)$는 $n$이 커질 때 $\operatorname{Av}_\infty f(x)$로 수렴한다.
   - (ii) $u_k(x)$는 $k$가 커질 때 $\operatorname{Av}_\infty f(x)$로 수렴한다.

   이 덮개열은 $f$와 $T$, $\mu$에서 식으로 정해진다. 특히 $\mu$-거의 모든 $x$에서 $(\operatorname{Av}_n f(x))$는 수렴한다.
4. (극한의 적분) 모든 $x$에서 $|\operatorname{Av}_\infty f(x)| \le \lVert f \rVert_\infty$이다. $\operatorname{Av}_\infty f$는 적분가능하고, 첫째 항이 $u_1$이고 $k + 1$번째 항이 $g_k$인 단순함수열은 그 급수 표현이며
   $$
   \begin{gathered}
   \int \operatorname{Av}_\infty f\,d\mu = \int f\,d\mu, \\
   \lVert \operatorname{Av}_\infty f \rVert_1 \le \lVert f \rVert_1
   \end{gathered}
   $$
   이다. $n \ge M_k$이면 $\lVert \operatorname{Av}_n f - \operatorname{Av}_\infty f \rVert_1 \le 3\,(1/4)^k$이다. 따라서 $\lVert \operatorname{Av}_n f - \operatorname{Av}_\infty f \rVert_1$은 $0$으로 수렴한다.
5. (거의 어디서나 하나뿐이다) $h$가 $X$ 위의 실숫값 함수이고 $\mu$-거의 모든 $x$에서 $\operatorname{Av}_n f(x)$가 $h(x)$로 수렴하면, $\mu$-거의 모든 $x$에서 $h(x) = \operatorname{Av}_\infty f(x)$이다.
:::

:::english
Measure-preserving maps and the time averages $\operatorname{Av}_n f$ are as in the entry on measure-preserving maps, and simple functions and $\lVert f \rVert_1$, $\lVert f \rVert_2$, $\lVert f \rVert_\infty$ are as in the entry on simple functions on an algebra of sets. Integrable functions and series representations are as in the entry on integrable functions on an algebra of sets, and $\mu$-null cover sequences and "$\mu$-almost everywhere" are as in the entry on null sets for a set-algebra probability space. The maximum $\operatorname{Av}^{*}_{m} g$ of the time averages is as in the entry on the maximal ergodic inequality, and $\kappa_1$, $\kappa_2$ are as in the entry on a bijection between $\mathbb{N} \times \mathbb{N}$ and $\mathbb{N}$.

**The limit of the time averages.** Let $X$ be a set, $T : X \to X$ a function and $f$ a real-valued function on $X$. For $x \in X$, if the real sequence whose $n$-th term is $\operatorname{Av}_n f(x)$ converges, then $\operatorname{Av}_\infty f(x)$ is its limit, and if it does not converge, then $\operatorname{Av}_\infty f(x) = 0$. The real-valued function $\operatorname{Av}_\infty f$ defined in this way is determined by $f$ and $T$ alone. If $T$ has to be indicated, we write $\operatorname{Av}_\infty^{T} f$.

The following hold. In (2)–(5), $(X, \mathcal{A}, \mu, T)$ is a measure-preserving system and $f$ is a simple function.

1. (Unchanged by one step) If $T : X \to X$ is a function and $f$ is a real-valued function on $X$, then for every $x \in X$ the sequence $(\operatorname{Av}_n f(x))$ converges if and only if $(\operatorname{Av}_n f(T(x)))$ converges, and then the two limits are equal. Hence $\operatorname{Av}_\infty f(T(x)) = \operatorname{Av}_\infty f(x)$ for every $x \in X$.
2. (The indices $M_k$) For every natural number $k$ there is a natural number $M$ with $k \le M$ such that $\lVert \operatorname{Av}_M f - \operatorname{Av}_{M'} f \rVert_2 \le (1/4)^k$ for every natural number $M' \ge M$. Let $M_k$ be the least such number, and put $u_k = \operatorname{Av}_{M_k} f$ and $g_k = u_{k+1} - u_k$. Then $M_k \le M_{k+1}$ and $\lVert g_k \rVert_1 \le (1/4)^k$.
3. (Convergence almost everywhere) For natural numbers $k$, $m$ put
   $$
   E_{k,m} = \bigl\{\operatorname{Av}^{*}_{m} |g_k| > \bigl(\tfrac{1}{2}\bigr)^k\bigr\},
   $$
   and put $D_{k,1} = E_{k,1}$ and $D_{k,m} = E_{k,m} - E_{k,m-1}$ for $m \ge 2$. The sequence of sets whose $i$-th term is $D_{\kappa_1(i),\,\kappa_2(i)}$ has total at most $1$ and is a $\mu$-null cover sequence of the set of all $x$ for which at least one of the following two fails.
   - (i) $\operatorname{Av}_n f(x)$ converges to $\operatorname{Av}_\infty f(x)$ as $n$ grows.
   - (ii) $u_k(x)$ converges to $\operatorname{Av}_\infty f(x)$ as $k$ grows.

   This cover sequence is given by a formula in terms of $f$, $T$ and $\mu$. In particular $(\operatorname{Av}_n f(x))$ converges for $\mu$-almost every $x$.
4. (Integral of the limit) $|\operatorname{Av}_\infty f(x)| \le \lVert f \rVert_\infty$ for every $x$. $\operatorname{Av}_\infty f$ is integrable, the sequence of simple functions whose first term is $u_1$ and whose $(k + 1)$-st term is $g_k$ is a series representation of it, and
   $$
   \begin{gathered}
   \int \operatorname{Av}_\infty f\,d\mu = \int f\,d\mu, \\
   \lVert \operatorname{Av}_\infty f \rVert_1 \le \lVert f \rVert_1.
   \end{gathered}
   $$
   If $n \ge M_k$, then $\lVert \operatorname{Av}_n f - \operatorname{Av}_\infty f \rVert_1 \le 3\,(1/4)^k$. Hence $\lVert \operatorname{Av}_n f - \operatorname{Av}_\infty f \rVert_1$ converges to $0$.
5. (Uniqueness almost everywhere) If $h$ is a real-valued function on $X$ and $\operatorname{Av}_n f(x)$ converges to $h(x)$ for $\mu$-almost every $x$, then $h(x) = \operatorname{Av}_\infty f(x)$ for $\mu$-almost every $x$.
:::

## 직관

점 $x$에서 출발하여 $f$의 값을 차례로 적고 처음 $n$개를 평균합니다. $n$을 키우면 이 평균은 한 값으로 다가갈까요? 다가가지 않는 점이 있을 수 있다는 것은 아래 예에서 볼 수 있습니다. 이 정리는 그런 점이 영집합을 이룬다고 말합니다.

극한이 있다면 그 값은 출발점을 한 걸음 옮겨도 그대로입니다. 긴 평균에서 처음 한 값을 빼는 것은 영향이 없기 때문입니다. 이것은 $T$가 확률을 보존하는지와 관계없이 (1)처럼 모든 점에서 성립합니다. 극한이 없는 점에서 값을 $0$으로 두어도 이 성질은 깨지지 않습니다.

수렴은 두 단계로 봅니다. 평균의 열 가운데 띄엄띄엄 고른 $u_1, u_2, \dots$는 이웃끼리의 차 $g_k$의 적분이 아주 빨리 작아지므로 거의 모든 점에서 수렴합니다. 문제는 고르지 않은 $n$입니다. 여기에서 극대 부등식이 일합니다. $|g_k|$의 시간 평균이 **한 번이라도** $(\tfrac{1}{2})^k$을 넘는 점은 드물기 때문에, 거의 모든 점에서 결국 모든 $n$에 대해 한꺼번에 $\operatorname{Av}_n u_k$가 극한 가까이에 머뭅니다. 끝으로 $u_k$는 $f$를 유한 번 평균한 것이므로 긴 시간 평균은 $f$의 것과 거의 같습니다.

## 증명

:::idea
$u_k$를 $f$와 비교하는 일은 모든 점에서 고르게 되고, $u_k$를 극한과 비교하는 일은 극대 부등식으로 모든 $n$에서 한꺼번에 된다.
:::

:::hint
(1)에서 $x$에서 시작하는 처음 $n + 1$개의 평균을 $f(x)$와 $T(x)$에서 시작하는 처음 $n$개의 평균으로 적는다.
:::

:::hint
(3)에서 $u_k(x)$의 극한을 $\ell$이라 하고, $T(x)$, $T^2(x)$, …에서도 $u_k$의 극한이 $\ell$인지 본다. 그러면 $\operatorname{Av}_n u_i(x)$는 $i$가 커질 때 $\ell$로 간다.
:::

:::proof
[[measure-preserving-map|보측변환]]의 번호는 "보측변환의 (n)"으로, [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 번호는 "적분의 (n)"으로 인용한다.

**(1)** 모든 자연수 $n$에서
$$
\begin{aligned}
&\operatorname{Av}_{n+1} f(x) \\
&\quad = \frac{1}{n+1} f(x) \\
&\qquad + \frac{n}{n+1} \operatorname{Av}_n f(T(x))
\end{aligned}
$$
이다. $\operatorname{Av}_n f(T(x))$가 $\ell$로 수렴하면 왼쪽도 $\ell$로 수렴한다. 거꾸로 $\operatorname{Av}_n f(x)$가 $\ell$로 수렴하면, $\operatorname{Av}_n f(T(x)) = \frac{n+1}{n} \operatorname{Av}_{n+1} f(x) - \frac{1}{n} f(x)$도 $\ell$로 수렴한다. 두 열이 모두 수렴하지 않으면 두 값은 모두 $0$이다.

**(2)** 단순함수 전체의 집합 $V$는 점마다의 덧셈과 상수배로 실수 위의 벡터공간이고, $\langle f, g \rangle = \int fg\,d\mu$는 $V$ 위의 준내적이며, $f$를 $f \circ T$로 보내는 $U$는 $\lVert Uf \rVert_2 = \lVert f \rVert_2$인 선형사상이다([[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (1)의 (v), (3)의 (i)과 보측변환의 (3)). $U^k f = f \circ T^k$이므로 [[averages-of-a-contraction|노름을 늘리지 않는 선형사상의 평균]]의 $\operatorname{Av}_n^{U} f$는 $\operatorname{Av}_n f$이다. 그 항목의 (4)의 (ii)에 의해 $M_k$의 조건을 만족하는 자연수가 있다.

$M_{k+1}$은 $k + 1$ 이상이고 $M' \ge M_{k+1}$이면 $\lVert \operatorname{Av}_{M_{k+1}} f - \operatorname{Av}_{M'} f \rVert_2 \le (1/4)^{k+1} \le (1/4)^k$이므로 $k$에서의 조건도 만족한다. 따라서 $M_k \le M_{k+1}$이다. $M' = M_{k+1}$로 두면 $\lVert g_k \rVert_1 \le \lVert g_k \rVert_2 \le (1/4)^k$이다(집합대수 위의 단순함수와 적분의 (3)의 (iv)).

**(3)** [[maximal-ergodic-inequality|극대 에르고딕 부등식]]의 (4)를 모든 $m$에서 $w_{k,m} = |g_k|$이고 $\lambda_k = (1/2)^k$, $C_k = (1/4)^k$인 경우에 쓴다. $\frac{C_k}{\lambda_k} = (1/2)^k$의 합은 $1$이므로([[geometric-series|등비급수]]의 (2)), 진술의 집합열은 총합이 $1$ 이하인 어떤 집합 $F$의 $\mu$-영 덮개열이고, $x \notin F$이면 다음과 같은 자연수 $J$가 있다. $k \ge J$인 모든 $k$와 모든 자연수 $n$에서 $\operatorname{Av}_n |g_k|(x) \le (1/2)^k$이다. $M_k$, $u_k$, $g_k$는 $f$, $T$, $\mu$에서 정해지므로 이 집합열도 그렇다. $x \notin F$일 때 (i)과 (ii)를 보이면 된다.

$n = 1$에서 $k \ge J$이면 $|g_k(x)| \le (1/2)^k$이다. 따라서 $J \le j < i$이면 $|u_i(x) - u_j(x)| \le \sum_{k=j}^{i-1} (1/2)^k \le 2\,(1/2)^j$이므로 $(u_k(x))$는 코시 수열이고 어떤 실수 $\ell$로 수렴한다([[cauchy-iff-convergent|코시 수열은 수렴한다]]의 (1)).

모든 $y \in X$에서 보측변환의 (6)의 (i)과 $M_k \ge k$에 의해
$$
\begin{aligned}
&|u_k(T(y)) - u_k(y)| \\
&\quad = \frac{|f(T^{M_k}(y)) - f(y)|}{M_k} \\
&\quad \le \frac{2 \lVert f \rVert_\infty}{k}
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. $y = x, T(x), T^2(x), \dots$에 차례로 쓰면, $0$ 이상인 모든 정수 $q$에서 $u_k(T^q(x))$는 $k$가 커질 때 $\ell$로 수렴한다. 유한 개의 합의 극한이므로 모든 자연수 $n$에서 $\operatorname{Av}_n u_i(x)$는 $i$가 커질 때 $\ell$로 수렴한다. $J \le j < i$이면
$$
\begin{aligned}
&|\operatorname{Av}_n u_i(x) - \operatorname{Av}_n u_j(x)| \\
&\quad \le \sum_{k=j}^{i-1} \operatorname{Av}_n |g_k|(x) \le 2\,\bigl(\tfrac{1}{2}\bigr)^j
\end{aligned}
$$
이므로 $i$를 키우면 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해, 모든 $j \ge J$와 모든 자연수 $n$에서 $|\operatorname{Av}_n u_j(x) - \ell| \le 2\,(1/2)^j$이다.

한편 $0$ 이상인 정수 $q$에 대하여 $\operatorname{Av}_n (f \circ T^q)(x) = \operatorname{Av}_n f(T^q(x))$이고, 보측변환의 (6)의 (i)에 의해 $x$에서 $T(x)$로, 다시 $T^2(x)$로 한 걸음 옮길 때마다 $\operatorname{Av}_n f$의 값은 $\frac{2}{n} \lVert f \rVert_\infty$ 이하만큼 바뀐다. 따라서 $|\operatorname{Av}_n (f \circ T^q)(x) - \operatorname{Av}_n f(x)| \le \frac{2q}{n} \lVert f \rVert_\infty$이다. $u_j$는 $f \circ T^q$($0 \le q < M_j$)들의 평균이므로
$$
\begin{aligned}
&|\operatorname{Av}_n u_j(x) - \operatorname{Av}_n f(x)| \\
&\quad \le \frac{1}{M_j} \sum_{q=0}^{M_j - 1} \frac{2q}{n} \lVert f \rVert_\infty \\
&\quad \le \frac{M_j}{n} \lVert f \rVert_\infty
\end{aligned}
$$
이다. 두 어림을 합하면 모든 $j \ge J$와 모든 $n$에서
$$
\begin{aligned}
&|\operatorname{Av}_n f(x) - \ell| \\
&\quad \le 2\,\bigl(\tfrac{1}{2}\bigr)^j + \frac{M_j}{n} \lVert f \rVert_\infty
\end{aligned}
$$
이다. 양의 실수 $\varepsilon$에 대하여 $2\,(1/2)^j < \frac{\varepsilon}{2}$인 $j \ge J$를 잡고, 그다음 $\frac{M_j}{n} \lVert f \rVert_\infty < \frac{\varepsilon}{2}$이도록 $n$을 크게 하면 왼쪽은 $\varepsilon$보다 작다. 따라서 $\operatorname{Av}_n f(x)$는 $\ell$로 수렴하고 $\ell = \operatorname{Av}_\infty f(x)$이다. 이것이 (i)이고, $u_k(x)$가 $\ell$로 수렴하므로 (ii)도 성립한다.

**(4)** $|\operatorname{Av}_n f(x)| \le \lVert f \rVert_\infty$이므로 극한이 있으면 그 절댓값도 $\lVert f \rVert_\infty$ 이하이고, 없으면 값이 $0$이다. $u_1$, $g_1$, $g_2$, …의 처음 $k$개의 합은 $u_k$이고, $\lVert u_1 \rVert_1 + \sum_{k=1}^{\infty} \lVert g_k \rVert_1 \le \lVert f \rVert_1 + \sum_{k=1}^{\infty} (1/4)^k < \infty$이다. (3)의 (ii)에 의해 이 열은 $\operatorname{Av}_\infty f$의 급수 표현이다. 부분합의 적분은 $\int u_k\,d\mu = \int f\,d\mu$이므로(보측변환의 (6)의 (iii)) $\int \operatorname{Av}_\infty f\,d\mu = \int f\,d\mu$이고, 적분의 (3)의 (ii)에 의해 $\lVert \operatorname{Av}_\infty f \rVert_1 = \lim_{k \to \infty} \lVert u_k \rVert_1 \le \lVert f \rVert_1$이다. 적분의 (4)의 (i)에 의해 $\lVert \operatorname{Av}_\infty f - u_k \rVert_1 \le \sum_{j=k}^{\infty} (1/4)^j = \frac{4}{3} (1/4)^k$이다. $n \ge M_k$이면 $\lVert \operatorname{Av}_n f - u_k \rVert_1 \le \lVert \operatorname{Av}_n f - u_k \rVert_2 \le (1/4)^k$이므로 $\lVert \operatorname{Av}_n f - \operatorname{Av}_\infty f \rVert_1 \le \frac{7}{3} (1/4)^k$이다.

**(5)** $\mu$-거의 모든 $x$에서 $\operatorname{Av}_n f(x)$는 $h(x)$로도 $\operatorname{Av}_\infty f(x)$로도 수렴하고(두 조건뿐이므로 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (2)의 (iii)을 쓴다) 극한은 하나뿐이다.
:::

## 예시와 반례

:::example[유한집합의 치환에서는 순환 위의 평균]
$X = \{1, 2, 3, 4, 5\}$에 고른 확률([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6))을 주고, $T$가 $1, 2, 3$을 차례로 돌리고 $4$와 $5$를 서로 바꾼다고 합시다. $f(x) = x$이면 점 $1, 2, 3$에서 출발한 시간 평균은 $\tfrac{1 + 2 + 3}{3} = 2$로, 점 $4, 5$에서 출발한 것은 $\tfrac{9}{2}$로 수렴합니다. 모든 점에서 수렴하고 $\operatorname{Av}_\infty f$는 순환마다 상수입니다. 적분은 $\tfrac{3 \cdot 2 + 2 \cdot 9/2}{5} = 3$이고 $\int f\,d\mu = \tfrac{15}{5} = 3$과 같습니다. 극한이 상수함수일 필요는 없습니다.
:::

:::example[수렴하지 않는 점이 있다]
2배 사상 $T_2$([[measure-preserving-map-examples|보측변환의 예]])와 $f = \chi_{[1/2, 1)}$을 봅시다. $x$를 이진법으로 적으면 $\operatorname{Av}_n f(x)$는 처음 $n$개의 이진 숫자 가운데 $1$의 비율입니다. $0$ 이상인 어떤 정수 $i$에서 $4^i \le k < 2 \cdot 4^i$일 때 $k$번째 숫자가 $1$이고 나머지 자리의 숫자는 $0$인 $x$를 잡읍시다. 처음 $2 \cdot 4^i - 1$자리에 있는 $1$의 개수는 $1 + 4 + \dots + 4^i = \tfrac{4^{i+1} - 1}{3}$입니다. 그래서 $n = 2 \cdot 4^i - 1$에서의 비율은 $\tfrac{2}{3}$으로 다가갑니다. $n = 4^{i+1} - 1$에서는 $1$의 개수가 그대로이므로 비율이 정확히 $\tfrac{1}{3}$입니다. 시간 평균은 수렴하지 않고, 이 점에서 $\operatorname{Av}_\infty f(x) = 0$입니다. 정리에 의해 이런 점들은 영집합을 이룹니다.
:::

:::counterexample[평균하지 않은 값은 수렴하지 않을 수 있다]
두 점 $0$, $1$에 확률을 $\tfrac{1}{2}$씩 주고 $T$가 두 점을 바꾼다고 합시다. $f = \chi_{\{0\}}$이면 $f(T^n(x))$는 $0$과 $1$을 번갈아 가지므로 수렴하지 않습니다. 시간 평균은 두 점 모두에서 $\tfrac{1}{2}$로 수렴합니다.
:::

## 확인 질문

:::check[$f$가 상수함수이면 (2)의 $M_k$와 (3)의 덮개열은 무엇인가?]
$\operatorname{Av}_n f = f$이므로 모든 차가 $0$이고 $M_k$는 조건 $k \le M$만으로 정해져 $M_k = k$입니다. $g_k = 0$이므로 모든 $D_{k,m}$이 공집합입니다. 실제로 모든 점에서 시간 평균이 수렴합니다.
:::

:::check[$\operatorname{Av}_\infty$는 단순함수 $f$, $g$에서 모든 점에서 $\operatorname{Av}_\infty (f + g) = \operatorname{Av}_\infty f + \operatorname{Av}_\infty g$를 만족하는가?]
그렇지 않을 수 있습니다. 위의 2배 사상의 예에서 $g = 1 - f$로 두면 $f + g$는 값이 $1$인 상수함수여서 $\operatorname{Av}_\infty (f + g) = 1$입니다. 그런데 그 예의 점 $x$에서는 $f$와 $g$의 시간 평균이 모두 수렴하지 않으므로 오른쪽은 $0 + 0$입니다. $f$와 $g$의 시간 평균이 모두 수렴하는 점에서는 등식이 성립하므로, $\mu$-거의 모든 $x$에서는 성립합니다.
:::
