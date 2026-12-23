---
title: 교점의 중복도 계산
title_en: Computing Intersection Multiplicities
aliases: [교점의 중복도의 예, 두 곡선의 교점의 중복도 계산, examples of intersection multiplicities]
kind: proposition
field: algebraic-geometry
msc: ["14H50", "14H20"]
level: undergrad
summary: 포물선과 접선, 마디점과 첨점을 지나는 직선, 두 삼차곡선, 원과 포물선, 중심이 같은 두 원, 잎이 셋인 곡선과 넷인 곡선의 교점의 중복도를 차원을 세지 않고 규칙만으로 구한다. 모든 자연수가 교점의 중복도로 나타난다.
requires: [field, intersection-multiplicity, properties-of-intersection-multiplicity, line-and-plane-curve, multiplicity-of-a-point-on-a-curve, intersection-multiplicity-lower-bound]
proof: full
sources:
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "1절 Introduction, p.1; 3.4절 Examples, p.7–8, Example 1"
    checked: original
    note: "출처는 (3)의 두 삼차곡선 y²z = x³ 과 y²z = x²(x + z) 의 교점을 유클리드 호제법으로 구해 [0 : 0 : 1] 에서 4, [0 : 1 : 0] 에서 5 를 얻고 합이 3 × 3 임을 확인한다. (3)은 이 두 값을 교점의 중복도의 성질로 다시 구한다. p.1 은 포물선 y = x² 이 x축과 중복도 2 로 만난다고 적는다. (1)의 e = 2 인 경우이다."
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, Theorem 6 (Bézout's Theorem) 다음의 문단, p.9"
    checked: original
    note: "출처는 포물선 yz = x² 과 직선 y = 0 이 [0 : 0 : 1] 에서 두 번 만난다고 하고, 중심이 같은 두 원 x² + y² − z² = 0 과 x² + y² − 4z² 이 두 점에서 중복도 2 로 만나는 것을 독자에게 확인하게 한다. (1)의 e = 2 인 경우와 (5)의 a = 1, b = 4 인 경우이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "4절 Hilbert polynomial. Statement of Bezout's Theorem on intersections of plane curves, p.17, 직선 x₂ = 0 과 곡선 x₀x₂ − x₁² = 0 의 예"
    checked: original
    note: "출처는 이 예의 중복도 2 를 분수의 환의 몫의 기저 1, y₁ 을 찾아 구한다. (1)의 e = 2 인 경우와 같은 두 곡선이다."
  - ref: zhang-multiloop-integral-reduction
    loc: "4.5 Exercise, Exercise 4.4, p.83, Figure 4.2, p.84"
    checked: original
    note: "출처는 곡선 (x² + y²)² + 3x²y − y³ = 0 을 그림과 함께 들고 특이점을 구하게 한다. (6)의 F 에 Z = 1 을 넣은 것과 같은 곡선이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. 교점의 중복도 $\mathsf{i}_P(F, G)$와 그것이 정해진다는 말은 [[intersection-multiplicity|교점의 중복도]]의 것이다. $O = [0 : 0 : 1]$, $E_2 = [0 : 1 : 0]$으로 쓴다. 아래에 적은 교점의 중복도는 모두 정해진다.

1. (모든 자연수) $e \ge 1$이 정수이고 $F = YZ^{e-1} - X^e$이면 $\mathsf{i}_O(Y, F) = e$이다. $e = 2$이면 포물선 $YZ - X^2$과 꼭짓점에서의 접선이다.
2. (특이점을 지나는 직선) $L$이 $O$를 지나는 직선의 식이라 하자.
   - (i) $F = Y^2Z - X^3 - X^2Z$이면, $L$이 $Y - X$나 $Y + X$의 상수배일 때 $\mathsf{i}_O(L, F) = 3$이고 그 밖의 $L$에서는 $\mathsf{i}_O(L, F) = 2$이다.
   - (ii) $C = Y^2Z - X^3$이면, $L$이 $Y$의 상수배일 때 $\mathsf{i}_O(L, C) = 3$이고 그 밖의 $L$에서는 $\mathsf{i}_O(L, C) = 2$이다.
3. (두 삼차곡선) $C = Y^2Z - X^3$, $F = Y^2Z - X^3 - X^2Z$이면 $\mathsf{i}_O(C, F) = 4$이고 $\mathsf{i}_{E_2}(C, F) = 5$이다. $\mathbb{P}^2(k)$에서 두 곡선 위에 모두 있는 점은 $O$와 $E_2$뿐이다.
4. (원과 포물선) $F = X^2 + Y^2 - YZ$, $G = YZ - X^2$이면 $\mathsf{i}_O(F, G) = 4$이다. $\mathbb{P}^2(k)$에서 두 곡선 위에 모두 있는 점은 $O$뿐이다.
5. (중심이 같은 두 원) $k = \mathbb{C}$이고 $a, b \in \mathbb{C}$가 $0$이 아니며 $a \ne b$라 하자. $F = X^2 + Y^2 - aZ^2$과 $G = X^2 + Y^2 - bZ^2$ 위에 모두 있는 점은 무한원점 $[1 : i : 0]$과 $[1 : -i : 0]$뿐이고, 두 점에서 $\mathsf{i}_P(F, G) = 2$이다.
6. (잎이 셋인 곡선과 넷인 곡선) $k$의 표수가 $2$도 $5$도 아니라 하자.
   $$
   \begin{aligned}
   F &= (X^2 + Y^2)^2 \\
   &\quad + 3X^2YZ - Y^3Z, \\
   G &= (X^2 + Y^2)^3 \\
   &\quad - 4X^2Y^2Z^2
   \end{aligned}
   $$
   이면 $\mathsf{i}_O(F, G) = 14$이다. 두 곡선의 $O$에서의 중복도는 $3$과 $4$이다.
:::

:::english
Let $k$ be a field. The intersection multiplicity $\mathsf{i}_P(F, G)$ and the phrase "is defined" are those of the entry on intersection multiplicity. Write $O = [0 : 0 : 1]$ and $E_2 = [0 : 1 : 0]$. All intersection multiplicities written below are defined.

1. (Every natural number) If $e \ge 1$ is an integer and $F = YZ^{e-1} - X^e$, then $\mathsf{i}_O(Y, F) = e$. For $e = 2$ these are the parabola $YZ - X^2$ and its tangent line at the vertex.
2. (Lines through a singular point) Let $L$ be an equation of a line through $O$.
   - (i) If $F = Y^2Z - X^3 - X^2Z$, then $\mathsf{i}_O(L, F) = 3$ when $L$ is a constant multiple of $Y - X$ or $Y + X$, and $\mathsf{i}_O(L, F) = 2$ for all other $L$.
   - (ii) If $C = Y^2Z - X^3$, then $\mathsf{i}_O(L, C) = 3$ when $L$ is a constant multiple of $Y$, and $\mathsf{i}_O(L, C) = 2$ for all other $L$.
3. (Two cubics) If $C = Y^2Z - X^3$ and $F = Y^2Z - X^3 - X^2Z$, then $\mathsf{i}_O(C, F) = 4$ and $\mathsf{i}_{E_2}(C, F) = 5$. The only points of $\mathbb{P}^2(k)$ on both curves are $O$ and $E_2$.
4. (A circle and a parabola) If $F = X^2 + Y^2 - YZ$ and $G = YZ - X^2$, then $\mathsf{i}_O(F, G) = 4$. The only point of $\mathbb{P}^2(k)$ on both curves is $O$.
5. (Two circles with the same center) Let $k = \mathbb{C}$ and let $a, b \in \mathbb{C}$ be nonzero with $a \ne b$. The only points on both $F = X^2 + Y^2 - aZ^2$ and $G = X^2 + Y^2 - bZ^2$ are the points at infinity $[1 : i : 0]$ and $[1 : -i : 0]$, and $\mathsf{i}_P(F, G) = 2$ at both points.
6. (A curve with three leaves and a curve with four) Let the characteristic of $k$ be neither $2$ nor $5$. If
   $$
   \begin{aligned}
   F &= (X^2 + Y^2)^2 \\
   &\quad + 3X^2YZ - Y^3Z, \\
   G &= (X^2 + Y^2)^3 \\
   &\quad - 4X^2Y^2Z^2,
   \end{aligned}
   $$
   then $\mathsf{i}_O(F, G) = 14$. The multiplicities of the two curves at $O$ are $3$ and $4$.
:::

## 직관

교점의 중복도를 손으로 구하는 순서는 늘 비슷합니다. 먼저 두 식 가운데 하나에 다른 식의 배수를 더해 인수분해되는 식을 만듭니다. 그런 다음 인수마다 나누어 구하고 더합니다. 인수가 직선이면 다른 식을 그 직선에 넣어 한 변수의 다항식에서 읽고, 직선이 아닌 인수는 점의 중복도의 곱과 견주어 봅니다.

(4)가 좋은 본보기입니다. 원 $x^2 + y^2 = y$와 포물선 $y = x^2$의 두 식을 더하면 $y^2 = 0$만 남습니다. 포물선은 직선 $y = 0$과 원점에서 두 번 만나고 직선이 두 번 겹쳐 있으므로 모두 네 번입니다. 그림에서 두 곡선은 원점에서 한 번 닿은 것처럼 보이지만, 차수가 $2$인 두 곡선이 가질 수 있는 가장 큰 값 $2 \cdot 2 = 4$를 이 한 점이 다 갖습니다.

(3)과 (5)는 무한원점에서도 똑같이 할 수 있음을 보여 줍니다. 중심이 같은 두 원은 좌표평면에서 만나지 않지만, 복소수까지 넓힌 사영평면에서는 무한원점 두 곳에서 접합니다.

## 증명

:::idea
교점의 중복도의 성질의 (3)으로 식을 줄이고, (4)로 나누고, (6)으로 직선에서 읽는다. (6)에서만 마지막에 점의 중복도의 곱을 쓴다. 정해지는지도 같은 규칙이 함께 판정한다.
:::

:::hint
(6)에서 $G - (X^2 + Y^2)F$는 $Y$로 나누어떨어집니다. 몫에서 $F$의 몇 배를 빼면 다시 $Y$로 나누어떨어집니까?
:::

:::proof
"성질"은 [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]을 가리킨다. 그 (2), (3), (4), (5)는 두 쪽이 함께 정해진다는 것도 말하므로, 아래에서는 마지막에 나오는 것들이 정해지는 것만 확인하면 된다. (1)에 의해 $F(P) \ne 0$이거나 $G(P) \ne 0$이면 정해지고, (6)의 (i)에 의해 직선의 식 $L$이 $G$를 나누지 않으면 정해진다.

$P$를 지나는 직선 $\ell$ 위의 다른 점 $R$과 대표 $p$, $r$을 잡으면, $\ell$ 위에서 $P$에서의 $G$의 중복도는 $T^j \mid G(p + Tr)$인 가장 큰 $j$이다([[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 (iv)).

**(1)** 직선 $y = 0$ 위의 $O$와 $[1 : 0 : 0]$에서 $F(T, 0, 1) = -T^e$이므로 성질의 (6)에 의해 $e$이다.

**(2)** 직선 $x = 0$이면 $F(0, T, 1) = C(0, T, 1) = T^2$이므로 둘 다 $2$이다. 다른 직선의 식은 상수배를 빼고 $L = Y - cX$($c \in k$)이고 $[1 : c : 0]$을 지난다. $F(T, cT, 1) = (c^2 - 1)T^2 - T^3$이므로 $c^2 = 1$, 곧 $c = 1$이거나 $c = -1$이면 $3$이고 그렇지 않으면 $2$이다. $C(T, cT, 1) = c^2T^2 - T^3$이므로 $c = 0$이면 $3$이고 그렇지 않으면 $2$이다.

**(3)** $F = C - X^2Z$이므로 성질의 (3), (2), (4)에 의해 점 $P$에서
$$
\begin{aligned}
&\mathsf{i}_P(C, F) = \mathsf{i}_P(C, X^2Z) \\
&\quad = 2\,\mathsf{i}_P(X, C) + \mathsf{i}_P(Z, C)
\end{aligned}
$$
이다. $P = O$이면 (2)의 (ii)에 의해 $\mathsf{i}_O(X, C) = 2$이고 성질의 (1)에 의해 $\mathsf{i}_O(Z, C) = 0$이므로 $4$이다. $P = E_2$이면 직선 $x = 0$ 위에서 $C(0, 1, T) = T$이므로 $\mathsf{i}_{E_2}(X, C) = 1$이고, 직선 $z = 0$ 위에서 $C(T, 1, 0) = -T^3$이므로 $\mathsf{i}_{E_2}(Z, C) = 3$이다. 합은 $2 \cdot 1 + 3 = 5$이다. $[x : y : z]$가 두 곡선 위에 모두 있으면 $x^2z = 0$이다. $x = 0$이면 $y^2z = 0$이므로 $O$이거나 $E_2$이고, $z = 0$이면 $x^3 = 0$이므로 $E_2$이다. 두 점은 두 곡선 위에 있다.

**(4)** $F + G = Y^2$이므로 성질의 (2), (3), (4)에 의해 $\mathsf{i}_O(F, G) = \mathsf{i}_O(G, F) = \mathsf{i}_O(G, Y^2) = 2\,\mathsf{i}_O(Y, G)$이고, (1)에서 $e = 2$로 두면 $\mathsf{i}_O(Y, G) = 2$이다. 두 곡선 위에 모두 있는 점에서는 $y^2 = 0$이고 $yz = x^2$이므로 $x = y = 0$이다.

**(5)** $G = F + (a - b)Z^2$이고 $a - b \ne 0$이므로 두 곡선 위에 모두 있는 점에서는 $z = 0$이고 $x^2 + y^2 = 0$이다. 곧 $x \ne 0$이고 $y = ix$이거나 $y = -ix$이다. 이 두 점 $P$에서 성질의 (3), (2), (4)에 의해 $\mathsf{i}_P(F, G) = \mathsf{i}_P(F, Z^2) = 2\,\mathsf{i}_P(Z, F)$이다. 직선 $z = 0$ 위에서 $\eta = i$나 $\eta = -i$일 때 $F(1, \eta + T, 0) = 1 + (\eta + T)^2 = 2\eta T + T^2$이므로 $\mathsf{i}_P(Z, F) = 1$이다.

**(6)** $\varrho = X^2 + Y^2$이라 하자. $F = \varrho^2 + (3X^2 - Y^2)YZ$이므로
$$
\begin{aligned}
G - \varrho F &= -4X^2Y^2Z^2 \\
&\quad - \varrho(3X^2 - Y^2)YZ \\
&= -YZ\,K
\end{aligned}
$$
이고, 여기서
$$
K = 4X^2YZ + \varrho(3X^2 - Y^2)
$$
이다. $Z(O) \ne 0$이므로 성질의 (3), (2), (4), (1)에 의해 $\mathsf{i}_O(F, G) = \mathsf{i}_O(F, Y) + \mathsf{i}_O(F, K)$이다. $F(T, 0, 1) = T^4$이므로 $\mathsf{i}_O(F, Y) = 4$이다. 또 $K = 3X^4 + 2X^2Y^2 - Y^4 + 4X^2YZ$이므로
$$
\begin{aligned}
K - 3F &= -4X^2Y^2 - 4Y^4 \\
&\quad - 5X^2YZ + 3Y^3Z \\
&= Y\,Q
\end{aligned}
$$
이고, 여기서
$$
\begin{aligned}
Q ={}& -4X^2Y - 4Y^3 \\
& - 5X^2Z + 3Y^2Z
\end{aligned}
$$
이다. $5 \ne 0$이므로 $Q \ne 0$이다. 같은 규칙으로 $\mathsf{i}_O(F, K) = \mathsf{i}_O(F, Y) + \mathsf{i}_O(F, Q) = 4 + \mathsf{i}_O(F, Q)$이다.

$O$에서 $F$의 가장 낮은 부분은 $Y(3X^2 - Y^2)$이고 $Q$의 가장 낮은 부분은 $-5X^2 + 3Y^2$이다([[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도]]의 (2)의 (iv)). 둘에 공통인수가 없음을 보인다. $w$가 둘을 모두 나누는 기약원이라 하자. $w$는 $Y$나 $3X^2 - Y^2$을 나눈다. $w \mid Y$이면 $w$는 $Y$의 상수배인데 $5 \ne 0$이므로 $Y \nmid -5X^2 + 3Y^2$이다. $w \mid 3X^2 - Y^2$이면
$$
\begin{aligned}
&(-5X^2 + 3Y^2) \\
&\quad + 3(3X^2 - Y^2) = 4X^2
\end{aligned}
$$
도 나누고, $4 \ne 0$이므로 $w$는 $X$의 상수배이지만 $X \nmid 3X^2 - Y^2$이다. 그러므로 공통인수가 없다.

$\mathsf{i}_O(F, Q)$가 정해지는 것을 확인한다. 공통인수 $D$가 $O$를 지난다고 하면 $O$에서 $D$의 가장 낮은 부분은 차수가 $1$ 이상이고, $F = DF'$, $Q = DQ'$이면 가장 낮은 부분은 곱의 가장 낮은 부분이 가장 낮은 부분의 곱이므로 $F$와 $Q$의 가장 낮은 부분을 모두 나눈다. 이것은 방금 보인 것과 어긋난다. 따라서 [[intersection-multiplicity-lower-bound|교점의 중복도와 점의 중복도]]의 (2)에 의해 $\mathsf{i}_O(F, Q) = 3 \cdot 2 = 6$이고, $\mathsf{i}_O(F, G) = 4 + 4 + 6 = 14$이다. $G$의 가장 낮은 부분은 $-4X^2Y^2$이므로 $O$에서 $G$의 중복도는 $4$이다.
:::

## 예시와 반례

:::example[(6)에서 점의 중복도의 곱과의 차이]
(6)에서 $O$에서의 두 중복도의 곱은 $3 \cdot 4 = 12$이고 교점의 중복도는 $14$입니다. 가장 낮은 부분 $Y(3X^2 - Y^2)$과 $-4X^2Y^2$이 $Y$를 공통인수로 갖기 때문에 [[intersection-multiplicity-lower-bound|교점의 중복도와 점의 중복도]]의 (2)에 의해 $12$보다 커야 합니다. 직선 $y = 0$이 두 곡선의 공통인 접선입니다.
:::

:::example[몫의 기저로 확인하기]
(4)의 값 $4$를 정의로 확인해 봅시다. $f = X^2 + Y^2 - Y$, $g = Y - X^2$이고 $f + g = Y^2$이므로 $I = (Y - X^2)A + Y^2A$입니다. $Y$를 $X^2$으로 바꾸면 $Y^2$은 $X^4$이 되므로 $A/I$의 기저는 $1$, $X$, $X^2$, $X^3$의 잉여류입니다. $X^4 \in I$이고 $Y - X^2 \in I$이므로 $\mathfrak{m}^4 \subseteq I$이고, $N \ge 4$에서 $\mathsf{h}_N(I) = 4$입니다.
:::

:::counterexample[표수가 $5$일 때의 (6)]
표수가 $5$인 체에서는 $Q$의 가장 낮은 부분이 $3Y^2$이고 $F$의 가장 낮은 부분 $Y(3X^2 - Y^2)$과 공통인수 $Y$를 갖습니다. 실제로 $-4 = 1$이고 $-5 = 0$이므로 $Q = YR$이고 $R = X^2 + Y^2 + 3YZ$입니다. $X^2 + Y^2$을 $R - 3YZ$로 바꾸면 $F$는 $R$의 배수와 $-4Y^3Z$의 합이 됩니다. 규칙에 따라 $\mathsf{i}_O(F, R) = 3\,\mathsf{i}_O(Y, R) = 3 \cdot 2 = 6$이고
$$
\begin{aligned}
\mathsf{i}_O(F, G) &= 4 + \mathsf{i}_O(F, Y) \\
&\quad + \mathsf{i}_O(F, Y) + \mathsf{i}_O(F, R) \\
&= 4 + 4 + 4 + 6 = 18
\end{aligned}
$$
입니다. (6)에서 표수가 $5$가 아니라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(5)를 $\mathbb{R}$ 위에서 보면 어떻게 됩니까?]
$\mathbb{P}^2(\mathbb{R})$에는 두 원 위에 모두 있는 점이 없습니다. $z = 0$이고 $x^2 + y^2 = 0$인 실수는 $x = y = z = 0$뿐이기 때문입니다. 그래서 모든 실수점에서 교점의 중복도는 $0$이고, 중복도 $2$인 두 점은 복소수로 옮긴 뒤에야 나타납니다.
:::

:::check[(3)에서 두 교점의 중복도의 합은 두 곡선의 차수와 어떤 관계입니까?]
$4 + 5 = 9$이고 두 차수의 곱 $3 \cdot 3$과 같습니다. (4)에서도 $4 = 2 \cdot 2$이고, (5)에서도 $2 + 2 = 2 \cdot 2$입니다. (6)에서는 $14 < 4 \cdot 6$입니다. $O$ 하나에서만 센 수이기 때문입니다.
:::
