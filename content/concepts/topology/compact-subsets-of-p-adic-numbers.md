---
title: p진수체의 콤팩트 집합
title_en: Compact Subsets of the p-adic Numbers
aliases: [p진수체의 하이네–보렐 정리, p진수체는 국소적으로 콤팩트하다, 유계인 p진수열의 수렴하는 부분수열, compact subsets of the p-adic numbers]
kind: theorem
field: topology
msc: ["54D30", "54D45", "11S99"]
level: undergrad
summary: p진수체의 부분집합은 닫혀 있고 유계일 때, 그리고 그때에만 콤팩트하다. p진수체 전체는 콤팩트하지 않지만 모든 점이 얼마든지 작은 콤팩트하고 열린 근방을 갖는다. 유계인 수열은 수렴하는 부분수열을 갖고, 콤팩트 집합 위의 연속 실함수는 최댓값과 최솟값을 갖는다.
requires: [prime-number, open-ball, open-set-in-metric-space, neighborhood, closed-set, compact-space, closed-subset-of-compact, compact-metric-closed-and-bounded, bounded-sequence-in-metric-space, compact-metric-space-sequences, extreme-value-theorem-for-compact-spaces, upper-bound-and-supremum, sequence-in-a-space, absolute-value-on-a-field, continuity-of-field-operations, p-adic-numbers, p-adic-integers, topology-of-p-adic-numbers, compactness-of-p-adic-integers]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "15.1절 Finite Residue Field Case, Definition 15.1.5, Corollary 15.1.6 과 증명, Remark 15.1.7 (p.159)"
    checked: original
    note: "Corollary 15.1.6 은 점 x 가 콤팩트 집합 x + O 안에 근방을 갖는다는 것으로 이 체가 국소 콤팩트임을 보인다. 이 집합은 (3)의 식에서 n 을 0 으로 바꾼 것이고, (3)의 n 은 자연수이다. 출처의 정의 15.1.5 는 한 점마다 근방을 품는 콤팩트 집합이 하나 있으면 된다는 것이다. (3)은 근방마다 그 안에 콤팩트하고 열린 근방이 있다고 하므로 더 많은 것을 말한다. Remark 15.1.7 은 거꾸로 국소 콤팩트이면 완비이고 잉여류체가 유한하며 값이 띄엄띄엄 있다는 것이고, 이 항목은 다루지 않는다."
  - ref: semmes-p-adic-numbers
    loc: "p.7, 식 (44) 뒤의 둘째 문단의 마지막 문장과 셋째 문단의 첫 두 문장"
    checked: original
    note: "출처는 cell(닫힌 공)이 콤팩트하므로 p진수체의 닫혀 있고 유계인 부분집합이 콤팩트하다고 적는다. (1)의 (ii)의 한 방향이다. 이어서 cell 위의 연속 실함수를 다루는데, 거기서 쓰는 것은 최대·최소가 아니라 고른 연속이다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Problems 절의 문제 [ℤ_p is compact], tex/calculus/p-adic.tex:674–678"
    checked: original
    note: "문제의 앞부분이 p진수체가 콤팩트하지 않다는 (2)이다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/ProperSpace.lean:67 (ProperSpace)"
    checked: original
    note: "p진수체의 닫힌 공이 모두 콤팩트하다는 것이다. (1)의 (ii)의 증명이 쓰는 것과 같은 내용이다. 출처는 p진 정수환의 콤팩트성에서 국소 콤팩트성을 거쳐 이것을 얻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$에는 $p$진 절댓값이 정하는 거리와 거리위상을 주고([[p-adic-numbers|p진수체]]의 (2)), $a + p^n\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]]의 것이다. 콤팩트 부분집합은 [[compact-space|열린 덮개와 콤팩트 공간]], 거리공간의 유계는 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]], 유계인 수열은 [[bounded-sequence-in-metric-space|거리공간의 유계인 수열]]의 것이다. 아래에서 $A \subseteq \mathbb{Q}_p$이다.

1. (콤팩트 집합의 판정)
   - (i) $A$가 유계인 것은 정확히 $A \subseteq p^{-k}\widehat{\mathbb{Z}}_p$인 자연수 $k$가 있을 때이다.
   - (ii) $A$가 $\mathbb{Q}_p$의 콤팩트 부분집합인 것은 정확히 $A$가 닫힌집합이고 유계일 때이다. $A = \emptyset$이어도 그렇다.
2. (전체 공간) $\mathbb{Q}_p$는 콤팩트가 아니다.
3. (작은 콤팩트 근방) $x \in \mathbb{Q}_p$이고 $U$가 $x$의 [[neighborhood|근방]]이면, $x + p^n\widehat{\mathbb{Z}}_p \subseteq U$인 자연수 $n$이 있다. $x + p^n\widehat{\mathbb{Z}}_p$는 $x$의 근방이면서 $\mathbb{Q}_p$의 콤팩트 부분집합이다.
4. (유계인 수열) $\mathbb{Q}_p$의 유계인 수열은 $\mathbb{Q}_p$의 점으로 수렴하는 부분수열을 갖는다. 모든 항이 닫힌집합 $A$에 속하는 유계인 수열은 $A$의 점으로 수렴하는 부분수열을 갖는다. 특히 $\widehat{\mathbb{Z}}_p$의 모든 수열은 $\widehat{\mathbb{Z}}_p$의 점으로 수렴하는 부분수열을 갖는다.
5. (연속 실함수) $A$가 공집합이 아닌 콤팩트 부분집합이고 $f : A \to \mathbb{R}$가 연속이면, $f$의 값의 집합은 유계이고 $f$는 $A$에서 최댓값과 최솟값을 갖는다. 특히 $A = \widehat{\mathbb{Z}}_p$이면 그렇다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$ carries the metric given by the $p$-adic absolute value and its metric topology, and the sets $a + p^n\widehat{\mathbb{Z}}_p$ are as before. Compact subsets, bounded subsets of a metric space and bounded sequences have their usual meaning. Below $A \subseteq \mathbb{Q}_p$.

1. (Criterion for compactness)
   - (i) $A$ is bounded if and only if there is a positive integer $k$ with $A \subseteq p^{-k}\widehat{\mathbb{Z}}_p$.
   - (ii) $A$ is a compact subset of $\mathbb{Q}_p$ if and only if $A$ is closed and bounded. This includes the case $A = \emptyset$.
2. (The whole space) $\mathbb{Q}_p$ is not compact.
3. (Small compact neighborhoods) If $x \in \mathbb{Q}_p$ and $U$ is a neighborhood of $x$, then there is a positive integer $n$ with $x + p^n\widehat{\mathbb{Z}}_p \subseteq U$. The set $x + p^n\widehat{\mathbb{Z}}_p$ is both a neighborhood of $x$ and a compact subset of $\mathbb{Q}_p$.
4. (Bounded sequences) Every bounded sequence in $\mathbb{Q}_p$ has a subsequence converging to a point of $\mathbb{Q}_p$. A bounded sequence all of whose terms belong to a closed set $A$ has a subsequence converging to a point of $A$. In particular every sequence in $\widehat{\mathbb{Z}}_p$ has a subsequence converging to a point of $\widehat{\mathbb{Z}}_p$.
5. (Continuous real-valued functions) If $A$ is a nonempty compact subset and $f : A \to \mathbb{R}$ is continuous, then the set of values of $f$ is bounded and $f$ attains a maximum and a minimum on $A$. In particular this holds for $A = \widehat{\mathbb{Z}}_p$.
:::

## 직관

실수에서 콤팩트 집합은 닫혀 있고 유계인 집합이었습니다. $p$진수체에서도 판정은 글자까지 같습니다. 유계라는 말이 "$p$를 몇 번 곱하면 모두 $p$진 정수가 된다"로 바뀔 뿐입니다. 분모에 있는 $p$의 개수에 한도가 있으면 유계이고, 한도가 없으면 유계가 아닙니다.

거리공간에서 늘 이런 판정이 되는 것은 아닙니다. 이산 거리를 준 무한집합은 닫혀 있고 유계이지만 콤팩트하지 않습니다. $p$진수체에서 판정이 되는 까닭은 큰 공 하나하나가 이미 콤팩트하기 때문입니다. 유계인 집합은 그런 공 하나에 들어가고, 콤팩트 집합 안의 닫힌집합은 콤팩트합니다.

실수와 다른 점은 (3)에 있습니다. 실수의 점은 콤팩트한 근방을 갖지 못합니다. 이 사이트에서 근방은 열린집합이고, $\mathbb{R}$에서 공집합이 아니면서 열려 있고 콤팩트한 집합은 없습니다. $p$진수체에서는 작은 공 자체가 열려 있으면서 콤팩트합니다.

## 증명

:::idea
유계인 집합을 $p^{-k}\widehat{\mathbb{Z}}_p$라는 콤팩트한 공 하나에 넣습니다. 나머지는 콤팩트 거리공간에 관한 일반 정리를 이 공에 쓰는 것입니다.
:::

:::hint
$A \subseteq B(0, r)$이면 $r \le p^k$인 $k$를 찾아 봅시다.
:::

:::hint
(2)에서는 $|p^{-k}|_p = p^k$이 끝없이 커진다는 것을 봅니다.
:::

:::proof
**(1).** (i) $A$가 유계라 하자. [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (1)의 (ii)에 의해 $A \subseteq B(0, r)$인 양의 실수 $r$이 있다. [[continuity-of-field-operations|절댓값과 극한]]의 (5)와 (1)에 의해 $k$번째 항이 $|p^k|_p = p^{-k}$인 실수열은 $0$으로 수렴하므로 $p^{-k} < 1/r$, 곧 $r < p^k$인 자연수 $k$가 있다. 그러면 $A \subseteq C(0, p^k) = p^{-k}\widehat{\mathbb{Z}}_p$이다([[p-adic-integers|p진 정수환]]의 (3)의 (i)). 거꾸로 $p^{-k}\widehat{\mathbb{Z}}_p = C(0, p^k)$은 유계이고 유계인 집합의 부분집합은 유계이다([[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (1)의 (iv)와 (i)).

(ii) 콤팩트 부분집합이 닫혀 있고 유계라는 것은 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)이다. 거꾸로 $A$가 닫힌집합이고 유계이면 (i)에 의해 $A \subseteq p^{-k}\widehat{\mathbb{Z}}_p$인 자연수 $k$가 있다. $p^{-k}\widehat{\mathbb{Z}}_p$는 콤팩트 부분집합이므로([[compactness-of-p-adic-integers|p진 정수환의 콤팩트성]]의 (2)) [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $A$도 콤팩트 부분집합이다.

**(2).** 모든 자연수 $k$에서 $p^{-(k+1)} \notin p^{-k}\widehat{\mathbb{Z}}_p$이다. $|p^{-(k+1)}|_p = p^{k+1} > p^k$이기 때문이다. 따라서 (1)의 (i)에 의해 $\mathbb{Q}_p$는 유계가 아니고, (1)의 (ii)에 의해 콤팩트가 아니다.

**(3).** 첫 문장은 [[topology-of-p-adic-numbers|p진수체의 위상]]의 (3)의 (i)이다. $x + p^n\widehat{\mathbb{Z}}_p$는 $x$를 원소로 갖고 열린집합이며(같은 항목의 (3)의 (ii)), 콤팩트 부분집합이다([[compactness-of-p-adic-integers|p진 정수환의 콤팩트성]]의 (2)).

**(4).** 수열이 유계이면 그 값의 집합이 유계이므로, (1)의 (i)에 의해 모든 항이 어떤 $p^{-k}\widehat{\mathbb{Z}}_p$에 속한다. $A$가 닫힌집합이고 모든 항이 $A$에 속하면 모든 항이 $K = A \cap p^{-k}\widehat{\mathbb{Z}}_p$에 속하고, $K$는 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트 부분집합이다. [[compact-metric-space-sequences|콤팩트 거리공간의 수열은 수렴하는 부분수열을 갖는다]]의 (3)에 의해 $K$의 점으로 수렴하는 부분수열이 있다. $A = \mathbb{Q}_p$로 두면 첫 문장이다. $\widehat{\mathbb{Z}}_p$는 닫힌집합이고([[p-adic-integers|p진 정수환]]의 (7)의 (i)) 유계이므로 그 수열은 모두 유계이고, $A = \widehat{\mathbb{Z}}_p$로 두면 마지막 문장이다.

**(5).** 부분공간 위상을 준 $A$는 공집합이 아닌 콤팩트 공간이다. [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)를 쓴다. $\widehat{\mathbb{Z}}_p$는 [[compactness-of-p-adic-integers|p진 정수환의 콤팩트성]]의 (1)에 의해 이런 집합이다.
:::

## 예시와 반례

:::example[p의 거듭제곱과 0 을 모은 집합]
$A = \{0\} \cup \{p^k : k \in \mathbb{N}\}$은 콤팩트합니다. $A \subseteq \widehat{\mathbb{Z}}_p$이므로 유계입니다. $A$에 속하지 않는 $x$에서 $p$의 지수가 $m$이면, $|x - y|_p < p^{-m}$인 $y \in A$는 $|y|_p = p^{-m}$이어야 하므로 $p^m$뿐입니다($m \ge 1$이 아니면 그런 $y$가 없습니다). $x \ne p^m$이므로 $x$를 중심으로 하는 충분히 작은 공은 $A$와 만나지 않습니다. 따라서 $A$는 닫혀 있습니다. 여기서 $0$을 빼면 유계이지만 닫혀 있지 않고, 콤팩트하지 않습니다.
:::

:::example[수렴하지 않지만 유계인 수열]
$n$번째 항이 $(-1)^n + p^n$인 수열은 모든 항이 정수이므로 유계입니다. $p \ne 2$이면 $1$과 $-1$의 거리가 $1$이므로 이 수열은 수렴하지 않습니다. (4)가 말하는 부분수열은 짝수 번째 항을 모으면 얻습니다. 그 극한은 $1$입니다. $p = 2$일 때도 $1$과 $-1$의 거리는 $1/2$이므로 마찬가지입니다.
:::

:::counterexample[유계이지만 닫혀 있지 않은 자연수 전체의 집합]
$\mathbb{Q}_p$에서 자연수 전체의 집합 $\mathbb{N}$은 유계입니다. 모든 자연수의 $p$진 절댓값이 $1$ 이하입니다. 그러나 $\mathbb{N}$은 $\widehat{\mathbb{Z}}_p$에서 조밀하고 $0$은 자연수가 아니므로 닫혀 있지 않고, 콤팩트하지 않습니다. 보통 거리를 준 $\mathbb{R}$에서 $\mathbb{N}$은 닫혀 있지만 유계가 아니어서 콤팩트하지 않습니다. 결론은 같지만 어긋나는 조건이 서로 바뀝니다.
:::

:::counterexample[거꾸로 된 절댓값의 최댓값]
(5)에서 콤팩트라는 가정을 빼면 결론이 깨질 수 있습니다. $A = \widehat{\mathbb{Z}}_p - \{0\}$에서 $f(x) = \dfrac{1}{|x|_p}$로 정하면 $f$는 연속이지만 $f(p^k) = p^k$이므로 유계가 아닙니다. $\widehat{\mathbb{Z}}_p$ 전체에서 정의되는 $|x|_p$는 최댓값 $1$과 최솟값 $0$을 갖습니다.
:::

## 확인 질문

:::check[$\mathbb{Q}_p - \widehat{\mathbb{Z}}_p$ 는 닫힌집합인가? 콤팩트한가?]
닫힌집합이지만 콤팩트하지 않습니다. $\widehat{\mathbb{Z}}_p$가 열린집합이므로 그 여집합은 닫혀 있습니다. 그러나 $p^{-k}$($k \ge 1$)을 모두 원소로 가지므로 유계가 아닙니다.
:::

:::check[$\widehat{\mathbb{Z}}_p$ 에서 연속인 실함수 $f$ 가 어디서나 양수이면, 모든 $x$ 에서 $f(x) \ge c$ 인 양수 $c$ 가 있을까?]
있습니다. (5)에 의해 $f$는 어떤 $x_0 \in \widehat{\mathbb{Z}}_p$에서 최솟값을 갖고 $c = f(x_0) > 0$으로 두면 됩니다. $\widehat{\mathbb{Z}}_p$에서 $0$을 빼면 이 말은 거짓입니다. $f(x) = |x|_p$는 거기서 양수이지만 $f(p^k) = p^{-k}$은 얼마든지 작아집니다.
:::
