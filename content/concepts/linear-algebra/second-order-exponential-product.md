---
title: 두 행렬 지수의 곱의 이차 어림
title_en: Second-Order Estimate for the Product of Two Matrix Exponentials
aliases: [두 지수의 곱의 로그, 지수의 곱의 이차 근사, second-order estimate for a product of exponentials]
kind: theorem
field: linear-algebra
msc: ["15A16", "22E15"]
level: undergrad
summary: 노름의 합 s 가 1/7 이하인 행렬 X, Y 에 대하여 exp(X)exp(Y) 의 국소 로그는 X + Y + (XY − YX)/2 와 노름으로 2s³ 이하만큼 다르다.
requires: [absolute-value, matrix-over-a-ring, matrix-product-over-a-ring, exponential-function, laws-of-exponential-function, matrix-exponential, matrix-space-metric, complex-matrix-exponential-laws, exponential-estimates, local-matrix-logarithm]
proof: full
sources:
  - ref: gorodnik-lie-groups
    loc: "1.2절 Lie algebras, Lemma 1.8 과 증명 (p.6–7), 식 (1.1) (p.7)"
    checked: original
    note: "출처 Lemma 1.8 은 원점 근처의 A, B 에 대하여 exp(A)exp(B) = exp(C(A, B)), C(A, B) = A + B + ½[A, B] + O(r³) 이라고 진술하고, 두 쪽을 이차까지 펼쳐 비교한다. 이 항목은 같은 비교를 하되 나머지 항을 모두 적어 상수 2 와 범위 1/7 을 밝힌다. 출처는 이 증명을 넓혀 모든 차수의 전개인 Campbell–Baker–Hausdorff 공식 (1.1)을 얻을 수 있다고 적는다."
  - ref: etingof-lie-groups
    loc: "7.2절 The commutator, 식 (7.1)과 Example 7.9 (p.43)"
    checked: original
    note: "출처는 log(exp(x)exp(y)) 의 테일러 전개의 이차 부분을 ½[x, y] 로 정하고, Example 7.9 에서 행렬의 경우에 [x, y] = xy − yx 임을 이차까지의 전개로 계산한다."
  - ref: hall-groups-and-representations
    loc: "Chapter 4 The Baker-Campbell-Hausdorff Formula, 1절 The Baker-Campbell-Hausdorff Formula for the Heisenberg Group, Theorem 4.1 과 증명 (p.54–55); 5절 Exercises, Exercise 1 과 식 (4.15) (p.65–66), Exercise 4 (p.66)"
    checked: original
    note: "출처 Theorem 4.1 은 [X, Y] 가 X, Y 와 교환하는 복소 행렬 X, Y 에 대하여 e^Xe^Y = e^{X+Y+½[X,Y]} 라고 진술하고, t 를 곱한 두 쪽이 같은 미분방정식을 만족한다는 것으로 증명한다. 출처 Exercise 4 는 두 급수로 log(e^Xe^Y) 를 삼차까지 계산하라 한다. 이 항목은 이차까지만 다룬다. 출처 Exercise 1 은 하이젠베르크 군의 리 대수의 원소 X, Y 에 대하여 e^Xe^Y = e^{X+Y+½[X,Y]} 를 직접 계산으로 보이라 한다. 예시 '나머지가 영행렬이 되는 두 행렬'의 X, Y 는 이 리 대수의 원소이고, Theorem 4.1 의 가정도 만족한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며 $X, Y \in M_{n \times n}(F)$이다. 행렬과 $M_{n \times n}(F)$, 영행렬 $O$, 단위행렬 $I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 것, 노름 $\lVert \cdot \rVert_F$는 [[matrix-space-metric|행렬 공간의 노름과 거리]], 행렬 지수 $\exp$는 [[matrix-exponential|행렬 지수]], 국소 로그 $\mathsf{L}_n$은 [[local-matrix-logarithm|단위행렬 근처의 국소 로그]]의 것이다. $s = \lVert X \rVert_F + \lVert Y \rVert_F$라 하고, $XY - YX$를 이 항목에서 $K$로 쓴다.

1. (이차 어림) $s \le \frac{1}{7}$이면 $\lVert \exp(X)\exp(Y) - I_n \rVert_F \le \frac{1}{6}$이므로 $\mathsf{L}_n(\exp(X)\exp(Y))$가 있다.
   $$
   \begin{aligned}
   R &= \mathsf{L}_n(\exp(X)\exp(Y)) \\
   &\quad - \bigl(X + Y + \tfrac{1}{2}K\bigr)
   \end{aligned}
   $$
   로 두면
   $$
   \begin{gathered}
   \exp(X)\exp(Y) \\
   = \exp\bigl(X + Y + \tfrac{1}{2}K + R\bigr), \\
   \lVert R \rVert_F \le 2s^3
   \end{gathered}
   $$
   이다.
2. (일차 어림) $s \le \frac{1}{7}$이면
   $$
   \begin{aligned}
   &\lVert \mathsf{L}_n(\exp(X)\exp(Y)) \\
   &\qquad - (X + Y) \rVert_F \\
   &\quad \le s^2
   \end{aligned}
   $$
   이다.
3. (교환하는 경우) $s \le \frac{1}{7}$이고 $XY = YX$이면 $K = R = O$이고 $\mathsf{L}_n(\exp(X)\exp(Y)) = X + Y$이다.
4. (작은 실수를 곱한 꼴) $X$와 $Y$의 크기와 상관없이, $|t|s \le \frac{1}{7}$인 모든 실수 $t$에서
   $$
   \begin{gathered}
   \begin{aligned}
   &\mathsf{L}_n(\exp(tX)\exp(tY)) \\
   &\quad = t(X + Y) + \tfrac{1}{2}t^2K + R(t),
   \end{aligned} \\
   \lVert R(t) \rVert_F \le 2|t|^3s^3
   \end{gathered}
   $$
   인 $R(t) \in M_{n \times n}(F)$가 있다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number and let $X, Y \in M_{n \times n}(F)$. Matrices and $M_{n \times n}(F)$, the zero matrix $O$ and the identity matrix $I_n$ are those of the entry on matrices over a ring, the norm $\lVert \cdot \rVert_F$ that of the entry on the metric on spaces of matrices, the matrix exponential $\exp$ that of its entry, and the local logarithm $\mathsf{L}_n$ that of the entry on the local matrix logarithm. Put $s = \lVert X \rVert_F + \lVert Y \rVert_F$, and in this entry write $K$ for $XY - YX$.

1. (Second-order estimate) If $s \le \frac{1}{7}$, then $\lVert \exp(X)\exp(Y) - I_n \rVert_F \le \frac{1}{6}$, so $\mathsf{L}_n(\exp(X)\exp(Y))$ exists. Putting
   $$
   \begin{aligned}
   R &= \mathsf{L}_n(\exp(X)\exp(Y)) \\
   &\quad - \bigl(X + Y + \tfrac{1}{2}K\bigr),
   \end{aligned}
   $$
   we have
   $$
   \begin{gathered}
   \exp(X)\exp(Y) \\
   = \exp\bigl(X + Y + \tfrac{1}{2}K + R\bigr), \\
   \lVert R \rVert_F \le 2s^3.
   \end{gathered}
   $$
2. (First-order estimate) If $s \le \frac{1}{7}$, then
   $$
   \begin{aligned}
   &\lVert \mathsf{L}_n(\exp(X)\exp(Y)) \\
   &\qquad - (X + Y) \rVert_F \\
   &\quad \le s^2.
   \end{aligned}
   $$
3. (The commuting case) If $s \le \frac{1}{7}$ and $XY = YX$, then $K = R = O$ and $\mathsf{L}_n(\exp(X)\exp(Y)) = X + Y$.
4. (Scaling by a small real number) Whatever the size of $X$ and $Y$, for every real $t$ with $|t|s \le \frac{1}{7}$ there is $R(t) \in M_{n \times n}(F)$ with
   $$
   \begin{gathered}
   \begin{aligned}
   &\mathsf{L}_n(\exp(tX)\exp(tY)) \\
   &\quad = t(X + Y) + \tfrac{1}{2}t^2K + R(t),
   \end{aligned} \\
   \lVert R(t) \rVert_F \le 2|t|^3s^3.
   \end{gathered}
   $$
:::

## 직관

양말을 신고 신발을 신는 것과 신발을 신고 양말을 신는 것은 다릅니다. 순서가 결과를 바꿀 때 그 차이를 재는 가장 간단한 양이 $XY - YX$입니다. 이 정리는 두 지수를 곱할 때 순서의 영향이 로그에 어떤 꼴로 나타나는지를 말합니다. 일차에서는 $X + Y$뿐이어서 순서가 보이지 않고, 이차에서 처음으로 $\frac{1}{2}(XY - YX)$가 나타납니다.

$\frac{1}{2}$이 나오는 까닭은 이차 항을 비교하면 보입니다. $\exp(X)\exp(Y)$의 이차 항은 $\frac{1}{2}X^2 + XY + \frac{1}{2}Y^2$이고 $\exp(X + Y)$의 이차 항은 $\frac{1}{2}(X^2 + XY + YX + Y^2)$입니다. 둘의 차가 $XY - \frac{1}{2}(XY + YX) = \frac{1}{2}(XY - YX)$입니다. $X + Y$에 이것을 미리 더해 두면 이차까지 맞고, 남는 차는 삼차입니다.

$s$가 $\frac{1}{7}$ 이하라는 조건은 세 곳에서 쓰입니다. $\exp(X)\exp(Y)$가 국소 로그가 있는 범위에 드는 것, 지수의 차에서 로그의 차로 돌아올 때 배율이 $2$를 넘지 않는 것, 그리고 남은 항들의 합이 $s^3$을 넘지 않는 것입니다.

## 증명

:::idea
$P = \exp(X)\exp(Y)$와 $T = X + Y + \frac{1}{2}K$에 대하여 $P$와 $\exp(T)$를 이차까지 펼치면 같은 식이 나온다. 나머지 항을 모두 더해 $\lVert P - \exp(T) \rVert_F \le s^3$을 얻고, 국소 로그의 (3)의 (i)로 로그의 차를 어림한다.
:::

:::hint
$\lVert K \rVert_F \le 2\lVert X \rVert_F \lVert Y \rVert_F \le \frac{1}{2}s^2$이다.
:::

:::hint
$\frac{1}{2}K + \frac{1}{2}(X + Y)^2 = \frac{1}{2}X^2 + XY + \frac{1}{2}Y^2$이다.
:::

:::proof
$a = \lVert X \rVert_F$, $b = \lVert Y \rVert_F$, $P = \exp(X)\exp(Y)$, $T = X + Y + \frac{1}{2}K$라 하고 $s = a + b \le \frac{1}{7}$이라 하자. 아래에서 "어림"은 [[exponential-estimates|행렬 지수의 어림]]을 가리킨다.

**(1) $P$의 로그가 있다.** $P - I_n = \exp(X)(\exp(Y) - I_n) + (\exp(X) - I_n)$이므로 어림의 (2), (3), (5)에 의해
$$
\begin{aligned}
\lVert P - I_n \rVert_F &\le \exp(a)(\exp(b) - 1) \\
&\qquad + \exp(a) - 1 \\
&= \exp(s) - 1 \\
&\le \frac{1}{1 - 1/7} - 1 = \frac{1}{6}
\end{aligned}
$$
이다. 따라서 [[local-matrix-logarithm|단위행렬 근처의 국소 로그]]의 (1)에 의해 $\mathsf{L}_n(P)$가 있고, 그 정의에서 $\exp(\mathsf{L}_n(P)) = P$이므로 $R$의 정의에서 첫 등식이 나온다.

**$P$를 이차까지 펼치기.** $P_2 = I_n + X + Y + \frac{1}{2}X^2 + XY + \frac{1}{2}Y^2$이라 하고, $\rho_X = \exp(X) - I_n - X - \frac{1}{2}X^2$, $\rho_Y$도 같은 식으로 정하자. $\exp(X)$를 펼쳐 $\exp(Y)$에 곱하면
$$
\begin{aligned}
&P - P_2 \\
&\quad = \rho_Y + X(\exp(Y) - I_n - Y) \\
&\qquad + \tfrac{1}{2}X^2(\exp(Y) - I_n) \\
&\qquad + \rho_X\exp(Y)
\end{aligned}
$$
이다. 어림의 (3)과 (2)에 의해 네 항의 노름은 차례로 $\frac{1}{6}b^3\exp(b)$, $\frac{1}{2}ab^2\exp(b)$, $\frac{1}{2}a^2b\exp(b)$, $\frac{1}{6}a^3\exp(a)\exp(b)$ 이하이다. $\exp(b) \le \exp(s)$이고 $\exp(s) \le \frac{7}{6}$이므로
$$
\begin{aligned}
&\lVert P - P_2 \rVert_F \\
&\quad \le \tfrac{1}{6}(a + b)^3\exp(s) \\
&\quad \le \tfrac{7}{36}s^3 \le \tfrac{1}{5}s^3
\end{aligned}
$$
이다.

**$\exp(T)$를 이차까지 펼치기.** $\lVert K \rVert_F \le 2ab \le \frac{1}{2}(a + b)^2 = \frac{1}{2}s^2$이다. $\tau = \lVert T \rVert_F$라 하면 $s \le \frac{1}{7}$이므로
$$
\begin{aligned}
\tau &\le s + \tfrac{1}{4}s^2 \le \tfrac{29}{28}s \\
&\le \tfrac{29}{196} < \tfrac{1}{3}
\end{aligned}
$$
이다. $\rho_T = \exp(T) - I_n - T - \frac{1}{2}T^2$이라 하자. $\bigl(\frac{29}{28}\bigr)^3 < \frac{9}{8}$이고 $\exp(\tau) \le \frac{1}{1 - 29/196} = \frac{196}{167} < \frac{6}{5}$이므로
$$
\begin{aligned}
\lVert \rho_T \rVert_F &\le \tfrac{1}{6}\tau^3\exp(\tau) \\
&\le \tfrac{1}{6}\cdot\tfrac{9}{8}\cdot\tfrac{6}{5}s^3 = \tfrac{9}{40}s^3
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&\tfrac{1}{2}T^2 = \tfrac{1}{2}(X + Y)^2 \\
&\quad + \tfrac{1}{4}\bigl((X + Y)K + K(X + Y)\bigr) \\
&\quad + \tfrac{1}{8}K^2
\end{aligned}
$$
이고 $\frac{1}{2}K + \frac{1}{2}(X + Y)^2 = \frac{1}{2}X^2 + XY + \frac{1}{2}Y^2$이므로 $I_n + T + \frac{1}{2}(X + Y)^2 = P_2$이다. 따라서
$$
\begin{aligned}
&\exp(T) - P_2 \\
&\quad = \tfrac{1}{4}\bigl((X + Y)K + K(X + Y)\bigr) \\
&\qquad + \tfrac{1}{8}K^2 + \rho_T
\end{aligned}
$$
이고, 오른쪽의 처음 두 덩어리의 노름은 $\frac{1}{4}\cdot 2 \cdot s \cdot \frac{1}{2}s^2 = \frac{1}{4}s^3$과 $\frac{1}{8}\cdot\frac{1}{4}s^4 \le \frac{1}{224}s^3$ 이하이다.

**로그로 돌아오기.** 세 어림을 더하면
$$
\begin{aligned}
&\lVert P - \exp(T) \rVert_F \\
&\quad \le \bigl(\tfrac{1}{5} + \tfrac{1}{4} + \tfrac{1}{224} + \tfrac{9}{40}\bigr)s^3 \\
&\quad \le s^3
\end{aligned}
$$
이다. $\mathsf{L}_n(P)$와 $T$의 노름은 모두 $\frac{1}{3}$ 이하이므로 단위행렬 근처의 국소 로그의 (3)의 (i)에 의해
$$
\begin{aligned}
\lVert R \rVert_F &= \lVert \mathsf{L}_n(P) - T \rVert_F \\
&\le 2\lVert P - \exp(T) \rVert_F \le 2s^3
\end{aligned}
$$
이다.

**(2)** (1)에 의해 왼쪽은 $\lVert \frac{1}{2}K + R \rVert_F \le \frac{1}{4}s^2 + 2s^3 \le \bigl(\frac{1}{4} + \frac{2}{7}\bigr)s^2 \le s^2$이다.

**(3)** $K = O$이고 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (1)에 의해 $P = \exp(X + Y)$이다. $\lVert X + Y \rVert_F \le s \le \frac{1}{7}$이므로 단위행렬 근처의 국소 로그의 (4)에 의해 $\mathsf{L}_n(P) = X + Y$이다. 따라서 $R = O$이다.

**(4)** $tX$와 $tY$의 노름의 합은 $|t|s$이고 $(tX)(tY) - (tY)(tX) = t^2K$이다. (1)을 $tX$, $tY$에 쓴다.
:::

## 예시와 반례

:::example[나머지가 영행렬이 되는 두 행렬]
$n = 3$이고 $X$는 $(1, 2)$ 성분만 $x$, $Y$는 $(2, 3)$ 성분만 $y$이고 나머지 성분이 $0$이며 $|x| + |y| \le \frac{1}{7}$이라 합시다. $XY$는 $(1, 3)$ 성분만 $xy$이고 $YX = O$이므로 $K = XY$입니다. $X^2 = Y^2 = O$이므로 $\exp(X)\exp(Y) = I_3 + X + Y + XY$입니다. 한편 $T = X + Y + \frac{1}{2}XY$이면 $T^2 = XY$이고 $T^3 = O$이므로
$$
\begin{aligned}
\exp(T) &= I_3 + T + \tfrac{1}{2}T^2 \\
&= I_3 + X + Y + XY
\end{aligned}
$$
입니다. 둘이 같고 $\lVert T \rVert_F \le \frac{1}{3}$이므로 $\mathsf{L}_3(\exp(X)\exp(Y)) = T$이고 $R = O$입니다. $x$와 $y$가 $0$이 아니면 $XY \ne YX$이므로, $R = O$라고 해서 두 행렬이 교환하는 것은 아닙니다.
:::

:::counterexample[이차 항을 빼면 오차가 삼차가 아닌 예]
(4)에서 $\frac{1}{2}t^2K$를 빼면 오차를 $|t|^3$의 상수배로 어림할 수 없습니다. 위의 예에서 $x = y = 1$로 두면 $s = 2$이고, $|t| \le \frac{1}{14}$일 때
$$
\begin{aligned}
&\mathsf{L}_3(\exp(tX)\exp(tY)) - t(X + Y) \\
&\quad = \tfrac{1}{2}t^2XY
\end{aligned}
$$
이며 그 노름은 $\frac{1}{2}t^2$입니다. $C > 0$이 어떤 수이든 $0 < t < \frac{1}{2C}$이면 $\frac{1}{2}t^2 > Ct^3$입니다.
:::

## 확인 질문

:::check[$X$와 $Y$의 순서를 바꾸면 로그는 얼마나 달라지는가?]
$K$의 자리에 $YX - XY = -K$가 들어갑니다. 따라서 $\mathsf{L}_n(\exp(X)\exp(Y)) - \mathsf{L}_n(\exp(Y)\exp(X))$와 $K$의 차의 노름은 두 나머지의 노름의 합 이하이고, 곧 $4s^3$ 이하입니다.
:::

:::check[$n = 1$이면 (1)은 무엇을 말하는가?]
$1 \times 1$ 행렬은 서로 교환하므로 (3)의 경우이고 $\exp(X)\exp(Y) = \exp(X + Y)$, 곧 수의 지수 법칙입니다. $\frac{1}{2}K$가 $O$가 아니려면 $n \ge 2$여야 합니다.
:::
