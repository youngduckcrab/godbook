---
title: 에르고딕이면 시간 평균은 공간 평균
title_en: Time Averages Equal Space Averages for Ergodic Maps
aliases: [시간 평균과 공간 평균, 에르고딕 변환의 버코프 정리, time average equals space average, Birkhoff theorem for ergodic maps, ergodic theorem for ergodic transformations]
kind: theorem
field: dynamical-systems
msc: ["37A30", "37A25", "28D05"]
level: undergrad
summary: "에르고딕이라는 것이 모든 적분가능한 함수의 시간 평균이 거의 모든 점에서 적분으로 수렴한다는 것과 같음을 증명한다. 단순함수에서는 수렴하지 않는 점들을 덮는 집합열을 식으로 적어, 단순함수가 가산 개 있을 때 예외를 한꺼번에 모은다."
requires: [measure-preserving-map, ergodic-map, birkhoff-theorem-for-simple-functions, birkhoff-ergodic-theorem, integral-on-a-set-algebra, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, pairing-of-natural-numbers, invariant-sets-of-an-ergodic-map, set-algebra-probability-from-a-measure-space, ergodic-map-examples, geometric-series]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "8절 Theorem 8.1 (pp.43–44), 7.5절 Corollary 7.14 (pp.41–42)"
    checked: original
    note: "출처는 역상이 자신과 같은 가측집합의 확률이 0 이나 1 이라는 것을 에르고딕의 정의로 삼고, T 를 합성해도 거의 어디서나 같은 가측함수가 상수라는 것, 상관의 평균이 확률의 곱으로 간다는 것 등과 같음을 보인다. 증명에서 버코프 정리를 쓴다. (1)의 (d)는 적분가능한 함수에 관한 것이다. Corollary 7.14 는 콤팩트 거리공간에서 조밀한 연속함수열을 써서, 모든 연속함수의 시간 평균이 한꺼번에 수렴하는 점의 집합이 확률 1 이라는 것이다. 가산 개의 함수의 예외를 합치는 (3)과 같은 발상이다."
  - ref: afp-ergodic-theory
    loc: "birkhoff_theorem_AE (Ergodicity.thy:355), birkhoff_theorem_L1 (Ergodicity.thy:367)"
    checked: original
    note: "에르고딕이면 적분가능한 함수의 시간 평균이 거의 어디서나 적분으로 수렴한다는 정리와, 차의 절댓값의 적분이 0 으로 수렴한다는 정리이다. 첫째 정리가 (1)의 (a)에서 (c)로 가는 것에 해당한다."
  - ref: planetmath-ergodic-theory
    loc: "ergodic theorem, 37A30-ErgodicTheorem.tex:57–59"
    checked: original
    note: "에르고딕이면 극한이 거의 어디서나 상수이고 그 상수가 적분이라는 것을 적고, 시간 평균이 공간 평균과 같다는 말로 풀이한다."
  - ref: ryzhikov-ergodic-transformations
    loc: "2절의 성질 1 (p.7)과 성질 5 (p.8), 3절 Theorem 3.1 (pp.10–12)"
    checked: original
    note: "역이 있는 변환에서 에르고딕과 같은 말들을 늘어놓는다. 성질 1 은 T 를 합성해도 같은 가측함수가 거의 어디서나 상수라는 것, 성질 5 는 적분가능한 함수의 시간 평균이 거의 어디서나 적분으로 수렴한다는 것이고, (1)의 (d), (c)에 해당한다. 성질 5 는 에르고딕이면 시간 평균이 공간 평균으로 수렴한다는 말로 풀이하고, Theorem 3.1 에서 증명한다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, Corollary C.21 (p.232), 식 (C.28) (p.233)"
    checked: original
    note: "에르고딕이면 적분가능한 함수의 시간 평균이 거의 어디서나 적분으로 수렴한다는 것이다. 증명은 연습문제이고, 극한이 T 로 바뀌지 않는다는 것에서 끌어내라는 힌트를 준다. 시간 평균이 공간 평균과 같다는 것이 볼츠만의 생각이었다고 적는다. (C.28)은 이것을 집합을 방문하는 비율로 읽은 것으로 (1)의 (b)에 해당한다."
  - ref: shi-ergodic-theory-notes
    loc: "Proposition 1.2 (p.3)"
    checked: original
    note: "에르고딕과 같은 말들을 적는다. 그 가운데 (5)는 T 로 바뀌지 않는 가측함수가 상수라는 것이고, (1)의 (d), (e)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
보측계와 $\operatorname{Av}_n f$는 [[measure-preserving-map|보측변환]], 에르고딕은 [[ergodic-map|에르고딕 보측변환]], 단순함수와 $\lVert f \rVert_1$은 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]], 적분가능한 함수는 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것이다. $\mu$-영 덮개열과 $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]], $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이고, $\operatorname{Av}_\infty f$와 단순함수 $f$에서 정해지는 $u_k$, $D_{k,m}$은 [[birkhoff-theorem-for-simple-functions|단순함수의 버코프 정리]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu, T)$는 보측계이다.

1. (같은 말) 다음 다섯은 서로 같은 말이다.
   - (a) $T$는 에르고딕이다.
   - (b) 모든 $B \in \mathcal{A}$에 대하여, $\mu$-거의 모든 $x$에서 $\operatorname{Av}_n \chi_B(x)$가 $\mu(B)$로 수렴한다.
   - (c) 모든 적분가능한 함수 $f$에 대하여, $\mu$-거의 모든 $x$에서 $\operatorname{Av}_n f(x)$가 $\int f\,d\mu$로 수렴한다.
   - (d) $h$가 적분가능하고 $\mu$-거의 모든 $x$에서 $h(T(x)) = h(x)$이면, $\mu$-거의 모든 $x$에서 $h(x) = \int h\,d\mu$이다.
   - (e) $h$가 적분가능하고 모든 $x \in X$에서 $h(T(x)) = h(x)$이면, $\mu$-거의 모든 $x$에서 $h(x) = \int h\,d\mu$이다.
2. (단순함수의 예외를 덮는 식) $T$가 에르고딕이고 $f$가 단순함수라 하자. $c = \int f\,d\mu$로 두고, 자연수 $k$에 대하여 $H_k = \{|u_k - c| > (1/2)^k\}$, 자연수 $i$에 대하여
   $$
   \begin{aligned}
   Z_{2i-1} &= H_i, \\
   Z_{2i} &= D_{\kappa_1(i),\,\kappa_2(i)}
   \end{aligned}
   $$
   로 둔다. $(Z_i)$는 $\operatorname{Av}_n f(x)$가 $\int f\,d\mu$로 수렴하지 않는 $x$ 전체의 집합의 $\mu$-영 덮개열이고 그 총합은 $4$ 이하이다. 이 덮개열은 $f$, $T$, $\mu$에서 식으로 정해진다.
3. (단순함수가 가산 개 있을 때) $T$가 에르고딕이고 $(f_j)$가 단순함수열이라 하자. $\operatorname{Av}_n f_j(x)$가 $\int f_j\,d\mu$로 수렴하지 않는 자연수 $j$가 하나라도 있는 $x$ 전체의 집합은 $\mu$-영집합이고, 총합이 $1$ 이하인 그 $\mu$-영 덮개열 하나가 $(f_j)$, $T$, $\mu$에서 식으로 정해진다. 따라서 $\mu$-거의 모든 $x$에서, 모든 자연수 $j$에 대하여 $\operatorname{Av}_n f_j(x)$가 $\int f_j\,d\mu$로 수렴한다.
4. (상극한으로 정한 극한과의 비교) $T$가 에르고딕이라고 가정하지 않는다. $\mathcal{A}$가 σ-대수이고 $f$가 단순함수이면, [[invariant-sets-of-an-ergodic-map|σ-대수에서의 불변집합과 에르고딕성]]의 (1)의 함수 $h$는 $\mu$-거의 모든 $x$에서 $\operatorname{Av}_\infty f(x)$와 같다.
:::

:::english
Measure-preserving systems and $\operatorname{Av}_n f$ are as in the entry on measure-preserving maps, ergodic as in the entry on ergodic measure-preserving maps, simple functions and $\lVert f \rVert_1$ as in the entry on simple functions on an algebra of sets, and integrable functions as in the entry on integrable functions on an algebra of sets. $\mu$-null cover sequences and "$\mu$-almost everywhere" are as in the entry on null sets for a set-algebra probability space, $\kappa_1$, $\kappa_2$ as in the entry on a bijection between $\mathbb{N} \times \mathbb{N}$ and $\mathbb{N}$, and $\operatorname{Av}_\infty f$ and the $u_k$, $D_{k,m}$ determined by a simple function $f$ as in the entry on Birkhoff's theorem for simple functions. Below, $(X, \mathcal{A}, \mu, T)$ is a measure-preserving system.

1. (Equivalent statements) The following five are equivalent.
   - (a) $T$ is ergodic.
   - (b) For every $B \in \mathcal{A}$, $\operatorname{Av}_n \chi_B(x)$ converges to $\mu(B)$ for $\mu$-almost every $x$.
   - (c) For every integrable function $f$, $\operatorname{Av}_n f(x)$ converges to $\int f\,d\mu$ for $\mu$-almost every $x$.
   - (d) If $h$ is integrable and $h(T(x)) = h(x)$ for $\mu$-almost every $x$, then $h(x) = \int h\,d\mu$ for $\mu$-almost every $x$.
   - (e) If $h$ is integrable and $h(T(x)) = h(x)$ for every $x \in X$, then $h(x) = \int h\,d\mu$ for $\mu$-almost every $x$.
2. (A formula covering the exceptions of a simple function) Let $T$ be ergodic and $f$ a simple function. Put $c = \int f\,d\mu$, for natural numbers $k$ put $H_k = \{|u_k - c| > (1/2)^k\}$, and for natural numbers $i$ put
   $$
   \begin{aligned}
   Z_{2i-1} &= H_i, \\
   Z_{2i} &= D_{\kappa_1(i),\,\kappa_2(i)}.
   \end{aligned}
   $$
   Then $(Z_i)$ is a $\mu$-null cover sequence of the set of all $x$ for which $\operatorname{Av}_n f(x)$ does not converge to $\int f\,d\mu$, and its total is at most $4$. This cover sequence is given by a formula in terms of $f$, $T$ and $\mu$.
3. (Countably many simple functions) Let $T$ be ergodic and $(f_j)$ a sequence of simple functions. The set of all $x$ for which there is at least one natural number $j$ such that $\operatorname{Av}_n f_j(x)$ does not converge to $\int f_j\,d\mu$ is a $\mu$-null set, and a $\mu$-null cover sequence of it with total at most $1$ is given by a formula in terms of $(f_j)$, $T$ and $\mu$. Hence for $\mu$-almost every $x$, $\operatorname{Av}_n f_j(x)$ converges to $\int f_j\,d\mu$ for every natural number $j$.
4. (Comparison with the limit defined by a limit superior) $T$ is not assumed to be ergodic. If $\mathcal{A}$ is a σ-algebra and $f$ is a simple function, then the function $h$ of (1) of the entry on invariant sets and ergodicity on a σ-algebra equals $\operatorname{Av}_\infty f(x)$ for $\mu$-almost every $x$.
:::

## 직관

한 점에서 출발하여 $f$의 값을 오래 적어 평균한 것이 시간 평균이고, 한 순간에 공간 전체에 걸쳐 평균한 것이 공간 평균 $\int f\,d\mu$입니다. [[birkhoff-ergodic-theorem|버코프의 에르고딕 정리]]는 시간 평균이 거의 모든 점에서 어떤 값으로 수렴한다고만 말합니다. 그 값은 출발점에 따라 다를 수 있습니다. 에르고딕은 그 차이가 없다는 조건입니다. 거의 모든 점 하나하나의 긴 기록이 공간 전체의 분포를 알려 줍니다.

에르고딕의 정의는 두 집합의 상관을 평균한 것이 확률의 곱으로 간다는 것이었습니다. 거기에는 점이 나오지 않습니다. 이 정리는 그 정의를 점 하나의 궤도에 관한 말로 바꿉니다.

(2)와 (3)은 예외를 다루는 준비입니다. 함수가 하나이면 예외가 영집합이라는 말로 충분합니다. 함수가 가산 개이면 예외집합도 가산 개이고, 이것을 한꺼번에 덮으려면 덮개열이 함수마다 식으로 주어져 있는 것이 편합니다. (2)의 식이 그 일을 합니다.

## 증명

:::idea
에르고딕이면 시간 평균은 $\lVert \cdot \rVert_1$로 상수 $\int f\,d\mu$에 다가간다. 그런 극한은 거의 어디서나 하나뿐이므로 $\operatorname{Av}_\infty f$가 그 상수이다.
:::

:::hint
(e)에서 (b)로 갈 때 $h = \operatorname{Av}_\infty \chi_B$로 둔다. 이 함수는 모든 점에서 $h(T(x)) = h(x)$이다.
:::

:::hint
(2)에서 $x$가 $H_k$에 유한 번만 들면 $u_k(x)$가 무엇으로 수렴하는지 본다.
:::

:::proof
[[birkhoff-theorem-for-simple-functions|단순함수의 버코프 정리]]의 번호는 "단순함수의 정리 (n)"으로, [[birkhoff-ergodic-theorem|버코프의 에르고딕 정리]]의 번호는 "버코프의 (n)"으로 인용한다.

**(1)** (a) ⇒ (c). [[ergodic-map|에르고딕 보측변환]]의 (4)의 (i)에 의해 $\lVert \operatorname{Av}_n f - \int f\,d\mu \rVert_1$은 $0$으로 수렴한다. 버코프의 (3)의 (b)를 값이 $\int f\,d\mu$인 상수함수에 쓰면 $\mu$-거의 모든 $x$에서 $\operatorname{Av}_\infty f(x) = \int f\,d\mu$이고, 버코프의 (1)에 의해 $\operatorname{Av}_n f(x)$는 이 값으로 수렴한다.

(c) ⇒ (d). [[measure-preserving-map|보측변환]]의 (4)의 (iii)에 의해 $\mu$-거의 모든 $x$에서, $0$ 이상인 모든 정수 $q$에 대하여 $h(T^{q+1}(x)) = h(T^q(x))$이다. 이런 $x$에서는 모든 $n$에서 $\operatorname{Av}_n h(x) = h(x)$이고, (c)에 의해 $\mu$-거의 모든 $x$에서 이것이 $\int h\,d\mu$로 수렴한다.

(d) ⇒ (e). (e)의 가정은 (d)의 가정보다 강하다.

(e) ⇒ (b). $h = \operatorname{Av}_\infty \chi_B$라 하자. 버코프의 (2)의 (i), (ii)에 의해 $h$는 적분가능하고 모든 $x$에서 $h(T(x)) = h(x)$이며 $\int h\,d\mu = \mu(B)$이다. (e)에 의해 $\mu$-거의 모든 $x$에서 $h(x) = \mu(B)$이고, 버코프의 (1)에 의해 $\operatorname{Av}_n \chi_B(x)$는 $h(x)$로 수렴한다.

(b) ⇒ (a). $A, B \in \mathcal{A}$라 하자. (b)와 단순함수의 정리 (5)에 의해 $\mu$-거의 모든 $x$에서 $\operatorname{Av}_\infty \chi_B(x) = \mu(B)$이므로, 단순함수의 정리 (4)에 의해 $\lVert \operatorname{Av}_n \chi_B - \mu(B) \rVert_1$은 $0$으로 수렴한다. 에르고딕 보측변환의 (1)의 (v)에 의해
$$
\begin{aligned}
&\Bigl| \frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B)) - \mu(A)\,\mu(B) \Bigr| \\
&\quad = \Bigl| \int \chi_A\,(\operatorname{Av}_n \chi_B - \mu(B))\,d\mu \Bigr| \\
&\quad \le \lVert \operatorname{Av}_n \chi_B - \mu(B) \rVert_1
\end{aligned}
$$
이므로 $T$는 에르고딕이다.

**(2)** (1)에 의해 $\mu$-거의 모든 $x$에서 $\operatorname{Av}_\infty f(x) = c$이다. $u_k = \operatorname{Av}_{M_k} f$이므로 단순함수의 정리 (4)에 의해 $\lVert u_k - c \rVert_1 = \lVert u_k - \operatorname{Av}_\infty f \rVert_1 \le 3\,(1/4)^k$이고, 마르코프 부등식([[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (4))에 의해 $\mu(H_k) \le 3\,(1/2)^k$이다. 따라서 $H_k$들의 확률의 합은 $3$ 이하이고([[geometric-series|등비급수]]의 (2)), 단순함수의 정리 (3)에 의해 $D_{\kappa_1(i),\,\kappa_2(i)}$들의 확률의 합은 $1$ 이하이다. $(Z_i)$의 총합은 $4$ 이하이다.

$x$가 $Z_i$들 가운데 유한 개에만 든다고 하자. 단순함수의 정리 (3)에 의해 $\operatorname{Av}_n f(x)$와 $u_k(x)$는 모두 $\operatorname{Av}_\infty f(x)$로 수렴한다. 또 충분히 큰 모든 $k$에서 $|u_k(x) - c| \le (1/2)^k$이므로 $u_k(x)$는 $c$로 수렴한다. 따라서 $\operatorname{Av}_\infty f(x) = c$이고 $\operatorname{Av}_n f(x)$는 $c$로 수렴한다. 곧 수렴하지 않는 $x$는 무한히 많은 $Z_i$에 든다. $u_k$와 $D_{k,m}$이 $f$, $T$, $\mu$에서 식으로 정해지므로 $(Z_i)$도 그렇다.

**(3)** 자연수 $j$마다 $f_j$에 (2)를 써서 얻는 집합열을 $(Z_{j,i})_i$라 하자. (2)의 식은 모든 $j$에서 같으므로 모든 $Z_{j,i}$가 한꺼번에 주어진다. [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (3)이 이 족에서 예외집합들의 합집합의 $\mu$-영 덮개열을 총합이 $1$ 이하가 되도록 식으로 정한다.

**(4)** σ-대수에서의 불변집합과 에르고딕성의 (1)의 (ii)에 의해 $h$는 측도공간의 뜻으로 적분가능한 가측함수이고 $\lVert \operatorname{Av}_n f - h \rVert_1$은 $0$으로 수렴한다. [[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (3)에 의해 이것은 집합대수의 뜻으로도 그렇다. 버코프의 (3)의 (b)를 쓴다.
:::

## 예시와 반례

:::example[에르고딕이어도 예외인 점은 있다]
$X = \{0, 1, 2, 3, 4\}$에서 $T$가 $0$과 $1$을 맞바꾸고 $2, 3, 4$를 차례로 돌린다고 합시다. $0$과 $1$에 확률 $\tfrac{1}{2}$씩, 나머지에 $0$을 주면 $T$는 에르고딕입니다([[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (1)의 (ii)). $f(x) = x$이면 $\int f\,d\mu = \tfrac{1}{2}$이고, $0$과 $1$에서 출발한 시간 평균은 $\tfrac{1}{2}$로 수렴합니다. $2, 3, 4$에서 출발한 시간 평균은 $3$으로 수렴합니다. 이 세 점의 집합은 확률이 $0$이므로 정리와 어긋나지 않습니다.
:::

:::counterexample[에르고딕이 아니면 확률이 양수인 집합에서 어긋난다]
같은 $T$에 고른 확률을 주면 에르고딕이 아닙니다. $\int f\,d\mu = 2$이지만 시간 평균의 극한은 $0$과 $1$에서 $\tfrac{1}{2}$, $2, 3, 4$에서 $3$입니다. $2$로 수렴하는 점은 하나도 없습니다. 두 값을 확률로 평균하면 $\tfrac{2}{5} \cdot \tfrac{1}{2} + \tfrac{3}{5} \cdot 3 = 2$이어서 적분은 맞습니다.
:::

## 확인 질문

:::check[$T$가 에르고딕이면, 점 $x$ 하나를 잘 잡아 $\mathcal{A}$의 모든 원소 $B$에서 $\operatorname{Av}_n \chi_B(x)$가 $\mu(B)$로 수렴하게 할 수 있는가?]
그렇지 않을 수 있습니다. $\mathcal{A}$가 σ-대수이고 점 하나로 된 집합이 모두 확률 $0$인 $\mathcal{A}$의 원소라 합시다. 어떤 $x$를 잡아도 그 궤도 $B = \{T^k(x) : k \ge 0\}$은 확률 $0$인 집합의 가산 합집합이므로 $\mu(B) = 0$인데, 모든 $n$에서 $\operatorname{Av}_n \chi_B(x) = 1$입니다. (3)에 의해, 미리 늘어놓은 집합열 $(B_j)$에 대해서는 거의 모든 $x$에서 한꺼번에 수렴합니다.
:::

:::check[$f$가 상수함수이면 (2)의 $H_k$는 무엇인가?]
$\operatorname{Av}_n f = f$이므로 $u_k = c$이고 $H_k = \emptyset$입니다. $D_{k,m}$도 모두 공집합이므로 덮개열 전체가 공집합으로 되어 있습니다.
:::
