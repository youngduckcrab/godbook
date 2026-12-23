---
title: 직선과 곡선의 교점
title_en: Intersection of a Line and a Plane Curve
aliases: [직선 위의 중복도, 곡선을 직선으로 제한하기, 직선이 곡선의 인수일 조건, intersection of a line and a curve, restriction of a curve to a line, multiplicity along a line]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14N05"]
level: undergrad
summary: 곡선의 식에 직선의 매개식을 넣으면 부정원이 둘인 동차다항식이 되고, 이것이 0 인 것은 직선의 식이 곡선을 나눌 때뿐이다. 그렇지 않으면 직선과 d차 곡선은 많아야 d 개의 점에서 만나고, 복소수 위에서는 직선 위의 중복도를 세어 꼭 d 번 만난다. 중복도의 합이 d − 1 이상이면 이미 d 이다.
requires: [field, ring-homomorphism, polynomial-ring, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, homogenization, binary-forms, plane-algebraic-curve]
proof: full
sources:
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "1절 Introduction, p.1; 3.2절 Intersecting a curve with a product of lines, p.5"
    checked: original
    note: "출처는 직선 z = 0 이나 y = βz 와 곡선의 교점을, 직선의 식으로 문자 하나를 없앤 부정원 둘의 동차다항식을 일차식으로 분해하여 구한다. 바탕은 대수적으로 닫힌 체이다. (1)과 (4), 특히 (4)의 (iii)이 이것에 해당하고, 이 항목은 문자를 없애는 대신 직선의 두 점으로 매개식을 넣는다. 1절은 포물선 y = x² 이 y축과 중복도 1, x축과 중복도 2 로 만난다는 예를 든다. 예시 '포물선과 두 직선'이 원점에서 다루는 두 직선과 같다."
  - ref: katz-curves-in-cages
    loc: "Theorem 3.1(Cage Theorem for Plane Curves)의 증명, p.7–8"
    checked: original
    note: "출처의 증명은 다항식을 직선으로 제한한 것이 0 이면 좌표를 바꾸어 직선의 식이 그 다항식을 나눈다는 것과, 한 직선 위에서 같은 근 d 개를 갖는 차수가 많아야 d 인 두 다항식이 비례한다는 것을 쓴다. 앞의 것이 (2)이고 뒤의 것이 (6)에서 중복도를 모두 1 로 본 경우이다."
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, p.9"
    checked: original
    note: "출처는 실수 위의 사영평면에서 직선 y = 2z 가 원 x² + y² = z² 과 만나지 않고 복소수 좌표의 점에서 만난다는 예와, 직선 y = 0 이 포물선 yz = x² 과 [0 : 0 : 1] 한 점에서 중복도 2 로 만난다는 예를 든다. 예시 '실수 위에서 만나지 않는 직선과 곡선'은 앞의 것에서 x 와 y 를 바꾼 것이고, '포물선과 두 직선'의 첫 직선은 뒤의 것과 같다. 출처는 중복도를 움직이는 두 곡선의 교점이 모이는 개수로 설명한다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., 각주 10.2, p.44"
    checked: original
    note: "출처는 삼차 다항식을 직선으로 제한한 것이 근을 셋 갖는다는 말로 직선과 삼차곡선이 중복도를 세어 세 점에서 만난다는 것을 적는다. (4)의 (iii)에서 d = 3 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이고, $\mathbf{Z}_{\mathbb{P}}(F)$, 곡선, 직선의 식은 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이며, 부정원이 둘인 동차다항식의 영점과 그 중복도는 [[binary-forms|부정원이 둘인 동차다항식의 영점]]의 것이다. $F \circ M$은 [[homogenization|동차화]]의 것이다.

$\ell$이 $\mathbb{P}^2(k)$의 [[lines-in-the-projective-plane|직선]]이고 $L$이 $\ell$의 식이며, $P = [p]$와 $Q = [q]$가 $\ell$ 위의 서로 다른 두 점이라 하자. $F \in S$에 대하여
$$
\begin{aligned}
F_{p,q} = F(&p_1U + q_1V, \\
&p_2U + q_2V, \\
&p_3U + q_3V) \in k[U, V]
\end{aligned}
$$
로 쓴다. 이것은 $F$에 직선 $\ell$의 매개식을 대입한 다항식이다.

1. (직선으로 제한하기)
   - (i) $F$에 $F_{p,q}$를 대응시키는 함수 $S \to k[U, V]$는 상수를 그대로 두는 환 준동형이고, 모든 $s, t \in k$에서 $F_{p,q}(s, t) = F(sp + tq)$이다. $F$가 $d$차 동차다항식이면 $F_{p,q}$도 $d$차 동차다항식이다($0$일 수 있다).
   - (ii) $P' = [p']$와 $Q' = [q']$도 $\ell$ 위의 서로 다른 두 점이고 $N$이 사영평면의 직선의 (4)의 (ii)의 가역행렬이면 $F_{p',q'} = F_{p,q} \circ N$이다.
   - (iii) $M \in GL_3(k)$이면 $(F \circ M)_{p,q} = F_{Mp,Mq}$이다.
2. (직선이 인수일 조건) $F \in S$에 대하여 $L \mid F$인 것은 정확히 $F_{p,q} = 0$일 때이다.

(3)–(7)에서 $F$는 $0$이 아닌 $d$차 동차다항식이다($d \ge 0$).

3. (점이 $d$개보다 많으면) $\ell$ 위의 서로 다른 점이 $d$개보다 많이 $\mathbf{Z}_{\mathbb{P}}(F)$에 속하면 $L \mid F$이다. 따라서 $k$가 유한집합이 아니거나 원소가 $d$개 이상인 유한집합이면, $L \mid F$인 것은 정확히 $\ell \subseteq \mathbf{Z}_{\mathbb{P}}(F)$일 때이다.
4. (직선 위의 중복도) $L \nmid F$라 하자. $R \in \ell$이고 $R = [sp + tq]$일 때, $F_{p,q}$에서 $[s : t]$의 중복도를 **직선 $\ell$ 위에서 $R$에서의 $F$의 중복도**라 한다. 이 수는 $P$, $Q$와 대표 $p$, $q$를 고르는 방법과 무관하다.
   - (i) 이 중복도가 $1$ 이상인 것은 정확히 $R \in \mathbf{Z}_{\mathbb{P}}(F)$일 때이다.
   - (ii) $\ell$ 위의 서로 다른 점 $R_1, \dots, R_r$에서의 중복도의 합은 $d$ 이하이다. 특히 $\ell$ 위의 점 가운데 $\mathbf{Z}_{\mathbb{P}}(F)$에 속하는 것은 많아야 $d$개이다.
   - (iii) $k = \mathbb{C}$이면 중복도의 합이 $d$인 $\ell$ 위의 서로 다른 점 $R_1, \dots, R_r$이 있다. 특히 $d \ge 1$이면 $\ell$ 위에 $F(R) = 0$인 점 $R$이 있다.
   - (iv) (한 점에서의 계산) $R = [r]$과 $R' = [r']$이 $\ell$ 위의 서로 다른 두 점이면, $R$에서의 중복도는 부정원이 하나인 다항식 $F(r_1 + r'_1T, r_2 + r'_2T, r_3 + r'_3T) \in k[T]$를 $T^m$이 나누는 가장 큰 $m$이다.
5. (하나만 모자라는 일은 없다) $L \nmid F$이고 $d \ge 1$이며, $\ell$ 위의 서로 다른 점 $R_1, \dots, R_r$에서의 $\ell$ 위의 중복도의 합이 $d - 1$ 이상이면, 중복도의 합이 $d$인 $\ell$ 위의 서로 다른 점의 열이 있다.
6. (교점이 같은 두 곡선) $G \in S$도 $d$차 동차다항식이고 $L \nmid F$, $L \nmid G$라 하자. $\ell$ 위의 서로 다른 점 $R_1, \dots, R_r$과 합이 $d$인 정수 $e_1, \dots, e_r \ge 0$이 있어 $R_i$에서의 $F$의 중복도와 $G$의 중복도가 모두 $e_i$ 이상이면, $L \mid G - cF$인 $c \in k$, $c \ne 0$이 있다.
7. (곱과 옮기기) $L \nmid F$이고 $R \in \ell$이라 하자. "중복도"는 직선 위의 중복도이다.
   - (i) $G \in S$도 $0$이 아닌 동차다항식이고 $L \nmid G$이면 $L \nmid FG$이고, $\ell$ 위에서 $R$에서의 $FG$의 중복도는 $F$의 중복도와 $G$의 중복도의 합이다. $c \ne 0$이 상수이면 $cF$의 중복도는 $F$의 중복도와 같다.
   - (ii) $M \in GL_3(k)$이면 직선 $M\ell$의 식은 $F \circ M^{-1}$을 나누지 않고, $M\ell$ 위에서 $MR$에서의 $F \circ M^{-1}$의 중복도는 $\ell$ 위에서 $R$에서의 $F$의 중복도와 같다.
   - (iii) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, $\iota(P)$와 $\iota(Q)$를 지나는 $\mathbb{P}^2(K)$의 직선의 식은 $L^\iota$이고 $L^\iota \nmid F^\iota$이며, 이 직선 위에서 $\iota(R)$에서의 $F^\iota$의 중복도는 $\ell$ 위에서 $R$에서의 $F$의 중복도와 같다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$ the polynomial ring in three indeterminates of the entry on polynomial rings in several variables. Homogeneous polynomials are those of the entry on total degree and homogeneous polynomials; $\mathbf{Z}_{\mathbb{P}}(F)$, curves and equations of lines are those of the entry on algebraic curves in the projective plane; zeros of homogeneous polynomials in two indeterminates and their multiplicities are those of the entry on zeros of homogeneous polynomials in two indeterminates. $F \circ M$ is that of the entry on homogenization.

Let $\ell$ be a line in $\mathbb{P}^2(k)$ and $L$ an equation of $\ell$, and let $P = [p]$ and $Q = [q]$ be two distinct points on $\ell$. For $F \in S$ we write
$$
\begin{aligned}
F_{p,q} = F(&p_1U + q_1V, \\
&p_2U + q_2V, \\
&p_3U + q_3V) \in k[U, V].
\end{aligned}
$$
This is the polynomial obtained by substituting a parametrization of the line $\ell$ into $F$.

1. (Restricting to a line)
   - (i) The function $S \to k[U, V]$ sending $F$ to $F_{p,q}$ is a ring homomorphism fixing the constants, and $F_{p,q}(s, t) = F(sp + tq)$ for all $s, t \in k$. If $F$ is homogeneous of degree $d$, so is $F_{p,q}$ (it may be $0$).
   - (ii) If $P' = [p']$ and $Q' = [q']$ are also two distinct points on $\ell$ and $N$ is the invertible matrix of (4)(ii) of the entry on lines in the projective plane, then $F_{p',q'} = F_{p,q} \circ N$.
   - (iii) If $M \in GL_3(k)$, then $(F \circ M)_{p,q} = F_{Mp,Mq}$.
2. (When a line is a factor) For $F \in S$, $L \mid F$ exactly when $F_{p,q} = 0$.

In (3)–(7), $F$ is a nonzero homogeneous polynomial of degree $d$ ($d \ge 0$).

3. (More than $d$ points) If more than $d$ distinct points on $\ell$ belong to $\mathbf{Z}_{\mathbb{P}}(F)$, then $L \mid F$. Hence if $k$ is not a finite set, or is a finite set with at least $d$ elements, then $L \mid F$ exactly when $\ell \subseteq \mathbf{Z}_{\mathbb{P}}(F)$.
4. (Multiplicity along a line) Let $L \nmid F$. For $R \in \ell$ with $R = [sp + tq]$, the multiplicity of $[s : t]$ in $F_{p,q}$ is called the **multiplicity of $F$ at $R$ along the line $\ell$**. This number does not depend on the choice of $P$, $Q$ and of the representatives $p$, $q$.
   - (i) This multiplicity is at least $1$ exactly when $R \in \mathbf{Z}_{\mathbb{P}}(F)$.
   - (ii) The multiplicities at distinct points $R_1, \dots, R_r$ on $\ell$ add up to at most $d$. In particular at most $d$ points on $\ell$ belong to $\mathbf{Z}_{\mathbb{P}}(F)$.
   - (iii) If $k = \mathbb{C}$, there are distinct points $R_1, \dots, R_r$ on $\ell$ at which the multiplicities add up to $d$. In particular, if $d \ge 1$, there is a point $R$ on $\ell$ with $F(R) = 0$.
   - (iv) (Computation at one point) If $R = [r]$ and $R' = [r']$ are two distinct points on $\ell$, the multiplicity at $R$ is the largest $m$ such that $T^m$ divides the polynomial $F(r_1 + r'_1T, r_2 + r'_2T, r_3 + r'_3T) \in k[T]$ in one indeterminate.
5. (Never exactly one short) If $L \nmid F$ and $d \ge 1$, and the multiplicities along $\ell$ at distinct points $R_1, \dots, R_r$ on $\ell$ add up to at least $d - 1$, then there is a list of distinct points on $\ell$ at which the multiplicities add up to $d$.
6. (Two curves with the same intersection points) Let $G \in S$ also be homogeneous of degree $d$, with $L \nmid F$ and $L \nmid G$. If there are distinct points $R_1, \dots, R_r$ on $\ell$ and integers $e_1, \dots, e_r \ge 0$ with sum $d$ such that the multiplicities of $F$ and of $G$ at $R_i$ are both at least $e_i$, then there is $c \in k$, $c \ne 0$, with $L \mid G - cF$.
7. (Products and moving) Let $L \nmid F$ and $R \in \ell$. Here "multiplicity" means multiplicity along a line.
   - (i) If $G \in S$ is also a nonzero homogeneous polynomial and $L \nmid G$, then $L \nmid FG$, and the multiplicity of $FG$ at $R$ along $\ell$ is the sum of the multiplicities of $F$ and of $G$. If $c \ne 0$ is a constant, the multiplicity of $cF$ equals that of $F$.
   - (ii) If $M \in GL_3(k)$, an equation of the line $M\ell$ does not divide $F \circ M^{-1}$, and the multiplicity of $F \circ M^{-1}$ at $MR$ along $M\ell$ equals the multiplicity of $F$ at $R$ along $\ell$.
   - (iii) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, then $L^\iota$ is an equation of the line of $\mathbb{P}^2(K)$ through $\iota(P)$ and $\iota(Q)$, $L^\iota \nmid F^\iota$, and the multiplicity of $F^\iota$ at $\iota(R)$ along this line equals the multiplicity of $F$ at $R$ along $\ell$.
:::

## 직관

곡선과 직선이 만나는 점을 찾을 때 우리는 직선의 식을 곡선의 식에 넣어 미지수를 줄입니다. 직선을 "점 $P$에서 $Q$ 쪽으로 가는 길"로 보고 위치를 $[s : t]$로 적으면, 곡선의 식은 $s$, $t$에 관한 $d$차 동차식이 됩니다. 이 식의 영점이 만나는 자리입니다. 앞 항목에서 $0$이 아닌 그런 식의 영점은 많아야 $d$개라고 했으므로, 넣은 결과가 $0$이 아니면 직선과 $d$차 곡선은 많아야 $d$개의 점에서 만납니다.

넣은 결과가 통째로 $0$이 될 수도 있습니다. 그때는 직선 전체가 곡선에 들어 있는데, (2)는 그 까닭이 하나뿐이라고 말합니다. 직선의 식이 곡선의 식을 나눕니다. 다만 "직선 위의 모든 점에서 값이 $0$이다"와 "넣은 다항식이 $0$이다"는 원소가 적은 체에서는 다른 말입니다. 직선에 점이 몇 개 없으면 $0$이 아닌 다항식도 그 점 모두에서 $0$일 수 있습니다.

직선 위의 중복도는 직선이 곡선을 스치는 정도를 잽니다. 포물선 $y = x^2$에 직선 $y = 0$을 넣으면 $x^2 = 0$이 되어 원점에서의 중복도가 $2$입니다. 여기서는 곡선 하나와 직선 하나에 대해서만 이 수를 정합니다.

## 증명

:::idea
직선 $\ell$을 사영변환으로 직선 $z = 0$에 옮기면 매개식을 넣는 것은 $Z$에 $0$을 넣는 것이 되고, 그 결과가 $0$이라는 것은 모든 항에 $Z$가 있다는 말이다. 나머지는 부정원이 둘인 동차다항식의 영점에 관한 사실을 옮겨 적은 것이다.
:::

:::hint
$p$, $q$와 함께 $k^3$의 기저를 이루는 $r$을 잡아 열이 $p$, $q$, $r$인 행렬 $M$을 만들면, $F_{p,q}$는 $F \circ M$에서 무엇을 한 것입니까?
:::

:::proof
**(1)** (i) [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i), (ii)이다. $\rho$의 전체 차수가 $d$이면 $X^\rho$의 상은 $0$이거나 $1$차 동차다항식인 식 $d$개의 곱이므로 $d$차 동차다항식이다. (ii) $N$의 성분을 $n_{i,j}$라 하자. $sp' + tq' = s'p + t'q$, $(s', t') = N(s, t)$에 $(s, t) = (1, 0)$, $(0, 1)$을 넣으면 $p' = n_{1,1}p + n_{2,1}q$, $q' = n_{1,2}p + n_{2,2}q$이다. 따라서 각 $i$에서
$$
\begin{aligned}
&p'_iU + q'_iV \\
&\quad = p_i(n_{1,1}U + n_{1,2}V) \\
&\qquad + q_i(n_{2,1}U + n_{2,2}V)
\end{aligned}
$$
이고, 대입 준동형의 (8)의 (iii)에 의해 $F_{p',q'} = F_{p,q} \circ N$이다. (iii) $\sum_j m_{i,j}(p_jU + q_jV) = (Mp)_iU + (Mq)_iV$이므로 같은 (iii)에서 나온다.

**(2)** $R = [r]$을 $\ell$ 위에 있지 않은 점이라 하면([[projective-transformation|사영변환]]의 (4)의 (i)) 열이 $p$, $q$, $r$인 행렬 $M$은 가역이다. $G = F \circ M$이라 하면 $e_1$, $e_2$에 대하여 (1)의 (iii)에 의해 $F_{p,q} = G_{e_1,e_2} = G(U, V, 0)$이다. 이것이 $0$인 것은 정확히 $G$의 받침의 모든 지수 벡터에서 셋째 성분이 $1$ 이상일 때이다. 셋째 성분이 $0$인 항들은 $G(U, V, 0)$에서 서로 다른 단항식으로 그대로 남기 때문이다. 이것은 정확히 $Z \mid G$일 때이고(여러 변수의 다항식환의 (7)), 동차화의 (7)의 (iv)에 의해 정확히 $Z \circ M^{-1} \mid F$일 때이다. 사영평면의 대수곡선의 (6)에 의해 $Z \circ M^{-1}$은 직선 $z = 0$을 $M$으로 옮긴 직선의 식이고, 그 직선은 $M[e_1] = P$와 $M[e_2] = Q$를 지나므로 $\ell$이다. 따라서 $Z \circ M^{-1}$은 $L$의 $0$이 아닌 상수배이다.

**(3)** $L \nmid F$이면 (2)에 의해 $F_{p,q}$는 $0$이 아닌 $d$차 동차다항식이다. $[s : t]$를 $[sp + tq]$로 보내는 함수는 $\mathbb{P}^1(k)$에서 $\ell$로의 전단사이고(사영평면의 직선의 (4)의 (i)) $F_{p,q}(s, t) = F(sp + tq)$이므로, $\ell$ 위의 $\mathbf{Z}_{\mathbb{P}}(F)$의 점은 $F_{p,q}$의 영점과 하나씩 짝지어진다. 부정원이 둘인 동차다항식의 영점의 (4)의 (i)에 의해 이런 점은 많아야 $d$개이다. 이것의 대우가 첫 문장이다. $\ell$의 점은 $k$가 유한집합이면 $|k| + 1$개이고 아니면 유한집합이 아니므로(사영평면의 직선의 (4)의 (iii)), $|k| \ge d$이면 $d$개보다 많다. $L \mid F$이면 $\ell \subseteq \mathbf{Z}_{\mathbb{P}}(F)$라는 것은 사영평면의 대수곡선의 (3)이다.

**(4)** $p'$, $q'$으로 바꾸고 $R = [s_1p' + t_1q']$이라 하면, (1)의 (ii)에서 $R = [sp + tq]$, $[s : t] = N[s_1 : t_1]$이다. 부정원이 둘인 동차다항식의 영점의 (3)의 (ii)에 의해 $F_{p,q} \circ N$에서 $[s_1 : t_1]$의 중복도는 $F_{p,q}$에서 $[s : t]$의 중복도와 같다. (i) 그 항목의 (2)와 $F_{p,q}(s, t) = F(sp + tq)$에서 나온다. (ii), (iii) 그 항목의 (4)의 (i)과 (iii)을 (3)의 전단사로 옮긴 것이다. (iv) $p = r$, $q = r'$으로 두면 $R$은 $[1 : 0]$에 해당한다. $F_{r,r'} = \sum_{j=0}^{d} a_jU^{d-j}V^j$라 하면 $U$에 $1$을, $V$에 $T$를 대입한 $\sum_{j=0}^{d} a_jT^j$이 주어진 다항식이다. $V^m \mid F_{r,r'}$인 것과 $T^m \mid \sum_j a_jT^j$인 것은 모두 정확히 $j < m$인 모든 $j$에서 $a_j = 0$일 때이고, $[1 : 0]$의 일차식은 $-V$이다.

**(5)** $R_i$에 해당하는 점의 중복도 $m_i$의 합이 $d - 1$ 이상이면 $0 \le e_i \le m_i$이고 합이 $d - 1$인 $e_i$를 잡을 수 있다($m_1 + \cdots + m_r$에서 앞의 것부터 줄여 간다). 부정원이 둘인 동차다항식의 영점의 (5)를 $F_{p,q}$에 쓰고 (3)의 전단사로 옮긴다.

**(6)** $F_{p,q}$와 $G_{p,q}$는 $0$이 아닌 $d$차 동차다항식이고 그 항목의 (6)의 가정을 만족하므로 $G_{p,q} = cF_{p,q}$이고 $c \ne 0$인 $c$가 있다. $(G - cF)_{p,q} = 0$이므로 (2)를 쓴다.

**(7)** (i) $(FG)_{p,q} = F_{p,q}G_{p,q}$는 $0$이 아니고, 그 항목의 (3)의 (i)을 쓴다. (ii) $M\ell$은 $[Mp]$와 $[Mq]$를 지나고 (1)의 (iii)에 의해 $(F \circ M^{-1})_{Mp,Mq} = F_{p,q}$이며, $MR = [s(Mp) + t(Mq)]$이다. (iii) $L^\iota$는 $1$차 곡선이고 $\iota(P)$, $\iota(Q)$를 지난다(사영평면의 대수곡선의 (7)). 대입 준동형의 (6)을 쓰면 $(F^\iota)_{\iota(p),\iota(q)} = (F_{p,q})^\iota$이다. $F$를 양쪽으로 보내는 두 환 준동형이 상수와 $X$, $Y$, $Z$에서 같은 값을 갖기 때문이다. $\iota$가 단사이므로 이것은 $0$이 아니고, $\iota(R) = [\iota(s)\iota(p) + \iota(t)\iota(q)]$이므로 그 항목의 (3)의 (iii)에서 나온다.
:::

## 예시와 반례

:::example[포물선과 두 직선]
$\mathbb{R}$ 위의 $F = YZ - X^2$과 직선 $y = 0$을 봅시다. $p = (0, 0, 1)$, $q = (1, 0, 0)$이면 $F_{p,q} = 0 \cdot U - V^2 = -V^2$입니다. $[0 : 0 : 1]$에서의 중복도는 $2$이고 이것으로 $d = 2$가 채워집니다. 직선 $x = 0$에서는 $p = (0, 0, 1)$, $q = (0, 1, 0)$으로 $F_{p,q} = UV$이고, 원점 $[0 : 0 : 1]$과 무한원점 $[0 : 1 : 0]$에서 중복도가 $1$씩입니다. 좌표평면만 보면 한 점에서만 만나는 것으로 보입니다.
:::

:::example[셋째 교점은 유리수점]
$\mathbb{Q}$ 위의 $F = Y^2Z - X^3 + 4XZ^2 - 4Z^3$은 $P = [1 : 1 : 1]$과 $Q = [2 : 2 : 1]$을 지납니다. $p = (1, 1, 1)$, $q = (2, 2, 1)$을 넣으면 $X$와 $Y$의 자리에 모두 $A = U + 2V$가, $Z$의 자리에 $B = U + V$가 들어가
$$
\begin{aligned}
F_{p,q} &= A^2B - A^3 + 4AB^2 - 4B^3 \\
&= (A - B)(4B^2 - A^2) \\
&= V(2B - A)(2B + A) \\
&= UV(3U + 4V)
\end{aligned}
$$
입니다. $[1 : 0]$과 $[0 : 1]$이 $P$와 $Q$이고, 나머지 영점 $[4 : -3]$이 셋째 교점 $[4p - 3q] = [-2 : -2 : 1]$입니다. 두 교점이 유리수점이면 셋째도 유리수점이라는 것이 (5)입니다.
:::

:::counterexample[원소가 둘인 체에서 직선의 모든 점을 지나는 곡선]
$\mathbb{Z}_2$ 위의 $F = X^2Y + XY^2$과 직선 $z = 0$을 봅시다. 이 직선의 점은 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[1 : 1 : 0]$이고 모두 $F$ 위에 있습니다. 그러나 $Z \nmid F$입니다. $d = 3$이고 $|k| = 2$이므로 (3)의 둘째 문장의 조건이 깨진 경우입니다.
:::

:::counterexample[실수 위에서 만나지 않는 직선과 곡선]
$\mathbb{R}$ 위의 $F = X^2 + Y^2 - Z^2$과 직선 $x = 2z$에서 $p = (2, 0, 1)$, $q = (0, 1, 0)$이면 $F_{p,q} = 4U^2 + V^2 - U^2 = 3U^2 + V^2$이고 실수인 영점이 없습니다. 복소수로 옮기면 $[1 : i\sqrt{3}]$과 $[1 : -i\sqrt{3}]$이 영점이고, 교점은 $[2 : i\sqrt{3} : 1]$과 $[2 : -i\sqrt{3} : 1]$입니다.
:::

## 확인 질문

:::check[$3$차 곡선이 직선 $\ell$ 위의 서로 다른 네 점을 지나면 곡선의 식에 대해 무엇을 알 수 있습니까?]
$\ell$의 식 $L$이 곡선의 식을 나눕니다. $4 > 3$이므로 (3)의 첫 문장이 바로 쓰이고, 이것은 어느 체에서나 성립합니다. 곡선의 식은 $LG$이고 $G$는 $2$차 동차다항식입니다.
:::

:::check[$\mathbb{Q}$ 위의 곡선 $F = X^3 + Y^3 - 9Z^3$과 직선 $x + y = 3z$는 어디에서 만납니까?]
$[1 : 2 : 1]$과 $[2 : 1 : 1]$이 두 식을 모두 만족합니다. $p = (1, 2, 1)$, $q = (2, 1, 1)$이면 $F_{p,q} = (U + 2V)^3 + (2U + V)^3 - 9(U + V)^3$이고 $U^3$과 $V^3$의 계수는 $0$, $U^2V$의 계수는 $6 + 12 - 27 = -9$, $UV^2$의 계수는 $12 + 6 - 27 = -9$입니다. 따라서 $F_{p,q} = -9UV(U + V)$이고 셋째 교점은 $[1 : -1]$에 해당하는 $[p - q] = [-1 : 1 : 0]$, 곧 무한원점입니다.
:::
