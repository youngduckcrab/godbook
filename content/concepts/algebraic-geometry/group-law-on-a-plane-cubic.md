---
title: 삼차곡선 위의 군
title_en: Group Law on a Plane Cubic
aliases: [삼차곡선의 군, 삼차곡선의 덧셈, 셋째 교점, 세 교점, group law on a cubic curve, chord-tangent law, third intersection point]
kind: theorem
field: algebraic-geometry
msc: ["14H52", "14H50"]
level: undergrad
proof: full
summary: 기약 삼차곡선의 두 단순점을 지나는 직선(두 점이 같으면 접선)은 중복도를 세어 곡선과 꼭 한 번 더 만나고, 그 점도 같은 체 위의 단순점이다. 단순점 O 를 하나 정하고 이 셋째 교점과 O 로 덧셈을 정하면 단순점 전체가 O 를 항등원으로 하는 아벨군이 된다. 체는 무엇이어도 되고, O 가 변곡점이 아니어도 되며, 결합법칙은 케일리–바카라크 정리에서 나온다.
requires: [field, ring-homomorphism, binary-operation, group, group-homomorphism, group-isomorphism, number-groups, power-in-a-group, order-of-a-finite-field, complex-field, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, homogenization, plane-algebraic-curve, line-and-plane-curve, multiplicity-of-a-point-on-a-curve, properties-of-intersection-multiplicity, cayley-bacharach-theorem, parametrization-of-singular-cubics, inflection-point, formal-partial-derivatives, weierstrass-form-of-a-cubic]
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., p.44; p.45의 첫 두 문단과 Exercise 3"
    checked: original
    note: "출처는 특이점이 없는 복소 삼차곡선 E 의 점 O 를 하나 잡고, 직선 AB(A = B 이면 접선)의 셋째 교점 X 와 직선 OX 의 셋째 교점 Y 로 Y = A + B 를 정한다. 결합법칙은 연산이 연속이라는 것을 들어 A, B, C 가 일반적인 점일 때만 다루고, 여덟 점이 주는 일차 조건이 독립이라는 것을 보이지 않아 'almost' 증명이라고 스스로 적는다. 쓰는 직선 여섯은 이 항목의 증명과 같다. 이 항목은 연속성 대신 중복도를 센 케일리–바카라크 정리를 써서 아무 체에서 점이 겹치는 경우까지 한꺼번에 증명한다. O 가 항등원이라는 것과 O 에서의 접선의 셋째 교점으로 역원을 얻는 것은 출처의 Exercise 3 이고, 이 항목의 (2)와 (3)이다."
  - ref: nuida-group-law-elliptic-curves
    loc: "1.1절 Our Result and Related Work, Using the Cayley–Bacharach Theorem 문단, p.2; 2절 Preliminaries, p.4, Theorem 1"
    checked: original
    note: "출처는 특이점이 없는 바이어슈트라스 꼴의 곡선에서 셋째 교점 P ∗ Q 를 정하고 −P = P ∗ O, P + Q = −(P ∗ Q) 로 둔다. O 는 [0 : 1 : 0] 이고 O ∗ O = O 이다. p.2 에서 케일리–바카라크 정리를 쓰는 증명의 골자를 말하고, 점이 겹칠 때 교점의 중복도가 필요하다는 어려움을 적는다. 이 항목은 그 길을 중복도와 함께 따른다. 출처 자신의 증명은 선형대수로 경우를 나누는 다른 길이다."
  - ref: traves-converse-pascal
    loc: "p.16, Theorem 11 의 증명과 각주 4; p.24, Exercise 9"
    checked: original
    note: "출처는 특이점이 없는 삼차곡선에서 서로 다른 세 점의 합이 항등원인 것은 정확히 세 점이 한 직선 위에 있을 때라고 적고, 각주에서 두 점이나 세 점이 같을 때의 접선 조건을 말한다. 이 항목의 (5)의 (ii)에 해당한다. 결합법칙을 여덟 점에서 아홉째 점이 나온다는 정리로 보이는 것은 출처의 연습문제이다."
  - ref: chen-napkin
    loc: "Bézout's theorem 장, tex/alg-geom/bezout.tex:519–521"
    checked: original
    note: "출처는 케일리–바카라크 정리로 타원곡선의 덧셈의 결합법칙을 보일 수 있다고 말하고 증명은 적지 않는다."
  - ref: katz-curves-in-cages
    loc: "p.4, 첫째·둘째 문단과 Figure 3"
    checked: original
    note: "출처는 곡선 위의 점 e 를 하나 고르고, x, y 와 한 직선 위에 있는 셋째 점 z(x = y 이면 접선으로 정한다)에 대하여 x + y, z, e 가 한 직선 위에 있도록 x + y 를 정한다. 이 항목의 덧셈과 같은 정의이다. z 를 −(x + y) 라고 하는 것은 (5)의 (ii)처럼 e 가 변곡점일 때 맞는 말이다. 출처는 자신의 cage theorem 이 'a statement about the associativity' 가 된다고 하고 그림으로 가리킨다."
  - ref: li-mordell-weil
    loc: "1절 Basic Properties of Elliptic Curves, Definition 1.3, Proposition 1.1, p.2–4"
    checked: original
    note: "출처는 바이어슈트라스 꼴의 곡선에서 셋째 교점과 O 를 지나는 직선으로 덧셈을 정하고, 군의 성질을 Proposition 1.1 로 모은다. 결합법칙은 케일리–바카라크 정리가 아니라 리만–로흐 정리와 인자류로 증명한다."
  - ref: halbeisen-hungerbuhler-congruent
    loc: "1절 Introduction, 사영평면의 곡선 C_A 와 덧셈의 정의, p.2"
    checked: original
    note: "출처는 곡선 y²z = x³ − A²xz² 에서 셋째 교점 P#Q(P = Q 이면 접선으로 정한다)와 O = (0, 1, 0) 으로 P + Q := O#(P#Q) 를 정한다. 이 항목의 덧셈의 정의를 이 곡선에 쓴 것이다."
  - ref: dalawat-congruent-numbers
    loc: "6절 Elliptic curves: results and conjectures, p.13"
    checked: original
    note: "출처는 O 가 항등원이고 한 직선과의 세 교점(중복도를 센다)의 합이 O 라는 조건이 군을 하나로 정한다고 증명 없이 적는다. (5)의 (ii)에서 O 가 변곡점일 때의 조건과 같다."
  - ref: stein-elementary-number-theory
    loc: "6.2절 The Group Structure on an Elliptic Curve, p.127–128, SAGE Example 6.2.5 앞의 두 문단"
    checked: original
    note: "출처는 결합법칙을 보이는 길로 평면기하로 옮기는 것, 좌표의 식을 직접 계산하는 것, 곡선 위의 인자의 이론을 쓰는 것 셋을 들고 증명은 적지 않는다. 이 항목의 증명은 첫째 길에 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며, $F \in S$가 $3$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이고 [[plane-algebraic-curve|기약]]이라 하자. 직선의 식, $\mathbf{Z}_{\mathbb{P}}(F)$는 기약과 같은 항목의 것이고, "직선 위의 중복도"는 [[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 것이며, 중복도 $\mathsf{m}_P(F)$, 단순점, 특이점, 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이다. $F$가 기약이고 $3$차이므로 직선의 식은 $F$를 나누지 않는다([[inflection-point|변곡점]]의 (4)의 (iii)). [[projective-plane-over-a-field|사영평면]] $\mathbb{P}^2(k)$에 있는 $F$의 단순점 전체의 집합을 $\mathsf{Sm}(F)$로 쓴다.

**세 교점.** $\ell$이 $\mathbb{P}^2(k)$의 [[lines-in-the-projective-plane|직선]]이고 $P, Q, R \in \ell$이라 하자. $\ell$의 모든 점 $A$에서, $\ell$ 위에서 $A$에서의 $F$의 중복도가 $P, Q, R$의 세 항 가운데 $A$인 것의 개수와 같을 때 $P, Q, R$이 **$\ell$과 $F$의 세 교점**이라 한다. 같은 점이 있어도 되고, 세 항의 순서와는 무관하다.

**셋째 교점.** $P, Q \in \mathsf{Sm}(F)$라 하자. (1)에 의해, $P, Q, R$이 어떤 직선과 $F$의 세 교점이 되는 $R \in \mathsf{Sm}(F)$가 정확히 하나 있다. 이 $R$을 $P$와 $Q$의 **셋째 교점**(third intersection point)이라 하고 $\mathsf{t}(P, Q)$로 쓴다. 곡선을 밝혀야 하면 $\mathsf{t}_F(P, Q)$로 쓴다.

**덧셈.** $O \in \mathsf{Sm}(F)$일 때 $P, Q \in \mathsf{Sm}(F)$에 대하여
$$
P +_O Q = \mathsf{t}(O, \mathsf{t}(P, Q))
$$
로 정한다. $O$가 정해져 있으면 $+_O$를 $+$로 쓴다. 또 $N = \mathsf{t}(O, O)$로 쓴다.

다음이 성립한다. $P, Q, R \in \mathsf{Sm}(F)$이고, (2)–(5)에서 $O \in \mathsf{Sm}(F)$이다.

1. (셋째 교점) $P \ne Q$이면 $\ell$을 직선 $PQ$, $P = Q$이면 $\ell$을 $P$에서 $F$의 접선이라 하자.
   - (i) $P, Q, R'$이 $\ell$과 $F$의 세 교점이 되는 $\mathbb{P}^2(k)$의 점 $R'$이 정확히 하나 있고, 이 점은 $F$의 단순점이다. $\ell$이 아닌 직선과 $F$의 세 교점에 $P$, $Q$가 두 항으로 함께 나오는 일은 없다.
   - (ii) $\mathsf{t}(P, Q) = \mathsf{t}(Q, P)$이고 $\mathsf{t}(P, \mathsf{t}(P, Q)) = Q$이다.
   - (iii) $\mathsf{t}(P, P) = P$인 것은 정확히 $P$가 $F$의 변곡점일 때이다.
2. (아벨군) $(\mathsf{Sm}(F), +_O)$는 [[group|아벨군]]이고 그 항등원은 $O$이다.

이 군에는 [[number-groups|수로 이루어진 군]]의 덧셈 표기를 쓰고 항등원은 $0$ 대신 $O$로 쓴다. 정수 $n$에 대한 $n \cdot P$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이다.

3. (역원) $P$의 역원은 $-P = \mathsf{t}(P, N)$이다.
4. (한 직선 위의 세 점) $P, Q, R$이 어떤 직선과 $F$의 세 교점인 것은 정확히 $P + Q + R = N$일 때이다. 따라서 $\mathsf{t}(P, Q) = N - P - Q$이다.
5. (변곡점)
   - (i) $P$가 $F$의 변곡점인 것은 정확히 $3 \cdot P = N$일 때이다.
   - (ii) $N = O$인 것은 정확히 $O$가 $F$의 변곡점일 때이다. 이때 $-P = \mathsf{t}(P, O)$이고, $P, Q, R$이 어떤 직선과 $F$의 세 교점인 것은 정확히 $P + Q + R = O$일 때이다.
6. (옮기기)
   - (i) $M \in GL_3(k)$라 하자. $F \circ M$([[homogenization|동차화]])도 기약이고, $P$에 $MP$([[projective-transformation|사영변환]])를 대응시키는 함수는 $\mathsf{Sm}(F \circ M)$에서 $\mathsf{Sm}(F)$로의 전단사이며 셋째 교점을 셋째 교점으로 옮긴다. 따라서 $O' \in \mathsf{Sm}(F \circ M)$이면 이 함수는 $(\mathsf{Sm}(F \circ M), +_{O'})$에서 $(\mathsf{Sm}(F), +_{MO'})$으로의 [[group-isomorphism|동형사상]]이다. $c \in k$, $c \ne 0$이면 $cF$와 $F$가 정하는 집합과 덧셈은 같다.
   - (ii) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이며 $F^\iota$가 $K[X, Y, Z]$에서도 기약이라 하자. $O \in \mathsf{Sm}(F)$이면, $P$에 $\iota(P)$를 대응시키는 함수는 $(\mathsf{Sm}(F), +_O)$에서 $(\mathsf{Sm}(F^\iota), +_{\iota(O)})$로의 단사인 [[group-homomorphism|군 준동형]]이다.
7. (단순점이 있는지) $\mathsf{Sm}(F) = \emptyset$인 것은 정확히, $\mathbf{Z}_{\mathbb{P}}(F) = \emptyset$이거나 $\mathsf{m}_P(F) = 3$인 점 $P$가 있을 때이다. $k$가 [[complex-field|복소수체]]이면 $\mathsf{Sm}(F) \ne \emptyset$이다. $k$가 [[order-of-a-finite-field|유한체]]이고 $O \in \mathsf{Sm}(F)$이면 $(\mathsf{Sm}(F), +_O)$는 유한 아벨군이다.
:::

:::english
Let $k$ be a field, $S = k[X, Y, Z]$, and let $F \in S$ be an irreducible homogeneous polynomial of degree $3$. Equations of lines and $\mathbf{Z}_{\mathbb{P}}(F)$ are those of the entry on plane algebraic curves; "multiplicity along a line" is that of (4) of the entry on lines and plane curves; the multiplicity $\mathsf{m}_P(F)$, simple points, singular points and tangent lines are those of the entry on the multiplicity of a point on a curve. Since $F$ is irreducible of degree $3$, no equation of a line divides $F$. Let $\mathsf{Sm}(F)$ be the set of all simple points of $F$ in $\mathbb{P}^2(k)$.

**Three intersection points.** Let $\ell$ be a line in $\mathbb{P}^2(k)$ and $P, Q, R \in \ell$. We say that $P, Q, R$ are **the three intersection points of $\ell$ and $F$** if at every point $A$ of $\ell$ the multiplicity of $F$ at $A$ along $\ell$ equals the number of terms equal to $A$ among $P, Q, R$. Points may coincide, and the order of the three terms does not matter.

**Third intersection point.** Let $P, Q \in \mathsf{Sm}(F)$. By (1) there is exactly one $R \in \mathsf{Sm}(F)$ such that $P, Q, R$ are the three intersection points of some line and $F$. It is called the **third intersection point** of $P$ and $Q$ and written $\mathsf{t}(P, Q)$, or $\mathsf{t}_F(P, Q)$ if the curve must be made explicit.

**Addition.** For $O \in \mathsf{Sm}(F)$ and $P, Q \in \mathsf{Sm}(F)$ put $P +_O Q = \mathsf{t}(O, \mathsf{t}(P, Q))$. When $O$ is fixed we write $+$ for $+_O$. We also write $N = \mathsf{t}(O, O)$.

The following hold, where $P, Q, R \in \mathsf{Sm}(F)$, and $O \in \mathsf{Sm}(F)$ in (2)–(5).

1. (Third intersection point) Let $\ell$ be the line $PQ$ if $P \ne Q$, and the tangent line of $F$ at $P$ if $P = Q$.
   - (i) There is exactly one point $R'$ of $\mathbb{P}^2(k)$ such that $P, Q, R'$ are the three intersection points of $\ell$ and $F$, and it is a simple point of $F$. For no line other than $\ell$ do $P$ and $Q$ occur together as two of the three terms.
   - (ii) $\mathsf{t}(P, Q) = \mathsf{t}(Q, P)$ and $\mathsf{t}(P, \mathsf{t}(P, Q)) = Q$.
   - (iii) $\mathsf{t}(P, P) = P$ if and only if $P$ is an inflection point of $F$.
2. (Abelian group) $(\mathsf{Sm}(F), +_O)$ is an abelian group with identity element $O$.

We use additive notation for this group, writing $O$ instead of $0$ for the identity, and $n \cdot P$ for the $n$th multiple of $P$ for an integer $n$.

3. (Inverse) The inverse of $P$ is $-P = \mathsf{t}(P, N)$.
4. (Three points on a line) $P, Q, R$ are the three intersection points of some line and $F$ if and only if $P + Q + R = N$. Hence $\mathsf{t}(P, Q) = N - P - Q$.
5. (Inflection points)
   - (i) $P$ is an inflection point of $F$ if and only if $3 \cdot P = N$.
   - (ii) $N = O$ if and only if $O$ is an inflection point of $F$. In this case $-P = \mathsf{t}(P, O)$, and $P, Q, R$ are the three intersection points of some line and $F$ if and only if $P + Q + R = O$.
6. (Transport)
   - (i) Let $M \in GL_3(k)$. Then $F \circ M$ is irreducible, and the map sending $P$ to $MP$ is a bijection from $\mathsf{Sm}(F \circ M)$ to $\mathsf{Sm}(F)$ that carries third intersection points to third intersection points. Hence for $O' \in \mathsf{Sm}(F \circ M)$ it is an isomorphism from $(\mathsf{Sm}(F \circ M), +_{O'})$ to $(\mathsf{Sm}(F), +_{MO'})$. If $c \in k$ and $c \ne 0$, then $cF$ and $F$ define the same set and the same addition.
   - (ii) Let $K$ be a field and $\iota : k \to K$ a ring homomorphism with $\iota(1) = 1$ such that $F^\iota$ is irreducible in $K[X, Y, Z]$. If $O \in \mathsf{Sm}(F)$, the map sending $P$ to $\iota(P)$ is an injective group homomorphism from $(\mathsf{Sm}(F), +_O)$ to $(\mathsf{Sm}(F^\iota), +_{\iota(O)})$.
7. (Existence of simple points) $\mathsf{Sm}(F) = \emptyset$ if and only if $\mathbf{Z}_{\mathbb{P}}(F) = \emptyset$ or there is a point $P$ with $\mathsf{m}_P(F) = 3$. If $k$ is the field of complex numbers, then $\mathsf{Sm}(F) \ne \emptyset$. If $k$ is a finite field and $O \in \mathsf{Sm}(F)$, then $(\mathsf{Sm}(F), +_O)$ is a finite abelian group.
:::

## 직관

삼차식을 직선 위에서 보면 부정원이 둘인 삼차식이 됩니다. 삼차식의 근 둘이 $k$ 안에 있으면 나머지 하나도 $k$ 안에 있습니다. 그래서 곡선 위의 두 점을 알면 직선을 그어 셋째 점을 얻습니다. 두 점이 같으면 접선이 그 점에서 두 번 만나므로 역시 하나가 남습니다.

셋째 교점 $\mathsf{t}(P, Q)$를 그대로 연산으로 쓰면 항등원이 없을 수 있습니다. 점 $O$를 하나 정해 두고 $\mathsf{t}(P, Q)$와 $O$로 다시 한번 직선을 그으면 이 문제가 풀립니다. $\mathsf{t}(O, P)$에서 $O$로 직선을 그으면 처음의 $P$로 돌아오기 때문입니다.

교환법칙은 정의에서 바로 보이지만 결합법칙은 그렇지 않습니다. $(P + Q) + R$을 구하는 직선과 $P + (Q + R)$을 구하는 직선을 섞어 셋씩 묶으면 직선 세 개짜리 삼차곡선이 둘 생깁니다. 둘은 $F$ 위의 여덟 점을 함께 지납니다. [[cayley-bacharach-theorem|케일리–바카라크 정리]]는 이때 아홉째 점도 같다고 말하고, 그것이 결합법칙입니다. 여덟 점 가운데 겹치는 것이 있어도 그 정리가 중복도를 세어 주므로 경우를 나누지 않아도 됩니다.

$O$를 [[inflection-point|변곡점]]으로 잡으면 식이 간단해집니다. $O$에서의 접선이 $O$에서만 만나 $N = O$이고, 한 직선과 만나는 세 점의 합이 항등원이 됩니다. 변곡점이 아닌 $O$에서는 그 합이 항등원 대신 정해진 점 $N$입니다. 변곡점이 하나도 없는 곡선도 있으므로 두 경우를 모두 적었습니다.

특이점은 군에 넣지 않습니다. 특이점을 지나는 직선은 거기서 이미 두 번 이상 만나므로 특이점과 단순점의 셋째 교점은 다시 그 특이점이고, 역원을 정할 수 없습니다.

:::figure{name="group-law-on-a-plane-cubic" alt="실수 위의 삼차곡선과 그 위의 점 O, P, Q. 직선 PQ가 곡선과 만나는 셋째 교점 t(P, Q)와 O를 지나는 직선이 곡선과 다시 만나는 점이 P + Q이다."}
실수 위의 곡선 $x^3 + y^3 = 9$에서 변곡점이 아닌 $O = (1, 2)$를 항등원으로 둔 덧셈입니다. $P$와 $Q$를 옮기면 직선을 두 번 그어 $P + Q$를 얻는 과정을 볼 수 있습니다. 두 점이 같으면 접선을 쓰고, $x - y = -1$인 점이 $O$입니다. 좌표는 반올림한 값입니다.
:::

## 증명

:::idea
단순점 둘을 지나는 직선(또는 접선) 위의 중복도의 합은 $2$ 이상이고, $2 = 3 - 1$이면 합이 $3$인 점들이 이미 $k$ 위에 있다. 항등원과 역원은 셋째 교점의 대칭에서 나온다. 결합법칙은 직선 셋의 곱 둘을 만들어 [[cayley-bacharach-theorem|케일리–바카라크 정리]]의 (5)에 넣는다.
:::

:::hint
$(P + Q) + R$을 구할 때 긋는 직선은 $O$로 마지막에 되돌리는 것을 빼면 셋입니다. $P + (Q + R)$에서도 셋입니다. 여섯 직선을 셋씩 다시 묶어, 두 묶음이 각각 아홉 점을 한 번씩 지나게 할 수 있습니까?
:::

:::proof
"직선 항목"은 [[line-and-plane-curve|직선과 곡선의 교점]], "중복도 항목"은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]], "교점 항목"은 [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]을 뜻한다. 직선의 식이 $F$를 나누지 않으므로 직선마다 그 위의 중복도가 정해진다. 단순점에서 접선은 정확히 하나이다(중복도 항목의 (6)의 (i)).

**(1)** (i) $P \ne Q$이면 직선 항목의 (4)의 (i)에 의해 $\ell$ 위에서 $P$와 $Q$에서의 중복도가 각각 $1$ 이상이다. $P = Q$이면 $\ell$이 접선이므로 $P$에서의 중복도는 $\mathsf{m}_P(F) = 1$보다 커서 $2$ 이상이다. 어느 쪽이든 합이 $2 = 3 - 1$ 이상이므로 직선 항목의 (5)에 의해 중복도의 합이 $3$인 $\ell$ 위의 서로 다른 점의 열이 있다. 서로 다른 점에서의 중복도의 합은 $3$ 이하이므로(같은 항목의 (4)의 (ii)) 이 열은 중복도가 $1$ 이상인 점을 모두 포함한다. 그러므로 $\ell$ 위의 점을 중복도만큼 되풀이해 적으면 항이 셋인 열이 되고, 거기에는 $P$, $Q$의 두 항이 들어 있다. 남은 한 항을 $R'$이라 하면 $P, Q, R'$이 $\ell$과 $F$의 세 교점이다. 중복도가 열의 항을 순서를 빼고 정하므로 그런 $R'$은 하나뿐이다.

$R'$은 $F$ 위의 점이다. $R'$이 특이점이라 하자. $P$와 $Q$는 단순점이므로 $R'$과 다르고, 따라서 $R'$에서의 중복도는 $1$이다. 그런데 중복도 항목의 (4)의 (ii)에 의해 이 중복도는 $\mathsf{m}_{R'}(F) \ge 2$ 이상이므로 모순이다. 그러므로 $R'$은 단순점이다.

$P$와 $Q$가 어떤 직선 $\ell'$과 $F$의 세 교점의 두 항이라 하자. $P \ne Q$이면 $\ell'$은 두 점을 지나므로 $\ell' = \ell$이다([[lines-in-the-projective-plane|사영평면의 직선]]의 (2)). $P = Q$이면 $\ell'$ 위에서 $P$에서의 중복도가 $2$ 이상이고 $\mathsf{m}_P(F) = 1$보다 크므로 $\ell'$은 접선이고 $\ell' = \ell$이다. 그러므로 진술의 정의에서 $\mathsf{t}(P, Q)$가 하나로 정해진다.

(ii) 세 교점이라는 조건은 세 항의 순서와 무관하므로 첫 등식이 나온다. $R = \mathsf{t}(P, Q)$이면 $P, R, Q$가 어떤 직선과 $F$의 세 교점이므로 $\mathsf{t}(P, R) = Q$이다. 이 두 성질을 아래에서 **대칭성**이라 부른다.

(iii) $\mathsf{t}(P, P) = P$인 것은 정확히 접선 위에서 $P$에서의 중복도가 $3$일 때이다. 중복도는 $3$ 이하이므로 변곡점의 (4)의 (iii)에 의해 이것은 $P$가 변곡점이라는 것과 같다.

**(2)의 결합법칙을 뺀 부분과 (3)** (1)에 의해 $+$는 $\mathsf{Sm}(F)$ 위의 [[binary-operation|이항연산]]이고, 대칭성에 의해 교환법칙을 만족한다. 대칭성에 의해
$$
\begin{aligned}
O + P &= \mathsf{t}(O, \mathsf{t}(O, P)) \\
&= P
\end{aligned}
$$
이므로 $O$는 항등원이다. $N = \mathsf{t}(O, O)$이므로 $\mathsf{t}(O, N) = O$이다. $P' = \mathsf{t}(P, N)$이라 하면 $\mathsf{t}(P, P') = N$이므로
$$
\begin{aligned}
P + P' &= \mathsf{t}(O, N) \\
&= O
\end{aligned}
$$
이다. 따라서 결합법칙이 증명되면 (2)와 (3)이 모두 나온다.

**(2)의 결합법칙** $P, Q, R \in \mathsf{Sm}(F)$라 하고
$$
\begin{aligned}
A &= \mathsf{t}(P, Q), & B &= \mathsf{t}(O, A), \\
A' &= \mathsf{t}(Q, R), & B' &= \mathsf{t}(O, A'), \\
T &= \mathsf{t}(B, R), & T' &= \mathsf{t}(P, B')
\end{aligned}
$$
이라 하자. $B = P + Q$이고 $B' = Q + R$이므로
$$
\begin{aligned}
(P + Q) + R &= \mathsf{t}(O, T), \\
P + (Q + R) &= \mathsf{t}(O, T')
\end{aligned}
$$
이다. 그러므로 $T = T'$을 보이면 된다.

다음 여섯 줄의 세 점은 저마다 어떤 직선과 $F$의 세 교점이다. 그 직선의 식을 쌍점 뒤에 적은 것으로 쓴다.
$$
\begin{aligned}
&P, Q, A : L_1, & &O, A, B : L'_1, \\
&B, R, T : L_2, & &Q, R, A' : L'_2, \\
&O, A', B' : L_3, & &P, B', T' : L'_3
\end{aligned}
$$
$G = L_1L_2L_3$, $H = L'_1L'_2L'_3$이라 하자. 둘 다 $0$이 아닌 $3$차 동차다항식이다.

$F$와 $G$에는 공통인수가 없다. $F$가 기약이므로 공통인수가 있으면 $F \mid G$이고(사영평면의 대수곡선의 (5)), 두 다항식의 차수가 같으므로 $G$는 $F$의 $0$이 아닌 상수배이다. 그러면 $L_1 \mid F$가 되어, 직선의 식이 $F$를 나누지 않는다는 것과 어긋난다. 같은 까닭으로 $F$와 $H$에도 공통인수가 없다. 따라서 모든 점 $C$에서 $\mathsf{i}_C(F, G)$와 $\mathsf{i}_C(F, H)$가 정해진다.

$C$가 $\mathbb{P}^2(k)$의 점이고 $L$이 여섯 식 가운데 하나라 하자. $C$가 $L$의 직선 위에 있으면 교점 항목의 (2)의 (i)과 (6)의 (i)에 의해 $\mathsf{i}_C(F, L)$은 그 직선 위에서 $C$에서의 $F$의 중복도이고, 세 교점의 정의에 의해 $L$의 줄에 적힌 세 항 가운데 $C$인 것의 개수이다. $C$가 $L$의 직선 위에 있지 않으면 같은 항목의 (1)에 의해 $\mathsf{i}_C(F, L) = 0$이고, $L$의 줄에도 $C$가 없다. 이제 같은 항목의 (4)의 (ii)로 세 식의 값을 더하면, $\mathsf{i}_C(F, G)$는 왼쪽 세 줄의 아홉 항
$$
\begin{aligned}
&P, Q, A, B, R, \\
&O, A', B', T
\end{aligned}
$$
가운데 $C$인 것의 개수이고, $\mathsf{i}_C(F, H)$는 오른쪽 세 줄의 아홉 항
$$
\begin{aligned}
&P, Q, A, B, R, \\
&O, A', B', T'
\end{aligned}
$$
가운데 $C$인 것의 개수이다. 두 열의 앞의 여덟 항은 같고, 나온 점은 모두 $F$의 단순점이다. 그러므로 [[cayley-bacharach-theorem|케일리–바카라크 정리]]의 (5)에 의해 $T = T'$이다. 그 정리는 아홉 항에 같은 점이 있어도 성립하므로, $P$, $Q$, $R$, $O$와 거기서 얻은 점들이 어떻게 겹쳐도 이 증명은 그대로 맞다.

**(4)** $A = \mathsf{t}(P, Q)$라 하면 $P + Q = \mathsf{t}(O, A)$이고, 대칭성에 의해 $\mathsf{t}(P + Q, A) = O$이다. 따라서
$$
\begin{aligned}
P + Q + A &= \mathsf{t}(O, O) \\
&= N
\end{aligned}
$$
이다. $P, Q, R$이 어떤 직선과 $F$의 세 교점인 것은 (1)에 의해 정확히 $R = A$일 때이고, 군에서 이것은 $P + Q + R = P + Q + A = N$과 같다. 둘째 문장은 $A = N - P - Q$라는 말이다.

**(5)** (i) (1)의 (iii)에 의해 $P$가 변곡점인 것은 정확히 $P, P, P$가 어떤 직선과 $F$의 세 교점일 때이고, (4)에 의해 이것은 $3 \cdot P = N$과 같다. (ii) 첫 문장은 (1)의 (iii)에서 $P = O$로 둔 것이다. 나머지는 (3)과 (4)에 $N = O$를 넣은 것이다.

**(6)** (i) $F \circ M$이 기약인 것은 사영평면의 대수곡선의 (6)이다. $\mathsf{m}_P(F \circ M) = \mathsf{m}_{MP}(F)$이므로(중복도 항목의 (3)의 (i)) $P$에 $MP$를 대응시키는 함수는 두 집합 사이의 전단사이다. 직선 항목의 (7)의 (ii)에 의해 직선 $\ell$ 위에서 $C$에서의 $F \circ M$의 중복도는 직선 $M\ell$ 위에서 $MC$에서의 $F$의 중복도와 같다. 그러므로 $P, Q, R$이 $\ell$과 $F \circ M$의 세 교점이면 $MP, MQ, MR$은 $M\ell$과 $F$의 세 교점이고, 셋째 교점은 셋째 교점으로 간다. 덧셈은 셋째 교점과 $O'$으로 정했으므로 이 함수는 준동형이다. $cF$에 대한 말은 단순점과 직선 위의 중복도가 상수배로 바뀌지 않는다는 데서 나온다(중복도 항목의 (2)의 (ii), 직선 항목의 (7)의 (i)).

(ii) $\iota(P)$를 대응시키는 함수는 단사이고(체 위의 사영평면의 (5)), $\mathsf{m}_{\iota(P)}(F^\iota) = \mathsf{m}_P(F)$이므로(중복도 항목의 (3)의 (ii)) $\mathsf{Sm}(F)$를 $\mathsf{Sm}(F^\iota)$ 안으로 보낸다. $P, Q, R$이 $\ell$과 $F$의 세 교점이라 하자. $\ell$ 위의 서로 다른 두 점을 $\iota$로 옮긴 두 점을 지나는 직선을 $\ell'$이라 하면, 직선 항목의 (7)의 (iii)에 의해 $C \in \ell$일 때 $\ell'$ 위에서 $\iota(C)$에서의 $F^\iota$의 중복도는 $\ell$ 위에서 $C$에서의 $F$의 중복도와 같다. 이 중복도의 합이 이미 $3$이므로 $\ell'$의 다른 점에서의 중복도는 $0$이다. 따라서 $\iota(P), \iota(Q), \iota(R)$은 $\ell'$과 $F^\iota$의 세 교점이다. 셋째 교점이 셋째 교점으로 가므로 이 함수는 준동형이다.

**(7)** $\mathbf{Z}_{\mathbb{P}}(F) = \emptyset$이면 단순점이 없다. $\mathsf{m}_P(F) = 3$이면 [[parametrization-of-singular-cubics|특이점이 있는 기약 삼차곡선의 매개화]]의 (3)에 의해 $\mathbf{Z}_{\mathbb{P}}(F) = \{P\}$이고 $P$는 특이점이므로 단순점이 없다. 거꾸로 $\mathsf{Sm}(F) = \emptyset$이고 $\mathbf{Z}_{\mathbb{P}}(F)$에 점 $P$가 있다고 하자. $P$는 특이점이다. $\mathsf{m}_P(F) = 2$이면 같은 항목의 (5)에 의해 $F$는 단순점을 가지므로 가정과 어긋난다. $2 \le \mathsf{m}_P(F) \le 3$이므로(중복도 항목의 (2)의 (i)) $\mathsf{m}_P(F) = 3$이다.

$k = \mathbb{C}$이면 직선 항목의 (4)의 (iii)에 의해 $\mathbf{Z}_{\mathbb{P}}(F) \ne \emptyset$이고, 특이점이 있는 기약 삼차곡선의 매개화의 (3)에 의해 중복도가 $3$인 점은 없다. $k$가 유한체이면 $\mathbb{P}^2(k)$가 유한집합이므로 $\mathsf{Sm}(F)$도 유한집합이다.
:::

## 예시와 반례

:::example[$X^3 + Y^3 - 9Z^3$의 유리수점]
$k = \mathbb{Q}$이고 $F = X^3 + Y^3 - 9Z^3$이라 합시다. $3$차 동차다항식이 기약이 아니면 $1$차 인수 $L$을 갖습니다. $Z$는 $F$를 나누지 않으므로 $L$에 $Z = 0$을 넣어도 $0$이 아니고, 남는 식이 $X^3 + Y^3 = (X + Y)(X^2 - XY + Y^2)$을 나누고 뒤의 인수는 유리수 근을 갖지 않으므로, 상수배를 하여 $L = X + Y + cZ$로 둘 수 있습니다. 그런데 $Y = -X - cZ$를 넣으면

$$
\begin{aligned}
&-3cX^2Z - 3c^2XZ^2 \\
&\quad - (c^3 + 9)Z^3
\end{aligned}
$$

이고, 이것은 $c = 0$이어도 $c \ne 0$이어도 $0$이 아닙니다. 그래서 $F$는 기약입니다. 편도함수 $3X^2$, $3Y^2$, $-27Z^2$이 한 점에서 모두 $0$이 되는 일이 없으므로 $F$의 점은 모두 단순점입니다.

$O = [1 : 2 : 1]$, $P = [2 : 1 : 1]$, $I = [1 : -1 : 0]$은 $F$ 위의 점입니다. 직선 $x + y = 3z$가 세 점을 모두 지나므로 $\mathsf{t}(O, P) = I$입니다. $O$에서의 접선은 $x + 4y = 9z$이고, $x = 9z - 4y$를 넣으면 식이

$$
-9(y - 2z)^2(7y - 20z)
$$

가 되므로 $N = \mathsf{t}(O, O) = [-17 : 20 : 7]$입니다. $(-17)^3 + 20^3 = 3087 = 9 \cdot 7^3$으로 확인할 수 있습니다. $N \ne O$이므로 $O$는 변곡점이 아닙니다.

$O$를 항등원으로 하면 (4)에 의해 $O + P + I = N$, 곧 $P + I = N$입니다. $I$의 역원은 $\mathsf{t}(I, N)$이고, 직선 $7x + 7y = 3z$ 위의 나머지 점 $[20 : -17 : 7]$입니다.
:::

:::example[원소가 둘인 체에서 모든 점이 변곡점인 곡선]
$k$의 원소가 $0$, $1$뿐이고 $F = X^3 + Y^2Z + YZ^2$이라 합시다. $\mathbb{P}^2(k)$의 일곱 점을 넣어 보면 $F$ 위의 점은 $[0 : 1 : 0]$, $[0 : 0 : 1]$, $[0 : 1 : 1]$의 셋입니다. $1$차 인수가 있다면 그 직선의 세 점이 모두 $F$ 위에 있어야 하므로 직선은 $x = 0$이어야 하는데, $X = 0$을 넣어도 $F$는 $0$이 되지 않습니다. 그래서 $F$는 기약입니다.

세 점에서의 접선은 차례로 $z = 0$, $y = 0$, $y = z$이고, 어느 직선 위에서도 $F$는 $X^3$이 됩니다. 그러므로 세 점은 모두 변곡점이고 $\mathsf{t}(P, P) = P$입니다. 직선 $x = 0$ 위에서는 $F = YZ(Y + Z)$이므로 서로 다른 두 점의 셋째 교점은 나머지 한 점입니다. $O = [0 : 1 : 0]$으로 두면 원소가 셋인 군이고, 다른 두 점은 서로의 역원입니다.

$P = Q = R = [0 : 0 : 1]$일 때 결합법칙의 증명에 나온 아홉 항을 적어 보면 $[0 : 0 : 1]$이 다섯 번, 다른 두 점이 두 번씩 나옵니다. $G$와 $H$는 모두 접선의 식 $Y$와 $X^2$의 곱입니다. 점이 이렇게 많이 겹쳐도 증명은 그대로입니다.
:::

:::counterexample[단순점이 하나도 없는 기약 삼차곡선]
$\mathbb{Q}$ 위의 $X^3 + 2Y^3 + 4Z^3$ 위에는 점이 없습니다([[weierstrass-form-of-a-cubic|삼차곡선의 바이어슈트라스 꼴]]의 반례). $1$차 인수가 있으면 그 직선의 점이 곡선 위에 있을 것이므로 이 곡선은 기약입니다. $\mathbb{Q}$ 위의 $X^3 - 2Y^3$은 [[parametrization-of-singular-cubics|특이점이 있는 기약 삼차곡선의 매개화]]의 예에서 본 대로 기약이고 점이 $[0 : 0 : 1]$ 하나인데, 그 점의 중복도는 $3$입니다. 두 곡선에서는 항등원으로 삼을 점이 없으므로 이 항목의 군이 없습니다. (7)의 두 경우입니다.
:::

:::counterexample[직선을 인수로 갖는 삼차곡선]
$F = X(YZ - X^2)$이라 합시다. $[0 : 1 : 1]$에서 $X$에 대한 [[formal-partial-derivatives|편도함수]] $YZ - 3X^2$의 값이 $1$이므로 이 점은 $F$의 단순점이고, 접선은 $x = 0$입니다. 이 직선의 식 $X$가 $F$를 나누므로 직선 위의 중복도가 정해지지 않고, $[0 : 1 : 1]$과 자기 자신의 셋째 교점도 정해지지 않습니다. 기약이라는 가정을 빼면 (1)이 성립하지 않습니다.
:::

:::counterexample[변곡점이 아닌 항등원과 역원]
첫 예의 $F$와 $O = [1 : 2 : 1]$에서 $\mathsf{t}(I, O) = P$입니다. $P + I = N$이고 $N \ne O$이므로 $P$는 $I$의 역원이 아닙니다. "$O$를 지나는 직선의 셋째 교점이 역원이다"는 (5)의 (ii)의 말은 $O$가 변곡점일 때의 것입니다. $I$, $O$, $P$는 한 직선과 $F$의 세 교점이지만 그 합도 항등원 $O$가 아니라 $N$입니다.
:::

## 확인 질문

:::check[$O$와 $\mathsf{t}(P, Q)$가 같은 점이면 $P + Q$는 어느 점입니까?]
$P + Q = \mathsf{t}(O, O) = N$입니다. 직선 대신 $O$에서의 접선을 긋습니다. (4)로 보아도 $P + Q + O = N$입니다. $O$가 변곡점이면 $P + Q = O$이고 $P$와 $Q$는 서로의 역원입니다.
:::

:::check[특이점 $C$가 있는 기약 삼차곡선에서 $C$를 군에 넣으면 무엇이 잘못됩니까?]
$P$가 단순점이면 직선 $PC$는 $C$에서 두 번 이상, $P$에서 한 번 이상 만나므로 중복도는 차례로 $2$와 $1$입니다. 셋째 교점은 다시 $C$이고, $O$를 지나는 직선을 그어도 $C$가 나옵니다. 모든 단순점 $P$에서 $P + C = C$가 되는 셈입니다. 단순점이 $O$ 말고도 있으면 이런 원소는 군에 있을 수 없습니다. $C$와 $C$의 셋째 교점은 $C$를 지나는 여러 직선 가운데 어느 것을 쓸지부터 정해지지 않습니다.
:::

:::check[결합법칙의 증명에서 $k$가 유한체여도 되는 까닭은 무엇입니까?]
쓴 점 아홉 개가 모두 $\mathbb{P}^2(k)$의 점이고, 거기서의 교점의 중복도를 더하면 $9$가 되기 때문입니다. 체를 넓혀 교점을 더 찾을 필요가 없습니다. 케일리–바카라크 정리의 (5)도 점이 충분히 많다는 가정을 하지 않습니다. 둘째 예에서는 점이 셋뿐인 곡선에서 증명이 그대로 맞는 것을 보았습니다.
:::

:::check[$\mathsf{t}(P, Q)$ 자체를 연산으로 쓰면 언제 군이 됩니까?]
$\mathsf{t}$의 항등원이 $E$라 합시다. 모든 $P$에서 $\mathsf{t}(E, P) = P$이면 $E, P, P$가 한 직선과의 세 교점이므로 (4)에 의해 $2 \cdot P = N - E$입니다. $P = O$를 넣으면 $N - E = O$이므로 모든 $P$에서 $2 \cdot P = O$입니다. 거꾸로 모든 $P$에서 $2 \cdot P = O$이면 $\mathsf{t}(P, Q) = N - P - Q = N + P + Q$이고, 이것은 $N$을 항등원으로 하는 아벨군입니다. 곧 $\mathsf{t}$가 군의 연산인 것은 정확히 $(\mathsf{Sm}(F), +_O)$의 모든 원소의 두 배가 $O$일 때입니다.
:::
