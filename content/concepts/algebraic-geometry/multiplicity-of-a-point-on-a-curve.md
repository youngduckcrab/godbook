---
title: 점에서 곡선의 중복도, 특이점과 접선
title_en: Multiplicity of a Point on a Curve, Singular Points and Tangent Lines
aliases: [점의 중복도, 곡선의 특이점, 단순점, 대수곡선의 접선, 특이점이 없는 곡선, multiplicity of a point on a plane curve, singular point of a curve, simple point, tangent line of an algebraic curve]
kind: definition
field: algebraic-geometry
msc: ["14H50", "14H20"]
level: undergrad
summary: 점을 좌표평면의 원점으로 옮겼을 때 곡선의 식에서 처음 나타나는 항의 차수를 그 점의 중복도라 하고, 옮기는 방법과 무관함을 보인다. 중복도가 2 이상인 점이 특이점이고, 직선 위의 중복도가 점의 중복도보다 큰 직선이 접선이다. 특이점은 편도함수가 모두 0 이라는 조건으로 판정한다.
requires: [field, ring-homomorphism, characteristic-of-a-ring, complex-field, matrix-product-over-a-ring, invertible-matrix-over-a-domain, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, homogenization, binary-forms, plane-algebraic-curve, line-and-plane-curve, formal-partial-derivatives]
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., Proposition 10.1 의 증명과 Remark 10.2, p.40"
    checked: original
    note: "출처는 복소수 위의 삼차곡선이 (1 : 0 : 0) 에서 특이한 것을, 그 점 둘레의 좌표로 쓴 식에 상수항과 일차항이 없다는 것으로 설명한다. 중복도가 2 이상이라는 이 항목의 정의와 같은 조건이다. 곡선 둘의 합집합은 만나는 점에서 특이하다는 말도 있고, (7)의 (ii)가 이에 해당한다."
  - ref: chen-napkin
    loc: "Affine and projective plane curves 장, Affine plane curves 절, tex/alg-geom/affine-projective.tex:64–75, :91"
    checked: original
    note: "출처는 좌표평면의 곡선의 점에서 두 편도함수가 모두 0 은 아닐 때 nonsingular 라 부르고 복소수에서도 그렇게 한다. (6)의 (iii)의 판정과 같다."
  - ref: nuida-group-law-elliptic-curves
    loc: "2절, p.3–4"
    checked: original
    note: "출처는 특이점이 없는 삼차곡선의 점에서 형식적 편도함수의 값을 계수로 하는 직선을 접선으로 정의한다. (6)의 (i)에서 이 항목의 접선이 그 직선과 같다는 것을 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며 $d \ge 0$이고 $F \in S$가 $0$이 아닌 $d$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이라 하자. 곡선, $\mathbf{Z}_{\mathbb{P}}(F)$, 직선의 식은 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이고, "직선 위의 중복도"는 [[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 것이며, $F \circ M$은 [[homogenization|동차화]]의 것이다. $MP$와 $M\ell$은 [[projective-transformation|사영변환]]의 것이고, 부정원이 둘인 동차다항식의 영점은 [[binary-forms|부정원이 둘인 동차다항식의 영점]]의 것이다. $e_3 = (0, 0, 1)$이다.

**점의 중복도.** $P \in \mathbb{P}^2(k)$라 하자. 사영변환의 (4)의 (ii)에 의해 $M[0 : 0 : 1] = P$인 $M \in GL_3(k)$가 있다. 동차화의 (2)의 (i)에 의해
$$
F \circ M = \sum_{i=0}^{d} G_iZ^{d-i}
$$
이고 $G_i \in k[X, Y]$가 $i$차 동차다항식인 $G_0, \dots, G_d$가 한 벌 있고, $F \circ M \ne 0$이므로 모두 $0$은 아니다. $G_i \ne 0$인 가장 작은 $i$를 $\mathsf{m}_P(F)$로 쓰고 **$P$에서 $F$의 중복도**(multiplicity)라 한다. 아래 (1)에 의해 이 수는 $M$과 무관하다. $m = \mathsf{m}_P(F)$일 때 $G_m$을 **$M$으로 본 $P$에서 $F$의 가장 낮은 부분**이라 한다.

**단순점과 특이점.** $P \in \mathbf{Z}_{\mathbb{P}}(F)$라 하자. $\mathsf{m}_P(F) = 1$이면 $P$를 $F$의 **단순점**(simple point)이라 하고, $\mathsf{m}_P(F) \ge 2$이면 $F$의 **특이점**(singular point)이라 한다. $\mathbb{P}^2(k)$에 $F$의 특이점이 하나도 없을 때 $F$는 **특이점이 없다**고 한다. 이것은 체 $k$ 안에서의 말이고, 계수를 더 큰 체로 옮기면 특이점이 생길 수 있다. 체를 밝혀야 하면 "$k$ 위에서"를 붙인다. 복소해석의 고립 특이점과는 다른 말이다.

**접선.** $P \in \mathbf{Z}_{\mathbb{P}}(F)$이고 $\ell$이 $P$를 지나는 직선이며 $L$이 $\ell$의 식이라 하자. $L \mid F$이거나, $L \nmid F$이고 $\ell$ 위에서 $P$에서의 $F$의 중복도가 $\mathsf{m}_P(F)$보다 클 때, $\ell$을 $P$에서 $F$의 **접선**(tangent line)이라 한다.

다음이 성립한다. $m = \mathsf{m}_P(F)$로 쓴다.

1. ($M$과 무관하다)
   - (i) $M, M' \in GL_3(k)$가 모두 $[0 : 0 : 1]$을 $P$로 옮기면 두 행렬로 정한 중복도는 같다.
   - (ii) 이때 $M' = MH$이고 $H \in GL_3(k)$는 $h_{1,3} = h_{2,3} = 0$, $h_{3,3} \ne 0$을 만족한다. $H$의 왼쪽 위 $2 \times 2$ 부분을 $H_0$이라 하면 $H_0 \in GL_2(k)$이고, $M'$으로 본 가장 낮은 부분은 $M$으로 본 가장 낮은 부분 $G_m$에 대하여 $h_{3,3}^{d-m}(G_m \circ H_0)$이다.
   - (iii) $r \ge 0$이고 $M[0 : 0 : 1] = P$이면, $\mathsf{m}_P(F) \ge r$인 것은 정확히 $a + b < r$, $a + b \le d$인 모든 정수 $a, b \ge 0$에서 $F \circ M$의 $X^aY^bZ^{d-a-b}$의 계수가 $0$일 때이다.
2. (범위와 계산)
   - (i) $0 \le \mathsf{m}_P(F) \le d$이다. $\mathsf{m}_P(F) \ge 1$인 것은 정확히 $P \in \mathbf{Z}_{\mathbb{P}}(F)$일 때이다.
   - (ii) $c \in k$, $c \ne 0$이면 $\mathsf{m}_P(cF) = \mathsf{m}_P(F)$이다. $G \in S$도 $0$이 아닌 동차다항식이면 $\mathsf{m}_P(FG) = \mathsf{m}_P(F) + \mathsf{m}_P(G)$이다. 따라서 $G \mid F$이면 $\mathsf{m}_P(G) \le \mathsf{m}_P(F)$이다.
   - (iii) $F' \in S$도 $d$차 동차다항식이고 $F' \ne 0$, $F + F' \ne 0$이면 $\mathsf{m}_P(F + F')$은 $\mathsf{m}_P(F)$와 $\mathsf{m}_P(F')$ 가운데 크지 않은 쪽 이상이다.
   - (iv) $P = [a : b : 1]$이고 $f = F(X, Y, 1)$이면 $\mathsf{m}_P(F)$는 $f(X + a, Y + b)$의 동차 부분 가운데 $0$이 아닌 것의 가장 작은 차수이다. 특히 $\mathsf{m}_{[0 : 0 : 1]}(F)$는 $f$의 $0$이 아닌 동차 부분의 가장 작은 차수이다.
3. (옮기기)
   - (i) $N \in GL_3(k)$이면 $\mathsf{m}_P(F \circ N) = \mathsf{m}_{NP}(F)$이다. $\ell$이 $P$에서 $F \circ N$의 접선인 것은 정확히 $N\ell$이 $NP$에서 $F$의 접선일 때이다.
   - (ii) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $\mathsf{m}_{\iota(P)}(F^\iota) = \mathsf{m}_P(F)$이다.
4. (직선 위의 중복도와의 비교) $M[0 : 0 : 1] = P$라 하자. $\mathbb{P}^1(k)$의 점 $[s : t]$에 $P$와 $M[s : t : 0]$을 지나는 직선 $\ell_{s,t}$를 대응시키는 함수는 $\mathbb{P}^1(k)$에서 $P$를 지나는 직선 전체의 집합으로의 전단사이다. $\ell_{s,t}$의 식을 $L_{s,t}$라 하면 다음이 성립한다.
   - (i) $L_{s,t} \mid F$인 것은 정확히 모든 $i$에서 $G_i(s, t) = 0$일 때이다. $L_{s,t} \nmid F$이면 $\ell_{s,t}$ 위에서 $P$에서의 $F$의 중복도는 $G_i(s, t) \ne 0$인 가장 작은 $i$이다.
   - (ii) 따라서 $P \in \ell$이고 $\ell$의 식이 $F$를 나누지 않으면 $\ell$ 위에서 $P$에서의 $F$의 중복도는 $\mathsf{m}_P(F)$ 이상이다.
5. (접선) $P \in \mathbf{Z}_{\mathbb{P}}(F)$이고 $M[0 : 0 : 1] = P$라 하자.
   - (i) $\ell_{s,t}$가 $P$에서 $F$의 접선인 것은 정확히 $G_m(s, t) = 0$일 때이다. 같은 말로, $(a, b) \ne (0, 0)$일 때 직선 $ax + by = 0$을 $M$이 정하는 사영변환으로 옮긴 직선이 $P$에서 $F$의 접선인 것은 정확히 $aX + bY \mid G_m$일 때이다.
   - (ii) $P$에서 $F$의 접선은 많아야 $m$개이다. $k = \mathbb{C}$이면 하나 이상이고, $G_m$의 영점의 중복도의 합은 $m$이다.
   - (iii) $F = GG'$이고 $P$가 $G$와 $G'$ 위에 모두 있으면, $P$에서 $F$의 접선은 정확히 $G$의 접선이거나 $G'$의 접선인 직선이다. $P$가 $G$ 위에 있고 $G'$ 위에 없으면 $F$의 접선과 $G$의 접선이 같다.
6. (편도함수로 하는 판정) $P = [p]$이고 $F(p) = 0$이라 하자. 편도함수는 [[formal-partial-derivatives|형식적 편도함수]]이다.
   - (i) $P$가 $F$의 단순점인 것은 정확히 $u_1 = \partial_XF(p)$, $u_2 = \partial_YF(p)$, $u_3 = \partial_ZF(p)$가 모두 $0$은 아닐 때이다. $u = (u_1, u_2, u_3)$으로 쓴다. $P$가 단순점이면 $P$에서 $F$의 접선은 정확히 하나이고, 그 식은 $u_1X + u_2Y + u_3Z$이다.
   - (ii) 따라서 $P \in \mathbb{P}^2(k)$가 $F$의 특이점인 것은 정확히 $F(p) = 0$이고 세 편도함수의 $p$에서의 값이 모두 $0$일 때이다. $\operatorname{char} k \nmid d$이면([[characteristic-of-a-ring|환의 표수]]) $F(p) = 0$이라는 조건은 빼도 된다.
   - (iii) $p = (a, b, 1)$이고 $f = F(X, Y, 1)$이면, $P$가 단순점인 것은 정확히 $u' = (\partial_Xf(a, b), \partial_Yf(a, b)) \ne (0, 0)$일 때이다. 이때 접선의 식은 $u'_1(X - aZ) + u'_2(Y - bZ)$이다.
7. (특이점이 생기는 곳)
   - (i) $G \in S$가 $0$이 아닌 동차다항식이고 $G^2 \mid F$이면 $G$ 위의 점은 모두 $F$의 특이점이다.
   - (ii) $F = GG'$이고 $P$가 $G$와 $G'$ 위에 모두 있으면 $P$는 $F$의 특이점이다.
   - (iii) $D$가 $\partial_XF$, $\partial_YF$, $\partial_ZF$ 가운데 하나이고 $D \ne 0$이면 $\mathsf{m}_P(D) \ge \mathsf{m}_P(F) - 1$이다.
8. (중복도가 큰 점)
   - (i) $M[0 : 0 : 1] = P$일 때, $\mathsf{m}_P(F) = d$인 것은 정확히 $F \circ M \in k[X, Y]$일 때이다. 이때 $P$와 다른 $F$ 위의 점 $Q$마다 직선 $PQ$의 식은 $F$를 나눈다.
   - (ii) $F$가 $d$개의 직선의 식의 곱이고 그 직선이 모두 $P$를 지나면 $\mathsf{m}_P(F) = d$이다. $k = \mathbb{C}$이면, $\mathsf{m}_P(F) = d$일 때 $F$는 상수와 $P$를 지나는 $d$개의 직선의 식의 곱이다.
   - (iii) $P \ne Q$이고 직선 $PQ$의 식이 $F$를 나누지 않으면 $\mathsf{m}_P(F) + \mathsf{m}_Q(F) \le d$이다.
:::

:::english
Let $k$ be a field, $S = k[X, Y, Z]$ the polynomial ring in three indeterminates, $d \ge 0$, and $F \in S$ a nonzero homogeneous polynomial of degree $d$. Curves, $\mathbf{Z}_{\mathbb{P}}(F)$ and equations of lines are those of the entry on algebraic curves in the projective plane, "multiplicity along a line" is that of (4) of the entry on the intersection of a line and a plane curve, and $F \circ M$ is that of the entry on homogenization. $MP$ and $M\ell$ are those of the entry on projective transformations, and zeros of homogeneous polynomials in two indeterminates are those of the entry on them. We put $e_3 = (0, 0, 1)$.

**Multiplicity of a point.** Let $P \in \mathbb{P}^2(k)$. By (4)(ii) of the entry on projective transformations there is $M \in GL_3(k)$ with $M[0 : 0 : 1] = P$. By (2)(i) of the entry on homogenization there is one list $G_0, \dots, G_d$ of homogeneous polynomials $G_i \in k[X, Y]$ of degree $i$ with
$$
F \circ M = \sum_{i=0}^{d} G_iZ^{d-i},
$$
and since $F \circ M \ne 0$ they are not all $0$. The smallest $i$ with $G_i \ne 0$ is written $\mathsf{m}_P(F)$ and called the **multiplicity of $F$ at $P$**. By (1) below this number does not depend on $M$. For $m = \mathsf{m}_P(F)$ we call $G_m$ the **lowest part of $F$ at $P$ seen through $M$**.

**Simple points and singular points.** Let $P \in \mathbf{Z}_{\mathbb{P}}(F)$. If $\mathsf{m}_P(F) = 1$, we call $P$ a **simple point** of $F$, and if $\mathsf{m}_P(F) \ge 2$, a **singular point** of $F$. When there is no singular point of $F$ in $\mathbb{P}^2(k)$ we say that $F$ **has no singular points**. This is a statement inside the field $k$, and singular points may appear when the coefficients are carried to a larger field. If the field has to be made explicit we add "over $k$". This is a different notion from the isolated singularities of complex analysis.

**Tangent lines.** Let $P \in \mathbf{Z}_{\mathbb{P}}(F)$, let $\ell$ be a line through $P$, and let $L$ be an equation of $\ell$. If $L \mid F$, or if $L \nmid F$ and the multiplicity of $F$ at $P$ along $\ell$ is greater than $\mathsf{m}_P(F)$, we call $\ell$ a **tangent line** of $F$ at $P$.

The following hold. We write $m = \mathsf{m}_P(F)$.

1. (Independence of $M$)
   - (i) If $M, M' \in GL_3(k)$ both carry $[0 : 0 : 1]$ to $P$, the multiplicities defined by the two matrices are equal.
   - (ii) In this case $M' = MH$, where $H \in GL_3(k)$ satisfies $h_{1,3} = h_{2,3} = 0$ and $h_{3,3} \ne 0$. If $H_0$ is the upper left $2 \times 2$ part of $H$, then $H_0 \in GL_2(k)$, and the lowest part seen through $M'$ is $h_{3,3}^{d-m}(G_m \circ H_0)$, where $G_m$ is the lowest part seen through $M$.
   - (iii) If $r \ge 0$ and $M[0 : 0 : 1] = P$, then $\mathsf{m}_P(F) \ge r$ exactly when the coefficient of $X^aY^bZ^{d-a-b}$ in $F \circ M$ is $0$ for all integers $a, b \ge 0$ with $a + b < r$ and $a + b \le d$.
2. (Range and computation)
   - (i) $0 \le \mathsf{m}_P(F) \le d$. We have $\mathsf{m}_P(F) \ge 1$ exactly when $P \in \mathbf{Z}_{\mathbb{P}}(F)$.
   - (ii) If $c \in k$ and $c \ne 0$, then $\mathsf{m}_P(cF) = \mathsf{m}_P(F)$. If $G \in S$ is also a nonzero homogeneous polynomial, then $\mathsf{m}_P(FG) = \mathsf{m}_P(F) + \mathsf{m}_P(G)$. Hence $\mathsf{m}_P(G) \le \mathsf{m}_P(F)$ if $G \mid F$.
   - (iii) If $F' \in S$ is also homogeneous of degree $d$, $F' \ne 0$ and $F + F' \ne 0$, then $\mathsf{m}_P(F + F')$ is at least the one of $\mathsf{m}_P(F)$ and $\mathsf{m}_P(F')$ that is not larger.
   - (iv) If $P = [a : b : 1]$ and $f = F(X, Y, 1)$, then $\mathsf{m}_P(F)$ is the smallest degree of a nonzero homogeneous component of $f(X + a, Y + b)$. In particular $\mathsf{m}_{[0 : 0 : 1]}(F)$ is the smallest degree of a nonzero homogeneous component of $f$.
3. (Moving)
   - (i) If $N \in GL_3(k)$, then $\mathsf{m}_P(F \circ N) = \mathsf{m}_{NP}(F)$. The line $\ell$ is a tangent line of $F \circ N$ at $P$ exactly when $N\ell$ is a tangent line of $F$ at $NP$.
   - (ii) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, then $\mathsf{m}_{\iota(P)}(F^\iota) = \mathsf{m}_P(F)$.
4. (Comparison with multiplicity along a line) Let $M[0 : 0 : 1] = P$. The function sending a point $[s : t]$ of $\mathbb{P}^1(k)$ to the line $\ell_{s,t}$ through $P$ and $M[s : t : 0]$ is a bijection from $\mathbb{P}^1(k)$ to the set of all lines through $P$. Let $L_{s,t}$ be an equation of $\ell_{s,t}$. Then the following hold.
   - (i) $L_{s,t} \mid F$ exactly when $G_i(s, t) = 0$ for every $i$. If $L_{s,t} \nmid F$, the multiplicity of $F$ at $P$ along $\ell_{s,t}$ is the smallest $i$ with $G_i(s, t) \ne 0$.
   - (ii) Hence if $P \in \ell$ and an equation of $\ell$ does not divide $F$, the multiplicity of $F$ at $P$ along $\ell$ is at least $\mathsf{m}_P(F)$.
5. (Tangent lines) Let $P \in \mathbf{Z}_{\mathbb{P}}(F)$ and $M[0 : 0 : 1] = P$.
   - (i) $\ell_{s,t}$ is a tangent line of $F$ at $P$ exactly when $G_m(s, t) = 0$. Equivalently, for $(a, b) \ne (0, 0)$, the line obtained by moving the line $ax + by = 0$ by the projective transformation given by $M$ is a tangent line of $F$ at $P$ exactly when $aX + bY \mid G_m$.
   - (ii) There are at most $m$ tangent lines of $F$ at $P$. If $k = \mathbb{C}$, there is at least one, and the multiplicities of the zeros of $G_m$ add up to $m$.
   - (iii) If $F = GG'$ and $P$ lies on both $G$ and $G'$, the tangent lines of $F$ at $P$ are exactly the lines that are tangent lines of $G$ or of $G'$. If $P$ lies on $G$ and not on $G'$, the tangent lines of $F$ and of $G$ are the same.
6. (Criterion by partial derivatives) Let $P = [p]$ and $F(p) = 0$. The partial derivatives are formal partial derivatives.
   - (i) $P$ is a simple point of $F$ exactly when $u_1 = \partial_XF(p)$, $u_2 = \partial_YF(p)$, $u_3 = \partial_ZF(p)$ are not all $0$. We write $u = (u_1, u_2, u_3)$. If $P$ is a simple point, there is exactly one tangent line of $F$ at $P$, and its equation is $u_1X + u_2Y + u_3Z$.
   - (ii) Hence $P \in \mathbb{P}^2(k)$ is a singular point of $F$ exactly when $F(p) = 0$ and the values of the three partial derivatives at $p$ are all $0$. If $\operatorname{char} k \nmid d$ (characteristic of a ring), the condition $F(p) = 0$ may be omitted.
   - (iii) If $p = (a, b, 1)$ and $f = F(X, Y, 1)$, then $P$ is a simple point exactly when $u' = (\partial_Xf(a, b), \partial_Yf(a, b)) \ne (0, 0)$. In this case an equation of the tangent line is $u'_1(X - aZ) + u'_2(Y - bZ)$.
7. (Where singular points arise)
   - (i) If $G \in S$ is a nonzero homogeneous polynomial and $G^2 \mid F$, every point on $G$ is a singular point of $F$.
   - (ii) If $F = GG'$ and $P$ lies on both $G$ and $G'$, then $P$ is a singular point of $F$.
   - (iii) If $D$ is one of $\partial_XF$, $\partial_YF$, $\partial_ZF$ and $D \ne 0$, then $\mathsf{m}_P(D) \ge \mathsf{m}_P(F) - 1$.
8. (Points of large multiplicity)
   - (i) If $M[0 : 0 : 1] = P$, then $\mathsf{m}_P(F) = d$ exactly when $F \circ M \in k[X, Y]$. In this case, for every point $Q$ on $F$ other than $P$, an equation of the line $PQ$ divides $F$.
   - (ii) If $F$ is a product of equations of $d$ lines all passing through $P$, then $\mathsf{m}_P(F) = d$. If $k = \mathbb{C}$ and $\mathsf{m}_P(F) = d$, then $F$ is a product of a constant and equations of $d$ lines through $P$.
   - (iii) If $P \ne Q$ and an equation of the line $PQ$ does not divide $F$, then $\mathsf{m}_P(F) + \mathsf{m}_Q(F) \le d$.
:::

## 직관

곡선의 한 점을 원점으로 옮겨 놓고 아주 가까이에서 봅시다. $x$, $y$가 작으면 $x^2$이나 $xy$ 같은 항은 $x$, $y$보다 훨씬 작으므로, 곡선의 모양은 식에서 차수가 가장 낮은 항들이 정합니다. 일차항이 있으면 곡선은 그 일차식의 직선처럼 보입니다. 이것이 단순점이고 그 직선이 접선입니다. 일차항이 없고 이차항부터 시작하면 $y^2 - x^2$처럼 두 직선이 엇갈린 모양이나 $y^2$처럼 한 직선이 겹친 모양이 되기도 하고, 실수에서 $x^2 + y^2$처럼 한 점만 남기도 합니다. 이것이 특이점입니다.

접선을 정의할 때는 원점으로 옮기지 않고 말했습니다. 점 $P$를 지나는 직선은 $P$에서 곡선과 적어도 $\mathsf{m}_P(F)$번 만나고, 많아야 $\mathsf{m}_P(F)$개의 직선만 그보다 더 만납니다. 더 만나는 직선이 접선입니다. 이렇게 말하면 접선이 좌표를 고르는 방법과 무관하다는 것이 정의에서 바로 보이고, 가장 낮은 부분의 일차인수라는 계산법은 (5)에서 따라 나옵니다.

특이점이 있는지는 어떤 체에서 보느냐에 달려 있습니다. 점은 체 안에 있어야 점이기 때문입니다. 반면 한 점의 중복도는 체를 넓혀도 변하지 않습니다.

## 증명

:::idea
$P$를 $[0 : 0 : 1]$로 옮기는 두 행렬은 $H$만큼 다르고, $H$는 $X$, $Y$를 $X$, $Y$의 일차식으로, $Z$를 $Z$의 상수배와 $X$, $Y$의 일차식의 합으로 바꾼다. 이런 바꿈은 $X$, $Y$에 대한 차수를 낮추지 않는다. 접선은 $P$를 지나는 직선의 매개식을 넣어 $G_i(s, t)$를 읽어 얻는다.
:::

:::hint
$F \circ M = \sum_i G_iZ^{d-i}$에 $X = sV$, $Y = tV$, $Z = U$를 넣으면 무엇이 됩니까?
:::

:::proof
**(1)** 사영변환의 (5)에 의해 $M' = MH$이고 $H$는 (ii)에 적은 조건을 만족한다. $m$을 $M$으로 정한 중복도라 하자. $\lambda = h_{3,1}X + h_{3,2}Y$라 하면 동차화의 (7)의 (i), (ii)에 의해
$$
\begin{aligned}
&F \circ M' = (F \circ M) \circ H \\
&\ = \sum_{i=m}^{d} (G_i \circ H_0)(\lambda + h_{3,3}Z)^{d-i}
\end{aligned}
$$
이다. $G_i \circ H_0$은 $X$, $Y$만의 $i$차 동차다항식이다. $Z$에 $1$을 대입하면 $i$번째 항의 동차 부분은 차수가 $i$ 이상인 것만 $0$이 아닐 수 있고, $i$차 부분은 $h_{3,3}^{d-i}(G_i \circ H_0)$이다. 따라서 합의 $m$차보다 낮은 부분은 $0$이고 $m$차 부분은 $h_{3,3}^{d-m}(G_m \circ H_0)$이다. $H_0$이 가역이고 $G_m \ne 0$이므로 이것은 $0$이 아니다. 동차화의 (2)의 (i)에 의해 이 동차 부분들이 $M'$으로 만든 $G_i$들이다. (iii)은 $G_i$의 계수가 $a + b = i$인 $X^aY^bZ^{d-i}$의 계수라는 말이다.

**(2)** (i) $G_0$은 $F \circ M$의 $e_3$에서의 값 $F(Me_3)$이고 $[Me_3] = P$이므로 $G_0 = 0$인 것은 정확히 $F(P) = 0$일 때이다. (ii) $G \circ M = \sum_i G'_iZ^{e-i}$이고 $m' = \mathsf{m}_P(G)$이면 $(FG) \circ M = (F \circ M)(G \circ M)$에서 $X$, $Y$에 대한 차수가 $m + m'$보다 낮은 부분은 $0$이고 $m + m'$차 부분은 $G_mG'_{m'} \ne 0$이다. (iii) $(F + F') \circ M$의 $G_i$는 두 다항식의 것의 합이다. (iv) 열이 $e_1$, $e_2$, $(a, b, 1)$인 행렬 $M$은 가역이고 $M[0 : 0 : 1] = P$이다. $F \circ M = F(X + aZ, Y + bZ, Z)$이므로 $Z$에 $1$을 대입하면 $f(X + a, Y + b)$이고, 동차화의 (2)의 (i)에 의해 그 동차 부분이 $G_i$이다.

**(3)** (i) $M[0 : 0 : 1] = P$이면 $(NM)[0 : 0 : 1] = NP$이고 $(F \circ N) \circ M = F \circ (NM)$이므로 $G_i$가 같다. 직선 위의 중복도는 직선과 곡선의 교점의 (7)의 (ii)에 의해, 식이 나누는지는 동차화의 (7)의 (iv)에 의해 함께 옮겨지므로 접선도 옮겨진다. (ii) $\iota(M)[0 : 0 : 1] = \iota(P)$이고 $F^\iota \circ \iota(M) = (F \circ M)^\iota = \sum_i G_i^\iota Z^{d-i}$이며 $\iota$가 단사이므로 $G_i^\iota = 0$인 것은 정확히 $G_i = 0$일 때이다.

**(4)** $[0 : 0 : 1]$은 직선 $z = 0$ 위에 있지 않으므로, 이 직선의 점 $R$에 $[0 : 0 : 1]$과 $R$을 지나는 직선을 대응시키는 함수는 전단사이다([[lines-in-the-projective-plane|사영평면의 직선]]의 (7)의 (i)). 이것을 $M$으로 옮기고 $[s : t]$를 $[s : t : 0]$으로 보내는 전단사와 합성하면 첫 문장을 얻는다. $p = Me_3$, $q = M(s, t, 0)$이라 하자. 직선과 곡선의 교점의 (1)에 의해 그 항목의 다항식 $F_{p,q}$는 $F \circ M$에 $X = sV$, $Y = tV$, $Z = U$를 넣은
$$
F_{p,q} = \sum_{i=0}^{d} G_i(s, t)\,V^iU^{d-i}
$$
이다. (i)의 첫 문장은 그 항목의 (2)이다. $P$는 $[1 : 0]$에 해당하고 그 일차식은 $-V$이므로 중복도는 $V^e \mid F_{p,q}$인 가장 큰 $e$, 곧 $G_i(s, t) \ne 0$인 가장 작은 $i$이다. $i < m$이면 $G_i = 0$이므로 (ii)가 나온다.

**(5)** (i) $G_m(s, t) \ne 0$이면 (4)의 (i)에 의해 $L_{s,t} \nmid F$이고 중복도는 $m$이므로 접선이 아니다. $G_m(s, t) = 0$이면 $L_{s,t} \mid F$이거나 중복도가 $m$보다 크므로 접선이다. 직선 $ax + by = 0$은 $[0 : 0 : 1]$과 $[b : -a : 0]$을 지나므로 이것을 옮긴 직선은 $\ell_{b,-a}$이고, $aX + bY$는 $[b : -a]$의 일차식의 상수배이다(부정원이 둘인 동차다항식의 영점의 (1)). (ii) $G_m$은 $0$이 아닌 $m$차 동차다항식이므로 그 항목의 (4)이다($m \ge 1$이다). (iii) (2)의 (ii)의 증명에서 $F$의 가장 낮은 부분은 $G$의 것과 $G'$의 것의 곱이다. $P$가 $G'$ 위에 없으면 $G'$의 것은 $0$이 아닌 상수이다. (i)을 쓴다.

**(6)** (i) $M[0 : 0 : 1] = P$이고 $Me_3 = p$인 $M$을 잡는다($M$의 셋째 열을 상수배하면 된다). $d \ge 1$이다($F(p) = 0$이므로). $B = F \circ M$이라 하자. 형식적 편도함수의 (4)의 (iii)에 의해 $B$의 세 편도함수의 $e_3$에서의 값을 성분으로 하는 벡터는 $M^Tu$이다. 한편 $G_0 = 0$이고 $G_1 = \alpha X + \beta Y$라 하면, $B$의 편도함수의 $e_3$에서의 값은 차례로 $XZ^{d-1}$의 계수 $\alpha$, $YZ^{d-1}$의 계수 $\beta$, $d \cdot G_0 = 0$이다. 그러므로 $M^Tu = (\alpha, \beta, 0)$이다. $M^T$는 가역이므로 $u \ne 0$인 것은 정확히 $G_1 \ne 0$일 때, 곧 $\mathsf{m}_P(F) = 1$일 때이다. 이때 (5)의 (i)에 의해 접선은 $aX + bY \mid \alpha X + \beta Y$인 직선 $ax + by = 0$을 옮긴 것이고, 그런 직선은 $\alpha x + \beta y = 0$, 곧 $w = (\alpha, \beta, 0)$일 때의 $\ell_w$ 하나이다. 사영변환의 (3)의 (i)에 의해 $M\ell_w$의 계수 벡터는 $(M^{-1})^Tw = (M^{-1})^TM^Tu = (MM^{-1})^Tu = u$이다.

(ii) (i)에서 바로 나오고, $\operatorname{char} k \nmid d$일 때는 형식적 편도함수의 (6)의 (iii)을 쓴다. (iii) 연쇄법칙(같은 항목의 (4)의 (ii))에 의해 $\partial_Xf = (\partial_XF)(X, Y, 1)$, $\partial_Yf = (\partial_YF)(X, Y, 1)$이므로 $u'_1 = u_1$, $u'_2 = u_2$이다. 오일러의 등식에 의해 $au_1 + bu_2 + u_3 = d \cdot F(p) = 0$이므로 $u_3 = -au'_1 - bu'_2$이다. 따라서 $u = 0$인 것은 정확히 $u' = 0$일 때이고, 접선의 식은 $u'_1X + u'_2Y - (au'_1 + bu'_2)Z$이다.

**(7)** (i), (ii) (2)의 (i), (ii)에 의해 중복도가 $1 + 1 = 2$ 이상이다. (iii) $B = F \circ M$이고 $C = M^{-1}$이라 하면 $F = B \circ C$이다. 형식적 편도함수의 (4)의 (iii)에 의해 $D = \sum_{l=1}^{3} c_{l,j}(\partial_lB) \circ C$인 $j$가 있고, $D \circ M = \sum_{l=1}^{3} c_{l,j}\,\partial_lB$이다. $B$의 받침의 모든 지수 벡터에서 $X$, $Y$의 지수의 합은 $m$ 이상이므로 $\partial_lB$의 받침에서는 $m - 1$ 이상이다. (1)의 (iii)을 쓴다.

**(8)** (i) $\mathsf{m}_P(F) = d$인 것은 정확히 $F \circ M = G_d$일 때이다. $Q = M[s : t : z]$가 $F$ 위의 점이고 $Q \ne P$이면 $(s, t) \ne (0, 0)$이고 $G_d(s, t) = 0$이다. 모든 $i$에서 $G_i(s, t) = 0$이므로 (4)의 (i)에 의해 $L_{s,t} \mid F$이다. $[0 : 0 : 1]$, $[s : t : 0]$, $[s : t : z]$는 한 직선 위에 있으므로 $\ell_{s,t}$는 직선 $PQ$이다. (ii) 직선의 식은 차수가 $1$이므로 $P$가 그 위에 있으면 중복도가 (2)의 (i)에 의해 $1$이고, 곱은 (2)의 (ii)이다. $k = \mathbb{C}$이고 $F \circ M = G_d$이면 부정원이 둘인 동차다항식의 영점의 (4)의 (ii), (iii)에 의해 $G_d$는 상수와 $d$개의 $aX + bY$ 꼴의 곱이고, $aX + bY$는 $[0 : 0 : 1]$을 지나는 직선의 식이므로 $M^{-1}$을 대입하면 $P$를 지나는 직선의 식이 된다(사영평면의 대수곡선의 (6)). (iii) 직선 $PQ$ 위에서 $P$와 $Q$에서의 중복도는 (4)의 (ii)에 의해 각각 $\mathsf{m}_P(F)$, $\mathsf{m}_Q(F)$ 이상이고, 합은 직선과 곡선의 교점의 (4)의 (ii)에 의해 $d$ 이하이다.
:::

## 예시와 반례

:::example[원점이 아닌 점에서의 중복도]
$\mathbb{Q}$ 위의 $F = Y^2Z - X^3 + 3X^2Z - 3XZ^2 + Z^3$에서 $f = Y^2 - (X - 1)^3$이고 $f(X + 1, Y) = Y^2 - X^3$입니다. (2)의 (iv)에 의해 $\mathsf{m}_{[1 : 0 : 1]}(F) = 2$이고, 가장 낮은 부분은 $Y^2$입니다. $[0 : 0 : 1]$에서는 $f$의 상수항이 $1$이므로 중복도가 $0$이고 이 점은 $F$ 위에 있지 않습니다.
:::

:::example[접선의 식 두 가지로 구하기]
$\mathbb{Q}$ 위의 $F = X^2 + Y^2 - 25Z^2$과 $P = [3 : 4 : 1]$에서 세 편도함수의 값은 $(6, 8, -50)$이므로 접선은 $6x + 8y - 50z = 0$, 곧 $3x + 4y = 25z$입니다. $f = X^2 + Y^2 - 25$로 하면 (6)의 (iii)의 식은 $6(X - 3Z) + 8(Y - 4Z) = 6X + 8Y - 50Z$로 같습니다.
:::

:::counterexample[표수가 차수를 나눌 때 편도함수만 본 판정]
$\mathbb{Z}_2$ 위의 $F = XY + Z^2$에서 편도함수는 $Y$, $X$, $0$이므로 $p = (0, 0, 1)$에서 모두 $0$입니다. 그러나 $F(0, 0, 1) = 1$이므로 $[0 : 0 : 1]$은 $F$ 위의 점이 아니고 특이점도 아닙니다. (6)의 (ii)에서 $\operatorname{char} k \nmid d$라는 조건 없이는 $F(p) = 0$을 함께 확인해야 합니다. $F$ 위의 점에서는 $x$, $y$가 모두 $0$일 수 없으므로 $F$는 특이점이 없습니다.
:::

:::counterexample[체를 넓히면 생기는 특이점]
$\mathbb{Q}$ 위의 $F = (X^2 - 2Z^2)^2 + Y^4$을 봅시다. 유리수점에서 $F = 0$이려면 $y = 0$이고 $x^2 = 2z^2$이어야 하므로 $x = z = 0$이 되어 점이 하나도 없습니다. 그래서 $\mathbb{Q}$ 위에서 특이점이 없습니다. 실수로 옮기면 $[\sqrt{2} : 0 : 1]$이 $F$ 위에 있고, 편도함수 $4x(x^2 - 2z^2)$, $4y^3$, $-8z(x^2 - 2z^2)$이 모두 $0$이므로 특이점입니다.
:::

## 확인 질문

:::check[$1$차 곡선의 점의 중복도와 접선은 무엇입니까?]
$F = L$이 직선 $\ell$의 식이면 (2)의 (i)에 의해 $\ell$의 점에서는 $1$이고 다른 점에서는 $0$입니다. 따라서 특이점이 없습니다. $\ell$의 점 $P$에서 접선은 $\ell$ 하나입니다. $L \mid F$이므로 $\ell$은 접선이고, (5)의 (ii)에 의해 접선은 많아야 하나입니다.
:::

:::check[$3$차 곡선 $F$가 서로 다른 두 특이점 $P$, $Q$를 가지면 $F$는 기약일 수 있습니까?]
없습니다. $\mathsf{m}_P(F) + \mathsf{m}_Q(F) \ge 4 > 3$이므로 (8)의 (iii)에 의해 직선 $PQ$의 식이 $F$를 나눕니다. $F$의 차수가 $3$이므로 $F$는 이 일차식과 $2$차 동차다항식의 곱입니다. 체에 관한 가정은 쓰지 않았습니다.
:::
