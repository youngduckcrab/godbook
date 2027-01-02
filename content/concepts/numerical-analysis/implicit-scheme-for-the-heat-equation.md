---
title: 열방정식의 음함수 차분법과 크랭크–니컬슨 차분법
title_en: Implicit and Crank–Nicolson Difference Schemes for the Heat Equation
aliases: [음함수 차분법, 크랭크–니컬슨 차분법, 반이산화, 선의 방법, implicit finite difference scheme, backward-time centered-space scheme, BTCS, Crank–Nicolson scheme, semidiscretization, method of lines]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M12", "65M20"]
level: undergrad
summary: "새 시각의 값을 연립일차방정식으로 정하는 음함수 차분법에서는 격자비가 무엇이든 격자 위의 최대 원리와 오차의 어림이 성립함을 증명한다. 자리만 격자로 바꾼 연립 상미분방정식에 오일러 방법과 후진 오일러 방법, 사다리꼴 방법을 쓰면 양함수 차분법과 음함수 차분법, 크랭크–니컬슨 차분법이 되는 것을 보이고, 양함수 차분법의 걸음의 제한을 이산 라플라스 행렬의 고윳값으로 다시 얻는다. 크랭크–니컬슨 차분법의 값은 노름이 커지지 않지만 최대 원리를 깨는 격자비가 있다."
requires: [set, function, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, mathematical-induction, power-of-a-real-number, maximum-of-finite-set, limit-of-sequence, higher-derivative, exponential-function, definition-of-pi, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, real-function-space, standard-inner-product, norm-in-inner-product-space, matrix, matrix-vector-product, matrix-product, invertible-matrix, self-adjoint-map, positive-definite-matrix, strictly-diagonally-dominant-matrix, iterative-methods-examples, one-step-method, euler-methods, absolute-stability-region, a-stability, explicit-scheme-for-the-heat-equation]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "An Implicit Scheme, Crank-Nicolson Scheme, finite_diff.tex:403-476; Stability Analysis with Fourier Transforms (von Neumann's Method), finite_diff.tex:2456-2475; Preliminaries of Linear Algebra, finite_diff.tex:3067-3095; Crank-Nicolson Scheme, finite_diff.tex:3721-4094; Exercises, finite_diff.tex:5402-5479"
    checked: original
    note: "음함수 차분식은 크랭크–니컬슨 차분식을 얻는 중간 단계로 나온다(430-435 행). 출처는 양함수 식과 음함수 식을 반씩 더해 크랭크–니컬슨 차분식을 만들고, (6)의 식이 계수가 1 이고 오른쪽 변이 0 인 경우이다. 출처의 α 는 이 항목의 r/2 이다. 3067-3095 행의 명제는 삼중대각행렬의 고윳값과 고유벡터를 구하고, (5)의 (ii)의 고윳값은 그 특별한 경우이다. 2456-2475 행은 푸리에 변환으로, 3881-3942 행은 두 행렬의 고윳값으로 크랭크–니컬슨 차분법이 격자비의 제한 없이 ℓ²-안정함을 보이고, 3954-4090 행은 √Δx 를 곱한 노름으로 잰 오차가 0 으로 감을 보인다. (6)은 노름이 커지지 않는다는 것까지만 A-안정한 방법과 경직된 방정식의 (4)로 얻고, 크랭크–니컬슨 차분법의 오차는 여기서 다루지 않고 항목 'θ-방법의 오차'에서 다룬다. 5402-5479 행의 연습문제는 α ≤ 1, 곧 r ≤ 2 라는 가정 아래 최댓값으로 재는 안정성을 묻는다. 풀이는 α 를 다시 이 항목의 r 로 정하고 r ≤ 1 에서 증명한다. 3737-3863 행의 국소 절단오차의 상수는 5/12 이다."
  - ref: vaes-numerical-analysis
    loc: "Absolute stability, notes/mainmatter/odes.typ:1106-1123"
    checked: original
    note: "포물형 방정식의 자리를 격자로 바꾸면 고윳값의 실수부가 음수인 행렬 A 의 방정식 x′ = Ax 가 되고, 격자를 잘게 할수록 A-안정이 쓸모 있다고 설명한다. (5)가 그 행렬과 고윳값을 열방정식에서 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$J \ge 2$인 정수, 양수 $k$, 간격 $h = \pi/J$, 격자비 $r = k/h^2$, 격자점 $(x_j, t_m) = (jh, mk)$, 격자함수와 그 가장자리 값, 양함수 차분법은 [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 것이다. $f : [0, \pi] \to \mathbb{R}$는 $f(0) = f(\pi) = 0$인 함수이다.

**음함수 차분법.** 실수 $V_{j,m}$($0 \le j \le J$, $m \ge 0$)이 $V_{j,0} = f(x_j)$, $V_{0,m+1} = V_{J,m+1} = 0$이고 $0$ 이상인 모든 정수 $m$과 $1 \le j \le J - 1$에서
$$
\begin{aligned}
&\frac{V_{j,m+1} - V_{j,m}}{k} \\
&= \frac{V_{j+1,m+1} - 2V_{j,m+1} + V_{j-1,m+1}}{h^2}
\end{aligned}
$$
을 만족할 때, $V$를 $f$에서 시작하는 열방정식의 **음함수 차분법**(implicit difference scheme)의 값이라 한다. 이 식은
$$
\begin{aligned}
&(1 + 2r)V_{j,m+1} \\
&\ - r(V_{j+1,m+1} + V_{j-1,m+1}) = V_{j,m}
\end{aligned}
$$
과 같다. 양함수 차분법과 달리 오른쪽의 이계 차분 몫을 새 시각에서 잰다.

$m_1$까지의 격자함수 $W$에 대하여 $1 \le j \le J - 1$, $0 \le m < m_1$에서
$$
\begin{aligned}
&(\mathsf{M}W)_{j,m} = \frac{W_{j,m+1} - W_{j,m}}{k} \\
&- \frac{W_{j+1,m+1} - 2W_{j,m+1} + W_{j-1,m+1}}{h^2}
\end{aligned}
$$
로 둔다. $\mathsf{M}V = 0$이다.

**행렬로 쓰기.** $A$를 크기가 $J - 1$인 [[iterative-methods-examples|이산 라플라스 행렬]], 곧 $(j, j)$ 성분이 $2$, $|j - l| = 1$인 $(j, l)$ 성분이 $-1$이고 나머지 성분이 $0$인 행렬이라 하고, $I$를 같은 크기의 단위행렬이라 하자. $j$번째 성분이 $f(x_j)$인 $\mathbb{R}^{J-1}$의 원소를 $\xi$로, $B = -h^{-2}A$로 쓴다. $\mathbb{R}^{J-1}$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. $J = 2$이면 $A$는 성분이 $2$인 $1 \times 1$ 행렬이다.

다음이 성립한다.

1. (값은 정확히 하나) $r$이 무엇이든 $f$에서 시작하는 음함수 차분법의 값 $V$가 정확히 하나 있다. $I + rA$는 [[invertible-matrix|가역]]이고, $j$번째 성분이 $V_{j,m}$인 벡터는 $\bigl( (I + rA)^{-1} \bigr)^m\xi$이다.
2. (음함수 차분법의 이산 최대 원리) $W$가 $m_1$까지의 격자함수라 하자. $r$에 대한 조건은 없다.
   - (i) $0$ 이상인 실수 $\beta$, $G$가 모든 가장자리 값에서 $|W_{j,m}| \le \beta$, $1 \le j \le J - 1$과 $0 \le m < m_1$에서 $|(\mathsf{M}W)_{j,m}| \le G$를 만족하면, 모든 $j$, $m$에서 $|W_{j,m}| \le \beta + t_mG$이다.
   - (ii) $\mathsf{M}W = 0$이고 모든 가장자리 값이 $\mu_1$ 이상 $\mu_2$ 이하이면, 모든 $j$, $m$에서 $\mu_1 \le W_{j,m} \le \mu_2$이다.
3. (오차) $T > 0$이고 함수 $u : [0, \pi] \times [0, T] \to \mathbb{R}$와 실수 $M_2$, $M_4$가 [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 (3)의 (가)–(라)를 만족한다고 하자. $r$이 무엇이든, $V$가 $f(x) = u(x, 0)$에서 시작하는 음함수 차분법의 값이면 $0 \le j \le J$이고 $t_m \le T$인 모든 $j$, $m$에서
   $$
   \begin{aligned}
   &|V_{j,m} - u(x_j, t_m)| \\
   &\quad \le t_m\Bigl( \frac{M_2k}{2} + \frac{M_4h^2}{12} \Bigr)
   \end{aligned}
   $$
   이다.
4. (사인함수에서 시작할 때) $\nu$가 자연수이고 $f(x) = \sin(\nu x)$이면 모든 $j$, $m$에서
   $$
   V_{j,m} = \frac{\sin(\nu x_j)}{\Bigl( 1 + 4r\bigl( \sin\frac{\nu h}{2} \bigr)^2 \Bigr)^m}
   $$
   이다.
5. (자리만 격자로 바꾼 방정식) $\mathbb{R}^{J-1}$의 연립 상미분방정식 $x' = Bx$를 구간 $[0, \infty)$에서 생각하고, 걸음이 $k$이고 $(0, \xi)$에서 시작하는 [[one-step-method|수치해]]를 본다.
   - (i) $j$번째 성분이 $U_{j,m}$인 벡터는 [[euler-methods|오일러 방법]]의 수치해의 $m$번째 값이고, $j$번째 성분이 $V_{j,m}$인 벡터는 후진 오일러 방법의 수치해의 $m$번째 값이다. 여기서 $U$는 $f$에서 시작하는 양함수 차분법의 값이다.
   - (ii) $B$는 [[self-adjoint-map|대칭행렬]]이고, 그 고윳값은 $1 \le j \le J - 1$인 $j$에 대한 $-\dfrac{4}{h^2}\bigl( \sin\tfrac{jh}{2} \bigr)^2$뿐이며 모두 음수이다. 가장 작은 것은 $-\dfrac{4}{h^2}\bigl( \cos\tfrac{h}{2} \bigr)^2$이다.
   - (iii) $J$와 $k$를 정했을 때, $f(0) = f(\pi) = 0$인 모든 $f$와 모든 $j$에서 $m \to \infty$일 때 $U_{j,m}$이 $0$으로 수렴하는 것은 정확히 $2r\bigl( \cos\tfrac{h}{2} \bigr)^2 < 1$일 때이다. $r \le \tfrac{1}{2}$이면 이 부등식은 모든 $J$에서 성립하고, $r > \tfrac{1}{2}$이면 자연수 $J_0$이 있어 $J_0$ 이상인 모든 $J$에서 성립하지 않는다.
   - (iv) $r$이 무엇이든 모든 $f$와 $j$에서 $m \to \infty$일 때 $V_{j,m}$은 $0$으로 수렴한다. 또 $\sum_{j=1}^{J-1} V_{j,m+1}^2 \le \sum_{j=1}^{J-1} V_{j,m}^2$이다.
6. (크랭크–니컬슨 차분법) $r$이 무엇이든 [[absolute-stability-region|사다리꼴 방법]]이 $x' = Bx$에서 걸음 $k$로 정의된다. $(0, \xi)$에서 시작하는 수치해의 $m$번째 값의 $j$번째 성분을 $Z_{j,m}$으로, $Z_{0,m} = Z_{J,m} = 0$으로 쓰면 $1 \le j \le J - 1$에서
   $$
   \begin{aligned}
   &(1 + r)Z_{j,m+1} \\
   &\ - \tfrac{r}{2}(Z_{j+1,m+1} + Z_{j-1,m+1}) \\
   &= (1 - r)Z_{j,m} \\
   &\quad + \tfrac{r}{2}(Z_{j+1,m} + Z_{j-1,m})
   \end{aligned}
   $$
   이다. 이 $Z$를 정하는 방법을 열방정식의 **크랭크–니컬슨 차분법**(Crank–Nicolson scheme)이라 한다. (iv)의 두 결론은 $Z$에서도 성립한다. 그러나 (2)의 (ii)와 같은 결론은 성립하지 않는다. $J = 2$, $r > 1$, $f(x_1) = 1$이면 가장자리 값은 모두 $0$ 이상 $1$ 이하인데 $Z_{1,1} = \dfrac{1 - r}{1 + r} < 0$이다.
:::

:::english
The integer $J \ge 2$, the positive number $k$, the spacing $h = \pi/J$, the mesh ratio $r = k/h^2$, the grid points $(x_j, t_m) = (jh, mk)$, grid functions with their edge values, and the explicit scheme are those of the entry on the explicit scheme for the heat equation. Let $f : [0, \pi] \to \mathbb{R}$ be a function with $f(0) = f(\pi) = 0$.

**The implicit scheme.** Suppose real numbers $V_{j,m}$ ($0 \le j \le J$, $m \ge 0$) satisfy $V_{j,0} = f(x_j)$, $V_{0,m+1} = V_{J,m+1} = 0$ and, for all integers $m \ge 0$ and $1 \le j \le J - 1$,
$$
\begin{aligned}
&\frac{V_{j,m+1} - V_{j,m}}{k} \\
&= \frac{V_{j+1,m+1} - 2V_{j,m+1} + V_{j-1,m+1}}{h^2}.
\end{aligned}
$$
Then $V$ is called the values of the **implicit difference scheme** for the heat equation starting from $f$. The equation is the same as
$$
\begin{aligned}
&(1 + 2r)V_{j,m+1} \\
&\ - r(V_{j+1,m+1} + V_{j-1,m+1}) = V_{j,m}.
\end{aligned}
$$
Unlike in the explicit scheme, the second difference quotient on the right is taken at the new time.

For a grid function $W$ up to $m_1$, put, for $1 \le j \le J - 1$ and $0 \le m < m_1$,
$$
\begin{aligned}
&(\mathsf{M}W)_{j,m} = \frac{W_{j,m+1} - W_{j,m}}{k} \\
&- \frac{W_{j+1,m+1} - 2W_{j,m+1} + W_{j-1,m+1}}{h^2}.
\end{aligned}
$$
We have $\mathsf{M}V = 0$.

**In matrix form.** Let $A$ be the discrete Laplacian matrix of size $J - 1$, that is, the matrix whose $(j, j)$ entries are $2$, whose $(j, l)$ entries with $|j - l| = 1$ are $-1$, and whose other entries are $0$, and let $I$ be the identity matrix of the same size. Write $\xi$ for the element of $\mathbb{R}^{J-1}$ whose $j$th component is $f(x_j)$, and $B = -h^{-2}A$. Give $\mathbb{R}^{J-1}$ the standard inner product and its norm $\lVert \cdot \rVert$. If $J = 2$, then $A$ is the $1 \times 1$ matrix with entry $2$.

The following hold.

1. (Exactly one set of values) Whatever $r$ is, there is exactly one $V$ that gives the values of the implicit scheme starting from $f$. The matrix $I + rA$ is invertible, and the vector with $j$th component $V_{j,m}$ is $\bigl( (I + rA)^{-1} \bigr)^m\xi$.
2. (Discrete maximum principle for the implicit scheme) Let $W$ be a grid function up to $m_1$. There is no condition on $r$.
   - (i) If the nonnegative numbers $\beta$, $G$ satisfy $|W_{j,m}| \le \beta$ for all edge values and $|(\mathsf{M}W)_{j,m}| \le G$ for $1 \le j \le J - 1$, $0 \le m < m_1$, then $|W_{j,m}| \le \beta + t_mG$ for all $j$, $m$.
   - (ii) If $\mathsf{M}W = 0$ and all edge values are at least $\mu_1$ and at most $\mu_2$, then $\mu_1 \le W_{j,m} \le \mu_2$ for all $j$, $m$.
3. (Error) Let $T > 0$, and let a function $u : [0, \pi] \times [0, T] \to \mathbb{R}$ and real numbers $M_2$, $M_4$ satisfy (a)–(d) in (3) of the entry on the explicit scheme. Whatever $r$ is, if $V$ denotes the values of the implicit scheme starting from $f(x) = u(x, 0)$, then for all $0 \le j \le J$ and all $m$ with $t_m \le T$,
   $$
   \begin{aligned}
   &|V_{j,m} - u(x_j, t_m)| \\
   &\quad \le t_m\Bigl( \frac{M_2k}{2} + \frac{M_4h^2}{12} \Bigr).
   \end{aligned}
   $$
4. (Starting from a sine function) If $\nu$ is a natural number and $f(x) = \sin(\nu x)$, then for all $j$, $m$
   $$
   V_{j,m} = \frac{\sin(\nu x_j)}{\Bigl( 1 + 4r\bigl( \sin\frac{\nu h}{2} \bigr)^2 \Bigr)^m}.
   $$
5. (The equation discretized in space only) Consider the system $x' = Bx$ of ordinary differential equations in $\mathbb{R}^{J-1}$ on the interval $[0, \infty)$, and numerical solutions with step size $k$ starting from $(0, \xi)$.
   - (i) The vector with $j$th component $U_{j,m}$ is the $m$th value of the numerical solution of Euler's method, and the vector with $j$th component $V_{j,m}$ is the $m$th value of that of the backward Euler method. Here $U$ denotes the values of the explicit scheme starting from $f$.
   - (ii) $B$ is a symmetric matrix, and its eigenvalues are exactly $-\dfrac{4}{h^2}\bigl( \sin\tfrac{jh}{2} \bigr)^2$ for $1 \le j \le J - 1$, all negative. The smallest is $-\dfrac{4}{h^2}\bigl( \cos\tfrac{h}{2} \bigr)^2$.
   - (iii) For fixed $J$ and $k$, $U_{j,m}$ converges to $0$ as $m \to \infty$ for every $f$ with $f(0) = f(\pi) = 0$ and every $j$ if and only if $2r\bigl( \cos\tfrac{h}{2} \bigr)^2 < 1$. If $r \le \tfrac{1}{2}$, this inequality holds for every $J$; if $r > \tfrac{1}{2}$, there is a natural number $J_0$ such that it fails for every $J \ge J_0$.
   - (iv) Whatever $r$ is, $V_{j,m}$ converges to $0$ as $m \to \infty$ for every $f$ and $j$. Moreover $\sum_{j=1}^{J-1} V_{j,m+1}^2 \le \sum_{j=1}^{J-1} V_{j,m}^2$.
6. (The Crank–Nicolson scheme) Whatever $r$ is, the trapezoidal method with step size $k$ is defined for $x' = Bx$. Write $Z_{j,m}$ for the $j$th component of the $m$th value of the numerical solution starting from $(0, \xi)$, and $Z_{0,m} = Z_{J,m} = 0$. Then for $1 \le j \le J - 1$
   $$
   \begin{aligned}
   &(1 + r)Z_{j,m+1} \\
   &\ - \tfrac{r}{2}(Z_{j+1,m+1} + Z_{j-1,m+1}) \\
   &= (1 - r)Z_{j,m} \\
   &\quad + \tfrac{r}{2}(Z_{j+1,m} + Z_{j-1,m}).
   \end{aligned}
   $$
   The scheme determining $Z$ is called the **Crank–Nicolson scheme** for the heat equation. Both conclusions of (iv) hold for $Z$ as well. However, a conclusion like (ii) of (2) does not hold: if $J = 2$, $r > 1$ and $f(x_1) = 1$, then all edge values lie between $0$ and $1$, but $Z_{1,1} = \dfrac{1 - r}{1 + r} < 0$.
:::

## 직관

[[explicit-scheme-for-the-heat-equation|양함수 차분법]]은 앞 시각의 굽은 정도로 새 값을 정합니다. 음함수 차분법은 새 시각의 굽은 정도를 씁니다. 그러면 새 값들이 서로 얽혀서 걸음마다 연립일차방정식을 풀어야 하지만, 격자비의 제한이 없어집니다. 까닭은 식을 $V_{j,m+1}$에 대해 풀어 보면 보입니다. 새 값은 앞 시각의 값 $V_{j,m}$과 새 시각의 두 이웃의 값에 무게 $\tfrac{1}{1 + 2r}$, $\tfrac{r}{1 + 2r}$, $\tfrac{r}{1 + 2r}$을 준 가중평균입니다. 이 무게는 $r$이 아무리 커도 양수입니다.

연립방정식의 행렬 $I + rA$는 대각성분과 그 옆의 성분만 $0$이 아니어서, 가우스 소거에서 행마다 바로 아래 한 행만 고치면 됩니다. 그래서 한 걸음의 셈의 횟수는 $J$의 상수배로 충분합니다. 한 걸음의 값은 양함수 차분법보다 비싸지만 걸음의 수를 자유롭게 정할 수 있습니다.

(5)는 두 방법을 앞의 항목들과 잇습니다. 시각은 그대로 두고 자리만 격자로 바꾸면 열방정식은 안쪽 점의 온도 $J - 1$개에 대한 연립 상미분방정식 $x' = Bx$가 됩니다. 이 행렬의 고윳값은 $J$가 크면 $-1$ 근처부터 $-4/h^2$ 근처까지 퍼져 있고, 격자를 잘게 할수록 폭이 넓어집니다. [[a-stability|A-안정한 방법과 경직된 방정식]]의 직관에서 말한 상황이 격자를 잘게 하는 것만으로 저절로 생깁니다. 양함수 차분법의 제한 $r \le \tfrac{1}{2}$은 오일러 방법의 절대 안정 영역이 원판이라는 사실의 다른 모습입니다.

크랭크–니컬슨 차분법은 두 시각의 굽은 정도를 평균합니다. 이 항목은 이 방법의 값이 노름으로 재어 커지지 않는다는 것까지 증명하고, 오차의 어림은 다루지 않습니다.

## 증명

:::idea
(2)는 새 시각의 값 가운데 가장 큰 것을 갖는 자리를 보고 그 자리의 식을 읽는다. (3)은 양함수 차분법과 같은 증명이고 미분계수를 새 시각에서 재는 것만 다르다. (5)와 (6)은 이산 라플라스 행렬의 고윳값과 [[a-stability|A-안정한 방법과 경직된 방정식]]을 합친 것이다.
:::

:::hint
$|W_{j,m+1}|$이 가장 큰 안쪽 자리 $j$에서 $(1 + 2r)W_{j,m+1}$을 다른 값들로 적어 보세요.
:::

:::hint
$1 - 2r$이 나오던 자리에 무엇이 나옵니까? 이웃의 값은 가장 큰 값을 넘지 않습니다.
:::

:::proof
**(1).** $j$번째 성분이 $V_{j,m}$인 벡터를 $V_{(m)} \in \mathbb{R}^{J-1}$로 쓴다. $V_{0,m+1} = V_{J,m+1} = 0$이므로 조건은 $V_{(0)} = \xi$이고 모든 $m$에서
$$
(I + rA)V_{(m+1)} = V_{(m)}
$$
이라는 것이다. $I + rA$의 대각성분은 $1 + 2r$이고 각 행에서 나머지 성분의 절댓값의 합은 $2r$ 이하이므로, 이 행렬은 [[strictly-diagonally-dominant-matrix|강한 대각우세]]이고 그 항목의 (2)에 의해 가역이다. 따라서 $V_{(m+1)}$은 $V_{(m)}$으로 정확히 하나로 정해지고, 귀납으로 식을 얻는다.

**(2).** $\mathsf{M}W$의 정의를 풀어 쓰면 $1 \le j \le J - 1$, $0 \le m < m_1$에서
$$
\begin{aligned}
&(1 + 2r)W_{j,m+1} = W_{j,m} \\
&\quad + r(W_{j+1,m+1} + W_{j-1,m+1}) \\
&\quad + k(\mathsf{M}W)_{j,m}
\end{aligned}
$$
이다.

(i) $m$에 대한 귀납이다. $m = 0$이면 모두 가장자리 값이다. 어떤 $m < m_1$에서 모든 $j$에 대하여 $|W_{j,m}| \le \beta + t_mG$라 하고, $\mu$를 $0 \le j \le J$에 걸친 $|W_{j,m+1}|$의 [[maximum-of-finite-set|최댓값]]이라 하자. $\mu$가 $j = 0$이나 $j = J$에서의 값이면 $\mu \le \beta$이다. 그렇지 않으면 $1 \le j \le J - 1$인 어떤 $j$에서 $\mu = |W_{j,m+1}|$이고, 위의 식에서
$$
\begin{aligned}
(1 + 2r)\mu &\le (\beta + t_mG) \\
&\quad + 2r\mu + kG
\end{aligned}
$$
이므로 $\mu \le \beta + t_{m+1}G$이다.

(ii) 역시 귀납이다. 모든 $j$에서 $\mu_1 \le W_{j,m} \le \mu_2$라 하고 $\mu$를 $W_{j,m+1}$ 가운데 가장 큰 수라 하자. 끝에서의 값이면 $\mu \le \mu_2$이고, 안쪽 $j$에서의 값이면 $(1 + 2r)\mu \le \mu_2 + 2r\mu$이므로 역시 $\mu \le \mu_2$이다. 가장 작은 수도 부등호의 방향을 바꾼 같은 논법으로 $\mu_1$ 이상이다.

**(3).** $t_m \le T$인 $m$을 정한다. $m = 0$이면 양쪽이 $0$이므로 $m \ge 1$이라 하고 $m_1 = m$으로 둔다. $0 \le l \le m_1$에서 $v_{j,l} = u(x_j, t_l)$, $E = V - v$로 두면 $E$의 가장자리 값은 모두 $0$이고 $\mathsf{M}E = -\mathsf{M}v$이다. $1 \le j \le J - 1$, $0 \le l < m_1$에서 점 $(x_j, t_{l+1})$의 (다)의 등식을 빼면, $(\mathsf{M}v)_{j,l}$은 시각의 차분 몫과 $t_{l+1}$에서의 미분계수의 차이에서 시각 $t_{l+1}$의 이계 차분 몫과 $2$계 도함수의 값의 차이를 뺀 것이다. [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 (1)의 (ii)를 $t = t_{l+1}$, $t' = t_l$로, (i)을 $p = x_j$, $\delta = h$로 쓰면 두 차이의 절댓값은 각각 $\tfrac{1}{2}M_2k$, $\tfrac{1}{12}M_4h^2$ 이하이다. (2)의 (i)을 $\beta = 0$, $G = \tfrac{1}{2}M_2k + \tfrac{1}{12}M_4h^2$으로 $E$에 쓴다.

**(4).** $q = 1 + 4r\bigl( \sin\tfrac{\nu h}{2} \bigr)^2 = 1 + 2r - 2r\cos(\nu h)$이고 $q \ge 1$이다([[trigonometric-addition-formulas|덧셈정리]]의 (3)). $w_j = \sin(\nu x_j)$로 두면 덧셈정리에 의해 $w_{j+1} + w_{j-1} = 2\cos(\nu h)w_j$이므로 $(1 + 2r)w_j - r(w_{j+1} + w_{j-1}) = qw_j$이다. 따라서 $q^{-m}w_j$는 음함수 차분법의 식을 만족하고, $j = 0$, $J$에서 $0$이며 $m = 0$에서 $f(x_j)$이다. (1)에 의해 이것이 $V_{j,m}$이다.

**(5).** (i) $kB = -rA$이다. 양함수 차분법의 식은 $j$번째 성분이 $U_{j,m}$인 벡터에 $I - rA = I + kB$를 곱하면 다음 시각의 벡터가 된다는 것이고, [[euler-methods|오일러 방법과 후진 오일러 방법]]의 (6)의 (i)에 의해 이것이 오일러 방법의 수치해이다. 같은 (6)의 (ii)에 의해 후진 오일러 방법은 $I - kB = I + rA$가 가역이므로 정의되고, 수치해는 (1)의 식과 같다.

(ii) [[iterative-methods-examples|이산 라플라스 행렬과 반복법]]의 (1)을 $n = J - 1$에 쓰면 $\theta = \pi/J = h$이고, $A$는 대칭이며 고윳값은 $1 \le j \le J - 1$에서의 $2 - 2\cos(jh) = 4\bigl( \sin\tfrac{jh}{2} \bigr)^2$뿐이고 $j$가 커질 때 커지는 양수이다. $-h^{-2}$을 곱하면 $B$의 고윳값이다. $j = J - 1$이면 $\tfrac{jh}{2} = \tfrac{\pi}{2} - \tfrac{h}{2}$이므로 $\sin\tfrac{jh}{2} = \cos\tfrac{h}{2}$이다.

(iii) $f(x_1), \dots, f(x_{J-1})$은 아무렇게나 줄 수 있으므로 $\xi$는 $\mathbb{R}^{J-1}$의 아무 원소나 될 수 있다. 벡터의 모든 성분이 $0$으로 수렴하는 것은 노름이 $0$으로 수렴하는 것과 같다. (i), (ii)와 [[a-stability|A-안정한 방법과 경직된 방정식]]의 (3)의 (i)에 의해, 모든 수치해가 $0$으로 가는 것은 정확히 $k < 2/K$, $K = \tfrac{4}{h^2}\bigl( \cos\tfrac{h}{2} \bigr)^2$일 때이고, 이것은 $2r\bigl( \cos\tfrac{h}{2} \bigr)^2 < 1$과 같다. $0 < \tfrac{h}{2} \le \tfrac{\pi}{4}$이므로 $0 < \bigl( \cos\tfrac{h}{2} \bigr)^2 < 1$이고, $r \le \tfrac{1}{2}$이면 부등식이 성립한다. $r > \tfrac{1}{2}$이면 $\bigl( \cos\tfrac{h}{2} \bigr)^2 = 1 - \bigl( \sin\tfrac{h}{2} \bigr)^2 \ge 1 - \tfrac{\pi^2}{4J^2}$이므로, $J^2 \ge \tfrac{r\pi^2}{2(2r - 1)}$이면 $2r\bigl( \cos\tfrac{h}{2} \bigr)^2 \ge 2r - \tfrac{r\pi^2}{2J^2} \ge 1$이다.

(iv) 앞부분은 (ii)와 [[a-stability|A-안정한 방법과 경직된 방정식]]의 (3)의 (ii)에서 나온다. [[iterative-methods-examples|이산 라플라스 행렬과 반복법]]의 (1)에 의해 $A$는 [[positive-definite-matrix|양의 정부호]]이므로 모든 $x$에서 $\langle Bx, x \rangle = -h^{-2}\langle Ax, x \rangle \le 0$이다. [[a-stability|A-안정한 방법과 경직된 방정식]]의 (4)에 의해 $\lVert V_{(m+1)} \rVert \le \lVert V_{(m)} \rVert$이고, 제곱하면 뒷부분이다.

**(6).** (iv)의 증명과 같이 $\langle Bx, x \rangle \le 0$이므로 [[a-stability|A-안정한 방법과 경직된 방정식]]의 (3)의 (ii)와 (4)에 의해 사다리꼴 방법이 정의되고 모든 수치해가 $0$으로 가며 노름이 커지지 않는다. 한 걸음의 방정식은 $Z_{(m+1)} = Z_{(m)} + \tfrac{k}{2}B(Z_{(m)} + Z_{(m+1)})$, 곧
$$
\begin{aligned}
&\bigl( I + \tfrac{r}{2}A \bigr)Z_{(m+1)} \\
&\quad = \bigl( I - \tfrac{r}{2}A \bigr)Z_{(m)}
\end{aligned}
$$
이고, $j$번째 성분을 적으면 진술의 식이다. $J = 2$이면 이웃이 모두 끝이라 식은 $(1 + r)Z_{1,1} = (1 - r)Z_{1,0}$이고 $Z_{1,0} = f(x_1) = 1$이다.
:::

## 예시와 반례

:::example[같은 시각까지 두 걸음과 스무 걸음]
$J = 10$, $f(x) = \sin x$, $t = 10h^2 \approx 0.98696$이면 막대 가운데의 참값은 약 $0.3727$입니다.

- $r = \tfrac{1}{2}$로 $20$걸음을 간 양함수 차분법: $0.3665$, 오차 $-0.0062$
- $r = \tfrac{1}{2}$로 $20$걸음을 간 음함수 차분법: $0.3846$, 오차 $0.0118$
- $r = 5$로 $2$걸음을 간 음함수 차분법: $0.4508$, 오차 $0.0781$
- $r = 5$로 $2$걸음을 간 크랭크–니컬슨 차분법: $0.3682$, 오차 $-0.0045$

$r = 5$인 양함수 차분법은 (5)의 (iii)의 조건을 만족하지 않습니다. 음함수 차분법은 두 걸음으로 갈 수 있지만 오차가 큽니다. (3)의 어림은 $r = 5$에서 약 $0.252$입니다. 격자비의 제한이 없다는 것은 $k$가 커도 오차가 작다는 뜻이 아닙니다.
:::

:::example[부호가 번갈아 바뀌는 성분]
앞의 격자에서 $r = 5$이고 $f(x) = \sin(9x)$이면 이웃한 안쪽 점에서 값의 부호가 바뀝니다. 한 걸음에 곱하는 수는 음함수 차분법에서 $\bigl( 1 + 20(\cos\tfrac{\pi}{20})^2 \bigr)^{-1} \approx 0.0488$, 크랭크–니컬슨 차분법에서 약 $-0.814$입니다. 뒤의 방법에서 이 성분은 $0$으로 가지만 걸음마다 부호를 바꾸며 천천히 줄어듭니다. [[a-stability|A-안정한 방법과 경직된 방정식]]의 (5)에서 본 두 함수의 차이입니다.
:::

:::counterexample[최댓값이 유지되지 않는 크랭크–니컬슨 차분법의 한 걸음]
$J = 2$, $r = 3$, $f(x_1) = 1$이면 크랭크–니컬슨 차분법의 첫 걸음은 $\tfrac{1 - 3}{1 + 3} = -\tfrac{1}{2}$입니다. 처음과 양 끝의 온도가 모두 $0$ 이상인데 음수인 온도가 나왔습니다. 음함수 차분법의 값은 $\tfrac{1}{1 + 2 \cdot 3} = \tfrac{1}{7}$입니다. 노름이 커지지 않는다는 것과 값이 처음 범위 안에 머문다는 것은 다른 성질입니다.
:::

## 확인 질문

:::check[$f(x) = \sin x$에서 시각 $1$까지 한 걸음($k = 1$)에 간다. $J$를 짝수로 아주 크게 하면 막대 가운데의 음함수 차분법의 값은 참값 $\exp(-1)$에 가까워지는가?]
그렇지 않습니다. (4)에 의해 값은 $\bigl( 1 + 4r(\sin\tfrac{h}{2})^2 \bigr)^{-1}$이고 $4r(\sin\tfrac{h}{2})^2 \le 4 \cdot \tfrac{1}{h^2} \cdot \tfrac{h^2}{4} = 1$이므로 $J$가 무엇이든 $\tfrac{1}{2}$ 이상입니다. 참값은 약 $0.368$입니다. (3)의 어림에서 $\tfrac{1}{2}M_2k$는 $J$를 키워도 줄지 않습니다. 자리와 시각의 간격을 함께 줄여야 합니다.
:::

:::check[음함수 차분법에서 $k = h$로 잡으면 시각 $T$까지의 걸음 수와 (3)의 어림은 $J$에 따라 어떻게 되는가?]
걸음 수는 $T/k = TJ/\pi$ 정도로 $J$에 비례합니다. 어림은 $T\bigl( \tfrac{1}{2}M_2h + \tfrac{1}{12}M_4h^2 \bigr)$이므로 $J$를 키울 때 $\tfrac{1}{J}$의 상수배 이하로 줄어듭니다. 이때 $r = \tfrac{1}{h} \ge \tfrac{2}{\pi} > \tfrac{1}{2}$이므로, 같은 간격의 양함수 차분법에는 오차의 어림을 쓸 수 없습니다. $r \le \tfrac{1}{2}$을 지키는 양함수 차분법은 걸음 수가 $J^2$에 비례하고 어림이 $\tfrac{1}{J^2}$의 상수배 이하입니다.
:::
