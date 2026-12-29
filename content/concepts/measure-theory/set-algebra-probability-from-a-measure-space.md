---
title: 집합대수 확률공간과 측도공간의 일치
title_en: Agreement of Set-Algebra Probability Spaces with Measure Spaces
aliases: [측도공간이 정하는 집합대수 확률공간, 두 적분의 일치, 유한집합 위의 고른 확률, agreement with measure spaces, set-algebra probability space of a measure space, uniform probability on a finite set]
kind: theorem
field: measure-theory
msc: ["28A25", "28A10", "60A10"]
level: undergrad
summary: "전체의 측도가 1 인 측도공간을 집합대수 확률공간으로 보면 두 뜻의 거의 어디서나와 적분이 같다는 것, 집합대수의 뜻으로 적분가능한 함수는 가측인 적분가능한 함수와 거의 어디서나 같은 함수라는 것, 이산 확률공간과 유한집합에서 영집합과 적분이 어떤 모습인지를 증명한다."
requires: [set-algebra-probability, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, integral-on-a-set-algebra, measure, sigma-algebra, measurable-function, measure-zero-and-almost-everywhere, borel-cantelli-lemma, integral-of-nonnegative-measurable-function, integral-of-nonnegative-simple-function, integrable-function-for-a-measure, simple-function-approximation, linearity-of-the-measure-integral, l1-seminorm, dominated-convergence-theorem-for-integrals, termwise-integration-of-series-for-a-measure, discrete-probability-space, discrete-probability-space-is-a-measure-space, sum-over-a-finite-set, well-ordering-principle, geometric-series]
proof: full
sources:
  - ref: sandoval-romero-measure-and-integration
    loc: 4.3절 Proposition 4.35 (p.109–110); 4.5절 Exercise 4.27 (p.117); 6.1절 Definition 6.1 (p.164); 6.2절 Theorem 6.13 (p.174), Corollary 6.16 (p.177)
    checked: original
    note: "측도공간의 적분가능한 함수의 정의(Definition 6.1), 지배 수렴 정리(Theorem 6.13), 크기의 적분의 합이 유한한 함수열의 급수가 거의 어디서나 적분가능한 함수로 수렴하고 항별로 적분할 수 있다는 것(Corollary 6.16)은 출처의 것이다. 이 항목의 (3)은 앞의 두 사실로 급수 표현을 만들고 셋째 사실로 거꾸로 간다. 출처의 Proposition 4.35 는 완비인 측도공간에서 가측함수와 거의 어디서나 같은 함수가 가측이라는 것으로, 완비가 아니면 성립하지 않을 수 있다고 적고 그 예를 Exercise 4.27 로 둔다. 이 항목의 가측이 아닌 적분가능한 함수의 예도 완비가 아닌 측도공간의 것이다."
  - ref: blackstone-mikusinski-daniell-integral
    loc: 3절 Definition 3.1 (p.5)
    checked: original
    note: "출처는 급수로 적히는 함수에 적분을 정한다. 이 항목의 (3)과 (4)는 측도공간의 단순함수에서 출발하여 그렇게 정한 적분이 측도공간의 적분과 같다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, 단순함수와 그 적분은 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이며, $\mu$-영집합은 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다. 측도공간은 [[measure|측도와 측도공간]], 가측인 함수는 [[measurable-function|가측함수]], 측도가 0 인 집합은 [[measure-zero-and-almost-everywhere|측도가 0 인 집합과 μ-거의 어디서나]], $\mu$-적분가능은 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 것이다. 아래에서 $(X, \mathcal{M}, \mu)$는 $\mu(X) = 1$인 측도공간이다. [[set-algebra-probability|집합대수와 그 위의 확률]]의 (5)의 (i)에 의해 $(X, \mathcal{M}, \mu)$는 집합대수 확률공간이기도 하다.

그래서 두 낱말이 두 가지로 읽힌다. "$\mu$-거의 어디서나"를 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 뜻으로, "적분가능"과 $\int f\,d\mu$, $\lVert f \rVert_1$을 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 뜻으로 읽을 때 **집합대수의 뜻으로**라 한다. "$\mu$-거의 어디서나"를 [[measure-zero-and-almost-everywhere|측도가 0 인 집합과 μ-거의 어디서나]]의 뜻으로, $\mu$-적분가능과 $\int f\,d\mu$를 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 뜻으로, $\lVert f \rVert_1$을 [[l1-seminorm|L¹ 반노름]]의 뜻으로 읽을 때 **측도공간의 뜻으로**라 한다.

다음이 성립한다.

1. (거의 어디서나) $E \subseteq X$라 하자. $E$가 $\mu$-영집합인 것은 정확히 $E \subseteq N$인 측도가 0 인 집합 $N$이 있을 때이다. 따라서 $X$의 원소에 관한 조건이 집합대수의 뜻으로 $\mu$-거의 어디서나 성립하는 것은 정확히 측도공간의 뜻으로 $\mu$-거의 어디서나 성립할 때이다.
2. (단순함수) $f$가 $\mathcal{M}$-단순함수이면 $f$는 $\mu$-적분가능하고, 집합대수의 뜻의 $\int f\,d\mu$, $\lVert f \rVert_1$은 측도공간의 뜻의 것과 같다.
3. (가측인 함수) $f$가 $\mathcal{M}$-가측인 실숫값 함수이면, $f$가 집합대수의 뜻으로 적분가능한 것은 정확히 $f$가 $\mu$-적분가능할 때이다. 이때 두 뜻의 $\int f\,d\mu$가 같고 두 뜻의 $\lVert f \rVert_1$이 같으며, 모든 $A \in \mathcal{M}$에서 두 뜻의 $\int_A f\,d\mu$가 같다.
4. (가측이라고 가정하지 않은 함수) $X$ 위의 실숫값 함수 $f$가 집합대수의 뜻으로 적분가능한 것은 정확히 $\mu$-거의 어디서나 $f(x) = g(x)$인 $\mu$-적분가능한 함수 $g$가 있을 때이다. 이때 이런 모든 $g$에서 집합대수의 뜻의 $\int f\,d\mu$는 측도공간의 뜻의 $\int g\,d\mu$와 같다.
5. (이산 확률공간) $(\Omega, m)$이 [[discrete-probability-space|이산 확률공간]]이고 $P$가 그 확률이면 $(\Omega, \mathscr{P}(\Omega), P)$는 집합대수 확률공간이다. $E \subseteq \Omega$가 $P$-영집합인 것은 정확히 모든 $\omega \in E$에서 $m(\omega) = 0$일 때이다.
6. (유한집합) $X$가 공집합이 아닌 유한집합이고 함수 $m : X \to \mathbb{R}$의 값이 모두 $0$ 이상이며 $\sum_{x \in X} m(x) = 1$이라 하자. $A \subseteq X$에서 $P(A) = \sum_{x \in A} m(x)$로 정하면 $(X, \mathscr{P}(X), P)$는 집합대수 확률공간이고, $X$ 위의 모든 실숫값 함수 $f$는 단순함수이며 $\int f\,dP = \sum_{x \in X} f(x)\,m(x)$이다. 특히 모든 $x$에서 $m(x) = 1/|X|$로 두면 $P(A) = |A|/|X|$이다. 이 확률을 $X$ 위의 **고른 확률**(uniform probability)이라 한다.
:::

:::english
Set-algebra probability spaces are as in the entry on algebras of sets and probabilities on them, simple functions and their integrals are as in the entry on simple functions on an algebra of sets, and $\mu$-null sets are as in the entry on null sets for a set-algebra probability space. Measure spaces are as in the entry on measures and measure spaces, measurable functions as in the entry on measurable functions, sets of measure zero as in the entry on sets of measure zero and $\mu$-almost everywhere, and $\mu$-integrability as in the entry on $\mu$-integrable functions and their integrals. Below, $(X, \mathcal{M}, \mu)$ is a measure space with $\mu(X) = 1$. By (5)(i) of the entry on algebras of sets and probabilities on them, $(X, \mathcal{M}, \mu)$ is also a set-algebra probability space.

Hence some words can be read in two ways. When "$\mu$-almost everywhere" is read in the sense of the entry on null sets for a set-algebra probability space, and "integrable", $\int f\,d\mu$ and $\lVert f \rVert_1$ in the sense of the entry on integrable functions on an algebra of sets, we say **in the set-algebra sense**. When "$\mu$-almost everywhere" is read in the sense of the entry on sets of measure zero, $\mu$-integrability and $\int f\,d\mu$ in the sense of the entry on $\mu$-integrable functions, and $\lVert f \rVert_1$ in the sense of the entry on the $L^1$ seminorm, we say **in the measure-space sense**.

The following hold.

1. (Almost everywhere) Let $E \subseteq X$. $E$ is a $\mu$-null set if and only if there is a set $N$ of measure zero with $E \subseteq N$. Hence a condition on elements of $X$ holds $\mu$-almost everywhere in the set-algebra sense if and only if it holds $\mu$-almost everywhere in the measure-space sense.
2. (Simple functions) If $f$ is an $\mathcal{M}$-simple function, then $f$ is $\mu$-integrable, and $\int f\,d\mu$ and $\lVert f \rVert_1$ in the set-algebra sense equal those in the measure-space sense.
3. (Measurable functions) If $f$ is an $\mathcal{M}$-measurable real-valued function, then $f$ is integrable in the set-algebra sense if and only if $f$ is $\mu$-integrable. In that case $\int f\,d\mu$ is the same in both senses, $\lVert f \rVert_1$ is the same in both senses, and for every $A \in \mathcal{M}$ $\int_A f\,d\mu$ is the same in both senses.
4. (Functions not assumed measurable) A real-valued function $f$ on $X$ is integrable in the set-algebra sense if and only if there is a $\mu$-integrable function $g$ with $f(x) = g(x)$ $\mu$-almost everywhere. In that case, for every such $g$, $\int f\,d\mu$ in the set-algebra sense equals $\int g\,d\mu$ in the measure-space sense.
5. (Discrete probability spaces) If $(\Omega, m)$ is a discrete probability space and $P$ is its probability, then $(\Omega, \mathscr{P}(\Omega), P)$ is a set-algebra probability space. A set $E \subseteq \Omega$ is a $P$-null set if and only if $m(\omega) = 0$ for every $\omega \in E$.
6. (Finite sets) Let $X$ be a nonempty finite set and let $m : X \to \mathbb{R}$ be a function with values $\ge 0$ and $\sum_{x \in X} m(x) = 1$. If $P(A) = \sum_{x \in A} m(x)$ for $A \subseteq X$, then $(X, \mathscr{P}(X), P)$ is a set-algebra probability space, every real-valued function $f$ on $X$ is a simple function, and $\int f\,dP = \sum_{x \in X} f(x)\,m(x)$. In particular, if $m(x) = 1/|X|$ for every $x$, then $P(A) = |A|/|X|$. This probability is called the **uniform probability** on $X$.
:::

## 직관

이 강의는 집합대수 위의 작은 확률에서 시작했지만, 르베그 적분 강의의 측도공간을 버린 것은 아닙니다. 전체의 측도가 $1$인 측도공간은 그대로 집합대수 확률공간이고, 이 항목은 그때 두 강의의 낱말이 같은 말이라는 것을 확인합니다. 그래서 집합대수 확률공간에서 증명한 정리는 전체의 측도가 $1$인 측도공간에서 다시 증명할 필요가 없습니다. 적분가능한 가측함수에 대해 읽으면 그대로 측도공간의 정리입니다.

차이가 남는 곳은 가측성 하나입니다. 집합대수의 뜻의 적분가능은 거의 모든 점에서의 값만 보므로, 측도가 $0$인 집합 위에서 값을 아무렇게나 바꾸어도 유지됩니다. 측도공간의 뜻의 적분가능은 가측성을 요구하므로 그런 변화를 허락하지 않을 수 있습니다. (4)는 차이가 이것뿐이라고 말합니다.

## 증명

:::idea
영집합은 덮개열의 상극한으로 덮인다. 측도공간에서는 그 상극한이 가측이고 보렐–칸텔리 보조정리에 의해 측도가 $0$이다. 적분은, 가측함수를 단순함수로 근사한 열에서 빠르게 다가가는 항들을 식으로 골라 급수 표현을 만들고, 거꾸로 급수 표현에는 항별 적분 정리를 쓴다.
:::

:::hint
(3)에서 근사열 $(r_k^f)$의 항을 고를 때, $i$번째로 고르는 번호가 $i$ 이상이 되게 하면 고른 항들도 모든 점에서 $f$로 수렴한다.
:::

:::proof
(1)을 보인 뒤에는 "$\mu$-거의 어디서나"를 두 뜻으로 나누지 않는다. "측도 적분"은 측도공간의 뜻의 적분을, "집합대수 적분"은 집합대수의 뜻의 적분을 줄인 말이다. [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 번호는 "적분가능의 (n)"으로 인용한다.

**(1)** $(A_n)$이 $E$의 $\mu$-영 덮개열이면 $N = \limsup_{n \to \infty} A_n$은 $\mathcal{M}$의 원소이고([[sigma-algebra|σ-대수와 가측공간]]의 (3)) $\sum_{n=1}^{\infty} \mu(A_n) < \infty$이므로 $\mu(N) = 0$이다([[borel-cantelli-lemma|보렐–칸텔리 보조정리]]의 (1)의 (i)). $E \subseteq N$이다. 거꾸로 $N \in \mathcal{M}$이고 $\mu(N) = 0$이며 $E \subseteq N$이면, $N$은 $\mu$-영집합이고 그 부분집합 $E$도 $\mu$-영집합이다([[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (4)의 (i), (2)의 (i)). 둘째 문장은 조건이 거짓인 점 전체의 집합을 $E$로 둔 것이다.

**(2)** $\mathcal{M}$은 σ-대수이므로 $\mathcal{M}$-단순함수의 두 뜻은 같다([[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (6)). 먼저 $f$의 값이 모두 $0$ 이상이라 하자. 같은 번호에 의해 집합대수 적분은 [[integral-of-nonnegative-simple-function|0 이상인 단순함수의 적분]]의 것과 같고, 그것은 [[integral-of-nonnegative-measurable-function|0 이상인 가측함수의 적분]]의 것과 같다(뒤 항목의 (1)). 이 값이 실수이므로 $f$는 $\mu$-적분가능하고 측도 적분도 이 값이다([[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (2)). 일반의 $f$에서는 $|f|$, $f^+$, $f^-$가 값이 $0$ 이상인 단순함수이다. $|f|$에 앞의 것을 쓰면 $f$가 $\mu$-적분가능하고 두 뜻의 $\lVert f \rVert_1$이 같다. $f = f^+ - f^-$이므로 집합대수 적분은 $\int f^+\,d\mu - \int f^-\,d\mu$이고(집합대수 위의 단순함수와 적분의 (2)의 (i)), 측도 적분은 정의에 의해 같은 값이다.

**(3)** 먼저 $f$가 $\mu$-적분가능하다고 하자. [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (7)에 의해 $r_k^f$는 $\mathcal{M}$-단순함수이고, 모든 $x$에서 $|r_k^f(x)| \le |f(x)|$이며 $(r_k^f(x))$는 $f(x)$로 수렴한다. $|f|$는 $\mu$-적분가능하므로([[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (3)의 (i)) [[dominated-convergence-theorem-for-integrals|지배 수렴 정리]]의 (1)을 $N = \emptyset$으로 쓰면, 측도 적분 $\int |r_k^f - f|\,d\mu$는 $0$으로, $\int r_k^f\,d\mu$는 $\int f\,d\mu$로 수렴한다. 자연수 $i$마다 $i \le k$이고 $\int |r_k^f - f|\,d\mu \le (1/2)^i$인 가장 작은 자연수 $k$를 $k_i$라 하자([[well-ordering-principle|정렬 원리]]). 다음과 같이 두자.
$$
\begin{gathered}
\varphi_1 = r_{k_1}^f, \\
\varphi_{i+1} = r_{k_{i+1}}^f - r_{k_i}^f
\end{gathered}
$$
이들은 단순함수이고, $|\varphi_{i+1}| \le |r_{k_{i+1}}^f - f| + |r_{k_i}^f - f|$이므로 (2)와 측도 적분의 단조성과 선형성([[linearity-of-the-measure-integral|적분의 선형성]]의 (2), (4))에 의해 $\lVert \varphi_{i+1} \rVert_1 \le 2(1/2)^i$이다. 따라서 $\sum_{i=1}^{\infty} \lVert \varphi_i \rVert_1 < \infty$이다. $i$번째 부분합은 $r_{k_i}^f$이고 $k_i \ge i$이므로 모든 $x$에서 $f(x)$로 수렴한다. 곧 $(\varphi_i)$는 $f$의 급수 표현이고, $f$의 집합대수 적분은 $\int r_{k_i}^f\,d\mu$의 극한, 곧 $f$의 측도 적분이다.

거꾸로 $f$가 집합대수의 뜻으로 적분가능하다고 하고 급수 표현 $(\varphi_j)$를 잡자. 이 문단에서는 $f$가 가측이라는 것을 끝에서만 쓴다. (2)에 의해 모든 $\varphi_j$는 $\mu$-적분가능하고 $\sum_{j=1}^{\infty} \int |\varphi_j|\,d\mu < \infty$이다. [[termwise-integration-of-series-for-a-measure|급수의 항별 적분]]의 (1), (2), (3)에 의해 측도가 0 인 집합 $E$와 $\mu$-적분가능한 함수 $\tilde f$가 있어, $X - E$의 모든 원소 $x$에서 $\tilde f(x) = \sum_{j=1}^{\infty} \varphi_j(x)$이고 측도 적분 $\int \tilde f\,d\mu$는 $\sum_{j=1}^{\infty} \int \varphi_j\,d\mu$, 곧 $f$의 집합대수 적분이다. (1)에 의해 $\mu$-거의 어디서나 $f = \tilde f$이다. $f$가 가측이면 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (7)에 의해 $f$는 $\mu$-적분가능하고 측도 적분은 $\int \tilde f\,d\mu$와 같다.

이때 $|f|$와 $f\chi_A$도 가측이고 $\mu$-적분가능하므로(같은 항목의 (3)의 (i), (5)의 (i)) 앞의 것을 여기에 쓰면 두 뜻의 $\lVert f \rVert_1$과 $\int f\chi_A\,d\mu$가 각각 같다. 측도공간의 뜻의 $\int_A f\,d\mu$는 $\int f\chi_A\,d\mu$와 같고(같은 항목의 (5)의 (i)), 집합대수의 뜻으로는 이것이 정의이다. 측도공간의 뜻의 $\lVert f \rVert_1$은 $|f|$의 측도 적분이다([[l1-seminorm|L¹ 반노름]]의 (1)의 (ii)).

**(4)** $f$가 집합대수의 뜻으로 적분가능하면 (3)의 둘째 문단의 $\tilde f$를 $g$로 둔다. 거꾸로 이런 $g$가 있으면 (3)에 의해 $g$는 집합대수의 뜻으로 적분가능하고 두 뜻의 적분이 같다. 적분가능의 (2)의 (ii)에 의해 $f$도 집합대수의 뜻으로 적분가능하고 적분은 $g$의 것과 같다.

**(5)** [[discrete-probability-space-is-a-measure-space|이산 확률공간은 측도공간이다]]의 (1)에 의해 $(\Omega, \mathscr{P}(\Omega), P)$는 $P(\Omega) = 1$인 측도공간이므로 집합대수 확률공간이다. 모든 $E \subseteq \Omega$가 $\mathscr{P}(\Omega)$의 원소이므로, $E$가 $P$-영집합인 것은 정확히 $P(E) = 0$일 때이고(집합대수 확률공간의 영집합과 거의 어디서나의 (4)의 (i)), 이것은 정확히 모든 $\omega \in E$에서 $m(\omega) = 0$일 때이다([[discrete-probability-space|이산 확률공간]]의 (2)).

**(6)** 이산 확률공간의 (3)에 의해 $(X, m)$은 이산 확률공간이고 그 확률은 $P$이므로, 첫 문장의 앞부분은 (5)이다. 집합대수 위의 단순함수와 적분의 (1)의 (i)을 $J = X$, $\xi$는 $X$ 위의 항등함수, $v_x = f(x)$로 쓰면 $f$는 단순함수이고 $\int f\,dP = \sum_{x \in X} f(x)\,P(\{x\}) = \sum_{x \in X} f(x)\,m(x)$이다. $m(x) = 1/|X|$이면 값은 $0$보다 크고 $X$ 위의 합은 $|X| \cdot 1/|X| = 1$이며 $P(A) = |A| \cdot 1/|X|$이다([[sum-over-a-finite-set|유한집합 위의 합]]).
:::

## 예시와 반례

:::example[앞면이 처음 나오는 번째]
$\Omega = \mathbb{N}$이고 $m(n) = (\tfrac{1}{2})^n$이라 합시다. $\sum_{n=1}^{\infty} (\tfrac{1}{2})^n = 1$이므로([[geometric-series|등비급수]]의 (2)) 이산 확률공간이고, 동전을 던져 앞면이 $n$번째에 처음 나올 확률을 적은 것입니다. (5)에 의해 집합대수 확률공간이 되고, $m$의 값이 모두 양수이므로 $P$-영집합은 공집합뿐입니다.

$f(n) = n$은 값이 무한히 많아 단순함수가 아닙니다. $\varphi_j = \chi_{\{n\,:\,j \le n\}}$이라 하면 모든 $n$에서 $\sum_{j=1}^{\infty} \varphi_j(n) = n$이고, $\lVert \varphi_j \rVert_1 = P(\{n : j \le n\}) = (\tfrac{1}{2})^{j-1}$이므로 크기의 합은 $2$입니다. 따라서 $(\varphi_j)$는 $f$의 급수 표현이고 $\int f\,dP = 2$입니다. $\mathscr{P}(\mathbb{N})$에서는 모든 함수가 가측이므로 (3)에 의해 이것은 측도공간의 뜻의 적분과 같습니다.
:::

:::counterexample[적분가능하지만 가측이 아닌 함수]
$X = \{1, 2, 3\}$, $\mathcal{M} = \{\emptyset, \{1\}, \{2, 3\}, X\}$라 하고, $1 \in A$이면 $\mu(A) = 1$, 아니면 $\mu(A) = 0$이라 합시다. $\mathcal{M}$은 σ-대수이고 $\mu$는 측도입니다. $f = \chi_{\{2\}}$는 $\{f = 1\} = \{2\}$가 $\mathcal{M}$의 원소가 아니므로 가측이 아니고, 측도공간의 뜻으로는 $\mu$-적분가능하지 않습니다. 그러나 $\{2\} \subseteq \{2, 3\}$이고 $\mu(\{2, 3\}) = 0$이므로 거의 어디서나 $f = 0$이고, 집합대수의 뜻으로는 적분가능하며 적분은 $0$입니다. (4)의 $g$로는 값이 $0$인 상수함수를 잡으면 됩니다.
:::

## 확인 질문

:::check[눈이 $1$부터 $6$까지인 주사위에 고른 확률을 주면 $f(x) = x$의 적분은 얼마인가?]
(6)에 의해 $\int f\,dP = \tfrac{1}{6}(1 + 2 + 3 + 4 + 5 + 6) = \tfrac{7}{2}$입니다.
:::

:::check[측도공간에서 $\mu$-영집합은 언제나 $\mathcal{M}$의 원소인가?]
그렇지 않을 수 있습니다. 위 반례에서 $\{2\}$는 측도가 $0$인 집합 $\{2, 3\}$의 부분집합이므로 $\mu$-영집합이지만 $\mathcal{M}$의 원소가 아닙니다. (1)이 말하는 것은 $\mathcal{M}$의 원소이고 측도가 $0$인 집합에 들어간다는 것까지입니다.
:::
