---
written_by: Claude
status: reviewed
sources:
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 연습문제 6.3 (p.146) — 원소가 소수 개인 체 위의 타원곡선에서 점을 모두 적고 군의 구조를 묻는 것이 이 단원의 넷째 문제와 같은 종류이다. 체와 곡선을 바꾸고 방정식 n · X = B 를 푸는 물음을 더했다"
added: 2026-12-22
---

:::exercise[합과 차와 두 배]
$\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 12x + 20$의 두 점 $P = (1, 3)$, $Q = (4, 6)$에 대하여($4a^3 + 27b^2 = 3888 \ne 0$이다)

1. $P + Q$와 $P - Q$를 구하라.
2. $2 \cdot Q$를 구하라. 1의 결과만으로 이 답을 미리 알 수 있는가?
:::

:::solution
[[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)를 쓴다.

**1.** $\lambda(P, Q) = \frac{6 - 3}{4 - 1} = 1$이므로 $P + Q$의 $x$좌표는 $1 - 1 - 4 = -4$이고 $y$좌표는 $-3 - 1 \cdot (-4 - 1) = 2$이다. 곧 $P + Q = (-4, 2)$이다. $(-4)^3 + 48 + 20 = 4 = 2^2$으로 확인된다.

$-Q = (4, -6)$이고 $\lambda(P, -Q) = \frac{-6 - 3}{3} = -3$이므로 $P - Q$의 $x$좌표는 $9 - 1 - 4 = 4$, $y$좌표는 $-3 + 3 \cdot (4 - 1) = 6$이다. 곧 $P - Q = (4, 6) = Q$이다.

**2.** 미리 알 수 있다. $P - Q = Q$의 양변에 $Q$를 더하면 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 (2), (3)에 의해 $P = Q + Q = 2 \cdot Q$이다. 직접 계산해도 $\lambda(Q, Q) = \frac{3 \cdot 16 - 12}{2 \cdot 6} = 3$이고, $x$좌표는 $9 - 4 - 4 = 1$, $y$좌표는 $-6 - 3 \cdot (1 - 4) = 3$이므로 $2 \cdot Q = (1, 3) = P$이다.
:::

:::exercise[한 점의 배수로 쓰기]
$\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 12x + 20$의 점 $S = (-2, 6)$에 대하여 $2 \cdot S$, $3 \cdot S$, $4 \cdot S$를 구하고, 다음 점을 모두 $n \cdot S$($n$은 정수) 꼴로 써라.
$$
\begin{gathered}
(4, 6),\quad (2, 2),\quad (1, 3), \\
(-4, 2),\quad (22, 102)
\end{gathered}
$$
:::

:::solution
[[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)로 계산한다.

- $\lambda(S, S) = \frac{3 \cdot 4 - 12}{12} = 0$이므로 $2 \cdot S$의 $x$좌표는 $0 + 2 + 2 = 4$, $y$좌표는 $-6$이다. $2 \cdot S = (4, -6)$이다.
- $\lambda(S, 2 \cdot S) = \frac{-6 - 6}{4 + 2} = -2$이므로 $3 \cdot S$의 $x$좌표는 $4 + 2 - 4 = 2$, $y$좌표는 $-6 + 2 \cdot (2 + 2) = 2$이다. $3 \cdot S = (2, 2)$이다.
- $\lambda(2 \cdot S, 2 \cdot S) = \frac{48 - 12}{-12} = -3$이므로 $4 \cdot S$의 $x$좌표는 $9 - 8 = 1$, $y$좌표는 $6 + 3 \cdot (1 - 4) = -3$이다. $4 \cdot S = (1, -3)$이다.

$-(x, y) = (x, -y)$이고 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 (3)에 의해 $-(n \cdot S) = (-n) \cdot S$이므로
$$
\begin{aligned}
(4, 6) &= (-2) \cdot S, \\
(2, 2) &= 3 \cdot S, \\
(1, 3) &= (-4) \cdot S
\end{aligned}
$$
이다.

$(1, 3) + (4, 6)$은 기울기가 $1$이고 $x$좌표가 $1 - 5 = -4$, $y$좌표가 $-3 - (-4 - 1) = 2$인 점이다. 따라서 $(-4, 2) = (-4) \cdot S + (-2) \cdot S = (-6) \cdot S$이다.

$3 \cdot S + 4 \cdot S = (2, 2) + (1, -3)$의 기울기는 $\frac{-3 - 2}{1 - 2} = 5$이고, $x$좌표는 $25 - 3 = 22$, $y$좌표는 $-2 - 5 \cdot (22 - 2) = -102$이다. 따라서 $7 \cdot S = (22, -102)$이고 $(22, 102) = (-7) \cdot S$이다. $22^3 - 12 \cdot 22 + 20 = 10404 = 102^2$으로 확인된다.
:::

:::exercise[한 직선 위의 세 점에서 그은 접선]
$F$가 표수가 $2$도 $3$도 아닌 체이고 $(a, b)$가 $F$ 위의 타원곡선이라 하자. $k = 1, 2, 3$에서 $P_k$는 $E_{a,b}(F)$의 $y$좌표가 $0$이 아닌 좌표를 갖는 점이고, 세 점의 $x$좌표가 서로 다르며, 세 점이 한 직선 $y = \lambda x + \nu$ 위에 있다고 하자. $P_k$에서의 접선이 곡선과 다시 만나는 점, 곧 $-(2 \cdot P_k)$를 $R_k$라 하자.

1. $R_1 + R_2 + R_3 = \mathbf{o}$임을 보여라.
2. $R_1$, $R_2$, $R_3$은 좌표를 갖는 점이고 한 직선 $y = \mu x + \rho$($\mu, \rho \in F$) 위에 있음을 보여라.
3. $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 12x + 20$에서 $P_1 = (1, 3)$, $P_2 = (4, 6)$, $P_3 = (-4, -2)$일 때 $R_1$, $R_2$, $R_3$과 2의 직선을 구하라.
:::

:::solution
**1.** 세 $x$좌표가 서로 다르고 세 점이 한 직선 위에 있으므로 [[three-points-on-a-line-sum-to-zero|한 직선 위의 세 점의 합]]의 (4)에 의해 $P_1 + P_2 + P_3 = \mathbf{o}$이다. [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 (3)에 의해
$$
\begin{aligned}
&R_1 + R_2 + R_3 \\
&\ = (-2) \cdot (P_1 + P_2 + P_3) \\
&\ = (-2) \cdot \mathbf{o} = \mathbf{o}
\end{aligned}
$$
이다.

**2.** $P_k$의 $y$좌표가 $0$이 아니므로 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (3)에 의해 $P_k \ne -P_k$이고, [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (3)에 의해 $2 \cdot P_k = P_k + P_k \ne \mathbf{o}$이다. 따라서 $R_k$는 좌표를 갖는 점이다. 1과 한 직선 위의 세 점의 합의 (2)에 의해 $R_1$, $R_2$, $R_3$에 대하여 조건 (L)을 만족하는 $\mu, \rho \in F$가 있고, (L)은 세 점이 직선 $y = \mu x + \rho$ 위에 있음을 포함한다. $R_k$ 가운데 같은 것이 있어도 (2)는 쓸 수 있다.

**3.** $P_1$, $P_2$, $P_3$은 직선 $y = x + 2$ 위에 있다. 접선의 기울기는 차례로
$$
\begin{gathered}
\frac{3 - 12}{6} = -\frac{3}{2}, \qquad
\frac{48 - 12}{12} = 3, \\
\frac{48 - 12}{-4} = -9
\end{gathered}
$$
이다. 접선이 곡선과 다시 만나는 점의 $x$좌표는 $\frac{9}{4} - 2 = \frac{1}{4}$, $9 - 8 = 1$, $81 + 8 = 89$이고, 접선의 식에 넣은 $y$좌표는
$$
\begin{aligned}
3 - \tfrac{3}{2}\left(\tfrac{1}{4} - 1\right) &= \tfrac{33}{8}, \\
6 + 3(1 - 4) &= -3, \\
-2 - 9(89 + 4) &= -839
\end{aligned}
$$
이다. 곧 $R_1 = \left(\frac{1}{4}, \frac{33}{8}\right)$, $R_2 = (1, -3)$, $R_3 = (89, -839)$이다. $R_2$와 $R_3$을 지나는 직선의 기울기는 $\frac{-836}{88} = -\frac{19}{2}$이므로 직선은
$$
y = -\frac{19}{2}x + \frac{13}{2}
$$
이고, $x = \frac{1}{4}$에서 $-\frac{19}{8} + \frac{52}{8} = \frac{33}{8}$이므로 $R_1$도 이 직선 위에 있다.
:::

:::exercise[점이 14개인 군]
$\mathbb{Z}_{11}$의 원소 $[k]$를 $k$로 줄여 쓴다. $\mathbb{Z}_{11}$ 위의 타원곡선 $y^2 = x^3 + 2x + 6$은 $\mathbf{o}$와
$$
\begin{gathered}
(1, 3),\ (1, 8),\ (4, 1),\ (4, 10), \\
(5, 3),\ (5, 8),\ (6, 5),\ (6, 6), \\
(7, 0),\ (9, 4),\ (9, 7), \\
(10, 5),\ (10, 6)
\end{gathered}
$$
의 $14$개의 점을 갖는다. $A = (1, 3)$, $T = (7, 0)$이라 하자.

1. $A$의 위수가 $7$이고 $T$의 위수가 $2$임을 보여라.
2. $G = A + T$를 구하고, $E_{2,6}(\mathbb{Z}_{11})$이 $G$를 생성원으로 하는 순환군임을 보여라.
3. $2 \cdot X = A$인 점 $X$와 $3 \cdot X = A$인 점 $X$를 모두 구하라.
:::

:::solution
**1.** [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)로 계산한다.

- $\lambda(A, A) = \frac{3 + 2}{6} = 5 \cdot 2 = -1$이다. $2 \cdot A$의 $x$좌표는 $1 - 2 = 10$, $y$좌표는 $-3 + (10 - 1) = 6$이다. $2 \cdot A = (10, 6)$이다.
- $\lambda(A, 2 \cdot A) = \frac{6 - 3}{10 - 1} = \frac{1}{3} = 4$이다. $3 \cdot A$의 $x$좌표는 $16 - 11 = 5$, $y$좌표는 $-3 - 4 \cdot (5 - 1) = -19 = 3$이다. $3 \cdot A = (5, 3)$이다.
- $10 = -1$이므로 $\lambda(2 \cdot A, 2 \cdot A) = \frac{3 + 2}{12} = 5$이다. $4 \cdot A$의 $x$좌표는 $25 - 20 = 5$, $y$좌표는 $-6 - 5 \cdot (5 - 10) = 19 = 8$이다. $4 \cdot A = (5, 8)$이다.

$4 \cdot A = -(3 \cdot A)$이므로 $7 \cdot A = \mathbf{o}$이다. [[order-of-an-element|원소의 위수]]의 (2)에 의해 $A$의 위수는 $7$의 약수이고, $A \ne \mathbf{o}$이므로 그 (1)에 의해 $1$이 아니다. $7$이 소수이므로 위수는 $7$이다. $T$는 $y$좌표가 $0$이므로 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (3)에 의해 $T = -T$, 곧 $2 \cdot T = \mathbf{o}$이고 $T \ne \mathbf{o}$이므로 위수가 $2$이다.

**2.** $\lambda(A, T) = \frac{0 - 3}{7 - 1} = -\frac{1}{2} = -6 = 5$이다. $G$의 $x$좌표는 $25 - 8 = 17 = 6$, $y$좌표는 $-3 - 5 \cdot (6 - 1) = -28 = 5$이므로 $G = (6, 5)$이다.

[[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 (5)에 의해 $G$의 위수는 $14$의 약수, 곧 $1$, $2$, $7$, $14$ 가운데 하나이다. 그런데
$$
\begin{aligned}
2 \cdot G &= 2 \cdot A + 2 \cdot T = 2 \cdot A \ne \mathbf{o}, \\
7 \cdot G &= 7 \cdot A + 7 \cdot T = T \ne \mathbf{o}
\end{aligned}
$$
이므로 위수는 $1$, $2$, $7$이 아니고 $14$이다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $14 = [E_{2,6}(\mathbb{Z}_{11}) : \langle G \rangle] \cdot 14$이므로 지표가 $1$이고, $\langle G \rangle = E_{2,6}(\mathbb{Z}_{11})$이다.

**3.** $7 \cdot A = \mathbf{o}$이므로 $8 \cdot A = A$, 곧 $2 \cdot (4 \cdot A) = A$이다. $2 \cdot X = A$이면 $2 \cdot (X - 4 \cdot A) = \mathbf{o}$이고, [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (3)에 의해 $X - 4 \cdot A = -(X - 4 \cdot A)$이므로 $X - 4 \cdot A$는 $\mathbf{o}$이거나 $y$좌표가 $0$인 점, 곧 $\mathbf{o}$이거나 $T$이다. 거꾸로 두 경우 모두 $2 \cdot X = A$이다. $4 \cdot A = (5, 8)$이고, $4 \cdot A + T$는 기울기가 $\frac{0 - 8}{7 - 5} = -4$이므로 $x$좌표가 $16 - 12 = 4$, $y$좌표가 $-8 + 4 \cdot (4 - 5) = -12 = 10$이다. 따라서 해는 $(5, 8)$과 $(4, 10)$이다.

$3 \cdot (5 \cdot A) = 15 \cdot A = A$이다. $3 \cdot X = A$이면 $Y = X - 5 \cdot A$는 $3 \cdot Y = \mathbf{o}$를 만족하므로 $Y$의 위수는 $3$의 약수이면서 $14$의 약수이고, 따라서 $1$이다. 곧 $Y = \mathbf{o}$이고 해는 $5 \cdot A$ 하나이다. $5 \cdot A = 7 \cdot A - 2 \cdot A = -(2 \cdot A) = (10, 5)$이다.
:::

:::exercise[좌표가 유리수인 점과 x좌표만 유리수인 점]
$\mathbb{Q}$는 $\mathbb{R}$의 부분체이고 $(-12, 20)$은 $\mathbb{R}$ 위의 타원곡선이기도 하다. $E_{-12,20}(\mathbb{R})$의 두 부분집합
$$
\begin{aligned}
B &= \{(x, y) \in E_{-12,20}(\mathbb{R}) : \\
&\qquad\quad x, y \in \mathbb{Q}\} \cup \{\mathbf{o}\}, \\
A &= \{(x, y) \in E_{-12,20}(\mathbb{R}) : \\
&\qquad\quad x \in \mathbb{Q}\} \cup \{\mathbf{o}\}
\end{aligned}
$$
를 생각하자.

1. $B$는 $E_{-12,20}(\mathbb{R})$의 부분군임을 보여라.
2. $P \in A$이면 $2 \cdot P \in A$이고 $-P \in A$임을 보여라.
3. $A$는 부분군이 아님을 보여라.
:::

:::solution
**1.** 포함 함수 $\varphi : \mathbb{Q} \to \mathbb{R}$는 $1$을 $1$로 보내는 환 준동형이고, 함수 $\varphi_*$는 좌표를 갖는 점 $(x, y)$를 $(x, y)$로, $\mathbf{o}$를 $\mathbf{o}$로 보낸다. 그 상은 $B$이다. [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 (4)에 의해 $\varphi_*$의 상은 부분군이다.

**2.** $P = \mathbf{o}$이면 분명하다. $P = (x, y)$이고 $x \in \mathbb{Q}$라 하자. $-P = (x, -y) \in A$이다. $y = 0$이면 $P = -P$이므로 $2 \cdot P = \mathbf{o} \in A$이다. $y \ne 0$이면 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)에 의해 $2 \cdot P$의 $x$좌표는
$$
\begin{aligned}
&\left(\frac{3x^2 - 12}{2y}\right)^2 - 2x \\
&\ = \frac{(3x^2 - 12)^2}{4(x^3 - 12x + 20)} - 2x
\end{aligned}
$$
이고, $x$가 유리수이므로 이것도 유리수이다. 따라서 $2 \cdot P \in A$이다.

**3.** $x = 0$이면 $y^2 = 20$이고, $P = (0, 2\sqrt{5})$는 $A$의 점이다. $Q = (1, 3)$도 $A$의 점이다. $\lambda(P, Q) = 3 - 2\sqrt{5}$이므로 $P + Q$의 $x$좌표는
$$
\begin{aligned}
&(3 - 2\sqrt{5})^2 - 0 - 1 \\
&\ = 9 - 12\sqrt{5} + 20 - 1 \\
&\ = 28 - 12\sqrt{5}
\end{aligned}
$$
이다. $2^2 < 5 < 3^2$이므로 $5$는 정수의 제곱이 아니고, [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{5}$는 무리수이다. $28 - 12\sqrt{5}$가 유리수 $r$이면 $\sqrt{5} = \frac{28 - r}{12}$도 유리수가 되어 모순이다. 따라서 $P, Q \in A$이지만 $P + Q \notin A$이고, $A$는 덧셈에 닫혀 있지 않다. 두 배에서는 $y$가 제곱으로만 나타나 $x$의 식으로 바뀌지만, 서로 다른 두 점의 합에서는 두 $y$좌표의 곱이 남는다.
:::

:::exercise[제곱하여 −1이 되는 원소가 있을 때]
$F$가 표수가 $2$도 $3$도 아닌 체이고 $i \in F$가 $i^2 = -1$을 만족한다고 하자. $a \in F$, $a \ne 0$이라 하고 $E = E_{a,0}(F)$로 쓴다.

1. $J(\mathbf{o}) = \mathbf{o}$, $J(x, y) = (-x, iy)$로 정하면 $J$는 $E$에서 $E$로의 함수이고, 모든 $P \in E$에서 $J(J(P)) = -P$임을 보여라.
2. $J : E \to E$가 군 준동형임을 보여라.
3. $J(P) = P$인 점 $P$를 모두 구하라.
:::

:::solution
$a \ne 0$이므로 [[elliptic-curve|타원곡선의 방정식]]의 (4)에 의해 $(a, 0)$은 타원곡선이다.

**1.** $(x, y) \in E$이면 $(iy)^2 = -y^2 = -(x^3 + ax) = (-x)^3 + a(-x)$이므로 $(-x, iy) \in E$이다. $J(J(x, y)) = (x, i^2 y) = (x, -y) = -(x, y)$이고, $J(J(\mathbf{o})) = \mathbf{o} = -\mathbf{o}$이다.

**2.** $P, Q \in E$에 대하여 $J(P + Q) = J(P) + J(Q)$를 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 세 경우로 나누어 보인다.

- (가) $P$나 $Q$가 $\mathbf{o}$이면 양변이 같다.
- (나) $P = (x, y)$, $Q = -P$이면 $J(Q) = (-x, -iy) = -J(P)$이므로 양변이 모두 $\mathbf{o}$이다.
- (다) $P = (x_1, y_1)$, $Q = (x_2, y_2)$이고 $Q \ne -P$라 하자. $J(Q) = -J(P) = J(-P)$이면 $x_2 = x_1$이고 $iy_2 = -iy_1$이 되어 $Q = -P$이므로, $J(Q) \ne -J(P)$이다. $\lambda = \lambda(P, Q)$, $\lambda' = \lambda(J(P), J(Q))$라 하자. $x_1 \ne x_2$이면
  $$
  \lambda' = \frac{iy_2 - iy_1}{-x_2 + x_1} = -i\lambda
  $$
  이고, $x_1 = x_2$이면 $P = Q$이고 $i^{-1} = -i$이므로
  $$
  \lambda' = \frac{3x_1^2 + a}{2iy_1} = -i\lambda
  $$
  이다. 두 경우 모두 $\lambda'^2 = -\lambda^2$이다. $P + Q = (x_3, y_3)$이라 하면 $J(P) + J(Q)$의 $x$좌표는
  $$
  -\lambda^2 + x_1 + x_2 = -x_3
  $$
  이고 $y$좌표는
  $$
  \begin{aligned}
  &-iy_1 - (-i\lambda)(-x_3 + x_1) \\
  &\ = i\bigl(-y_1 - \lambda(x_3 - x_1)\bigr) \\
  &\ = iy_3
  \end{aligned}
  $$
  이다. 곧 $J(P) + J(Q) = (-x_3, iy_3) = J(P + Q)$이다.

**3.** $J(\mathbf{o}) = \mathbf{o}$이다. $P = (x, y)$이고 $J(P) = P$이면 $-x = x$이고 $iy = y$이다. $2x = 0$이므로 타원곡선의 방정식의 (1)에 의해 $x = 0$이고, 방정식에서 $y^2 = 0$, 곧 $y = 0$이다. 거꾸로 $J(0, 0) = (0, 0)$이다. 따라서 답은 $\mathbf{o}$와 $(0, 0)$이다. 1을 쓰면 $J(P) = P$일 때 $P = J(J(P)) = -P$이므로 $2 \cdot P = \mathbf{o}$라는 것도 알 수 있지만, 위수가 $2$인 다른 점은 $J$로 움직인다. $e \ne 0$이고 $e^2 = -a$이면 $J(e, 0) = (-e, 0) \ne (e, 0)$이다.
:::
