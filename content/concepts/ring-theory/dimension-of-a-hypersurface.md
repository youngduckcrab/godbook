---
title: 초곡면의 크룰 차원과 평면의 소 아이디얼
title_en: Krull Dimension of a Hypersurface and the Prime Ideals of the Plane
aliases: [초곡면의 차원, 이변수 다항식환의 소 아이디얼, dimension of a hypersurface, prime ideals of the plane]
kind: theorem
field: ring-theory
msc: ["13C15", "13F20"]
level: undergrad
summary: 체 위의 부정원 n 개의 다항식환을 상수가 아닌 다항식 하나로 나눈 환의 크룰 차원은 n − 1 이다. 부정원이 둘이면 소 아이디얼은 영 아이디얼, 기약 다항식 하나가 생성한 것, 극대 아이디얼의 세 가지뿐이다.
requires: [field, integral-domain, ideal, maximal-and-prime-ideals, ideals-of-a-quotient-ring, divisibility-in-integral-domains, uniqueness-when-irreducibles-are-prime, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, maximal-condition-on-submodules, minimal-prime-ideals, finitely-generated-algebra, nagata-change-of-variables, noether-normalization, krull-dimension, dimension-of-a-polynomial-ring-over-a-field, dimension-and-algebraic-independence, height-of-a-prime-ideal]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Noether normalization, Lemma 00OX, algebra.tex:28014–28040; Lemma 00OY, algebra.tex:28042–28072; 절 Factorization, Lemma 0AFT, algebra.tex:29476–29500; 절 Dimension, Lemma 00KW, algebra.tex:14700–14717; 절 Examples of spectra of rings, Example 00F0, algebra.tex:4896–4936"
    checked: original
    note: "(1)은 Lemma 00OX 의 유한 확대와, 정규화의 길이가 차원이라는 Lemma 00OY 를 함께 쓴 것이다. (2)는 유일 인수분해 정역에서 높이가 1 인 소 아이디얼을 말하는 Lemma 0AFT 를 다항식환에 쓴 것이다. (3)과 (4)는 이 둘에서 직접 증명했다. Lemma 00KW 는 뇌터 국소환을 극소 소 아이디얼에 속하지 않는 원소 하나로 나누면 차원이 1 줄어든다는 것으로, (1)과 같은 꼴의 진술이다. (3)의 분류는 k[x, y] 의 소 아이디얼을 모두 적는 Example 00F0 과 겹친다. 출처는 k(x)[y] 의 유클리드 알고리즘으로 주 아이디얼이 아닌 것이 (p, f) 꼴임을 보이고, 이 항목은 사슬의 길이로 나눈다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고, 이 항목들에서 새로 쓴 증명과 끝의 경우(부정원 0 개·1 개, 체, 단위 아이디얼)를 다시 따졌다. 출처의 줄 번호를 원문에서 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n \ge 1$이며 $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $P$는 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환의 성질]]의 (5)에 의해 유일 인수분해 정역이다. "$f$가 기약"은 $f$가 $P$의 [[divisibility-in-integral-domains|기약원]]이라는 뜻이다. 크룰 차원은 [[krull-dimension|소 아이디얼의 사슬과 크룰 차원]], 높이는 [[height-of-a-prime-ideal|소 아이디얼의 높이]]의 것이다. $f \in P$가 상수 다항식이 아니라 하자. 다음이 성립한다.

1. (초곡면의 크룰 차원) $\operatorname{kdim} P/fP = n - 1$이다. $n = 1$일 때도 성립한다.
2. (기약 다항식)
   - (i) $f$가 기약이면 $fP$는 소 아이디얼이고 $\operatorname{ht} fP = 1$이다. 따라서 $\operatorname{ht} fP + \operatorname{kdim} P/fP = \operatorname{kdim} P$이다.
   - (ii) $fP$ 위의 [[minimal-prime-ideals|극소 소 아이디얼]]은 정확히 $g \mid f$인 기약 다항식 $g$에 대한 $gP$이다. 이들의 높이는 모두 $1$이다.
3. (부정원이 둘일 때의 소 아이디얼) $n = 2$라 하자. $P$의 소 아이디얼은 다음 셋 가운데 정확히 하나이다.
   - (가) $\{0\}$. 높이는 $0$이다.
   - (나) 기약 다항식 $g$에 대한 $gP$. 높이는 $1$이고, 극대 아이디얼이 아니다.
   - (다) [[maximal-and-prime-ideals|극대 아이디얼]]. 높이는 $2$이고, 주 아이디얼이 아니다.
4. (평면곡선의 환) $n = 2$이고 $f$가 기약이라 하자. $A = P/fP$는 [[maximal-condition-on-submodules|극대 조건]]을 갖는 [[integral-domain|정역]]이고 체가 아니며 $\operatorname{kdim} A = 1$이다. $f$를 원소로 갖는 $P$의 소 아이디얼은 $fP$와, $f$를 원소로 갖는 극대 아이디얼뿐이다. 따라서 $\{0\}$이 아닌 $A$의 소 아이디얼은 모두 극대 아이디얼이다.
:::

:::english
Let $k$ be a field, $n \ge 1$, and let $P = k[X_1, \dots, X_n]$ be the polynomial ring in several variables. By (5) of properties of polynomial rings in several variables, $P$ is a unique factorization domain. "$f$ is irreducible" means that $f$ is an irreducible element of $P$. The Krull dimension is as in chains of prime ideals and Krull dimension, and the height is as in the height of a prime ideal. Let $f \in P$ not be a constant polynomial. The following hold.

1. (Krull dimension of a hypersurface) $\operatorname{kdim} P/fP = n - 1$. This holds also for $n = 1$.
2. (Irreducible polynomials)
   - (i) If $f$ is irreducible, then $fP$ is a prime ideal and $\operatorname{ht} fP = 1$. Hence $\operatorname{ht} fP + \operatorname{kdim} P/fP = \operatorname{kdim} P$.
   - (ii) The minimal prime ideals over $fP$ are exactly the $gP$ for irreducible polynomials $g$ with $g \mid f$. All of them have height $1$.
3. (Prime ideals for two indeterminates) Let $n = 2$. A prime ideal of $P$ is exactly one of the following three.
   - (a) $\{0\}$. Its height is $0$.
   - (b) $gP$ for an irreducible polynomial $g$. Its height is $1$ and it is not a maximal ideal.
   - (c) A maximal ideal. Its height is $2$ and it is not a principal ideal.
4. (The ring of a plane curve) Let $n = 2$ and let $f$ be irreducible. Then $A = P/fP$ is an integral domain with the maximal condition, is not a field, and satisfies $\operatorname{kdim} A = 1$. The prime ideals of $P$ containing $f$ are only $fP$ and the maximal ideals containing $f$. Hence all prime ideals of $A$ other than $\{0\}$ are maximal.
:::

## 직관

$n$차원 공간에서 방정식 하나를 놓으면 차원이 하나 줄어든다고 기대합니다. 평면에서 방정식 하나는 곡선을, 공간에서 방정식 하나는 곡면을 줍니다. (1)은 이 기대가 크룰 차원에서 정확히 맞는다는 말입니다. 실수의 그림으로 보면 $X^2 + Y^2 = 0$이 점 하나여서 기대가 깨지는 것처럼 보이지만, 환 $\mathbb{R}[X, Y]/(X^2 + Y^2)$의 크룰 차원은 $1$입니다. 크룰 차원은 실수의 점만 세지 않기 때문입니다.

부정원이 둘이면 소 아이디얼을 모두 말할 수 있습니다. 평면 전체, 나뉘지 않는 곡선 하나, 점 하나입니다. 곡선 위에서 다시 한 걸음 내려가면 곧바로 점이 됩니다. 이것이 (4)이고, 곡선의 환이 정수의 환 $\mathbb{Z}$와 닮은 첫째 점입니다. 두 환 모두 $\{0\}$이 아닌 소 아이디얼이 모두 극대 아이디얼입니다.

## 증명

:::idea
$P/fP$의 뇌터 정규화를 거듭제곱을 더하는 대입으로 바로 얻어 (1)을 보이고, $\{0\}$이 아닌 소 아이디얼은 기약 다항식을 품는다는 것과 길이를 함께 써서 (3)을 얻는다.
:::

:::hint
(3) 소 아이디얼 $Q$가 $gP$보다 크고 극대 아이디얼이 아니라면 길이 $3$인 사슬을 만들 수 있습니다.
:::

:::proof
**1.** $f$의 지수가 모두 자연수 $N$보다 작다고 하자. [[nagata-change-of-variables|거듭제곱을 더해 모닉으로 만들기]]의 (4)의 $y_1, \dots, y_{n-1}$은 [[noether-normalization|뇌터 정규화]]의 정의에 의해 유한생성 가환 $k$-대수 $P/fP$의 길이 $n - 1$인 뇌터 정규화이다. [[dimension-and-algebraic-independence|유한생성 대수의 크룰 차원과 대수적 독립]]의 (1)에 의해 $\operatorname{kdim} P/fP = n - 1$이다.

**2.** (i) 소 아이디얼의 높이의 (6)의 (ii)에 의해 $fP$는 높이가 $1$인 소 아이디얼이다($fP$가 소 아이디얼인 것은 [[uniqueness-when-irreducibles-are-prime|기약원이 소원일 때 분해의 유일성]]의 (2)와 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (7)이다). (1)과 [[dimension-of-a-polynomial-ring-over-a-field|체 위 다항식환의 크룰 차원]]의 (2)에 의해 $1 + (n - 1) = n$이다. (ii) $g \mid f$이고 $g$가 기약이면 (i)에 의해 $gP$는 높이가 $1$인 소 아이디얼이고 $fP \subseteq gP$이다. $fP \subseteq Q \subseteq gP$인 소 아이디얼 $Q$는 $f \ne 0$이므로 $\{0\}$이 아니고, $Q \ne gP$이면 $\{0\}, Q, gP$가 길이 $2$인 사슬이 되어 모순이다. 따라서 $gP$는 $fP$ 위의 극소 소 아이디얼이다. 거꾸로 $Q$가 $fP$ 위의 극소 소 아이디얼이면, 높이의 (6)의 (i)에 의해 $g \mid f$이고 $g \in Q$인 기약 다항식 $g$가 있다. $fP \subseteq gP \subseteq Q$이고 $gP$는 소 아이디얼이므로 $Q = gP$이다.

**3.** $Q$가 $P$의 소 아이디얼이고 $Q \ne \{0\}$이라 하자. 높이의 (6)의 (i)에 의해 $g \in Q$인 기약 다항식 $g$가 있고 $gP \subseteq Q$이다. $Q \ne gP$라 하자. $Q$가 극대 아이디얼이 아니면, $P$가 [[finitely-generated-algebra|유한생성 대수]]의 (4)에 의해 극대 조건을 가지므로 극대 조건의 (4)에 의해 $Q \subseteq M$, $Q \ne M$인 극대 아이디얼 $M$이 있고 $\{0\}, gP, Q, M$은 길이 $3$인 사슬이 된다. $\operatorname{kdim} P = 2$이므로 모순이다. 따라서 모든 소 아이디얼은 (가), (나), (다) 가운데 하나이다.

높이와, 셋이 서로 겹치지 않음을 보이자. (가)의 높이는 높이의 (2)에 의해 $0$이고 (나)의 높이는 (2)의 (i)에 의해 $1$이다. $g$가 기약이면 (1)에 의해 $\operatorname{kdim} P/gP = 1$이므로 $P/gP$는 체가 아니고 $gP$는 극대 아이디얼이 아니다. $M$이 극대 아이디얼이라 하자. $P$의 부정원 $X_1$은 $0$이 아니고 가역원이 아니므로 $P$는 체가 아니고 $M \ne \{0\}$이다. 앞에서처럼 $g \in M$인 기약 다항식 $g$가 있고, $gP$는 극대 아이디얼이 아니므로 $gP \ne M$이다. $\{0\}, gP, M$이 사슬이므로 $\operatorname{ht} M \ge 2$이고, $\operatorname{kdim} P = 2$이므로 높이의 (4)의 (i)에 의해 $\operatorname{ht} M = 2$이다. $M = hP$인 $h$가 있다면 $g = hu$인 $u \in P$가 있고, $h$는 가역원이 아니며 $g$는 기약이므로 $u$가 가역원이 되어 $M = gP$이다. 이것은 모순이므로 $M$은 [[ideal|주 아이디얼]]이 아니다.

**4.** (2)의 (i)에 의해 $A$는 정역이고, 유한생성 대수의 (4)에 의해 극대 조건을 가지며, (1)에 의해 $\operatorname{kdim} A = 1$이다. 체의 크룰 차원은 $0$이므로 $A$는 체가 아니다. $Q$가 $f$를 원소로 갖는 소 아이디얼이면 $Q \ne \{0\}$이므로 (3)에 의해 극대 아이디얼이거나 $Q = gP$이다. 뒤의 경우 $f = gu$이고 $f$와 $g$가 기약이므로 $u$는 가역원이고 $Q = fP$이다. 마지막 문장은 [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (2)와 (4)에서 나온다.
:::

## 예시와 반례

:::example[타원곡선 모양의 식]
$P = \mathbb{Q}[X, Y]$이고 $f = Y^2 - X^3 + X$라 합시다. $f$는 $Y$에 관한 이차식이고 $X^3 - X$는 $\mathbb{Q}[X]$에서 제곱이 아니므로 기약입니다. $A = P/fP$의 크룰 차원은 $1$이고, 점 $(0, 0)$은 $X$와 $Y$의 잉여류가 생성하는 극대 아이디얼을 줍니다.
:::

:::example[나뉘는 곡선]
$f = XY(X - Y) \in k[X, Y]$이면 $P/fP$의 크룰 차원은 $1$이고, $fP$ 위의 극소 소 아이디얼은 $XP$, $YP$, $(X - Y)P$ 셋입니다. 원점을 지나는 세 직선입니다. 거듭제곱을 붙여 $X^2Y(X - Y)^3$으로 바꾸어도 극소 소 아이디얼은 그대로입니다.
:::

:::counterexample[방정식을 둘 놓으면 둘 줄어드는가]
$k[X, Y, Z]$에서 $XZ$와 $YZ$ 둘로 생성한 아이디얼로 나눈 환의 크룰 차원은 $1$이 아니라 $2$입니다. 평면 $Z = 0$이 두 식을 모두 만족하기 때문입니다. 방정식 하나에 대한 (1)을 되풀이해 쓸 수는 없습니다.
:::

:::counterexample[부정원이 셋이면]
$k[X, Y, Z]$에서 $(X, Y)$는 $\{0\}$도 아니고 기약 다항식 하나로 생성되지도 않으며 극대 아이디얼도 아닙니다. 높이가 $2$이고 직선을 나타냅니다. (3)의 분류는 부정원이 둘일 때의 것입니다.
:::

## 확인 질문

:::check[n = 1 이면 (1)과 (2)는 무엇을 말하는가?]
$k[X_1]/(f)$는 $k$ 위에서 유한차원이고 크룰 차원이 $0$이라는 말입니다. $f$가 기약이면 $(f)$는 높이가 $1$인 소 아이디얼이고, $\operatorname{kdim} k[X_1] = 1$이므로 극대 아이디얼이기도 합니다.
:::

:::check[k[X, Y] 에서 X 와 Y 로 생성한 아이디얼이 주 아이디얼이 아닌 까닭을 차원으로 말하면?]
$(X, Y)$로 나눈 환은 $k$이므로 이 아이디얼은 극대 아이디얼입니다. (3)에 의해 극대 아이디얼은 높이가 $2$이고, 다항식 하나로 생성되는 소 아이디얼의 높이는 $1$ 이하이므로 주 아이디얼일 수 없습니다.
:::
