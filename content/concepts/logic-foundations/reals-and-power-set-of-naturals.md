---
title: 실수 전체와 자연수의 멱집합의 크기
title_en: The Reals and the Power Set of the Naturals
aliases: [실수의 크기, 연속체의 크기, ℝ 과 𝒫(ℕ), cardinality of the continuum]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: intro
summary: 실수 x 에 x 보다 작은 유리수들의 번호 전체를 대응시키는 단사와, 자연수의 부분집합 S 에 S 의 번호 자리마다 2 를 둔 3진 급수의 합을 대응시키는 단사를 만들어, 칸토어–베른슈타인 정리로 실수 전체와 자연수의 멱집합이 같은 크기임을 보인다. 소수 전개를 쓰지 않으므로 실수가 비가산이라는 것도 받아들이는 사실 없이 따르고, 실수의 순서쌍 전체도 실수 전체와 같은 크기이다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, image-and-preimage, even-and-odd, natural-numbers-are-infinite, countably-infinite-set, well-ordering-principle, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, rational-and-irrational-numbers, rationals-are-dense, rationals-are-countable, power-of-a-real-number, sequence, series-and-partial-sums, geometric-series, comparison-test, tail-of-a-series, number-of-functions, equal-cardinality, equal-cardinality-is-an-equivalence, comparing-cardinalities, properties-of-cardinality-comparison, cantor-bernstein-theorem, consequences-of-cantor-bernstein, cardinality-of-products-and-function-sets]
proof: full
sources:
  - ref: hammack-book-of-proof
    loc: "14.4절 The Cantor-Bernstein-Schröder Theorem, Theorem 14.11 과 증명, p.288; 14.4절 Exercises 2, 3, p.290"
    checked: original
    note: "출처의 Theorem 14.11 은 ℝ 과 𝒫(ℕ) 의 크기가 같다는 것이다. 증명은 |ℝ| = |(0, 1)| = |[0, 1)| 로 옮긴 뒤, [0, 1) 의 수를 9 가 끝없이 이어지지 않는 소수 전개 0.b₁b₂b₃… 로 쓰고 {10b₁, 10²b₂, 10³b₃, …} − {0} 을 대응시키는 단사와, X ⊆ ℕ 에 i ∈ X 이면 b_i = 1, 아니면 b_i = 0 인 소수 0.b₁b₂b₃… 를 대응시키는 단사를 만들어 칸토어–베른슈타인–슈뢰더 정리를 쓴다. 둘째 단사가 단사라는 것은 'they differ in the i th decimal place' 라는 문장으로 보인다. 이 항목은 소수 전개를 쓰지 않는다. (1)은 유리수의 열거로 첫째 단사를 바꾼 것이고, (2)는 출처의 둘째 단사에서 밑 10 과 자리 숫자 1 을 밑 3 과 자리 숫자 2 로 바꾸고, 자리가 처음 다른 곳에서 꼬리를 등비급수로 어림해 단사를 증명한 것이다. 14.4절 연습문제 2 는 |ℝ²| = |ℝ| 를 보이라고 하며 |(0, 1) × (0, 1)| = |(0, 1)| 부터 보이라고 제안하고, 연습문제 3 은 ℕ 에서 {0, 1} 로의 함수 전체의 집합 F 에 대해 |ℝ| = |F| 를 보이라고 한다. 이 항목의 (5)와 (3)이 그 둘이다. 출처는 Theorem 14.11 의 증명에서 g({1, 3}) = 0.101, g(∅) = 0, g(ℕ) = 0.111… 을 계산하고, 예시 '밑이 3 인 급수의 합의 몇 값'은 같은 집합에서 이 항목의 단사의 값을 계산한다. 출처는 같은 증명에서 0.359999… = 0.360 처럼 한 수에 두 전개가 있다는 것을 적는데, 반례 '밑 2 의 자리 숫자 1 로 적으면 단사가 아니다'가 같은 현상을 밑 2 에서 쓴다."
  - ref: open-logic-project-text
    loc: "Defining the Basic Operations, Theorem continuumis2aleph0 와 증명의 뼈대, 연습문제(prob), content/set-theory/card-arithmetic/opps.tex:160–180; Reduction 절, 연습문제(prob), content/sets-functions-relations/size-of-sets/reduction.tex:134–136"
    checked: original
    note: "출처의 Theorem continuumis2aleph0 은 |ℝ| = 2^ω 이다. 증명의 뼈대는 𝒫(ω) 와 ℝ 사이에 양쪽으로 단사가 있음을 보이고 슈뢰더–베른슈타인 정리와 Lemma lem:SizePowerset2Exp 를 쓰는 것이며, 두 단사 f : 𝒫(ω) → ℝ 와 g : ℝ → 𝒫(ω) 를 만드는 것은 연습문제로 남긴다(170–179행). 이 항목의 (1), (2)가 그 두 단사이고, (3)이 정리를 이 사이트의 표기로 진술한 것이다. reduction.tex:134–136 의 연습문제는 ℝ 이 nonenumerable 임을 보이라고 하며, 이 항목의 (4)와 같은 결론이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]], 가산 무한과 비가산은 [[countably-infinite-set|가산 무한 집합]], 유리수는 [[rational-and-irrational-numbers|유리수와 무리수]], 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]], 부분합과 급수의 합은 [[series-and-partial-sums]]의 것이다. $\mathbb{N} = \{1, 2, 3, \dots\}$이고, $\rho = 1/3$으로 둔다. [[rationals-are-countable|유리수는 가산이다]]의 (5)의 전단사를 $k \in \mathbb{N}$에서의 값이 $r_k$인 함수 $\mathbb{N} \to \mathbb{Q}$라 하자. 다음이 성립한다.

1. (실수에서 자연수의 부분집합으로) 실수 $x$에 대하여
   $$
   D(x) = \{k \in \mathbb{N} : r_k < x\}
   $$
   라 하자. 실수 $x$, $y$가 $x < y$이면 $D(x) \subseteq D(y)$이고 $D(x) \ne D(y)$이다. 따라서 $D : \mathbb{R} \to \mathscr{P}(\mathbb{N})$은 단사이다.
2. (자연수의 부분집합에서 실수로) $S \subseteq \mathbb{N}$에 대하여 $n \in S$이면 $x^S_n = 2\rho^n$, $n \in \mathbb{N} - S$이면 $x^S_n = 0$인 수열 $(x^S_n)$의 급수는 수렴한다. 그 합을 $\sigma(S)$라 하면 $0 \le \sigma(S) \le 1$이다. $S$, $T$가 $\mathbb{N}$의 서로 다른 부분집합이고, $(S - T) \cup (T - S)$의 최소 원소 $k$가 $S$에 들면
   $$
   \sigma(S) - \sigma(T) \ge \rho^k > 0
   $$
   이다. 따라서 $\sigma : \mathscr{P}(\mathbb{N}) \to \mathbb{R}$은 단사이다.
3. (크기가 같다) $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$이고 $|\mathbb{R}| = |\{0, 1\}^{\mathbb{N}}|$이다. 여기서 $\{0, 1\}^{\mathbb{N}}$은 [[number-of-functions|함수의 개수]]의 진술의 함수 전체의 집합이다.
4. (실수는 비가산) $|\mathbb{N}| < |\mathbb{R}|$이고, $\mathbb{R}$은 비가산이다. $\mathbb{R}$에서 $\mathbb{N}$으로의 단사는 없다.
5. (실수의 순서쌍) $|\mathbb{R} \times \mathbb{R}| = |\mathbb{R}|$이다.
:::

:::english
Let $\rho = 1/3$ and let the function with value $r_k$ at $k$ be a bijection $\mathbb{N} \to \mathbb{Q}$.

1. Put $D(x) = \{k \in \mathbb{N} : r_k < x\}$. If $x < y$ then $D(x) \subsetneq D(y)$; hence $D : \mathbb{R} \to \mathscr{P}(\mathbb{N})$ is injective.
2. For $S \subseteq \mathbb{N}$, the series with $n$th term $2\rho^n$ for $n \in S$ and $0$ otherwise converges; call its sum $\sigma(S) \in [0, 1]$. If $S \ne T$ and the least element $k$ of the symmetric difference lies in $S$, then $\sigma(S) - \sigma(T) \ge \rho^k > 0$. Hence $\sigma$ is injective.
3. $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})| = |\{0, 1\}^{\mathbb{N}}|$.
4. $|\mathbb{N}| < |\mathbb{R}|$, and $\mathbb{R}$ is uncountable.
5. $|\mathbb{R} \times \mathbb{R}| = |\mathbb{R}|$.
:::

## 직관

실수 $x$ 하나는 그보다 작은 유리수 전체로 정해집니다. 서로 다른 두 실수 사이에는 유리수가 있으니, 작은 쪽보다는 크고 큰 쪽보다는 작은 유리수가 두 집합을 구별합니다. 유리수에 번호를 붙여 두면 이 집합을 번호의 집합 $D(x)$로 적을 수 있고, 이것이 (1)의 단사입니다.

거꾸로 자연수의 부분집합 $S$는 무한히 긴 0과 1의 줄로 볼 수 있고, 그 줄을 소수점 아래 자리 숫자로 읽으면 실수 하나가 됩니다. 다만 밑 2로 읽으면 $0.1000\dots$과 $0.0111\dots$이 같은 수가 되어 단사가 아닙니다(아래 반례). 그래서 (2)는 밑을 $3$으로 하고 자리 숫자로 $0$과 $2$만 씁니다. 처음 다른 자리 $k$에서 한쪽은 $2\rho^k$를 더 갖고, 그 뒤의 모든 자리를 다른 쪽이 채워도 많아야 $\rho^k$이므로 따라잡지 못합니다. 이 계산 전부가 [[geometric-series|등비급수]]와 [[comparison-test|비교 판정법]]으로 됩니다.

[[reals-are-not-countably-infinite|실수 전체는 가산 무한이 아니다]]는 같은 결론을 소수 전개에 관한 받아들이는 사실 둘로 증명합니다. 이 항목은 유리수의 조밀성과 급수만 쓰므로 그 사실들 없이 (4)를 얻습니다.

## 증명

:::idea
(1)은 [[rationals-are-dense|유리수의 조밀성]]으로, (2)는 부분합이 $k$ 앞에서 같고 $k$에서 $2\rho^k$만큼 벌어진다는 것과 꼬리의 합을 $0$과 $\rho^k$ 사이에 두는 것으로 보입니다. (3)은 [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름 결과]]의 (1)이고, (4)는 같은 항목의 (7)을, (5)는 [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]를 (3)에 씁니다.
:::

:::hint
(2)에서 등비급수의 첫째 항을 $2\rho$, 공비를 $\rho$로 두면 $n$번째 항이 $2\rho^n$이고, 그 합은 $1$, $k$-꼬리의 합은 $\rho^k$입니다.
:::

:::hint
(5)는 $\mathbb{N}$을 짝수와 홀수로 나누어 $\mathscr{P}(\mathbb{N})$과 $\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})$의 크기가 같음을 먼저 봅니다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]], [[real-order-axioms]], [[order-properties-of-reals]]로 한다. $0 < \rho < 1$이므로 [[power-of-a-real-number|거듭제곱]]의 (6)(i)에 의해 $0$ 이상인 모든 정수 $n$에서 $0 < \rho^n$이다.

**(1)** 유리수는 실수이므로 $D(x)$는 $\mathbb{N}$의 부분집합으로 정해진다. $x < y$라 하자. $k \in D(x)$이면 $r_k < x < y$이므로 $k \in D(y)$이다. [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $x < r < y$인 유리수 $r$이 있고, $k$에서의 값이 $r_k$인 함수 $\mathbb{N} \to \mathbb{Q}$가 전사이므로 $r = r_k$인 $k \in \mathbb{N}$이 있다. $r_k < y$이므로 $k \in D(y)$이고, $r_k < x$가 아니므로 $k \notin D(x)$이다. 따라서 $D(x) \ne D(y)$이다. $x \ne y$이면 $x < y$이거나 $y < x$이므로 어느 경우에나 $D(x) \ne D(y)$이고, $D$는 단사이다.

**(2)** *수렴과 범위.* $(g_n)$을 $n$번째 항이 $2\rho^n = (2\rho)\rho^{n-1}$인 수열, 곧 첫째 항이 $2\rho = 2/3$이고 공비가 $\rho$인 등비급수의 수열이라 하자([[power-of-a-real-number|거듭제곱]]의 (1)). [[geometric-series|등비급수]]의 (2)에 의해 그 급수는 수렴하고 합은 $(2/3)/(1 - 1/3) = 1$이다. 모든 $n$에서 $0 \le x^S_n \le g_n$이므로 [[comparison-test|비교 판정법]]의 (2)에 의해 $(x^S_n)$의 급수는 수렴하고 $0 \le \sigma(S) \le 1$이다.

*부분합.* $(s_n)$, $(t_n)$을 각각 $(x^S_n)$, $(x^T_n)$의 부분합 수열이라 하자. $n < k$인 자연수 $n$은 $k$의 최소성에 의해 $(S - T) \cup (T - S)$에 들지 않으므로 $n \in S$인 것은 정확히 $n \in T$일 때이고, $x^S_n = x^T_n$이다. $1 \le n < k$에서 $s_n = t_n$임을 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $1 < k$이면 $s_1 = x^S_1 = x^T_1 = t_1$이고, $n + 1 < k$이고 $s_n = t_n$이면 [[series-and-partial-sums]]의 (2)에 의해 $s_{n+1} = s_n + x^S_{n+1} = t_n + x^T_{n+1} = t_{n+1}$이다. 이제 $k \in S$이고 $k \notin T$이므로 $x^S_k = 2\rho^k$, $x^T_k = 0$이다. $k = 1$이면 $s_1 - t_1 = x^S_1 - x^T_1 = 2\rho$이고, $k \ge 2$이면 같은 (2)와 $s_{k-1} = t_{k-1}$에서 $s_k - t_k = x^S_k - x^T_k = 2\rho^k$이다. 어느 경우에나 $s_k - t_k = 2\rho^k$이다.

*꼬리.* $(x^S_n)$과 $(x^T_n)$의 $k$-꼬리의 급수의 합을 각각 $a$, $b$라 하자. [[tail-of-a-series|급수의 꼬리]]의 (2), (3)에 의해 두 꼬리의 급수는 수렴하고 $\sigma(S) = s_k + a$, $\sigma(T) = t_k + b$이다. $(x^S_n)$의 $k$-꼬리의 항 $x^S_{n+k}$는 모두 $0$ 이상이므로 비교 판정법의 (1)에 의해 $a \ge 0$이다. $(g_n)$의 $k$-꼬리는 등비급수의 (3)에 의해 첫째 항이 $2\rho \cdot \rho^k$이고 공비가 $\rho$인 등비급수이고, 그 합은
$$
\frac{2\rho \cdot \rho^k}{1 - \rho} = \frac{(2/3)\rho^k}{2/3} = \rho^k
$$
이다. 모든 $n$에서 $0 \le x^T_{n+k} \le g_{n+k}$이므로 비교 판정법의 (2)에 의해 $b \le \rho^k$이다.

*결론.* 따라서
$$
\begin{aligned}
\sigma(S) - \sigma(T) &= (s_k - t_k) + a - b \\
&\ge 2\rho^k - \rho^k = \rho^k > 0
\end{aligned}
$$
이다. $S \ne T$이면 $(S - T) \cup (T - S)$는 $\mathbb{N}$의 공집합이 아닌 부분집합이므로 [[well-ordering-principle]]의 (2)에 의해 최소 원소 $k$를 갖는다. $k \in S$이면 위의 부등식에서 $\sigma(T) < \sigma(S)$이고, $k \in T$이면 $S$와 $T$를 바꾸어 $\sigma(S) < \sigma(T)$이다. 어느 경우에나 $\sigma(S) \ne \sigma(T)$이므로 $\sigma$는 단사이다.

**(3)** (1)과 (2)에 의해 $|\mathbb{R}| \le |\mathscr{P}(\mathbb{N})|$이고 $|\mathscr{P}(\mathbb{N})| \le |\mathbb{R}|$이므로 칸토어–베른슈타인 정리의 따름 결과의 (1)에 의해 $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$이다. 곱집합·함수 집합·멱집합의 크기의 (7)(i)에 의해 $|\mathscr{P}(\mathbb{N})| = |\{0, 1\}^{\mathbb{N}}|$이므로 [[equal-cardinality-is-an-equivalence|크기 같음의 성질]]의 (3)에 의해 $|\mathbb{R}| = |\{0, 1\}^{\mathbb{N}}|$이다.

**(4)** 칸토어–베른슈타인 정리의 따름 결과의 (7)에 의해 $|\mathbb{N}| < |\mathscr{P}(\mathbb{N})|$이다. $|\mathbb{N}| = |\mathbb{N}|$이고 $|\mathscr{P}(\mathbb{N})| = |\mathbb{R}|$이므로 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (7)(iii)에 의해 $|\mathbb{N}| < |\mathbb{R}|$이다. 곧 $\mathbb{N}$에서 $\mathbb{R}$로의 전단사가 없으므로 $\mathbb{R}$은 가산 무한이 아니다. $\mathbb{N} \subseteq \mathbb{R}$이므로 [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 (2)에 의해 $\mathbb{R}$은 무한집합이고, 따라서 비가산이다. 마지막 문장은 칸토어–베른슈타인 정리의 따름 결과의 (2)이다.

**(5)** $E$와 $O$를 각각 짝수인 자연수와 홀수인 자연수 전체의 집합이라 하자. [[even-and-odd]]에서 받아들인 사실에 의해 $\mathbb{N} = E \cup O$이고 $E \cap O = \emptyset$이다. $n$에 $2n$을 대응시키는 함수 $\mathbb{N} \to E$는 전단사이고($2n = 2m$이면 $n = m$이고, 짝수인 자연수 $2a$는 $a \ge 1$이어서 $a$의 값이다), $n$에 $2n - 1 = 2(n - 1) + 1$을 대응시키는 함수 $\mathbb{N} \to O$도 전단사이다($2n - 1 = 2m - 1$이면 $n = m$이고, 홀수인 자연수 $2a + 1$은 $a \ge 0$이어서 $a + 1$의 값이다). 곱집합·함수 집합·멱집합의 크기의 (7)(iv), (7)(iii), (1)에 의해
$$
\begin{aligned}
|\mathscr{P}(\mathbb{N})| &= |\mathscr{P}(E) \times \mathscr{P}(O)| \\
&= |\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})|
\end{aligned}
$$
이다. (3)의 $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$과 같은 항목의 (1)에 의해 $|\mathscr{P}(\mathbb{N}) \times \mathscr{P}(\mathbb{N})| = |\mathbb{R} \times \mathbb{R}|$이다. 이 등식들을 크기 같음의 성질의 (2), (3)으로 이으면 $|\mathbb{R} \times \mathbb{R}| = |\mathbb{R}|$이다.
:::

## 예시와 반례

:::example[밑이 3 인 급수의 합의 몇 값]
$\sigma(\emptyset) = 0$이고 $\sigma(\mathbb{N}) = 1$입니다. $S = \{1\}$이면 $s_n$은 모든 $n$에서 $2/3$이므로 $\sigma(\{1\}) = 2/3$입니다. $T = \{2, 3, 4, \dots\}$이면 $(x^T_n)$은 첫째 항이 $0$이고 $1$-꼬리가 $(g_n)$의 $1$-꼬리와 같으므로 $\sigma(T) = 0 + \rho = 1/3$입니다. 두 집합이 처음 다른 번호는 $k = 1$이고 $\sigma(\{1\}) - \sigma(T) = 1/3 = \rho^1$이어서, (2)의 부등식은 등호까지 성립할 수 있습니다. $S = \{1, 3\}$이면 $\sigma(S) = 2/3 + 2/27 = 20/27$입니다.
:::

:::counterexample[밑 2 의 자리 숫자 1 로 적으면 단사가 아니다]
(2)에서 $2\rho^n$ 대신 $(1/2)^n$을 쓰면, $S = \{1\}$의 급수의 합은 $1/2$이고, $T = \{2, 3, 4, \dots\}$의 급수의 합은 첫째 항이 $1/2$이고 공비가 $1/2$인 등비급수의 $1$-꼬리의 합 $(1/2)(1/2)/(1 - 1/2) = 1/2$입니다. 서로 다른 두 부분집합이 같은 수로 가므로 그 함수는 단사가 아닙니다. 첫 자리의 차 $1/2$이 꼬리의 최댓값 $1/2$을 넘지 못하기 때문이고, (2)에서는 첫 자리의 차 $2\rho^k$가 꼬리의 최댓값 $\rho^k$보다 큽니다.
:::

## 확인 질문

:::check[$\sigma(S) = 1$인 $\mathbb{N}$의 부분집합 $S$는 무엇인가?]
$\sigma(\mathbb{N}) = 1$이고 $\sigma$는 단사이므로 $S = \mathbb{N}$뿐입니다. 실제로 $S \ne \mathbb{N}$이면 $\mathbb{N} - S$의 최소 원소 $k$가 (2)의 $k$이므로 $\sigma(S) \le 1 - \rho^k < 1$입니다.
:::

:::check[유리수 $r_m$에서 $m \in D(r_m)$인가?]
아닙니다. $r_m < r_m$이 아니므로 $m \notin D(r_m)$입니다. 반면 $x > r_m$인 모든 실수 $x$에서 $m \in D(x)$입니다.
:::

:::check[$D(x) = \mathbb{N}$인 실수 $x$가 있는가?]
없습니다. $x < r < x + 1$인 유리수 $r$이 있고 $r = r_k$이면 $r_k < x$가 아니므로 $k \notin D(x)$입니다. 같은 까닭으로 $D(x) = \emptyset$인 $x$도 없어서, $D$는 전사가 아닙니다.
:::
