---
title: 직선의 세 가지 식
title_en: Three Equations of a Line in the Plane
aliases: [직선의 방향, 직선의 방정식, 방향수, dn(ℓ), 두 직선의 교점, ax + by = k, direction of a line, equation of a line, intersection of two lines]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "평면의 직선을 점과 방향, 행렬식 꼴의 식 crs(d, Z − A) = 0, 내적 꼴의 식 dot(n, Z) = k 의 세 가지로 적고 서로 옮긴다. 두 직선은 방향이 다르면 정확히 한 점에서 만나고, 방향이 같으면 같은 직선이거나 만나지 않는다. 직선의 방향은 절댓값이 1 인 복소수 d/d̄ 하나로도 나타난다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, lines-and-circles-through-points, unit-circle-parametrization, plane-dot-and-cross, segments-and-rays-in-the-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "2 Axioms, A The axioms, Axiom II, p.19, B Lines and half-lines, 2.2 Proposition, p.20; 7 Parallel lines, E The method of coordinates, 7.26 Exercise, p.56"
    checked: original
    note: "공리 II 는 서로 다른 두 점을 지나는 직선이 하나뿐이라고 하고, 2.2 는 여기서 서로 다른 두 직선이 많아야 한 점에서 만난다는 것을 얻는다. 이 항목은 직선을 식으로 정의했으므로 공리 II 에 해당하는 말을 (1)에서 증명한다. 7.26 은 좌표평면의 직선을 a·x + b·y = c(a ≠ 0 이거나 b ≠ 0)의 해 전체, 또는 (a·t + c, b·t + d) 꼴의 점 전체로 정의할 수 있음을 보이라는 연습문제이고, (3)과 (1)의 내용이다."
  - ref: planetmath-geometry
    loc: "slope, 51N20-Slope.tex:36–47; analytic geometry, 51N20-AnalyticGeometry.tex:63–65"
    checked: original
    note: "세로가 아닌 직선의 기울기를 (y₂ − y₁)/(x₂ − x₁)로 정의하고, 세로가 아닌 두 직선은 기울기가 같을 때 평행하다고 적는다. (5)의 방향수는 세로인 직선에서도 정해지는 수로 같은 구실을 한다. 뒤의 항목은 두 점 (5, 0), (0, 8)을 지나는 직선의 식 x/5 + y/8 = 1 을 예로 든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 직선 $AB$, 선분은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 직선은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이고, $\mathbb{T}$는 절댓값이 $1$인 복소수 전체의 집합이다([[unit-circle-parametrization|원 𝕋 의 매개화]]). 직선은 $\ell$, $\ell'$으로 쓴다.

**방향.** $\ell$이 직선이고 $d$가 $0$이 아닌 복소수라 하자. $\ell$의 서로 다른 두 점 $P$, $Q$와 실수 $c$가 있어 $d = c(Q - P)$이면 $d$를 $\ell$의 **방향**(direction)이라 한다.

다음이 성립한다. $\ell$, $\ell'$은 직선, $A$, $A'$, $Z$는 평면의 점이고, $d$, $d'$은 $0$이 아닌 복소수이다.

1. (점과 방향)
   - (i) 서로 다른 두 점을 지나는 직선은 정확히 하나이다. 곧 $\ell$이 서로 다른 두 점 $P$, $Q$를 지나면 $\ell$은 직선 $PQ$이고, 특히 선분 $PQ$와 반직선 $PQ$는 $\ell$에 포함된다.
   - (ii) $d$가 $\ell$의 방향이면, $\ell$의 방향은 $cd$ ($c$는 $0$이 아닌 실수) 꼴의 수 전체이다.
   - (iii) $A$를 지나고 $d$를 방향으로 갖는 직선은 정확히 하나이고, 그것은 $\{A + td : t \in \mathbb{R}\}$이다.
2. (**행렬식 꼴의 식**) $A$를 지나고 $d$를 방향으로 갖는 직선은
   $$
   \{Z \in \mathbb{C} : \operatorname{crs}(d, Z - A) = 0\}
   $$
   이다. 특히 $A \ne B$이면 점 $Z$가 직선 $AB$ 위에 있는 것은 정확히 $\operatorname{crs}(B - A, Z - A) = 0$일 때이다.
3. (**내적 꼴의 식**) $n$이 $0$이 아닌 복소수이고 $k$가 실수이면 $\{Z \in \mathbb{C} : \operatorname{dot}(n, Z) = k\}$는 $in$을 방향으로 갖는 직선이다. 모든 직선은 이 꼴이다. $(n, k)$와 $(n', k')$이 같은 직선을 주는 것은 정확히 $n' = cn$이고 $k' = ck$인 $0$이 아닌 실수 $c$가 있을 때이다. 좌표로 쓰면, 실수 $a$, $b$, $k$에서 $a \ne 0$이거나 $b \ne 0$일 때 $ax + by = k$인 점 $x + yi$ ($x$, $y$는 실수) 전체는 직선이고, 이때 $n = a + bi$이다.
4. (**두 직선**) $\ell$이 $A$를 지나고 방향이 $d$, $\ell'$이 $A'$을 지나고 방향이 $d'$이라 하자.
   - (i) $\operatorname{crs}(d, d') \ne 0$이면 $\ell$과 $\ell'$은 정확히 한 점에서 만나고, 그 점은
     $$
     \begin{gathered}
     A + td, \\
     t = \frac{\operatorname{crs}(d', A' - A)}{\operatorname{crs}(d', d)}
     \end{gathered}
     $$
     이다.
   - (ii) $\operatorname{crs}(d, d') = 0$이면 두 직선의 방향 전체는 서로 같고, $\ell = \ell'$이거나 $\ell$과 $\ell'$은 만나지 않는다.

   따라서 서로 다른 두 직선은 많아야 한 점에서 만난다.
5. (**방향수**) $d$가 $\ell$의 방향일 때
   $$
   \operatorname{dn}(\ell) = \frac{d}{\overline{d}}
   $$
   로 두고 $\ell$의 **방향수**라 한다. 이 값은 $d$를 어떻게 잡아도 같고 $\mathbb{T}$의 원소이다. 또 다음이 성립한다.
   - (i) $\operatorname{dn}(\ell) = \operatorname{dn}(\ell')$인 것은 정확히 $\operatorname{crs}(d, d') = 0$일 때이다. 여기서 $d'$은 $\ell'$의 방향이다.
   - (ii) $\ell$이 $A$를 지나면, $Z$가 $\ell$ 위에 있는 것은 정확히 $Z - A = \operatorname{dn}(\ell)\,\overline{(Z - A)}$일 때이다.
:::

:::english
Points of the plane, the line $AB$ and segments are as in "Segments and Rays in the Plane", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", lines as in "Lines and Circles Through Two Points", and $\mathbb{T}$ is the set of all complex numbers of modulus $1$ ("Parametrizing the Circle 𝕋"). Lines are written $\ell$, $\ell'$.

**Direction.** Let $\ell$ be a line and $d$ a nonzero complex number. If there are distinct points $P$, $Q$ of $\ell$ and a real number $c$ with $d = c(Q - P)$, then $d$ is called a **direction** of $\ell$.

The following hold, where $\ell$, $\ell'$ are lines, $A$, $A'$, $Z$ are points of the plane and $d$, $d'$ are nonzero complex numbers.

1. (Point and direction)
   - (i) There is exactly one line through two distinct points. That is, if $\ell$ passes through distinct points $P$, $Q$, then $\ell$ is the line $PQ$; in particular the segment $PQ$ and the ray $PQ$ are contained in $\ell$.
   - (ii) If $d$ is a direction of $\ell$, the directions of $\ell$ are exactly the numbers $cd$ with $c$ a nonzero real number.
   - (iii) There is exactly one line through $A$ having $d$ as a direction, namely $\{A + td : t \in \mathbb{R}\}$.
2. (**Equation in cross form**) The line through $A$ with direction $d$ is
   $$
   \{Z \in \mathbb{C} : \operatorname{crs}(d, Z - A) = 0\}.
   $$
   In particular, if $A \ne B$, a point $Z$ is on the line $AB$ exactly when $\operatorname{crs}(B - A, Z - A) = 0$.
3. (**Equation in dot form**) If $n$ is a nonzero complex number and $k$ is a real number, then $\{Z \in \mathbb{C} : \operatorname{dot}(n, Z) = k\}$ is a line having $in$ as a direction. Every line is of this form. The pairs $(n, k)$ and $(n', k')$ give the same line exactly when there is a nonzero real number $c$ with $n' = cn$ and $k' = ck$. In coordinates, for real numbers $a$, $b$, $k$ with $a \ne 0$ or $b \ne 0$, the set of all points $x + yi$ ($x$, $y$ real) with $ax + by = k$ is a line, and here $n = a + bi$.
4. (**Two lines**) Let $\ell$ pass through $A$ with direction $d$, and $\ell'$ through $A'$ with direction $d'$.
   - (i) If $\operatorname{crs}(d, d') \ne 0$, then $\ell$ and $\ell'$ meet in exactly one point, namely
     $$
     \begin{gathered}
     A + td, \\
     t = \frac{\operatorname{crs}(d', A' - A)}{\operatorname{crs}(d', d)}.
     \end{gathered}
     $$
   - (ii) If $\operatorname{crs}(d, d') = 0$, the two lines have the same set of directions, and either $\ell = \ell'$ or $\ell$ and $\ell'$ do not meet.

   Hence two different lines meet in at most one point.
5. (**Direction number**) For a direction $d$ of $\ell$ put
   $$
   \operatorname{dn}(\ell) = \frac{d}{\overline{d}}
   $$
   and call it the **direction number** of $\ell$. The value does not depend on the choice of $d$, and it is an element of $\mathbb{T}$. Moreover the following hold.
   - (i) $\operatorname{dn}(\ell) = \operatorname{dn}(\ell')$ exactly when $\operatorname{crs}(d, d') = 0$. Here $d'$ is a direction of $\ell'$.
   - (ii) If $\ell$ passes through $A$, then $Z$ is on $\ell$ exactly when $Z - A = \operatorname{dn}(\ell)\,\overline{(Z - A)}$.
:::

## 직관

직선 하나를 적는 길은 여럿입니다. 한 점 $A$에서 화살표 $d$를 따라 앞뒤로 끝없이 간다고 적을 수도 있고((1)), 학교에서처럼 $ax + by = k$라는 식으로 적을 수도 있습니다((3)). 앞의 꼴은 직선 위의 점을 만들어 낼 때 편하고, 뒤의 꼴은 주어진 점이 직선 위에 있는지 확인할 때 편합니다. (2)는 둘 사이를 잇습니다. 점 $Z$가 직선 위에 있다는 것은 $A$에서 $Z$로 가는 화살표가 $d$의 실수배라는 뜻이고, 그것을 $\operatorname{crs} = 0$으로 적은 것입니다.

(3)의 $n$은 직선과 직각인 방향의 화살표입니다. $\operatorname{dot}(n, Z)$는 $n$ 방향으로 얼마나 나아갔는지를 재므로, 그 값이 일정한 점들은 $n$과 직각인 방향으로 늘어섭니다.

두 직선이 만나는지는 방향만 보면 거의 정해집니다. 방향이 다르면 반드시 한 번 만나고, 방향이 같으면 겹치거나 전혀 만나지 않습니다.

방향수 $d/\overline{d}$는 조금 낯선 수입니다. 직선의 방향 $d$는 $2d$나 $-d$로 바꾸어도 되므로 $d$ 자체는 직선마다 하나로 정해지지 않습니다. $d$를 $\overline{d}$로 나누면 길이와 부호가 함께 사라지고 직선만으로 정해지는 수가 남습니다. 기울기와 같은 구실을 하지만, 기울기와 달리 세로로 선 직선에서도 정해집니다.

## 증명

:::idea
직선 위의 두 점의 차는 모두 한 복소수의 실수배이다. 여기서 (1)이 나온다. 나머지는 "실수배이다"를 $\operatorname{crs} = 0$으로, "$i$를 곱한 것의 실수배이다"를 $\operatorname{dot} = 0$으로 바꾸는 일이다.
:::

:::hint[(3)]
$\operatorname{dot}(n, A) = k$인 점 $A$를 하나 찾으면, 식은 $\operatorname{dot}(n, Z - A) = 0$이 된다.
:::

:::hint[(4)]
$A + td$를 $\ell'$의 식 $\operatorname{crs}(d', Z - A') = 0$에 넣으면 $t$의 일차방정식이 된다.
:::

:::proof
아래에서 "꼴 (5)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 번호이다.

**1의 증명.** (i) $\ell$이 직선 $AB$이고 $P \ne Q$가 그 위의 점이라 하자. $v = B - A$로 두면 $P = A + pv$, $Q = A + qv$인 서로 다른 실수 $p$, $q$가 있고 $Q - P = (q - p)v$이다. 그러면
$$
\begin{aligned}
&P + r(Q - P) \\
&\quad = A + \bigl(p + r(q - p)\bigr)v
\end{aligned}
$$
이다. $q - p \ne 0$이므로 $r$이 실수 전체를 지나면 $p + r(q - p)$도 실수 전체를 지난다. 따라서 직선 $PQ$와 $\ell$은 같은 집합이다. 선분 $PQ$와 반직선 $PQ$는 직선 $PQ$의 부분집합이다.

(ii) (i)의 계산에서 $\ell$의 서로 다른 두 점의 차는 모두 $v$의 $0$이 아닌 실수배이다. 그러므로 $\ell$의 방향은 모두 $v$의 $0$이 아닌 실수배이고, 거꾸로 $c \ne 0$이 실수이면 $cv = c(B - A)$는 $\ell$의 방향이다. $d = c_0v$, $c_0 \ne 0$이면 $v$의 $0$이 아닌 실수배 전체와 $d$의 $0$이 아닌 실수배 전체는 같다.

(iii) $A \ne A + d$이고 두 점을 지나는 직선은 $\{A + td : t \in \mathbb{R}\}$이다. 이 직선은 $A$를 지나고 $d = (A + d) - A$를 방향으로 갖는다. $\ell$이 $A$를 지나고 $d$를 방향으로 갖는다고 하자. $\ell$에는 $A$와 다른 점 $Q$가 있고, (ii)에 의해 $d = c(Q - A)$인 실수 $c \ne 0$이 있다. $A + d = A + c(Q - A)$는 (i)에 의해 $\ell$ 위에 있다. 따라서 $\ell$은 서로 다른 두 점 $A$, $A + d$를 지나고, (i)에 의해 앞의 직선과 같다.

**2의 증명.** 꼴 (5)의 (i)에 의해 $\operatorname{crs}(d, Z - A) = 0$인 것은 정확히 $Z - A = td$인 실수 $t$가 있을 때이다. (1)의 (iii)을 쓴다. $B - A$는 직선 $AB$의 방향이므로 뒤의 문장이 나온다.

**3의 증명.** $A = (k/|n|^2)n$으로 두면 꼴 (2)에 의해 $\operatorname{dot}(n, A) = k$이다. 따라서 $\operatorname{dot}(n, Z) = k$는 $\operatorname{dot}(n, Z - A) = 0$과 같고, 꼴 (5)의 (ii)에 의해 이것은 $Z - A = t \cdot in$인 실수 $t$가 있다는 것과 같다. (1)의 (iii)에 의해 이런 점 전체는 $A$를 지나고 $in$을 방향으로 갖는 직선이다.

거꾸로 $\ell$이 $A$를 지나고 방향이 $d$인 직선이라 하자. $n = -id$로 두면 $n \ne 0$이고 $in = d$이다. $k = \operatorname{dot}(n, A)$로 두면 $\{Z : \operatorname{dot}(n, Z) = k\}$는 $A$를 지나고 $d$를 방향으로 갖는 직선이므로 $\ell$이다.

$n' = cn$, $k' = ck$이고 $c \ne 0$이면 두 식은 같은 점들이 만족한다. 거꾸로 $(n, k)$와 $(n', k')$이 같은 직선을 준다고 하자. $in$과 $in'$은 모두 그 직선의 방향이므로 (1)의 (ii)에 의해 $n' = cn$인 실수 $c \ne 0$이 있다. 직선 위의 점 $A$를 잡으면 $k' = \operatorname{dot}(cn, A) = ck$이다.

$n = a + bi$이면 꼴 (1)에 의해 $\operatorname{dot}(n, x + yi) = ax + by$이고, $n \ne 0$인 것은 $a \ne 0$이거나 $b \ne 0$인 것과 같다.

**4의 증명.** $\ell$의 점은 $A + td$이다. 이 점이 $\ell'$ 위에 있는 것은 (2)에 의해
$$
\begin{aligned}
0 &= \operatorname{crs}(d', A + td - A') \\
&= t\operatorname{crs}(d', d) \\
&\qquad - \operatorname{crs}(d', A' - A)
\end{aligned}
$$
인 것과 같다. (i) $\operatorname{crs}(d', d) = -\operatorname{crs}(d, d') \ne 0$이면 이런 $t$는 진술의 값 하나뿐이다. (ii) $\operatorname{crs}(d, d') = 0$이면 $d' = cd$인 실수 $c$가 있고, $d' \ne 0$이므로 $c \ne 0$이다. (1)의 (ii)에 의해 두 직선의 방향 전체는 같다. 두 직선이 점 $P$에서 만나면 둘 다 $P$를 지나고 $d$를 방향으로 갖는 직선이므로 (1)의 (iii)에 의해 같다. 끝 문장은 (i)과 (ii)를 합친 것이다.

**5의 증명.** $d \ne 0$이므로 $\overline{d} \ne 0$이다. 실수 $c \ne 0$에 대하여 $\overline{cd} = c\,\overline{d}$이므로 $cd/\overline{cd} = d/\overline{d}$이고, (1)의 (ii)에 의해 값은 $d$를 어떻게 잡아도 같다. $|\overline{d}| = |d|$이므로 $|d/\overline{d}| = 1$이다.

(i) $d/\overline{d} = d'/\overline{d'}$인 것은 $d\,\overline{d'} = \overline{d}\,d'$인 것과 같다. 왼쪽은 오른쪽의 켤레이므로, 이것은 $\overline{d}d'$의 허수부가 $0$이라는 것, 곧 $\operatorname{crs}(d, d') = 0$과 같다.

(ii) $w = Z - A$라 하자. $w = (d/\overline{d})\,\overline{w}$인 것은 $\overline{d}w = d\,\overline{w}$인 것과 같고, 오른쪽은 왼쪽의 켤레이므로 이것은 $\operatorname{crs}(d, w) = 0$과 같다. (2)를 쓴다.
:::

## 예시와 반례

:::example[세 점 0, 14, 5 + 12i 를 지나는 세 직선]
$A = 0$, $B = 14$, $C = 5 + 12i$라 하고 $Z = x + yi$라 합시다. (2)에 의해 세 직선의 식은
$$
\begin{aligned}
AB &: \operatorname{crs}(14, Z) = 14y = 0, \\
AC &: \operatorname{crs}(5 + 12i, Z) \\
&\quad = 5y - 12x = 0, \\
BC &: \operatorname{crs}(-9 + 12i, Z - 14) \\
&\quad = -9y - 12(x - 14) = 0
\end{aligned}
$$
입니다. 정리하면 $y = 0$, $12x - 5y = 0$, $4x + 3y = 56$입니다. 마지막 식은 (3)의 꼴이고 $n = 4 + 3i$, $k = 56$입니다. $in = -3 + 4i$는 $C - B = -9 + 12i$의 $\tfrac{1}{3}$배이므로 방향이 맞습니다.
:::

:::example[두 직선의 교점]
$C = 5 + 12i$를 지나고 방향이 $i$인 직선 $\ell$과, $0$을 지나고 방향이 $3 + 4i$인 직선 $\ell'$이 만나는 점을 (4)로 구해 봅시다. $d = i$, $d' = 3 + 4i$, $A' - A = -5 - 12i$이고
$$
\begin{aligned}
\operatorname{crs}(d', A' - A) &= -36 + 20 = -16, \\
\operatorname{crs}(d', d) &= 3 - 0 = 3
\end{aligned}
$$
이므로 $t = -\tfrac{16}{3}$이고 교점은 $5 + 12i - \tfrac{16}{3}i = 5 + \tfrac{20}{3}i$입니다. 이 점은 $\tfrac{5}{3}(3 + 4i)$이므로 $\ell'$ 위에도 있습니다.
:::

:::example[방향수]
가로 직선의 방향은 $1$이므로 방향수는 $1$입니다. 세로 직선의 방향은 $i$이므로 방향수는 $i/(-i) = -1$입니다. 방향이 $1 + i$인 직선의 방향수는 $(1 + i)/(1 - i) = i$이고, 방향이 $5 + 12i$인 직선의 방향수는 $(5 + 12i)^2/169 = (-119 + 120i)/169$입니다.
:::

:::counterexample[직선의 방향 14 와 −14]
직선에는 앞뒤가 없습니다. $14$와 $-14$는 모두 직선 $AB$($A = 0$, $B = 14$)의 방향입니다. 그래서 "두 직선의 방향이 같다"는 것은 한 직선의 방향 $d$와 다른 직선의 방향 $d'$이 같은 복소수라는 뜻이 아니라 $d'$이 $d$의 $0$이 아닌 실수배라는 뜻이고, (4)의 (ii)는 이것을 방향 전체가 같다고 적었습니다. 반직선은 다릅니다. $0$에서 시작해 $14$를 지나는 반직선과 $-14$를 지나는 반직선은 서로 다른 집합입니다.
:::

:::counterexample[a 와 b 가 모두 0 인 식]
$0x + 0y = k$를 만족하는 점 전체는 $k = 0$이면 평면 전체이고 $k \ne 0$이면 공집합입니다. 어느 쪽도 직선이 아니므로 (3)에는 $n \ne 0$이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$4x + 3y = 56$과 $8x + 6y = 100$이 정하는 두 직선은 만나는가?]
만나지 않습니다. $n = 4 + 3i$, $n' = 8 + 6i = 2n$이므로 두 직선의 방향은 같습니다. 그런데 $k' = 100 \ne 2 \cdot 56$이므로 (3)에 의해 같은 직선이 아니고, (4)의 (ii)에 의해 만나지 않습니다.
:::

:::check[두 직선의 방향수가 같고 두 직선이 한 점에서 만나면 어떻게 되는가?]
두 직선은 같습니다. (5)의 (i)에 의해 $\operatorname{crs}(d, d') = 0$이고, (4)의 (ii)에 의해 같거나 만나지 않는데 만나는 점이 있기 때문입니다.
:::
