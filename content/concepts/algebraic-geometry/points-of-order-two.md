---
title: 위수가 2인 점
title_en: Points of Order Two
aliases: [2-꼬임점, 2-꼬임 부분군, points of order 2, 2-torsion points, two-torsion subgroup]
kind: proposition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 타원곡선 y² = x³ + ax + b 의 위수가 2 인 점은 x³ + ax + b 의 근 e 에 대한 점 (e, 0) 이다. 두 배가 무한원점인 점은 1개, 2개, 4개 가운데 하나이고 3개일 수는 없다. 세 근이 모두 체 안에 있으면 그런 두 점의 합이 셋째 점이다. 유한체에서는 점의 개수가 짝수인지가 근이 있는지로 정해진다.
requires: [field, polynomial-ring, factor-theorem-for-polynomials, evaluation-homomorphism, degree-of-a-polynomial, elliptic-curve, cubic-multiple-root-criterion, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, group-law-on-elliptic-curve, doubling-formula, order-of-an-element, torsion-subsets-of-abelian-groups, order-of-a-finite-field, cauchy-theorem, order-divides-group-order, lagrange-theorem, cyclic-subgroup, rational-numbers-field, gauss-lemma, points-of-elliptic-curves-examples]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.5.3절 The Congruent Number Problem, Theorem 6.5.14 뒤의 문단 (p.145); 6.5.1절 The Torsion Subgroup of E(Q), 둘째 문단의 예와 SAGE Example 6.5.3 (p.141)"
    checked: original
    note: "출처는 곡선 y² = x³ − n²x 의 위수가 유한한 유리수점이 𝓞, (0, 0), (n, 0), (−n, 0) 이라고 증명 없이 적는다. (3)은 이 네 점이 두 배 하면 무한원점인 점의 전부라는 것까지만 준다. p.141 의 예는 y² = x³ − 5x + 4 의 위수가 유한한 유리수점이 𝓞 과 (1, 0) 이라는 것이고, 예시 '근이 하나뿐인 삼차식' 이 같은 곡선을 쓴다. Example 6.5.3 에는 y² = x³ − 4x 의 위수가 유한한 유리수점의 군이 원소 2개인 순환군 둘의 직곱과 동형이라는 출력도 있다. (3)의 마지막 문장에서 n = 2 인 경우의 곡선이다."
  - ref: li-mordell-weil
    loc: "1절 Basic Properties of Elliptic Curves, Proposition 1.3 의 증명 (p.5–6)"
    checked: original
    note: "출처는 일반 바이어슈트라스 방정식에서, 위수가 2 인 점의 x좌표가 배점 공식의 분모인 삼차식의 근이라는 것을 쓴다. y² = x³ + ax + b 에서는 그 삼차식이 4(x³ + ax + b) 이다."
  - ref: halbeisen-hungerbuhler-congruent
    loc: "1절 Introduction, 덧셈의 공식 목록의 셋째 항과 그 뒤의 문단, p.3"
    checked: original
    note: "출처는 곡선 y² = x³ − A²x 에서 위수가 2 인 점은 (0, 0), (±A, 0) 뿐임을 쉽게 확인할 수 있다고 적는다. (3)의 마지막 문장이 그것이다."
  - ref: mondal-chalil-banerjee-nagell-lutz
    loc: "Lemma 2 와 그 증명의 첫머리, p.3–4"
    checked: original
    note: "2P 가 무한원점이면 P = −P 이고 y = 0 이라는 논법이 있다. 출처는 이차 수체 위의 점에서 쓰고, 이어서 x좌표가 대수적 정수임을 보인다."
  - ref: dalawat-congruent-numbers
    loc: "6절 Elliptic curves : results and conjectures, THEOREM 18 앞의 문단 (p.14)"
    checked: original
    note: "출처는 곡선 αy² = x³ − x 의 위수가 유한한 유리수점이 O 와 위수가 2 인 세 점 (−1, 0), (0, 0), (1, 0) 이라고 증명 없이 적는다. (3)의 마지막 문장에서 n = 1 인 세 점과 좌표가 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(F)$, $\mathbf{o}$, 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 덧셈과 정수배는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이고, 위수는 [[order-of-an-element|원소의 위수]]의 것이다. [[polynomial-ring|다항식환]] $F[X]$에서 $f = X^3 + aX + b$라 하고, 근은 [[evaluation-homomorphism|대입 준동형]]의 뜻이다. $m = 2$일 때의 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 부분군
$$
\begin{aligned}
T_2 &= T_2(E_{a,b}(F)) \\
&= \{P \in E_{a,b}(F) : 2 \cdot P = \mathbf{o}\}
\end{aligned}
$$
을 생각하자. $T_2$는 $E_{a,b}(F)$의 부분군이다.

1. (위수가 2인 점) $P \in E_{a,b}(F)$의 위수가 $2$인 것은 정확히 $f(e) = 0$인 $e \in F$에 대하여 $P = (e, 0)$일 때이다.
2. (개수) $T_2$는 $\mathbf{o}$와, $F$ 안의 $f$의 근 $e$마다 하나씩인 점 $(e, 0)$으로 이루어진다. $f$의 $F$ 안의 근의 개수는 $0$, $1$, $3$ 가운데 하나이고, 따라서 $|T_2|$는 차례로 $1$, $2$, $4$이다.
3. (세 근이 모두 있을 때) $f$의 근이 $F$ 안에 셋 있으면 그 근을 $e_1$, $e_2$, $e_3$이라 할 때 $f = (X - e_1)(X - e_2)(X - e_3)$이고
   $$
   (e_1, 0) + (e_2, 0) = (e_3, 0)
   $$
   이다. 세 근의 순서를 바꾸어도 같은 식이 성립한다. 이때 $T_2$는 원소가 $4$개이고 $\mathbf{o}$가 아닌 원소의 위수가 모두 $2$이며, [[cyclic-subgroup|순환군]]이 아니다. 특히 $n \in F$, $n \ne 0$이면 $(-n^2, 0)$은 타원곡선이고
   $$
   \begin{aligned}
   &T_2(E_{-n^2,0}(F)) \\
   &\ = \{\mathbf{o}, (0, 0), (n, 0), (-n, 0)\}
   \end{aligned}
   $$
   이다.
4. (유한체) $F$가 [[order-of-a-finite-field|유한체]]라 하자. $|E_{a,b}(F)|$가 짝수인 것은 정확히 $f$가 $F$ 안에 근을 가질 때이다. $f$의 근이 $F$ 안에 셋 있으면 $4$는 $|E_{a,b}(F)|$를 나눈다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, let $(a, b)$ be an elliptic curve over $F$, and put $f = X^3 + aX + b \in F[X]$. Consider the $2$-torsion subgroup
$$
\begin{aligned}
T_2 &= T_2(E_{a,b}(F)) \\
&= \{P \in E_{a,b}(F) : 2 \cdot P = \mathbf{o}\},
\end{aligned}
$$
which is a subgroup of $E_{a,b}(F)$.

1. (Points of order two) A point $P \in E_{a,b}(F)$ has order $2$ exactly when $P = (e, 0)$ for some $e \in F$ with $f(e) = 0$.
2. (Their number) $T_2$ consists of $\mathbf{o}$ and one point $(e, 0)$ for each root $e$ of $f$ in $F$. The number of roots of $f$ in $F$ is $0$, $1$ or $3$, and accordingly $|T_2|$ is $1$, $2$ or $4$.
3. (When all three roots are present) If $f$ has three roots $e_1$, $e_2$, $e_3$ in $F$, then $f = (X - e_1)(X - e_2)(X - e_3)$ and
   $$
   (e_1, 0) + (e_2, 0) = (e_3, 0).
   $$
   The same equation holds for every ordering of the roots. In this case $T_2$ has $4$ elements, every element other than $\mathbf{o}$ has order $2$, and $T_2$ is not cyclic. In particular, if $n \in F$ and $n \ne 0$, then $(-n^2, 0)$ is an elliptic curve and
   $$
   \begin{aligned}
   &T_2(E_{-n^2,0}(F)) \\
   &\ = \{\mathbf{o}, (0, 0), (n, 0), (-n, 0)\}.
   \end{aligned}
   $$
4. (Finite fields) Let $F$ be a finite field. Then $|E_{a,b}(F)|$ is even exactly when $f$ has a root in $F$. If $f$ has three roots in $F$, then $4$ divides $|E_{a,b}(F)|$.
:::

## 직관

두 배 하면 $\mathbf{o}$가 되는 점은 스스로가 자기의 역원인 점입니다. 역원은 가로축에 대해 뒤집은 점이므로, 뒤집어도 그대로인 점, 곧 가로축 위의 점이 그런 점입니다. 가로축과 만나는 곳은 $x^3 + ax + b = 0$의 근이 알려 줍니다. 그래서 위수가 $2$인 점을 찾는 일은 삼차방정식을 푸는 일과 같습니다.

근이 딱 둘인 경우는 없습니다. 근 둘을 알면 삼차식을 두 일차식으로 나눈 몫이 일차식이라 셋째 근도 같은 체 안에 있고, 타원곡선의 조건 때문에 셋째 근은 앞의 둘과 다릅니다. 군의 쪽에서 보아도 그렇습니다. 위수가 $2$인 서로 다른 두 점을 더하면 셋째 점이 나와야 합니다.

세 점 $(e_1, 0)$, $(e_2, 0)$, $(e_3, 0)$은 모두 가로축이라는 한 직선 위에 있습니다. 한 직선 위의 세 점은 합이 $\mathbf{o}$이므로 두 점의 합은 셋째 점을 뒤집은 것이고, 셋째 점은 뒤집어도 그대로입니다.

## 증명

:::idea
$2 \cdot P = \mathbf{o}$를 $y = 0$으로 바꾸고 $f$의 근을 센다. 유한체에서는 코시 정리와 라그랑주 정리가 위수와 개수를 이어 준다.
:::

:::hint
$f$가 서로 다른 두 근 $e_1$, $e_2$를 가지면 $f = (X - e_1)(X - e_2)q$이다. $q$는 어떤 다항식인가?
:::

:::proof
$T_2$가 부분군이라는 것은 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 (1)이다.

**1의 증명.** 위수가 $2$인 것은 $2 \cdot P = \mathbf{o}$이고 $1 \cdot P = P \ne \mathbf{o}$라는 뜻이다. [[doubling-formula|배점 공식]]의 (2)에 의해 이것은 $P$가 $y$좌표가 $0$인 좌표를 갖는 점이라는 것과 같다. 타원곡선의 점과 무한원점의 (3)에 의해 $(e, 0)$이 점인 것은 정확히 $f(e) = 0$일 때이다.

**2의 증명.** $2 \cdot P = \mathbf{o}$인 점은 $\mathbf{o}$와 위수가 $2$인 점이므로 첫 문장은 (1)에서 나온다. 서로 다른 근 $e$는 서로 다른 점 $(e, 0)$을 주므로 $|T_2|$는 근의 개수에 $1$을 더한 것이다.

$f$는 차수가 $3$이므로 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 근은 많아야 셋이다. 서로 다른 두 근 $e_1$, $e_2$가 있다고 하자. 같은 항목의 (2)에 의해 $f = (X - e_1)h$인 $h \in F[X]$가 있고, $e_2$를 대입하면 $(e_2 - e_1)h(e_2) = 0$이다. $e_2 \ne e_1$이므로 $h(e_2) = 0$이고, 다시 $h = (X - e_2)q$이다. $f$가 차수가 $3$인 모닉 다항식이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $q$는 차수가 $1$인 모닉 다항식이고, $q = X - e_3$인 $e_3 \in F$가 있다. 따라서
$$
f = (X - e_1)(X - e_2)(X - e_3)
$$
이고, [[cubic-multiple-root-criterion|x³ + ax + b 의 중근과 4a³ + 27b²]]의 (3)(ii)에 의해 $e_1$, $e_2$, $e_3$은 서로 다르다. 그러므로 근이 둘 이상이면 정확히 셋이다.

**3의 증명.** 인수분해는 (2)의 증명에서 얻었다. $(e_1, 0)$과 $(e_2, 0)$은 $x$좌표가 다르므로 [[slope-of-chord-or-tangent|기울기]]는 $\frac{0 - 0}{e_2 - e_1} = 0$이고, [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)에 의해 합의 $x$좌표는 $-e_1 - e_2$, $y$좌표는 $0$이다. 앞 문단에서 인용한 (3)(ii)에 의해 $e_1 + e_2 + e_3 = 0$이므로 $-e_1 - e_2 = e_3$이다. 세 근의 역할은 대칭이므로 어떤 순서로도 성립한다. (2)에 의해 $|T_2| = 4$이고, (1)에 의해 $\mathbf{o}$가 아닌 원소의 위수는 $2$이다. $T_2$가 순환군이면 생성원 $P$에 대하여 $T_2 = \{n \cdot P : n \in \mathbb{Z}\}$인데, $2 \cdot P = \mathbf{o}$이므로 이 집합의 원소는 $\mathbf{o}$와 $P$뿐이다. 이것은 $|T_2| = 4$에 어긋난다.

$n \ne 0$이면 $-n^2 \ne 0$이므로 [[elliptic-curve|타원곡선의 방정식]]의 (4)에 의해 $(-n^2, 0)$은 타원곡선이다. $X^3 - n^2X = X(X - n)(X + n)$이고, $2n \ne 0$이므로 $0$, $n$, $-n$은 서로 다르다. (2)를 쓰면 된다.

**4의 증명.** $f$가 근 $e$를 가지면 (1)에 의해 $(e, 0)$의 위수는 $2$이고, [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $2$는 $|E_{a,b}(F)|$를 나눈다. 거꾸로 $|E_{a,b}(F)|$가 짝수이면 [[cauchy-theorem|코시 정리]]의 (1)에 의해 위수가 $2$인 점이 있고, (1)에 의해 $f$는 근을 갖는다. 근이 셋이면 $T_2$는 원소가 $4$개인 부분군이므로 [[lagrange-theorem|라그랑주 정리]]에 의해 $4$는 $|E_{a,b}(F)|$를 나눈다.
:::

## 예시와 반례

:::example[근이 하나뿐인 삼차식]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 5x + 4$에서 $x^3 - 5x + 4 = (x - 1)(x^2 + x - 4)$입니다. $x^2 + x - 4$의 유리수 근은 [[gauss-lemma|가우스 보조정리]]의 (3)(유리근 정리)에 의해 $4$의 약수인 정수여야 하는데, $1, 2, 4, -1, -2, -4$를 넣으면 $-2$, $2$, $16$, $-4$, $-2$, $8$이라 근이 없습니다. 따라서 위수가 $2$인 점은 $(1, 0)$ 하나이고 $|T_2| = 2$입니다.
:::

:::example[근이 없는 경우와 셋인 경우]
[[points-of-elliptic-curves-examples|타원곡선의 점의 예]]의 (1)에서 $\mathbb{Z}_5$ 위의 $y^2 = x^3 + x + 1$은 점이 $9$개입니다. $9$는 홀수이므로 (4)에 의해 $x^3 + x + 1$은 $\mathbb{Z}_5$ 안에 근이 없습니다. 같은 항목의 (3)의 $y^2 = x^3 - x$는 근이 $0$, $1$, $4$의 셋이고 점의 개수 $8$은 $4$의 배수입니다.
:::

:::counterexample[거꾸로는 되지 않는 4의 배수]
$\mathbb{Z}_5$ 위의 타원곡선 $y^2 = x^3 + x$에서 $x^3 + x = x(x - 2)(x - 3)$이므로 근이 셋이고 점은 $4$개입니다. 그런데 $y^2 = x^3 + x + 2$도 점이 $4$개이지만 근은 $4$ 하나뿐입니다. 점은 $\mathbf{o}$, $(1, \pm 2)$, $(4, 0)$입니다. $4$가 $|E_{a,b}(F)|$를 나누어도 근이 셋이라고 할 수는 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 7x + 6$에서 $(1, 0) + (2, 0)$을 구하라.]
$x^3 - 7x + 6 = (x - 1)(x - 2)(x + 3)$이므로 (3)에 의해 합은 $(-3, 0)$입니다. 가로축을 따라 셋째 근으로 가면 됩니다.
:::

:::check[타원곡선의 점 $P$, $Q$의 위수가 모두 $2$이고 $P \ne Q$이면 $P + Q$의 위수는 얼마인가?]
$2$입니다. $2 \cdot (P + Q) = 2 \cdot P + 2 \cdot Q = \mathbf{o}$이고, $P + Q = \mathbf{o}$이면 $Q = -P = P$가 되어 가정에 어긋납니다. 근의 말로 하면, 서로 다른 두 근이 있을 때 셋째 근이 있고 앞의 둘과 다르다는 것입니다.
:::
