---
title: 누워 있기와 올라가기
title_en: Lying Over and Going Up
aliases: [누워 있기 정리, 올라가기 정리, 소 아이디얼의 올림, lying over, going up, going-up theorem]
kind: theorem
field: ring-theory
msc: ["13B21", "13A15"]
level: undergrad
summary: 정수적 확대 R ⊆ B 에서 B 가 극대 조건을 가지면, R 의 모든 소 아이디얼은 B 의 어떤 소 아이디얼과 R 의 교집합이고, R 의 소 아이디얼의 오름차순 열은 B 의 소 아이디얼의 열로 올라간다.
requires: [ideal, subring, quotient-ring, maximal-and-prime-ideals, radical-of-an-ideal, ring-examples, ring-of-fractions, substitution-in-several-variables, maximal-condition-on-submodules, permanence-of-the-maximal-condition, hilbert-basis-theorem-for-the-maximal-condition, monic-relation-of-an-endomorphism, prime-ideals-avoiding-a-multiplicative-set, integral-element-over-a-ring, integral-extension-basic-properties]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Finite and integral ring extensions, Lemma 00GQ, algebra.tex:7741–7769; Lemma 00GU, algebra.tex:7859–7875"
    checked: original
    note: "(2)는 Lemma 00GQ, (3)의 (i)은 00GU 이다. 출처는 B 에 조건을 두지 않는다. 이 항목은 소 아이디얼을 얻는 데 극대 조건을 쓰므로 B 가 극대 조건을 갖는 경우만 다룬다. 출처는 R 을 국소환으로 바꾼 뒤 나카야마 보조정리로 누워 있기를 보이고, 몫환으로 옮겨 올라가기를 얻는다. 이 항목은 계수가 P 에 드는 정수적 관계식으로 J + PB 가 R − P 와 만나지 않음을 보여 (1)을 한 번에 얻는다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Ideal/GoingUp.lean:285 (exists_ideal_over_prime_of_isIntegral_of_isDomain), 306 (exists_ideal_over_prime_of_isIntegral_of_isPrime), 326 (exists_ideal_over_prime_of_isIntegral)"
    checked: original
    note: "326줄의 정리가 (1)과 같은 꼴이다. 극대 조건은 가정에 없다. 형식화는 B 가 정역인 경우를 285줄에서 극대 아이디얼을 잡아 보이고, 소 아이디얼로 나눈 몫환을 거쳐 일반의 J 로 넓힌다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 환에서 정리를 전수로 셈하고, 출처 메모의 절 이름과 줄을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
가환환의 확대 $R \subseteq B$와 정수적 확대, 유한 확대, $R_0[b_1, \dots, b_n]$은 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 것이다. 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이고, 극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 뜻이다. $B$의 [[ideal|아이디얼]] $J$에 대하여 $J \cap R$은 $R$의 아이디얼이고, $Q$가 $B$의 소 아이디얼이면 $Q \cap R$은 $R$의 소 아이디얼이다. $R$의 소 아이디얼 $P$에 대하여 $Q \cap R = P$이면 $Q$가 $P$ **위에 있다**(lies over $P$)고 한다.

$B$가 $R$의 정수적 확대이고 환 $B$가 극대 조건을 갖는다고 하자.

1. $P$가 $R$의 소 아이디얼이고 $J$가 $J \cap R \subseteq P$인 $B$의 아이디얼이면, $J \subseteq Q$이고 $Q \cap R = P$인 $B$의 소 아이디얼 $Q$가 있다.
2. (누워 있기) $R$의 모든 소 아이디얼 위에 $B$의 소 아이디얼이 있다.
3. (올라가기)
   - (i) $P \subseteq P'$이 $R$의 소 아이디얼이고 $Q$가 $P$ 위에 있는 $B$의 소 아이디얼이면, $Q \subseteq Q'$이고 $P'$ 위에 있는 $B$의 소 아이디얼 $Q'$이 있다.
   - (ii) $n$이 $0$ 이상인 정수이고 $P_0 \subseteq P_1 \subseteq \cdots \subseteq P_n$이 $R$의 소 아이디얼의 열이면, $0 \le i \le n$인 모든 $i$에서 $Q_i$가 $P_i$ 위에 있는 $B$의 소 아이디얼의 열 $Q_0 \subseteq Q_1 \subseteq \cdots \subseteq Q_n$이 있다. $Q_0$은 $P_0$ 위에 있는 어떤 소 아이디얼로 미리 정해도 된다.
4. ($B$가 극대 조건을 갖는 경우) 다음 가운데 하나가 성립하면 $B$는 극대 조건을 갖는다.
   - (i) $R$이 극대 조건을 갖고 $B$가 $R$의 유한 확대이다.
   - (ii) $1 \in R_0$이고 극대 조건을 갖는 $B$의 [[subring|부분환]] $R_0$과 $b_1, \dots, b_n \in B$가 있어 $B = R_0[b_1, \dots, b_n]$이다.
:::

:::english
Extensions $R \subseteq B$ of commutative rings, integral extensions, finite extensions and $R_0[b_1, \dots, b_n]$ are as in integral elements over a ring. Prime ideals are as in maximal and prime ideals, and the maximal condition is as in modules and rings with the maximal condition. For an ideal $J$ of $B$, $J \cap R$ is an ideal of $R$, and if $Q$ is a prime ideal of $B$, then $Q \cap R$ is a prime ideal of $R$. For a prime ideal $P$ of $R$, if $Q \cap R = P$ we say that $Q$ **lies over $P$**.

Let $B$ be an integral extension of $R$ and suppose the ring $B$ satisfies the maximal condition.

1. If $P$ is a prime ideal of $R$ and $J$ is an ideal of $B$ with $J \cap R \subseteq P$, then there is a prime ideal $Q$ of $B$ with $J \subseteq Q$ and $Q \cap R = P$.
2. (Lying over) Over every prime ideal of $R$ there is a prime ideal of $B$.
3. (Going up)
   - (i) If $P \subseteq P'$ are prime ideals of $R$ and $Q$ is a prime ideal of $B$ lying over $P$, then there is a prime ideal $Q'$ of $B$ with $Q \subseteq Q'$ lying over $P'$.
   - (ii) If $n \ge 0$ is an integer and $P_0 \subseteq P_1 \subseteq \cdots \subseteq P_n$ is a sequence of prime ideals of $R$, then there is a sequence $Q_0 \subseteq Q_1 \subseteq \cdots \subseteq Q_n$ of prime ideals of $B$ such that $Q_i$ lies over $P_i$ for all $i$ with $0 \le i \le n$. Any prime ideal lying over $P_0$ may be prescribed as $Q_0$.
4. (When $B$ satisfies the maximal condition) $B$ satisfies the maximal condition if one of the following holds.
   - (i) $R$ satisfies the maximal condition and $B$ is a finite extension of $R$.
   - (ii) There are a subring $R_0$ of $B$ with $1 \in R_0$ satisfying the maximal condition and $b_1, \dots, b_n \in B$ with $B = R_0[b_1, \dots, b_n]$.
:::

## 직관

$B$의 소 아이디얼을 $R$로 내리는 일은 쉽습니다. $R$과 교집합을 취하면 됩니다. 거꾸로 $R$의 소 아이디얼 $P$가 주어졌을 때 그 위에 있는 것을 찾는 일은 늘 되지는 않습니다. $P$를 품는 $B$의 아이디얼 가운데 가장 작은 것은 $PB$인데, $PB$가 $R$에서 $P$보다 많은 원소를 끌어들이면 찾을 수 없습니다. $B$에 $P$의 원소의 역원이 있으면 $PB = B$가 되어 버립니다.

정수적 확대에서는 그런 일이 생기지 않습니다. $R$의 원소 $x$가 $PB$에 들면, [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (4)에 의해 $x$의 어떤 거듭제곱이 $P$에 들고, $P$가 소 아이디얼이므로 $x$도 $P$에 듭니다. 그러므로 $PB$는 $R$의 원소 가운데 $P$에 속하지 않는 것과 만나지 않고, [[prime-ideals-avoiding-a-multiplicative-set|곱셈에 닫힌 집합을 피하는 소 아이디얼]]을 잡을 수 있습니다.

그림으로 그리면 $R$이 바닥이고 $B$가 그 위에 놓인 층입니다. 누워 있기는 바닥의 점마다 그 위에 점이 있다는 말이고, 올라가기는 바닥에서 $P$에서 $P'$으로 난 길이 있을 때 위층에서도 $Q$에서 출발하여 따라갈 수 있다는 말입니다.

## 증명

:::idea
$J + PB$가 $R - P$와 만나지 않음을 보이고, $R - P$를 피하는 $B$의 소 아이디얼을 잡는다. 만나지 않는 것은 $P$의 원소를 계수로 하는 정수적 관계식에서 나온다.
:::

:::hint
$B$에서 $J + PB$와 만나지 않아야 하는 곱셈에 닫힌 집합은 $R - P$입니다. $B$의 부분집합으로 보세요.
:::

:::hint
$x \in R$이 $J + PB$에 속하면 $B/J$에서 $x + J$는 $P$의 상으로 만든 아이디얼에 속합니다. 정수적 확대라는 성질은 몫환으로 옮겨집니다.
:::

:::proof
**1.** $1 \notin P$이므로 $J$는 $B$의 진아이디얼이다. $PB$를 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 것, 곧 $\sum_{k} p_k b_k$($p_k \in P$, $b_k \in B$) 전체라 하면 $PB$와 $J + PB$는 $B$의 아이디얼이다. $S = R - P$는 $1$을 원소로 갖고 곱셈에 대하여 닫혀 있으므로 $B$의 [[ring-of-fractions|곱셈에 닫힌 집합]]이다.

$(J + PB) \cap S = \emptyset$임을 보인다. $x \in (J + PB) \cap R$이라 하자. [[integral-extension-basic-properties|정수적 확대의 몫환과 분수환, 체]]의 (1)에 의해 [[quotient-ring|몫환]] $B/J$는 부분환 $\overline{R} = \{r + J : r \in R\}$의 정수적 확대이다. $\overline{P} = \{p + J : p \in P\}$는 $\overline{R}$의 아이디얼이고 $x + J \in \overline{P}(B/J)$이다. $x + J \in \overline{R}$이므로 환 위에서 정수적인 원소의 (4)에 의해 $(x + J)^m \in \overline{P}$인 정수 $m \ge 1$이 있다([[radical-of-an-ideal|아이디얼의 근기]]). 곧 $x^m - p \in J$인 $p \in P$가 있다. $x^m - p \in J \cap R \subseteq P$이므로 $x^m \in P$이고, $P$가 소 아이디얼이므로 $x \in P$이다. 따라서 $x \notin S$이다.

$B$가 극대 조건을 가지므로 [[prime-ideals-avoiding-a-multiplicative-set|곱셈에 닫힌 집합을 피하는 소 아이디얼]]의 (2)에 의해, $J + PB \subseteq Q$이고 $Q \cap S = \emptyset$인 $B$의 소 아이디얼 $Q$가 있다. $Q \cap S = \emptyset$에서 $Q \cap R \subseteq P$이고, $P \subseteq PB \subseteq Q$에서 $P \subseteq Q \cap R$이다.

**2.** (1)에서 $J = \{0\}$으로 둔다. $\{0\} \cap R = \{0\} \subseteq P$이다.

**3.** (i) $Q \cap R = P \subseteq P'$이므로 (1)을 $P'$과 $J = Q$에 쓴다. (ii) $Q_0$은 (2)로 얻거나 미리 정한 것이다. $i < n$이고 $Q_i$가 정해졌으면 (i)을 $P_i \subseteq P_{i+1}$과 $Q_i$에 써서 $Q_{i+1}$을 얻는다.

**4.** (i)은 [[permanence-of-the-maximal-condition|극대 조건의 유전]]의 (5)이다. (ii) [[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]의 (2)에 의해 $R_0[X_1, \dots, X_n]$은 극대 조건을 갖고, $b_1, \dots, b_n$을 대입하는 준동형([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4))의 상이 $B$이다. [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (7)의 (ii)에 의해 $B$는 극대 조건을 갖는다.
:::

## 예시와 반례

:::example[다항식환에서 X² 의 다항식의 환 위로]
$F$가 체이고 $B = F[X]$, $R$이 $X$의 짝수 거듭제곱만 나오는 다항식 전체의 부분환이라 합시다. $X$는 $T^2 - X^2$의 근이므로 $B$는 $1$과 $X$로 생성되는 $R$의 유한 확대입니다. $R$의 소 아이디얼 $P = X^2R$ 위에는 $Q = XB$가 있습니다. $f \in XB \cap R$이면 상수항이 $0$이고 짝수 거듭제곱만 나오므로 $f \in X^2R$입니다. 한편 $PB = X^2B$는 소 아이디얼이 아닙니다. $P$ 위의 소 아이디얼은 $PB$를 품지만 $PB$와 다를 수 있습니다.
:::

:::counterexample[역원이 있어 위에 아무것도 없는 경우]
$R = \iota(\mathbb{Z})$이고 $B = \mathbb{C}$라 합시다. $B$는 체이므로 극대 조건을 갖고, 소 아이디얼은 $\{0\}$뿐입니다. $\{0\} \cap R = \{0\}$이므로 $2R$ 위에 있는 $B$의 소 아이디얼은 없습니다. $\frac{1}{2} \in B$이므로 $2B = B$이고, $B$는 $R$의 정수적 확대가 아닙니다.
:::

:::counterexample[아이디얼 J 가 P 밖의 원소를 품는 경우]
$R = B = \mathbb{Z}$([[ring-examples|환의 예]])이고 $P = 2\mathbb{Z}$, $J = 3\mathbb{Z}$라 합시다. $J \subseteq Q$이고 $Q \cap R = P$이면 $3 \in P$가 되어 모순입니다. (1)의 조건 $J \cap R \subseteq P$는 필요합니다.
:::

## 확인 질문

:::check[(3)의 (ii)에서 이웃한 두 Pᵢ 가 서로 다르면 이웃한 두 Qᵢ 도 서로 다른가?]
그렇습니다. $Q_i = Q_{i+1}$이면 $P_i = Q_i \cap R = Q_{i+1} \cap R = P_{i+1}$입니다. 따라서 $R$의 소 아이디얼의 사슬은 같은 길이의 사슬로 올라갑니다.
:::

:::check[F 가 체이고 B 가 원소가 유한 개인 가환환이며 F 가 1 을 품는 B 의 부분환이면 누워 있기는 무엇을 말하는가?]
$B$는 $F$-가군으로 유한생성이므로 $F$의 유한 확대이고, 원소가 유한 개이므로 극대 조건을 갖습니다. $F$의 소 아이디얼은 $\{0\}$뿐이므로, 누워 있기는 $B$에 소 아이디얼이 적어도 하나 있다는 말이 됩니다.
:::
