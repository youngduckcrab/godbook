---
title: 사영평면의 직선
title_en: Lines in the Projective Plane
aliases: [사영평면의 직선과 점, 두 직선의 교점, 사영평면의 쌍대성, 무한원직선, line in the projective plane, line at infinity, duality of the projective plane]
kind: theorem
field: algebraic-geometry
msc: ["51A05", "14N05"]
level: undergrad
summary: 사영평면에서는 서로 다른 두 점을 지나는 직선이 꼭 하나이고 서로 다른 두 직선은 꼭 한 점에서 만난다. 직선의 매개화, 세 점이 한 직선 위에 있는지를 행렬식으로 알아보는 법, 점과 직선을 맞바꾸는 쌍대성을 함께 보인다.
requires: [set-operations, injective-surjective-bijective, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, finite-set, number-of-elements-is-unique, image-of-finite-set, field, ring-homomorphism, matrix-over-a-ring, matrix-product-over-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, rank-of-transpose-over-a-field, invertible-matrix-over-a-field, determinant-over-a-commutative-ring, determinant-over-a-field, finite-projective-plane, finite-projective-plane-examples, projective-plane-over-a-field]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "4장의 Topic: Projective Geometry, src/det/projplane.tex:236–269(직선), :292–310(쌍대성과 교점), :331–352(무한원직선), :359–378(행렬식), 연습문제 :609–621, :622–649, :650–672, :673–697"
    checked: original
    note: "출처는 실수 위에서 직선도 성분 셋의 행벡터의 배 전체로 정하고, 점이 직선 위에 있는 것을 두 벡터의 성분끼리의 곱의 합이 0 이라는 것으로 정한다. (2)의 두 문장은 :297–298 에 증명 없이 적혀 있고, (5)는 :359–378, (3)은 연습문제 :650–672 와 그 답, ℓ_u 가 대표와 무관하다는 것은 연습문제 :673–697 이다. 출처의 'Duality Principle' 은 참인 진술에서 점과 직선을 바꾼 것도 참이라는 말이고, (6)은 그것을 전단사 δ 에 관한 진술로 적은 것이다."
  - ref: traves-converse-pascal
    loc: "2절 Projective Geometry, p.7과 Exercise 5 의 1–3, p.7; 2.1절 The Power of Projective Space, p.8"
    checked: original
    note: "Exercise 5 의 1 이 두 직선의 교점을 외적으로 구하는 (3), 2 가 직선의 점을 [x : y : 1] 꼴의 점과 무한원점 [b : −a : 0] 하나로 나누는 (8), 3 이 평행한 두 직선이 무한원점에서 만난다는 (8)의 (ii)이다. 예시 '두 직선의 교점 구하기'와 '평행한 두 직선의 교점'은 1 과 3 의 물음을 정해진 직선에서 답한 것과 같다. 출처는 실수 위에서 묻는다. p.7 은 직선이 2차원 부분공간에 해당한다고 적는다."
  - ref: mathlib4-projective-space
    loc: "Projectivization/Constructions.lean:37(결합), :46(대칭), :50·:56, :64(외적이 0일 조건), :72·:103(외적), :116–135(외적의 결합)"
    checked: original
    note: "출처는 직선의 집합을 따로 두지 않고 두 점의 대표의 성분끼리의 곱의 합이 0 이라는 관계 orthogonal 을 쓴다. 이 관계가 대칭이라는 것(:46)이 (6)의 P ∈ δ(Q) 와 Q ∈ δ(P) 가 같다는 것이다. 외적이 정하는 점이 두 점 모두와 이 관계에 있다는 것이 (3)이다."
  - ref: mathlib4-projective-planes
    loc: "이름공간 ofField, Configuration.lean:471–529(결합 479–480, eq_or_eq_of_orthogonal 501–509, ProjectivePlane 인스턴스 516–527)"
    checked: original
    note: "출처는 체 K 의 성분 셋인 벡터의 사영공간이 점과 직선 모두를 맡는 사영평면임을 보인다. (2)에 해당한다. 하나뿐이라는 증명은 2 × 3 행렬 두 개의 곱이 0 일 때의 계수의 부등식으로 하고, 이 항목은 행이 일차독립인 2 × 3 행렬의 핵이 1차원이라는 것으로 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $\mathbb{P}^2(k)$, $\mathbb{P}^1(k)$, 점 $[v]$, 대표, 무한원점은 [[projective-plane-over-a-field|체 위의 사영평면]]의 것이다. 행렬과 행, 열은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 가역은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], $2$차원 부분공간은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

**직선.** $u = (u_1, u_2, u_3) \in k^3$과 $x = (x_1, x_2, x_3) \in k^3$에 대하여 $L_u(x) = u_1x_1 + u_2x_2 + u_3x_3$이라 하자. $u \ne 0$이면
$$
\ell_u = \{[x] \in \mathbb{P}^2(k) : L_u(x) = 0\}
$$
이라 한다. $L_u(cx) = cL_u(x)$이므로 $L_u(x) = 0$인지는 점 $[x]$의 대표와 무관하다. $\mathbb{P}^2(k)$의 부분집합 $\ell$이 $\mathbb{P}^2(k)$의 **직선**(line)인 것은 정확히 $\ell = \ell_u$인 $u \in k^3 - \{0\}$이 있을 때이다. $\ell_{(a,b,c)}$를 **직선 $ax + by + cz = 0$**이라고도 한다. 직선 $z = 0$은 무한원점 전체의 집합이고, 이것을 **무한원직선**(line at infinity)이라 한다.

$P \in \ell$일 때 점 $P$가 직선 $\ell$ **위에 있다**, $\ell$이 $P$를 **지난다**고 한다. 몇 개의 점이 **한 직선 위에 있다**는 것은 그 점을 모두 지나는 직선이 있다는 뜻이고, 몇 개의 직선이 **한 점을 지난다**는 것은 그 직선 모두의 위에 있는 점이 있다는 뜻이다. 이 두 말은 점이나 직선이 서로 같을 때도 쓴다.

다음이 성립한다.

1. (직선의 계수) $u, w \in k^3 - \{0\}$이라 하자.
   - (i) $\ell_u = \ell_w$인 것은 정확히 $[u] = [w]$일 때이다.
   - (ii) $\{x \in k^3 : L_u(x) = 0\}$은 $k^3$의 $2$차원 부분공간이다. 거꾸로 $k^3$의 $2$차원 부분공간은 모두 이 꼴이다.
   - (iii) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, $\mathbb{P}^2(k)$의 점 $P$가 $\ell_u$ 위에 있는 것은 정확히 $\mathbb{P}^2(K)$의 점 $\iota(P)$가 $\ell_{\iota(u)}$ 위에 있을 때이다.
2. (두 점과 두 직선) 서로 다른 두 점을 모두 지나는 직선은 정확히 하나 있다. 서로 다른 두 점 $P$, $Q$를 지나는 직선을 **직선 $PQ$**로 쓴다. 서로 다른 두 직선은 정확히 한 점에서 만난다. 곧 두 직선의 교집합은 원소를 정확히 하나 갖는다.
3. (교점과 직선의 식) $u, w \in k^3 - \{0\}$이고 $[u] \ne [w]$라 하고
   $$
   \begin{aligned}
   m = (&u_2w_3 - u_3w_2, \\
   &u_3w_1 - u_1w_3, \\
   &u_1w_2 - u_2w_1)
   \end{aligned}
   $$
   라 하자. 그러면 $m \ne 0$이고, 두 직선 $\ell_u$와 $\ell_w$의 교점은 $[m]$이며, 두 점 $[u]$와 $[w]$를 지나는 직선은 $\ell_m$이다.
4. (직선의 매개화) $P = [p]$와 $Q = [q]$가 서로 다른 두 점이라 하자.
   - (i) $[s : t]$를 $[sp + tq]$로 보내는 함수는 (대표 $(s, t)$와 무관하게 정해지고) $\mathbb{P}^1(k)$에서 직선 $PQ$로의 전단사이다. $[1 : 0]$은 $P$로, $[0 : 1]$은 $Q$로 간다.
   - (ii) $P' = [p']$와 $Q' = [q']$도 직선 $PQ$ 위의 서로 다른 두 점이면, 가역인 $N \in M_{2 \times 2}(k)$가 있어 모든 $s, t \in k$에서 $sp' + tq' = s'p + t'q$이다. 여기서 $(s', t') = N(s, t)$이다.
   - (iii) $k$가 유한집합이면 직선마다 점이 $|k| + 1$개 있고, $k$가 유한집합이 아니면 직선은 유한집합이 아니다. 어느 체에서나 직선마다 서로 다른 점이 셋 이상 있다.
5. (행렬식) $p, q, r \in k^3 - \{0\}$이고 $A \in M_{3 \times 3}(k)$의 첫째, 둘째, 셋째 행이 차례로 $p$, $q$, $r$이라 하자.
   - (i) 세 점 $[p]$, $[q]$, $[r]$이 한 직선 위에 있는 것은 정확히 $\det A = 0$일 때이고, 정확히 열 $p, q, r$이 일차종속일 때이다.
   - (ii) 세 직선 $\ell_p$, $\ell_q$, $\ell_r$이 한 점을 지나는 것은 정확히 $\det A = 0$일 때이다.
   - (iii) $p$, $q$, $r$을 열로 하는 행렬 $A^T$에 대해서도 $\det A^T = 0$인 것은 정확히 $\det A = 0$일 때이다.
6. (쌍대성) 점 $[u]$에서의 값이 $\ell_u$인 함수 $\delta$는 $\mathbb{P}^2(k)$에서 직선 전체의 집합으로 가는 전단사이다. $P$, $Q$, $R$이 점이라 하자.
   - (i) $P$가 $\delta(Q)$ 위에 있는 것은 정확히 $Q$가 $\delta(P)$ 위에 있을 때이다.
   - (ii) $P$, $Q$, $R$이 한 직선 위에 있는 것은 정확히 세 직선 $\delta(P)$, $\delta(Q)$, $\delta(R)$이 한 점을 지날 때이다. 더 자세히, 점 $S$에 대하여 세 직선 $\delta(P)$, $\delta(Q)$, $\delta(R)$이 $S$를 지나는 것은 정확히 $P$, $Q$, $R$이 직선 $\delta(S)$ 위에 있을 때이다.
   - (iii) $P \ne Q$이고 두 직선 $\delta(P)$, $\delta(Q)$의 교점이 $S$이면 직선 $PQ$는 $\delta(S)$이다.
7. (한 점을 지나는 직선) $P$가 점이라 하자.
   - (i) $P$를 지나지 않는 직선이 있다. $\ell$이 그런 직선이면, $\ell$ 위의 점 $R$을 직선 $PR$로 보내는 함수는 $\ell$에서 $P$를 지나는 직선 전체의 집합으로 가는 전단사이다.
   - (ii) $k$가 유한집합이면 $P$를 지나는 직선은 $|k| + 1$개이고, $k$가 유한집합이 아니면 $P$를 지나는 직선 전체의 집합은 유한집합이 아니다. 어느 체에서나 $P$를 지나는 서로 다른 직선이 셋 이상 있다.
   - (iii) $Q$가 $P$와 다른 점이면 $P$를 지나고 $Q$를 지나지 않는 직선이 있다.
8. (좌표평면의 직선) $a, b, c \in k$이고 $(a, b) \ne (0, 0)$이라 하자.
   - (i) 직선 $ax + by + cz = 0$의 점은 $ax + by + c = 0$인 $(x, y) \in k^2$의 $[x : y : 1]$과 무한원점 $[b : -a : 0]$이 전부이다. 무한원직선이 아닌 직선은 모두 이 꼴이다.
   - (ii) $a', b', c' \in k$이고 $(a', b') \ne (0, 0)$이라 하자. 두 직선 $ax + by + cz = 0$과 $a'x + b'y + c'z = 0$의 무한원점이 같은 것은 정확히 $ab' = a'b$일 때이다.
9. (유한 사영평면) $k$가 원소가 $n$개인 유한집합이고 $\mathcal{L}$이 $\mathbb{P}^2(k)$의 직선 전체의 집합이면, $(\mathbb{P}^2(k), \mathcal{L})$은 위수 $n$인 [[finite-projective-plane|유한 사영평면]]이고 $|\mathcal{L}| = n^2 + n + 1$이다. 점 $P$를 $1$차원 부분공간 $P \cup \{0\}$으로 보내는 전단사는 $\mathbb{P}^2(k)$의 직선들을 [[finite-projective-plane-examples|유한 사영평면의 예]]의 (3)에서 $F = k$로 둔 유한 사영평면의 직선들로 옮긴다.
:::

:::english
Let $k$ be a field. The sets $\mathbb{P}^2(k)$ and $\mathbb{P}^1(k)$, the points $[v]$, representatives and points at infinity are those of the entry on the projective plane over a field. Matrices, rows and columns are those of the entry on matrices over a ring, the determinant $\det$ is that of the entry on determinants over a commutative ring, invertibility is that of the entry on invertible matrices over a field, and two-dimensional subspaces are those of the entry on dimension over a field.

**Lines.** For $u = (u_1, u_2, u_3) \in k^3$ and $x = (x_1, x_2, x_3) \in k^3$ let $L_u(x) = u_1x_1 + u_2x_2 + u_3x_3$. For $u \ne 0$ put
$$
\ell_u = \{[x] \in \mathbb{P}^2(k) : L_u(x) = 0\}.
$$
Since $L_u(cx) = cL_u(x)$, whether $L_u(x) = 0$ does not depend on the representative of the point $[x]$. A subset $\ell$ of $\mathbb{P}^2(k)$ is a **line** of $\mathbb{P}^2(k)$ exactly when there is $u \in k^3 - \{0\}$ with $\ell = \ell_u$. We also call $\ell_{(a,b,c)}$ the **line $ax + by + cz = 0$**. The line $z = 0$ is the set of all points at infinity, and it is called the **line at infinity**.

If $P \in \ell$, we say that the point $P$ **lies on** the line $\ell$ and that $\ell$ **passes through** $P$. Several points **lie on one line** if there is a line passing through all of them, and several lines **pass through one point** if there is a point lying on all of them. Both phrases are used also when some of the points or lines are equal.

The following hold.

1. (Coefficients of a line) Let $u, w \in k^3 - \{0\}$.
   - (i) $\ell_u = \ell_w$ exactly when $[u] = [w]$.
   - (ii) $\{x \in k^3 : L_u(x) = 0\}$ is a two-dimensional subspace of $k^3$. Conversely, every two-dimensional subspace of $k^3$ is of this form.
   - (iii) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, then a point $P$ of $\mathbb{P}^2(k)$ lies on $\ell_u$ exactly when the point $\iota(P)$ of $\mathbb{P}^2(K)$ lies on $\ell_{\iota(u)}$.
2. (Two points and two lines) There is exactly one line passing through two given distinct points. The line passing through two distinct points $P$, $Q$ is written **the line $PQ$**. Two distinct lines meet in exactly one point; that is, their intersection has exactly one element.
3. (Formula for the intersection and for the line) Let $u, w \in k^3 - \{0\}$ with $[u] \ne [w]$, and put
   $$
   \begin{aligned}
   m = (&u_2w_3 - u_3w_2, \\
   &u_3w_1 - u_1w_3, \\
   &u_1w_2 - u_2w_1).
   \end{aligned}
   $$
   Then $m \ne 0$, the intersection point of the two lines $\ell_u$ and $\ell_w$ is $[m]$, and the line through the two points $[u]$ and $[w]$ is $\ell_m$.
4. (Parametrization of a line) Let $P = [p]$ and $Q = [q]$ be two distinct points.
   - (i) The function that sends $[s : t]$ to $[sp + tq]$ is well defined (it does not depend on the representative $(s, t)$) and is a bijection from $\mathbb{P}^1(k)$ to the line $PQ$. It sends $[1 : 0]$ to $P$ and $[0 : 1]$ to $Q$.
   - (ii) If $P' = [p']$ and $Q' = [q']$ are also two distinct points on the line $PQ$, then there is an invertible $N \in M_{2 \times 2}(k)$ such that $sp' + tq' = s'p + t'q$ for all $s, t \in k$, where $(s', t') = N(s, t)$.
   - (iii) If $k$ is a finite set, then every line has $|k| + 1$ points, and if $k$ is not a finite set, then no line is a finite set. Over every field, every line has at least three distinct points.
5. (Determinants) Let $p, q, r \in k^3 - \{0\}$ and let $A \in M_{3 \times 3}(k)$ be the matrix whose first, second and third rows are $p$, $q$, $r$.
   - (i) The three points $[p]$, $[q]$, $[r]$ lie on one line exactly when $\det A = 0$, and exactly when the list $p, q, r$ is linearly dependent.
   - (ii) The three lines $\ell_p$, $\ell_q$, $\ell_r$ pass through one point exactly when $\det A = 0$.
   - (iii) For the matrix $A^T$ whose columns are $p$, $q$, $r$, too, $\det A^T = 0$ exactly when $\det A = 0$.
6. (Duality) The function $\delta$ whose value at the point $[u]$ is $\ell_u$ is a bijection from $\mathbb{P}^2(k)$ to the set of all lines. Let $P$, $Q$, $R$ be points.
   - (i) $P$ lies on $\delta(Q)$ exactly when $Q$ lies on $\delta(P)$.
   - (ii) $P$, $Q$, $R$ lie on one line exactly when the three lines $\delta(P)$, $\delta(Q)$, $\delta(R)$ pass through one point. More precisely, for a point $S$, the three lines $\delta(P)$, $\delta(Q)$, $\delta(R)$ pass through $S$ exactly when $P$, $Q$, $R$ lie on the line $\delta(S)$.
   - (iii) If $P \ne Q$ and the intersection point of the two lines $\delta(P)$, $\delta(Q)$ is $S$, then the line $PQ$ is $\delta(S)$.
7. (Lines through a point) Let $P$ be a point.
   - (i) There is a line not passing through $P$. If $\ell$ is such a line, then the function that sends a point $R$ on $\ell$ to the line $PR$ is a bijection from $\ell$ to the set of all lines passing through $P$.
   - (ii) If $k$ is a finite set, then there are $|k| + 1$ lines passing through $P$, and if $k$ is not a finite set, then the set of all lines passing through $P$ is not a finite set. Over every field there are at least three distinct lines passing through $P$.
   - (iii) If $Q$ is a point different from $P$, then there is a line that passes through $P$ and does not pass through $Q$.
8. (Lines of the coordinate plane) Let $a, b, c \in k$ with $(a, b) \ne (0, 0)$.
   - (i) The points of the line $ax + by + cz = 0$ are the points $[x : y : 1]$ with $(x, y) \in k^2$ and $ax + by + c = 0$, together with the point at infinity $[b : -a : 0]$. Every line other than the line at infinity is of this form.
   - (ii) Let $a', b', c' \in k$ with $(a', b') \ne (0, 0)$. The two lines $ax + by + cz = 0$ and $a'x + b'y + c'z = 0$ have the same point at infinity exactly when $ab' = a'b$.
9. (Finite projective planes) If $k$ is a finite set with $n$ elements and $\mathcal{L}$ is the set of all lines of $\mathbb{P}^2(k)$, then $(\mathbb{P}^2(k), \mathcal{L})$ is a finite projective plane of order $n$ and $|\mathcal{L}| = n^2 + n + 1$. The bijection that sends a point $P$ to the one-dimensional subspace $P \cup \{0\}$ carries the lines of $\mathbb{P}^2(k)$ to the lines of the finite projective plane of (3) of the entry on examples of finite projective planes with $F = k$.
:::

## 직관

기찻길에 서서 두 레일을 바라보면 멀리 지평선에서 만나는 것처럼 보입니다. 사영평면은 이 "멀리 있는 점"을 진짜 점으로 받아들인 평면입니다. 평행한 두 직선에는 같은 무한원점이 하나씩 붙어 있어서 거기서 만나고, 무한원점들은 지평선처럼 무한원직선 하나를 이룹니다. 그래서 "두 직선은 평행하거나 한 점에서 만난다"는 두 갈래 문장이 (2)에서는 한 갈래가 됩니다.

까닭은 차원에 있습니다. 점은 $k^3$에서 원점을 지나는 직선이고, $\mathbb{P}^2(k)$의 직선은 원점을 지나는 평면입니다. 원점을 지나는 서로 다른 두 평면은 이미 원점에서 만나고 있으므로 직선 하나를 함께 품을 수밖에 없습니다. 증명에서는 일차독립인 두 식의 연립방정식의 해가 $1$차원이라는 말로 나타납니다.

점의 이름도 좌표 셋, 직선의 이름도 계수 셋이고, "점이 직선 위에 있다"는 두 이름을 짝지어 곱해 더한 것이 $0$이라는 말입니다. 이 식에서 점과 직선의 자리를 바꾸어도 식은 그대로입니다. (6)이 이 대칭입니다. 점과 직선에 관한 정리를 하나 증명하면, 그것을 $\delta$로 옮겨 점과 직선이 맞바뀐 정리를 하나 더 얻습니다.

## 증명

:::idea
$x, y$가 일차독립이면 $L_x(u) = L_y(u) = 0$인 $u$ 전체가 $1$차원이라는 것 하나를 점의 대표와 직선의 계수에 한 번씩 쓴다. $L_u(x) = L_x(u)$이기 때문이다.
:::

:::hint
$p$와 $q$가 일차독립일 때, $[p]$와 $[q]$를 지나는 직선의 계수 $u$는 어떤 연립방정식의 해입니까? 그 해공간은 몇 차원입니까?
:::

:::hint
(4)에서는 직선 $PQ$를 이루는 벡터들의 $2$차원 부분공간이 $p$와 $q$로 생성된다는 것을 쓰십시오.
:::

:::proof
$u, x \in k^3$이면 $L_u(x) = L_x(u)$이다. $u$를 하나 정하면 $L_u(x + y) = L_u(x) + L_u(y)$이고 $L_u(cx) = cL_u(x)$이므로 $L_u : k^3 \to k$는 [[linear-maps-over-a-field|선형사상]]이다. $W_u = \{x \in k^3 : L_u(x) = 0\}$으로 쓰면 이것은 $L_u$의 핵이다. $x \ne 0$이면 $[x] \in \ell_u$인 것은 정확히 $x \in W_u$일 때이다.

**보조정리.** $x, y \in k^3$이 일차독립이면 $W_x \cap W_y$는 $1$차원이다. 첫째 행이 $x$, 둘째 행이 $y$인 $B \in M_{2 \times 3}(k)$를 잡으면 $W_x \cap W_y$는 $Bu = 0$인 $u$ 전체의 집합이다. 행이 일차독립이므로 [[rank-of-transpose-over-a-field|전치의 계수]]의 (4)에 의해 $B$의 계수는 $2$이고, [[rank-nullity-over-a-field|차원 정리]]의 (3)에 의해 $W_x \cap W_y$는 $3 - 2 = 1$차원이다.

**(1)** (ii)를 먼저 보인다. $u \ne 0$이면 $u_i \ne 0$인 $i$에서 $L_u(e_i) = u_i \ne 0$이므로 $L_u$의 상은 $\{0\}$이 아니다. 상은 $1$차원인 $k$의 부분공간이므로 $1$차원이고, 차원 정리의 (2)의 (i)에 의해 $W_u$는 $3 - 1 = 2$차원이다. 거꾸로 $W$가 $2$차원 부분공간이고 $p, q$가 그 기저라 하자. 보조정리에 의해 $L_p(u) = L_q(u) = 0$인 $u \ne 0$이 있다. $L_u(p) = L_u(q) = 0$이므로 $W = \operatorname{span}_k(p, q) \subseteq W_u$이고, 두 부분공간의 차원이 같으므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $W = W_u$이다.

(i) $[u] = [w]$이면 $u = cw$이고 $c \ne 0$이며 $L_u(x) = cL_w(x)$이므로 $\ell_u = \ell_w$이다. $\ell_u = \ell_w$라 하자. 그러면 $W_u$와 $W_w$의 $0$이 아닌 원소가 같으므로 $W_u = W_w = W_u \cap W_w$이고 이것은 (ii)에 의해 $2$차원이다. $[u] \ne [w]$이면 [[projective-plane-over-a-field|체 위의 사영평면]]의 (1)의 (iii)에 의해 $u, w$가 일차독립이고, 보조정리에 의해 $W_u \cap W_w$는 $1$차원이어서 모순이다. 따라서 $[u] = [w]$이다.

(iii) $P = [x]$라 하자. $L_{\iota(u)}(\iota(x)) = \iota(L_u(x))$이고 체 위의 사영평면의 (5)에 의해 $\iota$는 단사이므로, 왼쪽이 $0$인 것은 정확히 $L_u(x) = 0$일 때이다. 같은 (5)에 의해 $\iota(u) \ne 0$이다.

**(2)** $P = [p]$, $Q = [q]$이고 $P \ne Q$이면 $p, q$는 일차독립이다. $\ell_u$가 $P$와 $Q$를 지나는 것은 정확히 $L_u(p) = L_u(q) = 0$, 곧 $u \in W_p \cap W_q$일 때이다. 보조정리에 의해 $W_p \cap W_q$는 $1$차원이므로 그 $0$이 아닌 원소 전체는 체 위의 사영평면의 (2)에 의해 한 점 $[u]$를 이룬다. (1)의 (i)에 의해 $P$와 $Q$를 지나는 직선은 하나 있고 하나뿐이다. $\ell_u \ne \ell_w$이면 (1)의 (i)에 의해 $[u] \ne [w]$이고 $u, w$는 일차독립이다. $[x]$가 두 직선 위에 있는 것은 정확히 $x \in W_u \cap W_w$이고 $x \ne 0$일 때이므로, 같은 까닭으로 그런 점은 정확히 하나이다.

**(3)** $m$의 세 좌표는 $(i, j)$가 $(2, 3)$, $(3, 1)$, $(1, 2)$일 때의 $u_i w_j - u_j w_i$이다. $m = 0$이면 모든 $i$, $j$에서 $u_i w_j = u_j w_i$이므로 체 위의 사영평면의 (1)의 (ii)에 의해 $[u] = [w]$가 되어 가정과 어긋난다. 또
$$
\begin{aligned}
L_u(m) &= u_1(u_2w_3 - u_3w_2) \\
&\quad + u_2(u_3w_1 - u_1w_3) \\
&\quad + u_3(u_1w_2 - u_2w_1) \\
&= 0
\end{aligned}
$$
이다. $L_w(m)$은 이 식에서 앞에 곱한 $u_1$, $u_2$, $u_3$을 $w_1$, $w_2$, $w_3$으로 바꾼 것이고, 펼치면 역시 여섯 항이 둘씩 지워져 $0$이다. 그러므로 $[m]$은 두 직선 $\ell_u$, $\ell_w$ 위에 있고, $L_m(u) = L_m(w) = 0$이므로 $\ell_m$은 두 점 $[u]$, $[w]$를 지난다. (2)에 의해 그런 점과 직선은 하나뿐이다.

**(4)** (i) 직선 $PQ$를 $\ell_u$라 하자. $p, q$는 일차독립이고 $2$차원인 $W_u$에 속하므로 기저로 늘리기와 줄이기의 (3)에 의해 $W_u$의 기저이고, $W_u = \operatorname{span}_k(p, q)$이다. $(s, t) \ne (0, 0)$이면 $sp + tq$는 $W_u$의 $0$이 아닌 원소이다. $(s, t)$를 $c$배 하면 $sp + tq$도 $c$배가 되므로 [[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)에 의해 함수 $\mathbb{P}^1(k) \to \ell_u$가 정해진다. $\ell_u$의 점의 대표는 $W_u$의 $0$이 아닌 원소이므로 이 함수는 전사이다. $sp + tq = c(s'p + t'q)$이면 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iv)에 의해 $(s, t) = c(s', t')$이므로 단사이다. 나머지는 $(s, t) = (1, 0)$, $(0, 1)$을 넣은 것이다.

(ii) $p', q' \in W_u$이므로 $p' = \alpha p + \gamma q$, $q' = \beta p + \eta q$인 $\alpha, \beta, \gamma, \eta \in k$가 있다. $N$을 첫째 행이 $(\alpha, \beta)$, 둘째 행이 $(\gamma, \eta)$인 행렬이라 하면 $N(s, t) = (\alpha s + \beta t, \gamma s + \eta t)$이고 $sp' + tq'$은 구하는 꼴이다. $N(s, t) = 0$이면 $sp' + tq' = 0$이고, $p', q'$은 일차독립이므로 $s = t = 0$이다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $N$은 가역이다.

(iii) 직선에는 점이 있다((1)의 (ii)의 $W_u$는 $2$차원이다). $W_u$의 기저 $p, q$를 잡으면 $[p] \ne [q]$이고 (2)에 의해 $\ell_u$는 두 점 $[p]$, $[q]$를 지나는 직선이다. 따라서 (i)의 전단사가 있고, 체 위의 사영평면의 (4)와 [[image-of-finite-set|유한집합의 상]]의 2와 4에서 나온다.

**(5)** (i) $[p]$, $[q]$, $[r]$이 $\ell_u$ 위에 있는 것은 정확히 $Au = 0$일 때이다. 따라서 세 점이 한 직선 위에 있는 것은 정확히 $Au = 0$이고 $u \ne 0$인 $u$가 있을 때이고, [[determinant-over-a-field|체 위의 행렬식]]의 (4)의 (ㄱ)과 (ㄷ)에 의해 정확히 $\det A = 0$일 때, 정확히 행들의 열 $p, q, r$이 일차종속일 때이다. (ii) $[x]$가 $\ell_p$, $\ell_q$, $\ell_r$ 위에 있는 것은 정확히 $Ax = 0$일 때이므로 같은 까닭으로 성립한다. (iii) [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (5)의 (ii)에 의해 $A^T$의 열은 차례로 $p$, $q$, $r$이므로, 같은 (4)의 (ㄴ)을 $A^T$에, (ㄷ)을 $A$에 쓰면 된다.

**(6)** (1)의 (i)에 의해 $\delta$는 대표와 무관하게 정해지고 단사이며, 직선의 정의에 의해 전사이다. $P = [x]$, $Q = [u]$이면 두 조건은 $L_u(x) = 0$과 $L_x(u) = 0$이므로 (i)이 성립한다. (ii) $P$, $Q$, $R$이 직선 $\delta(S)$ 위에 있는 것은 (i)에 의해 정확히 $S$가 세 직선 $\delta(P)$, $\delta(Q)$, $\delta(R)$ 위에 있을 때이고, 직선은 모두 $\delta(S)$ 꼴이다. (iii) (i)에 의해 $\delta(S)$는 $P$와 $Q$를 지나고, (2)에 의해 그런 직선은 직선 $PQ$뿐이다.

**(7)** (i) $P = [p]$이고 $p_i \ne 0$이면 $L_{e_i}(p) = p_i \ne 0$이므로 $\ell_{e_i}$는 $P$를 지나지 않는다. $\ell$이 $P$를 지나지 않으면 $\ell$의 점 $R$은 $P$와 다르므로 직선 $PR$이 있다. $\ell'$이 $P$를 지나는 직선이면 $\ell' \ne \ell$이고, 두 직선의 교점 $R$에 대하여 $\ell'$은 직선 $PR$이다. $R_1, R_2 \in \ell$이고 직선 $PR_1$과 $PR_2$가 같은 직선 $\ell'$이면 $R_1$과 $R_2$는 모두 $\ell$과 $\ell'$의 하나뿐인 교점이므로 같다. (ii) (i)의 전단사와 (4)의 (iii)에서 나온다. (iii) $P$를 지나는 서로 다른 직선이 둘 이상 있고, 그 가운데 $Q$를 지나는 것은 직선 $PQ$ 하나뿐이다.

**(8)** (i) $[x : y : 1]$이 이 직선 위에 있는 것은 정확히 $ax + by + c = 0$일 때이다. 무한원점 $[x : y : 0]$이 이 직선 위에 있는 것은 정확히 $ax + by = 0$, 곧 $x \cdot (-a) = y \cdot b$일 때이고, 체 위의 사영평면의 (1)의 (ii)를 $(x, y)$와 $(b, -a)$에 쓰면 정확히 $[x : y] = [b : -a]$일 때이다. 같은 항목의 (3)에 의해 점은 이 두 종류가 전부이다. $a = b = 0$이면 $c \ne 0$이고 $\ell_{(0,0,c)} = \ell_{(0,0,1)}$은 무한원직선이다. (ii) $[b : -a : 0] = [b' : -a' : 0]$인 것은 같은 (1)의 (ii)에 의해 정확히 $b(-a') = (-a)b'$, 곧 $ab' = a'b$일 때이다.

**(9)** 체 위의 사영평면의 (2)의 전단사를 $f$라 하자. 유한 사영평면의 예의 (3)의 직선은 $2$차원 부분공간 $W$에 포함되는 $1$차원 부분공간 전체의 집합 $X_W$이다. (1)의 (ii)에 의해 $W = W_u$ 꼴이고, $[x] \in \ell_u$인 것은 정확히 $x \in W_u$일 때, 정확히 $\operatorname{span}_k(x) \subseteq W_u$일 때이다. 따라서 $f$는 직선 $\ell_u$를 $X_{W_u}$로 옮기고, 모든 직선이 이렇게 짝지어진다. 유한 사영평면의 세 조건은 점의 집합 사이의 전단사로 옮겨지므로 $(\mathbb{P}^2(k), \mathcal{L})$은 위수 $n$인 유한 사영평면이다. $|\mathcal{L}|$은 (6)의 전단사와 체 위의 사영평면의 (4)에서 나온다.
:::

## 예시와 반례

:::example[두 직선의 교점 구하기]
$\mathbb{P}^2(\mathbb{R})$에서 직선 $x + 2y - 5z = 0$과 $3x - y - z = 0$의 교점을 구해 봅시다. $u = (1, 2, -5)$, $w = (3, -1, -1)$이고 (3)의 식으로
$$
\begin{aligned}
m = (&2 \cdot (-1) - (-5) \cdot (-1), \\
&(-5) \cdot 3 - 1 \cdot (-1), \\
&1 \cdot (-1) - 2 \cdot 3) \\
= (&{-7}, -14, -7)
\end{aligned}
$$
입니다. 교점은 $[-7 : -14 : -7] = [1 : 2 : 1]$이고, 좌표평면에서 $x + 2y = 5$와 $3x - y = 1$의 해 $(1, 2)$입니다.
:::

:::example[평행한 두 직선의 교점]
$\mathbb{P}^2(\mathbb{R})$에서 직선 $x + 2y - 5z = 0$과 $x + 2y + z = 0$은 좌표평면에서 만나지 않습니다. (8)에 의해 두 직선의 무한원점은 모두 $[2 : -1 : 0]$이고, 두 직선은 이 점에서 만납니다. 두 식을 빼면 $6z = 0$이 되어 교점이 무한원점이라는 것도 바로 보입니다.
:::

:::example[행렬식으로 세 점 살펴보기]
$\mathbb{P}^2(\mathbb{Q})$에서 $[1 : 0 : 1]$, $[0 : 1 : 1]$, $[1 : 1 : 0]$을 행으로 놓은 행렬의 행렬식은 $-2$입니다. 그래서 세 점은 한 직선 위에 있지 않습니다. $\mathbb{P}^2(\mathbb{Z}_2)$에서 같은 좌표의 세 점을 보면 $-2$에 해당하는 값이 $[0]$이 되어 세 점은 한 직선 위에 있습니다. 실제로 $\mathbb{Z}_2$에서는 세 점이 모두 $x + y + z = 0$을 만족합니다.
:::

:::counterexample[좌표평면에서만 볼 때]
$k^2$에서 $ax + by + c = 0$ 꼴의 직선만 보면 (2)의 뒷부분이 깨집니다. $\mathbb{R}^2$의 두 직선 $y = 0$과 $y = 1$은 만나지 않습니다. 앞부분은 $k^2$에서도 성립합니다. 서로 다른 두 점 $[x : y : 1]$, $[x' : y' : 1]$을 지나는 직선은 하나이고, 무한원직선은 이 점들을 지나지 않으므로 (8)에 의해 $ax + by + c = 0$ 꼴입니다. 점과 직선을 맞바꾸는 대칭은 무한원점을 더한 뒤에 생깁니다.
:::

## 확인 질문

:::check[$\mathbb{P}^2(k)$의 직선 $\ell$과 $\ell$ 위에 있지 않은 점 $P$에 대하여, $P$를 지나고 $\ell$과 만나지 않는 직선이 있습니까?]
없습니다. $P$를 지나는 직선은 $\ell$과 다르고, 서로 다른 두 직선은 (2)에 의해 늘 만납니다. 좌표평면에서 $P$를 지나고 $\ell$에 평행한 직선이라 부르던 것은 $\ell$의 무한원점과 $P$를 잇는 직선입니다.
:::

:::check[$\delta$로 옮기면 "직선마다 서로 다른 점이 셋 이상 있다"는 어떤 문장이 됩니까?]
"점마다 그 점을 지나는 서로 다른 직선이 셋 이상 있다"가 됩니다. 직선을 $\delta(P)$로 쓰고 그 위의 서로 다른 세 점을 $Q_1$, $Q_2$, $Q_3$이라 하면, (6)에 의해 $\delta(Q_1)$, $\delta(Q_2)$, $\delta(Q_3)$은 $P$를 지나는 서로 다른 세 직선입니다. (7)의 (ii)의 마지막 문장과 같습니다.
:::
