---
title: 데데킨트 정역
title_en: Dedekind Domains
aliases: [데데킨트 환, Dedekind domain, Dedekind ring]
kind: definition
field: ring-theory
msc: ["13F05", "11R04"]
level: undergrad
summary: 극대 조건을 갖고 정수적으로 닫혀 있으며 0 이 아닌 소 아이디얼이 모두 극대인 정역을 데데킨트 정역이라 한다. 극대 조건을 갖는 정역이 데데킨트 정역인 것은 0 이 아닌 소 아이디얼마다 그곳에서의 분수환이 이산 값매김환인 것과 같다.
requires: [field, integral-domain, ideal, maximal-and-prime-ideals, principal-ideal-domain, euclidean-domain, maximal-condition-on-submodules, ring-of-fractions, ideals-of-a-ring-of-fractions, local-ring, integrally-closed-domain, krull-dimension, euclidean-domain-is-a-pid, discrete-valuation-ring, characterizations-of-discrete-valuation-rings]
sources:
  - ref: stacks-project-algebra
    loc: "절 Factorization, Definition 034W, algebra.tex:29655–29663; Lemma 0AUQ, algebra.tex:29665–29676; Lemma 034X, algebra.tex:29703–29766"
    checked: original
    note: "출처는 {0} 이 아닌 아이디얼마다 소 아이디얼의 곱으로 하나로 분해되는 정역을 데데킨트 정역이라 정하고, Lemma 034X 에서 이것이 (2) 극대 조건(출처의 말로는 Noetherian)을 갖고 {0} 이 아닌 극대 아이디얼에서의 분수환이 이산 값매김환인 것, (3) 극대 조건을 갖는 정규 정역이고 차원이 1 이하인 것과 같음을 보인다. 이 항목은 (3)에 해당하는 조건을 정의로 삼았고, (1)과 (4)가 (2)와 (3)이 같다는 것이다. 출처의 정의에서 이 항목의 정의가 나온다는 것은 다루지 않는다. (2)의 주 아이디얼 정역은 Lemma 0AUQ 에 해당한다. 출처는 원소의 소인수분해에서 아이디얼의 분해를 얻고, 이 항목은 정의의 세 조건을 확인한다."
  - ref: mathlib4-commutative-algebra
    loc: "IsLocalization.AtPrime.isDiscreteValuationRing_of_dedekind_domain, Mathlib/RingTheory/DedekindDomain/Dvr.lean:114–123; isDedekindDomain_iff_isDiscreteValuationRing_atPrime, Mathlib/RingTheory/DedekindDomain/Dvr.lean:131–161; IsLocalization.isDedekindDomain, Mathlib/RingTheory/DedekindDomain/Dvr.lean:66–86"
    checked: original
    note: "(1)이 둘째 정리이고 첫째 정리는 그 한쪽 방향이며 (3)이 셋째 정리이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]], 정수적으로 닫힌 정역은 [[integrally-closed-domain|정수적으로 닫힌 정역]], 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]], $D_P$는 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것이다.

**정의.** [[integral-domain|정역]] $D$가 **데데킨트 정역**(Dedekind domain)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- $D$가 극대 조건을 갖는다.
- $D$가 정수적으로 닫힌 정역이다.
- $\{0\}$이 아닌 $D$의 모든 소 아이디얼이 극대 아이디얼이다.

[[field|체]]도 이 뜻의 데데킨트 정역이다.

다음이 성립한다.

1. (소 아이디얼마다 보기) $D$가 극대 조건을 갖는 정역이면, $D$가 데데킨트 정역인 것은 정확히 $\{0\}$이 아닌 $D$의 모든 소 아이디얼 $P$에서 $D_P$가 [[discrete-valuation-ring|이산 값매김환]]일 때이다.
2. (예) 체와, 극대 조건을 갖는 [[principal-ideal-domain|주 아이디얼 정역]]은 데데킨트 정역이다. 따라서 [[euclidean-domain|유클리드 정역]]과 이산 값매김환은 데데킨트 정역이고, 특히 $\mathbb{Z}$와, 체 $k$ 위의 $k[X]$가 그렇다.
3. (분수환) $D$가 데데킨트 정역이고 $S$가 $0 \notin S$인 $D$의 곱셈에 닫힌 집합이면 $S^{-1}D$는 데데킨트 정역이다.
4. (크룰 차원) $D$가 극대 조건을 갖는 정수적으로 닫힌 정역이면, $D$가 데데킨트 정역인 것은 정확히 $D$의 [[krull-dimension|크룰 차원]]이 유한하고 $\operatorname{kdim} D \le 1$일 때이다. 이때 $\operatorname{kdim} D = 0$인 것은 정확히 $D$가 체일 때이다.
:::

:::english
The maximal condition, integrally closed domains, prime and maximal ideals, and $D_P$ are those of the corresponding items.

**Definition.** An integral domain $D$ is a **Dedekind domain** exactly when the following three conditions all hold.

- $D$ satisfies the maximal condition.
- $D$ is an integrally closed domain.
- Every prime ideal of $D$ other than $\{0\}$ is a maximal ideal.

A field is also a Dedekind domain in this sense.

The following hold.

1. (Prime by prime) If $D$ is an integral domain satisfying the maximal condition, then $D$ is a Dedekind domain exactly when $D_P$ is a discrete valuation ring for every prime ideal $P$ of $D$ other than $\{0\}$.
2. (Examples) Fields, and principal ideal domains satisfying the maximal condition, are Dedekind domains. Hence Euclidean domains and discrete valuation rings are Dedekind domains; in particular $\mathbb{Z}$ is, and so is $k[X]$ for a field $k$.
3. (Rings of fractions) If $D$ is a Dedekind domain and $S$ is a multiplicative subset of $D$ with $0 \notin S$, then $S^{-1}D$ is a Dedekind domain.
4. (Krull dimension) If $D$ is an integrally closed domain satisfying the maximal condition, then $D$ is a Dedekind domain exactly when the Krull dimension of $D$ is finite and $\operatorname{kdim} D \le 1$. In that case $\operatorname{kdim} D = 0$ exactly when $D$ is a field.
:::

## 직관

세 조건은 각각 다른 병을 막습니다. 극대 조건은 나누는 일이 끝없이 이어지는 것을 막습니다. $\{0\}$이 아닌 소 아이디얼이 극대라는 조건은 소 아이디얼 사이의 포함관계를 없애서, 서로 다른 소 아이디얼이 서로 간섭하지 않게 합니다. 정수적으로 닫혔다는 조건은 분수체 안에 마땅히 들어 있어야 할 원소가 빠진 것을 막습니다.

(1)은 이 세 조건을 한마디로 줄입니다. 소 아이디얼 하나의 둘레만 보면 언제나 이산 값매김환, 곧 지수 하나로 모든 것이 정해지는 환입니다. 데데킨트 정역 전체는 이런 단순한 환들을 소 아이디얼마다 하나씩 붙여 놓은 것입니다.

도형으로는 특이점이 없는 곡선이고, 수로는 수체의 정수환입니다. 두 이야기가 한 정의 안에 들어옵니다.

:::remark[(1)–(4)의 증명]
**1.** $D$가 데데킨트 정역이고 $P$가 $\{0\}$이 아닌 소 아이디얼이라 하자. $D_P$는 극대 아이디얼이 $PD_P$인 [[local-ring|국소환]]이고((4)), 극대 조건을 갖는 정역이며([[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (7)의 (i), 분수환의 (6)), 정수적으로 닫힌 정역의 (4)에 의해 정수적으로 닫혀 있다. $P \ne \{0\}$이므로 $PD_P \ne \{0\}$이고, 따라서 $D_P$는 체가 아니다. $D_P$의 소 아이디얼은 $J \subseteq P$인 $D$의 소 아이디얼 $J$에 대한 $JD_P$이다(분수환의 아이디얼과 소 아이디얼의 (3)의 (iii)). $J \ne \{0\}$이면 $J$는 극대이므로 $J = P$이다. 곧 $D_P$의 소 아이디얼은 $\{0\}$과 $PD_P$뿐이다. [[characterizations-of-discrete-valuation-rings|이산 값매김환의 특징짓기]]의 (라)에 의해 $D_P$는 이산 값매김환이다.

거꾸로 $\{0\}$이 아닌 모든 소 아이디얼 $P$에서 $D_P$가 이산 값매김환이라 하자. $P$가 $\{0\}$이 아닌 소 아이디얼이면 극대 조건을 갖는 가군과 환의 (4)에 의해 $P \subseteq M$인 극대 아이디얼 $M$이 있다. $M \ne \{0\}$이므로 $D_M$은 이산 값매김환이고, $PD_M$은 $\{0\}$이 아닌 소 아이디얼이다. 이산 값매김환의 (4)의 (iii)에 의해 $PD_M = MD_M$이고, 분수환의 아이디얼과 소 아이디얼의 (3)의 (ii)에 의해 $P = M$이다. 곧 $P$는 극대이다. 정수적으로 닫혔다는 것은 정수적으로 닫힌 정역의 (5)에 의해 극대 아이디얼 $M$마다 $D_M$에서 확인하면 된다. $M \ne \{0\}$이면 $D_M$은 이산 값매김환이고 따라서 주 아이디얼 정역이므로 같은 항목의 (3)에 의해 정수적으로 닫혀 있다. $M = \{0\}$이면 $D$가 체이고 같은 항목의 (2)에 의한 것이다.

**2.** 체는 극대 조건을 갖고(극대 조건을 갖는 가군과 환의 (3)의 (ii)) 정수적으로 닫혀 있으며((2)) 소 아이디얼이 $\{0\}$뿐이다. $D$가 극대 조건을 갖는 주 아이디얼 정역이면 정수적으로 닫힌 정역의 (3)에 의해 정수적으로 닫혀 있고, 크룰 차원의 (2)의 (iii)에 의해 $\{0\}$이 아닌 소 아이디얼은 극대이다. 유클리드 정역은 주 아이디얼 정역이고 극대 조건을 가지며([[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역]], 극대 조건을 갖는 가군과 환의 (3)의 (ii)), 이산 값매김환은 이산 값매김환의 (4)의 (ii)에 의해 유클리드 정역이다.

**3.** $S^{-1}D$는 극대 조건을 갖는 정역이고 정수적으로 닫혀 있다((1)에서 쓴 항목들). $Q$가 $\{0\}$이 아닌 $S^{-1}D$의 소 아이디얼이라 하자. $Q \subseteq Q'$인 극대 아이디얼 $Q'$이 있다. 분수환의 아이디얼과 소 아이디얼의 (3)의 (ii)에 의해 $Q$, $Q'$은 $P \subseteq P'$인 $D$의 소 [[ideal|아이디얼]] $P$, $P'$에서 온다. $P \ne \{0\}$이므로 $P$는 극대이고 $P = P'$이다. 따라서 $Q = Q'$은 극대이다.

**4.** $D$가 데데킨트 정역이면 길이가 $2$인 소 아이디얼의 사슬은 없다. 둘째 항이 $\{0\}$이 아니어서 극대이기 때문이다. $\{0\}$은 소 아이디얼이므로 $\operatorname{kdim} D$는 $0$이나 $1$이다. 거꾸로 $\operatorname{kdim} D \le 1$이고 $P$가 $\{0\}$이 아닌 소 아이디얼이면, $P \subseteq M$인 극대 아이디얼 $M$에 대하여 $P \ne M$일 때 $\{0\}, P, M$이 길이 $2$인 사슬이 되므로 $P = M$이다. 마지막 문장은 크룰 차원의 (3)의 (iii)이다.
:::

## 예시와 반례

:::example[이차 수체의 정수환]
$\iota(\mathbb{Z})[\sqrt{-5}]$는 $2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$이라는 두 분해 때문에 유일 인수분해 정역이 아니지만 데데킨트 정역입니다. 이차 수체 $\iota(\mathbb{Q})(\sqrt{-5})$의 정수환이기 때문입니다. 그래서 데데킨트 정역은 주 아이디얼 정역보다 넓은 말입니다.
:::

:::counterexample[정수적으로 닫혀 있지만 소 아이디얼이 겹치는 환]
$k$가 체일 때 $k[X, Y]$는 극대 조건을 갖고 정수적으로 닫혀 있습니다. 그러나 $(X)$는 $\{0\}$이 아닌 소 아이디얼이면서 $(X, Y)$에 진하게 포함됩니다. 셋째 조건만 깨집니다. $\mathbb{Z}[X]$도 마찬가지입니다.
:::

:::counterexample[정수적으로 닫혀 있지 않은 환]
$1$차 계수가 $0$인 $k[X]$의 원소 전체 $C$는 극대 조건을 갖고 $\{0\}$이 아닌 소 아이디얼이 모두 극대이지만, $X = \frac{X^3}{X^2}$이 $T^2 - X^2$의 근이어서 정수적으로 닫혀 있지 않습니다. 둘째 조건만 깨집니다. 상수항이 $0$인 원소 전체인 소 아이디얼에서의 분수환이 이산 값매김환이 아닙니다.
:::

## 확인 질문

:::check[데데킨트 정역의 서로 다른 두 소 아이디얼은 언제 서로소인가?]
둘 다 $\{0\}$이 아니면 언제나 서로소입니다. 둘 다 극대이고 서로 다른 극대 아이디얼의 합은 환 전체이기 때문입니다. 하나가 $\{0\}$이면 합이 다른 하나와 같으므로 서로소가 아닙니다.
:::

:::check[(1)에서 P = {0} 을 뺀 까닭은 무엇인가?]
$P = \{0\}$이면 $D_P$는 분수체입니다. 체는 이산 값매김환이 아니므로 $\{0\}$까지 넣으면 어떤 정역도 조건을 만족하지 못합니다.
:::
