---
title: 방향을 번갈아 푸는 음함수 차분법
title_en: The Alternating Direction Implicit Method
aliases: [ADI 방법, 교대 방향 음함수법, 번갈아 푸는 음함수 방법, 피스먼–래치퍼드 방법, ADI method, Peaceman-Rachford method]
kind: method
field: numerical-analysis
msc: ["65M06", "65M12", "65F05"]
level: grad
summary: "정사각형 위의 열방정식에서 한 걸음을 두 반걸음으로 나누고, 반걸음마다 한 방향만 새 값으로 푸는 차분법이다. 큰 연립방정식 하나 대신 삼중대각 연립방정식 여러 개를 푼다. 격자비의 제한 없는 안정성과 간격의 제곱에 비례하는 오차를 증명하고, 세 방향으로 단순히 늘리면 왜 실패하는지 보인다."
requires: [theta-scheme-for-the-heat-equation, convergence-of-the-theta-scheme, iterative-methods-examples, strictly-diagonally-dominant-matrix, orthonormal-basis, norm-in-inner-product-space, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, k-times-continuously-differentiable, partial-derivative, taylor-theorem, mean-value-theorem, finite-sum-of-reals, mathematical-induction]
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.3.9절 pp.286–288; 5.6절 p.462"
    checked: original
    note: "3.3.9절은 두 변수의 파 e^{i(k_x x + k_y y)} 를 넣어 2차원의 양함수 차분법, 후진 오일러, 크랭크–니컬슨의 안정성을 본다. 5.6절은 방향을 번갈아 푸는 방법을 이름만 들고 다루지 않는다. 절차와 (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
**기호.** $J \ge 2$는 정수, $k$는 양수, $h = \pi/J$, $r = k/h^2$, $t_m = mk$이다. $1 \le i, j \le J - 1$에서 정해진 실숫값 함수 $U = (U_{i,j})$의 벡터공간을 $\mathcal{U}$라 하고, $i$나 $j$가 $0$이나 $J$이면 $U_{i,j} = 0$으로 읽는다. $\mathcal{U}$의 선형사상 $A_1$, $A_2$를
$$
\begin{aligned}
(A_1U)_{i,j} &= 2U_{i,j} - U_{i+1,j} - U_{i-1,j}, \\
(A_2U)_{i,j} &= 2U_{i,j} - U_{i,j+1} - U_{i,j-1}
\end{aligned}
$$
로 정하고, $I$는 항등사상이며
$$
\lVert U \rVert_h = \Bigl( h^2\sum_{i=1}^{J-1}\sum_{j=1}^{J-1}U_{i,j}^2 \Bigr)^{1/2}
$$
이다. 풀 문제는 정사각형 $[0, \pi]^2$에서 $\partial_tu = \partial_1\partial_1u + \partial_2\partial_2u$이고 경계에서 $u = 0$인 문제이며, $U^m_{i,j}$가 $u(ih, jh, t_m)$의 어림이다.

**쓸 수 있는 때.** 영역이 좌표축에 나란한 직사각형이고, 방정식에 한 방향만의 이계 도함수들의 합이 있으며 섞인 도함수 $\partial_1\partial_2u$가 없을 때. 아래의 정리는 확산계수가 $1$이고 경계값이 $0$인 경우이다.

**절차.** $U^m$에서 $U^{m+1}$을 다음과 같이 구한다.

1. 오른쪽 $R = (I - \tfrac{r}{2}A_2)U^m$을 셈한다.
2. 각 $j$마다 $i$에 대한 연립방정식 $(I + \tfrac{r}{2}A_1)V = R$을 푼다. $V$는 중간값이다.
3. 오른쪽 $R' = (I - \tfrac{r}{2}A_1)V$를 셈한다.
4. 각 $i$마다 $j$에 대한 연립방정식 $(I + \tfrac{r}{2}A_2)U^{m+1} = R'$을 푼다.

**안 되는 때.** 영역이 직사각형이 아니면 $A_1$과 $A_2$의 공통 고유벡터를 쓰는 아래의 증명이 통하지 않는다. 섞인 도함수가 있으면 두 방향으로 나누는 식에 그 항이 들어갈 자리가 없다. 같은 생각을 세 방향에 그대로 쓰면 안정성에 격자비의 제한이 생긴다(아래의 반례). $r$이 크면 $U^0 \ge 0$이어도 음의 값이 나올 수 있다(아래의 반례).

**정리.** 모든 $J \ge 2$와 $k > 0$에서 다음이 성립한다.

1. (한 걸음의 일) 단계 2와 단계 4는 각각 크기가 $J - 1$인 연립방정식 $J - 1$개이고, 그 행렬은 모두 크기가 $J - 1$인 [[iterative-methods-examples|이산 라플라스 행렬]] $A$로 만든 $I + \tfrac{r}{2}A$이다. 이것은 $J \ge 3$이면 삼중대각행렬이고 [[strictly-diagonally-dominant-matrix|강한 대각우세]]이며, 해는 정확히 하나이다.
2. (격자비의 제한 없는 안정성) $1 \le \nu, \mu \le J - 1$에 대하여 $B^{\nu,\mu}_{i,j} = \sin(\nu ih)\sin(\mu jh)$, $s_\nu = (\sin\tfrac{\nu h}{2})^2$,
   $$
   g_\nu = \frac{1 - 2rs_\nu}{1 + 2rs_\nu}
   $$
   라 하자. $U^0 = B^{\nu,\mu}$이면 $U^m = (g_\nu g_\mu)^mB^{\nu,\mu}$이다. 모든 $U^0 \in \mathcal{U}$에서 $\lVert U^{m+1} \rVert_h \le \lVert U^m \rVert_h$이다.
3. (크랭크–니컬슨 차분법과의 차이) $U^{m+1}$은
   $$
   \begin{aligned}
   &\Bigl( I + \frac{r}{2}A_1 \Bigr)\Bigl( I + \frac{r}{2}A_2 \Bigr)U^{m+1} \\
   &\quad = \Bigl( I - \frac{r}{2}A_1 \Bigr)\Bigl( I - \frac{r}{2}A_2 \Bigr)U^m
   \end{aligned}
   $$
   의 하나뿐인 해이고, 이 식은
   $$
   \begin{aligned}
   &U^{m+1} - U^m \\
   &\quad + \frac{r}{2}(A_1 + A_2)(U^{m+1} + U^m) \\
   &\quad + \frac{r^2}{4}A_1A_2(U^{m+1} - U^m) = 0
   \end{aligned}
   $$
   과 같다. 왼쪽에서 마지막 줄을 빼면 두 차원의 크랭크–니컬슨 차분법이다.
4. (오차) $T > 0$이고 $u$가 $[0, \pi]^2 \times [0, T]$를 포함하는 $\mathbb{R}^3$의 열린집합에서 [[k-times-continuously-differentiable|다섯 번 연속미분가능]]하다고 하자. 마지막 변수를 $t$로 쓰고 그 편도함수를 $\partial_t$로 쓴다. $[0, \pi]^2 \times [0, T]$에서 $\partial_tu = \partial_1\partial_1u + \partial_2\partial_2u$이고, $(x, y)$가 정사각형의 경계에 있으면 $u(x, y, t) = 0$이며, $|\partial_t^3u| \le M_3$, $|\partial_1^4u| \le M_4$, $|\partial_2^4u| \le M_4$, $|\partial_t\partial_1^2\partial_2^2u| \le M_5$라 하자. $U^0_{i,j} = u(ih, jh, 0)$이고 $\widehat{u}^m_{i,j} = u(ih, jh, t_m)$이면 $t_m \le T$인 모든 $m$에서
   $$
   \begin{aligned}
   &\lVert U^m - \widehat{u}^m \rVert_h \\
   &\quad \le \pi t_m\Bigl( \frac{k^2M_3}{12} + \frac{h^2M_4}{6} \\
   &\qquad\qquad\quad + \frac{k^2M_5}{4} \Bigr)
   \end{aligned}
   $$
   이다.
5. (최댓값으로 잰 안정성) $r \le 1$이고 모든 $i$, $j$에서 $\mu_1 \le U^0_{i,j} \le \mu_2$인 실수 $\mu_1 \le 0 \le \mu_2$가 있으면, 모든 $m$, $i$, $j$에서 $\mu_1 \le U^m_{i,j} \le \mu_2$이다.
:::

:::english
**Notation.** Let $J \ge 2$ be an integer, $k$ a positive number, $h = \pi/J$, $r = k/h^2$, $t_m = mk$. Let $\mathcal{U}$ be the vector space of real-valued functions $U = (U_{i,j})$ defined for $1 \le i, j \le J - 1$, and read $U_{i,j} = 0$ when $i$ or $j$ is $0$ or $J$. Define linear maps $A_1$, $A_2$ of $\mathcal{U}$ by
$$
\begin{aligned}
(A_1U)_{i,j} &= 2U_{i,j} - U_{i+1,j} - U_{i-1,j}, \\
(A_2U)_{i,j} &= 2U_{i,j} - U_{i,j+1} - U_{i,j-1},
\end{aligned}
$$
let $I$ be the identity map, and put
$$
\lVert U \rVert_h = \Bigl( h^2\sum_{i=1}^{J-1}\sum_{j=1}^{J-1}U_{i,j}^2 \Bigr)^{1/2}.
$$
The problem to solve is $\partial_tu = \partial_1\partial_1u + \partial_2\partial_2u$ on the square $[0, \pi]^2$ with $u = 0$ on the boundary, and $U^m_{i,j}$ approximates $u(ih, jh, t_m)$.

**When it applies.** The domain is a rectangle with sides parallel to the axes, and the equation contains a sum of second derivatives each in a single direction, with no mixed derivative $\partial_1\partial_2u$. The theorem below is for diffusion coefficient $1$ and zero boundary values.

**Procedure.** Obtain $U^{m+1}$ from $U^m$ as follows.

1. Compute the right-hand side $R = (I - \tfrac{r}{2}A_2)U^m$.
2. For each $j$ solve the linear system in $i$ given by $(I + \tfrac{r}{2}A_1)V = R$. Here $V$ is an intermediate value.
3. Compute the right-hand side $R' = (I - \tfrac{r}{2}A_1)V$.
4. For each $i$ solve the linear system in $j$ given by $(I + \tfrac{r}{2}A_2)U^{m+1} = R'$.

**When it fails.** If the domain is not a rectangle, the proofs below, which use common eigenvectors of $A_1$ and $A_2$, do not apply. If there is a mixed derivative, the splitting into two directions has no place for that term. If the same idea is used unchanged in three directions, stability requires a restriction on the mesh ratio (see the counterexample below). For large $r$, negative values can appear even if $U^0 \ge 0$ (see the counterexample below).

**Theorem.** For all $J \ge 2$ and $k > 0$ the following hold.

1. (Work per step) Steps 2 and 4 each consist of $J - 1$ linear systems of size $J - 1$, all with the matrix $I + \tfrac{r}{2}A$, where $A$ is the discrete Laplacian matrix of size $J - 1$. For $J \ge 3$ this matrix is tridiagonal; it is strictly diagonally dominant, and the solution is unique.
2. (Stability without restriction on the mesh ratio) For $1 \le \nu, \mu \le J - 1$ let $B^{\nu,\mu}_{i,j} = \sin(\nu ih)\sin(\mu jh)$, $s_\nu = (\sin\tfrac{\nu h}{2})^2$ and
   $$
   g_\nu = \frac{1 - 2rs_\nu}{1 + 2rs_\nu}.
   $$
   If $U^0 = B^{\nu,\mu}$, then $U^m = (g_\nu g_\mu)^mB^{\nu,\mu}$. For every $U^0 \in \mathcal{U}$, $\lVert U^{m+1} \rVert_h \le \lVert U^m \rVert_h$.
3. (Difference from the Crank–Nicolson scheme) $U^{m+1}$ is the unique solution of
   $$
   \begin{aligned}
   &\Bigl( I + \frac{r}{2}A_1 \Bigr)\Bigl( I + \frac{r}{2}A_2 \Bigr)U^{m+1} \\
   &\quad = \Bigl( I - \frac{r}{2}A_1 \Bigr)\Bigl( I - \frac{r}{2}A_2 \Bigr)U^m,
   \end{aligned}
   $$
   and this equation is the same as
   $$
   \begin{aligned}
   &U^{m+1} - U^m \\
   &\quad + \frac{r}{2}(A_1 + A_2)(U^{m+1} + U^m) \\
   &\quad + \frac{r^2}{4}A_1A_2(U^{m+1} - U^m) = 0.
   \end{aligned}
   $$
   Without the last line on the left-hand side it is the two-dimensional Crank–Nicolson scheme.
4. (Error) Let $T > 0$ and let $u$ be five times continuously differentiable on an open subset of $\mathbb{R}^3$ containing $[0, \pi]^2 \times [0, T]$. Write $t$ for the last variable and $\partial_t$ for its partial derivative. Suppose that on $[0, \pi]^2 \times [0, T]$ we have $\partial_tu = \partial_1\partial_1u + \partial_2\partial_2u$, $u(x, y, t) = 0$ when $(x, y)$ is on the boundary of the square, and $|\partial_t^3u| \le M_3$, $|\partial_1^4u| \le M_4$, $|\partial_2^4u| \le M_4$, $|\partial_t\partial_1^2\partial_2^2u| \le M_5$. If $U^0_{i,j} = u(ih, jh, 0)$ and $\widehat{u}^m_{i,j} = u(ih, jh, t_m)$, then for all $m$ with $t_m \le T$
   $$
   \begin{aligned}
   &\lVert U^m - \widehat{u}^m \rVert_h \\
   &\quad \le \pi t_m\Bigl( \frac{k^2M_3}{12} + \frac{h^2M_4}{6} \\
   &\qquad\qquad\quad + \frac{k^2M_5}{4} \Bigr).
   \end{aligned}
   $$
5. (Stability in the maximum norm) If $r \le 1$ and there are real numbers $\mu_1 \le 0 \le \mu_2$ with $\mu_1 \le U^0_{i,j} \le \mu_2$ for all $i$, $j$, then $\mu_1 \le U^m_{i,j} \le \mu_2$ for all $m$, $i$, $j$.
:::

## 직관

네모난 밭의 풀을 벤다고 합시다. 모든 포기가 이웃 네 포기와 얽혀 있다고 보고 한꺼번에 풀려면 큰일입니다. 먼저 가로줄만 따라가며 줄마다 따로 베고, 다음에 세로줄만 따라가면 일이 줄 단위로 쪼개집니다. 이 방법이 그렇게 합니다.

정사각형에서 [[theta-scheme-for-the-heat-equation|크랭크–니컬슨 차분법]]을 그대로 쓰면 미지수 $(J - 1)^2$개가 한 연립방정식에 묶입니다. 번갈아 푸는 방법은 앞 반걸음에서 가로 방향만 새 값으로, 뒤 반걸음에서 세로 방향만 새 값으로 씁니다. 그러면 풀 것이 길이 $J - 1$인 줄 $2(J - 1)$개로 나뉘고, 줄마다 이웃한 세 미지수만 얽힌 삼중대각 연립방정식이라 소거법이 줄의 길이에 비례하는 일로 끝납니다.

반걸음 하나만 보면 한 방향은 음함수, 다른 방향은 양함수라서 안정성이 걱정됩니다. 그런데 두 반걸음을 이으면 가로 방향에도 세로 방향에도 음함수 반과 양함수 반이 한 번씩 들어갑니다. 그 결과 각 방향에 크랭크–니컬슨의 수 $g_\nu$가 하나씩 곱해지고, 둘 다 절댓값이 $1$보다 작습니다.

공짜는 아닙니다. 두 방향으로 나눈 대가로 (3)의 식에 $A_1A_2$가 든 항이 더 생깁니다. 다행히 이 항은 $U^{m+1} - U^m$에 걸려 있어 $k$의 거듭제곱이 하나 더 붙고, 오차의 차수를 떨어뜨리지 않습니다.

## 왜 올바른가

**(1)의 증명.** $j$를 정하면 $(I + \tfrac{r}{2}A_1)V = R$의 $(i, j)$번째 식에는 $V_{i-1,j}$, $V_{i,j}$, $V_{i+1,j}$만 있다. $V$의 $j$번째 줄에 대한 행렬은 $I + \tfrac{r}{2}A$이다. 대각성분은 $1 + r$이고 각 행의 나머지 성분의 절댓값의 합은 $r$ 이하이므로 [[strictly-diagonally-dominant-matrix|강한 대각우세]]이고 가역이다. 단계 4는 $i$와 $j$를 바꾼 것이다.

**(2)의 증명.** [[iterative-methods-examples|이산 라플라스 행렬과 반복법]]의 (1)에 의해 $A_1B^{\nu,\mu} = 4s_\nu B^{\nu,\mu}$, $A_2B^{\nu,\mu} = 4s_\mu B^{\nu,\mu}$이다. 절차의 네 단계를 따르면 $B^{\nu,\mu}$에 차례로 $1 - 2rs_\mu$, $(1 + 2rs_\nu)^{-1}$, $1 - 2rs_\nu$, $(1 + 2rs_\mu)^{-1}$이 곱해지고, 그 곱은 $g_\nu g_\mu$이다.

$\mathcal{U}$에 내적 $h^2\sum_{i=1}^{J-1}\sum_{j=1}^{J-1}U_{i,j}V_{i,j}$를 준다. $w_\nu$를 $i$번째 성분이 $\sin(\nu ih)$인 $\mathbb{R}^{J-1}$의 벡터라 하면 $B^{\nu,\mu}$와 $B^{\nu',\mu'}$의 내적은 $w_\nu$와 $w_{\nu'}$의 내적, $w_\mu$와 $w_{\mu'}$의 내적, $h^2$의 곱이다. [[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]의 (3)의 증명에서 보았듯이 $w_1, \dots, w_{J-1}$은 서로 직교하고 영벡터가 아니므로, $(J - 1)^2$개의 $B^{\nu,\mu}$는 서로 직교하고 영이 아니다. $\mathcal{U}$의 차원이 $(J - 1)^2$이므로 이들을 노름으로 나눈 것은 [[orthonormal-basis|정규직교 기저]]이다. $U^m$의 이 기저에서의 좌표에 $g_\nu g_\mu$를 곱하면 $U^{m+1}$의 좌표이고, $r > 0$, $s_\nu > 0$에서 $|g_\nu| < 1$이다. 그 항목의 (3)에 의해 노름의 제곱은 좌표의 제곱의 합이므로 늘지 않는다.

이 기저에서 $(I + \tfrac{r}{2}A_1)(I + \tfrac{r}{2}A_2)$는 좌표에 $(1 + 2rs_\nu)(1 + 2rs_\mu) \ge 1$을 곱한다. 따라서 이 사상은 가역이고 그 역사상 $P$는 모든 $U \in \mathcal{U}$에서 $\lVert PU \rVert_h \le \lVert U \rVert_h$이다. 이것을 (4)에서 쓴다.

**(3)의 증명.** 진술의 네 사상 $I \pm \tfrac{r}{2}A_1$, $I \pm \tfrac{r}{2}A_2$는 같은 기저에서 좌표에 수를 곱하는 사상이므로 서로 바꾸어 합성해도 같다. 단계 4의 식에 $I + \tfrac{r}{2}A_1$을 합성하고 단계 2의 식을 넣으면
$$
\begin{aligned}
&\Bigl( I + \frac{r}{2}A_1 \Bigr)\Bigl( I + \frac{r}{2}A_2 \Bigr)U^{m+1} \\
&\quad = \Bigl( I - \frac{r}{2}A_1 \Bigr)\Bigl( I + \frac{r}{2}A_1 \Bigr)V \\
&\quad = \Bigl( I - \frac{r}{2}A_1 \Bigr)\Bigl( I - \frac{r}{2}A_2 \Bigr)U^m
\end{aligned}
$$
이다. 왼쪽의 사상이 가역이므로 해는 하나뿐이다. 양쪽을 펼쳐 옮기면 둘째 식이 된다.

**(4)의 증명.** $M_5$까지의 편도함수는 다섯 번 연속미분가능한 함수의 것이므로 편미분의 순서를 바꾸어도 같다. $\widehat{u}^m$을 (3)의 둘째 식의 왼쪽에 넣고 $k$로 나눈 것을 $\rho^m \in \mathcal{U}$라 하자. 격자점 $(x, y) = (ih, jh)$에서 세 부분을 본다.

첫째, $s(t) = u(x, y, t)$라 하면 [[convergence-of-the-theta-scheme|θ-방법의 오차]]의 증명의 사다리꼴의 어림에 의해 $\tfrac{1}{k}(s(t_{m+1}) - s(t_m))$과 $\tfrac{1}{2}(s'(t_{m+1}) + s'(t_m))$의 차의 절댓값은 $\tfrac{k^2M_3}{12}$ 이하이다.

둘째, $\tfrac{r}{2k} = \tfrac{1}{2h^2}$이고 $u$가 경계에서 $0$이므로 $-h^{-2}A_1\widehat{u}^m$과 $-h^{-2}A_2\widehat{u}^m$은 보통의 이계 차분이다. 이들과 $\partial_1\partial_1u$, $\partial_2\partial_2u$의 차는 각각 $\tfrac{h^2M_4}{12}$ 이하이다([[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 (1)의 (i)). $s' = \partial_1\partial_1u + \partial_2\partial_2u$이므로 $\tfrac{1}{2h^2}(A_1 + A_2)(\widehat{u}^{m+1} + \widehat{u}^m)$과 $-\tfrac{1}{2}(s'(t_{m+1}) + s'(t_m))$의 차의 절댓값은 $\tfrac{h^2M_4}{6}$ 이하이다.

셋째, $w(x, y) = u(x, y, t_{m+1}) - u(x, y, t_m)$이라 하자. 두 번 연속미분가능한 함수 $\varphi$에서 [[taylor-theorem|테일러 정리]]의 (4)에 의해 $|\varphi(x + h) - 2\varphi(x) + \varphi(x - h)|$는 $h^2$과 $|\varphi''|$의 상한의 곱 이하이다. 이것을 $x$의 방향에 쓰고, 그 이계 도함수에 나타나는 $y$의 방향의 이계 차분에 다시 쓰면 $|(A_1A_2w)_{i,j}|$는 $h^4$과 $[0, \pi]^2$에서의 $|\partial_2^2\partial_1^2w|$의 상한의 곱 이하이다. [[mean-value-theorem|평균값 정리]]를 시각에 쓰면 그 상한은 $kM_5$ 이하이다. $\tfrac{r^2}{4k} = \tfrac{k}{4h^4}$이므로 이 부분의 절댓값은 $\tfrac{k^2M_5}{4}$ 이하이다.

세 부분을 더하면 $s'$의 항은 지워지고, $\rho^m$의 모든 성분의 절댓값은 진술의 괄호 안의 수 $\varepsilon$ 이하이다. 따라서 $\lVert \rho^m \rVert_h \le h(J - 1)\varepsilon \le \pi\varepsilon$이다.

$e^m = U^m - \widehat{u}^m$은
$$
\begin{aligned}
&\Bigl( I + \frac{r}{2}A_1 \Bigr)\Bigl( I + \frac{r}{2}A_2 \Bigr)e^{m+1} \\
&\quad = \Bigl( I - \frac{r}{2}A_1 \Bigr)\Bigl( I - \frac{r}{2}A_2 \Bigr)e^m \\
&\qquad - k\rho^m
\end{aligned}
$$
을 만족한다. 역사상 $P$를 합성하면 (2)에 의해 $\lVert e^{m+1} \rVert_h \le \lVert e^m \rVert_h + k\pi\varepsilon$이다. $e^0 = 0$에서 시작하는 귀납으로 결론을 얻는다.

**(5)의 증명.** 한 걸음에서 성립하면 된다. $R_{i,j} = (1 - r)U^m_{i,j} + \tfrac{r}{2}(U^m_{i,j+1} + U^m_{i,j-1})$이고 $r \le 1$이므로 $R$의 값은 $\mu_1$ 이상 $\mu_2$ 이하인 수들의 가중평균이다(경계의 값 $0$도 그 사이에 있다). $V$의 가장 큰 값 $V_{i,j}$가 $0$ 이하이면 $V \le \mu_2$이다. 양수이면 $(1 + r)V_{i,j} = R_{i,j} + \tfrac{r}{2}(V_{i+1,j} + V_{i-1,j}) \le \mu_2 + rV_{i,j}$에서 $V_{i,j} \le \mu_2$이다. 아래쪽도 같다. 단계 3과 4는 방향만 바꾼 것이다.

## 예시와 반례

:::example[처음부터 끝까지: 안쪽 점이 네 개인 격자의 한 걸음]
$J = 3$, $r = 1$이라 하고, $U^0_{1,1} = 225$, 나머지 세 점에서는 $0$이라 합시다. $225$는 나누어떨어지도록 고른 수입니다. 안쪽의 점은 $(1,1), (1,2), (2,1), (2,2)$입니다. 아래에서 행은 $i$, 열은 $j$입니다.

**쓸 수 있는가.** 정사각형이고 경계값이 $0$입니다.

**단계 1.** $R_{i,j} = (1 - r)U^0_{i,j} + \tfrac{r}{2}(U^0_{i,j+1} + U^0_{i,j-1})$이므로 $r = 1$에서는 같은 행에서 양옆에 있는 두 값의 평균입니다.
$$
R = \begin{pmatrix} 0 & 112.5 \\ 0 & 0 \end{pmatrix}
$$

**단계 2.** $j$마다 $2V_{1,j} - \tfrac{1}{2}V_{2,j} = R_{1,j}$, $-\tfrac{1}{2}V_{1,j} + 2V_{2,j} = R_{2,j}$를 풉니다. $j = 1$이면 오른쪽이 $0$이므로 $V_{1,1} = V_{2,1} = 0$입니다. $j = 2$이면 둘째 식에서 $V_{1,2} = 4V_{2,2}$이고 첫 식에 넣으면 $7.5V_{2,2} = 112.5$입니다.
$$
V = \begin{pmatrix} 0 & 60 \\ 0 & 15 \end{pmatrix}
$$

**단계 3.** 이번에는 같은 열에서 위아래에 있는 두 값의 평균입니다.
$$
R' = \begin{pmatrix} 0 & 7.5 \\ 0 & 30 \end{pmatrix}
$$

**단계 4.** $i$마다 같은 두 식을 $j$에 대하여 풉니다. $i = 1$이면 첫 식에서 $U_{1,2} = 4U_{1,1}$이고 $7.5U_{1,1} = 7.5$입니다. $i = 2$이면 $7.5U_{2,1} = 30$입니다.
$$
U^1 = \begin{pmatrix} 1 & 4 \\ 4 & 16 \end{pmatrix}
$$

**확인.** $s_1 = (\sin\tfrac{\pi}{6})^2 = \tfrac{1}{4}$, $s_2 = (\sin\tfrac{\pi}{3})^2 = \tfrac{3}{4}$이므로 $g_1 = \tfrac{1}{3}$, $g_2 = -\tfrac{1}{5}$입니다. $U^0$은 네 곱사인의 합의 $75$배이고, $\sin\tfrac{\pi}{3}\sin\tfrac{\pi}{3} = \tfrac{3}{4}$이므로 $U^1_{1,1} = 75 \cdot \tfrac{3}{4}(g_1 + g_2)^2 = 56.25 \cdot \tfrac{4}{225} = 1$입니다. 계산과 맞습니다.
:::

:::example[정사각형에서의 정확도와 걸음의 수]
$u(x, y, t) = \exp(-5t)\sin x\sin 2y$를 $t = 0.5$까지 $k = 0.5/J$로 계산한 최대 오차입니다. 마지막 열은 같은 시각까지 양함수 차분법이 안정하려면 필요한 걸음의 수($r \le \tfrac{1}{4}$)입니다.

| $J$ | 걸음 | 최대 오차 | 양함수의 걸음 |
|---|---|---|---|
| $10$ | $10$ | $5.07 \times 10^{-3}$ | $21$ |
| $20$ | $20$ | $1.30 \times 10^{-3}$ | $82$ |
| $40$ | $40$ | $3.24 \times 10^{-4}$ | $325$ |

$J$가 두 배가 될 때마다 오차가 약 $4$분의 $1$이 됩니다. 걸음의 수는 두 배만 늘어납니다.
:::

:::counterexample[격자비가 클 때 나오는 음의 값]
$J = 3$, $r = 2$이고 $U^0_{1,1} = 16$, 나머지가 $0$이면 한 걸음 뒤의 값은
$$
U^1 = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}
$$
입니다. 초깃값은 모두 $0$ 이상인데 두 점에서 음수가 됩니다. $r > 1$이라 (5)를 쓸 수 없습니다. 노름은 (2)대로 줄었습니다.
:::

:::counterexample[세 방향으로 단순히 늘린 방법]
세 차원에서 한 걸음을 셋으로 나누고, 첫 걸음에서는 첫째 방향만, 둘째 걸음에서는 둘째 방향만, 셋째 걸음에서는 셋째 방향만 새 값으로 쓴다고 합시다. 세 방향의 진동수가 모두 $J - 1$인 곱사인을 넣으면 $a = \tfrac{4r}{3}(\cos\tfrac{h}{2})^2$으로 두었을 때 작은 걸음마다 $\tfrac{1 - 2a}{1 + a}$가 곱해집니다. 한 방향이 새 값이고 두 방향이 앞의 값이기 때문입니다. $a > 2$이면 이 수는 $-1$보다 작습니다. 따라서 $r > \tfrac{3}{2}$을 고정하면 $J$가 충분히 클 때 이 성분이 걸음마다 커집니다. 두 방향일 때는 새 값과 앞의 값의 개수가 같아서 이런 일이 없었습니다.
:::

## 확인 질문

:::check[두 방향의 간격이 $h_1$, $h_2$로 다르면 무엇을 바꾸면 되는가? (2)의 결론은 남는가?]
$A_1$ 앞의 $r$을 $r_1 = k/h_1^2$으로, $A_2$ 앞의 $r$을 $r_2 = k/h_2^2$으로 바꿉니다. 곱사인에는 $\tfrac{1 - 2r_1s}{1 + 2r_1s} \cdot \tfrac{1 - 2r_2s'}{1 + 2r_2s'}$ 꼴의 수가 곱해지고 두 인수의 절댓값이 모두 $1$보다 작으므로 결론은 그대로입니다.
:::

:::check[(3)에서 더 생긴 항 $\tfrac{r^2}{4}A_1A_2(U^{m+1} - U^m)$을 $k$로 나누면 왜 $k^2$에 비례하는 크기가 되는가?]
매끄러운 해에서는 $A_1A_2$가 $h^4$을 하나 내놓고, $U^{m+1} - U^m$이 $k$를 하나 내놓습니다. 앞의 계수는 $\tfrac{r^2}{4k} = \tfrac{k}{4h^4}$이므로 곱하면 $h^4$이 지워지고 $k \cdot k$가 남습니다.
:::
