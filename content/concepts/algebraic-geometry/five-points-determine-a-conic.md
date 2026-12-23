---
title: 다섯 점을 지나는 이차곡선
title_en: Five Points Determine a Conic
aliases: [다섯 점이 정하는 이차곡선, five points determine a conic, conic through five points]
kind: theorem
field: algebraic-geometry
msc: ["14N05", "51N15"]
level: undergrad
summary: 사영평면의 다섯 점을 지나는 이차곡선은 언제나 있다. 서로 다른 다섯 점이면 그런 곡선이 하나뿐인 것은 어느 네 점도 한 직선 위에 있지 않을 때와 같고, 어느 세 점도 한 직선 위에 있지 않으면 그 곡선은 기약이다. 아무 체에서나 성립한다.
requires: [field, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, projective-plane-over-a-field, lines-in-the-projective-plane, plane-algebraic-curve, line-and-plane-curve, parametrization-of-a-conic]
proof: full
sources:
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, 식 (1)과 그 뒤의 문단, p.10"
    checked: original
    note: "출처는 이차곡선의 여섯 계수가 점 하나를 지날 때마다 일차방정식 하나를 만족해야 한다는 것과, 다섯 점이 'general position' 에 있으면 해공간이 1 차원이어서 곡선이 하나라는 것을 적는다. 진술 (1)과 증명이 이것이다. 진술 (2)는 그 조건을 어느 네 점도 한 직선 위에 있지 않다는 말로 바꾸어 필요충분조건으로 증명한다."
  - ref: traves-converse-pascal
    loc: "3절 A Generalization of the Braikenridge–Maclaurin Theorem, Theorem 7 의 증명, p.11"
    checked: original
    note: "출처는 복소수 위에서 네 점이 한 직선 위에 있지 않은 다섯 점을 지나는 이차곡선이 하나뿐이라는 것을, 두 곡선이 베주 정리에 의해 공통 성분을 갖고 그것이 직선이면 나머지 두 점이 남은 직선을 정한다는 말로 보인다. 진술 (2)의 한 방향이다. 이 항목은 베주 정리 대신 기약 이차곡선의 매개식을 쓰고 바탕을 아무 체로 한다."
  - ref: ciliberto-miranda-pascal
    loc: "1절 Points on rational normal curves, 첫 문단, p.2; 1.1절의 Theorem 1 뒤, p.2–3"
    checked: original
    note: "출처는 어느 셋도 한 직선 위에 있지 않은 점들이 이차곡선 위에 있으면 그 곡선이 기약이라는 것과, 여섯 점이 이차곡선 위에 있을 조건이 여섯 단항식의 값으로 만든 6 × 6 행렬식이 0 이라는 것임을 적는다. 진술 (3)의 (i)이 앞의 것에 해당한다. 1절의 첫 문단은 d 차원 사영공간에서 일반 위치에 있는 d + 3 개의 점을 지나는 d차 유리 정규 곡선이 하나라는 사실을 적는다. d = 2 인 경우가 다섯 점과 이차곡선이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "19절의 Exercise 3, p.88; 20절 Rational surfaces. Del Pezzo surfaces., k = 5 인 경우, p.92"
    checked: original
    note: "출처는 일반 위치에 있는 다섯 점을 모두 지나는 이차곡선이 하나라는 것을 문제의 설정으로 쓴다. p.92 도 다섯 점을 지나는 그 이차곡선을 증명 없이 쓴다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "1.5절의 Exercise 1.5.8 (b), p.18"
    checked: original
    note: "출처는 두 직선의 합집합이 아닌 서로 다른 두 이차곡선이 실수 평면에서 많아야 몇 개의 점에서 만나는지 묻는다. 서로 다른 두 기약 이차곡선의 공통점이 넷 이하라는 것이 (2)의 증명의 둘째 경우에 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $\mathbb{P}^2(k)$는 [[projective-plane-over-a-field|체 위의 사영평면]], 직선과 "한 직선 위에 있다"는 [[lines-in-the-projective-plane|사영평면의 직선]], 곡선, 기약, "지난다", 직선의 식은 [[plane-algebraic-curve|사영평면의 대수곡선]], 이차곡선과 "매개화한다"는 [[parametrization-of-a-conic|기약 이차곡선의 매개화]]의 것이다. $C$와 $cC$($c \in k$, $c \ne 0$)는 같은 곡선이다.

1. (있다) $P_1, \dots, P_5$가 $\mathbb{P}^2(k)$의 점이면(서로 같은 점이 있어도 된다) 이 다섯 점을 모두 지나는 이차곡선이 있다.

(2)–(4)에서 $P_1, \dots, P_5$는 서로 다른 다섯 점이다.

2. (하나뿐일 조건) $P_1, \dots, P_5$를 모두 지나는 이차곡선이 정확히 하나인 것은 정확히 이 가운데 어느 네 점도 한 직선 위에 있지 않을 때이다.
3. (하나뿐일 때의 모양) 어느 네 점도 한 직선 위에 있지 않다고 하고, $C$가 다섯 점을 지나는 이차곡선이라 하자.
   - (i) 어느 세 점도 한 직선 위에 있지 않으면 $C$는 기약이고, $C$를 매개화하는 $M \in GL_3(k)$가 있다.
   - (ii) 다섯 점 가운데 세 점이 직선 $\ell$ 위에 있으면, 나머지 두 점을 지나는 직선 $\ell'$은 $\ell$과 다르고 $C = LL'$이다. 여기서 $L$은 $\ell$의 식, $L'$은 $\ell'$의 식이다.

   따라서 $C$가 기약인 것은 정확히 어느 세 점도 한 직선 위에 있지 않을 때이다.
4. (네 점이 한 직선 위에 있을 때) $P_1, P_2, P_3, P_4$가 직선 $\ell$ 위에 있고 $L$이 $\ell$의 식이라 하자. 다섯 점을 지나는 이차곡선은 정확히 다음과 같은 $LL'$이고, $L'$은 직선 $\ell'$의 식이다.
   - (i) $P_5$가 $\ell$ 위에 있지 않으면 $\ell'$은 $P_5$를 지나는 직선이다.
   - (ii) $P_5$도 $\ell$ 위에 있으면 $\ell'$은 아무 직선이어도 된다.

   $\ell'$이 다르면 곡선도 다르므로, 어느 경우에나 다섯 점을 지나는 이차곡선이 셋 이상 있다.
5. (세 점씩 한 직선 위에 있지 않은 다섯 점) 어느 세 점도 한 직선 위에 있지 않은 서로 다른 다섯 점이 $\mathbb{P}^2(k)$에 있는 것은 정확히 $k$의 원소가 넷 이상일 때이다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$ the polynomial ring. $\mathbb{P}^2(k)$ is that of the entry on the projective plane over a field; lines and "lie on one line" are those of the entry on lines in the projective plane; curves, irreducible curves, "passes through" and equations of lines are those of the entry on algebraic curves in the projective plane; conics and "parametrizes" are those of the entry on the parametrization of an irreducible conic. $C$ and $cC$ ($c \in k$, $c \ne 0$) are the same curve.

1. (Existence) If $P_1, \dots, P_5$ are points of $\mathbb{P}^2(k)$ (some of them may be equal), there is a conic that passes through all five points.

In (2)–(4), $P_1, \dots, P_5$ are five distinct points.

2. (When there is only one) There is exactly one conic through all of $P_1, \dots, P_5$ exactly when no four of them lie on one line.
3. (Its shape when there is only one) Suppose that no four of the points lie on one line, and let $C$ be a conic through the five points.
   - (i) If no three of the points lie on one line, then $C$ is irreducible and there is $M \in GL_3(k)$ that parametrizes $C$.
   - (ii) If three of the five points lie on a line $\ell$, then the line $\ell'$ through the other two points is different from $\ell$ and $C = LL'$, where $L$ is an equation of $\ell$ and $L'$ is an equation of $\ell'$.

   Hence $C$ is irreducible exactly when no three of the points lie on one line.
4. (Four points on one line) Let $P_1, P_2, P_3, P_4$ lie on a line $\ell$ and let $L$ be an equation of $\ell$. The conics through the five points are exactly the following $LL'$, where $L'$ is an equation of a line $\ell'$.
   - (i) If $P_5$ does not lie on $\ell$, then $\ell'$ is a line through $P_5$.
   - (ii) If $P_5$ also lies on $\ell$, then $\ell'$ may be any line.

   Different $\ell'$ give different curves, so in either case there are at least three conics through the five points.
5. (Five points with no three on one line) There are five distinct points in $\mathbb{P}^2(k)$ no three of which lie on one line exactly when $k$ has at least four elements.
:::

## 직관

이차곡선의 식에는 항이 여섯 가지 있고, 상수배는 같은 곡선이므로 실제로 고를 수 있는 것은 다섯 가지입니다. 점 하나를 지나라는 조건은 계수에 관한 일차방정식 하나입니다. 그래서 다섯 점을 지나는 곡선은 언제나 있고, 다섯 방정식이 서로 겹치지 않으면 하나뿐입니다.

방정식이 겹치는 일은 네 점이 한 직선 위에 있을 때 일어납니다. 이차곡선이 한 직선의 점을 셋 지나면 그 직선을 통째로 품으므로, 넷째 점을 지나라는 조건은 이미 채워진 조건입니다. 정리의 (2)는 겹치는 경우가 이것뿐이라고 말합니다.

어느 네 점도 한 직선 위에 있지 않다는 가정은 증명의 두 자리에서 쓰입니다. 세 점이 한 직선 위에 있을 때에는 나머지 두 점이 그 직선 밖에 있어 남은 직선을 정한다는 데에 쓰입니다. 어느 세 점도 한 직선 위에 있지 않을 때에는 이 가정이 저절로 채워지고, 그 대신 기약인 두 이차곡선이 다섯 점에서 만날 수 없다는 것이 쓰입니다.

## 증명

:::idea
계수의 연립일차방정식에서 있다는 것이 나온다. 하나뿐이라는 것은 세 점이 한 직선 위에 있는지로 나누어 보인다. 있으면 그 직선의 식을 떼어 내고, 없으면 곡선이 기약이므로 매개식을 써서 다른 이차곡선과의 공통점을 센다.
:::

:::hint
이차곡선이 한 직선의 점을 셋 지나면 그 직선의 식은 곡선의 식과 어떤 관계입니까?
:::

:::hint
다섯 점이 두 직선 위에 나뉘어 있으면 한 직선에는 적어도 몇 개가 있습니까?
:::

:::proof
$C$가 이차곡선이고 $L$이 직선 $\ell$의 식일 때, $\ell$ 위의 서로 다른 세 점이 $C$ 위에 있으면 [[line-and-plane-curve|직선과 곡선의 교점]]의 (3)에 의해 $L \mid C$이다. 이때 $C = LL'$이고 $L'$은 $1$차 동차다항식, 곧 직선의 식이다. 이것을 (*)라 하자.

**(1)의 증명.** $2$차 동차다항식은 $X^2, Y^2, Z^2, XY, XZ, YZ$의 계수를 차례로 적은 $c \in k^6$으로 정해진다. $P_i = [p_i]$라 하자. 이 다항식이 $p_i$에서 $0$이라는 것은 $c$에 관한 일차방정식이다. $i = 1, \dots, 5$의 방정식을 모으면 $Bc = 0$이고 $B$는 $5 \times 6$ 행렬이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)과 (4)의 (iii)에 의해 $\operatorname{rank} B \le 5$이고 [[matrices-and-linear-maps-over-a-field|선형사상]] $T_B$의 핵의 차원은 $1$ 이상이다. 따라서 $Bc = 0$이고 $c \ne 0$인 $c$가 있고, 이것이 다섯 점을 지나는 이차곡선을 준다.

**(3)의 (ii)와 이때의 유일성.** 어느 네 점도 한 직선 위에 있지 않고 세 점이 $\ell$ 위에 있다고 하자. 나머지 두 점은 $\ell$ 위에 있지 않으므로 두 점을 지나는 직선 $\ell'$은 $\ell$과 다르다. $C$가 다섯 점을 지나는 이차곡선이면 (*)에 의해 $C = LL_1$이고 $L_1$은 직선의 식이다. 나머지 두 점에서 $L$은 $0$이 아니므로 $L_1$이 $0$이고, 그 직선은 $\ell'$이다. 따라서 $L_1$은 $L'$의 상수배이고 $C$는 $LL'$과 같은 곡선이다. 다섯 점을 지나는 이차곡선은 이것 하나이다.

**(3)의 (i)과 이때의 유일성.** 어느 세 점도 한 직선 위에 있지 않다고 하고 $C$가 다섯 점을 지나는 이차곡선이라 하자. $C$가 기약이 아니면 사영평면의 대수곡선의 (3)에 의해 $C$는 두 직선의 식의 곱이고 다섯 점은 두 직선 위에 나뉘어 있으므로, 한 직선 위에 다섯 점 가운데 셋 이상이 있다. 이것은 가정과 어긋난다. 따라서 $C$는 기약이다. $C$ 위에 점이 둘 이상 있으므로 기약 이차곡선의 매개화의 (4)에 의해 $C$를 매개화하는 $M$이 있다. $C'$도 다섯 점을 지나는 이차곡선이라 하자. $C \nmid C'$이면 기약 이차곡선의 매개화의 (5)의 (iii)에 의해 $C$와 $C'$ 위에 모두 있는 점은 많아야 넷이므로 모순이다. 따라서 $C \mid C'$이고, 차수가 같으므로 $C'$은 $C$의 $0$이 아닌 상수배이다.

(3)의 마지막 문장은 (i)과 (ii)에서 나온다. (ii)의 $LL'$은 기약이 아니기 때문이다.

**(4)의 증명.** $C$가 다섯 점을 지나면 (*)에 의해 $C = LL'$이고 $L'$은 직선 $\ell'$의 식이다. $P_5$가 $\ell$ 위에 있지 않으면 $L'$이 $P_5$에서 $0$이어야 하므로 $\ell'$은 $P_5$를 지난다. 거꾸로 (i)이나 (ii)의 $\ell'$에 대하여 $LL'$은 다섯 점에서 $0$이다. $LL'$과 $LL''$이 같은 곡선이면 $S$가 [[total-degree-and-homogeneous-polynomials|정역]]이므로 $L'$과 $L''$은 서로 상수배이고 두 직선은 같다. 사영평면의 직선의 (7)의 (ii)에 의해 어느 체에서나 $P_5$를 지나는 직선이 셋 이상 있다.

**(2)의 증명.** 어느 네 점도 한 직선 위에 있지 않으면 (1)과 앞의 두 유일성에 의해 정확히 하나이다. 네 점이 한 직선 위에 있으면 (4)에 의해 셋 이상이다.

**(5)의 증명.** 그런 다섯 점이 있으면 (1)과 (3)의 (i)에 의해 다섯 점을 지나고 매개화되는 이차곡선 $C$가 있다. $k$가 유한집합이면 기약 이차곡선의 매개화의 (3)의 (i)에 의해 $C$ 위의 점은 $|k| + 1$개이므로 $|k| + 1 \ge 5$이다. 거꾸로 $k$의 원소가 넷 이상이면 $XZ - Y^2$ 위에 점이 다섯 개 이상 있고, 같은 항목의 (3)의 (ii)에 의해 그 가운데 어느 세 점도 한 직선 위에 있지 않다.
:::

## 예시와 반례

:::example[좌표를 넣어 구한 이차곡선]
$\mathbb{Q}$ 위에서 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$, $[1 : 1 : 1]$, $[1 : 2 : 3]$을 지나는 이차곡선을 구합시다. 앞의 세 점에서 $X^2$, $Y^2$, $Z^2$의 계수가 $0$이므로 식은 $aXY + bXZ + cYZ$입니다. 나머지 두 점은 $a + b + c = 0$과 $2a + 3b + 6c = 0$을 줍니다. 해는 $(a, b, c) = (3, -4, 1)$의 상수배뿐이므로 곡선은
$$
3XY - 4XZ + YZ
$$
하나입니다. 다섯 점 가운데 어느 셋도 한 직선 위에 있지 않으므로 이 곡선은 기약입니다.
:::

:::example[원소가 두 개인 체의 다섯 점]
$k = \mathbb{Z}_2$이면 직선마다 점이 셋이므로 네 점이 한 직선 위에 있는 일이 없습니다. (2)에 의해 $\mathbb{P}^2(k)$의 일곱 점에서 고른 어느 다섯 점이든 그것을 지나는 이차곡선은 하나뿐입니다. (5)에 의해 다섯 점 가운데 세 점은 반드시 한 직선 위에 있으므로, 그 곡선은 언제나 서로 다른 두 직선의 식의 곱입니다. 두 직선의 점은 모두 $3 + 3 - 1 = 5$개이고 이것이 처음의 다섯 점입니다. 다섯 점을 고르는 방법과 서로 다른 두 직선을 고르는 방법은 모두 $21$가지로 같습니다.
:::

:::counterexample[네 점이 한 직선 위에 있는 다섯 점]
$\mathbb{P}^2(\mathbb{R})$의 좌표평면에서 $(0, 0)$, $(1, 0)$, $(2, 0)$, $(3, 0)$, $(0, 1)$을 봅시다. 앞의 네 점은 직선 $y = 0$ 위에 있습니다. $(a, b) \ne (0, 0)$이면 $Y(aX + b(Y - Z))$는 다섯 점을 모두 지나는 이차곡선입니다. $[a : b]$마다 다른 곡선이므로 다섯 점을 지나는 이차곡선은 무한히 많습니다.
:::

## 확인 질문

:::check[서로 다른 여섯 점을 지나는 이차곡선도 언제나 있습니까?]
그렇지 않습니다. 첫 예의 다섯 점에 $[1 : -1 : 1]$을 더해 봅시다. 다섯 점을 지나는 이차곡선은 $3XY - 4XZ + YZ$뿐이고, $(1, -1, 1)$에서 그 값은 $-3 - 4 - 1 = -8$입니다. 따라서 여섯 점을 모두 지나는 이차곡선은 없습니다.
:::

:::check[다섯 점 가운데 두 점이 같으면 이차곡선이 하나뿐일 수 있습니까?]
없습니다. 이때 서로 다른 점은 많아야 넷이므로 (1)의 증명에서 방정식이 네 개만 있으면 됩니다. 미지수가 여섯이므로 해공간의 차원은 $2$ 이상이고, 그 안의 일차독립인 두 해는 서로 상수배가 아니므로 다른 두 이차곡선을 줍니다.
:::
