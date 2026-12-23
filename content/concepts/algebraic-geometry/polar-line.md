---
title: 이차곡선이 정하는 극선
title_en: Polar Line with Respect to a Conic
aliases: [극선, 이차곡선에 대한 극선, polar line, polarity]
kind: definition
field: algebraic-geometry
msc: ["51N15", "14N05"]
level: undergrad
summary: 표수가 2 가 아닌 체 위에서 대칭행렬의 계수가 3 인 이차곡선은 점마다 직선 하나를 짝짓는다. 곡선 위의 점의 극선은 그 점의 접선이고, 곡선 밖의 점의 극선은 그 점을 지나는 접선들의 접점을 지난다. 세 점이 한 직선 위에 있는 것은 세 극선이 한 점을 지나는 것과 같다.
requires: [field, characteristic-of-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, homogenization, plane-algebraic-curve, line-and-plane-curve, formal-partial-derivatives, multiplicity-of-a-point-on-a-curve, parametrization-of-a-conic, classification-of-conics]
sources:
  - ref: traves-converse-pascal
    loc: "5절 Further Reading and Exercises, Exercise 16의 3, p.23"
    checked: original
    note: "출처는 3 차원 공간의 비퇴화 내적 하나를 정해 점마다 그 점의 1 차원 부분공간과 직교하는 2 차원 부분공간이 정하는 직선을 짝짓고 'dual line' 이라 부른다. 이 항목의 극선은 그 내적 자리에 이차곡선의 대칭행렬을 넣은 것이다. 진술 (3)의 (i)이 출처의 (a)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 [[characteristic-of-a-ring|표수]]가 $2$가 아니라 하자. $\mathbb{P}^2(k)$와 점의 대표는 [[projective-plane-over-a-field|체 위의 사영평면]], 직선 $\ell_u$, 직선 $PQ$, 전단사 $\delta$는 [[lines-in-the-projective-plane|사영평면의 직선]], 곡선과 "위에 있다"는 [[plane-algebraic-curve|사영평면의 대수곡선]], 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]], 이차곡선은 [[parametrization-of-a-conic|기약 이차곡선의 매개화]], 이차곡선의 대칭행렬과 $\operatorname{rank} A$는 [[classification-of-conics|이차곡선의 분류]]의 것이다.

$C$가 이차곡선이고 $A$가 $C$의 대칭행렬이며 $\operatorname{rank} A = 3$이라 하자. 곧 $A$는 [[invertible-matrix-over-a-field|가역행렬]]이다.

**극선.** 점 $P = [p]$에 대하여 $p \ne 0$이고 $A$가 가역이므로 $Ap \ne 0$이다. 직선 $\ell_{Ap}$를 $\delta_C(P)$로 쓰고 **$C$에 대한 $P$의 극선**(polar line)이라 한다. $A$가 대칭이므로
$$
\delta_C(P) = \{[x] \in \mathbb{P}^2(k) : x^TAp = 0\}
$$
이다. 대표 $p$를 $cp$로 바꾸거나 $C$를 $cC$로 바꾸어도($c \in k$, $c \ne 0$) 같은 직선이다. $\delta_C(P) = \delta(AP)$이고, $C = X^2 + Y^2 + Z^2$이면 $\delta_C = \delta$이다.

다음이 성립한다. $P$, $Q$, $R$은 $\mathbb{P}^2(k)$의 점이다.

1. $\delta_C$는 $\mathbb{P}^2(k)$에서 직선 전체의 집합으로의 전단사이다. 따라서 직선마다 극선이 그 직선인 점이 정확히 하나 있다.
2. $Q$가 $\delta_C(P)$ 위에 있는 것은 정확히 $P$가 $\delta_C(Q)$ 위에 있을 때이다.
3. (점과 직선의 자리 바꾸기)
   - (i) $P \ne Q$이면 $\delta_C(P) \ne \delta_C(Q)$이고, 두 극선의 교점을 $S$라 하면 직선 $PQ$는 $\delta_C(S)$이다.
   - (ii) $P$, $Q$, $R$이 직선 $\delta_C(S)$ 위에 있는 것은 정확히 세 직선 $\delta_C(P)$, $\delta_C(Q)$, $\delta_C(R)$이 점 $S$를 지날 때이다. 따라서 세 점이 한 직선 위에 있는 것은 정확히 세 극선이 모두 지나는 점이 있을 때이다.
4. (곡선 위의 점) $P$가 $C$ 위에 있는 것은 정확히 $P$가 $\delta_C(P)$ 위에 있을 때이다. $P$가 $C$ 위에 있으면 $\delta_C(P)$는 $P$에서 $C$의 접선이다. 거꾸로 $\delta_C(P)$가 $C$ 위의 어떤 점에서 $C$의 접선이면 $P$가 그 점이다.
5. (곡선 밖의 점) $P$가 $C$ 위에 있지 않다고 하자.
   - (i) $T$가 $C$ 위의 점일 때, $T$에서 $C$의 접선이 $P$를 지나는 것은 정확히 $T$가 $\delta_C(P)$ 위에 있을 때이다.
   - (ii) (i)과 같은 점 $T$는 없거나 정확히 둘이다. 둘이고 이것을 $T_1$, $T_2$라 하면 $\delta_C(P)$는 직선 $T_1T_2$이다. $k = \mathbb{C}$이면 언제나 둘이다.
6. (옮기기) $N \in GL_3(k)$이면 $C \circ N$의 대칭행렬의 계수도 $3$이고 $N\delta_{C \circ N}(P) = \delta_C(NP)$이다. $C \circ N$은 [[homogenization|동차화]], $NP$와 $N\ell$은 [[projective-transformation|사영변환]]의 것이다.
:::

:::english
Let $k$ be a field whose characteristic is not $2$. $\mathbb{P}^2(k)$ and representatives of points are those of the entry on the projective plane over a field; the lines $\ell_u$, the line $PQ$ and the bijection $\delta$ are those of the entry on lines in the projective plane; curves and "lie on" are those of the entry on algebraic curves in the projective plane; tangent lines are those of the entry on the multiplicity of a point on a curve; conics are those of the entry on the parametrization of an irreducible conic; the symmetric matrix of a conic and $\operatorname{rank} A$ are those of the entry on the classification of conics.

Let $C$ be a conic with symmetric matrix $A$ and suppose $\operatorname{rank} A = 3$, that is, that $A$ is invertible.

**Polar line.** For a point $P = [p]$ we have $p \ne 0$, and $A$ is invertible, so $Ap \ne 0$. We write $\delta_C(P)$ for the line $\ell_{Ap}$ and call it the **polar line of $P$ with respect to $C$**. Since $A$ is symmetric,
$$
\delta_C(P) = \{[x] \in \mathbb{P}^2(k) : x^TAp = 0\}.
$$
Replacing the representative $p$ by $cp$ or $C$ by $cC$ ($c \in k$, $c \ne 0$) gives the same line. We have $\delta_C(P) = \delta(AP)$, and if $C = X^2 + Y^2 + Z^2$, then $\delta_C = \delta$.

The following hold. $P$, $Q$, $R$ are points of $\mathbb{P}^2(k)$.

1. $\delta_C$ is a bijection from $\mathbb{P}^2(k)$ to the set of all lines. Hence for every line there is exactly one point whose polar line is that line.
2. $Q$ lies on $\delta_C(P)$ exactly when $P$ lies on $\delta_C(Q)$.
3. (Exchanging points and lines)
   - (i) If $P \ne Q$, then $\delta_C(P) \ne \delta_C(Q)$, and, calling the intersection point of the two polar lines $S$, the line $PQ$ is $\delta_C(S)$.
   - (ii) $P$, $Q$, $R$ lie on the line $\delta_C(S)$ exactly when the three lines $\delta_C(P)$, $\delta_C(Q)$, $\delta_C(R)$ pass through the point $S$. Hence three points lie on one line exactly when there is a point through which all three polar lines pass.
4. (Points on the curve) $P$ lies on $C$ exactly when $P$ lies on $\delta_C(P)$. If $P$ lies on $C$, then $\delta_C(P)$ is the tangent line of $C$ at $P$. Conversely, if $\delta_C(P)$ is the tangent line of $C$ at some point on $C$, then $P$ is that point.
5. (Points off the curve) Suppose that $P$ does not lie on $C$.
   - (i) For a point $T$ on $C$, the tangent line of $C$ at $T$ passes through $P$ exactly when $T$ lies on $\delta_C(P)$.
   - (ii) There are either no points $T$ as in (i) or exactly two. If there are two, $T_1$ and $T_2$, then $\delta_C(P)$ is the line $T_1T_2$. If $k = \mathbb{C}$, there are always two.
6. (Moving) If $N \in GL_3(k)$, then the symmetric matrix of $C \circ N$ also has rank $3$ and $N\delta_{C \circ N}(P) = \delta_C(NP)$. Here $C \circ N$ is that of the entry on homogenization, and $NP$ and $N\ell$ are those of the entry on projective transformations.
:::

## 직관

원 밖의 점 $P$에서 원에 접선을 두 개 그으면 접점이 둘 생기고, 두 접점을 이으면 직선이 하나 나옵니다. 이 직선이 $P$의 극선입니다. $P$가 원에 가까워지면 두 접점도 서로 가까워지고, $P$가 원 위에 놓이면 극선은 그 점의 접선이 됩니다. $P$가 원 안에 있으면 실수 위에서는 접선을 그을 수 없지만, $x^TAp = 0$이라는 식은 그대로 뜻이 있어 극선을 정합니다.

극선의 식은 곡선의 식을 '반만 대입한' 것입니다. $x^TAx$에서 한쪽 $x$만 $p$로 바꾸면 $x^TAp$가 되고, 이것은 $x$의 일차식입니다. $A$가 대칭이라 $x$와 $p$의 자리를 바꾸어도 값이 같으므로 (2)가 나옵니다.

$\operatorname{rank} A = 3$이라는 가정은 정의의 첫 줄에서 쓰입니다. $\operatorname{rank} A < 3$이면 $Ap = 0$인 점, 곧 특이점에서는 극선이 정해지지 않습니다. 표수가 $2$가 아니라는 가정은 곡선을 대칭행렬로 나타내는 데에 쓰입니다.

## 증명

:::idea
$\delta_C$는 가역행렬 $A$가 정하는 사영변환 뒤에 쌍대의 전단사 $\delta$를 붙인 것이다. (1)–(3)은 $\delta$의 성질에서, (4)는 $2Ap$가 편도함수의 값이라는 것에서, (5)는 (2)와 (4)에서 나온다.
:::

:::hint
$T$가 $C$ 위의 점이면 $T$에서의 접선은 $\delta_C(T)$입니다. 이 직선이 $P$를 지난다는 말을 (2)로 바꾸어 보십시오.
:::

:::proof
$x^TAp = \sum_{i=1}^{3} x_i(Ap)_i$이므로 정의의 두 표현은 같은 직선이다. $A(cp) = c(Ap)$이고 $cC$의 대칭행렬은 $cA$이므로 사영평면의 직선의 (1)의 (i)에 의해 직선은 $p$와 $C$의 상수배에 무관하다.

**(1)의 증명.** [[projective-transformation|사영변환]]의 (1)에 의해 $P$를 $AP$로 보내는 함수는 전단사이고, 사영평면의 직선의 (6)에 의해 $\delta$도 전단사이다. $\delta_C$는 둘의 합성이다.

**(2)의 증명.** $P = [p]$, $Q = [q]$라 하자. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (5)에 의해 $q^TAp = (q^TAp)^T = p^TA^Tq = p^TAq$이다.

**(3)의 증명.** (ii): (2)에 의해 $P$가 $\delta_C(S)$ 위에 있는 것은 $S$가 $\delta_C(P)$ 위에 있는 것이고, $Q$와 $R$도 같다. 이것이 첫 문장이다. (1)에 의해 모든 직선은 $\delta_C(S)$의 꼴이므로 둘째 문장이 나온다. (i): $P \ne Q$이면 (1)에 의해 두 극선은 다르고 교점 $S$가 있다. (2)에 의해 $P$와 $Q$는 $\delta_C(S)$ 위에 있으므로 직선 $PQ$는 $\delta_C(S)$이다.

**(4)의 증명.** 이차곡선의 분류의 (1)의 (ii)에 의해 $C(p) = q_A(p) = p^TAp$이므로 첫 문장이 나온다. $P$가 $C$ 위에 있다고 하자. $\operatorname{rank} A = 3$이므로 이차곡선의 분류의 (3)에 의해 $P$는 단순점이다. [[formal-partial-derivatives|형식적 편도함수]]의 (1)과 (2)에 의해 $C$의 세 편도함수의 $p$에서의 값은 $2Ap$의 성분이므로, 점에서 곡선의 중복도의 (6)의 (i)에 의해 $P$에서 $C$의 접선은 $\ell_{2Ap} = \ell_{Ap} = \delta_C(P)$ 하나이다. 거꾸로 $\delta_C(P)$가 $C$ 위의 점 $T$에서 $C$의 접선이면 $\delta_C(P) = \delta_C(T)$이고, (1)에 의해 $P = T$이다.

**(5)의 증명.** (i): (4)에 의해 $T$에서의 접선은 $\delta_C(T)$이고, (2)를 쓴다. (ii): $\delta_C(P)$ 위에 있는 $C$의 점이 있다고 하고 하나를 $T_1$이라 하자. 이차곡선의 분류의 (3)에 의해 $C$는 기약이고 매개화되므로, 기약 이차곡선의 매개화의 (3)의 (iii)에 의해 $T_1$을 지나는 직선 $\delta_C(P)$는 $T_1$에서의 접선이거나 $C$와 정확히 두 점에서 만난다. 접선이면 (4)에 의해 $P = T_1$이 $C$ 위에 있어 가정과 어긋난다. 따라서 정확히 두 점이고, $\delta_C(P)$는 두 점을 지나는 직선이다. $k = \mathbb{C}$일 때, $C$는 기약이고 차수가 $2$이므로 $\delta_C(P)$의 식은 $C$를 나누지 않는다. [[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 (iii)에 의해 이 직선 위의 점에서의 $C$의 중복도의 합은 $2$이므로, 직선 위에 $C$의 점이 있다.

**(6)의 증명.** 이차곡선의 분류의 (1)의 (iii)에 의해 $C \circ N$의 대칭행렬은 $N^TAN$이고 그 계수는 $3$이다. 따라서 $\delta_{C \circ N}(P) = \ell_{N^TANp}$이다. 사영변환의 (3)의 (i)에 의해
$$
\begin{aligned}
N\ell_{N^TANp} &= \ell_{(N^{-1})^TN^TANp} \\
&= \ell_{A(Np)}
\end{aligned}
$$
이고, 이것이 $\delta_C(NP)$이다.
:::

## 예시와 반례

:::example[단위원에 대한 극선]
$\mathbb{R}$ 위에서 $C = X^2 + Y^2 - Z^2$이면 $A$의 대각 성분은 $1, 1, -1$이고, 점 $(a, b)$의 극선은 $ax + by = 1$입니다($(a, b) \ne (0, 0)$).

- $P = (2, 0)$의 극선은 $x = \tfrac{1}{2}$이고, 원과 $(\tfrac{1}{2}, \pm\tfrac{\sqrt{3}}{2})$에서 만납니다. 이 두 점에서의 접선 $x \pm \sqrt{3}\,y = 2$는 모두 $(2, 0)$을 지납니다.
- $P = (\tfrac{1}{2}, 0)$의 극선은 $x = 2$이고 원과 만나지 않습니다. 원 안의 이 점을 지나는 접선은 없습니다.
- 중심 $[0 : 0 : 1]$의 극선은 $Z = 0$, 곧 무한원직선입니다.
:::

:::example[원소가 홀수 개인 체에서 점의 개수 세기]
$k$가 원소가 $q$개인 유한집합이고 $q$가 홀수라 합시다. $C$ 위의 점은 $q + 1$개입니다. $C$ 위의 서로 다른 두 점마다 두 접선의 교점을 짝지으면, 한 점에서의 접선 위에 있는 $C$의 점은 그 점뿐이므로(기약 이차곡선의 매개화의 (3)의 (iii)) 교점은 $C$ 밖에 있고 (5)의 (ii)에 의해 교점의 극선이 두 점을 정하므로 서로 다른 짝은 서로 다른 교점을 줍니다. 따라서 접선이 두 개 지나는 $C$ 밖의 점은 $\tfrac{1}{2}q(q + 1)$개입니다. 전체 $q^2 + q + 1$개에서 빼면 접선이 하나도 지나지 않는 점은
$$
\begin{aligned}
&q^2 + q + 1 - (q + 1) - \tfrac{1}{2}q(q + 1) \\
&\ = \tfrac{1}{2}q(q - 1)
\end{aligned}
$$
개입니다. $q = 3$이면 차례로 $4$, $6$, $3$개입니다.
:::

:::counterexample[대칭행렬의 계수가 2 인 두 직선 XY]
$C = XY$의 대칭행렬 $A$는 $a_{1,2} = a_{2,1} = \tfrac{1}{2}$이고 나머지 성분이 $0$이어서 $\operatorname{rank} A = 2$입니다. $p = (x, y, z)$이면 $Ap = \tfrac{1}{2}(y, x, 0)$입니다. $[0 : 0 : 1]$에서는 $Ap = 0$이라 직선이 정해지지 않습니다. 다른 점에서는 $z$가 식에 나오지 않으므로 $[1 : 1 : 0]$과 $[1 : 1 : 1]$처럼 다른 두 점이 같은 직선 $x + y = 0$을 줍니다. (1)이 깨집니다.
:::

## 확인 질문

:::check[$Q$가 $C$ 밖의 점 $P$의 극선 위를 움직이면 $Q$의 극선은 어떻게 움직입니까?]
언제나 $P$를 지납니다. (2)에 의해 $Q$가 $\delta_C(P)$ 위에 있으면 $P$는 $\delta_C(Q)$ 위에 있습니다. 또 $P$를 지나는 직선은 모두 이렇게 얻어집니다. 직선이 $\delta_C(Q)$이고 $P$를 지나면 (2)에 의해 $Q$가 $\delta_C(P)$ 위에 있기 때문입니다.
:::

:::check[$\delta_C$로 점과 직선을 짝짓는 방법은 $C$를 바꾸면 달라집니까?]
달라집니다. $X^2 + Y^2 + Z^2$에 대한 $[1 : 0 : 1]$의 극선은 $x + z = 0$이고, $X^2 + Y^2 - Z^2$에 대한 극선은 $x - z = 0$입니다. 뒤의 곡선 위에는 $[1 : 0 : 1]$이 있으므로 이 직선은 그 점에서의 접선입니다. 두 이차곡선 $C$, $C'$의 $\delta_C$와 $\delta_{C'}$이 같으면 두 대칭행렬이 정하는 사영변환이 같으므로, 사영변환의 (2)에 의해 두 행렬은 서로 상수배이고 $C$와 $C'$은 같은 곡선입니다.
:::
