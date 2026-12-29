---
title: 카츠의 보조정리
title_en: Kac's Lemma
aliases: [카츠의 정리, 평균 귀환 시각, 에르고딕 변환의 귀환 시각, Kac's theorem, mean return time]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37B20", "37A05"]
level: undergrad
summary: "에르고딕 보측변환에서는 확률이 양수인 집합을 거의 모든 점의 궤도가 끝없이 많이 지나고, 그 집합의 점이 처음 돌아오는 시각의 평균이 그 집합의 확률의 역수와 정확히 같음을 증명한다."
requires: [ergodic-map, ergodic-map-examples, invariant-sets-of-an-ergodic-map, return-time-formula, poincare-recurrence-theorem, measure-preserving-map, set-algebra-probability, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, integral-on-a-set-algebra, set-algebra-probability-from-a-measure-space, sigma-algebra, indicator-function]
proof: full
sources:
  - ref: afp-ergodic-theory
    loc: "kac_formula (Ergodicity.thy:301), preimages_conull (:112)"
    checked: original
    note: "출처의 kac_formula 는 에르고딕일 때 처음 돌아오는 시각의 적분이 공간 전체의 측도와 같다는 정리이고, 전체의 측도가 1 이면 (3)의 첫 등식이다. 출처는 A 의 역상들의 합집합이 측도 0 을 빼고 전체라는 것(preimages_conull)을 에르고딕이 아닐 때의 공식에 넣어 증명한다. 이 항목도 같은 순서로 (2)를 return-time-formula 에 넣는다. (2)는 불변집합 대신 (1)의 부등식과 시간 평균의 수렴으로 보인다. 그래서 가산 합집합이 집합대수에 들지 않아도 된다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
보측계와 $T^{-n}(A)$, 시간 평균 $\operatorname{Av}_N f$는 [[measure-preserving-map|보측변환]]의 것이고 에르고딕은 [[ergodic-map|에르고딕 보측변환]]의 것이다. 처음 돌아오는 시각 $\operatorname{ret}_A$, 값 $\infty$를 $0$으로 고치고 $A$ 밖에서 $0$으로 둔 실숫값 함수 $\operatorname{ret}_A^{\circ}$, 집합 $V_N = \bigcup_{n=0}^{N-1} T^{-n}(A)$와 $v = \lim_{N \to \infty} \mu(V_N)$은 [[return-time-formula|귀환 시각의 합 공식]]의 것이고, $A_{>n}$은 [[poincare-recurrence-theorem|푸앵카레의 재귀 정리]]의 것이다. $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]], 단순함수의 $\lVert \cdot \rVert_1$은 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu, T)$는 보측계이고 $A \in \mathcal{A}$이다.

1. (지나지 않는 점의 어림) $T$가 에르고딕이라고 가정하지 않는다. 모든 자연수 $N$에서
   $$
   \begin{aligned}
   &\mu(A)\,\mu(X - V_N) \\
   &\quad \le \lVert \operatorname{Av}_N \chi_A - \mu(A) \rVert_1
   \end{aligned}
   $$
   이다.
2. (거의 모든 점이 지난다) $T$가 에르고딕이고 $\mu(A) > 0$이면 $v = 1$이다. 또 $\mu$-거의 모든 $x \in X$에서 $T^k(x) \in A$인 정수 $k \ge 0$이 무한히 많다.
3. (카츠의 보조정리) $T$가 에르고딕이고 $\mu(A) > 0$이면
   $$
   \int \operatorname{ret}_A^{\circ}\,d\mu = \sum_{n=0}^{\infty} \mu(A_{>n}) = 1
   $$
   이다. 따라서 $A$ 위의 귀환 시각의 평균은
   $$
   \frac{1}{\mu(A)} \int \operatorname{ret}_A^{\circ}\,d\mu = \frac{1}{\mu(A)}
   $$
   이다.
4. (σ-대수에서의 역) $\mathcal{A}$가 σ-대수이고, $\mu(A) > 0$인 모든 $A \in \mathcal{A}$에서 $A$ 위의 귀환 시각의 평균이 $\frac{1}{\mu(A)}$이면 $T$는 에르고딕이다.
:::

:::english
Measure-preserving systems, $T^{-n}(A)$ and the time averages $\operatorname{Av}_N f$, ergodic maps, the first return time $\operatorname{ret}_A$, the real-valued function $\operatorname{ret}_A^{\circ}$ obtained from it by replacing the value $\infty$ by $0$ and setting it to $0$ outside $A$, the sets $V_N = \bigcup_{n=0}^{N-1} T^{-n}(A)$ and the number $v = \lim_{N \to \infty} \mu(V_N)$, the sets $A_{>n}$, $\mu$-almost everywhere, and $\lVert \cdot \rVert_1$ for simple functions are as defined earlier on this site. Below, $(X, \mathcal{A}, \mu, T)$ is a measure-preserving system and $A \in \mathcal{A}$.

1. (An estimate for the points that do not visit) Here $T$ is not assumed to be ergodic. For every natural number $N$,
   $$
   \begin{aligned}
   &\mu(A)\,\mu(X - V_N) \\
   &\quad \le \lVert \operatorname{Av}_N \chi_A - \mu(A) \rVert_1.
   \end{aligned}
   $$
2. (Almost every point visits) If $T$ is ergodic and $\mu(A) > 0$, then $v = 1$. Moreover, for $\mu$-almost every $x \in X$ there are infinitely many integers $k \ge 0$ with $T^k(x) \in A$.
3. (Kac's lemma) If $T$ is ergodic and $\mu(A) > 0$, then
   $$
   \int \operatorname{ret}_A^{\circ}\,d\mu = \sum_{n=0}^{\infty} \mu(A_{>n}) = 1.
   $$
   Hence the mean of the return time over $A$ is
   $$
   \frac{1}{\mu(A)} \int \operatorname{ret}_A^{\circ}\,d\mu = \frac{1}{\mu(A)}.
   $$
4. (A converse on σ-algebras) If $\mathcal{A}$ is a σ-algebra and, for every $A \in \mathcal{A}$ with $\mu(A) > 0$, the mean of the return time over $A$ is $\frac{1}{\mu(A)}$, then $T$ is ergodic.
:::

## 직관

버스가 하루에 평균 $24$번 지나가는 정류장에서 버스와 다음 버스 사이의 간격은 평균 한 시간입니다. 간격이 고르지 않아도 그렇습니다. 간격을 모두 더하면 하루이기 때문입니다. 집합 $A$를 지나는 것을 버스가 오는 것으로 보면, 시간 가운데 $\mu(A)$의 비율로 $A$를 지날 때 방문과 방문 사이의 간격이 평균 $\tfrac{1}{\mu(A)}$이라는 것이 카츠의 보조정리입니다.

[[return-time-formula|귀환 시각의 합 공식]]은 에르고딕이 아니어도 귀환 시각의 적분이 $v$, 곧 언젠가 $A$를 지나는 점들이 차지하는 몫과 같다고 했습니다. 그러니 남은 일은 $v = 1$, 곧 $A$를 한 번도 지나지 않는 점이 거의 없다는 것뿐입니다. (1)이 그 까닭을 한 줄로 보여 줍니다. $N$번 안에 $A$를 지나지 않은 점에서는 $A$의 방문 비율이 $0$이어서 $\mu(A)$와 꼭 $\mu(A)$만큼 차이가 납니다. 에르고딕이면 이 차이의 평균이 $0$으로 가므로 그런 점은 점점 적어집니다.

## 증명

:::idea
$X - V_N$에서 $\operatorname{Av}_N \chi_A = 0$이라는 것으로 (1)을 얻고, 에르고딕이면 오른쪽이 $0$으로 간다는 것으로 $v = 1$을 얻는다.
:::

:::hint
$x \notin V_N$이면 $T^0(x), \dots, T^{N-1}(x)$ 가운데 $A$에 드는 것이 없다. $\operatorname{Av}_N \chi_A(x)$는 얼마인가?
:::

:::proof
**(1)** $x \in X - V_N$이면 $0 \le n \le N - 1$인 모든 정수 $n$에서 $T^n(x) \notin A$이므로 $\operatorname{Av}_N \chi_A(x) = 0$이고 $|\operatorname{Av}_N \chi_A(x) - \mu(A)| = \mu(A)$이다. 따라서 모든 점에서 $\mu(A)\,\chi_{X - V_N} \le |\operatorname{Av}_N \chi_A - \mu(A)|$이다($\chi_{X - V_N}$은 [[indicator-function|지시함수]]). 양쪽은 단순함수이므로 적분하면 된다([[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (1)의 (iii), (2)의 (i), (ii)).

**(2)** [[ergodic-map|에르고딕 보측변환]]의 (2)의 (d)에 의해 (1)의 오른쪽은 $N$이 커질 때 $0$으로 수렴한다. $\mu(A) > 0$이므로 $\mu(X - V_N) = 1 - \mu(V_N)$이 $0$으로 수렴하고, $v = 1$이다.

$E$를 $0$ 이상인 모든 정수 $k$에서 $T^k(x) \notin A$인 $x$ 전체의 집합이라 하자. 모든 $N$에서 $E \subseteq X - V_N$이다. 자연수 $j$마다 $\mu(X - V_N) \le (\frac{1}{2})^j$인 자연수 $N$이 있으므로 그 가운데 가장 작은 것을 $N_j$라 하자. $j$번째 항이 $X - V_{N_j}$인 집합열은 확률의 합이 $1$ 이하이고 모든 항이 $E$를 포함하므로 $E$의 $\mu$-영 덮개열이다. 곧 $E$는 $\mu$-영집합이다. 한편 $\mu$-거의 모든 $x$에서 $T^k(x) \in A$인 정수 $k \ge 0$의 집합은 공집합이거나 무한집합이다([[poincare-recurrence-theorem|푸앵카레의 재귀 정리]]의 (4)). 두 조건이 $\mu$-거의 모든 $x$에서 함께 성립하므로([[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (2)의 (iii)) 이 집합은 $\mu$-거의 모든 $x$에서 무한집합이다.

**(3)** [[return-time-formula|귀환 시각의 합 공식]]의 (3)과 (4)에 의해 $\sum_{n=0}^{\infty} \mu(A_{>n}) = v = \int \operatorname{ret}_A^{\circ}\,d\mu$이고, (2)에 의해 $v = 1$이다.

**(4)** $A \in \mathcal{A}$이고 $T^{-1}(A) = A$라 하자. $\mu(A) > 0$이면 $\mu(A) = 1$임을 보인다. $0$ 이상인 모든 정수 $n$에서 $T^{-n}(A) = A$이므로 모든 자연수 $N$에서 $V_N = A$이고 $v = \mu(A)$이다. 귀환 시각의 합 공식의 (4)에 의해 $A$ 위의 귀환 시각의 평균은 $\frac{v}{\mu(A)} = 1$이다. 가정에 의해 이것은 $\frac{1}{\mu(A)}$이므로 $\mu(A) = 1$이다. $\mathcal{A}$는 [[sigma-algebra|σ-대수]]이고 $(X, \mathcal{A}, \mu)$는 $\mu(X) = 1$인 측도공간이므로([[set-algebra-probability|집합대수와 그 위의 확률]]의 (5)의 (ii)), [[invariant-sets-of-an-ergodic-map|σ-대수에서의 불변집합과 에르고딕성]]의 (3)의 (b)에 의해 $T$는 에르고딕이다.
:::

## 예시와 반례

:::example[여섯 점의 고리]
$X = \{0, 1, 2, 3, 4, 5\}$에 고른 확률을 주고([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)) $T$가 $0, 1, 2, 3, 4, 5, 0$의 차례로 돈다고 합시다. $X$ 전체가 한 궤도이므로 $T$는 에르고딕입니다([[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (1)의 (iii)). $A = \{0, 1\}$이면 $\operatorname{ret}_A(0) = 1$이고 $\operatorname{ret}_A(1) = 5$입니다. 두 값은 크게 다르지만 평균은 $3$이고, $\tfrac{1}{\mu(A)} = \tfrac{6}{2}$과 같습니다. $A$의 두 점을 어떻게 골라도 두 귀환 시각의 합은 한 바퀴의 길이 $6$입니다.
:::

:::counterexample[한 집합에서 평균이 맞아도 에르고딕이라고 할 수 없다]
[[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (4)의 확률 $\mu$와 $A = [1]$을 봅시다. $\mu(A) = \tfrac{1}{2}$입니다. $X - V_N$은 처음 $N$개의 글자가 모두 $2$인 열의 집합이므로
$$
\begin{aligned}
&\mu(X - V_N) \\
&\quad = \tfrac{1}{2}\bigl((\tfrac{2}{3})^N + (\tfrac{1}{3})^N\bigr)
\end{aligned}
$$
이고 $0$으로 수렴합니다. 따라서 $v = 1$이고 귀환 시각의 평균은 $2 = \tfrac{1}{\mu(A)}$입니다. 그러나 이 시프트는 에르고딕이 아닙니다. (4)의 가정은 확률이 양수인 모든 집합에서 평균이 맞는다는 것이고, 그 증명은 $\mathcal{A}$가 σ-대수라는 것도 씁니다.
:::

## 확인 질문

:::check[$X$ 전체에서 잡은 점이 처음으로 $A$에 들어가는 때의 평균도 $\tfrac{1}{\mu(A)}$인가?]
그렇지 않을 수 있습니다. 여섯 점의 고리에서 $A = \{0\}$이라 하고, 점 $x$에서 $T^n(x) = 0$인 가장 작은 자연수 $n$을 봅시다. $x = 0, 1, 2, 3, 4, 5$에서 차례로 $6, 5, 4, 3, 2, 1$이므로 $X$ 전체에서의 평균은 $\tfrac{21}{6} = \tfrac{7}{2}$입니다. $A$ 위에서의 평균은 $6 = \tfrac{1}{\mu(A)}$입니다. 카츠의 보조정리는 $A$에서 출발한 점의 평균에 관한 것입니다.
:::

:::check[$T$가 에르고딕이고 $\mu(A) = \tfrac{1}{2}$이며 $A$의 모든 점이 두 걸음 안에 돌아오면, 귀환 시각은 어떤 함수인가?]
$A$의 거의 모든 점에서 $2$입니다. 두 걸음 안에 돌아오므로 $n \ge 2$이면 $A_{>n} = \emptyset$이고, (3)에 의해 $\mu(A_{>0}) + \mu(A_{>1}) = 1$입니다. $\mu(A_{>0}) = \mu(A) = \tfrac{1}{2}$이므로 $\mu(A_{>1}) = \tfrac{1}{2}$입니다. $A_{>1} \subseteq A$이므로 $A$에서 한 걸음 만에 돌아오는 점들의 집합 $A - A_{>1}$의 확률은 $0$입니다.
:::
