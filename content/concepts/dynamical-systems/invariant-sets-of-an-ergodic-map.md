---
title: σ-대수에서의 불변집합과 에르고딕성
title_en: Invariant Sets and Ergodicity on σ-Algebras
aliases: [에르고딕성의 표준 정의, 불변집합과 에르고딕성, 불변함수는 상수, invariant sets, invariant functions, standard definition of ergodicity]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37A05", "28D05"]
level: undergrad
summary: "전체의 측도가 1 인 측도공간의 보측변환이 에르고딕인 것은 역상이 자신과 같은 가측집합의 측도가 0 이나 1 뿐이라는 흔한 정의와 같음을 증명한다. 시간 평균의 부분열의 상극한으로 모든 점에서 불변인 극한 함수를 식으로 만들고, 모든 준위의 확률이 0 이나 1 이면 거의 어디서나 상수라는 판정을 쓴다."
requires: [ergodic-map, measure-preserving-map, measure-preserving-map-examples, set-algebra-probability, set-algebra-probability-from-a-measure-space, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, algebra-of-intervals-in-unit-interval, sigma-algebra, measure, measure-zero-and-almost-everywhere, measurable-function, operations-on-measurable-functions, simple-function-approximation, l1-seminorm, l1-cauchy-subsequence, riesz-fischer-theorem, subsequence, limit-superior-and-inferior, limits-preserve-inequalities, sequence-of-sets, indicator-function, upper-bound-and-supremum, least-upper-bound-property, archimedean-property]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "8절 첫머리의 정의, Theorem 8.1 과 증명, Exercise 8.1 (p.43–44)"
    checked: original
    note: "(3)의 (b)는 출처의 에르고딕의 정의이고, (c), (d), (a)는 차례로 Theorem 8.1 의 조건 2, 3, 4 이다. 출처는 (b)에서 (a)로 갈 때 버코프의 에르고딕 정리와 지배 수렴 정리를 쓴다. 이 항목은 그 자리에 (1)을 쓴다. (b)에서 (c)로 가는 데 필요한 사실, 곧 역상과 측도 0 만큼 다른 집합의 가까이에 역상이 자신과 같은 집합이 있다는 것은 출처의 Exercise 8.1 이다. 이 항목은 궤도가 끝없이 자주 들르는 점의 집합으로 그것을 증명한다."
  - ref: shi-ergodic-theory-notes
    loc: Proposition 1.2 (p.3)
    checked: original
    note: "출처의 (4)는 측도가 양수인 두 가측집합 A, B 마다 f⁻ⁿ(A) ∩ B 의 측도가 양수인 n ≥ 1 이 있다는 것이고, 이 항목의 (3)의 (e)에서 A 와 B 의 자리를 바꾼 것이다. (2)는 (c)와, 불변인 가측함수가 상수라는 (5)는 (d)와 같은 종류의 조건이다. 출처의 증명은 함의의 순서만 적는다."
  - ref: ryzhikov-ergodic-transformations
    loc: "2절의 성질 1 (p.7)과 그 증명 (p.8)"
    checked: original
    note: "출처는 불변함수가 거의 어디서나 상수라는 것을 {f > c} 의 측도가 0 이나 1 이라는 데서 끌어내고 상수를 하한으로 적는다. 이 항목의 (2)는 같은 생각을 {g < c} 와 상한으로 적은 것이다."
  - ref: mathlib4-ergodic-theory
    loc: "PreErgodic (Dynamics/Ergodic/Ergodic.lean:43), Ergodic.of_preimage_eq (:84), PreErgodic.prob_eq_zero_or_one (:124)"
    checked: original
    note: "출처의 정의는 역상과 거의 어디서나 같은 집합에 관한 것이어서 이 항목의 (c)에 해당하고, of_preimage_eq 는 (b)에 해당하는 조건으로 충분하다는 정리이다."
  - ref: afp-ergodic-theory
    loc: "Ergodicity.thy 의 AE_equal_preimage_then_null_or_conull (:51), preimage_included_then_null_or_conull (:96), AE_Invariant_func_is_AE_constant (:196)"
    checked: original
    note: ":51 은 (3)의 (b)에서 (c)로, :196 은 (d)로 가는 것에 해당한다. 확인 질문 '$T$가 에르고딕이고 $A$가 가측이며 $T^{-1}(A) \\subseteq A$이면 무엇을 알 수 있는가?'는 :96 과 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
측도공간은 [[measure|측도와 측도공간]], 가측인 함수와 $\{g < c\}$ 등은 [[measurable-function|가측함수]], $\mathcal{M}$-단순함수는 [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 것이고, 보측변환과 $T^{-k}(A)$, $\operatorname{Av}_n f$는 [[measure-preserving-map|보측변환]], 에르고딕은 [[ergodic-map|에르고딕 보측변환]]의 것이다. $\mathcal{L}^1(\mu)$와 $\lVert \cdot \rVert_1$, L¹ 코시 열은 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]], L¹ 코시 열의 (2)의 첨자열은 [[l1-cauchy-subsequence|L¹ 코시 열의 빠르게 수렴하는 부분수열]], 유계인 실수열의 상극한은 [[limit-superior-and-inferior]]의 것이다.

아래에서 $(X, \mathcal{M}, \mu)$는 $\mu(X) = 1$인 측도공간이고, $T : X \to X$는 이것을 집합대수 확률공간으로 본 $(X, \mathcal{M}, \mu)$([[set-algebra-probability|집합대수와 그 위의 확률]]의 (5)의 (i))의 보측변환이다. 곧 모든 $A \in \mathcal{M}$에서 $T^{-1}(A) \in \mathcal{M}$이고 $\mu(T^{-1}(A)) = \mu(A)$이다. $\mu$-거의 어디서나는 두 가지 뜻이 같고, 단순함수에서는 $\int f\,d\mu$와 $\lVert f \rVert_1$의 두 가지 뜻도 같다([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (1), (2)).

다음이 성립한다.

1. (시간 평균의 불변인 극한) $T$가 에르고딕이라고 가정하지 않는다. $f$가 $\mathcal{M}$-단순함수이면 $n$번째 항이 $\operatorname{Av}_n f$인 함수열은 $\mathcal{L}^1(\mu)$의 L¹ 코시 열이다. 그 (2)의 첨자열을 $(n_j)$라 하고, $x \in X$에서
   $$
   h(x) = \limsup_{j \to \infty} \operatorname{Av}_{n_j} f(x)
   $$
   로 정한다. 모든 $n$과 $x$에서 $|\operatorname{Av}_n f(x)| \le \lVert f \rVert_\infty$이므로 상극한이 정해진다.
   - (i) $h$는 $\mathcal{M}$-가측이고, 모든 $x \in X$에서 $|h(x)| \le \lVert f \rVert_\infty$이고 $h(T(x)) = h(x)$이다.
   - (ii) $h \in \mathcal{L}^1(\mu)$이고 $\lVert \operatorname{Av}_n f - h \rVert_1$은 $0$으로 수렴하며 $\int h\,d\mu = \int f\,d\mu$이다.
2. (상수의 판정) $g$가 $X$ 위의 $\mathcal{M}$-가측인 실숫값 함수라 하자. $\mu$-거의 모든 $x$에서 $g(x) = c_0$인 실수 $c_0$이 있는 것은 정확히 모든 실수 $c$에서 $\mu(\{g < c\})$가 $0$이거나 $1$일 때이다. 이때 $c_0$은 하나뿐이고
   $$
   \begin{aligned}
   c_0 = \sup\{&c \in \mathbb{R} : \\
   &\mu(\{g < c\}) = 0\}
   \end{aligned}
   $$
   이다.
3. (에르고딕성의 판정) 다음 다섯은 서로 같은 말이다.
   - (a) $T$는 에르고딕이다. 곧 $\mathcal{M}$의 모든 원소 $A$, $B$에서 $\frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B))$가 $\mu(A)\,\mu(B)$로 수렴한다.
   - (b) $A \in \mathcal{M}$이고 $T^{-1}(A) = A$이면 $\mu(A)$는 $0$이거나 $1$이다.
   - (c) $A \in \mathcal{M}$이고 $(A - T^{-1}(A)) \cup (T^{-1}(A) - A)$의 측도가 $0$이면 $\mu(A)$는 $0$이거나 $1$이다.
   - (d) $g$가 $\mathcal{M}$-가측인 실숫값 함수이고 $\mu$-거의 모든 $x$에서 $g(T(x)) = g(x)$이면, 어떤 실수 $c_0$에 대하여 $\mu$-거의 모든 $x$에서 $g(x) = c_0$이다.
   - (e) $A$, $B$가 $\mathcal{M}$의 원소이고 $\mu(A) > 0$, $\mu(B) > 0$이면 $\mu(A \cap T^{-k}(B)) > 0$인 자연수 $k$가 있다.
:::

:::english
Measure spaces, measurable functions, the sets $\{g < c\}$, $\mathcal{M}$-simple functions, measure-preserving maps with $T^{-k}(A)$ and $\operatorname{Av}_n f$, ergodic maps, $\mathcal{L}^1(\mu)$, $\lVert \cdot \rVert_1$, Cauchy sequences in L¹, the index sequence of part (2) attached to a Cauchy sequence in L¹, and the limit superior of a bounded real sequence are as defined earlier on this site.

Below, $(X, \mathcal{M}, \mu)$ is a measure space with $\mu(X) = 1$, and $T : X \to X$ is a measure-preserving map of $(X, \mathcal{M}, \mu)$ regarded as a set-algebra probability space. That is, $T^{-1}(A) \in \mathcal{M}$ and $\mu(T^{-1}(A)) = \mu(A)$ for every $A \in \mathcal{M}$. The two meanings of $\mu$-almost everywhere agree, and for simple functions the two meanings of $\int f\,d\mu$ and of $\lVert f \rVert_1$ also agree.

The following hold.

1. (An invariant limit of the time averages) Here $T$ is not assumed to be ergodic. If $f$ is an $\mathcal{M}$-simple function, then the sequence of functions whose $n$th term is $\operatorname{Av}_n f$ is a Cauchy sequence in L¹ in $\mathcal{L}^1(\mu)$. Let $(n_j)$ be its index sequence of part (2), and for $x \in X$ define
   $$
   h(x) = \limsup_{j \to \infty} \operatorname{Av}_{n_j} f(x).
   $$
   Since $|\operatorname{Av}_n f(x)| \le \lVert f \rVert_\infty$ for all $n$ and $x$, the limit superior is defined.
   - (i) $h$ is $\mathcal{M}$-measurable, and $|h(x)| \le \lVert f \rVert_\infty$ and $h(T(x)) = h(x)$ for every $x \in X$.
   - (ii) $h \in \mathcal{L}^1(\mu)$, $\lVert \operatorname{Av}_n f - h \rVert_1$ converges to $0$, and $\int h\,d\mu = \int f\,d\mu$.
2. (A test for being constant) Let $g$ be an $\mathcal{M}$-measurable real-valued function on $X$. There is a real number $c_0$ with $g(x) = c_0$ for $\mu$-almost every $x$ if and only if $\mu(\{g < c\})$ is $0$ or $1$ for every real number $c$. In this case $c_0$ is unique and
   $$
   \begin{aligned}
   c_0 = \sup\{&c \in \mathbb{R} : \\
   &\mu(\{g < c\}) = 0\}.
   \end{aligned}
   $$
3. (Tests for ergodicity) The following five are equivalent.
   - (a) $T$ is ergodic. That is, $\frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B))$ converges to $\mu(A)\,\mu(B)$ for all $A, B \in \mathcal{M}$.
   - (b) If $A \in \mathcal{M}$ and $T^{-1}(A) = A$, then $\mu(A)$ is $0$ or $1$.
   - (c) If $A \in \mathcal{M}$ and $(A - T^{-1}(A)) \cup (T^{-1}(A) - A)$ has measure $0$, then $\mu(A)$ is $0$ or $1$.
   - (d) If $g$ is an $\mathcal{M}$-measurable real-valued function and $g(T(x)) = g(x)$ for $\mu$-almost every $x$, then for some real number $c_0$ we have $g(x) = c_0$ for $\mu$-almost every $x$.
   - (e) If $A, B \in \mathcal{M}$, $\mu(A) > 0$ and $\mu(B) > 0$, then there is a natural number $k$ with $\mu(A \cap T^{-k}(B)) > 0$.
:::

## 직관

여러 방이 있는 건물에서 사람들이 규칙 $T$에 따라 움직인다고 합시다. $T^{-1}(A) = A$라는 것은 $A$에 속한 방들과 바깥의 방들 사이에 오가는 사람이 없다는 뜻입니다. (b)는 이런 나눔이 하찮은 것, 곧 한쪽이 확률 $0$인 것뿐이라고 말합니다. (a)는 시간 평균이 모두 공간 평균으로 간다고 말합니다. 앞의 것은 막힌 벽이 없다는 말이고 뒤의 것은 고르게 다닌다는 말이어서, 뒤의 것이 더 강해 보입니다. 이 정리는 σ-대수에서는 둘이 같은 말이라고 합니다.

열쇠는 (1)입니다. 에르고딕이 아니어도 시간 평균은 어떤 함수 $h$로 평균수렴하고, 출발점을 한 걸음 옮겨도 긴 시간 평균은 거의 바뀌지 않으므로 $h$는 궤도를 따라 값이 변하지 않습니다. 그러면 $\{h < c\}$는 모두 역상이 자신과 같은 집합입니다. 벽이 없다면 이 집합들의 확률은 $0$이나 $1$뿐이고, 따라서 $h$는 거의 어디서나 상수입니다. 그 상수는 적분 $\int f\,d\mu$일 수밖에 없습니다.

σ-대수라는 가정은 $\{h < c\}$가 $\mathcal{M}$에 든다는 데에 쓰입니다. $h$는 끝없이 많은 함수의 극한이므로, 유한 번의 연산에만 닫힌 집합대수에서는 이 집합들이 빠져나갈 수 있습니다. 아래 반례가 그런 경우입니다. [[ergodic-map|에르고딕 보측변환]]의 정의를 집합의 조건이 아니라 평균의 극한으로 둔 까닭이 이것입니다.

## 증명

:::idea
(1)은 [[riesz-fischer-theorem|리스–피셔 정리]]로 극한을 얻은 뒤 상극한으로 모든 점에서 불변인 함수로 고친다. (2)는 $\mu(\{g < c\})$가 $0$에서 $1$로 뛰는 자리를 찾는다. (3)은 (a), (e), (b), (c), (d)를 차례로 돌아 (a)로 돌아온다. (d)에서 (a)로 갈 때 (1)의 $h$를 쓴다.
:::

:::hint
(1)의 (i)에서 $\operatorname{Av}_n f(T(x)) - \operatorname{Av}_n f(x)$의 크기는 얼마 이하인가?
:::

:::hint
(b)에서 (c)로 갈 때, 궤도가 $A$에 끝없이 자주 들르는 점의 집합 $A'$을 보라. $T^{-1}(A') = A'$이고, $A$와 $A'$은 측도 $0$인 집합 밖에서 같다.
:::

:::proof
[[measure-preserving-map|보측변환]]의 번호는 "보측변환의 (n)"으로, [[ergodic-map|에르고딕 보측변환]]의 번호는 "에르고딕의 (n)"으로 인용한다. $g$가 $\mathcal{M}$-가측이면 $\{g \circ T < c\} = T^{-1}(\{g < c\}) \in \mathcal{M}$이므로 $g \circ T$도 $\mathcal{M}$-가측이다([[measurable-function|가측함수]]의 (2)).

**(1)** $f_n = \operatorname{Av}_n f$로 쓰고 $C = \lVert f \rVert_\infty$라 하자. $f_n$은 $\mathcal{M}$-단순함수이고(보측변환의 (6)의 (ii)) 모든 점에서 $|f_n| \le C$이다. 단순함수는 $\mathcal{L}^1(\mu)$의 원소이고 $\lVert \cdot \rVert_1$의 두 뜻이 같으므로, 에르고딕의 (1)의 (ii)에 의해 $(f_n)$은 L¹ 코시 열이다.

(i) $(f_{n_j}(x))$는 모든 $x$에서 유계이고 $f_{n_j}$는 $\mathcal{M}$-가측이므로, 상극한 $h$는 $\mathcal{M}$-가측이다([[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (1)). $|h(x)| \le C$는 [[limit-superior-and-inferior|상극한과 하극한]]의 (3), (4)와 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에서 나온다.

$x \in X$라 하자. 보측변환의 (6)의 (i)에 의해 $f_n(T(x)) - f_n(x) = \frac{1}{n}(f(T^n(x)) - f(x))$이고, $n_j \ge j$이므로([[subsequence|부분수열]]의 (1))
$$
|f_{n_j}(T(x)) - f_{n_j}(x)| \le \frac{2C}{n_j} \le \frac{2C}{j}
$$
이다. $\varepsilon > 0$이라 하고 $\frac{2C}{J} \le \varepsilon$인 자연수 $J$를 잡자([[archimedean-property|아르키메데스 성질]]). $i \ge J$이면, $j \ge i$인 모든 $j$에서 $f_{n_j}(T(x)) \le f_{n_j}(x) + \varepsilon$이므로
$$
\begin{aligned}
&\sup\{f_{n_j}(T(x)) : j \ge i\} \\
&\quad \le \sup\{f_{n_j}(x) : j \ge i\} + \varepsilon
\end{aligned}
$$
이다. $i$를 키우면 $h(T(x)) \le h(x) + \varepsilon$이다. $T(x)$와 $x$의 자리를 바꾼 부등식 $f_{n_j}(x) \le f_{n_j}(T(x)) + \varepsilon$에서 $h(x) \le h(T(x)) + \varepsilon$도 나온다. $\varepsilon$은 임의의 양수이므로 $h(T(x)) = h(x)$이다.

(ii) $(f_n)$의 리스–피셔 극한을 $\tilde{f}$라 하자. [[riesz-fischer-theorem|리스–피셔 정리]]의 (2), (3)에 의해 측도가 0 인 집합 $E$ 밖의 모든 $x$에서 $(f_{n_j}(x))$는 $\tilde{f}(x)$로 수렴한다. 수렴하는 수열의 상극한은 극한이므로 $X - E$에서 $h = \tilde{f}$이다. 실제로 $j \ge i$인 모든 $j$에서 $|f_{n_j}(x) - \tilde{f}(x)| \le \varepsilon$이면 $j \ge i$에서의 상한과 $\tilde{f}(x)$의 차도 $\varepsilon$ 이하이다. 같은 정리의 (4)에 의해 $(f_n)$은 $\tilde{f}$로 L¹ 수렴하고, $h$는 가측이며 $h = \tilde{f}$가 $\mu$-거의 어디서나 성립하므로, [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의 (3)의 (ii)에 의해 $h \in \mathcal{L}^1(\mu)$이고 $(f_n)$은 $h$로 L¹ 수렴한다. 그 항목의 (4)에 의해 $\int f_n\,d\mu$는 $\int h\,d\mu$로 수렴하는데, 모든 $n$에서 $\int f_n\,d\mu = \int f\,d\mu$이다(보측변환의 (6)의 (iii)).

**(2)** $\mu$-거의 모든 $x$에서 $g(x) = c_0$이라 하고 $N = \{g \ne c_0\}$이라 하자. $N \in \mathcal{M}$이고 $\mu(N) = 0$이다([[measure-zero-and-almost-everywhere|측도가 0 인 집합과 μ-거의 어디서나]]의 (2)의 (i)). $c \le c_0$이면 $\{g < c\} \subseteq N$이므로 $\mu(\{g < c\}) = 0$이고, $c > c_0$이면 $X - \{g < c\} \subseteq N$이므로 $\mu(\{g < c\}) = 1$이다. 따라서 모든 값이 $0$이거나 $1$이고, $\{c : \mu(\{g < c\}) = 0\}$은 $c_0$ 이하의 실수 전체이므로 상한은 $c_0$이다. $c_0$은 $g$만으로 정해지므로 하나뿐이다.

거꾸로 모든 실수 $c$에서 $\mu(\{g < c\})$가 $0$이거나 $1$이라 하고 $S = \{c \in \mathbb{R} : \mu(\{g < c\}) = 0\}$이라 하자. $m$번째 항이 $\{g < -m\}$인 집합열은 감소하고 교집합이 공집합이므로 $\mu(\{g < -m\})$은 $0$으로 수렴한다([[set-algebra-probability|집합대수와 그 위의 확률]]의 (3)의 (iii)). 값이 $0$이나 $1$이므로 어떤 $m$에서 $0$이고 $-m \in S$이다. $m$번째 항이 $\{g < m\}$인 집합열은 증가하고 합집합이 $X$이므로 같은 방법으로 $\mu(\{g < m\}) = 1$인 $m$이 있다(같은 항목의 (3)의 (ii)). $c \ge m$이면 $\{g < m\} \subseteq \{g < c\}$이므로 $c \notin S$이다. 곧 $m$은 $S$의 [[upper-bound-and-supremum|상계]]이다. [[least-upper-bound-property|최소상계 성질]]에 의해 $c_0 = \sup S$가 있다.

자연수 $m$마다 $c_0 - \frac{1}{m}$보다 큰 $S$의 원소가 있고 $\{g < c\}$는 $c$에 대하여 커지므로 $\mu\bigl(\{g < c_0 - \frac{1}{m}\}\bigr) = 0$이다. 또 $c_0 + \frac{1}{m} \notin S$이므로 $\mu\bigl(\{g < c_0 + \frac{1}{m}\}\bigr) = 1$, 곧 $\mu\bigl(\{g \ge c_0 + \frac{1}{m}\}\bigr) = 0$이다. $g(x) \ne c_0$이면 어떤 $m$에서 $g(x) < c_0 - \frac{1}{m}$이거나 $g(x) \ge c_0 + \frac{1}{m}$이다([[archimedean-property|아르키메데스 성질]]). 그러므로 $\{g \ne c_0\}$은 측도가 0 인 이 집합들의 합집합이고 측도가 $0$이다([[measure-zero-and-almost-everywhere|측도가 0 인 집합과 μ-거의 어디서나]]의 (1)의 (ii)).

**(3)** (a)이면 (e)이다. $\mu(A) > 0$, $\mu(B) > 0$인데 모든 자연수 $k$에서 $\mu(A \cap T^{-k}(B)) = 0$이라 하자. 그러면 $\frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B)) = \frac{1}{n} \mu(A \cap B) \le \frac{1}{n}$이 $0$으로 수렴하므로, (a)에 의해 $\mu(A)\,\mu(B) = 0$이다. 이것은 가정과 어긋난다.

(e)이면 (b)이다. $T^{-1}(A) = A$이고 $B = X - A$라 하자. $T^{-1}(B) = B$이므로 모든 자연수 $k$에서 $T^{-k}(B) = B$이고 $A \cap T^{-k}(B) = \emptyset$이다. (e)에 의해 $\mu(A)$와 $\mu(B) = 1 - \mu(A)$ 가운데 하나는 $0$이다.

(b)이면 (c)이다. $D = (A - T^{-1}(A)) \cup (T^{-1}(A) - A)$이고 $\mu(D) = 0$이라 하자. $n$번째 항이 $T^{-n}(A)$인 집합열의 상극한을 $A'$이라 하자. $A'$은 $\mathcal{M}$의 원소로 된 집합열의 합집합들의 교집합이므로 $\mathcal{M}$의 원소이고, $x \in A'$인 것은 정확히 모든 자연수 $M$에 대하여 $n \ge M$이고 $T^n(x) \in A$인 자연수 $n$이 있을 때이다([[sequence-of-sets|집합열]]의 (8)). $T(x) \in A'$이라는 것은 모든 $M$에 대하여 $n \ge M$이고 $T^{n+1}(x) \in A$인 $n$이 있다는 것이고, 이것은 $x \in A'$과 같은 말이다. 곧 $T^{-1}(A') = A'$이다. (b)에 의해 $\mu(A')$은 $0$이거나 $1$이다.

$D$는 $\mu$-영집합이므로 보측변환의 (4)의 (ii)에 의해, $T^k(x) \in D$인 정수 $k \ge 0$이 있는 $x$ 전체의 집합 $N$은 $\mu$-영집합이다. $x \notin N$이면 $0$ 이상인 모든 정수 $k$에서 $T^k(x) \in A$와 $T^{k+1}(x) \in A$가 같은 말이다. 따라서 $x \in A$이면 모든 $n$에서 $T^n(x) \in A$이므로 $x \in A'$이고, $x \notin A$이면 모든 $n$에서 $T^n(x) \notin A$이므로 $x \notin A'$이다. 곧 $(A - A') \cup (A' - A) \subseteq N$이고, 이 $\mathcal{M}$의 원소는 $\mu$-영집합이므로 측도가 $0$이다([[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (2)의 (i), (4)의 (i)). $\mu(A) = \mu(A \cap A') = \mu(A')$이므로 $\mu(A)$는 $0$이거나 $1$이다.

(c)이면 (d)이다. $c$를 실수라 하고 $A = \{g < c\}$라 하자. $T^{-1}(A) = \{g \circ T < c\}$이므로 $(A - T^{-1}(A)) \cup (T^{-1}(A) - A)$는 $\{g \circ T \ne g\}$의 부분집합이고, 가정에 의해 이것은 측도가 $0$이다. (c)에 의해 $\mu(\{g < c\})$는 $0$이거나 $1$이다. $c$는 임의의 실수이므로 (2)에 의해 $g$는 $\mu$-거의 어디서나 상수이다.

(d)이면 (a)이다. $A, B \in \mathcal{M}$이라 하고, [[indicator-function|지시함수]] $f = \chi_B$에 대하여 (1)의 $h$를 잡자. 모든 $x$에서 $h(T(x)) = h(x)$이므로 (d)에 의해 $\mu$-거의 모든 $x$에서 $h(x) = c_0$인 실수 $c_0$이 있다. (1)의 (ii)에 의해 $c_0 = \int h\,d\mu = \int \chi_B\,d\mu = \mu(B)$이다. 따라서 $\lVert h - \mu(B) \rVert_1 = 0$이고, 에르고딕의 (1)의 (v)와 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\Bigl| \frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B)) - \mu(A)\,\mu(B) \Bigr| \\
&\quad = |\langle \operatorname{Av}_n \chi_B - \mu(B), \chi_A \rangle| \\
&\quad \le \lVert \operatorname{Av}_n \chi_B - \mu(B) \rVert_1 \\
&\quad \le \lVert \operatorname{Av}_n \chi_B - h \rVert_1 + \lVert h - \mu(B) \rVert_1
\end{aligned}
$$
이다. 오른쪽은 (1)의 (ii)에 의해 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[홀수와 짝수만 구별하는 σ-대수]
$X = \mathbb{N}$이고, $O$를 홀수인 자연수의 집합, $P$를 짝수인 자연수의 집합이라 합시다. $\mathcal{M} = \{\emptyset, O, P, \mathbb{N}\}$은 [[sigma-algebra|σ-대수]]이고 $\mu(O) = \mu(P) = \tfrac{1}{2}$, $\mu(\emptyset) = 0$, $\mu(\mathbb{N}) = 1$은 측도입니다. $T(n) = n + 1$이면 $T^{-1}(O) = P$이고 $T^{-1}(P) = O$이므로 $T$는 보측변환입니다. $\mathcal{M}$의 원소 가운데 $T^{-1}(A) = A$인 것은 $\emptyset$과 $\mathbb{N}$뿐이므로 (3)의 (b)에 의해 $T$는 에르고딕입니다. $T$를 되풀이하면 어떤 점도 제자리로 돌아오지 않지만, 이 σ-대수는 홀짝만 보기 때문에 두 상태를 오가는 것과 같습니다.
:::

:::example[두 고리에서의 불변인 극한]
$X = \{0, 1, 2, 3, 4\}$에 고른 확률을 주고([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)) $T$가 $0, 1, 0$과 $2, 3, 4, 2$의 두 고리를 돈다고 합시다. $T$는 전단사이므로 보측변환입니다([[measure-preserving-map-examples|보측변환의 예]]의 (3)의 (ii)). $f = \chi_{\{0, 2\}}$이면 (1)의 $h$는 $\{0, 1\}$에서 $\tfrac{1}{2}$, $\{2, 3, 4\}$에서 $\tfrac{1}{3}$입니다. 앞의 고리에서는 두 번에 한 번, 뒤의 고리에서는 세 번에 한 번 $f$의 값이 $1$이고, 시간 평균이 모든 점에서 이 값으로 수렴하기 때문입니다. $\int h\,d\mu = \tfrac{1}{5}(2 \cdot \tfrac{1}{2} + 3 \cdot \tfrac{1}{3}) = \tfrac{2}{5} = \int f\,d\mu$입니다. $h$는 상수가 아니고, $\{h < \tfrac{1}{2}\} = \{2, 3, 4\}$의 역상은 자신이며 확률은 $\tfrac{3}{5}$입니다.
:::

:::counterexample[구간들의 집합대수에서 빠져나가는 집합]
$([0, 1), \mathcal{I}, \lambda)$([[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]])에서 2배 사상 $T_2(x) = 2x - \lfloor 2x \rfloor$([[measure-preserving-map-examples|보측변환의 예]])와 $f = \chi_{[0, 1/2)}$를 봅시다. $\mathcal{I}$는 σ-대수가 아닙니다. 아무 첨자열 $(n_j)$나 잡아 (1)과 같은 식으로 $h$를 정해도, $\{h = 1\}$은 $\mathcal{I}$의 원소가 아닙니다.

$x = \tfrac{i}{2^m}$($m \ge 0$, $0 \le i < 2^m$인 정수) 꼴이면 $k \ge m$인 모든 $k$에서 $T_2^k(x) = 0$이므로 $\operatorname{Av}_n f(x)$는 $1$로 수렴하고 $h(x) = 1$입니다. $x = \tfrac{1}{2^m}\bigl(i + \tfrac{1}{3}\bigr)$ 꼴이면 $T_2^m(x) = \tfrac{1}{3}$이고, 그 뒤로 $\tfrac{1}{3}$, $\tfrac{2}{3}$, $\tfrac{1}{3}$, $\dots$을 오가므로 $h(x) = \tfrac{1}{2}$입니다. $m$을 크게 하면 둘째 꼴의 점은 $0 \le a < b \le 1$인 모든 $[a, b)$ 안에 있습니다. 그러므로 $\{h = 1\}$은 공집합이 아니면서 그런 구간을 하나도 포함하지 않고, $\mathcal{I}$의 원소일 수 없습니다. 이 집합대수에서는 $h$의 준위집합에 (b)와 같은 조건을 쓸 수 없으므로 (3)의 증명이 통하지 않습니다.
:::

## 확인 질문

:::check[$T$가 에르고딕이고 $A$가 가측이며 $T^{-1}(A) \subseteq A$이면 무엇을 알 수 있는가?]
$\mu(A)$는 $0$이거나 $1$입니다. $T^{-1}(A) - A = \emptyset$이고, $\mu(T^{-1}(A)) = \mu(A)$이므로 $\mu(A - T^{-1}(A)) = 0$입니다. (3)의 (c)를 쓰면 됩니다. 전체의 측도가 유한하다는 것이 뺄셈에 쓰였습니다.
:::

:::check[$p \in X$에 집중된 확률은 언제 $T$에 의해 보존되고, 그때 $T$는 에르고딕인가?]
$\mathcal{M} = \mathscr{P}(X)$이고 $p \in A$이면 $\mu(A) = 1$, 아니면 $\mu(A) = 0$이라 합시다. $T$가 보측변환이면 $\mu(T^{-1}(\{p\})) = 1$이므로 $T(p) = p$입니다. 거꾸로 $T(p) = p$이면 $p \in T^{-1}(A)$와 $p \in A$가 같은 말이어서 $T$는 보측변환입니다. 이때 모든 집합의 확률이 $0$이나 $1$이므로 (b)가 성립하고 $T$는 에르고딕입니다. $p$가 아닌 점들이 $T$로 어떻게 움직이는지는 상관이 없습니다.
:::
