---
title: 순서체
title_en: Ordered Field
aliases: [ordered field, 체의 순서, 순서를 줄 수 있는 체, 순서체의 부호, sgn, Cauchy bound]
kind: definition
field: field-theory
msc: ["12J15", "12D15"]
level: undergrad
summary: "체 위의 엄격한 전순서로서 덧셈과 양수의 곱셈에 맞는 것이 주어진 체를 순서체라 한다. 부등식의 계산 법칙, 0 이 아닌 제곱은 양수라는 것, 표수가 0 이고 유리수가 순서를 지키며 들어 있다는 것을 실수의 최소상계 성질 없이 보인다. 양수의 집합으로 순서를 정하는 방법, 부호와 절댓값, 다항식의 값의 부호가 멀리서는 최고차항으로 정해진다는 것도 진술한다."
requires: [mathematical-induction, relation, finite-set, partial-order, well-ordered-set, real-order-axioms, absolute-value, ring, ring-basic-properties, ring-homomorphism, field, subfield, characteristic-of-a-ring, order-of-a-finite-field, smallest-subfield-of-characteristic-zero, rational-numbers-field, complex-field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, field-of-fractions, sqrt2-is-irrational]
sources:
  - ref: netzer-real-algebraic-geometry
    loc: "1절 Real Algebra and Geometry, Definition 1 뒤의 문단들 p.1"
    checked: original
    note: "출처는 실폐체의 순서를 먼저 말한 뒤, 덧셈과 0 이상인 원소의 곱셈에 맞는 전순서를 field ordering 이라 부른다. 이 항목은 ≤ 대신 < 로 네 조건을 적는다. (1)의 (i)에 의해 두 꼴은 서로 옮겨진다. p.1 의 끝은 ℝ(t) 에 모든 실수 r 에서 r < t 인 순서가 하나뿐이고 그때 t 의 역수가 어떤 양의 실수보다도 작은 양의 원소라고 적는다. '모든 실수보다 큰 원소가 있는 순서체'와 같은 예이다. 이 항목은 그 순서가 있다는 것만 보인다."
  - ref: cohen-mahboubi-real-closed-fields
    loc: "3.1절 Extension of the hierarchy pp.11–12; 3.2절 Signs, case analysis based on comparisons p.12; 4.1절 cauchy_bound, cauchy_boundP p.17"
    checked: original
    note: "3.1절은 정역의 순서를 ≤ 로 적은 다섯 조건으로 정한다. 음이 아닌 두 원소의 합과 곱이 음이 아니라는 것, x 와 −x 가 모두 음이 아니면 x = 0 이라는 것, 0 ≤ y − x 가 x ≤ y 와 같다는 것, x 와 −x 가운데 하나는 음이 아니라는 것이다. (5)와 같은 발상이다. 3.2절은 부호 함수의 값을 정수로 둔다. (6)도 그렇게 한다. p.17 의 cauchy_bound 는 다항식의 모든 계수의 절댓값의 합을 최고차계수의 절댓값으로 나눈 것이고, cauchy_boundP 는 근의 절댓값이 그 이하라는 것이다. 그 수는 (8)의 B 와 같은 수이다. (8)은 근의 위치만이 아니라 그 바깥에서의 부호까지 진술한다."
  - ref: lebl-basic-analysis
    loc: "1.1절 Basic properties, Definition 1.1.7 p.25, Proposition 1.1.8 과 1.1.9 p.26, Example 1.1.10 p.27, 연습문제 1.1.1–1.1.3, 1.1.8 p.27, 1.1.11, 1.1.12 p.28"
    checked: original
    note: "Definition 1.1.7 은 순서가 있는 체로서 덧셈과 양수의 곱에 맞는 것을 ordered field 라 한다. 이 항목의 정의와 같다. Proposition 1.1.8 은 (1)의 여러 법칙과 0 이 아닌 제곱이 양수라는 것이다. Example 1.1.10 은 i 의 제곱이 −1 이라는 것으로 ℂ 가 순서체가 될 수 없다고 한다. (2)의 (iii)과 같은 논법이다. 연습문제 1.1.2 는 공집합이 아닌 유한 부분집합에 최소와 최대가 있음을 보이는 것으로, (4)의 (ii)의 증명이 쓰는 사실이다. 연습문제 1.1.12 는 순서체가 가산인 무한집합을 품는다는 것을 묻는다. (2)의 (ii)와 이어진다. 연습문제 1.1.8 의 (b)는 원소가 셋인 체가 순서체가 될 수 없음을 보이라는 것이고, (2)의 (iii)이 유한체에 대해 말하는 것의 한 경우이다. 연습문제 1.1.11 은 두 부등식을 변끼리 더하는 것으로, (1)의 (ii)의 끝에 해당한다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "3절 Real Nullstellensatz 의 3.1 (2), 각주 8, 9 p.17; 3.1 (3) (c)의 Remark p.18"
    checked: original
    note: "각주 8 은 ≤ 로 적은 순서체의 정의이다. 각주 9 는 합과 곱에 닫히고 제곱을 모두 품으며 −1 을 품지 않는 부분집합을 preorder 라 하고, 모든 원소에서 그것이나 그 음원이 들어 있을 때 순서로 본다. 0 이상인 원소의 집합으로 순서를 말하는 것이고, 양수의 집합으로 말하는 (5)와 견줄 수 있다. p.18 의 Remark 는 Q(√2) 에 순서가 정확히 둘이라고 적는다. '두 순서를 갖는 체'와 같은 예이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$가 [[field|체]]라 하자. $0$, $1$, $-a$, $a - b$, 곱 $ab$, 정수배 $n \cdot a$는 [[ring|환]]의 표기이고, $a^{-1}$은 체의 역원이다. $F$의 원소 $n \cdot 1$과 정수 $n$을 구별한다.

**순서체.** $F$ 위의 [[relation|관계]] $<$가 다음 네 조건을 만족하는 것은 정확히 $<$가 **체 $F$의 순서**(ordering of the field $F$)일 때이다. 아래에서 $a$, $b$, $c$는 $F$의 임의의 원소이다.

- (삼분법) $a < b$, $a = b$, $b < a$ 가운데 정확히 하나가 성립한다.
- (추이성) $a < b$이고 $b < c$이면 $a < c$이다.
- (덧셈과 순서) $a < b$이면 $a + c < b + c$이다.
- (곱셈과 순서) $0 < a$이고 $0 < b$이면 $0 < ab$이다.

체 $F$와 그 순서 $<$의 쌍 $(F, <)$를 **순서체**(ordered field)라 하고, 순서가 문맥에서 분명하면 $F$라고만 쓴다. 앞의 두 조건은 $<$가 [[partial-order|부분순서와 전순서]]의 뜻의 엄격한 전순서라는 것과 같다. $a \le b$는 "$a < b$이거나 $a = b$"를, $a > b$는 $b < a$를, $a \ge b$는 $b \le a$를 뜻한다. $0 < a$인 $a$를 **양수**, $a < 0$인 $a$를 **음수**라 한다. $\mathbb{R}$이나 $\mathbb{Q}$에서 따로 말하지 않으면 $<$는 보통의 순서이다.

(1)–(9)에서 $(F, <)$는 순서체이고 $a, b, c, d, x, y$는 $F$의 원소이다.

1. (부등식의 계산)
   - (i) $\le$는 $F$ 위의 전순서이고 $<$는 그 엄격한 부분이다. 특히 "$a < b$"가 성립하지 않는 것은 정확히 $b \le a$일 때이고, $a \le b$이고 $b < c$이면 $a < c$이며, $a < b$이고 $b \le c$이면 $a < c$이다.
   - (ii) $a < b$인 것은 정확히 $a + c < b + c$일 때이고, 정확히 $0 < b - a$일 때이고, 정확히 $-b < -a$일 때이다. $a \le b$이고 $c \le d$이면 $a + c \le b + d$이고, 앞의 두 부등식 가운데 하나라도 $<$이면 $a + c < b + d$이다.
   - (iii) $a < b$이고 $0 < c$이면 $ac < bc$이다. $a < b$이고 $c < 0$이면 $bc < ac$이다. $0 \le a \le b$이고 $0 \le c \le d$이면 $ac \le bd$이다.
   - (iv) $a > 0$이면 $a^{-1} > 0$이다. $0 < a < b$이면 $0 < b^{-1} < a^{-1}$이다.
   - (v) $0 \le a < b$이고 $n$이 자연수이면 $a^n < b^n$이다.
2. (제곱과 표수)
   - (i) $x \ne 0$이면 $x^2 > 0$이다. 특히 $1 > 0$이고 $-1 < 0$이다.
   - (ii) 길이 $n \ge 0$인 $F$의 원소의 열 $x_1, \dots, x_n$에 대하여 $x_1^2 + \cdots + x_n^2 \ge 0$이고, 이 합이 $0$인 것은 정확히 모든 $x_i$가 $0$일 때이다. 자연수 $n$에서 $n \cdot 1 > 0$이고, $\operatorname{char} F = 0$이며 $F$는 무한집합이다.
   - (iii) $-1$은 $F$의 원소의 제곱의 유한 합이 아니다. 따라서 $x^2 = -1$인 원소 $x$를 갖는 체나 표수가 $0$이 아닌 체, 특히 유한체와 $\mathbb{C}$에는 순서가 없다.
3. (유리수) $\theta : \mathbb{Q} \to F$를 [[smallest-subfield-of-characteristic-zero|표수가 0 인 체의 가장 작은 부분체]]의 (2)의 환 준동형이라 하자. 유리수 $r$, $s$에서 $r < s$인 것은 정확히 $\theta(r) < \theta(s)$일 때이다. 특히 유리수체 $\mathbb{Q}$의 순서는 보통의 순서 하나뿐이다.
4. (사이와 바깥, 크기순으로 늘어놓기)
   - (i) $a < b$이면 $a < (a + b)(2 \cdot 1)^{-1} < b$이고, $a - 1 < a < a + 1$이다.
   - (ii) $E$가 $F$의 유한 부분집합이고 원소를 $N$개 가지면, $E = \{y_1, \dots, y_N\}$이고 $y_1 < y_2 < \cdots < y_N$인 열 $y_1, \dots, y_N$이 정확히 하나 있다. 이것을 $E$를 **크기순으로 늘어놓은 열**이라 한다.
5. (양수의 집합) $P = \{x \in F : 0 < x\}$라 하면 $x, y \in P$일 때 $x + y, xy \in P$이고, 모든 $x \in F$에서 $x \in P$, $x = 0$, $-x \in P$ 가운데 정확히 하나가 성립한다. 거꾸로 $K$가 체이고 $P \subseteq K$가 이 두 성질을 가지면, $P$가 양수 전체의 집합인 $K$의 순서가 정확히 하나 있다. 그것은 "$y - x \in P$일 때, 그리고 그때에만 $x < y$"인 관계이다.
6. (부호) $x > 0$이면 $\operatorname{sgn} x = 1$, $x = 0$이면 $\operatorname{sgn} x = 0$, $x < 0$이면 $\operatorname{sgn} x = -1$로 정하고, 이 정수를 $x$의 **부호**(sign)라 한다. 치환의 부호와는 다른 것이다.
   - (i) $\operatorname{sgn}(xy) = (\operatorname{sgn} x)(\operatorname{sgn} y)$이고 $\operatorname{sgn}(-x) = -\operatorname{sgn} x$이다. $n \ge 0$이면 $\operatorname{sgn}(x^n) = (\operatorname{sgn} x)^n$이다.
   - (ii) $c > 0$이면 $\operatorname{sgn}(cx) = \operatorname{sgn} x$이다. $c \ne 0$이고 $k$가 $0$ 이상인 정수이면 $c^{2k} > 0$이므로 $\operatorname{sgn}(c^{2k} x) = \operatorname{sgn} x$이다.
7. (절댓값) $x \ge 0$이면 $|x| = x$, $x < 0$이면 $|x| = -x$로 정한다. $|x| \ge 0$이고, $|x| = 0$인 것은 정확히 $x = 0$일 때이며, $|-x| = |x|$, $|xy| = |x||y|$이다. $|x| < y$인 것은 정확히 $-y < x < y$일 때이다. $|x + y| \le |x| + |y|$이고, 유한 합에 대해서도 $|x_1 + \cdots + x_n| \le |x_1| + \cdots + |x_n|$이다. 또 $|x| < |y|$이면 $\operatorname{sgn}(x + y) = \operatorname{sgn} y$이다.
8. (다항식의 부호) $f \in F[Y]$가 영다항식이 아니고 $d = \deg f$, $c$가 최고차계수, $c_i$가 $f$의 $i$차 계수라 하자([[polynomial-ring|다항식환]]의 부정원을 $Y$로 쓴다).
   $$
   B = 1 + |c|^{-1} \sum_{i=0}^{d-1} |c_i|
   $$
   로 두면 $|y| > B$인 모든 $y \in F$에서 $\operatorname{sgn} f(y) = (\operatorname{sgn} c)(\operatorname{sgn} y)^d$이다. 곧 $y > B$이면 $\operatorname{sgn} f(y) = \operatorname{sgn} c$이고, $y < -B$이면 $\operatorname{sgn} f(y) = (-1)^d \operatorname{sgn} c$이다. 따라서 $f$의 모든 근 $y$에서 $-B \le y \le B$이다.
9. (물려받은 순서) $K$가 체이고 $\varphi : K \to F$가 $\varphi(1) = 1$인 환 준동형이면, "$\varphi(a) < \varphi(b)$일 때, 그리고 그때에만 $a < b$"인 관계는 $K$의 순서이다. 특히 $K$가 $F$의 [[subfield|부분체]]이면 $<$를 $K$로 제한한 관계는 $K$의 순서이다. $F$의 부분체에 순서를 따로 말하지 않으면 이 순서를 준다.
10. (실수와 유리수) $\mathbb{R}$과 $\mathbb{Q}$는 보통의 순서로 순서체이고, 실수에서 (7)의 $|x|$는 [[absolute-value|절댓값]]의 것과 같다.
:::

:::english
Let $F$ be a field. The notation $0$, $1$, $-a$, $a - b$, $ab$ and the integer multiple $n \cdot a$ are those of rings. The element $n \cdot 1$ of $F$ is distinguished from the integer $n$.

**Ordered fields.** A relation $<$ on $F$ is an **ordering of the field $F$** if and only if it satisfies the following four conditions for all $a, b, c \in F$.

- (Trichotomy) Exactly one of $a < b$, $a = b$, $b < a$ holds.
- (Transitivity) If $a < b$ and $b < c$, then $a < c$.
- (Addition) If $a < b$, then $a + c < b + c$.
- (Multiplication) If $0 < a$ and $0 < b$, then $0 < ab$.

A pair $(F, <)$ of a field and an ordering of it is called an **ordered field**, written $F$ when the ordering is clear. The first two conditions say that $<$ is a strict total order. We write $a \le b$ for "$a < b$ or $a = b$", $a > b$ for $b < a$, and $a \ge b$ for $b \le a$. An element $a$ with $0 < a$ is **positive**, and one with $a < 0$ is **negative**. On $\mathbb{R}$ and $\mathbb{Q}$, the symbol $<$ denotes the usual order unless stated otherwise.

In (1)–(9), $(F, <)$ is an ordered field and $a, b, c, d, x, y \in F$.

1. (Rules for inequalities)
   - (i) $\le$ is a total order on $F$ with strict part $<$. In particular "$a < b$" fails if and only if $b \le a$; if $a \le b$ and $b < c$ then $a < c$; if $a < b$ and $b \le c$ then $a < c$.
   - (ii) $a < b$ if and only if $a + c < b + c$, if and only if $0 < b - a$, if and only if $-b < -a$. If $a \le b$ and $c \le d$, then $a + c \le b + d$, and if one of the two given inequalities is strict, then $a + c < b + d$.
   - (iii) If $a < b$ and $0 < c$, then $ac < bc$. If $a < b$ and $c < 0$, then $bc < ac$. If $0 \le a \le b$ and $0 \le c \le d$, then $ac \le bd$.
   - (iv) If $a > 0$, then $a^{-1} > 0$. If $0 < a < b$, then $0 < b^{-1} < a^{-1}$.
   - (v) If $0 \le a < b$ and $n$ is a natural number, then $a^n < b^n$.
2. (Squares and characteristic)
   - (i) If $x \ne 0$, then $x^2 > 0$. In particular $1 > 0$ and $-1 < 0$.
   - (ii) For a sequence $x_1, \dots, x_n$ in $F$ of length $n \ge 0$ we have $x_1^2 + \cdots + x_n^2 \ge 0$, with equality if and only if every $x_i$ is $0$. For every natural number $n$ we have $n \cdot 1 > 0$; $\operatorname{char} F = 0$ and $F$ is infinite.
   - (iii) $-1$ is not a finite sum of squares of elements of $F$. Hence a field with an element $x$ such that $x^2 = -1$, or a field of nonzero characteristic, has no ordering; in particular finite fields and $\mathbb{C}$ have none.
3. (Rational numbers) Let $\theta : \mathbb{Q} \to F$ be the ring homomorphism with $\theta(1) = 1$. For rational $r$, $s$ we have $r < s$ if and only if $\theta(r) < \theta(s)$. In particular the usual order is the only ordering of the field $\mathbb{Q}$.
4. (Between, outside, listing in increasing order)
   - (i) If $a < b$, then $a < (a + b)(2 \cdot 1)^{-1} < b$; also $a - 1 < a < a + 1$.
   - (ii) If $E \subseteq F$ is finite with $N$ elements, there is exactly one sequence $y_1, \dots, y_N$ with $E = \{y_1, \dots, y_N\}$ and $y_1 < y_2 < \cdots < y_N$. It is called the **increasing listing** of $E$.
5. (Set of positive elements) Let $P = \{x \in F : 0 < x\}$. If $x, y \in P$, then $x + y, xy \in P$; and for each $x \in F$ exactly one of $x \in P$, $x = 0$, $-x \in P$ holds. Conversely, if $K$ is a field and $P \subseteq K$ has these two properties, then there is exactly one ordering of $K$ whose set of positive elements is $P$, namely the relation for which $x < y$ if and only if $y - x \in P$.
6. (Sign) Put $\operatorname{sgn} x = 1$ if $x > 0$, $\operatorname{sgn} x = 0$ if $x = 0$, and $\operatorname{sgn} x = -1$ if $x < 0$. This integer is the **sign** of $x$. It is not the sign of a permutation.
   - (i) $\operatorname{sgn}(xy) = (\operatorname{sgn} x)(\operatorname{sgn} y)$ and $\operatorname{sgn}(-x) = -\operatorname{sgn} x$. If $n \ge 0$, then $\operatorname{sgn}(x^n) = (\operatorname{sgn} x)^n$.
   - (ii) If $c > 0$, then $\operatorname{sgn}(cx) = \operatorname{sgn} x$. If $c \ne 0$ and $k$ is a nonnegative integer, then $c^{2k} > 0$, so $\operatorname{sgn}(c^{2k} x) = \operatorname{sgn} x$.
7. (Absolute value) Put $|x| = x$ if $x \ge 0$ and $|x| = -x$ if $x < 0$. Then $|x| \ge 0$, with $|x| = 0$ if and only if $x = 0$; $|-x| = |x|$ and $|xy| = |x||y|$. We have $|x| < y$ if and only if $-y < x < y$. Also $|x + y| \le |x| + |y|$, and $|x_1 + \cdots + x_n| \le |x_1| + \cdots + |x_n|$ for finite sums. If $|x| < |y|$, then $\operatorname{sgn}(x + y) = \operatorname{sgn} y$.
8. (Signs of polynomials) Let $f \in F[Y]$ be nonzero with degree $d$, leading coefficient $c$, and coefficients $c_i$. Put
   $$
   B = 1 + |c|^{-1} \sum_{i=0}^{d-1} |c_i|.
   $$
   For every $y \in F$ with $|y| > B$ we have $\operatorname{sgn} f(y) = (\operatorname{sgn} c)(\operatorname{sgn} y)^d$. That is, $\operatorname{sgn} f(y) = \operatorname{sgn} c$ if $y > B$, and $\operatorname{sgn} f(y) = (-1)^d \operatorname{sgn} c$ if $y < -B$. Hence every root $y$ of $f$ satisfies $-B \le y \le B$.
9. (Inherited orderings) If $K$ is a field and $\varphi : K \to F$ is a ring homomorphism with $\varphi(1) = 1$, then the relation for which $a < b$ if and only if $\varphi(a) < \varphi(b)$ is an ordering of $K$. In particular, if $K$ is a subfield of $F$, the restriction of $<$ to $K$ is an ordering of $K$. A subfield of $F$ is given this ordering unless stated otherwise.
10. (Real and rational numbers) $\mathbb{R}$ and $\mathbb{Q}$ with the usual order are ordered fields, and for real numbers the $|x|$ of (7) is the usual absolute value.
:::

## 직관

실수의 부등식을 다룰 때 쓰는 계산 법칙은 대부분 네 조건에서 나옵니다. 양변에 같은 수를 더하거나 양수를 곱해도 방향이 그대로라는 것, 음수를 곱하면 방향이 바뀐다는 것이 그렇습니다. 이 항목은 그 네 조건만 남기고, 실수의 최소상계 성질은 쓰지 않습니다. 그래서 $\mathbb{Q}$에서도, 뒤의 예시처럼 모든 자연수보다 큰 원소가 있는 체에서도 같은 법칙을 씁니다.

순서는 체의 연산과 단단히 묶여 있습니다. $0$이 아닌 원소의 제곱은 반드시 양수이므로 $1$은 양수이고, $1$을 거듭 더한 것도 모두 양수입니다. 그래서 순서체 안에는 유리수가 보통의 크기 순서 그대로 들어 있고, 유한체나 $\mathbb{C}$처럼 $-1$이 제곱의 합인 체에는 순서를 줄 수 없습니다.

순서를 정하는 일은 양수를 정하는 일과 같습니다((5)). $x$와 $y$를 견주는 것은 $y - x$가 양수인지 묻는 것이기 때문입니다. 그래서 새 체에 순서를 만들 때는 합과 곱에 닫히고 $0$이 아닌 원소마다 $x$와 $-x$ 가운데 꼭 하나를 담는 집합을 찾습니다.

(8)은 $y$가 멀리 가면 최고차항이 나머지 항을 모두 합친 것보다 크다는 것입니다. 얼마나 멀리 가야 하는지는 계수로 적은 식 $B$가 알려 줍니다.

## 증명

:::idea
(1)과 (2)는 네 조건에서 차례로 끌어낸다. (3)은 분모와 분자가 양수일 때로 줄인다. (5)는 $x < y$를 $0 < y - x$로 바꾸어 읽은 것이다. (8)은 $|y| > B$이면 낮은 차수의 항을 모두 더한 것의 절댓값이 최고차항의 절댓값보다 작다는 것을 보인다.
:::

:::hint
$x < 0$이면 $-x > 0$이고 $x^2 = (-x)(-x)$입니다.
:::

:::hint
$|y| > 1$이면 $i \le d - 1$일 때 $|y|^i \le |y|^{d-1}$입니다.
:::

:::proof
**쓰는 사실.** 체의 계산은 [[ring-basic-properties|환의 기본 성질]]을 쓴다. "전순서의 (n)"은 [[partial-order|부분순서와 전순서]]의 (n)이다. 유한 합은 [[finite-sums-in-a-ring|환의 유한 합]], 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 법칙으로 계산한다. 귀납법은 [[mathematical-induction|수학적 귀납법]]이다. 네 조건은 이름(삼분법, 추이성, 덧셈, 곱셈)으로 부른다.

**1의 증명.** (i) 삼분법과 추이성에 의해 $<$는 엄격한 전순서이므로 전순서의 (2)에 의해 $\le$는 그 엄격한 부분이 $<$인 전순서이다. 뒤의 문장들은 전순서의 (3)의 (ii)와 (1)의 (iv)이다.

(ii) $a < b$이면 덧셈 조건에 의해 $a + c < b + c$이고, 거꾸로 $a + c < b + c$이면 $-c$를 더해 $a < b$이다. $c = -a$로 두면 $a < b$인 것은 정확히 $0 < b - a$일 때이다. $(-a) - (-b) = b - a$이므로 이것은 $-b < -a$와도 같다. $a \le b$, $c \le d$이면 $a + c \le b + c \le b + d$이고, 하나가 $<$이면 (i)에 의해 $a + c < b + d$이다.

(iii) $a < b$, $0 < c$이면 $0 < b - a$이므로 곱셈 조건에 의해 $0 < (b - a)c = bc - ac$이고 (ii)에 의해 $ac < bc$이다. $c < 0$이면 $0 < -c$이므로 $a(-c) < b(-c)$, 곧 $-(ac) < -(bc)$이고 (ii)에 의해 $bc < ac$이다. 이 둘에서 $a \le b$이고 $0 \le c$이면 $ac \le bc$이다($c = 0$이거나 $a = b$이면 등호이다). $0 \le a \le b$이고 $0 \le c \le d$이면 $ac \le bc \le bd$이다.

(iv)는 (2)의 (i) 뒤에 보인다.

(v) $n$에 대한 귀납법이다. $n = 1$이면 분명하다. $a^n < b^n$이라 하자. $b > 0$이므로 (iii)에 의해 $a^n b < b^{n+1}$이다. (iii)의 마지막 문장을 거듭 쓰면 $a^n \ge 0$이고, $a \le b$이므로 $a^{n+1} \le a^n b$이다. 따라서 $a^{n+1} < b^{n+1}$이다.

**2의 증명.** (i) $x > 0$이면 곱셈 조건에 의해 $x^2 > 0$이다. $x < 0$이면 $-x > 0$이고 $x^2 = (-x)(-x) > 0$이다. 체에서 $1 \ne 0$이고 $1 = 1^2$이므로 $1 > 0$이고, (1)의 (ii)에 의해 $-1 < 0$이다.

*(1)의 (iv).* $a > 0$이면 $a^{-1} \ne 0$이고 $a^{-1} = a\,(a^{-1})^2$은 두 양수의 곱이므로 양수이다. $0 < a < b$이면 $a^{-1}b^{-1} > 0$을 $a < b$의 양변에 곱해 $b^{-1} < a^{-1}$을 얻는다.

(ii) $n$에 대한 귀납법으로 합이 $0$ 이상이고, 어떤 $x_i \ne 0$이면 $0$보다 크다는 것을 보인다. $n = 0$이면 빈 합 $0$이고 $0$이 아닌 $x_i$는 없다. $n$일 때 참이라 하고 $S = x_1^2 + \cdots + x_n^2$이라 하자. $S \ge 0$이고 (i)에 의해 $x_{n+1}^2 \ge 0$이므로 $S + x_{n+1}^2 \ge 0$이다. $x_1, \dots, x_{n+1}$ 가운데 $0$이 아닌 것이 있으면 $S > 0$이거나 $x_{n+1}^2 > 0$이므로 (1)의 (ii)에 의해 합은 $0$보다 크다. 모두 $0$이면 합은 $0$이다. 모든 $x_i$를 $1$로 두면 자연수 $n$에서 $n \cdot 1 > 0$이다. 따라서 $n \cdot 1 \ne 0$이고 [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 $\operatorname{char} F = 0$이다. 유한체의 표수는 소수이므로([[order-of-a-finite-field|유한체의 원소 개수]]의 (1)) $F$는 무한집합이다.

(iii) $-1 = x_1^2 + \cdots + x_n^2$이면 (ii)에 의해 $-1 \ge 0$인데 이것은 (i)의 $-1 < 0$에 어긋난다. 순서를 갖는 체에서는 (ii)와 방금 보인 것이 성립하므로, $x^2 = -1$인 원소가 있는 체와 표수가 $0$이 아닌 체에는 순서가 없다. $\mathbb{C}$에서 $i^2 = -1$이다. $\mathbb{C}$에 순서가 없다는 것은 [[complex-field|복소수체]]의 (6)이기도 하다.

**3의 증명.** $\operatorname{char} F = 0$이므로 $\theta$가 있다. 유리수 $t > 0$은 자연수 $p$, $q$로 $t = p/q$로 쓸 수 있고([[rational-numbers-field|유리수체]]의 (2)), $\theta(t) = (p \cdot 1)(q \cdot 1)^{-1}$은 (2)의 (ii)와 (1)의 (iv)에 의해 양수이다. $r < s$이면 $\theta(s) - \theta(r) = \theta(s - r) > 0$이므로 $\theta(r) < \theta(s)$이다. $r < s$가 아니면 $r = s$이거나 $s < r$이고, 그러면 $\theta(r) = \theta(s)$이거나 $\theta(s) < \theta(r)$이므로 $\theta(r) < \theta(s)$가 아니다. $F = \mathbb{Q}$이면 $\theta$는 $1$을 $1$로 보내는 하나뿐인 환 준동형 $\mathbb{Q} \to \mathbb{Q}$이므로 항등함수이고, $\mathbb{Q}$의 어느 순서든 보통의 순서와 같다.

**4의 증명.** (i) $a + a < a + b < b + b$이고 $a + a = (2 \cdot 1)a$, $b + b = (2 \cdot 1)b$이다. (2)의 (ii)와 (1)의 (iv)에 의해 $(2 \cdot 1)^{-1} > 0$이므로 이것을 곱하면 된다. 뒤의 부등식은 $0 < 1$에 $a$나 $a - 1$을 더한 것이다.

(ii) $N$에 대한 귀납법이다. $N = 0$이면 $E = \emptyset$이고 빈 열 하나뿐이다. $N$일 때 참이라 하고 $E$가 원소를 $N + 1$개 가진다고 하자. [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 $E$는 최소 원소를 갖는다. 이것을 거꾸로 된 순서에 쓰면 $E$는 최대 원소 $M$도 갖는다. $E - \{M\}$은 원소가 $N$개이므로 조건을 만족하는 열 $y_1 < \cdots < y_N$이 정확히 하나 있고, $y_{N+1} = M$을 뒤에 붙이면 $E$에 대한 열이 된다. $E$에 대하여 조건을 만족하는 열의 마지막 항은 추이성에 의해 $E$의 최대 원소 $M$이고, 앞의 $N$개는 $E - \{M\}$에 대한 열이므로 하나뿐이다.

**5의 증명.** $x, y \in P$이면 (1)의 (ii)와 곱셈 조건에 의해 $x + y, xy \in P$이다. 삼분법을 $0$과 $x$에 쓰고 $x < 0$을 $0 < -x$로 바꾸면 둘째 성질이다.

거꾸로 $P \subseteq K$가 두 성질을 가진다고 하고 $y - x \in P$일 때, 그리고 그때에만 $x < y$로 정하자. 둘째 성질을 $y - x$에 쓰면, $x - y = -(y - x)$이므로 삼분법이다. $y - x, z - y \in P$이면 $z - x = (z - y) + (y - x) \in P$이므로 추이성이다. $(y + z) - (x + z) = y - x$이므로 덧셈 조건이 성립한다. $0 < x$는 $x \in P$와 같으므로 곱셈 조건이 성립하고, 양수 전체의 집합은 $P$이다. $P$가 양수의 집합인 순서에서는 (1)의 (ii)에 의해 $x < y$가 $y - x \in P$와 같으므로 이런 순서는 하나뿐이다.

**6의 증명.** (i) $x$나 $y$가 $0$이면 양쪽이 $0$이다. 둘 다 양수이면 곱이 양수이고, 둘 다 음수이면 $xy = (-x)(-y) > 0$이다. 하나가 양수이고 하나가 음수이면 (1)의 (iii)에 의해 곱이 음수이다. $\operatorname{sgn}(-x) = -\operatorname{sgn} x$는 (1)의 (ii)에서 나온다. $n = 0$이면 $\operatorname{sgn} 1 = 1$이고, 귀납법으로 $\operatorname{sgn}(x^{n+1}) = \operatorname{sgn}(x^n) \operatorname{sgn} x = (\operatorname{sgn} x)^{n+1}$이다. (ii)는 (i)과, $c \ne 0$이면 $c^{2k} = (c^k)^2$이 $0$이 아닌 원소의 제곱이라는 것에서 나온다.

**7의 증명.** 정의에서 $|x| = |-x|$이고, $x > 0$이거나 $x < 0$이면 $|x| > 0$, $|0| = 0$이다. $|x|$는 $x$나 $-x$이므로 $|x||y|$는 $xy$나 $-(xy)$이고 (1)의 (iii)에 의해 $0$ 이상이다. $|xy|$도 $xy$나 $-(xy)$이면서 $0$ 이상이다. $z$와 $-z$가 모두 $0$ 이상이면 $z = 0$이므로 $|xy| = |x||y|$이다. $|x|$는 $x$와 $-x$ 가운데 작지 않은 쪽이므로 $|x| < y$인 것은 정확히 $x < y$이고 $-x < y$일 때, 곧 $-y < x < y$일 때이다. $x \le |x|$, $-x \le |x|$이고 $y$에 대해서도 같으므로 $x + y$와 $-(x + y)$는 둘 다 $|x| + |y|$ 이하이다. 따라서 $|x + y| \le |x| + |y|$이고, 유한 합은 귀납법이다.

$|x| < |y|$라 하자. $y \ne 0$이다. $y > 0$이면 $-y < x$이므로 $x + y > 0$이다. $y < 0$이면 $|y| = -y$이고 $x < -y$이므로 $x + y < 0$이다.

**8의 증명.** $|y| > B$라 하고 $s = \sum_{i=0}^{d-1} |c_i|$, $t = \sum_{i=0}^{d-1} c_i y^i$로 둔다. $f(y) = t + c y^d$이다. $|t| < |c y^d|$를 보이면 (7)과 (6)의 (i)에 의해 $\operatorname{sgn} f(y) = \operatorname{sgn}(c y^d) = (\operatorname{sgn} c)(\operatorname{sgn} y)^d$이다. $|y| > B \ge 1$이므로 $|y| > 0$이다.

$d = 0$이면 $t = 0$이고 $|c y^0| = |c| > 0$이다. $d \ge 1$이라 하자. $|y| \ge 1$이므로 $0 \le i \le d - 1$이면 $|y|^i \le |y|^{d-1}$이고, (7)에 의해
$$
|t| \le \sum_{i=0}^{d-1} |c_i| |y|^i \le s\, |y|^{d-1}
$$
이다. $|c|^{-1} s < B < |y|$이므로 $s < |c||y|$이고, $|y|^{d-1} > 0$을 곱하면 $s|y|^{d-1} < |c||y|^d = |c y^d|$이다.

$y > B$이면 $\operatorname{sgn} y = 1$이고 $y < -B$이면 $\operatorname{sgn} y = -1$이며, 두 경우 모두 $|y| > B$이다. 이때 $\operatorname{sgn} f(y) \ne 0$이므로 $f$의 근 $y$는 $|y| \le B$, 곧 $-B \le y \le B$를 만족한다.

**9의 증명.** 체에서 나온 $\varphi(1) = 1$인 환 준동형은 단사이다. $a \ne 0$이면 $\varphi(a)\varphi(a^{-1}) = 1$이어서 $\varphi(a) \ne 0$이기 때문이다. 그래서 $a \ne b$이면 $\varphi(a) \ne \varphi(b)$이고, $\varphi$가 합과 곱을 지키므로 네 조건이 $F$의 것에서 그대로 나온다. 부분체이면 포함 함수를 $\varphi$로 둔다.

**10의 증명.** 실수의 네 조건은 [[real-order-axioms|실수의 순서]]의 (W1)–(W4)이다. $\mathbb{Q}$는 $\mathbb{R}$의 부분체이므로 (9)에 의해 순서체이다. $|x|$의 정의는 두 곳에서 같다.
:::

## 예시와 반례

:::example[두 순서를 갖는 체]
$K = \{r + s\sqrt{2} : r, s \in \mathbb{Q}\}$라 합시다. $\sqrt{2}$는 유리수가 아니므로([[sqrt2-is-irrational|√2는 무리수이다]]) $r$과 $s$는 원소마다 하나로 정해지고, $r + s\sqrt{2} \ne 0$이면 $(r + s\sqrt{2})(r - s\sqrt{2}) = r^2 - 2s^2$은 $0$이 아닌 유리수입니다. 그래서 $K$는 $\mathbb{R}$의 부분체이고, 물려받은 순서에서 $\sqrt{2} > 0$입니다.

$\varphi(r + s\sqrt{2}) = r - s\sqrt{2}$로 정한 함수 $\varphi : K \to \mathbb{R}$는 $1$을 $1$로 보내는 환 준동형입니다. (9)에 의해 "$\varphi(a) < \varphi(b)$일 때 $a < b$"로 정한 것도 $K$의 순서이고, 이 순서에서는 $\sqrt{2} < 0$입니다. 순서체라고 말할 때 체와 함께 순서를 밝히는 까닭이 이것입니다.
:::

:::example[모든 실수보다 큰 원소가 있는 순서체]
$\mathbb{R}[Y]$의 [[field-of-fractions|분수체]] $\operatorname{Frac} \mathbb{R}[Y]$의 원소를 $[(f, g)]$로 씁시다($g \ne 0$). $f \ne 0$이고 다항식 $fg$의 최고차계수가 양수인 $[(f, g)]$ 전체를 $P$라 합시다.

*잘 정해집니다.* $f$, $g$, $f'$, $g'$이 $0$이 아니고 $[(f, g)] = [(f', g')]$이면 $fg' = gf'$이므로 최고차계수들의 곱에서 $(fg)(f'g') = (fg')(gf') = (fg')^2$의 최고차계수는 양수입니다. 그래서 $fg$와 $f'g'$의 최고차계수는 부호가 같습니다.

*(5)의 두 성질을 가집니다.* $[(f, g)]$와 $[(f', g')]$이 $P$에 들면 곱에서는 $(ff')(gg') = (fg)(f'g')$이고, 합에서는 $(fg' + gf')gg' = (fg)g'^2 + (f'g')g^2$입니다. 뒤의 식은 최고차계수가 양수인 두 다항식의 합이므로 최고차계수가 양수입니다. $f \ne 0$이면 $fg$와 $-fg$ 가운데 꼭 하나의 최고차계수가 양수입니다.

따라서 $P$를 양수의 집합으로 하는 순서가 있습니다. 실수 $c$마다 $Y - c$의 최고차계수가 $1$이므로, 이 순서에서 $[(Y, 1)]$은 모든 실수 $c$의 $[(c, 1)]$보다 큽니다. 특히 모든 자연수보다 큰 원소가 있어서, 순서체의 네 조건에서는 아르키메데스 성질이 나오지 않습니다.
:::

:::counterexample[덧셈에만 맞는 순서]
$\mathbb{C}$에 "$\operatorname{Re} z < \operatorname{Re} w$이거나, $\operatorname{Re} z = \operatorname{Re} w$이고 $\operatorname{Im} z < \operatorname{Im} w$일 때 $z < w$"로 관계를 정합시다. 삼분법과 추이성, 덧셈 조건은 성립합니다. 그러나 $0 < i$인데 $i \cdot i = -1$이고 $0 < -1$이 아니므로 곱셈 조건이 깨집니다. (2)의 (iii)에 의해 어떤 관계로 바꾸어도 네 조건을 모두 만족할 수는 없습니다.
:::

## 확인 질문

:::check[순서체에서 x² < y² 이면 x < y 인가요?]
아닙니다. $\mathbb{Q}$에서 $x = 0$, $y = -1$이면 $x^2 = 0 < 1 = y^2$이지만 $y < x$입니다. $y \ge 0$이고 $x \ge 0$이면 맞습니다. $y \le x$라면 $y = x$이거나 (1)의 (v)에 의해 $y^2 < x^2$이어서 $y^2 \le x^2$이고, $x^2 < y^2$에 어긋나기 때문입니다.
:::

:::check[f = Y³ − 100Y 이면 (8)의 B 는 얼마이고, 근은 어디에 있나요?]
최고차계수가 $1$이고 나머지 계수의 절댓값의 합이 $100$이므로 $B = 101$입니다. 근은 $-10$, $0$, $10$이고 모두 $-101$과 $101$ 사이에 있습니다. $B$는 부호가 정해지기 시작하는 가장 가까운 곳이 아니라, 계수만 보고 바로 적을 수 있는 충분한 거리입니다.
:::
