---
title: 교점의 중복도의 성질
title_en: Properties of the Intersection Multiplicity
aliases: [교점의 중복도의 계산 규칙, 교점의 중복도의 덧셈 공식, additivity of intersection multiplicity, rules for computing intersection multiplicities]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14C17"]
level: undergrad
summary: 교점의 중복도를 계산하는 규칙을 증명한다. 두 곡선을 바꾸어도 같고, 한 식에 다른 식의 배수를 더해도 같으며, 곱의 중복도는 중복도의 합이다. 그 점에서 0이 아닌 인수는 없는 것과 같고, 한 곡선이 직선이면 직선 위의 중복도와 같다.
requires: [field, total-degree-and-homogeneous-polynomials, intersection-multiplicity, plane-algebraic-curve, line-and-plane-curve, euclidean-algorithm, projective-transformation, truncated-polynomials-at-points, unique-factorization-domain, properties-of-polynomial-rings-in-several-variables, uniqueness-when-irreducibles-are-prime, homogenization, rank-nullity-over-a-field, local-membership-at-a-point, quotient-by-two-coprime-forms]
proof: full
sources:
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "2절 Intersection Cycles of Algebraic Curves, p.3–4, Proposition 2; 5절 Appendix: Intersection multiplicity of algebraic curves, p.12–13, Lemma 3 (a)–(e)"
    checked: original
    note: "출처의 Lemma 3 의 (a), (b), (c), (d) 가 차례로 (1), (2)의 (i), (4), (3)이고, (e)의 뒷부분이 (6)의 (ii)이다. 출처는 A 와 B, A 와 C 에 공통인수가 없다고 가정한다. 출처의 (c)의 증명은 세 몫 사이의 완전열을 만들고 차원을 센다. 이 항목의 (4)의 증명도 같은 두 함수를 쓰지만, F 에서 P 를 지나지 않는 기약인수를 먼저 떼어 내어 공통인수가 다른 곳에 있는 경우도 다룬다. 예시 '규칙만으로 구하기'의 두 삼차곡선과 점은 출처의 3.4절 Example 1(p.7–8)의 것이고, 값 4 도 같다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "4절 Hilbert polynomial. Statement of Bezout's Theorem on intersections of plane curves, p.17, 서로 다른 두 직선의 예와 Exercise 3"
    checked: original
    note: "출처는 서로 다른 두 직선이 중복도 1 로 만난다는 것을 예로 보이고, 직선 y₂ = 0 과 곡선 g = 0 의 원점에서의 교점의 중복도가 g(y₁, 0) 의 0 에서의 영점의 중복도와 같다는 것을 Exercise 3 으로 둔다. (6)이 이것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$이며 $F, G, H \in S$가 $0$이 아닌 [[total-degree-and-homogeneous-polynomials|동차다항식]]이고 $P \in \mathbb{P}^2(k)$라 하자. $\mathsf{i}_P(F, G)$와 그것이 "정해진다"는 말은 [[intersection-multiplicity|교점의 중복도]]의 것이다. 곧 $\mathsf{i}_P(F, G)$가 정해지는 것은 정확히 $F$와 $G$의 공통인수가 $P$를 지나지 않을 때이다. 기약인수와 직선의 식은 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이고, 직선 위의 중복도는 [[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 것이다.

1. (만나지 않는 점) $F(P) \ne 0$이거나 $G(P) \ne 0$이면 $\mathsf{i}_P(F, G)$는 정해지고 $0$이다. $F(P) = G(P) = 0$이고 $\mathsf{i}_P(F, G)$가 정해지면 $\mathsf{i}_P(F, G) \ge 1$이다.
2. (대칭과 상수배)
   - (i) $\mathsf{i}_P(F, G)$가 정해지는 것은 정확히 $\mathsf{i}_P(G, F)$가 정해질 때이고, 이때 두 수는 같다.
   - (ii) $c, c' \in k$가 $0$이 아니면 $\mathsf{i}_P(cF, c'G)$가 정해지는 것은 정확히 $\mathsf{i}_P(F, G)$가 정해질 때이고, 이때 두 수는 같다.
3. (배수 더하기) $\operatorname{tdeg} G \ge \operatorname{tdeg} F$이고 $B \in S$가 $\operatorname{tdeg} G - \operatorname{tdeg} F$차 동차다항식이거나 $0$이며 $G + BF \ne 0$이라 하자. $\mathsf{i}_P(F, G + BF)$가 정해지는 것은 정확히 $\mathsf{i}_P(F, G)$가 정해질 때이고, 이때 두 수는 같다.
4. (덧셈 공식) $\mathsf{i}_P(F, GH)$가 정해지는 것은 정확히 $\mathsf{i}_P(F, G)$와 $\mathsf{i}_P(F, H)$가 모두 정해질 때이고, 이때
   $$
   \begin{aligned}
   &\mathsf{i}_P(F, GH) \\
   &\quad = \mathsf{i}_P(F, G) + \mathsf{i}_P(F, H)
   \end{aligned}
   $$
   이다. 따라서 다음이 성립한다.
   - (i) $G \mid G'$이고 $G' \in S$가 $0$이 아닌 동차다항식이며 $\mathsf{i}_P(F, G')$이 정해지면, $\mathsf{i}_P(F, G)$도 정해지고 $\mathsf{i}_P(F, G) \le \mathsf{i}_P(F, G')$이다.
   - (ii) $q \ge 1$이 정수이고 $G_1, \dots, G_q \in S$가 $0$이 아닌 동차다항식이라 하자. $\mathsf{i}_P(F, G_1 \cdots G_q)$가 정해지는 것은 정확히 모든 $\mathsf{i}_P(F, G_j)$가 정해질 때이고, 이때 그 값은 $\mathsf{i}_P(F, G_1) + \cdots + \mathsf{i}_P(F, G_q)$이다. 특히 $\mathsf{i}_P(F, G)$가 정해지면 $\mathsf{i}_P(F, G^q) = q\,\mathsf{i}_P(F, G)$이다.
5. (점을 지나지 않는 인수) $U \in S$가 동차다항식이고 $U(P) \ne 0$이라 하자. $\mathsf{i}_P(F, UG)$가 정해지는 것은 정확히 $\mathsf{i}_P(F, G)$가 정해질 때이고, 이때 두 수는 같다. (2)의 (i)에 의해 $F$에 $U$를 곱할 때도 그렇다. 따라서 $\mathsf{i}_P(F, G)$는 $F$와 $G$에서 $P$를 지나지 않는 기약인수를 모두 떼어 내고 구해도 된다.
6. (직선) $\ell$이 $P$를 지나는 직선이고 $L$이 $\ell$의 식이라 하자.
   - (i) $\mathsf{i}_P(L, G)$가 정해지는 것은 정확히 $L \nmid G$일 때이고, 이때 $\mathsf{i}_P(L, G)$는 $\ell$ 위에서 $P$에서의 $G$의 중복도와 같다.
   - (ii) $L'$이 $P$를 지나는 다른 직선 $\ell' \ne \ell$의 식이면 $\mathsf{i}_P(L, L') = 1$이다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$, let $F, G, H \in S$ be nonzero homogeneous polynomials, and let $P \in \mathbb{P}^2(k)$. The number $\mathsf{i}_P(F, G)$ and the phrase "is defined" are those of the entry on intersection multiplicity. That is, $\mathsf{i}_P(F, G)$ is defined exactly when no common factor of $F$ and $G$ passes through $P$. Irreducible factors and equations of lines are those of the entry on plane algebraic curves, and the multiplicity on a line is that of (4) of the entry on intersections of a line and a plane curve.

1. (Points where the curves do not meet) If $F(P) \ne 0$ or $G(P) \ne 0$, then $\mathsf{i}_P(F, G)$ is defined and equals $0$. If $F(P) = G(P) = 0$ and $\mathsf{i}_P(F, G)$ is defined, then $\mathsf{i}_P(F, G) \ge 1$.
2. (Symmetry and constant multiples)
   - (i) $\mathsf{i}_P(F, G)$ is defined exactly when $\mathsf{i}_P(G, F)$ is defined, and then the two numbers are equal.
   - (ii) If $c, c' \in k$ are nonzero, then $\mathsf{i}_P(cF, c'G)$ is defined exactly when $\mathsf{i}_P(F, G)$ is defined, and then the two numbers are equal.
3. (Adding a multiple) Let $\operatorname{tdeg} G \ge \operatorname{tdeg} F$, let $B \in S$ be $0$ or a homogeneous polynomial of degree $\operatorname{tdeg} G - \operatorname{tdeg} F$, and let $G + BF \ne 0$. Then $\mathsf{i}_P(F, G + BF)$ is defined exactly when $\mathsf{i}_P(F, G)$ is defined, and then the two numbers are equal.
4. (Additivity) $\mathsf{i}_P(F, GH)$ is defined exactly when both $\mathsf{i}_P(F, G)$ and $\mathsf{i}_P(F, H)$ are defined, and then
   $$
   \begin{aligned}
   &\mathsf{i}_P(F, GH) \\
   &\quad = \mathsf{i}_P(F, G) + \mathsf{i}_P(F, H).
   \end{aligned}
   $$
   Hence the following hold.
   - (i) If $G \mid G'$, where $G' \in S$ is a nonzero homogeneous polynomial, and $\mathsf{i}_P(F, G')$ is defined, then $\mathsf{i}_P(F, G)$ is defined and $\mathsf{i}_P(F, G) \le \mathsf{i}_P(F, G')$.
   - (ii) Let $q \ge 1$ be an integer and let $G_1, \dots, G_q \in S$ be nonzero homogeneous polynomials. Then $\mathsf{i}_P(F, G_1 \cdots G_q)$ is defined exactly when all $\mathsf{i}_P(F, G_j)$ are defined, and then its value is $\mathsf{i}_P(F, G_1) + \cdots + \mathsf{i}_P(F, G_q)$. In particular, if $\mathsf{i}_P(F, G)$ is defined, then $\mathsf{i}_P(F, G^q) = q\,\mathsf{i}_P(F, G)$.
5. (Factors not passing through the point) Let $U \in S$ be a homogeneous polynomial with $U(P) \ne 0$. Then $\mathsf{i}_P(F, UG)$ is defined exactly when $\mathsf{i}_P(F, G)$ is defined, and then the two numbers are equal. By (i) of (2) the same is true when $F$ is multiplied by $U$. Hence $\mathsf{i}_P(F, G)$ may be computed after removing from $F$ and $G$ all irreducible factors that do not pass through $P$.
6. (Lines) Let $\ell$ be a line through $P$ and let $L$ be an equation of $\ell$.
   - (i) $\mathsf{i}_P(L, G)$ is defined exactly when $L \nmid G$, and then $\mathsf{i}_P(L, G)$ equals the multiplicity of $G$ at $P$ on $\ell$.
   - (ii) If $L'$ is an equation of another line $\ell' \ne \ell$ through $P$, then $\mathsf{i}_P(L, L') = 1$.
:::

## 직관

교점의 중복도를 정의대로 구하려면 몫의 차원을 세어야 합니다. 이 항목의 규칙을 쓰면 대개 차원을 세지 않고도 구할 수 있습니다. 방법은 [[euclidean-algorithm|유클리드 호제법]]과 닮았습니다. 한 식에 다른 식의 배수를 더해 간단하게 만들고((3)), 인수분해되면 나누어 더하고((4)), 그 점을 지나지 않는 인수는 버리고((5)), 직선이 나오면 한 변수의 다항식에서 읽습니다((6)).

(2), (3), (5)는 두 식이 생성하는 아이디얼이 그대로이거나, 잘라 낸 환에서 그대로이기 때문에 성립합니다. 규칙 가운데 증명에 힘이 드는 것은 (4)뿐입니다. $GH = 0$은 $G = 0$과 $H = 0$을 합친 곡선이므로 교점도 합쳐집니다. 두 곡선이 같은 점에서 $F$와 만날 때 횟수가 더해진다는 것은 몫의 차원으로 보면 이렇습니다. $GH$로 나눈 몫 안에서 $G$의 배수가 차지하는 부분은 $H$로 나눈 몫과 똑같이 생겼고, 그 나머지는 $G$로 나눈 몫입니다.

여기서 "똑같이 생겼다"는 것은 $gu$가 $f$와 $gh$의 결합이면 $u$가 $f$와 $h$의 결합이라는 것이고, $f$와 $g$에 공통인수가 없다는 것을 바로 이 자리에서 씁니다.

## 증명

:::idea
(1)–(3)과 (5)는 아이디얼 $I_M(F, G) + \mathfrak{m}^N$이 어떻게 되는지 보면 된다. (4)는 (5)로 $F$를 $P$를 지나는 기약인수의 곱으로 바꾼 뒤, $u$를 $gu$로 보내는 함수가 $F$와 $H$의 몫에서 $F$와 $GH$의 몫 안으로 들어가는 단사이고 그 상으로 나눈 것이 $F$와 $G$의 몫임을 보인다. (6)은 직선을 $y = 0$으로 옮긴다.
:::

:::hint
(4)에서 $F$와 $G$의 공통인수는 $P$를 지나지 않을 뿐 없는 것은 아닙니다. $f \mid g(su - bh)$에서 $f \mid su - bh$를 얻으려면 $F$를 무엇으로 바꾸어 두어야 합니까?
:::

:::hint
$gu$가 $F$와 $GH$의 결합이라는 것을, 원점에서 $0$이 아닌 $s$를 써서 $sgu = af + bgh$로 쓰십시오.
:::

:::proof
$M[0 : 0 : 1] = P$인 $M \in GL_3(k)$를 하나 잡고([[projective-transformation|사영변환]]의 (4)의 (ii)), $f$, $g$, $h$를 $M$으로 본 $P$에서의 $F$, $G$, $H$의 식이라 하자. $A = k[X, Y]$와 $\mathfrak{m}^N$은 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]]의 것이다. "중복도"는 [[intersection-multiplicity|교점의 중복도]]를 가리키고, $\mathsf{h}_N$과 $I_M$도 그 항목의 것이다. $e_3 = (0, 0, 1)$이면 $[Me_3] = P$이고 $f(0, 0) = F(Me_3)$이므로, $f(0, 0) = 0$인 것은 정확히 $F(P) = 0$일 때이다. $G$, $H$도 그렇다.

중복도의 (2)와 (4)에 의해, $I_M(F, G)$와 다른 두 식의 $I_M$에 대하여 모든 $N$에서 $\mathsf{h}_N$이 같으면 교점의 중복도는 함께 정해지거나 함께 정해지지 않고, 정해지면 같다. 이것을 (ㄱ)이라 하자.

**(1)** 공통인수 $D$가 $D(P) = 0$이면 $F(P) = G(P) = 0$이다. 따라서 $F(P) \ne 0$이거나 $G(P) \ne 0$이면 정해진다. $f(0, 0) \ne 0$이면 $f \cdot 1 \in I_M(F, G)$이므로 중복도의 (1)의 (iii)에 의해 모든 $N$에서 $1 \in I_M(F, G) + \mathfrak{m}^N$이고 $\mathsf{h}_N(I_M(F, G)) = 0$이다. $g(0, 0) \ne 0$일 때도 같다. $f(0, 0) = g(0, 0) = 0$이면 $I_M(F, G) \subseteq \mathfrak{m} \ne A$이므로 $\mathsf{h}_1(I_M(F, G)) \ge 1$이다. 중복도의 (4)에 의해 $\mathsf{i}_P(F, G) = 0$이면 모든 $N \ge 0$에서 $\mathsf{h}_N$이 $0$이어야 하므로, 정해지면 $\mathsf{i}_P(F, G) \ge 1$이다.

**(2), (3)** $fA + gA = gA + fA = (cf)A + (c'g)A$이다. $b = (B \circ M)(X, Y, 1)$이라 하면 $G + BF$의 식은 $g + bf$이고 $fA + (g + bf)A = fA + gA$이다. (ㄱ)을 쓴다.

**(5)** $s = (U \circ M)(X, Y, 1)$이라 하면 $s(0, 0) = U(Me_3) \ne 0$이고 $UG$의 식은 $sg$이다. $fA + sgA \subseteq fA + gA$이고, $sg \in fA + sgA$이므로 중복도의 (1)의 (iii)에 의해 모든 $N$에서 $g \in fA + sgA + \mathfrak{m}^N$이다. 따라서 $fA + sgA + \mathfrak{m}^N = fA + gA + \mathfrak{m}^N$이고 (ㄱ)을 쓴다. 마지막 문장은 사영평면의 대수곡선의 (3)의 (ii)에 의해 $F$와 $G$를 각각 $P$를 지나는 기약인수의 곱과 $P$를 지나지 않는 기약인수의 곱의 곱으로 쓰고 이것을 쓴 것이다.

**(4)** *정해지는 조건.* $F$와 $G$의 공통인수, $F$와 $H$의 공통인수는 $F$와 $GH$의 공통인수이다. 거꾸로 $D$가 $F$와 $GH$를 나누는 동차다항식이고 $D(P) = 0$이라 하자. $D$는 $0$이 아닌 상수가 아니므로 사영평면의 대수곡선의 (3)의 (ii)에 의해 $E(P) = 0$인 $D$의 기약인수 $E$가 있다. $S$는 [[unique-factorization-domain|유일 인수분해 정역]]이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $E$는 소원이고 $E \mid G$이거나 $E \mid H$이다. 그러므로 $F$와 $G$, 또는 $F$와 $H$의 공통인수가 $P$를 지난다.

*등식.* 셋이 모두 정해진다고 하자. $F(P) \ne 0$이면 (1)에 의해 세 수가 모두 $0$이다. $F(P) = 0$이라 하자. $F$를 기약인수의 곱으로 써서, $P$를 지나는 것들의 곱을 $F_0$, 나머지의 곱을 $U$라 하면 $F = F_0U$이고 $U(P) \ne 0$이다. $F(P) = 0$이므로 $F_0$은 상수가 아니다. (5)에 의해 세 수는 $F$를 $F_0$으로 바꾸어도 정해지고 달라지지 않는다. $F_0$과 $G$의 공통인수의 기약인수 $E$가 있으면, $E$는 $F_0$을 나누는 기약원이므로 사영평면의 대수곡선의 (3)의 (ii)에 의해 $P$를 지나는 기약인수의 상수배이고, $F_0$과 $G$의 공통인수가 $P$를 지나게 되어 모순이다. 따라서 $F_0$과 $G$에는 공통인수가 없다. 이제부터 $F_0$을 $F$로 쓴다. 동차화의 (5)에 의해([[homogenization|동차화]]의 (7)의 (iv)에 의해 $F \circ M$과 $G \circ M$에도 공통인수가 없다) $f$와 $g$는 $A$에서 차수가 $1$ 이상인 공통인수를 갖지 않는다.

$N$을 세 교점의 중복도 이상인 정수라 하고
$$
\begin{aligned}
J_1 &= fA + gA + \mathfrak{m}^N, \\
J_2 &= fA + hA + \mathfrak{m}^N, \\
J_3 &= fA + ghA + \mathfrak{m}^N
\end{aligned}
$$
이라 하자. 중복도의 (4)에 의해 $A/J_1$, $A/J_2$, $A/J_3$의 차원은 차례로 $\mathsf{i}_P(F, G)$, $\mathsf{i}_P(F, H)$, $\mathsf{i}_P(F, GH)$이다. $J_3 \subseteq J_1$이므로 전사 $A/J_3 \to A/J_1$이 있고 그 핵은 $J_1/J_3 = \{v + J_3 : v \in J_1\}$이다. [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)에 의해
$$
\begin{aligned}
&\mathsf{i}_P(F, GH) \\
&\quad = \mathsf{i}_P(F, G) + \dim_k(J_1/J_3)
\end{aligned}
$$
이다. $u$를 $gu + J_3$으로 보내는 선형사상 $\mu : A \to J_1/J_3$이 전사이고 핵이 $J_2$임을 보이면 $\dim_k(J_1/J_3) = \dim_k(A/J_2) = \mathsf{i}_P(F, H)$이므로 증명이 끝난다. [[local-membership-at-a-point|한 점에서 두 다항식의 결합이 될 조건]]의 (2)의 (ii)에 의해, $v \in J_3$인 것은 정확히 $s(0, 0) \ne 0$이고 $sv \in fA + ghA$인 $s \in A$가 있을 때이고, $J_1$, $J_2$도 각각 $fA + gA$, $fA + hA$로 그러하다.

전사인 것: $v \in J_1$이면 $v = af + gb + w$인 $a, b \in A$와 $w \in \mathfrak{m}^N$이 있다. $af, w \in J_3$이므로 $v + J_3 = gb + J_3 = \mu(b)$이다.

핵이 $J_2$인 것: $u \in J_2$이면 $s(0, 0) \ne 0$이고 $su = af + bh$인 $s$, $a$, $b$가 있다. $s(gu) = (ag)f + b(gh) \in fA + ghA$이므로 $gu \in J_3$이다. 거꾸로 $gu \in J_3$이면 $s(0, 0) \ne 0$이고 $sgu = af + bgh$인 $s$, $a$, $b$가 있다. $g(su - bh) = af$이므로 $f \mid g(su - bh)$이고, $f$와 $g$가 차수가 $1$ 이상인 공통인수를 갖지 않으므로 [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]의 (1)의 (i)에 의해 $f \mid su - bh$이다. 따라서 $su \in fA + hA$이고 $u \in J_2$이다.

*따름.* (i) $G' = GH$인 동차다항식 $H$가 있으므로([[homogenization|동차화]]의 (4)) 등식과 $\mathsf{i}_P(F, H) \ge 0$에서 나온다. (ii) $q$에 대한 귀납이다.

**(6)** (i) $L$은 기약이므로 사영평면의 대수곡선의 (5)에 의해 $L$과 $G$가 공통인수를 갖는 것은 정확히 $L \mid G$일 때이고, 그때 공통인수 $L$은 $P$를 지난다. $L \nmid G$라 하자. 사영변환의 (4)의 (ii)에 의해 $M[0 : 0 : 1] = P$이고 $M$이 직선 $y = 0$을 $\ell$로 옮기는 $M$이 있다. 이 $M$으로 보자. 사영평면의 대수곡선의 (6)에 의해 $L \circ M$은 직선 $y = 0$의 식이므로 $cY$($c \ne 0$)이다. $e_1 = (1, 0, 0)$이라 하면
$$
\begin{aligned}
g(X, 0) &= (G \circ M)(X, 0, 1) \\
&= G(Me_3 + X\,Me_1)
\end{aligned}
$$
이다. 마지막 식은 $Me_3 + X\,Me_1$의 세 성분을 $G$에 대입한 $k[X]$의 원소이다. $[Me_3] = P$와 $[Me_1]$은 $\ell$ 위의 서로 다른 두 점이므로, 직선과 곡선의 교점의 (4)의 (iv)에 의해 $\ell$ 위에서 $P$에서의 $G$의 중복도 $j$는 $X^j$이 $g(X, 0)$을 나누는 가장 큰 $j$이다. $g(X, 0) = X^jv$이고 $v \in k[X]$, $v(0) \ne 0$이다.

$g - g(X, 0) \in YA$이므로 $cYA + gA = YA + X^jvA$이다. $N \ge j$이면 중복도의 (1)의 (iii)에 의해 $X^j \in YA + X^jvA + \mathfrak{m}^N$이고, $\mathfrak{m}^N$은 $Y$로 나누어떨어지는 단항식들과 $X^N$으로 생성되므로
$$
\begin{aligned}
&cYA + gA + \mathfrak{m}^N \\
&\quad = YA + X^jA
\end{aligned}
$$
이다. 이 아이디얼은 $Y$나 $X^j$로 나누어떨어지는 단항식의 일차결합 전체이므로 $1, X, \dots, X^{j-1}$의 잉여류가 몫의 기저이다. 모든 $N \ge j$에서 $\mathsf{h}_N = j$이므로 $\mathsf{i}_P(L, G) = j$이다.

(ii) $L \nmid L'$이므로 (i)을 쓴다. $\ell$ 위의 점 $Q \ne P$를 잡고 대표를 $p$, $q$라 하면 $L'(p + Tq) = L'(p) + T L'(q) = T L'(q)$이다. $\ell'$과 $\ell$의 교점은 $P$뿐이므로 $L'(q) \ne 0$이고 중복도는 $1$이다.
:::

## 예시와 반례

:::example[규칙만으로 구하기]
$F = Y^2Z - X^3$, $G = Y^2Z - X^3 - X^2Z$이고 $P = [0 : 0 : 1]$이라 합시다. $G = F - X^2Z$이므로 (3), (2)의 (ii), (4)에 의해
$$
\begin{aligned}
&\mathsf{i}_P(F, G) = \mathsf{i}_P(F, X^2Z) \\
&\quad = 2\,\mathsf{i}_P(F, X) + \mathsf{i}_P(F, Z)
\end{aligned}
$$
입니다. $Z(P) \ne 0$이므로 $\mathsf{i}_P(F, Z) = 0$입니다. 직선 $x = 0$ 위에서 $F$는 $Y^2Z$이므로 (6)에 의해 $\mathsf{i}_P(F, X) = 2$입니다. 따라서 $\mathsf{i}_P(F, G) = 4$입니다.
:::

:::example[공통인수가 다른 곳에 있을 때의 덧셈 공식]
$F = Y(X - Z)$, $G = X - Z$, $H = X$이고 $P = [0 : 0 : 1]$이면 $F$와 $G$는 공통인수 $X - Z$를 갖지만 이것은 $P$를 지나지 않습니다. $\mathsf{i}_P(F, G) = 0$이고, (5)와 (6)의 (ii)에 의해 $\mathsf{i}_P(F, H) = \mathsf{i}_P(Y, X) = 1$입니다. $\mathsf{i}_P(F, GH) = \mathsf{i}_P(F, X(X - Z)) = \mathsf{i}_P(F, X) = 1$이어서 (4)가 맞습니다. 이때 $\mu$의 핵을 구하면서 $F$를 그대로 쓸 수는 없습니다. $f = Y(X - 1)$이 $g \cdot Y = (X - 1)Y$를 나누지만 $f \nmid Y$이기 때문입니다.
:::

:::counterexample[차수를 맞추지 않은 배수 더하기]
$F = X$, $G = Y$, $B = X$이면 $G + BF = Y + X^2$은 동차다항식이 아니므로 곡선이 아니고 (3)을 쓸 수 없습니다. $Z$를 곱해 차수를 맞춘 $YZ + X^2 = ZG + XF$로는 됩니다. $P = [0 : 0 : 1]$에서 $\mathsf{i}_P(X, YZ + X^2) = \mathsf{i}_P(X, YZ) = 1$입니다.
:::

## 확인 질문

:::check[$F \mid G$이고 $F(P) = 0$이면 (4)의 (i)로 $\mathsf{i}_P(F, F) \le \mathsf{i}_P(F, G)$라고 쓸 수 있습니까?]
쓸 수 없습니다. $F$가 $P$를 지나는 공통인수이므로 $\mathsf{i}_P(F, F)$와 $\mathsf{i}_P(F, G)$는 모두 정해지지 않습니다. (4)의 (i)은 $\mathsf{i}_P(F, G)$가 정해진다는 가정 아래의 말입니다.
:::

:::check[$\mathsf{i}_P(F, G)$, $\mathsf{i}_P(F, H)$가 정해지고 $G + H \ne 0$이 같은 차수의 동차다항식의 합이면 $\mathsf{i}_P(F, G + H)$를 두 수로 구할 수 있습니까?]
구할 수 없습니다. $F = Y$이고 $P = [0 : 0 : 1]$일 때 $G = XZ$와 $H = -XZ + X^2$은 모두 $\mathsf{i}_P$가 $1$인데 $G + H = X^2$에서는 $2$입니다. $H = XZ + X^2$이면 $G + H = 2XZ + X^2$이고, $2 \ne 0$인 체에서는 $1$입니다.
:::
