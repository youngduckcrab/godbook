---
title: 케일리–바카라크 정리
title_en: Cayley–Bacharach Theorem
aliases: [아홉 점 정리, 여덟 점과 아홉째 점, 삼차곡선의 아홉 점, 샤슬의 정리 (삼차곡선), 8 ⇒ 9 Theorem, Chasles' theorem on cubics, ninth point theorem]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14N05"]
level: undergrad
summary: 차수가 m, n 인 두 곡선의 교점의 중복도의 합이 mn 일 때, 차수가 m + n − 3 이하인 곡선이 한 공통점을 뺀 나머지에서 조건을 채우고 그 한 점에서는 조건을 하나 덜 채워도, 그 점의 조건까지 저절로 채워진다. 삼차곡선 둘의 아홉 공통점 가운데 여덟을 지나는 삼차곡선이 아홉째 점도 지난다는 것이 그 경우이다. 점이 겹칠 때까지 아무 체에서나 증명한다.
requires: [field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, homogenization, lines-in-the-projective-plane, plane-algebraic-curve, multiplicity-of-a-point-on-a-curve, formal-partial-derivatives, line-and-plane-curve, quotient-by-two-coprime-forms, intersection-multiplicity, local-membership-at-a-point, properties-of-intersection-multiplicity, order-along-a-curve-at-a-simple-point, bezout-inequality, bezout-theorem, max-noether-theorem, consequences-of-bezout-theorem, characteristic-of-a-ring]
proof: full
sources:
  - ref: traves-converse-pascal
    loc: "3절 A Generalization of the Braikenridge–Maclaurin Theorem, p.10–12, Theorem 7 (8 ⇒ 9 Theorem)과 그 증명, p.12, Theorem 8 (Cayley-Bacharach); 5절 Further Reading and Exercises, Exercise 16의 9, p.24"
    checked: original
    note: "출처의 Theorem 7 은 복소사영평면의 두 삼차곡선이 서로 다른 아홉 점에서 만날 때, 그 가운데 여덟 점을 지나는 삼차곡선이 아홉째 점도 지난다는 것이다. (3)에서 m = n = 3 이고 차수가 3 인 경우이다. 출처의 증명은 여덟 점 가운데 몇 개가 직선이나 이차곡선 위에 있을 수 있는지를 따지는 귀류법이고, 이 항목의 증명은 막스 뇌터의 정리를 쓰는 다른 길이다. p.12 는 그 증명이 식이 두 식의 일차결합이라는 것까지 보였다고 덧붙인다. Theorem 8 은 증명 없이 적은 더 일반적인 진술로, 공통점의 집합을 둘로 나누고 차수가 d₁ + d₂ − 3 이하인 식의 공간의 차원을 견준다. (1)–(3)의 차수 조건 m + n − 3 이하가 이 수이고, 나눈 조각 하나가 한 점인 경우가 (3)이다. Exercise 16의 9 는 '8 ⇒ 9 Theorem' 으로 타원곡선의 덧셈의 결합법칙을 보이게 한다."
  - ref: katz-curves-in-cages
    loc: "2절 Pascal's Mystic Hexagram, p.3, Theorem 2.3 (Cage Theorem for Cubics)과 그 아래 문단; 4절, p.14–15, Theorem 4.1 (Bacharach)과 그 아래 문단"
    checked: original
    note: "출처의 Theorem 2.3 은 두 삼차곡선이 저마다 직선 셋일 때이다. 이어서 두 삼차곡선의 'complete intersection' 으로 넓힌 것을 샤슬의 정리라 부른다. Theorem 4.1 은 공통점의 집합을 둘로 나눈 진술이고, p.15 가 한 조각이 한 점일 때 삼차곡선의 아홉 점을 얻는다. 예시 '직선 셋과 직선 셋이 만나는 아홉 점'의 두 곡선은 출처가 (3 × 3)-cage 라 부르는 배열이다."
  - ref: ren-et-al-cayley-bacharach-formulas
    loc: "1절 Introduction, p.1, Theorem 1 (Cayley-Bacharach), p.2"
    checked: original
    note: "출처의 진술은 여덟 점에서 출발한다. 어느 셋도 한 직선 위에 없고 어느 여섯도 한 이차곡선 위에 없는 서로 다른 여덟 점이 있으면, 그 여덟 점을 지나는 모든 삼차곡선이 지나는 아홉째 점이 하나 있다는 것이다. 이 항목은 두 곡선에서 출발하고 그 점들의 위치에 조건을 두지 않는 대신 교점의 중복도의 합이 mn 이라고 가정한다. p.2 는 이 정리가 아무 체에서나 성립한다고 말한다."
  - ref: nuida-group-law-elliptic-curves
    loc: "1절 Introduction, p.2–3, Using the Cayley–Bacharach Theorem 문단과 Outline and properties of our proof 문단"
    checked: original
    note: "출처는 타원곡선 위의 아홉 점의 열 둘이 앞의 여덟 항을 함께 가질 때 아홉째 항도 같다는 논법을 설명하고, 점이 겹치면 교점의 중복도로 진술해야 한다고 적는다. (5)가 이 꼴이다. 출처 자신은 점이 겹치는 경우를 교점의 중복도 대신 접선의 조건으로 다룬다."
  - ref: chen-napkin
    loc: "Bonus: Bézout's theorem 장의 Applications 절, tex/alg-geom/bezout.tex:519–521"
    checked: original
    note: "출처는 파스칼 정리가 이 정리의 특별한 경우이고, 이 정리로 타원곡선의 덧셈의 결합법칙을 증명할 수 있다고 적는다. 진술과 증명은 적지 않고 독자에게 권한다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., p.44–45"
    checked: original
    note: "출처는 삼차곡선의 덧셈의 결합법칙을 다루며 여덟 점에서 0 이 되는 삼차식의 공간이 2 차원이라는 것을 쓰고, 그것을 보이지 않았으므로 'almost' 증명이라고 말한다. (4)는 차원을 세지 않고 H = cF + c′G 를 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $m, n \ge 0$이 정수이고 $F, G \in S$가 각각 $0$이 아닌 $m$차, $n$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이며 [[plane-algebraic-curve|공통인수]]가 없다고 하자. $d$차 동차다항식 전체에 $0$을 넣은 집합 $S_d$는 [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]의 것이고 $d < 0$이면 $S_d = \{0\}$이다. $\mathsf{i}_P(F, G)$는 [[intersection-multiplicity|교점의 중복도]], 공통점은 [[bezout-inequality|베주 부등식]], "점 $P$에서 $F$와 $G$의 결합이다"는 [[local-membership-at-a-point|한 점에서 두 다항식의 결합이 될 조건]]의 것이다. 점 $P$가 $F$의 [[multiplicity-of-a-point-on-a-curve|단순점]]이면 $P$를 지나는 $F$의 기약인수가 상수배를 빼고 하나뿐이다([[order-along-a-curve-at-a-simple-point|단순점에서 곡선을 따라 잰 차수]]의 (3)). 그것을 $F_P$로 쓴다. $F$가 기약이면 $F_P = F$로 둘 수 있다.

(1)–(4)에서 $\mathbb{P}^2(k)$의 모든 공통점에서의 교점의 중복도의 합이 $mn$이라고 가정하고, $T$가 공통점이라 하자. $k = \mathbb{C}$이면 [[bezout-theorem|베주 정리]]에 의해 합에 대한 가정은 늘 채워진다. (1)–(3)에서 $e$는 $0 \le e \le m + n - 3$인 정수이고 $H \in S_e$이다. $H = 0$이어도 된다.

1. (케일리–바카라크 정리) $T$가 아닌 모든 공통점에서 $H$가 $F$와 $G$의 결합이라 하자. 또 $T$를 지나는 서로 다른 두 직선의 식 $L_1$, $L_2$가 있어 $L_1H$와 $L_2H$가 $T$에서 $F$와 $G$의 결합이라 하자. 그러면
   $$
   H = AF + BG
   $$
   인 $A \in S_{e-m}$, $B \in S_{e-n}$이 있다. 따라서 $H$는 $T$에서도 $F$와 $G$의 결합이고 $H(T) = 0$이다.
2. (단순점에서 교점의 중복도로) 모든 공통점이 $F$의 단순점이고 다음이 성립한다고 하자.
   - $T$가 아닌 모든 공통점 $P$에서 $F_P \mid H$이거나 $\mathsf{i}_P(F, H) \ge \mathsf{i}_P(F, G)$이다.
   - $F_T \mid H$이거나 $\mathsf{i}_T(F, H) \ge \mathsf{i}_T(F, G) - 1$이다.

   그러면 $H = AF + BG$인 $A \in S_{e-m}$, $B \in S_{e-n}$이 있고, $F_T \mid H$이거나 $\mathsf{i}_T(F, H) \ge \mathsf{i}_T(F, G)$이다.
3. (서로 다른 $mn$개의 점) $F$와 $G$의 공통점이 서로 다른 $mn$개라 하자. $T$가 아닌 $mn - 1$개의 공통점에서 $H(P) = 0$이면 $H(T) = 0$이고, $H = AF + BG$인 $A \in S_{e-m}$, $B \in S_{e-n}$이 있다.
4. ($G$와 차수가 같은 곡선) $m \ge 3$이고 모든 공통점이 $F$의 단순점이라 하자. $H \in S_n$이 (2)의 두 조건을 만족하고 $F \nmid H$이면, $H = AF + cG$인 $A \in S_{n-m}$과 $0$이 아닌 $c \in k$가 있다. $F$와 $H$에는 공통인수가 없고, $\mathbb{P}^2(k)$의 모든 점 $P$에서
   $$
   \mathsf{i}_P(F, H) = \mathsf{i}_P(F, G)
   $$
   이다. 특히 $m = n = 3$이면 $A$는 상수이다.
5. (삼차곡선의 아홉 점) $m = n = 3$이고 $H \in S_3$이 $0$이 아니며 $F$와 $H$에도 공통인수가 없다고 하자. $P_1, \dots, P_8, T, T'$이 $F$의 단순점이라 하자. 서로 같은 점이 있어도 된다. $\mathbb{P}^2(k)$의 모든 점 $P$에서 다음 두 부등식이 성립한다고 하자.
   - $\mathsf{i}_P(F, G)$는 $P_1, \dots, P_8, T$의 아홉 항 가운데 $P$인 것의 개수 이상이다.
   - $\mathsf{i}_P(F, H)$는 $P_1, \dots, P_8, T'$의 아홉 항 가운데 $P$인 것의 개수 이상이다.

   그러면 $T = T'$이다. 또 두 부등식은 모두 등식이고, $H = aF + cG$인 $a, c \in k$, $c \ne 0$이 있다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$. Let $m, n \ge 0$ be integers, and let $F, G \in S$ be nonzero homogeneous polynomials of degrees $m$ and $n$ with no common factor. $S_d$ is the set of homogeneous polynomials of degree $d$ together with $0$, and $S_d = \{0\}$ for $d < 0$. The number $\mathsf{i}_P(F, G)$ is the intersection multiplicity, common points are those of the entry on Bézout's inequality, and "a combination of $F$ and $G$ at the point $P$" is the notion of the entry on local membership. If $P$ is a simple point of $F$, then only one irreducible factor of $F$ passes through $P$, up to constant multiples, and we denote it by $F_P$. If $F$ is irreducible, we may take $F_P = F$.

In (1)–(4) assume that the sum of the intersection multiplicities over all common points in $\mathbb{P}^2(k)$ is $mn$, and let $T$ be a common point. If $k = \mathbb{C}$, the assumption on the sum always holds by Bézout's theorem. In (1)–(3), $e$ is an integer with $0 \le e \le m + n - 3$ and $H \in S_e$, where $H = 0$ is allowed.

1. (Cayley–Bacharach theorem) Suppose that $H$ is a combination of $F$ and $G$ at every common point other than $T$, and that there are equations $L_1$, $L_2$ of two distinct lines through $T$ such that $L_1H$ and $L_2H$ are combinations of $F$ and $G$ at $T$. Then $H = AF + BG$ for some $A \in S_{e-m}$ and $B \in S_{e-n}$. Hence $H$ is a combination of $F$ and $G$ at $T$ too, and $H(T) = 0$.
2. (In terms of intersection multiplicities at simple points) Suppose that every common point is a simple point of $F$, that $F_P \mid H$ or $\mathsf{i}_P(F, H) \ge \mathsf{i}_P(F, G)$ at every common point $P$ other than $T$, and that $F_T \mid H$ or $\mathsf{i}_T(F, H) \ge \mathsf{i}_T(F, G) - 1$. Then $H = AF + BG$ for some $A \in S_{e-m}$ and $B \in S_{e-n}$, and $F_T \mid H$ or $\mathsf{i}_T(F, H) \ge \mathsf{i}_T(F, G)$.
3. ($mn$ distinct points) Suppose that $F$ and $G$ have $mn$ distinct common points. If $H(P) = 0$ at the $mn - 1$ common points other than $T$, then $H(T) = 0$, and $H = AF + BG$ for some $A \in S_{e-m}$ and $B \in S_{e-n}$.
4. (Curves of the same degree as $G$) Suppose that $m \ge 3$ and that every common point is a simple point of $F$. If $H \in S_n$ satisfies the two conditions in (2) and $F \nmid H$, then $H = AF + cG$ for some $A \in S_{n-m}$ and some nonzero $c \in k$. Moreover $F$ and $H$ have no common factor, and $\mathsf{i}_P(F, H) = \mathsf{i}_P(F, G)$ at every point $P$ of $\mathbb{P}^2(k)$. In particular, if $m = n = 3$, then $A$ is a constant.
5. (Nine points on a cubic) Let $m = n = 3$, and let $H \in S_3$ be nonzero and have no common factor with $F$. Let $P_1, \dots, P_8, T, T'$ be simple points of $F$, not necessarily distinct. Suppose that at every point $P$ of $\mathbb{P}^2(k)$ the number $\mathsf{i}_P(F, G)$ is at least the number of terms equal to $P$ among the nine terms $P_1, \dots, P_8, T$, and $\mathsf{i}_P(F, H)$ is at least the number of terms equal to $P$ among the nine terms $P_1, \dots, P_8, T'$. Then $T = T'$. Moreover both inequalities are equalities, and $H = aF + cG$ for some $a, c \in k$ with $c \ne 0$.
:::

## 직관

두 삼차곡선이 서로 다른 아홉 점에서 만난다고 합시다. 다른 삼차곡선이 이 가운데 여덟 점을 지나면 아홉째 점도 지납니다. 삼차식의 계수는 열 개이고, 점 하나를 지나라는 조건은 계수에 대한 일차방정식 하나입니다. 아무렇게나 놓은 아홉 점이라면 조건 아홉이 서로 겹치지 않을 때가 많지만, 두 삼차곡선이 만나는 아홉 점은 특별해서 여덟 조건이 아홉째 조건을 이미 품고 있습니다.

까닭은 [[max-noether-theorem|막스 뇌터의 정리]]에서 나옵니다. 공통점이 서로 다른 $mn$개이고 $H$가 $T$를 뺀 공통점을 모두 지난다고 합시다. $T$를 지나는 직선의 식 $L$을 곱하면 $LH$는 $T$도 지납니다. 그래서 $LH$는 $F$와 $G$의 결합입니다. 직선을 둘 잡아 결합 둘을 견주면, $H$의 차수가 낮을 때는 두 결합이 같은 모양일 수밖에 없고, 거기서 $L$을 지울 수 있습니다. 차수의 한계 $m + n - 3$은 이 견주기에서 남는 자유 $S_{e+2-m-n}$이 $\{0\}$이 되는 마지막 차수입니다.

점이 겹칠 때도 같은 말을 할 수 있습니다. $F$의 단순점인 공통점 $T$에서 $F$와 $G$가 교점의 중복도 $i$로 만나면 $T$에 걸린 조건을 $i$개로 세고, 그 가운데 하나를 덜 채운 것이 "$\mathsf{i}_T(F, H)$가 $i - 1$ 이상"입니다. (2)는 이때도 마지막 하나가 저절로 채워진다고 말합니다. (5)는 이것을 삼차곡선 위의 아홉 점의 열로 옮긴 것입니다. 여덟 항이 같으면 아홉째 항도 같습니다. 삼차곡선의 점에 덧셈을 줄 때 결합법칙을 이 꼴로 얻습니다.

## 증명

:::idea
$T$를 지나는 두 직선의 식 $L_1$, $L_2$에 대하여 막스 뇌터의 정리로 $L_iH = A_iF + B_iG$를 얻는다. $L_2(L_1H) = L_1(L_2H)$이므로 $(L_2A_1 - L_1A_2)F + (L_2B_1 - L_1B_2)G = 0$이고, 차수가 낮아서 두 괄호가 모두 $0$이다. $L_1$과 $L_2$에 공통인수가 없으므로 $L_1$이 $A_1$과 $B_1$을 나눈다.
:::

:::hint
$H$가 $T$에서만 조건을 다 채우지 못했습니다. 무엇을 곱하면 막스 뇌터의 정리를 쓸 수 있습니까?
:::

:::hint
$L_1H = A_1F + B_1G$와 $L_2H = A_2F + B_2G$에서 $H$를 없애 보십시오. 남은 등식에서 $F$의 계수는 $G$의 배수여야 합니다. 그 배수의 차수는 얼마입니까?
:::

:::proof
"결합 항목"은 [[local-membership-at-a-point|한 점에서 두 다항식의 결합이 될 조건]], "차수 항목"은 [[order-along-a-curve-at-a-simple-point|단순점에서 곡선을 따라 잰 차수]], "몫 항목"은 [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]을 뜻한다. "결합"은 $F$와 $G$의 결합을 뜻한다.

**(1)** $i = 1, 2$라 하자. $L_iH \in S_{e+1}$이다. $T$가 아닌 공통점에서 $H$가 결합이므로 결합 항목의 (4)의 (i)에 의해 $L_iH$도 거기서 결합이다. $T$에서는 가정에 의해 결합이다. 따라서 [[max-noether-theorem|막스 뇌터의 정리]]의 (1)에 의해
$$
L_iH = A_iF + B_iG
$$
인 $A_i \in S_{e+1-m}$, $B_i \in S_{e+1-n}$이 있다. $L_2(L_1H) = L_1(L_2H)$이므로
$$
\begin{aligned}
&(L_2A_1 - L_1A_2)F \\
&\quad + (L_2B_1 - L_1B_2)G = 0
\end{aligned}
$$
이다. 두 괄호는 각각 $S_{e+2-m}$과 $S_{e+2-n}$에 속하므로, 몫 항목의 (4)에 의해 $L_2A_1 - L_1A_2 = cG$이고 $L_2B_1 - L_1B_2 = -cF$인 $c \in S_{e+2-m-n}$이 있다. $e + 2 - m - n \le -1$이므로 $c = 0$이고
$$
\begin{aligned}
L_2A_1 &= L_1A_2, \\
L_2B_1 &= L_1B_2
\end{aligned}
$$
이다.

$L_1$과 $L_2$는 서로 다른 두 직선의 식이므로 서로 상수배가 아닌 기약다항식이고([[plane-algebraic-curve|사영평면의 대수곡선]]의 (2)), 따라서 공통인수가 없다. $L_1 \mid L_2A_1$이므로 몫 항목의 (1)의 (i)에 의해 $L_1 \mid A_1$이다. 마찬가지로 $L_1 \mid B_1$이다. $A_1 = L_1A$, $B_1 = L_1B$라 하자. $A_1 = 0$이면 $A = 0$이고, $A_1 \ne 0$이면 $A$는 $0$이 아닌 동차다항식의 인수이므로 동차이고([[homogenization|동차화]]의 (4)) 차수가 $e - m$이다. 어느 쪽이든 $A \in S_{e-m}$이고, 마찬가지로 $B \in S_{e-n}$이다. $L_1H = L_1(AF + BG)$이고 $S$에서 $0$이 아닌 $L_1$을 지울 수 있으므로 $H = AF + BG$이다.

그러므로 결합 항목의 (4)의 (i)에 의해 $H$는 $T$에서 결합이다. $F(T) = G(T) = 0$이므로 $H(T) = 0$이다.

**(2)** 공통인수가 없으므로 모든 점 $P$에서 $\mathsf{i}_P(F, G)$가 정해진다. $T$가 아닌 공통점 $P$는 $F$의 단순점이므로 차수 항목의 (6)에 의해 $H$는 $P$에서 결합이다.

$j = \mathsf{i}_T(F, G)$라 하면 $j \ge 1$이다([[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (1)). $M \in GL_3(k)$가 $M[0 : 0 : 1] = T$를 만족한다고 하고, $f$를 $M$으로 본 $T$에서의 $F$의 식, $h = (H \circ M)(X, Y, 1)$이라 하자. $A_0 = k[X, Y]$로 쓰고 $\mathfrak{m} = XA_0 + YA_0$이라 하자. $T$에 대한 가정과 차수 항목의 (4)에 의해
$$
h \in fA_0 + \mathfrak{m}^{j-1}
$$
이다. $T$를 지나는 서로 다른 두 직선이 있다([[lines-in-the-projective-plane|사영평면의 직선]]의 (7)의 (ii). 유한체에서도 그렇다). 그 식을 $L_1$, $L_2$라 하고 $l_i = (L_i \circ M)(X, Y, 1)$이라 하자. $L_i(T) = 0$이므로 $l_i(0, 0) = 0$, 곧 $l_i \in \mathfrak{m}$이다. $L_iH$를 $M$으로 본 식은 $l_ih$이고
$$
l_ih \in fA_0 + \mathfrak{m}^j
$$
이다. $T$가 $F$의 단순점이므로 차수 항목의 (6)에 의해 $L_iH$는 $T$에서 결합이다. 이제 (1)을 쓰면 $H = AF + BG$이고 $H$는 $T$에서 결합이다. 다시 차수 항목의 (6)에 의해 $F_T \mid H$이거나 $\mathsf{i}_T(F, H) \ge \mathsf{i}_T(F, G)$이다.

**(3)** [[consequences-of-bezout-theorem|베주 정리의 따름정리]]의 (3)의 (i)에 의해 모든 공통점은 $F$의 단순점이고 거기서 $F$와 $G$의 교점의 중복도는 $1$이다. (2)의 두 조건을 확인한다. $P \ne T$가 공통점이고 $F_P \nmid H$라 하자. 그러면 $H \ne 0$이고 차수 항목의 (3)의 (i)에 의해 $\mathsf{i}_P(F, H)$가 정해진다. $F(P) = H(P) = 0$이므로 $\mathsf{i}_P(F, H) \ge 1$이다. $T$에서는 $\mathsf{i}_T(F, G) - 1 = 0$이므로, $F_T \nmid H$이면 $\mathsf{i}_T(F, H)$가 정해지고 $0$ 이상이다. 따라서 (2)에 의해 $H = AF + BG$이고, $F(T) = G(T) = 0$이므로 $H(T) = 0$이다.

**(4)** $m \ge 3$이므로 $0 \le n \le m + n - 3$이다. (2)를 $e = n$으로 쓰면 $H = AF + cG$이고 $A \in S_{n-m}$, $c \in S_0 = k$이다. $c = 0$이면 $F \mid H$이므로 가정과 어긋난다. 따라서 $c \ne 0$이다. $H \ne 0$이다. $F$와 $H$의 공통인수는 $cG = H - AF$도 나누므로 $F$와 $G$의 공통인수가 되는데, 그런 것은 없다. $P$가 점이라 하자. $A = 0$이면 $H = cG$이다. $A \ne 0$이면 $n \ge m$이고 교점의 중복도의 성질의 (3)에 의해 $\mathsf{i}_P(F, cG + AF) = \mathsf{i}_P(F, cG)$이다. 어느 쪽이든 같은 항목의 (2)의 (ii)에 의해 $\mathsf{i}_P(F, H) = \mathsf{i}_P(F, cG) = \mathsf{i}_P(F, G)$이다. $m = n$이면 $A \in S_0 = k$이다.

**(5)** 점 $P$에 대하여 $P_1, \dots, P_8$의 여덟 항 가운데 $P$인 것의 개수를 $\nu(P)$라 하자. $P_1, \dots, P_8, T$에 나오는 서로 다른 점마다 아홉 항 가운데 그 점인 것의 개수를 세어 더하면 $9 = mn$이다. 첫째 부등식과 베주 정리의 따름정리의 (2)에 의해 이 점들이 $F$와 $G$의 공통점 전부이고, 거기서 첫째 부등식은 등식이며, 교점의 중복도의 합은 $9$이다. 다른 점에서는 두 쪽이 모두 $0$이다. 따라서 모든 점 $P$에서
$$
\begin{aligned}
\mathsf{i}_P(F, G) &= \nu(P) \quad (P \ne T), \\
\mathsf{i}_T(F, G) &= \nu(T) + 1
\end{aligned}
$$
이고, 모든 공통점은 $F$의 단순점이다. 둘째 부등식에서 모든 점 $P$에 대하여 $\mathsf{i}_P(F, H) \ge \nu(P)$이다. 그러므로 $P \ne T$이면 $\mathsf{i}_P(F, H) \ge \mathsf{i}_P(F, G)$이고, $\mathsf{i}_T(F, H) \ge \mathsf{i}_T(F, G) - 1$이다. $F$와 $H$에 공통인수가 없고 $F$의 차수가 $3$이므로 $F \nmid H$이다. 이제 (4)를 쓸 수 있다. $H = aF + cG$인 $a, c \in k$, $c \ne 0$이 있고, 모든 점 $P$에서 $\mathsf{i}_P(F, H) = \mathsf{i}_P(F, G)$이다.

$T' \ne T$라 하자. 둘째 부등식에 의해 $\mathsf{i}_{T'}(F, H) \ge \nu(T') + 1$이고, 위에서 $\mathsf{i}_{T'}(F, G) = \nu(T')$이다. 두 수가 같다는 것과 어긋난다. 따라서 $T = T'$이다. 그러면 두 부등식의 오른쪽이 같고 왼쪽도 같으므로 둘째 부등식도 등식이다.
:::

## 예시와 반례

:::example[직선 셋과 직선 셋이 만나는 아홉 점]
$k$의 [[characteristic-of-a-ring|표수]]가 $2$가 아니라 하고
$$
\begin{aligned}
F &= X(X - Z)(X + Z), \\
G &= Y(Y - Z)(Y + Z)
\end{aligned}
$$
라 합시다. $F$의 직선 셋과 $G$의 직선 셋은 $a, b \in \{0, 1, -1\}$인 아홉 점 $[a : b : 1]$에서 만납니다. 이 아홉 점은 서로 다르고 $mn = 9$이므로 (3)을 쓸 수 있습니다. 이 가운데 여덟 점을 지나는 삼차곡선은 아홉째 점도 지나고, 식이 $aF + cG$ 꼴입니다. 예컨대
$$
\begin{aligned}
F - G &= X^3 - Y^3 - (X - Y)Z^2 \\
&= (X - Y) \\
&\quad \cdot (X^2 + XY + Y^2 - Z^2)
\end{aligned}
$$
입니다. 직선 $x = y$가 $[0 : 0 : 1]$, $[1 : 1 : 1]$, $[-1 : -1 : 1]$을 지나고, 이차곡선 $X^2 + XY + Y^2 - Z^2$이 나머지 여섯 점을 지납니다.
:::

:::example[세 점에서 접하고 한 점에서 세 번 만나는 직선들]
표수가 $2$가 아닌 체에서 $F = Y^2Z - X^3 + XZ^2$, $G = X(X - Z)(X + Z)$라 합시다. $O = [0 : 1 : 0]$, $Q_a = [a : 0 : 1]$($a \in \{0, 1, -1\}$)로 씁니다. [[line-and-plane-curve|직선과 곡선의 교점]]에서처럼 직선 $X - aZ$와 $F$를 견주면, $X = aZ$에서 $F = Y^2Z$이므로 이 직선은 $F$와 $Q_a$에서 두 번, $O$에서 한 번 만납니다. 그래서 $\mathsf{i}_{Q_a}(F, G) = 2$이고 $\mathsf{i}_O(F, G) = 3$이며 합이 $9$입니다. 네 점은 모두 $F$의 단순점입니다. $O$에서는 $Z$에 대한 [[formal-partial-derivatives|편도함수]]의 값이 $1$이고, $Q_a$에서는 $X$에 대한 편도함수의 값이 $1 - 3a^2$, 곧 $1$이나 $-2$이기 때문입니다.

이제 $H$가 $F$의 상수배가 아닌 삼차곡선이고 세 점 $Q_a$에서 $\mathsf{i}_{Q_a}(F, H) \ge 2$, $O$에서 $\mathsf{i}_O(F, H) \ge 2$라 합시다. (4)에 의해 $\mathsf{i}_O(F, H)$는 $3$입니다. $H = Y^2Z$가 그런 곡선입니다. 직선 $Y$는 $F$와 세 점 $Q_a$에서 한 번씩 만나고, 직선 $Z$는 $Z = 0$에서 $F = -X^3$이므로 $O$에서 세 번 만납니다. 실제로 $Y^2Z = F + G$입니다.
:::

:::counterexample[차수가 $m + n - 2$인 곡선]
표수가 $2$가 아닌 체에서 $F = X^2 - Z^2$, $G = Y^2 - Z^2$이라 합시다. 공통점은 $[\pm 1 : \pm 1 : 1]$의 서로 다른 넷입니다. $H = (X - Z)(Y - Z)$는 차수가 $2 = m + n - 2$이고 $[1 : 1 : 1]$, $[1 : -1 : 1]$, $[-1 : 1 : 1]$에서 $0$이지만 $[-1 : -1 : 1]$에서의 값은 $4 \ne 0$입니다. (3)의 차수 조건을 $m + n - 2$ 이하로 늦출 수 없습니다.
:::

:::counterexample[공통점이 모자라는 직선과 삼차곡선]
$k = \mathbb{R}$이고 $F = X$, $G = Y^3 - Z^3$, $e = 1 = m + n - 3$이라 합시다. 실수에서 $y^3 = z^3$이면 $y = z$이므로 공통점은 $T = [0 : 1 : 1]$ 하나입니다. $X = 0$에서 $G$의 인수 $Y - Z$는 한 번만 나오므로 $\mathsf{i}_T(F, G) = 1$이고, 교점의 중복도의 합은 $1 < 3$입니다. $H = Z$는 $T$가 아닌 공통점에서의 조건을 저절로 채우고 $\mathsf{i}_T(F, H) \ge 0$이지만 $H(T) = 1 \ne 0$입니다. 합이 $mn$이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[공통점이 $F$의 특이점인 직선 세 겹]
아무 체에서 $F = X^3$, $G = Y^3$이라 합시다. 공통점은 $T = [0 : 0 : 1]$ 하나이고 $\mathsf{i}_T(F, G) = 9$입니다. $H = Y(X^2 + Y^2)$이라 하면 $X \nmid H$이고, $X = 0$에서 $H = Y^3$이므로 $\mathsf{i}_T(X, H) = 3$, $\mathsf{i}_T(F, H) = 9$입니다. 교점의 중복도만 보면 (2)의 조건을 넘치게 채웁니다. 그런데 $X^3$과 $Y^3$의 일차결합에는 $X^2Y$ 항이 없으므로 $H$는 $aF + cG$ 꼴이 아닙니다. (2)에서 공통점이 $F$의 단순점이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)에서는 $T$가 $F$의 단순점이라고 가정하지 않았습니다. (2)에서는 이 가정이 어디에 쓰입니까?]
교점의 중복도에 대한 부등식을 결합이라는 말로 바꾸고 되돌리는 데에 쓰입니다. 단순점에서는 $\mathsf{i}_T(F, H) \ge j - 1$이라는 것에서 $H$의 식이 $fA_0 + \mathfrak{m}^{j-1}$에 든다는 것이 나오고, 직선의 식을 곱하면 $fA_0 + \mathfrak{m}^j$에 들어 $L_iH$가 결합이 됩니다. 반례의 직선 세 겹에서는 부등식이 넉넉히 성립해도 $H$가 결합이 아닙니다. $T$가 아닌 공통점에서는 (2)의 부등식을 (1)의 가정인 결합으로 바꾸는 데에 단순점이라는 가정을 썼습니다.
:::

:::check[$m = n = 1$이면 (1)–(3)은 무엇을 말합니까?]
$m + n - 3 = -1$이므로 $0 \le e \le -1$인 정수 $e$가 없고, 진술할 것이 없습니다. 두 직선의 교점 하나를 $T$라 하면 나머지 공통점이 없으므로 $0$차인 상수 $H = 1$이 조건을 저절로 채우는데, $1$은 $T$에서 $0$이 아닙니다. 차수의 한계가 이 경우를 막습니다.
:::

:::check[두 이차곡선이 서로 다른 네 점에서 만날 때, (3)은 직선에 대하여 무엇을 말합니까?]
$m = n = 2$이면 $m + n - 3 = 1$입니다. 네 점 가운데 세 점을 지나는 직선 $H$가 있다면 $H = AF + BG$이고 $A, B \in S_{-1} = \{0\}$이므로 $H = 0$입니다. 직선의 식은 $0$이 아니므로 그런 직선은 없습니다. 네 점 가운데 어느 셋도 한 직선 위에 있지 않다는 뜻입니다.
:::

:::check[(5)에서 $P_8 = T$이고 나머지 일곱 점은 서로 다르며 모두 $T$와 다르다고 합시다. $H$에 대한 가정은 $T$에서 무엇입니까?]
$P_1, \dots, P_8, T'$ 가운데 $T$인 항은 $T' \ne T$이면 하나이고 $T' = T$이면 둘입니다. 그러므로 처음에 아는 것은 $\mathsf{i}_T(F, H) \ge 1$이고, $\mathsf{i}_T(F, G) = 2$보다 하나 적습니다. 정리는 $\mathsf{i}_T(F, H) = 2$이고 $T' = T$임을 말합니다.
:::
