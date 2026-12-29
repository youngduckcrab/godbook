---
title: 소 아이디얼의 사슬과 크룰 차원
title_en: Chains of Prime Ideals and Krull Dimension
aliases: [크룰 차원, 환의 차원, 소 아이디얼의 사슬, Krull dimension, dimension of a ring, chain of prime ideals]
kind: definition
field: ring-theory
msc: ["13C15"]
level: undergrad
summary: 이웃한 둘이 서로 다르게 커지는 소 아이디얼의 열을 사슬이라 하고, 가장 긴 사슬의 길이를 환의 크룰 차원이라 한다. 체와 유한환의 크룰 차원은 0, 정수의 환과 체 위의 한 변수 다항식환의 크룰 차원은 1이며, 몫환과 분수환으로 가면 크룰 차원은 커지지 않는다.
requires: [ring, field, integral-domain, finite-set, well-ordering-principle, ideal, polynomial-ring, maximal-and-prime-ideals, quotient-ring, ideals-of-a-quotient-ring, finite-integral-domain-is-a-field, divisibility-in-integral-domains, principal-ideal-domain, ring-homomorphism, maximal-condition-on-submodules, minimal-prime-ideals, ring-of-fractions, ideals-of-a-ring-of-fractions]
sources:
  - ref: stacks-project-algebra
    loc: "절 Dimension, Definition 0GIE, algebra.tex:14319–14326; Definition 00KE, algebra.tex:14333–14351; Lemma 00KG, algebra.tex:14359–14368"
    checked: original
    note: "출처는 크룰 차원을 사슬의 길이의 상한으로 정하므로 소 아이디얼의 사슬이 얼마든지 길면 값이 무한대이다. 이 항목은 차원을 정수로만 정하고 그 경우에는 유한하지 않다고 말한다. (5)는 사슬의 처음을 극소 소 아이디얼로 바꾸어 직접 증명했다. 출처의 Lemma 00KG 의 증명은 끝에 극대 아이디얼을 더하는 것이고, (3)의 (ii)에 그 생각을 쓴다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/KrullDimension/Field.lean, ringKrullDim_eq_zero_of_field 21–22"
    checked: original
    note: "체의 크룰 차원이 0 이라는 진술이다. 형식화의 차원은 정수에 양의 무한대와 음의 무한대를 더한 것에서 값을 갖는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고, 이 항목들에서 새로 쓴 증명과 끝의 경우(부정원 0 개·1 개, 체, 단위 아이디얼)를 다시 따졌다. 출처의 줄 번호를 원문에서 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|가환환]]이라 하자. [[ideal|아이디얼]]과 진아이디얼은 그 항목의 것이고, 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것, 극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 것이다.

**소 아이디얼의 사슬.** $n$이 $0$ 이상인 정수라 하자. $R$의 소 아이디얼의 열 $P_0, P_1, \dots, P_n$이 모든 $i \in \{1, \dots, n\}$에서 $P_{i-1} \subseteq P_i$, $P_{i-1} \ne P_i$를 만족하면, 이 열을 길이 $n$인 **소 아이디얼의 사슬**(chain of prime ideals)이라 한다. 길이는 소 아이디얼의 개수보다 $1$ 작다.

**크룰 차원.** $n$이 $0$ 이상인 정수라 하자. $R$에 길이 $n$인 소 아이디얼의 사슬이 있고 길이 $n + 1$인 것은 없으면, $R$의 **크룰 차원**(Krull dimension)이 $n$이라 하고 $\operatorname{kdim} R = n$으로 쓴다. 이런 $n$은 많아야 하나이다. 이런 $n$이 있을 때 $R$의 크룰 차원이 **유한하다**고 한다. $0$ 이상인 모든 정수 $n$에 대하여 길이 $n$인 사슬이 있으면 $R$의 크룰 차원이 **유한하지 않다**고 한다.

다음이 성립한다.

1. (세 경우)
   - (i) $R$에 소 아이디얼이 있으면, $R$의 크룰 차원은 유한하거나 유한하지 않고 두 경우가 함께 일어나지 않는다. 극대 조건을 갖는 환과 정역에는 소 아이디얼이 있다.
   - (ii) $\operatorname{kdim} R = n$이면 $R$의 모든 소 아이디얼의 사슬의 길이는 $n$ 이하이다.
   - (iii) 동형인 두 환은 하나의 크룰 차원이 $n$이면 다른 하나의 크룰 차원도 $n$이다.
2. (예)
   - (i) $F$가 [[field|체]]이면 $\operatorname{kdim} F = 0$이다.
   - (ii) $R$이 [[finite-set|유한집합]]이면 $\operatorname{kdim} R = 0$이다. 특히 $n \ge 2$가 정수이면 $\operatorname{kdim} \mathbb{Z}_n = 0$이다.
   - (iii) $D$가 [[principal-ideal-domain|주 아이디얼 정역]]이면 $\{0\}$이 아닌 $D$의 소 아이디얼은 모두 극대 아이디얼이다. $D$가 극대 조건을 갖고 체가 아니면 $\operatorname{kdim} D = 1$이다. 특히 $\operatorname{kdim} \mathbb{Z} = 1$이고, $F$가 체이면 $\operatorname{kdim} F[X] = 1$이다.
3. (크룰 차원이 $0$인 환)
   - (i) $R$에 소 아이디얼이 있고 $R$의 모든 소 아이디얼이 극대 아이디얼이면 $\operatorname{kdim} R = 0$이다.
   - (ii) $R$이 극대 조건을 갖고 $\operatorname{kdim} R = 0$이면 $R$의 모든 소 아이디얼은 극대 아이디얼이다.
   - (iii) $R$이 극대 조건을 갖는 [[integral-domain|정역]]이면, $\operatorname{kdim} R = 0$인 것은 정확히 $R$이 체일 때이다.
4. (몫환과 분수환) $R$의 크룰 차원이 유한하다고 하자.
   - (i) $I$가 $R$의 진아이디얼이고 [[quotient-ring|몫환]] $R/I$에 소 아이디얼이 있으면 $\operatorname{kdim} R/I \le \operatorname{kdim} R$이다.
   - (ii) $S$가 $0 \notin S$인 $R$의 곱셈에 닫힌 집합이고 [[ring-of-fractions|분수환]] $S^{-1}R$에 소 아이디얼이 있으면 $\operatorname{kdim} S^{-1}R \le \operatorname{kdim} R$이다.
   - (iii) $R$이 정역이고 $P$가 $\{0\}$이 아닌 $R$의 소 아이디얼이면 $\operatorname{kdim} R/P + 1 \le \operatorname{kdim} R$이다.
5. (극소 소 아이디얼로 나누기) $R$이 극대 조건을 갖는다고 하고, $P_1, \dots, P_r$이 $R$의 [[minimal-prime-ideals|극소 소 아이디얼]] 전체라 하자. $R$의 크룰 차원이 유한한 것은 정확히 모든 $R/P_i$의 크룰 차원이 유한할 때이고, 이때 $\operatorname{kdim} R$은 $\operatorname{kdim} R/P_1, \dots, \operatorname{kdim} R/P_r$ 가운데 가장 큰 수이다.
:::

:::english
Let $R$ be a commutative ring with identity $1$. Ideals and proper ideals are as in that item, prime ideals and maximal ideals are as in maximal and prime ideals, and the maximal condition is as in modules and rings with the maximal condition.

**Chains of prime ideals.** Let $n$ be an integer with $n \ge 0$. If a sequence $P_0, P_1, \dots, P_n$ of prime ideals of $R$ satisfies $P_{i-1} \subseteq P_i$ and $P_{i-1} \ne P_i$ for all $i \in \{1, \dots, n\}$, it is called a **chain of prime ideals** of length $n$. The length is one less than the number of prime ideals.

**Krull dimension.** Let $n$ be an integer with $n \ge 0$. If $R$ has a chain of prime ideals of length $n$ and none of length $n + 1$, we say that the **Krull dimension** of $R$ is $n$ and write $\operatorname{kdim} R = n$. There is at most one such $n$. If there is such an $n$, we say that the Krull dimension of $R$ is **finite**. If for every integer $n \ge 0$ there is a chain of length $n$, we say that the Krull dimension of $R$ is **not finite**.

The following hold.

1. (Three cases)
   - (i) If $R$ has a prime ideal, then the Krull dimension of $R$ is either finite or not finite, and the two cases do not occur together. Rings with the maximal condition and integral domains have prime ideals.
   - (ii) If $\operatorname{kdim} R = n$, then every chain of prime ideals of $R$ has length at most $n$.
   - (iii) If two rings are isomorphic and one has Krull dimension $n$, then the other has Krull dimension $n$.
2. (Examples)
   - (i) If $F$ is a field, then $\operatorname{kdim} F = 0$.
   - (ii) If $R$ is a finite set, then $\operatorname{kdim} R = 0$. In particular $\operatorname{kdim} \mathbb{Z}_n = 0$ for every integer $n \ge 2$.
   - (iii) If $D$ is a principal ideal domain, then every prime ideal of $D$ other than $\{0\}$ is maximal. If $D$ has the maximal condition and is not a field, then $\operatorname{kdim} D = 1$. In particular $\operatorname{kdim} \mathbb{Z} = 1$, and $\operatorname{kdim} F[X] = 1$ if $F$ is a field.
3. (Rings of Krull dimension $0$)
   - (i) If $R$ has a prime ideal and all prime ideals of $R$ are maximal, then $\operatorname{kdim} R = 0$.
   - (ii) If $R$ has the maximal condition and $\operatorname{kdim} R = 0$, then all prime ideals of $R$ are maximal.
   - (iii) If $R$ is an integral domain with the maximal condition, then $\operatorname{kdim} R = 0$ exactly when $R$ is a field.
4. (Quotient rings and rings of fractions) Let the Krull dimension of $R$ be finite.
   - (i) If $I$ is a proper ideal of $R$ and the quotient ring $R/I$ has a prime ideal, then $\operatorname{kdim} R/I \le \operatorname{kdim} R$.
   - (ii) If $S$ is a multiplicative subset of $R$ with $0 \notin S$ and the ring of fractions $S^{-1}R$ has a prime ideal, then $\operatorname{kdim} S^{-1}R \le \operatorname{kdim} R$.
   - (iii) If $R$ is an integral domain and $P$ is a prime ideal of $R$ other than $\{0\}$, then $\operatorname{kdim} R/P + 1 \le \operatorname{kdim} R$.
5. (Dividing by minimal prime ideals) Let $R$ have the maximal condition and let $P_1, \dots, P_r$ be all the minimal prime ideals of $R$. The Krull dimension of $R$ is finite exactly when the Krull dimension of every $R/P_i$ is finite, and then $\operatorname{kdim} R$ is the largest of $\operatorname{kdim} R/P_1, \dots, \operatorname{kdim} R/P_r$.
:::

## 직관

벡터공간의 차원을 부분공간으로 세는 방법이 있습니다. $\{0\}$에서 시작해 부분공간을 하나씩 키워 전체에 이르면, 가장 긴 줄의 칸 수가 차원입니다. 점, 점을 지나는 직선, 그 직선을 품는 평면으로 이어지는 줄입니다. 환에서는 부분공간의 자리에 소 아이디얼이 들어섭니다.

$\mathbb{C}[X, Y]$에서 $\{0\} \subseteq (X) \subseteq (X, Y)$를 봅시다. 공통 영점으로 읽으면 평면 전체, 직선 $X = 0$, 원점입니다. 소 아이디얼이 커지면 도형은 작아지고, 평면에서 점까지 두 번 내려왔으므로 차원이 $2$라고 말하고 싶어집니다. 이것이 가장 긴 줄이라는 것은 증명해야 할 일입니다.

소 아이디얼만 세는 까닭은 더 나뉘지 않는 도형만 세기 위해서입니다. 아이디얼 전체로 세면 $(X) \supseteq (X^2) \supseteq (X^3) \supseteq \cdots$처럼 도형은 그대로인데 줄만 끝없이 길어집니다.

기호를 $\dim$이 아니라 $\operatorname{kdim}$으로 쓰는 것은 벡터공간의 차원과 구별하기 위해서입니다. $F[X]$는 $F$ 위의 벡터공간으로는 유한차원이 아니지만 크룰 차원은 $1$입니다.

:::remark[(1)–(5)의 증명]
**정의.** 길이 $n$인 사슬에서 끝의 항을 빼면 길이 $n - 1$인 사슬이 되므로, 길이 $m$인 사슬이 없으면 $m$보다 긴 사슬도 없다. $\operatorname{kdim} R = n$과 $\operatorname{kdim} R = n'$이 함께 성립하고 $n < n'$이면 길이 $n'$인 사슬이 있으므로 길이 $n + 1$인 사슬이 있어 모순이다. 따라서 $n$은 많아야 하나이다.

**1.** (i) 소 아이디얼 하나는 길이 $0$인 사슬이다. 모든 길이의 사슬이 있지는 않으면 [[well-ordering-principle|정렬 원리]]에 의해 길이 $m$인 사슬이 없는 가장 작은 정수 $m$이 있고, $m \ge 1$이며 $\operatorname{kdim} R = m - 1$이다. 두 경우가 함께 일어나지 않는 것은 분명하다. 극대 조건을 갖는 환에는 극대 조건의 (4)에 의해 극대 아이디얼이 있고 그것은 소 아이디얼이다. 정역에서는 $\{0\}$이 소 아이디얼이다. (ii) 첫 문단에서 나온다. (iii) [[ring-homomorphism|환 동형사상]]과 그 역은 소 아이디얼을 소 아이디얼로 옮기고 포함관계를 지키므로 사슬을 사슬로 옮긴다.

**3.** (i) 모든 소 아이디얼이 극대 아이디얼이면 $P_0 \subseteq P_1$, $P_0 \ne P_1$인 소 아이디얼 $P_0$, $P_1$이 없다. (ii) $P$가 소 아이디얼이면 극대 조건의 (4)에 의해 $P \subseteq \mathfrak{m}$인 극대 아이디얼 $\mathfrak{m}$이 있다. 길이 $1$인 사슬이 없으므로 $P = \mathfrak{m}$이다. (iii) 정역의 $\{0\}$은 소 아이디얼이다. $\operatorname{kdim} R = 0$이면 (ii)에 의해 $\{0\}$이 극대 아이디얼이므로 $R$은 체이다. 거꾸로 $R$이 체이면 아이디얼은 $\{0\}$과 $R$뿐이고 소 아이디얼은 $\{0\}$ 하나이다.

**2.** (i) (3)의 (iii)의 증명의 끝 문장이다. (ii) 유한환은 극대 조건의 (3)의 (i)에 의해 극대 조건을 가지므로 소 아이디얼이 있다. $P$가 소 아이디얼이면 $R/P$는 유한집합인 정역이고 [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (1)에 의해 체이므로 $P$는 극대 아이디얼이다. (3)의 (i)을 쓴다. (iii) $P = aD$가 소 아이디얼이고 $a \ne 0$이라 하자. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (7)과 (6)에 의해 $a$는 소원이고 기약원이므로, 주 아이디얼 정역의 (5)에 의해 $aD$는 극대 아이디얼이다. 따라서 길이 $2$인 사슬은 없다. 그런 사슬에서는 $P_1 \ne \{0\}$이므로 $P_1$이 극대 아이디얼인데 $P_1 \subseteq P_2$, $P_1 \ne P_2$이기 때문이다. $D$가 극대 조건을 가지면 극대 아이디얼 $\mathfrak{m}$이 있고, $D$가 체가 아니면 $\mathfrak{m} \ne \{0\}$이므로 $\{0\}, \mathfrak{m}$은 길이 $1$인 사슬이다. $\mathbb{Z}$와 [[polynomial-ring|다항식환]] $F[X]$는 주 아이디얼 정역이고 체가 아니며, 극대 조건의 (3)의 (ii)에 의해 극대 조건을 갖는다.

**4.** (i) $R/I$의 소 아이디얼 $P'$마다 $\pi_I^{-1}(P')$은 [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (4)에 의해 $I$를 포함하는 $R$의 소 아이디얼이다. $\pi_I(\pi_I^{-1}(P')) = P'$이므로 서로 다른 것은 서로 다른 것으로 간다. 따라서 $R/I$의 길이 $m$인 사슬은 $R$의 길이 $m$인 사슬을 주고 $m \le \operatorname{kdim} R$이다. (1)의 (i)에 의해 $R/I$의 크룰 차원은 유한하고 부등식이 성립한다. (ii) [[ideals-of-a-ring-of-fractions|분수환의 아이디얼]]의 (3)의 (ii)에 의해 $S^{-1}R$의 사슬도 같은 길이의 $R$의 사슬을 준다. (iii) $R/P$는 정역이므로 소 아이디얼을 갖는다. $R/P$의 길이 $m$인 사슬에서 얻은 $R$의 사슬은 모두 $P$를 포함하고 $P \ne \{0\}$이므로, 그 앞에 소 아이디얼 $\{0\}$을 놓으면 길이 $m + 1$인 사슬이다.

**5.** 극소 소 아이디얼의 (2)에 의해 $r \ge 1$이다. $Q_0, \dots, Q_m$이 $R$의 사슬이면 같은 (2)에 의해 $P_i \subseteq Q_0$인 $i$가 있다. $Q_0, \dots, Q_m$은 모두 $P_i$를 포함하므로 몫환의 극대 아이디얼과 소 아이디얼의 (3)에 의해 그 상은 $R/P_i$의 소 아이디얼이고, $\pi_{P_i}^{-1}(\pi_{P_i}(Q_j)) = Q_j$이므로 서로 다르다. 곧 $R$에 길이 $m$인 사슬이 있으면 어떤 $R/P_i$에 길이 $m$인 사슬이 있다. 거꾸로는 (4)의 (i)의 증명이다. 따라서 $R$에 길이 $m$인 사슬이 있는 것은 정확히 어떤 $i$에서 $R/P_i$에 길이 $m$인 사슬이 있을 때이다. $r$이 유한하므로 두 주장이 나온다.
:::

## 예시와 반례

:::example[정수의 환의 사슬]
$\mathbb{Z}$의 소 아이디얼은 $\{0\}$과, 소수 $p$에 대한 $p\mathbb{Z}$입니다. 서로 다른 소수의 $p\mathbb{Z}$와 $q\mathbb{Z}$는 포함관계가 없으므로 가장 긴 사슬은 $\{0\} \subseteq p\mathbb{Z}$이고 길이는 $1$입니다. 소 아이디얼은 무한히 많지만 줄은 짧습니다.
:::

:::example[부품마다 차원이 다른 도형]
$k$가 체이고 $R = k[X, Y, Z]/(XZ, YZ)$라 합시다. 공통 영점은 평면 $Z = 0$과 직선 $X = Y = 0$을 합친 것입니다. $R$의 극소 소 아이디얼은 $Z$의 잉여류가 생성한 것과 $X$, $Y$의 잉여류가 생성한 것이고, 그것으로 나눈 환은 $k[X, Y]$와 $k[Z]$입니다. (5)는 $\operatorname{kdim} R$이 두 환의 크룰 차원 가운데 큰 쪽이라고 말합니다.
:::

:::counterexample[아이디얼의 사슬로 재면]
$\mathbb{Z}_8$에서 아이디얼의 사슬 $\{0\} \subseteq 4\mathbb{Z}_8 \subseteq 2\mathbb{Z}_8$은 길이가 $2$이지만 소 아이디얼은 $2\mathbb{Z}_8$ 하나이고 $\operatorname{kdim} \mathbb{Z}_8 = 0$입니다. 크룰 차원은 소 아이디얼의 사슬만 셉니다.
:::

:::counterexample[크룰 차원이 0 이어도 체가 아닌 환]
$F[X]/(X^2)$의 소 아이디얼은 $X$의 잉여류가 생성한 것 하나이므로 크룰 차원은 $0$이지만, 이 환은 정역도 체도 아닙니다. (3)의 (iii)에서 정역이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[몫환의 크룰 차원이 원래 환과 같을 수 있는가?]
있습니다. $I = \{0\}$이면 물론이고, $F[X]/(X^2)$과 체 $F$처럼 멱영원만 없애는 몫에서도 소 아이디얼의 사슬이 그대로입니다. 그러나 (4)의 (iii)에 의해 크룰 차원이 유한한 정역을 $\{0\}$이 아닌 소 아이디얼로 나누면 반드시 작아집니다.
:::

:::check[ℚ 는 ℤ 의 분수환이다. 크룰 차원은 어떻게 바뀌는가?]
$\operatorname{kdim} \mathbb{Z} = 1$이고 $\operatorname{kdim} \mathbb{Q} = 0$이므로 $1$ 줄었습니다. 모든 소수를 분모로 허락하면 $p\mathbb{Z}$는 모두 사라지고 $\{0\}$만 남기 때문입니다. 소수 $p$ 하나를 남겨 $\mathbb{Z}_P$, $P = p\mathbb{Z}$를 만들면 $\{0\}$과 $P\mathbb{Z}_P$가 있어 크룰 차원은 $1$입니다.
:::
