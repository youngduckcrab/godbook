---
title: 집합대수의 확률을 σ-대수로 확장하기
title_en: "Extending a Probability from an Algebra to a Sigma-Algebra"
aliases: ["측도의 확장 정리", "카라테오도리 확장정리(측도론)", "조건 (L)", "단위구간 위의 길이를 주는 측도", "measure extension theorem", "Carathéodory extension theorem", "Lebesgue measure on the unit interval", "condition (L)"]
kind: theorem
field: measure-theory
msc: ["28A12", "28A60", "60A10"]
level: grad
summary: "집합대수 위의 확률이 생성한 σ-대수로 확장되는 것을 다룬다. 확장이 많아야 하나라는 것은 아무 가정 없이 보이고, 확장이 있다는 것은 집합대수의 원소열의 집합에 선택함수가 있을 때 증명한다. ℝ 을 정렬할 수 있으면 [0, 1)의 보렐 집합에 길이를 주는 측도, 곧 조건 (L)이 성립한다."
requires: [set-algebra-probability, generated-sigma-algebra, caratheodory-measurable-sets, choice-function, well-ordered-set, borel-sigma-algebra-on-reals, factor-map-and-entropy, algebra-of-intervals-in-unit-interval, pi-lambda-theorem, measure, pairing-of-natural-numbers, nonnegative-double-series, reals-and-power-set-of-naturals, well-order-gives-choice-function, rationals-are-countable]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/OuterMeasure/OfFunction.lean:56, :69; MeasureTheory/OuterMeasure/OfAddContent.lean:72, :118, :163, :172"
    checked: original
    note: "출처는 덮개의 합의 하한으로 외측도를 만들고(OfFunction :56), 반환의 원소가 카라테오도리 조건을 만족한다는 것(OfAddContent :118)과 원래 값을 지킨다는 것(:72)에서 측도(:163, :172)를 얻는다. OfFunction :69 의 'choose f hf using' 은 집합마다 덮개를 한꺼번에 고르는 줄이다. 이 항목은 그 자리를 (2)의 가정 '선택함수가 있으면'으로 드러내고, 그 가정이 없어도 되는 것을 (1)로 나누었다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "1.3.2절 (p.6)"
    checked: original
    note: "출처는 동전을 무한히 던지는 공간에서, 유한 번의 결과로 적히는 사건의 확률을 정하면 그것이 생성한 σ-대수의 나머지 사건에는 확률을 주는 방법이 하나뿐이라 하고 자세한 것은 'Carathéodory’s Extension Theorem' 에 맡긴다. 이 항목의 (1)의 (ii)와 (2)가 그 내용이다."
  - ref: kanovei-katz-positive-function-vanishing-integral
    loc: "1절 Introduction (p.1)"
    checked: original
    note: "출처는 르베그 측도가 가산 가법적이라는 명제가 선택 공리의 약한 꼴로 알려져 있고 'it cannot be proved in Zermelo–Fraenkel set theory ZF and it does not imply the axiom of choice AC' 라고 적는다. 조건 (L)을 정리의 가정으로 드러내는 까닭이다. 이 항목은 출처의 이 주장을 증명하지도 쓰지도 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
집합대수와 그 위의 확률, 집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, $\sigma(\mathcal{A})$는 [[generated-sigma-algebra|생성한 σ-대수]]의 것이다. 조건 (OM1)–(OM4), 외측도, 카라테오도리 가측집합의 집합 $\mathcal{M}(\mu^*)$는 [[caratheodory-measurable-sets|외측도와 카라테오도리 가측집합]]의 것이다. 집합족의 선택함수는 [[choice-function|선택함수]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], $\mathscr{B}(\mathbb{R})$는 [[borel-sigma-algebra-on-reals|ℝ 의 보렐 σ-대수]]의 것이다. 아래에서 $(X, \mathcal{A}, P_0)$는 집합대수 확률공간이다.

**덮개의 하한.** $\mathcal{A}$의 원소로 된 집합열 전체의 집합을 $\mathcal{A}^{\mathbb{N}}$으로 쓴다. $E \subseteq X$에 대하여, $E \subseteq \bigcup_{n=1}^{\infty} A_n$인 $(A_n) \in \mathcal{A}^{\mathbb{N}}$을 $E$의 **덮개열**이라 하고
$$
P_0^*(E) = \inf \sum_{n=1}^{\infty} P_0(A_n)
$$
으로 둔다. 하한은 $E$의 덮개열 전체에 걸친다. 이것은 [[factor-map-and-entropy|인자 사상과 엔트로피]]에서 $P_0$의 외측도라 부른 수이다. $P_0^*$가 (OM3)까지 만족하는지는 아래 (2)에서 따로 다룬다.

**조건 (L).** $[0, 1)$의 부분집합인 보렐 집합 전체의 σ-대수를 $\mathscr{B}([0, 1))$로 쓴다. 다음 조건을 **(L)**이라 한다.

- (L) $\mathscr{B}([0, 1))$ 위의 측도로서, $0 \le a \le b \le 1$인 모든 실수 $a$, $b$에서 $[a, b)$에 $b - a$를 주는 것이 있다.

다음이 성립한다.

1. (가정 없이 얻는 것)
   - (i) $P_0^*$는 (OM1), (OM2), (OM4)를 만족하고 $\mathcal{A}$에서 $P_0$와 같다. 또 $\mathcal{A} \subseteq \mathcal{M}(P_0^*)$이다.
   - (ii) (많아야 하나) $P$와 $P'$이 $\sigma(\mathcal{A})$ 위의 측도이고 $\mathcal{A}$에서 둘 다 $P_0$와 같으면 $P = P'$이다.
   - (iii) $P$가 $\sigma(\mathcal{A})$ 위의 측도이고 $\mathcal{A}$에서 $P_0$와 같으면 모든 $E \in \sigma(\mathcal{A})$에서 $P(E) \le P_0^*(E)$이다.
2. (확장) $\mathcal{A}^{\mathbb{N}}$에 선택함수가 있으면, $P_0^*$는 외측도이고 $\sigma(\mathcal{A}) \subseteq \mathcal{M}(P_0^*)$이다. $P_0^*$를 $\sigma(\mathcal{A})$로 줄인 것은 $\mathcal{A}$에서 $P_0$와 같은 하나뿐인 측도이고, 전체의 측도는 $1$이다.
3. (선택함수가 있는 경우) $\mathbb{R}$을 정렬할 수 있고 $\mathcal{A}$에서 $\mathbb{R}$로의 단사가 있으면 $\mathcal{A}^{\mathbb{N}}$에 선택함수가 있다. 특히 $\mathbb{R}$을 정렬할 수 있으면 모든 가산인 집합대수 위의 확률은 그것이 생성한 σ-대수로 확장된다.
4. (조건 (L))
   - (i) (L)의 측도는 많아야 하나이다. (L)이 성립할 때 그 측도를 $\lambda$로 쓴다. $\lambda([0, 1)) = 1$이고, [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]] $\mathcal{I}$에서 $\lambda$의 값은 그 항목의 길이와 같다.
   - (ii) $\mathbb{R}$을 정렬할 수 있으면 (L)이 성립한다.

이 강의는 (L)을 증명하지 않는다. (L)이 쓰이는 정리에서는 그것을 가정으로 적는다.
:::

:::english
Let $(X, \mathcal{A}, P_0)$ be a probability space over an algebra of sets, and let $\mathcal{A}^{\mathbb{N}}$ be the set of sequences in $\mathcal{A}$. A sequence $(A_n) \in \mathcal{A}^{\mathbb{N}}$ with $E \subseteq \bigcup_n A_n$ is a **cover** of $E \subseteq X$, and $P_0^*(E)$ is the infimum of $\sum_n P_0(A_n)$ over all covers of $E$. Let $\mathscr{B}([0, 1))$ be the σ-algebra of Borel subsets of $[0, 1)$. Condition **(L)** says: there is a measure on $\mathscr{B}([0, 1))$ giving $[a, b)$ the value $b - a$ for all $0 \le a \le b \le 1$.

1. (Without assumptions) (i) $P_0^*$ satisfies (OM1), (OM2), (OM4), equals $P_0$ on $\mathcal{A}$, and $\mathcal{A} \subseteq \mathcal{M}(P_0^*)$. (ii) Two measures on $\sigma(\mathcal{A})$ which equal $P_0$ on $\mathcal{A}$ are equal. (iii) If $P$ is a measure on $\sigma(\mathcal{A})$ which equals $P_0$ on $\mathcal{A}$, then $P(E) \le P_0^*(E)$ for all $E \in \sigma(\mathcal{A})$.
2. If $\mathcal{A}^{\mathbb{N}}$ has a choice function, then $P_0^*$ is an outer measure and $\sigma(\mathcal{A}) \subseteq \mathcal{M}(P_0^*)$. The restriction of $P_0^*$ to $\sigma(\mathcal{A})$ is the only measure which equals $P_0$ on $\mathcal{A}$, and its total mass is $1$.
3. If $\mathbb{R}$ can be well-ordered and there is an injection from $\mathcal{A}$ to $\mathbb{R}$, then $\mathcal{A}^{\mathbb{N}}$ has a choice function. In particular, if $\mathbb{R}$ can be well-ordered, every probability on a countable algebra of sets extends to the generated σ-algebra.
4. (i) There is at most one measure as in (L). If (L) holds, it is denoted by $\lambda$; then $\lambda([0, 1)) = 1$, and on the algebra $\mathcal{I}$ of finite unions of intervals it equals the length. (ii) If $\mathbb{R}$ can be well-ordered, then (L) holds.

This course does not prove (L). Theorems that use (L) state it as an assumption.
:::

## 직관

지도에서 네모난 땅의 넓이만 아는 사람이 호수의 넓이를 재려 한다고 합시다. 네모 조각으로 호수를 덮고 그 넓이를 더하면 호수보다 작지 않은 수가 나옵니다. 조각을 잘게 해서 겹침과 남는 부분을 줄이면 더 나은 수가 나옵니다. 이렇게 얻는 수들의 하한이 $P_0^*$입니다.

문제는 호수가 무한히 많을 때입니다. 모든 호수를 한꺼번에 덮으려면 호수마다 알맞은 덮개를 하나씩 정해야 합니다. 알맞은 덮개가 있다는 것은 하한의 뜻에서 나오지만, 무한히 많은 호수에서 동시에 하나씩 고르는 규칙은 거기서 나오지 않습니다. 이 사이트는 선택 공리를 받아들이지 않으므로, 이 한 걸음을 가정으로 드러냅니다.

반대로 고를 것이 없는 일은 가정 없이 됩니다. 확장이 둘 있을 수 없다는 것이 그렇습니다. 그래서 (L)의 측도가 있기만 하면 그것이 무엇인지는 이미 정해져 있습니다.

## 증명

:::idea
$P_0^*$가 집합대수에서 $P_0$와 같다는 것은 확률의 덮기 성질이다. 집합대수의 원소로 덮개열을 자르면 두 쪽의 덮개열이 되므로 카라테오도리 조건이 성립한다. 가산 준가법은 집합마다 거의 가장 좋은 덮개열을 고른 뒤 한 줄로 늘어놓아 얻고, 이때 선택함수를 쓴다. (L)은 구간의 집합대수에 (2)와 (3)을 쓴 것이다.
:::

:::hint
(2)에서 $E_n$의 덮개열 가운데 합이 $P_0^*(E_n) + \varepsilon 2^{-n}$보다 작은 것 전체는 $\mathcal{A}^{\mathbb{N}}$의 공집합이 아닌 부분집합이다.
:::

:::hint
(3)에서 $\mathcal{A}$의 원소를 $\mathbb{N}$의 부분집합으로 바꾸면, 집합열은 $\mathbb{N}$의 부분집합의 열이다. 짝짓기 함수로 이것을 다시 $\mathbb{N}$의 부분집합 하나로 묶으라.
:::

:::hint
(4)의 (ii)에서 $\mathcal{I}$의 서로 다른 두 원소는 어떤 유리수를 하나만 갖는다.
:::

:::proof
**(1)** (i) (OM1), (OM2), (OM4)와 $\mathcal{A}$에서의 등식은 [[factor-map-and-entropy|인자 사상과 엔트로피]]의 (1)의 (i)이다. $A \in \mathcal{A}$, $T \subseteq X$이고 $(A_n)$이 $T$의 덮개열이라 하자. $(A_n \cap A)$는 $T \cap A$의, $(A_n - A)$는 $T - A$의 덮개열이므로
$$
\begin{aligned}
&P_0^*(T \cap A) + P_0^*(T - A) \\
&\quad \le \sum_{n=1}^{\infty} P_0(A_n \cap A) \\
&\qquad + \sum_{n=1}^{\infty} P_0(A_n - A) \\
&\quad = \sum_{n=1}^{\infty} P_0(A_n)
\end{aligned}
$$
이다. 덮개열에 걸친 하한을 취하면 [[caratheodory-measurable-sets|외측도와 카라테오도리 가측집합]]의 (1)의 (i)에 의해 $A \in \mathcal{M}(P_0^*)$이다.

(ii) $\mathcal{A}$는 π-계이고 $P(X) = P'(X) = 1$이므로 [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (3)이다.

(iii) $(A_n)$이 $E$의 덮개열이면 [[measure|측도와 측도공간]]의 (4)의 (i)에 의해 $P(E) \le \sum_n P(A_n) = \sum_n P_0(A_n)$이다. 하한을 취하면 된다.

**(2)** $c$가 $\mathcal{A}^{\mathbb{N}}$의 선택함수라 하자. $(E_n)$이 $X$의 집합열이고 $\varepsilon > 0$이라 하자. 자연수 $n$마다 $E_n$의 덮개열 $(A_k)$ 가운데 $\sum_k P_0(A_k) < P_0^*(E_n) + \varepsilon 2^{-n}$인 것 전체를 $\mathcal{C}_n$이라 하면, 하한의 뜻에서 $\mathcal{C}_n \ne \emptyset$이다. $c(\mathcal{C}_n)$의 $k$번째 항을 $A_{n,k}$로 쓰고, $m$번째 항이 $B_m = A_{\kappa_1(m), \kappa_2(m)}$인 집합열을 생각하자. $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다. $(B_m)$은 $\bigcup_n E_n$의 덮개열이고, [[nonnegative-double-series|0 이상인 이중급수의 합의 순서 바꾸기]]의 (2)에 의해
$$
\begin{aligned}
&P_0^*\Bigl( \bigcup_{n=1}^{\infty} E_n \Bigr) \le \sum_{m=1}^{\infty} P_0(B_m) \\
&\quad = \sum_{n=1}^{\infty} \sum_{k=1}^{\infty} P_0(A_{n,k}) \\
&\quad \le \sum_{n=1}^{\infty} P_0^*(E_n) + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 (OM3)이 성립하고, (1)의 (i)과 함께 $P_0^*$는 외측도이다.

[[caratheodory-measurable-sets|외측도와 카라테오도리 가측집합]]의 (2)에 의해 $\mathcal{M}(P_0^*)$는 σ-대수이고 그 위에서 $P_0^*$는 측도이다. (1)의 (i)에 의해 $\mathcal{A}$를 포함하므로 $\sigma(\mathcal{A})$를 포함한다. 줄인 측도는 $\mathcal{A}$에서 $P_0$와 같고, (1)의 (ii)에 의해 하나뿐이다. 전체의 측도는 $P_0(X) = 1$이다.

**(3)** [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (1)에 의해 $\mathbb{R}$에서 $\mathscr{P}(\mathbb{N})$으로의 단사가 있으므로 $\mathcal{A}$에서 $\mathscr{P}(\mathbb{N})$으로의 단사 $\iota$가 있다. $\pi$가 짝짓기 함수일 때 $(A_k) \in \mathcal{A}^{\mathbb{N}}$에
$$
\{\pi(k, l) : k \in \mathbb{N},\ l \in \iota(A_k)\} \subseteq \mathbb{N}
$$
을 짝짓자. $\pi$가 전단사이므로 이 집합에서 모든 $\iota(A_k)$를, 따라서 모든 $A_k$를 되찾을 수 있다. 곧 이 함수 $\mathcal{A}^{\mathbb{N}} \to \mathscr{P}(\mathbb{N})$은 단사이고, 같은 항목의 (2)의 단사 $\mathscr{P}(\mathbb{N}) \to \mathbb{R}$과 합성하면 $\mathcal{A}^{\mathbb{N}}$에서 $\mathbb{R}$로의 단사를 얻는다. [[well-order-gives-choice-function|정렬할 수 있는 집합의 선택함수]]의 (3)에 의해 $\mathcal{A}^{\mathbb{N}}$에 선택함수가 있다.

$\mathcal{A}$가 가산이면 $\mathbb{N}$으로의 단사가 있고 $\mathbb{N} \subseteq \mathbb{R}$이므로 (2)를 쓸 수 있다.

**(4)** (i) $0 \le a \le b \le 1$인 $[a, b)$ 전체를 $\mathcal{P}$라 하자. 이런 두 집합의 교집합은 다시 이 꼴이므로 $\mathcal{P}$는 π-계이다. $\sigma(\mathcal{P}) = \mathscr{B}([0, 1))$임을 보이자. $[a, b)$가 보렐 집합이므로 $\subseteq$이다. 거꾸로 $B \cap [0, 1) \in \sigma(\mathcal{P})$인 $B \subseteq \mathbb{R}$ 전체는 $\mathbb{R}$ 위의 σ-대수이고, 실수 $c$에서 $\{x : x < c\} \cap [0, 1)$은 $\emptyset$이거나 $[0, \min\{c, 1\})$이므로 [[borel-sigma-algebra-on-reals|ℝ 의 보렐 σ-대수]]의 (3)의 (v)에 의해 모든 보렐 집합을 원소로 갖는다. 그러므로 $\supseteq$이다. (L)의 측도는 $[0, 1)$에서 $1$이므로 [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (3)에 의해 많아야 하나이다. $\mathcal{I}$의 원소는 서로소인 유한 개의 $[c_i, d_i)$의 합집합이고([[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 (1)의 (iii)) $\lambda$와 길이는 둘 다 $\sum_i (d_i - c_i)$이다.

(ii) 길이를 $\lambda_0$로 쓰면 그 항목의 (3)에 의해 $([0, 1), \mathcal{I}, \lambda_0)$는 집합대수 확률공간이다. $(r_k)$를 [[rationals-are-countable|유리수는 가산이다]]의 (5)의 열거라 하고 $A \in \mathcal{I}$에 $\{k \in \mathbb{N} : r_k \in A\}$를 짝짓자. $A, B \in \mathcal{I}$이고 $A \ne B$이면 $A - B$와 $B - A$ 가운데 하나는 공집합이 아닌 $\mathcal{I}$의 원소이므로 $a < b$인 $[a, b)$를 포함하고(그 항목의 (1)의 (iv)), 거기에 유리수가 있다. 그래서 이 함수는 $\mathscr{P}(\mathbb{N})$으로의 단사이고, $\mathscr{P}(\mathbb{N})$에서 $\mathbb{R}$로의 단사와 합성하면 $\mathcal{I}$에서 $\mathbb{R}$로의 단사가 된다. $\mathbb{R}$을 정렬할 수 있으면 (3)과 (2)에 의해 $\lambda_0$는 $\sigma(\mathcal{I})$ 위의 측도로 확장된다. $\mathcal{P} \subseteq \mathcal{I} \subseteq \mathscr{B}([0, 1))$이므로 $\sigma(\mathcal{I}) = \mathscr{B}([0, 1))$이고, 확장한 측도는 $[a, b)$에서 $b - a$이다.
:::

## 예시와 반례

:::example[네 점 위의 작은 집합대수]
$X = \{1, 2, 3, 4\}$, $\mathcal{A} = \{\emptyset, \{1, 2\}, \{3, 4\}, X\}$이고 $P_0(\{1, 2\}) = P_0(\{3, 4\}) = 1/2$이라 합시다. $\{1\}$을 덮으려면 $\{1, 2\}$를 써야 하므로 $P_0^*(\{1\}) = 1/2$이고, $P_0^*(\{2\}) = 1/2$입니다. $E$가 $1$과 $2$ 가운데 하나만 가지면, $T = \{1, 2\}$를 $E$로 자를 때 $1/2 + 1/2 \ne 1/2$이므로 $E$는 카라테오도리 가측집합이 아닙니다. $3$과 $4$ 가운데 하나만 가져도 같습니다. 남는 것은 $\mathcal{A}$의 원소뿐이므로 $\mathcal{M}(P_0^*) = \mathcal{A}$입니다. $\mathcal{A}$의 정보만으로 $\{1\}$에 확률을 주는 방법은 하나로 정해지지 않습니다.
:::

:::counterexample[유한 가법이기만 해서 확장되지 않는 함수]
$\mathbb{N}$의 부분집합 가운데 자신이나 여집합이 유한집합인 것 전체를 $\mathcal{A}$라 하고, 유한집합이면 $\nu(A) = 0$, 여집합이 유한집합이면 $\nu(A) = 1$이라 합시다. $\nu$는 서로소인 두 원소에서 더해지고 $\nu(\mathbb{N}) = 1$입니다. 그런데 $\sigma(\mathcal{A})$로 확장한 측도가 있다면 $1 = \nu(\mathbb{N}) = \sum_{n=1}^{\infty} \nu(\{n\}) = 0$이 됩니다. $\nu$는 집합대수 위의 확률이 아니므로 이 항목의 가정에 들지 않습니다.
:::

## 확인 질문

:::check[(L)이 성립할 때 단위구간의 가산 부분집합의 측도 $\lambda$는 얼마인가?]
$0$입니다. 여기서 단위구간은 $[0, 1)$이고 가산집합은 보렐 집합입니다. $0 \le x < 1$이고 $h > 0$, $x + h \le 1$이면 $\lambda(\{x\}) \le \lambda([x, x + h)) = h$이므로 한 점의 측도가 $0$입니다. 가산집합은 한 점 집합들의 합집합이므로 가산 준가법으로 $0$을 얻습니다.
:::

:::check[$\mathcal{A}$가 유한집합이면 확장에 어떤 가정이 필요한가?]
아무 가정도 필요하지 않습니다. 유한 개의 집합으로 된 집합대수는 이미 σ-대수이므로 $P_0$ 자신이 측도입니다. 가정은 생성한 σ-대수가 $\mathcal{A}$보다 커질 때 쓰입니다.
:::
