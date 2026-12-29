---
title: 준소 분해의 존재
title_en: Existence of Primary Decompositions
aliases: [라스커–뇌터 정리, 아이디얼의 준소 분해, 교기약 아이디얼, Lasker–Noether theorem, primary decomposition of an ideal, irreducible ideal]
kind: theorem
field: ring-theory
msc: ["13E05", "13A15"]
level: undergrad
summary: "극대 조건을 갖는 환의 진아이디얼은 유한 개의 준소 아이디얼의 교집합이다. 더 작은 두 조각의 교집합으로 나뉘지 않는 교기약 아이디얼의 교집합으로 먼저 쓰고, 교기약 아이디얼이 준소임을 보인 뒤, 근기가 같은 것을 묶고 남는 것을 뺀다."
requires: [set, set-operations, well-ordering-principle, proof-by-contradiction, ring, ideal, finite-products-in-a-commutative-ring, maximal-and-prime-ideals, product-of-finitely-many-ideals, radical-of-an-ideal, prime-number, maximal-condition-on-submodules, minimal-prime-ideals, primary-ideal]
proof: full
sources:
  - ref: stevens-early-proofs-nullstellensatz
    loc: "6절 'Proofs using primary decomposition', 21쪽 첫 문단"
    checked: original
    note: "출처는 모든 아이디얼이 군더더기 없는 준소 분해를 갖는다는 것을 Lasker–Noether Theorem 이라 부르고, 증명은 판데르바르던의 Algebra II 15장을 가리킨다. 이 항목의 증명은 아래 출처와 같은 줄거리이다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Lasker.lean:90 (exists_minimal_isPrimary_decomposition_of_isPrimary_decomposition), 100–107 (IsMinimalPrimaryDecomposition), 244–269 (InfIrred.isPrimary), 272–275 (isLasker)"
    checked: original
    note: "출처는 뇌터 가군의 부분가군에 대해 말하고, 이 항목은 환의 아이디얼만 다룬다. (1)은 isLasker 의 증명이 인용하는 exists_infIrred_decomposition 에, (3)의 준소 분해가 있다는 부분은 isLasker 에 해당한다. (2)는 InfIrred.isPrimary 이고 증명의 줄거리가 같다: (I : bⁿ) 꼴의 오름차순 열이 멈추는 n 에서 I 를 두 아이디얼의 교집합으로 쓴다. 출처는 멈춘 아이디얼 f(n) 과 I + bⁿR 을 쓰고, 이 항목은 I + aR 과 I + bⁿR 을 쓴다. '군더더기 없는'의 두 조건은 IsMinimalPrimaryDecomposition 의 distinct 와 minimal 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 소 아이디얼을 피하는 논법과 준소 분해의 진술, 예와 반례의 계산을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $I$가 $R$의 진[[ideal|아이디얼]]이라 하자. 준소 아이디얼은 [[primary-ideal|준소 아이디얼]]의 것, 근기는 [[radical-of-an-ideal|아이디얼의 근기]]의 것, 극소 소 아이디얼은 [[minimal-prime-ideals|극소 소 아이디얼]]의 것, 극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 것이다.

**정의.**
- $I$가 **교기약 아이디얼**(irreducible ideal)인 것은 정확히, $R$의 아이디얼 $J$, $K$에 대하여 $I = J \cap K$이면 언제나 $J = I$이거나 $K = I$일 때이다.
- 자연수 $r$과 $R$의 준소 아이디얼의 열 $Q_1, \dots, Q_r$이 $I = Q_1 \cap \cdots \cap Q_r$을 만족할 때 이 열을 $I$의 **준소 분해**(primary decomposition)라 하고, $r$을 그 길이라 한다.
- $I$의 준소 분해 $Q_1, \dots, Q_r$이 **군더더기 없는**(irredundant) 분해인 것은 정확히 다음 두 조건이 성립할 때이다. (가) $\operatorname{rad} Q_1, \dots, \operatorname{rad} Q_r$이 서로 다르다. (나) $r = 1$이거나, $r \ge 2$이고 모든 $i$에서 $Q_i$를 뺀 나머지 $r - 1$개의 교집합이 $Q_i$에 포함되지 않는다. (나)는 $Q_i$를 하나라도 빼면 교집합이 $I$가 아니라는 말이다.

$R$이 극대 조건을 갖는다고 하자. 다음이 성립한다.

1. $I$는 유한 개의 교기약 아이디얼의 교집합이다. 곧 자연수 $r$과 진아이디얼이고 교기약인 $I_1, \dots, I_r$이 있어 $I = I_1 \cap \cdots \cap I_r$이다.
2. $R$의 진아이디얼이 교기약이면 준소 아이디얼이다.
3. (라스커–뇌터 정리) $I$는 군더더기 없는 준소 분해를 갖는다.
4. (근기 아이디얼) $\operatorname{rad} I = I$이면, $I$ 위의 극소 소 아이디얼을 하나씩 늘어놓은 열은 $I$의 군더더기 없는 준소 분해이다.
:::

:::english
Let $R$ be a commutative ring with identity and $I$ a proper ideal of $R$.

**Definitions.**
- $I$ is an **irreducible ideal** if and only if, whenever $I = J \cap K$ for ideals $J$, $K$ of $R$, we have $J = I$ or $K = I$.
- A sequence $Q_1, \dots, Q_r$ of primary ideals of $R$, with $r$ a positive integer and $I = Q_1 \cap \cdots \cap Q_r$, is called a **primary decomposition** of $I$ of length $r$.
- A primary decomposition $Q_1, \dots, Q_r$ of $I$ is **irredundant** if and only if (a) $\operatorname{rad} Q_1, \dots, \operatorname{rad} Q_r$ are distinct, and (b) $r = 1$, or $r \ge 2$ and for every $i$ the intersection of the other $r - 1$ ideals is not contained in $Q_i$. Condition (b) says that the intersection is no longer $I$ if any one $Q_i$ is omitted.

Suppose $R$ has the maximal condition. The following hold.

1. $I$ is an intersection of finitely many irreducible ideals: there are a positive integer $r$ and proper irreducible ideals $I_1, \dots, I_r$ with $I = I_1 \cap \cdots \cap I_r$.
2. A proper irreducible ideal of $R$ is a primary ideal.
3. (Lasker–Noether theorem) $I$ has an irredundant primary decomposition.
4. (Radical ideals) If $\operatorname{rad} I = I$, then the minimal prime ideals over $I$, each listed once, form an irredundant primary decomposition of $I$.
:::

## 직관

$\mathbb{Z}$에서 $12 = 2^2 \cdot 3$이라는 분해를 아이디얼로 적으면 $12\mathbb{Z} = 4\mathbb{Z} \cap 3\mathbb{Z}$입니다. 원소의 곱 대신 아이디얼의 교집합을 쓰면 원소의 소인수분해가 되지 않는 환에서도 분해를 말할 수 있습니다. 소수의 거듭제곱의 자리에는 준소 아이디얼이 들어갑니다.

분해를 얻는 방법은 정수를 기약원으로 나누는 방법과 같습니다. 두 아이디얼의 교집합으로 나눌 수 있으면 나누고, 나뉜 조각을 또 나눕니다. 조각은 나눌수록 커지므로 극대 조건이 이 일을 끝내 줍니다. 더 나눌 수 없는 조각이 교기약 아이디얼입니다. 증명은 실제로 나누어 가는 대신, 나누어지지 않는 반례 가운데 극대인 것을 잡습니다.

더 나눌 수 없는 조각이 왜 준소인지가 핵심입니다. $ab \in I$이고 $a \notin I$라 합시다. $I$에 $a$를 넣어 넓힌 것과 $b^n$을 넣어 넓힌 것을 겹치면 어떻게 될까요? $n$이 충분히 크면 겹친 부분은 도로 $I$입니다. $I$는 더 나뉘지 않으므로 둘 가운데 하나는 넓어지지 않았어야 하고, $a$ 쪽은 넓어졌으므로 $b^n$이 이미 $I$에 들어 있었다는 결론이 나옵니다.

마지막으로 군더더기를 없앱니다. 근기가 같은 준소 아이디얼은 교집합을 하나로 묶어도 준소이고, 빼도 되는 것은 뺍니다. 증명에서는 길이가 가장 짧은 준소 분해를 잡으면 두 일이 한꺼번에 끝납니다.

이름이 비슷한 것이 하나 있습니다. 선형대수 강의에서 벡터공간을 일반화된 고유공간의 합으로 나누는 것도 준소 분해라고 부르지만, 그것은 공간을 더해서 만드는 분해이고 여기의 것은 아이디얼을 겹쳐서 만드는 분해입니다.

## 증명

:::idea
(1)은 극대인 반례를 잡는다. (2)는 $\{x : b^nx \in I\}$가 $n$에 관해 멈추는 것을 써서 $(I + aR) \cap (I + b^nR) = I$를 보인다. (3)은 길이가 가장 짧은 준소 분해를 잡는다.
:::

:::hint
교기약이 아닌 $I$를 $J \cap K$로 쓰면 $J$와 $K$는 $I$보다 크다.
:::

:::hint
$y = i + ra = j + sb^n$이면 $yb$는 $I$에 든다. 이것에서 $sb^{n+1}$이 어디에 드는지 보라.
:::

:::hint
길이가 가장 짧은 준소 분해에 근기가 같은 두 항이 있다면 무엇을 할 수 있는가?
:::

:::proof
**1.** 유한 개의 교기약인 진아이디얼의 교집합으로 쓸 수 없는 진아이디얼이 있다고 하고, 그런 것 가운데 극대인 $I$를 잡자. $I$ 자신은 교기약이 아니므로 $I = J \cap K$, $J \ne I$, $K \ne I$인 아이디얼 $J$, $K$가 있다. $I \subseteq J$, $I \subseteq K$이다. $J = R$이면 $I = K$가 되어 어긋나므로 $J$는 진아이디얼이고, 같은 까닭으로 $K$도 진아이디얼이다. $I$가 극대이므로 $J$와 $K$는 각각 유한 개의 교기약인 진아이디얼의 교집합이고, 두 표현을 합치면 $I$도 그렇다. 이것은 모순이다.

**2.** $I$가 교기약인 진아이디얼이고 $ab \in I$, $a \notin I$라 하자. 자연수 $n$마다 $C_n = \{x \in R : b^nx \in I\}$로 두면 $C_n$은 $R$의 아이디얼이고, $b^nx \in I$이면 $b^{n+1}x \in I$이므로 $C_n \subseteq C_{n+1}$이다. [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (2)에 의해 $C_n = C_{n+1}$인 자연수 $n$이 있다.

$(I + aR) \cap (I + b^nR) = I$임을 보인다. $I$는 왼쪽에 포함된다. $y$가 왼쪽에 속한다고 하고 $y = i + ra = j + sb^n$($i, j \in I$, $r, s \in R$)이라 하자. $yb = ib + rab \in I$이고 $yb = jb + sb^{n+1}$이므로 $sb^{n+1} \in I$이다. 곧 $s \in C_{n+1} = C_n$이므로 $sb^n \in I$이고 $y = j + sb^n \in I$이다.

$I$는 교기약이고 $a \notin I$이므로 $I + aR \ne I$이다. 따라서 $I + b^nR = I$이고 $b^n \in I$이다. 그러므로 $I$는 준소 아이디얼이다.

**3.** (1)과 (2)에 의해 $I$는 준소 분해를 갖는다. [[well-ordering-principle|정렬 원리]]에 의해 $I$의 준소 분해 가운데 길이 $r$이 가장 작은 것 $Q_1, \dots, Q_r$을 잡는다. $r = 1$이면 두 조건이 성립한다. $r \ge 2$라 하자. $i \ne j$이고 $\operatorname{rad} Q_i = \operatorname{rad} Q_j$이면, [[primary-ideal|준소 아이디얼]]의 (3)에 의해 $Q_i \cap Q_j$는 준소 아이디얼이므로 $Q_i$와 $Q_j$를 $Q_i \cap Q_j$ 하나로 바꾸어 길이 $r - 1$인 준소 분해를 얻고, 이것은 $r$을 고른 방법에 어긋난다. 어떤 $i$에서 나머지 $r - 1$개의 교집합이 $Q_i$에 포함되면 $Q_i$를 빼도 교집합이 $I$이므로 역시 길이 $r - 1$인 준소 분해를 얻어 어긋난다. 따라서 이 분해는 군더더기가 없다.

**4.** 극소 소 아이디얼의 (2)와 (3)에 의해 $I$ 위의 극소 소 아이디얼은 하나 이상 유한 개이고, 그것을 서로 다르게 늘어놓은 열을 $P_1, \dots, P_r$이라 하면 $I = \operatorname{rad} I = P_1 \cap \cdots \cap P_r$이다. 준소 아이디얼의 (1)의 (i)에 의해 $P_i$는 준소이고 $\operatorname{rad} P_i = P_i$들은 서로 다르다. $r \ge 2$이고 어떤 $i$에서 나머지의 교집합이 $P_i$에 포함된다면, [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (6)의 (ii)와 (9)에 의해 $P_j \subseteq P_i$인 $j \ne i$가 있다. $P_i$가 극소이므로 $P_j = P_i$가 되어 어긋난다.
:::

## 예시와 반례

:::example[정수의 환에서 줄여 가기]
$12\mathbb{Z} = 4\mathbb{Z} \cap 2\mathbb{Z} \cap 3\mathbb{Z}$는 준소 분해이지만 군더더기가 있습니다. $4\mathbb{Z}$와 $2\mathbb{Z}$의 근기가 모두 $2\mathbb{Z}$이기 때문입니다. 둘을 $4\mathbb{Z} \cap 2\mathbb{Z} = 4\mathbb{Z}$로 묶으면 $12\mathbb{Z} = 4\mathbb{Z} \cap 3\mathbb{Z}$이고, 어느 하나를 빼면 $3\mathbb{Z}$나 $4\mathbb{Z}$가 되므로 군더더기가 없습니다.
:::

:::example[(2)의 증명을 따라가기]
$\mathbb{Z}$의 $I = 12\mathbb{Z}$는 준소가 아니므로 (2)에 의해 교기약이 아니어야 합니다. $a = 3$, $b = 4$이면 $ab \in I$이고 $a \notin I$입니다. $C_1 = \{x : 4x \in 12\mathbb{Z}\} = 3\mathbb{Z}$이고 $C_2 = \{x : 16x \in 12\mathbb{Z}\} = 3\mathbb{Z}$이므로 $n = 1$입니다. $(I + 3\mathbb{Z}) \cap (I + 4\mathbb{Z}) = 3\mathbb{Z} \cap 4\mathbb{Z} = 12\mathbb{Z}$이고, 증명이 $I$를 두 조각으로 나누어 줍니다.
:::

:::counterexample[준소이지만 교기약이 아닌 아이디얼]
(2)의 거꾸로는 거짓입니다. $k$가 체이고 $A = k[X, Y]$, $\mathfrak{m} = XA + YA$이면 $\mathfrak{m}^2 = X^2A + XYA + Y^2A$는 준소입니다. 그러나 $J = X^2A + YA$, $K = XA + Y^2A$로 두면 $J \cap K = \mathfrak{m}^2$이고 $J$, $K$는 $\mathfrak{m}^2$과 다릅니다. $J$는 $X$의 계수와 상수항이 $0$인 다항식 전체이고 $K$는 $Y$의 계수와 상수항이 $0$인 다항식 전체이므로, 둘의 교집합은 차수가 $1$ 이하인 항이 없는 다항식 전체, 곧 $\mathfrak{m}^2$이기 때문입니다.
:::

## 확인 질문

:::check[I = R 을 뺀 까닭은 무엇인가?]
준소 아이디얼은 진아이디얼이므로 하나 이상의 교집합은 $R$이 될 수 없습니다. $R$을 $0$개의 교집합으로 읽는 약속도 있지만 여기서는 쓰지 않습니다. $R$은 정의의 문장을 그대로 넣으면 $R = J \cap K$에서 $J = K = R$이므로 조건을 만족하지만, 교기약 아이디얼은 진아이디얼에 대해서만 말합니다.
:::

:::check[소 아이디얼은 교기약인가?]
그렇습니다. $P = J \cap K$이면 $J \cap K \subseteq P$이므로 $J \subseteq P$이거나 $K \subseteq P$이고, $P \subseteq J$, $P \subseteq K$이므로 $J = P$이거나 $K = P$입니다.
:::
