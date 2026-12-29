---
title: 준소 분해의 유일성
title_en: Uniqueness of Primary Decompositions
aliases: [준소 분해의 첫째 유일성 정리, 준소 분해의 둘째 유일성 정리, 고립 성분, first uniqueness theorem for primary decomposition, second uniqueness theorem, isolated component, embedded component]
kind: theorem
field: ring-theory
msc: ["13E05", "13A15"]
level: undergrad
summary: "극대 조건을 갖는 환에서 군더더기 없는 준소 분해의 길이와 준소 성분의 근기는 분해에 상관없이 정해지고, 그 근기는 정확히 몫가군의 연관 소 아이디얼이다. 극소인 근기를 갖는 준소 성분도 하나로 정해진다."
requires: [set, set-operations, well-ordering-principle, ring, ideal, maximal-and-prime-ideals, product-of-finitely-many-ideals, radical-of-an-ideal, finite-products-in-a-commutative-ring, cyclic-module-and-annihilator, maximal-condition-on-submodules, minimal-prime-ideals, associated-prime-ideal, primary-ideal, existence-of-primary-decomposition]
proof: full
sources:
  - ref: stevens-early-proofs-nullstellensatz
    loc: "6절 'Proofs using primary decomposition', 21쪽 둘째 문단"
    checked: original
    note: "출처는 준소 성분의 개수와 연관 소 아이디얼이 언제나 같다고 적고 증명은 적지 않는다((1)). 출처는 준소 성분의 근기를 연관 소 아이디얼이라 부르고, 이 항목은 (1)에서 그것이 몫가군 R/I 의 연관 소 아이디얼과 같음을 보인다. 반례 '극소가 아닌 자리의 성분은 하나로 정해지지 않는다'의 아이디얼과 두 분해는 출처의 (x², xy) = (x) ∩ (x², y) = (x) ∩ (x², xy, y²) 와 같은 대상이다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Lasker.lean:124–148 (image_radical_eq_associated_primes), 196–215 (comap_localized₀_eq_iInf), 221–232 (minimalPrimes_subset_image_radical)"
    checked: original
    note: "차례로 (1), (3), (4)에 해당한다. 출처의 설명은 앞의 둘을 Atiyah–Macdonald 의 Theorem 4.5와 Theorem 4.10 이라 적는다. 출처의 첫 정리는 극대 조건을 가정하지 않고, 연관 소 아이디얼을 (N : x) 의 근기로 나타나는 소 아이디얼로 말한다. 이 항목은 극대 조건을 가정하고 (I : x) 자신이 소 아이디얼인 x 를 만든다. (3)에 해당하는 출처의 정리는 분수가군으로 말하고 극소 원소 하나가 아니라 아래로 닫힌 유한집합을 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 소 아이디얼을 피하는 논법과 준소 분해의 진술, 예와 반례의 계산을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 극대 조건을 갖고 단위원을 갖는 [[ring|가환환]]이고 $I$가 $R$의 진[[ideal|아이디얼]]이라 하자. 극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 것이다. $Q_1, \dots, Q_r$이 [[existence-of-primary-decomposition|준소 분해의 존재]]의 뜻에서 $I$의 군더더기 없는 준소 분해이고 $P_i = \operatorname{rad} Q_i$($1 \le i \le r$)라 하자. [[primary-ideal|준소 아이디얼]]의 (1)의 (ii)에 의해 $P_i$는 소 아이디얼이다. $J$가 $R$의 아이디얼이고 $x \in R$일 때 $(J : x) = \{a \in R : ax \in J\}$로 쓴다. 이것은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (5)에 의해 $\operatorname{Ann}_R(x + J)$와 같으므로 $R$의 아이디얼이다. $\operatorname{Ass}_R$은 [[associated-prime-ideal|연관 소 아이디얼]]의 것이다.

1. (첫째 유일성) $\{P_1, \dots, P_r\} = \operatorname{Ass}_R(R/I)$이고, 이것은 $x \in R$에 대한 $(I : x)$ 꼴의 소 아이디얼 전체의 집합이다. 따라서 $r$과 집합 $\{P_1, \dots, P_r\}$은 $I$만으로 정해지고 군더더기 없는 준소 분해를 어떻게 잡아도 같다.
2. (극소인 것) 집합 $\{P_1, \dots, P_r\}$의 포함관계에 관한 극소 원소는 정확히 $I$ 위의 [[minimal-prime-ideals|극소 소 아이디얼]]이다.
3. (둘째 유일성) $P_i$가 $\{P_1, \dots, P_r\}$의 극소 원소이면
   $$
   \begin{aligned}
   &Q_i = \{x \in R : sx \in I \text{인} \\
   &\quad s \in R - P_i \text{가 있다}\}
   \end{aligned}
   $$
   이다. 따라서 극소인 $P_i$에 딸린 $Q_i$는 $I$와 $P_i$만으로 정해지고 분해를 어떻게 잡아도 같다.
:::

:::english
Let $R$ be a commutative ring with identity having the maximal condition and $I$ a proper ideal of $R$. Let $Q_1, \dots, Q_r$ be an irredundant primary decomposition of $I$ and $P_i = \operatorname{rad} Q_i$ ($1 \le i \le r$), which is a prime ideal. For an ideal $J$ of $R$ and $x \in R$ write $(J : x) = \{a \in R : ax \in J\} = \operatorname{Ann}_R(x + J)$.

1. (First uniqueness) $\{P_1, \dots, P_r\} = \operatorname{Ass}_R(R/I)$, and this is the set of all prime ideals of the form $(I : x)$ with $x \in R$. Hence $r$ and the set $\{P_1, \dots, P_r\}$ are determined by $I$ alone and are the same for every irredundant primary decomposition.
2. (Minimal ones) The minimal elements of the set $\{P_1, \dots, P_r\}$ with respect to inclusion are exactly the minimal prime ideals over $I$.
3. (Second uniqueness) If $P_i$ is a minimal element of $\{P_1, \dots, P_r\}$, then $Q_i = \{x \in R : sx \in I \text{ for some } s \in R - P_i\}$. Hence the $Q_i$ belonging to a minimal $P_i$ is determined by $I$ and $P_i$ and is the same for every decomposition.
:::

## 직관

정수의 소인수분해는 순서를 빼면 하나뿐입니다. 준소 분해에서는 그 말이 절반만 맞습니다. 어떤 소 아이디얼이 나오는지, 그것이 몇 개인지는 언제나 같습니다((1)). 그러나 그 소 아이디얼에 딸린 준소 아이디얼까지 하나로 정해지는 것은 소 아이디얼이 극소일 때뿐이라고 보장됩니다((3)). 극소가 아닌 자리에는 여러 가지가 들어갈 수 있습니다.

(1)의 까닭은 소 아이디얼 $P_i$를 분해를 거치지 않고 알아보는 방법이 있기 때문입니다. $I$에 관한 질문 "$x$에 무엇을 곱하면 $I$에 드는가?"의 답이 $(I : x)$입니다. $x$를 나머지 $Q_j$에는 모두 들고 $Q_i$에는 들지 않게 고르면, $I$에 드는지는 $Q_i$에 드는지만 보면 됩니다. 이런 $x$를 $Q_i$의 바로 바깥까지 밀어 넣으면 답이 정확히 $P_i$가 됩니다.

(3)은 $P_i$ 밖의 원소를 분모로 허락하는 것과 같습니다. $P_i$가 극소이면 다른 $Q_j$마다 $P_i$ 밖의 원소가 하나씩 들어 있고, 그것을 분모로 쓰면 $Q_j$가 만든 조건이 사라집니다. 남는 것은 $Q_i$뿐입니다. $P_i$가 다른 $P_j$를 포함하면 $Q_j$의 원소는 모두 $P_i$ 안에 있어서 이 방법을 쓸 수 없습니다.

극소가 아닌 $P_i$에 딸린 성분을 묻힌 성분이라고 부릅니다. 도형으로 보면 $P_j \subseteq P_i$일 때 $P_i$의 도형이 $P_j$의 도형 안에 들어 있어서, 점의 모임만 보아서는 그 성분이 보이지 않기 때문입니다.

## 증명

:::idea
$(I : x)$는 $(Q_1 : x), \dots, (Q_r : x)$의 교집합이다. 소 아이디얼이 유한 교집합이면 그 가운데 하나와 같다는 것으로 한쪽을 얻고, $P_i^nI_i \subseteq Q_i$인 가장 작은 $n$을 써서 $(I : x) = P_i$인 $x$를 만들어 다른 쪽을 얻는다. $I_i$는 $Q_i$를 뺀 나머지의 교집합이다.
:::

:::hint
$x \notin Q_i$이면 $Q_i \subseteq (Q_i : x) \subseteq P_i$이다.
:::

:::hint
준소 아이디얼의 (4)의 (ii)에 의해 $P_i^n \subseteq Q_i$인 $n$이 있다.
:::

:::hint
(3)에서는 $j \ne i$마다 $Q_j$에 들고 $P_i$에 들지 않는 원소를 하나씩 잡아 곱하라.
:::

:::proof
$x \in R$이고 $x \notin Q_i$이면 $Q_i \subseteq (Q_i : x)$이고, $ax \in Q_i$이면 $Q_i$가 준소이고 $x \notin Q_i$이므로 $a \in P_i$이다. 곧
$$
Q_i \subseteq (Q_i : x) \subseteq P_i
$$
이다. 이것을 $(*)$라 하자. $x \in Q_i$이면 $(Q_i : x) = R$이다.

**1.** 연관 소 아이디얼의 정의와 $(I : x) = \operatorname{Ann}_R(x + I)$에 의해 $\operatorname{Ass}_R(R/I)$는 $(I : x)$ 꼴의 소 아이디얼 전체의 집합이다.

$P = (I : x)$가 소 아이디얼이라 하자. $ax \in I$인 것은 정확히 모든 $i$에서 $ax \in Q_i$일 때이므로 $P = (Q_1 : x) \cap \cdots \cap (Q_r : x)$이다. [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (6)의 (ii)와 (9)에 의해 $(Q_i : x) \subseteq P$인 $i$가 있고, $P \subseteq (Q_i : x)$이므로 $P = (Q_i : x)$이다. $P \ne R$이므로 $x \notin Q_i$이고, $(*)$에 의해 $Q_i \subseteq P \subseteq P_i$이다. $P$는 소 아이디얼이므로 [[radical-of-an-ideal|아이디얼의 근기]]의 (2)와 (4)에 의해 $P_i = \operatorname{rad} Q_i \subseteq P$이다. 따라서 $P = P_i$이다.

거꾸로 $i$를 하나 정하고, $r \ge 2$이면 $j \ne i$인 $Q_j$ 전체의 교집합을 $I_i$라 하고 $r = 1$이면 $I_i = R$이라 하자. $I = Q_i \cap I_i$이고, 분해에 군더더기가 없으므로($r = 1$이면 $Q_i$가 진아이디얼이므로) $I_i \subseteq Q_i$가 아니다. [[primary-ideal|준소 아이디얼]]의 (4)의 (ii)에 의해 $P_i^n \subseteq Q_i$인 자연수 $n$이 있고, 그런 $n$에서 $P_i^nI_i \subseteq Q_i$이다. $P_i^nI_i \subseteq Q_i$인 정수 $n \ge 0$ 가운데 가장 작은 것을 [[well-ordering-principle|정렬 원리]]로 잡아 $m$이라 하자. $P_i^0I_i = I_i$는 $Q_i$에 포함되지 않으므로 $m \ge 1$이다. $m$을 고른 방법에 의해 $x \in P_i^{m-1}I_i$이고 $x \notin Q_i$인 $x$가 있다. $a \in P_i$이면 $ax \in P_i^mI_i \subseteq Q_i$이고 $x \in I_i$이므로 $ax \in I_i$이다. 따라서 $ax \in Q_i \cap I_i = I$이고 $P_i \subseteq (I : x)$이다. 한편 $I \subseteq Q_i$이므로 $(*)$에 의해 $(I : x) \subseteq (Q_i : x) \subseteq P_i$이다. 그러므로 $(I : x) = P_i$이다.

$P_1, \dots, P_r$은 서로 다르므로 $r$은 집합 $\operatorname{Ass}_R(R/I)$의 원소의 개수이다.

**2.** 모든 $j$에서 $I \subseteq Q_j \subseteq P_j$이다. $P$가 $I \subseteq P$인 소 아이디얼이면 $Q_1 \cap \cdots \cap Q_r \subseteq P$이므로, 아이디얼의 유한 곱과 거듭제곱의 (6)의 (ii)와 (9)에 의해 $Q_j \subseteq P$인 $j$가 있고, 아이디얼의 근기의 (2)와 (4)에 의해 $P_j \subseteq P$이다. 이것을 쓰면 두 쪽이 같다. $P$가 $I$ 위의 극소 소 아이디얼이면 $P_j \subseteq P$인 $j$에서 $P = P_j$이고, $P_l \subseteq P$이면 $P_l = P$이므로 $P$는 $\{P_1, \dots, P_r\}$의 극소 원소이다. 거꾸로 $P_i$가 $\{P_1, \dots, P_r\}$의 극소 원소이고 $P$가 $I \subseteq P \subseteq P_i$인 소 아이디얼이면, $P_j \subseteq P \subseteq P_i$인 $j$가 있어 $P_j = P_i$이고 $P = P_i$이다.

**3.** 오른쪽 집합을 $T$라 하자. $x \in T$이고 $sx \in I$, $s \notin P_i$라 하자. $sx \in Q_i$이므로, $x \notin Q_i$라면 $(*)$에 의해 $s \in P_i$가 되어 어긋난다. 따라서 $x \in Q_i$이다.

거꾸로 $x \in Q_i$라 하자. $j \ne i$이면 $P_j$와 $P_i$는 서로 다르고 $P_i$가 극소이므로 $P_j \subseteq P_i$가 아니다. $Q_j \subseteq P_i$라면 아이디얼의 근기의 (2)와 (4)에 의해 $P_j \subseteq P_i$가 되므로, $s_j \in Q_j$이고 $s_j \notin P_i$인 $s_j$가 있다. $j \ne i$인 $s_j$ 전체의 곱을 $s$라 하자($r = 1$이면 $s = 1$). $P_i$는 소 아이디얼이므로 $s \notin P_i$이다. $j \ne i$이면 $sx \in Q_j$이고, $x \in Q_i$이므로 $sx \in Q_i$이다. 따라서 $sx \in I$이고 $x \in T$이다.
:::

## 예시와 반례

:::example[정수의 환에서 (1)과 (3) 확인하기]
$R = \mathbb{Z}$, $I = 12\mathbb{Z}$이고 $Q_1 = 4\mathbb{Z}$, $Q_2 = 3\mathbb{Z}$라 합시다. $(12\mathbb{Z} : 6) = 2\mathbb{Z}$이고 $(12\mathbb{Z} : 4) = 3\mathbb{Z}$이므로 두 소 아이디얼이 (1)대로 나타납니다. $2\mathbb{Z}$와 $3\mathbb{Z}$는 서로 포함하지 않으므로 둘 다 극소이고, (3)에 의해 $4\mathbb{Z}$는 홀수 $s$로 $sx \in 12\mathbb{Z}$가 되는 $x$ 전체입니다. $s = 3$이면 $x \in 4\mathbb{Z}$가 모두 들고, 홀수 $s$로는 $4$의 배수가 아닌 것을 $12$의 배수로 만들 수 없습니다.
:::

:::example[증명의 x 를 만드는 과정]
같은 예에서 $i = 1$이면 $I_1 = 3\mathbb{Z}$, $P_1 = 2\mathbb{Z}$입니다. $P_1^0I_1 = 3\mathbb{Z}$와 $P_1I_1 = 6\mathbb{Z}$는 $4\mathbb{Z}$에 포함되지 않고 $P_1^2I_1 = 12\mathbb{Z}$는 포함되므로 $m = 2$입니다. $x$는 $6\mathbb{Z}$에 들고 $4\mathbb{Z}$에 들지 않는 $6$으로 잡으면 되고, $(12\mathbb{Z} : 6) = 2\mathbb{Z}$입니다. $x = 3$으로 잡으면 $(12\mathbb{Z} : 3) = 4\mathbb{Z}$가 되어 소 아이디얼이 아닙니다.
:::

:::counterexample[극소가 아닌 자리의 성분은 하나로 정해지지 않는다]
$k$가 체이고 $A = k[X, Y]$, $I = X^2A + XYA$라 합시다. $I = XA \cap (X^2A + YA) = XA \cap (X^2A + XYA + Y^2A)$는 두 가지 군더더기 없는 준소 분해입니다. 첫 등식은 다음과 같이 확인됩니다. $X$의 배수 가운데 $X^2A + YA$에 드는 것은 $X$의 계수가 $0$인 것이고, 그것은 모든 항이 $X^2$이나 $XY$의 배수인 다항식입니다. 둘째 등식도 같습니다. 근기는 두 분해에서 모두 $XA$와 $XA + YA$이고, $XA$에 딸린 성분은 모두 $XA$이지만, $XA + YA$에 딸린 성분은 서로 다릅니다. $Y$가 앞의 것에만 들기 때문입니다.
:::

## 확인 질문

:::check[군더더기가 있는 분해에서도 (1)이 성립하는가?]
성립하지 않을 수 있습니다. $\mathbb{Z}$에서 $4\mathbb{Z} = 4\mathbb{Z} \cap 2\mathbb{Z}$는 길이가 $2$이고, $4\mathbb{Z} = 4\mathbb{Z}$는 길이가 $1$입니다. 또 $XA = XA \cap (XA + YA)$처럼 연관 소 아이디얼이 아닌 $XA + YA$가 끼어들 수도 있습니다.
:::

:::check[I 가 준소 아이디얼이면 군더더기 없는 준소 분해는 하나뿐인가?]
그렇습니다. $I$ 자신이 길이 $1$인 군더더기 없는 분해이므로 (1)에 의해 모든 군더더기 없는 분해의 길이가 $1$이고, 길이가 $1$인 분해 $Q_1$은 $I = Q_1$입니다.
:::
