---
title: 정수적 확대의 비교 불가능성
title_en: Incomparability in Integral Extensions
aliases: [비교 불가능성, incomparability, incomparability theorem]
kind: theorem
field: ring-theory
msc: ["13B21", "13A15"]
level: undergrad
summary: 정수적 확대에서 한 소 아이디얼 위에 있는 서로 다른 두 소 아이디얼은 어느 쪽도 다른 쪽을 포함하지 않는다. 위의 소 아이디얼이 극대인 것과 아래로 내린 것이 극대인 것은 같다.
requires: [ideal, integral-domain, quotient-ring, maximal-and-prime-ideals, integral-element-over-a-ring, integral-extension-basic-properties, lying-over-and-going-up]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Finite and integral ring extensions, Lemma 00GS 의 (3), algebra.tex:7788–7817; Lemma 00GT, algebra.tex:7819–7836; 절 Homomorphisms and dimension, Lemma 00OI, algebra.tex:27352–27363"
    checked: original
    note: "(2)는 Lemma 00GT 이다. 출처는 공통의 상 위의 올에 해당하는 체 위의 정수적 대수로 옮겨 보인다. 이 항목은 몫환 B/Q 의 0 이 아닌 원소가 R 의 상에 0 이 아닌 배수를 갖는다는 것으로 (1)을 보이고 (2)를 얻는다. Lemma 00OI 는 올라가기 성질이 있는 환 준동형에서 극대 아이디얼의 역상이 극대임을 말하고 증명을 'Trivial.' 이라고만 적는다. (3)은 그 방향과 거꾸로 방향을 정수적 확대에서 함께 보인 것이다. 확인 질문 'R 이 체이고 B 가 R 의 정수적 확대이면 B 의 소 아이디얼은 모두 극대 아이디얼인가?'의 답은 Lemma 00GS 의 (3)과 같은 내용이다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Ideal/GoingUp.lean:225–229 (isMaximal_comap_of_isIntegral_of_isMaximal), 238 (IsIntegral.under_lt_under), 245 (IsIntegral.isMaximal_of_isMaximal_under), 261 (IsIntegral.under_ne_bot)"
    checked: original
    note: "238줄이 (1), 245줄이 (3)에서 Q ∩ R 이 극대이면 Q 가 극대라는 방향, 225줄이 그 거꾸로 방향, 261줄이 (4)에 해당한다. 238줄도 작은 쪽 아이디얼만 소 아이디얼이라고 가정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 환에서 정리를 전수로 셈하고, 출처 메모의 절 이름과 줄을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정수적 확대는 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 뜻이고, 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이다. "$P$ 위에 있다"는 [[lying-over-and-going-up|누워 있기와 올라가기]]의 말이다. $B$가 $R$의 정수적 확대라 하자. $R$이나 $B$가 극대 조건을 갖는다고 가정하지 않는다.

1. (내리면 달라진다) $Q$가 $B$의 소 아이디얼이고 $J$가 $Q \subseteq J$, $Q \ne J$인 $B$의 [[ideal|아이디얼]]이면, $Q \cap R \ne J \cap R$이다.
2. (비교 불가능성) $Q$와 $Q'$이 $R$의 같은 소 아이디얼 위에 있는 $B$의 소 아이디얼이고 $Q \subseteq Q'$이면 $Q = Q'$이다. 따라서 $n$이 $0$ 이상인 정수이고 $Q_0 \subseteq Q_1 \subseteq \cdots \subseteq Q_n$이 이웃한 둘이 서로 다른 $B$의 소 아이디얼의 열이면, $Q_0 \cap R \subseteq Q_1 \cap R \subseteq \cdots \subseteq Q_n \cap R$도 이웃한 둘이 서로 다른 $R$의 소 아이디얼의 열이다.
3. (극대 아이디얼) $Q$가 $B$의 소 아이디얼이라 하자. $Q$가 $B$의 극대 아이디얼인 것은 정확히 $Q \cap R$이 $R$의 극대 아이디얼일 때이다.
4. (정역) $B$가 [[integral-domain|정역]]이고 $J$가 $\{0\}$이 아닌 $B$의 아이디얼이면 $J \cap R \ne \{0\}$이다.
:::

:::english
Integral extensions are as in integral elements over a ring, and prime and maximal ideals are as in maximal and prime ideals. "Lying over $P$" is as in lying over and going up. Let $B$ be an integral extension of $R$. We do not assume that $R$ or $B$ satisfies the maximal condition.

1. (Contractions differ) If $Q$ is a prime ideal of $B$ and $J$ is an ideal of $B$ with $Q \subseteq J$ and $Q \ne J$, then $Q \cap R \ne J \cap R$.
2. (Incomparability) If $Q$ and $Q'$ are prime ideals of $B$ lying over the same prime ideal of $R$ and $Q \subseteq Q'$, then $Q = Q'$. Hence if $n \ge 0$ is an integer and $Q_0 \subseteq Q_1 \subseteq \cdots \subseteq Q_n$ is a sequence of prime ideals of $B$ in which neighbouring terms are distinct, then $Q_0 \cap R \subseteq Q_1 \cap R \subseteq \cdots \subseteq Q_n \cap R$ is also a sequence of prime ideals of $R$ in which neighbouring terms are distinct.
3. (Maximal ideals) Let $Q$ be a prime ideal of $B$. Then $Q$ is a maximal ideal of $B$ exactly when $Q \cap R$ is a maximal ideal of $R$.
4. (Integral domains) If $B$ is an integral domain and $J$ is an ideal of $B$ other than $\{0\}$, then $J \cap R \ne \{0\}$.
:::

## 직관

정수적 확대에서 $R$의 소 아이디얼 $P$ 위에는 소 아이디얼이 여럿 있을 수 있습니다. 이 정리는 그것들이 나란히 놓일 뿐 위아래로 겹치지 않는다고 말합니다. $Q$를 조금이라도 키우면 $R$에서 보이는 부분도 반드시 커집니다.

까닭은 (4)에 있습니다. 정역의 정수적 확대에서는 위의 환의 $0$이 아닌 원소마다 $R$에 드는 $0$이 아닌 배수가 있습니다. 그래서 $0$이 아닌 아이디얼은 $R$에 흔적을 남깁니다. 일반의 $Q$에서는 $Q$로 나누어 $Q$를 $0$으로 만든 뒤 같은 말을 합니다.

[[lying-over-and-going-up|누워 있기와 올라가기]]가 $R$의 열을 $B$로 올려 준다면, (2)는 $B$의 열을 길이를 잃지 않고 $R$로 내려 줍니다. 두 정리를 함께 쓰면 두 환에서 소 아이디얼을 포함관계로 쌓을 수 있는 높이를 비교할 수 있습니다.

## 증명

:::idea
$B/Q$는 정역이고 $R$의 상의 정수적 확대이다. $J$에 속하고 $Q$에 속하지 않는 $b$를 잡으면, $b + Q$의 $0$이 아닌 배수가 $R$의 상에 있다.
:::

:::hint
[[integral-extension-basic-properties|정수적 확대의 몫환과 분수환, 체]]의 (3)을 $B/Q$에 쓰세요.
:::

:::proof
**1.** $b \in J$, $b \notin Q$라 하자. [[quotient-ring|몫환]] $B/Q$는 정역이고([[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (3)), [[integral-extension-basic-properties|정수적 확대의 몫환과 분수환, 체]]의 (1)에 의해 부분환 $\overline{R} = \{r + Q : r \in R\}$의 정수적 확대이다. $b + Q \ne 0$이므로 같은 항목의 (3)에 의해 $(b + Q)(c + Q) = r + Q \ne 0$인 $c \in B$와 $r \in R$이 있다. $r - bc \in Q \subseteq J$이고 $bc \in J$이므로 $r \in J \cap R$이다. $r + Q \ne 0$이므로 $r \notin Q \cap R$이다.

**2.** $Q \ne Q'$이면 (1)에 의해 $Q \cap R \ne Q' \cap R$이므로 앞 문장을 얻는다. 뒤 문장은 이것을 이웃한 두 항에 쓴 것이다.

**3.** 정수적 확대의 몫환과 분수환, 체의 (1)에 의해 $B/Q$는 $\overline{R}$의 정수적 확대이고 $\overline{R} \cong R/(Q \cap R)$이다. $B/Q$가 정역이므로 같은 항목의 (4)에 의해 $B/Q$가 체인 것은 정확히 $\overline{R}$이, 곧 $R/(Q \cap R)$이 체일 때이다. 극대 아이디얼과 소 아이디얼의 (2)를 두 번 쓴다.

**4.** $B$가 정역이면 $\{0\}$은 $B$의 소 아이디얼이다. (1)을 $Q = \{0\}$에 쓰면 $J \cap R \ne \{0\}$이다.
:::

## 예시와 반례

:::example[한 소 아이디얼 위의 나란한 두 소 아이디얼]
$F = \mathbb{Q}$이고 $B = F[X]$, $R$이 $X$의 짝수 거듭제곱만 나오는 다항식 전체라 합시다. $B$는 $1$과 $X$로 생성되는 $R$의 유한 확대입니다. $(X - 1)B$와 $(X + 1)B$는 서로 다른 극대 아이디얼이고, 둘 다 $X^2 - 1$을 품습니다. $R$은 $X^2$을 $T$로 읽어 $F[T]$와 동형이므로 $(X^2 - 1)R$은 $R$의 극대 아이디얼이고, 두 아이디얼은 모두 그 위에 있습니다. (2)가 말하는 대로 어느 쪽도 다른 쪽을 포함하지 않습니다.
:::

:::counterexample[다항식환을 계수의 환 위에서 보기]
$F$가 체이고 $B = F[X]$, $R$이 상수 다항식 전체라 합시다. $B$의 소 아이디얼 $\{0\}$과 $XB$는 서로 다르고 $\{0\} \subseteq XB$이지만, 둘 다 $R$의 $\{0\}$ 위에 있습니다. (3)도 깨집니다. $\{0\} \cap R = \{0\}$은 체 $R$의 극대 아이디얼이지만 $\{0\}$은 $B$의 극대 아이디얼이 아닙니다. $X$는 $R$ 위에서 정수적이 아닙니다.
:::

:::counterexample[(1)에서 작은 쪽이 소 아이디얼이 아닌 경우]
$F$가 체이고 $B = F[X]/X^2F[X]$, $R$이 상수 다항식의 잉여류 전체라 합시다. $B$는 $R$의 유한 확대입니다. $x$가 $X$의 잉여류이면 $\{0\}$과 $xB$는 서로 다르지만 둘 다 $R$과의 교집합이 $\{0\}$입니다. $\{0\}$은 $x \cdot x = 0$ 때문에 $B$의 소 아이디얼이 아닙니다.
:::

## 확인 질문

:::check[R 이 체이고 B 가 R 의 정수적 확대이면 B 의 소 아이디얼은 모두 극대 아이디얼인가?]
그렇습니다. $B$의 소 아이디얼 $Q$에 대하여 $Q \cap R$은 체 $R$의 진아이디얼이므로 $\{0\}$이고, 이것은 $R$의 극대 아이디얼입니다. (3)에 의해 $Q$는 극대 아이디얼입니다.
:::

:::check[수체의 정수환에서 0 이 아닌 소 아이디얼이 극대 아이디얼이라는 것을 이 정리로 얻을 수 있는가?]
그렇습니다. 수체의 정수환은 $\iota(\mathbb{Z})$의 정수적 확대인 정역입니다. $Q \ne \{0\}$이면 (4)에 의해 $Q \cap \iota(\mathbb{Z}) \ne \{0\}$이고, $\mathbb{Z}$의 $\{0\}$이 아닌 소 아이디얼은 극대 아이디얼이므로 (3)을 쓸 수 있습니다.
:::
