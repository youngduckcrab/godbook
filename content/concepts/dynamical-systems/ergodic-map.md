---
title: 에르고딕 보측변환
title_en: Ergodic Measure-Preserving Maps
aliases: [에르고딕, 에르고딕성, 에르고딕 변환, 상관의 평균, ergodic map, ergodic transformation, ergodicity, average mixing]
kind: definition
field: dynamical-systems
msc: ["37A25", "37A30", "37A05"]
level: undergrad
summary: "A 의 점이 k 번 옮긴 뒤 B 에 드는 확률을 시간에 대해 평균했을 때 A 와 B 의 확률의 곱으로 가는 보측변환을 에르고딕이라 정의한다. 이것이 A = B 인 경우만 확인하는 것, 시간 평균이 적분으로 평균수렴하는 것과 같음을 증명하고, 에르고딕이면 역상이 자신과 같은 집합의 확률이 0 이나 1 임을 보인다."
requires: [measure-preserving-map, measure-preserving-map-examples, set-algebra-probability, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, integral-on-a-set-algebra, set-algebra-probability-from-a-measure-space, algebra-of-intervals-in-unit-interval, averages-of-a-contraction, real-function-space, subspace, vector-space-over-a-field, finite-sums-in-a-ring, iterates-of-a-map, indicator-function, limit-of-sum-and-product, cauchy-iff-convergent, mathematical-induction]
sources:
  - ref: kocsard-ergodic-theory
    loc: "8절 첫머리의 정의와 Theorem 8.1 (p.43–44), Exercise 8.2 (p.45)"
    checked: original
    note: "출처는 측도공간에서 f⁻¹(A) = A 인 가측집합 A 의 측도가 0 이나 1 이라는 것을 에르고딕의 정의로 삼는다. 이 항목의 정의는 출처의 Theorem 8.1 의 조건 4 를 집합대수에서 적은 것이고, (4)의 (iii)은 출처가 조건 4 에서 조건 1 을 끌어내는 계산(p.44)과 같은 결론이다. Exercise 8.2 는 σ-대수를 생성하는 집합대수의 원소에서만 조건 4 를 확인해도 출처의 뜻으로 에르고딕임을 보이라는 문제로, 집합대수에서 이 조건을 정의로 삼는 것과 표준 정의를 잇는다. 이 항목은 그 문제를 풀지도 쓰지도 않는다. 출처는 조건 4 를 버코프의 정리와 지배 수렴 정리로 얻고, 이 항목의 증명은 그것들을 쓰지 않는다."
  - ref: ryzhikov-ergodic-transformations
    loc: "2절 Properties of transformations equivalent to ergodicity, 성질 3, 4 (p.7–8)와 성질 3 의 증명 (p.8–9), 성질 4 의 증명 (p.9–10)"
    checked: original
    note: "출처는 성질 3(두 집합의 상관의 평균이 측도의 곱으로 간다)과 성질 4(시간 평균이 L² 에서 강하게 수렴한다)를 에르고딕성과 같은 성질로 든다. 이 항목의 (2)의 (a)와 (c)가 그것을 집합대수에서 적은 것이다. 출처는 약한 극한점으로 증명하고, 이 항목은 평균이 코시 열이라는 것으로 증명한다."
  - ref: afp-ergodic-theory
    loc: "Ergodicity.thy 의 AE_equal_preimage_then_null_or_conull (:51), AE_Invariant_func_is_AE_constant (:196), AE_increasing_func_is_AE_constant (:221)"
    checked: original
    note: ":51 은 역상과 측도 0 만큼만 다른 가측집합의 측도가 0 이거나 여집합의 측도가 0 이라는 것으로 (4)의 (iii)에, :196 은 거의 어디서나 f(T x) = f(x) 인 가측함수가 거의 어디서나 상수라는 것으로 (4)의 (ii)에 해당한다. 출처의 에르고딕은 불변집합으로 정한 것이다. :221 은 거의 어디서나 f(T x) ≥ f(x) 인 가측함수가 거의 어디서나 상수라는 것이다. 확인 질문 '$T$가 에르고딕이고 $f$가 단순함수이며 모든 $x$에서 $f(T(x)) \\ge f(x)$이면 $f$는 어떤 함수인가?'는 단순함수의 경우이다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 5 첫머리 (p.10)"
    checked: original
    note: "출처는 에르고딕성을 두 가측집합의 상관의 평균이 측도의 곱으로 간다는 것으로 적을 수 있다고 하고, 약한 섞임과 섞임을 그것에 견주어 정한다. 이 항목의 정의는 이 꼴을 집합대수에서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, 단순함수와 $\int f\,d\mu$, $\langle f, g \rangle$, $\lVert f \rVert_1$, $\lVert f \rVert_2$, $\lVert f \rVert_\infty$는 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이다. $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]], 적분가능한 함수와 그 $\int f\,d\mu$, $\lVert f \rVert_1$은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것이다. 보측변환과 반복의 역상 $T^{-k}(A)$, 시간 평균 $\operatorname{Av}_n f$는 [[measure-preserving-map|보측변환]]의 것이고, 준내적과 선형사상 $U$의 평균 $\operatorname{Av}_n^{U}$는 [[averages-of-a-contraction|노름을 늘리지 않는 선형사상의 평균]]의 것이다. 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이고, 실수 $c$는 값이 $c$인 상수함수도 나타낸다. 아래에서 $(X, \mathcal{A}, \mu)$는 집합대수 확률공간이고 $T : X \to X$는 그 보측변환이다.

**에르고딕.** $T$가 **에르고딕**(ergodic)인 것은 정확히 $\mathcal{A}$의 모든 원소 $A$, $B$에서
$$
\begin{aligned}
&\lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B)) \\
&\qquad = \mu(A)\,\mu(B)
\end{aligned}
$$
일 때이다. $\mu(A \cap T^{-k}(B))$, 곧 $A$의 점이면서 $k$번 옮긴 뒤 $B$에 드는 점의 집합의 확률을 $A$와 $B$의 $k$걸음 뒤의 **상관**(correlation)이라 한다.

**흔한 정의와의 차이.** 측도공간에서는 보통 "$T^{-1}(A) = A$인 모든 가측집합 $A$의 확률이 $0$이거나 $1$이다"를 에르고딕의 정의로 삼는다. 이 항목의 정의는 그것과 다르다. 위의 뜻으로 에르고딕이면 $\mathcal{A}$의 원소에 대하여 이 조건이 성립한다((4)의 (iii)). 거꾸로 이 조건에서 위의 뜻의 에르고딕을 얻을 수 있다고는 이 항목에서 말하지 않는다.

다음이 성립한다. $f$, $g$는 $X$ 위의 실숫값 함수이고 $m$, $n$은 자연수이다. (1)에서는 $T$가 에르고딕이라고 가정하지 않는다.

1. (시간 평균의 열은 코시 열이다) (iv) 말고는 $f$, $g$가 단순함수라 하자.
   - (i) 단순함수 전체의 집합 $V$는 점마다의 덧셈과 상수배로 실수 위의 벡터공간이고, $\langle \cdot, \cdot \rangle$은 $V$ 위의 준내적이며 그것이 정하는 $\lVert f \rVert$는 $\lVert f \rVert_2$이다. $Uf = f \circ T$로 정한 $U : V \to V$는 선형사상이고 $\lVert Uf \rVert_2 = \lVert f \rVert_2$이며 $\operatorname{Av}_n^{U} f = \operatorname{Av}_n f$이다.
   - (ii) $p$가 $1$이거나 $2$이고 $\varepsilon$이 양의 실수이면, 자연수 $M$이 있어 $n, m \ge M$인 모든 자연수 $n$, $m$에서 $\lVert \operatorname{Av}_n f - \operatorname{Av}_m f \rVert_p < \varepsilon$이다.
   - (iii) $p$가 $1$이거나 $2$이면 실수열 $(\lVert \operatorname{Av}_n f \rVert_p)$는 수렴한다. 모든 자연수 $m$에서 $(\lVert \operatorname{Av}_n \operatorname{Av}_m f \rVert_p)$도 $n$이 커질 때 같은 수로 수렴한다.
   - (iv) $f$가 단순함수가 아니어도 적분가능하면, $p = 1$에서 (ii)가 성립하고 $(\lVert \operatorname{Av}_n f \rVert_1)$은 수렴한다.
   - (v) $\mathcal{A}$의 모든 원소 $A$, $B$에서 $\langle \operatorname{Av}_n \chi_B, \chi_A \rangle = \frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B))$이다.
2. (같은 말) 다음 다섯은 서로 같은 말이다.
   - (a) $T$는 에르고딕이다.
   - (b) 모든 $B \in \mathcal{A}$에서 $\frac{1}{n} \sum_{k=0}^{n-1} \mu(B \cap T^{-k}(B))$가 $\mu(B)^2$으로 수렴한다.
   - (c) 모든 단순함수 $f$에서 $\lVert \operatorname{Av}_n f - \int f\,d\mu \rVert_2$가 $0$으로 수렴한다.
   - (d) 모든 단순함수 $f$에서 $\lVert \operatorname{Av}_n f - \int f\,d\mu \rVert_1$이 $0$으로 수렴한다.
   - (e) 모든 단순함수 $f$, $g$에서 $\langle \operatorname{Av}_n f, g \rangle$가 $\int f\,d\mu \int g\,d\mu$로 수렴한다.
3. (간단한 집합들로 하는 판정) $\mathcal{G} \subseteq \mathcal{A}$이고 $\mathcal{A}$의 모든 원소가 $\mathcal{G}$의 서로소인 유한 개의 원소의 합집합이라 하자. $\mathcal{G}$의 모든 원소 $A$, $B$에서 $\frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B))$가 $\mu(A)\,\mu(B)$로 수렴하면 $T$는 에르고딕이다.
4. (에르고딕이면) $T$가 에르고딕이라 하자.
   - (i) $f$가 적분가능하면 $\lVert \operatorname{Av}_n f - \int f\,d\mu \rVert_1$은 $0$으로 수렴하고, 모든 단순함수 $w$에서 $\int (\operatorname{Av}_n f)\,w\,d\mu$는 $\int f\,d\mu \int w\,d\mu$로 수렴한다.
   - (ii) $f$가 적분가능하고 $\mu$-거의 모든 $x$에서 $f(T(x)) = f(x)$이면, $\mu$-거의 모든 $x$에서 $f(x) = \int f\,d\mu$이다.
   - (iii) $A \in \mathcal{A}$이고 $T^{-1}(A) = A$이면 $\mu(A)$는 $0$이거나 $1$이다. 더 일반적으로 $A \in \mathcal{A}$이고 $(A - T^{-1}(A)) \cup (T^{-1}(A) - A)$의 확률이 $0$이면 $\mu(A)$는 $0$이거나 $1$이다.
5. (확률이 $0$과 $1$뿐인 경우) $\mathcal{A}$의 모든 원소의 확률이 $0$이거나 $1$이면 $(X, \mathcal{A}, \mu)$의 모든 보측변환은 에르고딕이다. 특히 $\mathcal{A} = \{\emptyset, X\}$이거나 $X$의 원소가 하나이면 그렇다.
:::

:::english
Set-algebra probability spaces, simple functions with $\int f\,d\mu$, $\langle f, g \rangle$, $\lVert f \rVert_1$, $\lVert f \rVert_2$, $\lVert f \rVert_\infty$, $\mu$-almost everywhere, integrable functions with $\int f\,d\mu$ and $\lVert f \rVert_1$, measure-preserving maps with the iterated preimages $T^{-k}(A)$ and the time averages $\operatorname{Av}_n f$, semi-inner products and the averages $\operatorname{Av}_n^{U}$ of a linear map $U$, and indicator functions $\chi_A$ are as defined earlier on this site; a real number $c$ also denotes the constant function with value $c$. Below, $(X, \mathcal{A}, \mu)$ is a set-algebra probability space and $T : X \to X$ is a measure-preserving map of it.

**Ergodic.** $T$ is **ergodic** if and only if, for all $A, B \in \mathcal{A}$,
$$
\begin{aligned}
&\lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B)) \\
&\qquad = \mu(A)\,\mu(B).
\end{aligned}
$$
The number $\mu(A \cap T^{-k}(B))$, the probability of the set of points of $A$ that lie in $B$ after $k$ steps, is called the **correlation** of $A$ and $B$ after $k$ steps.

**Difference from the usual definition.** On measure spaces one usually defines ergodicity by "every measurable set $A$ with $T^{-1}(A) = A$ has probability $0$ or $1$". The definition used here is different. If $T$ is ergodic in the sense above, then that condition holds for the elements of $\mathcal{A}$ (part (4)(iii)). We do not claim here that, conversely, ergodicity in the sense above can be obtained from that condition.

The following hold. Here $f$, $g$ are real-valued functions on $X$ and $m$, $n$ are natural numbers. In (1), $T$ is not assumed to be ergodic.

1. (The time averages form a Cauchy sequence) Except in (iv), let $f$, $g$ be simple.
   - (i) The set $V$ of all simple functions is a real vector space under pointwise addition and scalar multiplication, $\langle \cdot, \cdot \rangle$ is a semi-inner product on $V$, and the $\lVert f \rVert$ it determines is $\lVert f \rVert_2$. The map $U : V \to V$ given by $Uf = f \circ T$ is linear, $\lVert Uf \rVert_2 = \lVert f \rVert_2$, and $\operatorname{Av}_n^{U} f = \operatorname{Av}_n f$.
   - (ii) If $p$ is $1$ or $2$ and $\varepsilon$ is a positive real number, then there is a natural number $M$ such that $\lVert \operatorname{Av}_n f - \operatorname{Av}_m f \rVert_p < \varepsilon$ for all natural numbers $n, m \ge M$.
   - (iii) If $p$ is $1$ or $2$, the real sequence $(\lVert \operatorname{Av}_n f \rVert_p)$ converges. For every natural number $m$, $(\lVert \operatorname{Av}_n \operatorname{Av}_m f \rVert_p)$ converges to the same number as $n$ grows.
   - (iv) If $f$ is integrable, even if not simple, then (ii) holds with $p = 1$ and $(\lVert \operatorname{Av}_n f \rVert_1)$ converges.
   - (v) For all $A, B \in \mathcal{A}$, $\langle \operatorname{Av}_n \chi_B, \chi_A \rangle = \frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B))$.
2. (Equivalent conditions) The following five are equivalent.
   - (a) $T$ is ergodic.
   - (b) For every $B \in \mathcal{A}$, $\frac{1}{n} \sum_{k=0}^{n-1} \mu(B \cap T^{-k}(B))$ converges to $\mu(B)^2$.
   - (c) For every simple function $f$, $\lVert \operatorname{Av}_n f - \int f\,d\mu \rVert_2$ converges to $0$.
   - (d) For every simple function $f$, $\lVert \operatorname{Av}_n f - \int f\,d\mu \rVert_1$ converges to $0$.
   - (e) For all simple functions $f$, $g$, $\langle \operatorname{Av}_n f, g \rangle$ converges to $\int f\,d\mu \int g\,d\mu$.
3. (Checking on simple sets) Let $\mathcal{G} \subseteq \mathcal{A}$ be such that every element of $\mathcal{A}$ is a union of finitely many pairwise disjoint elements of $\mathcal{G}$. If $\frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B))$ converges to $\mu(A)\,\mu(B)$ for all $A, B \in \mathcal{G}$, then $T$ is ergodic.
4. (Consequences) Let $T$ be ergodic.
   - (i) If $f$ is integrable, then $\lVert \operatorname{Av}_n f - \int f\,d\mu \rVert_1$ converges to $0$, and for every simple function $w$, $\int (\operatorname{Av}_n f)\,w\,d\mu$ converges to $\int f\,d\mu \int w\,d\mu$.
   - (ii) If $f$ is integrable and $f(T(x)) = f(x)$ for $\mu$-almost every $x$, then $f(x) = \int f\,d\mu$ for $\mu$-almost every $x$.
   - (iii) If $A \in \mathcal{A}$ and $T^{-1}(A) = A$, then $\mu(A)$ is $0$ or $1$. More generally, if $A \in \mathcal{A}$ and $(A - T^{-1}(A)) \cup (T^{-1}(A) - A)$ has probability $0$, then $\mu(A)$ is $0$ or $1$.
5. (When all probabilities are $0$ or $1$) If every element of $\mathcal{A}$ has probability $0$ or $1$, then every measure-preserving map of $(X, \mathcal{A}, \mu)$ is ergodic. In particular this holds if $\mathcal{A} = \{\emptyset, X\}$ or if $X$ has exactly one element.
:::

## 직관

물에 잉크를 떨어뜨리고 젓는다고 해 봅시다. $A$가 처음에 잉크가 있던 자리이고 $T$가 한 번 젓는 일이라면, $\mu(A \cap T^{-k}(B))$는 $k$번 저은 뒤 $B$ 안에 있는 잉크의 양입니다. 정의는 이 양을 오래 평균하면 잉크 전체의 양 $\mu(A)$에 $B$의 크기를 곱한 것이 된다고 말합니다. $A$에서 출발했다는 사실이 $B$에 머무는 시간에 평균적으로 영향을 주지 않는다는 뜻입니다. 저을 때마다 잉크가 더 고르게 퍼지기를 바라지는 않습니다. 고르지 않은 것이 엇갈리며 평균에서 지워져도 됩니다.

(2)의 (d)는 같은 사실을 시간 평균으로 말합니다. $f$를 궤도를 따라 $n$번 재어 평균한 값이, 평균적인 출발점에서는 공간 전체에 대한 평균 $\int f\,d\mu$에 가까워집니다. (b)는 확인할 일을 줄여 줍니다. 서로 다른 두 집합을 볼 필요 없이, 집합 하나가 자기 자신과 겹치는 정도만 보면 됩니다. 이것이 되는 까닭은 시간 평균의 열이 언제나 코시 열이고 그 길이의 극한을 처음 함수와의 짝 $\langle \operatorname{Av}_n f, f \rangle$에서 읽을 수 있기 때문입니다.

보통의 교재는 "$T$가 공간을 두 조각으로 나누지 않는다"는 것으로 에르고딕을 정의합니다. $T^{-1}(A) = A$이면 $A$의 점은 계속 $A$ 안에, 밖의 점은 계속 밖에 머물기 때문입니다. 이 강의가 그 정의를 쓰지 않는 까닭은 집합대수에 집합이 적을 수 있다는 데 있습니다. $T$가 공간을 나누더라도 그 조각이 $\mathcal{A}$의 원소가 아니면 $\mathcal{A}$ 안에서는 보이지 않습니다. 이에 견주어 위의 정의는 $\mathcal{A}$의 원소와 그 역상의 확률만으로 적히면서도 시간 평균에 관한 결론을 줍니다. $\mathcal{A}$가 σ-대수이면 두 정의가 같다는 것은 [[invariant-sets-of-an-ergodic-map|σ-대수에서의 불변집합과 에르고딕성]]에서 증명합니다.

마르코프 연쇄 강의의 [[ergodic-and-regular-chains|에르고딕 연쇄]]는 모든 상태에서 모든 상태로 갈 수 있는 연쇄를 가리키는 다른 정의입니다.

## 성질의 증명

:::idea
단순함수의 공간에서 $f$를 $f \circ T$로 보내는 것은 길이를 지키는 선형사상이므로, 평균의 열은 코시 열이다. (b)는 $\langle \operatorname{Av}_n f, f \rangle$가 $0$으로 가면 $\lVert \operatorname{Av}_n f \rVert_2$도 $0$으로 간다는 것을 $f = \chi_B - \mu(B)$에 써서 (c)를 준다. 나머지는 코시–슈바르츠 부등식과 단순함수로 근사하기이다.
:::

:::hint
(b)에서 (c)로 갈 때 $f_0 = \chi_B - \mu(B)$로 두고 $\langle \operatorname{Av}_n f_0, f_0 \rangle$를 전개하라. 네 항 가운데 셋은 $n$에 따라 달라지지 않는다.
:::

:::hint
(4)의 (ii)에서 거의 모든 $x$의 궤도 전체에서 $f$의 값이 같다. 그러면 $\operatorname{Av}_n f$는 무엇인가?
:::

:::proof
[[set-algebra-probability|집합대수와 그 위의 확률]]의 번호는 "확률의 (n)"으로, [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 번호는 "단순함수의 (n)"으로, [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 번호는 "영집합의 (n)"으로, [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 번호는 "적분가능의 (n)"으로, [[measure-preserving-map|보측변환]]의 번호는 "보측변환의 (n)"으로, [[averages-of-a-contraction|노름을 늘리지 않는 선형사상의 평균]]의 번호는 "평균의 (n)"으로 인용한다. 실수 $c$에 대하여 상수함수의 시간 평균은 자신이므로 보측변환의 (6)의 (i)에 의해 $\operatorname{Av}_n(f - c) = \operatorname{Av}_n f - c$이다. 상수함수 $c$에서 $\lVert c \rVert_1 = \lVert c \rVert_2 = |c|$이다.

**(1)** (i) $X$ 위의 실숫값 함수 전체는 벡터공간이고([[real-function-space|실숫값 함수의 공간]]의 명제 (1)), 단순함수의 (1)의 (ii), (iii)에 의해 $V$는 상수함수 $0$을 담고 덧셈과 상수배에 닫혀 있으므로 부분공간이다. 따라서 $V$는 벡터공간이고([[subspace|부분공간]]의 (P1)), 이것은 체 $\mathbb{R}$ 위의 벡터공간이라는 것과 같은 말이다([[vector-space-over-a-field|체 위의 벡터공간]]의 (2)). 단순함수의 (3)의 (i)이 준내적의 세 조건이고 $\langle f, f \rangle = \lVert f \rVert_2^2$이다. $f \circ T$는 단순함수이고 $\lVert f \circ T \rVert_2 = \lVert f \rVert_2$이다(보측변환의 (3)). $(\alpha f + \beta g) \circ T = \alpha (f \circ T) + \beta (g \circ T)$이므로 $U$는 선형이다. $U^0 f = f$이고, $U^k f = f \circ T^k$이면 $U^{k+1} f = f \circ T^k \circ T = f \circ T^{k+1}$이다([[iterates-of-a-map|함수의 반복과 궤도]]의 (1)). 그러므로 [[mathematical-induction|귀납법]]으로 $0$ 이상인 모든 정수 $k$에서 $U^k f = f \circ T^k$이다. 점 $x$에서의 값을 취하는 것은 덧셈을 지키므로([[finite-sums-in-a-ring|환의 유한 합]]의 (7)) $\operatorname{Av}_n^{U} f$의 $x$에서의 값은 $\frac{1}{n} \sum_{k=0}^{n-1} f(T^k(x)) = \operatorname{Av}_n f(x)$이다.

(ii) $p = 2$이면 평균의 (4)의 (ii)이다. 단순함수의 (3)의 (iv)에 의해 $\lVert \cdot \rVert_1 \le \lVert \cdot \rVert_2$이므로 같은 $M$이 $p = 1$에서도 통한다.

(iii) 삼각부등식(단순함수의 (3)의 (iii))에 의해 $\bigl| \lVert \operatorname{Av}_n f \rVert_p - \lVert \operatorname{Av}_m f \rVert_p \bigr| \le \lVert \operatorname{Av}_n f - \operatorname{Av}_m f \rVert_p$이므로, (ii)에 의해 이 실수열은 코시 수열이고 [[cauchy-iff-convergent|수렴한다]]. 또 평균의 (2)의 (iv)에 의해
$$
\begin{aligned}
&\lVert \operatorname{Av}_n \operatorname{Av}_m f - \operatorname{Av}_n f \rVert_p \\
&\quad \le \lVert \operatorname{Av}_n \operatorname{Av}_m f - \operatorname{Av}_n f \rVert_2 \\
&\quad \le \frac{m - 1}{n} \lVert f \rVert_2
\end{aligned}
$$
이고 오른쪽은 $n$이 커질 때 $0$으로 간다. 따라서 두 수열 $(\lVert \operatorname{Av}_n \operatorname{Av}_m f \rVert_p)$와 $(\lVert \operatorname{Av}_n f \rVert_p)$의 차는 $0$으로 수렴한다.

(iv) $\varepsilon > 0$이라 하자. 적분가능의 (4)의 (i)에 의해 $\lVert f - w \rVert_1 < \frac{\varepsilon}{3}$인 단순함수 $w$가 있다. 보측변환의 (6)의 (i), (iii)에 의해 모든 $n$에서 $\lVert \operatorname{Av}_n f - \operatorname{Av}_n w \rVert_1 = \lVert \operatorname{Av}_n (f - w) \rVert_1 < \frac{\varepsilon}{3}$이다. $w$와 $\frac{\varepsilon}{3}$에 (ii)를 써서 얻은 $M$에 대하여 $n, m \ge M$이면 삼각부등식(적분가능의 (3)의 (iii))에 의해 $\lVert \operatorname{Av}_n f - \operatorname{Av}_m f \rVert_1 < \varepsilon$이다. 수렴은 (iii)에서처럼 나온다.

(v) $\chi_B \circ T^k = \chi_{T^{-k}(B)}$이고(보측변환의 (3)) $\chi_{T^{-k}(B)}\,\chi_A = \chi_{A \cap T^{-k}(B)}$이므로([[indicator-function|지시함수]]의 (3)), 단순함수의 (1)의 (iii)과 (2)의 (i)에서 나온다.

**(2)** (a)이면 (b)이다. $A = B$로 두면 된다.

(b)이면 (c)이다. 먼저 $f = \chi_B$($B \in \mathcal{A}$)라 하고 $b = \mu(B)$, $f_0 = \chi_B - b$로 두자. $\int \operatorname{Av}_n \chi_B\,d\mu = \int \chi_B\,d\mu = b$이므로(보측변환의 (6)의 (iii)과 단순함수의 (1)의 (iii))
$$
\begin{aligned}
&\langle \operatorname{Av}_n f_0, f_0 \rangle \\
&\quad = \langle \operatorname{Av}_n \chi_B - b, \chi_B - b \rangle \\
&\quad = \langle \operatorname{Av}_n \chi_B, \chi_B \rangle - b^2 - b^2 + b^2 \\
&\quad = \frac{1}{n} \sum_{k=0}^{n-1} \mu(B \cap T^{-k}(B)) - b^2
\end{aligned}
$$
이다. (b)에 의해 이 수는 $0$으로 수렴한다. (1)의 (i)에 의해 평균의 (5)의 (iii)을 쓸 수 있으므로 $\lVert \operatorname{Av}_n f_0 \rVert_2 = \lVert \operatorname{Av}_n \chi_B - b \rVert_2$도 $0$으로 수렴한다.

이제 $f$가 단순함수라 하자. $f = \sum_{c \in f(X)} c\,\chi_{\{f = c\}}$이고, 적분의 정의에 의해 $\int f\,d\mu = \sum_{c \in f(X)} c\,\mu(\{f = c\})$이다. $\operatorname{Av}_n$은 선형이므로(보측변환의 (6)의 (i)) 삼각부등식에 의해
$$
\begin{aligned}
&\Bigl\lVert \operatorname{Av}_n f - \int f\,d\mu \Bigr\rVert_2 \\
&\quad \le \sum_{c \in f(X)} |c|\, \bigl\lVert \operatorname{Av}_n \chi_{\{f = c\}} \\
&\qquad\qquad - \mu(\{f = c\}) \bigr\rVert_2
\end{aligned}
$$
이고, $f(X)$는 유한집합이므로 오른쪽은 $0$으로 수렴한다.

(c)이면 (d)이다. $\lVert \cdot \rVert_1 \le \lVert \cdot \rVert_2$이기 때문이다.

(d)이면 (e)이다. $\langle \int f\,d\mu, g \rangle = \int f\,d\mu \int g\,d\mu$이므로 단순함수의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\Bigl| \langle \operatorname{Av}_n f, g \rangle - \int f\,d\mu \int g\,d\mu \Bigr| \\
&\quad \le \lVert g \rVert_\infty \Bigl\lVert \operatorname{Av}_n f - \int f\,d\mu \Bigr\rVert_1
\end{aligned}
$$
이다.

(e)이면 (a)이다. $f = \chi_B$, $g = \chi_A$로 두고 (1)의 (v)를 쓴다.

**(3)** $A, B \in \mathcal{A}$라 하자. $A$는 $\mathcal{G}$의 서로소인 원소 $A_i$($i \in I$)의, $B$는 $\mathcal{G}$의 서로소인 원소 $B_j$($j \in J$)의 합집합이고 $I$, $J$는 유한집합이다. $A \cap T^{-k}(B)$는 $(i, j) \in I \times J$에 대한 $A_i \cap T^{-k}(B_j)$의 합집합이고, 이 집합들은 서로소이다. 확률의 (2)의 (ii)에 의해
$$
\begin{aligned}
&\frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B)) \\
&\quad = \sum_{(i, j) \in I \times J} \frac{1}{n} \sum_{k=0}^{n-1} \mu(A_i \cap T^{-k}(B_j))
\end{aligned}
$$
이고, 이것은 $\sum_{(i, j)} \mu(A_i)\,\mu(B_j) = \mu(A)\,\mu(B)$로 수렴한다([[limit-of-sum-and-product|극한의 사칙연산]]).

**(4)** (i) $\varepsilon > 0$이라 하고 $w_0$을 $\lVert f - w_0 \rVert_1 < \varepsilon$인 단순함수라 하자. $\bigl| \int w_0\,d\mu - \int f\,d\mu \bigr| \le \lVert w_0 - f \rVert_1$이므로(적분가능의 (3)의 (i), (ii))
$$
\begin{aligned}
&\Bigl\lVert \operatorname{Av}_n f - \int f\,d\mu \Bigr\rVert_1 \\
&\quad \le \lVert \operatorname{Av}_n (f - w_0) \rVert_1 \\
&\qquad + \Bigl\lVert \operatorname{Av}_n w_0 - \int w_0\,d\mu \Bigr\rVert_1 \\
&\qquad + \Bigl| \int w_0\,d\mu - \int f\,d\mu \Bigr| \\
&\quad < 2\varepsilon + \Bigl\lVert \operatorname{Av}_n w_0 - \int w_0\,d\mu \Bigr\rVert_1
\end{aligned}
$$
이다. (2)의 (d)에 의해 끝 항은 충분히 큰 모든 $n$에서 $\varepsilon$보다 작다. 둘째 문장은 $\bigl| \int (\operatorname{Av}_n f - \int f\,d\mu)\,w\,d\mu \bigr| \le \lVert w \rVert_\infty \lVert \operatorname{Av}_n f - \int f\,d\mu \rVert_1$에서 나온다(적분가능의 (3)의 (ii), (iv)).

(ii) 보측변환의 (4)의 (iii)에 의해 $\mu$-거의 모든 $x$에서, $0$ 이상인 모든 정수 $k$에 대하여 $f(T^{k+1}(x)) = f(T^k(x))$이다. 이런 $x$에서는 모든 $k$에서 $f(T^k(x)) = f(x)$이므로 모든 $n$에서 $\operatorname{Av}_n f(x) = f(x)$이다. 따라서 모든 $n$에서 $\lVert f - \int f\,d\mu \rVert_1 = \lVert \operatorname{Av}_n f - \int f\,d\mu \rVert_1$이고(적분가능의 (2)의 (ii)), (i)에 의해 이 수는 $0$이다. 적분가능의 (5)를 쓰면 된다.

(iii) $T^{-1}(A) = A$이면 둘째 문장의 집합은 공집합이므로 둘째 문장만 보이면 된다. $f = \chi_A$로 두면 $f \circ T = \chi_{T^{-1}(A)}$이고, $f(T(x)) \ne f(x)$인 $x$의 집합이 바로 $(A - T^{-1}(A)) \cup (T^{-1}(A) - A)$이다. 이것은 $\mathcal{A}$의 원소이고 확률이 $0$이므로 $\mu$-영집합이다(영집합의 (4)의 (i)). (ii)에 의해 $\mu$-거의 모든 $x$에서 $\chi_A(x) = \mu(A)$이다. 이런 $x$가 적어도 하나 있으므로(영집합의 (4)의 (ii)) $\mu(A)$는 $0$이거나 $1$이다.

**(5)** $T$가 보측변환이고 $A, B \in \mathcal{A}$라 하자. $\mu(A) = 0$이거나 $\mu(B) = 0$이면, $\mu(T^{-k}(B)) = \mu(B)$이므로 모든 $k$에서 $\mu(A \cap T^{-k}(B)) = 0 = \mu(A)\,\mu(B)$이다. $\mu(A) = \mu(B) = 1$이면 $X - (A \cap T^{-k}(B))$는 확률이 $0$인 두 집합 $X - A$, $X - T^{-k}(B)$의 합집합이므로 확률이 $0$이고, $\mu(A \cap T^{-k}(B)) = 1$이다. 어느 경우에나 평균의 모든 항이 $\mu(A)\,\mu(B)$이다. $X$의 원소가 하나이면 $\mathcal{A} = \{\emptyset, X\}$이고, $\mu(\emptyset) = 0$, $\mu(X) = 1$이다.
:::

## 예시와 반례

:::example[두 점의 맞바꿈과 확률이 0 인 점 하나]
$X = \{0, 1, 2\}$의 모든 부분집합에, $0$과 $1$에 $\tfrac{1}{2}$씩, $2$에 $0$을 주는 확률 $P$를 놓습니다([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)). $T(0) = 1$, $T(1) = 0$, $T(2) = 0$이라 합시다. $T^{-1}(\{0\}) = \{1, 2\}$, $T^{-1}(\{1\}) = \{0\}$, $T^{-1}(\{2\}) = \emptyset$의 확률은 차례로 $\tfrac{1}{2}$, $\tfrac{1}{2}$, $0$이므로 $T$는 보측변환입니다([[measure-preserving-map-examples|보측변환의 예]]의 (3)의 (i)). $T$는 단사도 전사도 아닙니다.

$B = \{0\}$이면 $P(B \cap T^{-k}(B))$는 $k$가 짝수일 때 $\tfrac{1}{2}$, 홀수일 때 $0$입니다. 이 수열은 수렴하지 않지만 평균은 $\tfrac{1}{4} = P(B)^2$으로 수렴합니다. $B = \{1\}$에서도 같습니다. $B$에 $2$를 넣거나 빼도 $T^{-k}(\{2\})$의 확률이 $0$이므로 이 확률들은 바뀌지 않습니다. $B$가 $0$과 $1$을 모두 담으면 모든 항이 $1$이고, 하나도 담지 않으면 모든 항이 $0$입니다. 그러므로 (2)의 (b)에 의해 $T$는 에르고딕입니다.
:::

:::counterexample[단위구간의 한쪽에서만 움직이기]
$([0, 1), \mathcal{I}, \lambda)$를 [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 확률공간이라 합시다. $[0, \tfrac{1}{6})$에서는 $T(x) = x + \tfrac{1}{6}$, $[\tfrac{1}{6}, \tfrac{1}{3})$에서는 $T(x) = x - \tfrac{1}{6}$, $[\tfrac{1}{3}, 1)$에서는 $T(x) = x$라 합시다. $T$는 전단사이고, 구간 $[c, d)$를 세 조각으로 잘라 저마다 옮긴 것이 역상이므로 길이가 보존됩니다. 보측변환의 (2)에 의해 $T$는 보측변환입니다.

$A = [0, \tfrac{1}{3})$이면 $T^{-1}(A) = A$이고 $\lambda(A) = \tfrac{1}{3}$이므로 (4)의 (iii)에 의해 $T$는 에르고딕이 아닙니다. 정의로 바로 보아도 $\lambda(A \cap T^{-k}(A))$는 늘 $\tfrac{1}{3}$이고 $\lambda(A)^2 = \tfrac{1}{9}$이 아닙니다.
:::

:::counterexample[모든 점에서의 수렴은 아니다]
$X = \{0, 1\}$의 모든 부분집합에 $P(\{0\}) = 1$, $P(\{1\}) = 0$인 확률을 놓고 $T$를 항등함수라 합시다. 확률이 $0$과 $1$뿐이므로 (5)에 의해 $T$는 에르고딕입니다. $f = \chi_{\{0\}}$이면 $\int f\,dP = 1$이지만 모든 $n$에서 $\operatorname{Av}_n f(1) = 0$입니다. (2)의 (c)와 (d)는 확률로 잰 크기가 $0$으로 간다는 것이고, 점 하나하나에서의 수렴을 말하지 않습니다.
:::

## 확인 질문

:::check[$T$가 에르고딕이면 $T^2$도 에르고딕인가?]
그렇지 않을 수 있습니다. $X = \{0, 1\}$에 고른 확률을 주고 $T$가 두 점을 맞바꾼다고 합시다. 위 예시에서 점 $2$를 뺀 것이고 같은 계산으로 $T$는 에르고딕입니다. 그러나 $T^2$은 항등함수이므로 $A = \{0\}$에서 $(T^2)^{-1}(A) = A$이고 $P(A) = \tfrac{1}{2}$입니다. (4)의 (iii)에 의해 $T^2$은 에르고딕이 아닙니다. $T$가 고르지 않은 것을 번갈아 지우고 있었는데, 두 걸음씩 보면 지워지지 않습니다.
:::

:::check[$T$가 에르고딕이고 $f$가 단순함수이며 모든 $x$에서 $f(T(x)) \ge f(x)$이면 $f$는 어떤 함수인가?]
$\mu$-거의 어디서나 상수입니다. $g = f \circ T - f$는 값이 $0$ 이상인 단순함수이고 $\int g\,d\mu = \int f \circ T\,d\mu - \int f\,d\mu = 0$입니다. 따라서 $\lVert g \rVert_1 = 0$이고 $\mu(\{g \ne 0\}) = 0$, 곧 $\mu$-거의 모든 $x$에서 $f(T(x)) = f(x)$입니다. (4)의 (ii)에 의해 $\mu$-거의 모든 $x$에서 $f(x) = \int f\,d\mu$입니다. 에르고딕인 변환을 따라 줄지 않는 양은 이미 거의 어디서나 상수입니다.
:::
