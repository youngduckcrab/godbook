---
written_by: Claude
status: reviewed
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "6.7절 연습문제 6.7.3의 보기, p.118 — 문제 '이어 붙인 두 계에서 사라지는 극'의 3과 같은 발상(인수 s − 1 이 약분되어 입출력 안정하지만 상태의 방정식은 안정하지 않은 계). 출처는 전달함수 하나를 주고, 여기서는 두 계를 이어 붙일 때 이런 일이 생기는 조건을 구한다"
added: 2026-12-31
---

:::exercise[두 번 거른 신호]
$x_1' = -x_1 + u$, $x_2' = x_1 - 2x_2$이고 출력이 $y = x_2$인 계를 생각하자.

1. 전달함수 $G$를 구하고, 충격응답 $h(t)$와 마르코프 매개변수 $h_k$를 구하라.
2. $u(t) = \cos(\sqrt{2}\,t)$를 오래 넣으면 출력은 어떤 함수에 가까워지는가?
3. 모든 $t \ge 0$에서 $|u(t)| \le 1$이면 영상태 출력의 절댓값은 얼마를 넘지 못하는가?
:::

:::solution
$A = \begin{pmatrix} -1 & 0 \\ 1 & -2 \end{pmatrix}$, $b = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $c = \begin{pmatrix} 0 & 1 \end{pmatrix}$이다.

**1.** $p_A = (X + 1)(X + 2)$이고 $XI_2 - A = \begin{pmatrix} X + 1 & 0 \\ -1 & X + 2 \end{pmatrix}$의 수반행렬의 $(2, 1)$ 성분은 $1$이므로
$$
\begin{aligned}
G &= \frac{1}{(X + 1)(X + 2)} \\
&= \frac{1}{X + 1} - \frac{1}{X + 2}
\end{aligned}
$$
이다. 둘째 식은 $\operatorname{diag}(-1, -2)$, $\begin{pmatrix} 1 \\ 1 \end{pmatrix}$, $\begin{pmatrix} 1 & -1 \end{pmatrix}$로 된 계의 전달함수이다. 전달함수가 같으면 [[impulse-response-and-markov-parameters|충격응답과 마르코프 매개변수]]의 (3)에 의해 충격응답과 마르코프 매개변수도 같으므로, 이 계에서 계산하여
$$
\begin{aligned}
h(t) &= \exp(-t) - \exp(-2t), \\
h_k &= (-1)^k - (-2)^k
\end{aligned}
$$
를 얻는다.

**2.** $A$의 고윳값은 $-1$, $-2$이므로 $A$는 후르비츠 행렬이다. $\omega = \sqrt{2}$이면
$$
\begin{aligned}
G(i\omega) &= \frac{1}{(2 - \omega^2) + 3i\omega} \\
&= \frac{1}{3\sqrt{2}\,i} = -\frac{i}{3\sqrt{2}}
\end{aligned}
$$
이다. 충격응답과 마르코프 매개변수의 (4)를 $w = 1$에 쓰면, 처음 상태가 무엇이든 출력과
$$
\begin{aligned}
&\operatorname{Re}\Bigl(-\frac{i}{3\sqrt{2}}\exp(i\sqrt{2}\,t)\Bigr) \\
&\quad = \frac{\sin(\sqrt{2}\,t)}{3\sqrt{2}}
\end{aligned}
$$
의 차가 $0$으로 간다. 출력은 입력보다 한 주기의 $\tfrac{1}{4}$만큼 늦고 폭은 $\tfrac{1}{3\sqrt{2}}$이다.

**3.** $t \ge 0$에서 $h(t) \ge 0$이므로 $\int_0^\infty |h(t)|\,dt = 1 - \tfrac{1}{2} = \tfrac{1}{2}$이다. [[input-output-stability|입출력 안정성]]의 (1)에 의해 $|y(t)| \le \tfrac{1}{2}$이다.
:::

:::exercise[이어 붙인 두 계에서 사라지는 극]
$(A_1, b_1, c_1)$과 $(A_2, b_2, c_2)$는 입력과 출력이 하나씩인 차수 $n_1$, $n_2$의 계이고 전달함수 $G_1$, $G_2$는 $0$이 아니다. 앞 계의 출력을 뒤 계의 입력으로 넣은 계는
$$
\begin{gathered}
A = \begin{pmatrix} A_1 & O \\ b_2c_1 & A_2 \end{pmatrix}, \\
b = \begin{pmatrix} b_1 \\ 0 \end{pmatrix}, \quad c = \begin{pmatrix} 0 & c_2 \end{pmatrix}
\end{gathered}
$$
이다. $j = 1, 2$에서 $N_j = c_j\operatorname{adj}(XI_{n_j} - A_j)b_j$라 하자.

1. $(A, b, c)$의 전달함수가 $G_2G_1$임을 보여라.
2. 두 계가 모두 최소라 하자. $(A, b, c)$가 최소인 것은 정확히 $N_1$과 $p_{A_2}$에 공통인 복소수 근이 없고 $N_2$와 $p_{A_1}$에도 없을 때임을 보여라.
3. $G_1 = \dfrac{X - 1}{(X + 1)^2}$과 $G_2 = \dfrac{1}{X - 1}$의 실현을
   $$
   \begin{gathered}
   A_1 = \begin{pmatrix} 0 & 1 \\ -1 & -2 \end{pmatrix}, \\
   b_1 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}, \quad
   c_1 = \begin{pmatrix} -1 & 1 \end{pmatrix}
   \end{gathered}
   $$
   과 $(1, 1, 1)$로 잡아 이어 붙이자. 이 계가 입출력 안정하지만 $A$는 후르비츠 행렬이 아님을 보이고, 어떤 제어로도 막을 수 없는 상태의 움직임을 찾아라.
:::

:::solution
**1.** $\mathbb{R}(X)$ 위에서 계산한다. $\xi_1 = (XI_{n_1} - A_1)^{-1}b_1$, $\xi_2 = (XI_{n_2} - A_2)^{-1}b_2c_1\xi_1$이라 하고 $\xi_1$ 뒤에 $\xi_2$를 이어 붙인 벡터를 $\xi$라 하자. $(XI_{n_1+n_2} - A)\xi$의 위쪽은 $(XI_{n_1} - A_1)\xi_1 = b_1$이고 아래쪽은
$$
-b_2c_1\xi_1 + (XI_{n_2} - A_2)\xi_2 = 0
$$
이다. 따라서 $\xi = (XI_{n_1+n_2} - A)^{-1}b$이고, 전달함수는
$$
\begin{aligned}
c\,\xi &= c_2(XI_{n_2} - A_2)^{-1}b_2 \\
&\quad \cdot c_1(XI_{n_1} - A_1)^{-1}b_1 \\
&= G_2G_1
\end{aligned}
$$
이다.

**2.** $A$는 블록 삼각행렬이므로 $p_A = p_{A_1}p_{A_2}$이다. $N = c\operatorname{adj}(XI_{n_1+n_2} - A)b$라 하면
$$
N = p_AG_2G_1 = N_1N_2
$$
이다. $G_2G_1 \ne 0$이므로 [[poles-of-a-transfer-function|전달함수의 극]]의 (3)에 의해 $(A, b, c)$가 최소인 것은 $N_1N_2$와 $p_{A_1}p_{A_2}$에 공통인 복소수 근이 없는 것과 같다. $s$가 공통근이면 $N_1(s)$, $N_2(s)$ 가운데 하나와 $p_{A_1}(s)$, $p_{A_2}(s)$ 가운데 하나가 $0$이다. 두 계가 최소이므로 같은 (3)에 의해 $N_1(s) = p_{A_1}(s) = 0$이거나 $N_2(s) = p_{A_2}(s) = 0$인 일은 없다. 따라서 공통근이 있는 것은 $N_1(s) = p_{A_2}(s) = 0$이거나 $N_2(s) = p_{A_1}(s) = 0$인 $s$가 있는 것과 같다.

**3.** 1에 의해 전달함수는
$$
G_2G_1 = \frac{1}{(X + 1)^2}
$$
이고 극은 $-1$뿐이다. [[input-output-stability|입출력 안정성]]의 (3)에 의해 이 계는 입출력 안정하다. 그러나 $p_A = (X + 1)^2(X - 1)$이므로 $1$은 $A$의 고윳값이고 $A$는 후르비츠 행렬이 아니다.

상태의 방정식은 $x_1' = x_2$, $x_2' = -x_1 - 2x_2 + u$, $x_3' = -x_1 + x_2 + x_3$이다. 따라서
$$
\begin{aligned}
(x_1 - x_3)' &= x_2 + x_1 - x_2 - x_3 \\
&= x_1 - x_3
\end{aligned}
$$
이고, 어떤 제어를 넣어도 $x_1(t) - x_3(t) = \exp(t)(x_1(0) - x_3(0))$이다. 처음에 $x_1(0) \ne x_3(0)$이면 상태는 유계일 수 없다. 앞 계의 분자로 뒤 계의 불안정한 극을 지우는 것은 식에서만 지우는 것이다.
:::

:::exercise[전치한 계와 대칭행렬]
$(A, b, c)$는 입력과 출력이 하나씩인 최소인 계이고 차수는 $n$, 전달함수는 $0$이 아니라고 하자.

1. $A^T = P^{-1}AP$, $c^T = P^{-1}b$, $b^T = cP$인 가역행렬 $P$가 정확히 하나 있고, 그 $P$가 대칭행렬임을 보여라.
2. 1의 $P$가 양의 정부호이면 $A$의 특성다항식의 복소수 근이 모두 실수임을 보여라.
3. $A = \begin{pmatrix} 0 & 1 \\ -5 & -1 \end{pmatrix}$, $b = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, $c = \begin{pmatrix} 1 & 0 \end{pmatrix}$일 때 $P$를 구하고 2와 견주어라.
:::

:::solution
**1.** $(A^T, c^T, b^T)$의 전달함수는 $1 \times 1$ 행렬의 전치를 생각하면
$$
\begin{aligned}
&b^T(XI_n - A^T)^{-1}c^T \\
&\quad = \bigl(c(XI_n - A)^{-1}b\bigr)^T
\end{aligned}
$$
로 $(A, b, c)$의 것과 같다. 두 계는 마르코프 매개변수가 같고([[impulse-response-and-markov-parameters|충격응답과 마르코프 매개변수]]의 (3)) 차수가 같으므로 둘 다 같은 열의 최소 실현이다. [[minimal-realization|최소 실현]]의 (2)에 의해 그런 $P$가 정확히 하나 있다.

세 식을 $PA^T = AP$, $Pc^T = b$, $cP = b^T$로 고쳐 쓰고 전치하면
$$
\begin{gathered}
AP^T = P^TA^T, \\
cP^T = b^T, \quad P^Tc^T = b
\end{gathered}
$$
이다. 가역행렬 $P^T$도 같은 세 식을 만족하므로, $P$가 하나뿐이라는 것에서 $P^T = P$이다.

**2.** $P$가 양의 정부호이면 [[positive-semidefinite-square-root|양의 준정부호 제곱근]]의 (1)과 (4)에 의해 $S^2 = P$인 가역인 대칭행렬 $S$가 있다. $AP = PA^T$, 곧 $AS^2 = S^2A^T$의 왼쪽과 오른쪽에 $S^{-1}$을 곱하면
$$
S^{-1}AS = SA^TS^{-1}
$$
이다. 오른쪽은 왼쪽의 전치이므로 $S^{-1}AS$는 대칭행렬이다. [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 이 행렬은 실수인 대각행렬과 닮았고, $A$도 그렇다. 닮은 행렬은 특성다항식이 같으므로 $A$의 특성다항식은 실수인 근을 갖는 일차식의 곱이다.

**3.** $Pc^T = b$에서 $P$의 첫째 열은 $(0, 1)$이다. $P$가 대칭이므로 $P = \begin{pmatrix} 0 & 1 \\ 1 & r \end{pmatrix}$이고
$$
\begin{aligned}
AP &= \begin{pmatrix} 1 & r \\ -1 & -5 - r \end{pmatrix}, \\
PA^T &= \begin{pmatrix} 1 & -1 \\ r & -5 - r \end{pmatrix}
\end{aligned}
$$
이므로 $r = -1$이다. 1에 의해 $P$는 있으므로 $P = \begin{pmatrix} 0 & 1 \\ 1 & -1 \end{pmatrix}$이다. $p_A = X^2 + X + 5$의 판별식은 $-19 < 0$이고 근은 실수가 아니다. 2에 의해 $P$는 양의 정부호일 수 없고, 실제로 $\det P = -1$이다. 이 계는 어떤 좌표에서도 $A$가 대칭이고 $c = b^T$인 꼴이 되지 않는다. 그런 좌표가 있으면 $A$의 특성다항식의 근이 모두 실수이기 때문이다.
:::

:::exercise[제곱수로 만든 두 수열]
아래의 수열은 $m = p = 1$인 열 $(h_k)_{k \ge 0}$으로 본다.

1. $h_k = k^2$의 최소 실현의 차수와 전달함수를 구하라.
2. 1의 수열에서 $h_0$만 $1$로 바꾸면 최소 실현의 차수는 얼마가 되는가?
3. $k$가 어떤 정수의 제곱이면 $h_k = 1$, 아니면 $h_k = 0$인 수열은 실현을 갖지 않음을 보여라.
:::

:::hint
3에서는 점화식의 길이보다 길게 $0$이 이어지는 자리를 찾아라.
:::

:::solution
**1.** 모든 $k \ge 0$에서
$$
\begin{aligned}
&(k + 3)^2 - 3(k + 2)^2 \\
&\quad + 3(k + 1)^2 - k^2 = 0
\end{aligned}
$$
이므로 [[hankel-rank-and-realizability|한켈 행렬의 계수와 실현]]의 (1)에 의해 실현이 있다. 그 전달함수를 $G$라 하면 (3)에 의해 $N = (X - 1)^3G$는 다항식이다. $G$가 진분수식이므로 $\deg N < 3$이고, [[transfer-function|전달함수]]의 (3)에 의해 $G$는 차수 $3$인 실현을 갖는다. 한편
$$
\begin{aligned}
\det\mathsf{H}_{3,3} &= \det\begin{pmatrix} 0 & 1 & 4 \\ 1 & 4 & 9 \\ 4 & 9 & 16 \end{pmatrix} \\
&= 20 - 28 = -8 \ne 0
\end{aligned}
$$
이므로 $\mathsf{H}_{3,3}$의 계수는 $3$이고, (2)에 의해 최소 실현의 차수는 $3$ 이상이다. 따라서 $3$이다.

$N$을 구하자. [[impulse-response-and-markov-parameters|충격응답과 마르코프 매개변수]]의 (2)에 의해 $X^KG$에서 다항식 부분은 $K = 1, 2, 3$일 때 차례로 $h_0$, $h_0X + h_1$, $h_0X^2 + h_1X + h_2$, 곧 $0$, $1$, $X + 4$이고 나머지는 진분수식이다. $N = X^3G - 3X^2G + 3XG - G$이므로 $N$에서 $(X + 4) - 3$을 뺀 것은 다항식이면서 진분수식이고, 따라서 $0$이다. 곧
$$
G = \frac{X + 1}{(X - 1)^3}
$$
이다.

**2.** 바꾼 수열은 처음 수열에 $1, 0, 0, \dots$을 더한 것이다. 뒤의 수열의 실현은 $(0, 1, 1)$이고 전달함수는 $\tfrac{1}{X}$이다. 두 계를 나란히 놓고 출력을 더한 계의 마르코프 매개변수는 두 수열의 합이고 전달함수는
$$
\begin{aligned}
&\frac{X + 1}{(X - 1)^3} + \frac{1}{X} \\
&\quad = \frac{X^3 - 2X^2 + 4X - 1}{X(X - 1)^3}
\end{aligned}
$$
이다. 분자와 분모로 전달함수의 (3)의 실현을 만들면 차수가 $4$이다. 분모의 근은 $0$과 $1$이고 거기에서 분자의 값은 $-1$과 $2$이므로 공통근이 없다. [[poles-of-a-transfer-function|전달함수의 극]]의 (3)에 의해 이 실현은 최소이고 차수는 $4$이다. 수 하나를 바꾸었을 뿐인데, 그 수를 한 번 내고 잊는 상태가 하나 더 필요하다.

**3.** 실현이 있다고 하자. 한켈 행렬의 계수와 실현의 (1)에 의해 자연수 $d$와 실수 $a_0, \dots, a_{d-1}$이 있어 모든 $k \ge 0$에서
$$
\begin{aligned}
h_{k+d} = -a_{d-1}h_{k+d-1} - \cdots - a_0h_k
\end{aligned}
$$
이다. $d^2$과 $(d + 1)^2$ 사이에는 제곱수가 아닌 수가 $2d$개 이어지므로, $k = d^2 + 1$이면 $h_k, \dots, h_{k+d-1}$이 모두 $0$이다. 점화식에 의해 $h_{k+d} = 0$이고, 귀납법으로 $k = d^2 + 1$부터의 모든 항이 $0$이다. 그러나 $h_{(d+1)^2} = 1$이므로 모순이다.
:::

:::exercise[네 개의 수로 알 수 있는 것]
입력과 출력이 하나씩인 계의 마르코프 매개변수를 처음 네 개만 재어 $h_0, h_1, h_2, h_3 = 2, 3, 5, 9$를 얻었다.

1. 이 계와 전달함수가 같고 차수가 $2$ 이하인 계가 있다고 하자. 최소 실현 하나와 전달함수를 구하고 $h_4$를 구하라.
2. $q$가 실수라 하자. 처음 다섯 마르코프 매개변수가 $2, 3, 5, 9, q$이고 차수가 $3$인 계가 있음을 보여라.
3. $q \ne 17$이면 2의 계는 최소임을 보여라. 재어 얻은 네 수만으로 $h_4$를 말할 수 있는가?
:::

:::solution
**1.** $\mathsf{H}_{2,2} = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}$의 행렬식은 $1$이므로 계수는 $2$이다. 최소 실현의 차수는 가정에서 $2$ 이하이고 [[hankel-rank-and-realizability|한켈 행렬의 계수와 실현]]의 (2)에 의해 $2$ 이상이므로 $\rho = 2$이다. [[ho-kalman-algorithm|호–칼만 알고리즘]]의 (3)을 $r = s = 2$, $\Gamma = \mathsf{H}_{2,2}$, $\Delta = I_2$에 쓰면 $\Gamma^+ = \Gamma^{-1}$이고
$$
\begin{aligned}
A &= \begin{pmatrix} 5 & -3 \\ -3 & 2 \end{pmatrix}\begin{pmatrix} 3 & 5 \\ 5 & 9 \end{pmatrix} \\
&= \begin{pmatrix} 0 & -2 \\ 1 & 3 \end{pmatrix}, \\
b &= \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \quad c = \begin{pmatrix} 2 & 3 \end{pmatrix}
\end{aligned}
$$
이다. $p_A = X^2 - 3X + 2$이고 $\operatorname{adj}(XI_2 - A)b$는 $\begin{pmatrix} X - 3 \\ 1 \end{pmatrix}$이므로
$$
\begin{aligned}
G &= \frac{2(X - 3) + 3}{X^2 - 3X + 2} \\
&= \frac{2X - 3}{(X - 1)(X - 2)}
\end{aligned}
$$
이다. 한켈 행렬의 계수와 실현의 (3)에 의해 $h_{k+2} = 3h_{k+1} - 2h_k$이므로 $h_4 = 27 - 10 = 17$이다.

**2.** $\alpha = 2q - 27$, $\beta = 45 - 3q$라 하고, $h_0, h_1, h_2 = 2, 3, 5$와 점화식
$$
h_{k+3} = \alpha h_{k+1} + \beta h_k
$$
로 수열을 정하자. 그러면
$$
\begin{aligned}
h_3 &= 3(2q - 27) + 2(45 - 3q) = 9, \\
h_4 &= 5(2q - 27) + 3(45 - 3q) = q
\end{aligned}
$$
이다. 한켈 행렬의 계수와 실현의 (1)에 의해 이 수열은 실현을 갖고, (3)에 의해 그 전달함수 $G$에 $D = X^3 - \alpha X - \beta$를 곱한 $N$은 다항식이다. $G$가 진분수식이므로 $\deg N < 3$이거나 $N = 0$이다. [[transfer-function|전달함수]]의 (3)에 의해 $N/D$는 차수 $3$인 실현을 갖고, 전달함수가 같으므로 그 마르코프 매개변수는 이 수열이다.

**3.** $\mathsf{H}_{3,3} = \begin{pmatrix} 2 & 3 & 5 \\ 3 & 5 & 9 \\ 5 & 9 & q \end{pmatrix}$의 셋째 열에서 둘째 열의 $3$배를 빼고 첫째 열의 $2$배를 더하면 $(0, 0, q - 17)$이 된다. 따라서 $\det\mathsf{H}_{3,3} = q - 17$이다. $q \ne 17$이면 계수가 $3$이므로 최소 실현의 차수는 $3$ 이상이고, 차수가 $3$인 2의 계는 최소이다.

$q$는 아무 실수나 될 수 있으므로 네 수만으로는 $h_4$를 말할 수 없다. 1의 $17$은 차수가 $2$ 이하라는 정보를 더해서 얻은 것이다.
:::

:::exercise[일정한 입력과 뒤집는 입력]
$(A, b, c)$는 $A$가 후르비츠 행렬이고 입력과 출력이 하나씩인 계이며, $h$는 충격응답, $G$는 전달함수이다.

1. $\int_0^\infty h(t)\,dt = G(0)$임을 보여라.
2. 모든 $t \ge 0$에서 $h(t) \ge 0$이라 하자. $[0, \infty)$ 위의 제어 $u$가 $|u(t)| \le 1$을 만족하면 영상태 출력은 $|y(t)| \le G(0)$임을 보이고, $G(0)$을 이보다 작은 수로 바꿀 수 없음을 보여라.
3. $G = \dfrac{-X}{(X + 1)(X + 2)}$이면 일정한 입력 $1$에 대한 영상태 출력은 $0$으로 가지만, $|u(t)| \le 1$인 제어의 영상태 출력의 값은 $\tfrac{1}{2}$에 얼마든지 가까워질 수 있고 $\tfrac{1}{2}$을 넘지 못함을 보여라.
:::

:::solution
**1.** $A$가 후르비츠 행렬이므로 $0$은 $A$의 고윳값이 아니고 $A$는 가역이다. $cA^{-1}\exp(tA)b$의 도함수는 $c\exp(tA)b = h(t)$이므로
$$
\begin{aligned}
\int_0^T h(t)\,dt = {}&cA^{-1}\exp(TA)b \\
&- cA^{-1}b
\end{aligned}
$$
이다. [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 $T$가 $\infty$로 갈 때 $\exp(TA)b$는 $0$으로 가므로 적분은 $-cA^{-1}b$로 수렴한다. [[transfer-function|전달함수]]의 (2)에서 $s = 0$으로 두면 $G(0) = c(-A)^{-1}b$로 같은 수이다.

**2.** $h \ge 0$이므로 1에 의해 $\int_0^\infty |h(t)|\,dt = G(0)$이다. [[input-output-stability|입출력 안정성]]의 (1)에서 $|y(t)| \le G(0)$을 얻는다. $u$가 늘 $1$이면 [[impulse-response-and-markov-parameters|충격응답과 마르코프 매개변수]]의 (1)에 의해
$$
\begin{aligned}
y(t) &= \int_0^t h(t - s)\,ds \\
&= \int_0^t h(s)\,ds
\end{aligned}
$$
이고, 이것은 $t$가 $\infty$로 갈 때 $G(0)$으로 간다. 따라서 더 작은 수로 바꿀 수 없다.

**3.** 전달함수와 충격응답의 관계에서 $A$를 어떻게 잡든 $h$는 같으므로 $A = \operatorname{diag}(-1, -2)$인 실현을 쓴다.
$$
G = \frac{1}{X + 1} - \frac{2}{X + 2}
$$
이므로 $h(t) = \exp(-t) - 2\exp(-2t)$이고
$$
\begin{aligned}
S(t) &= \int_0^t h(s)\,ds \\
&= \exp(-2t) - \exp(-t)
\end{aligned}
$$
이다. 입력이 늘 $1$이면 출력은 $S(t)$이고 $0$으로 간다. 이것은 $G(0) = 0$과 맞는다.

$h(t) < 0$인 것은 $\exp(t) < 2$, 곧 $t < \ell$일 때이다. 여기서 $\ell = \log 2$이다. $S(\ell) = \tfrac{1}{4} - \tfrac{1}{2} = -\tfrac{1}{4}$이므로
$$
\begin{aligned}
&\int_0^\infty |h(t)|\,dt \\
&\quad = -S(\ell) + \bigl(0 - S(\ell)\bigr) = \frac{1}{2}
\end{aligned}
$$
이고, 입출력 안정성의 (1)에 의해 출력의 절댓값은 $\tfrac{1}{2}$을 넘지 못한다.

$T > \ell$이라 하고 $t < T - \ell$이면 $u(t) = 1$, $t \ge T - \ell$이면 $u(t) = -1$로 두자. 그러면 $u(T - s)$는 $s < \ell$이면 $-1$, $\ell < s \le T$이면 $1$이므로
$$
\begin{aligned}
y(T) &= \int_0^T h(s)u(T - s)\,ds \\
&= -S(\ell) + \bigl(S(T) - S(\ell)\bigr) \\
&= \frac{1}{2} + S(T)
\end{aligned}
$$
이다. $T$를 키우면 $\tfrac{1}{2}$에 얼마든지 가까워진다. 오래 $1$을 넣다가 마지막에 뒤집는 입력이 일정한 입력보다 훨씬 큰 출력을 낸다.
:::

:::exercise[곡선을 다 그리지 않고 안정성 알기]
$D$는 차수가 $n \ge 1$인 모닉 후르비츠 다항식, $N$은 $0$이거나 차수가 $n$보다 작은 실계수 다항식이고 $L = N/D$라 하자.

1. 모든 실수 $\omega$에서 $|L(i\omega)| < 1$이면 $D + N$이 후르비츠 다항식임을 보여라.
2. 모든 실수 $\omega$에서 $\operatorname{Re} L(i\omega) \ge 0$이면 $K \ge 0$인 모든 실수 $K$에서 $D + KN$이 후르비츠 다항식임을 보여라.
3. $D = X^2 + X + 1$, $N = X + 1$일 때 2의 조건을 확인하라. $K \ge 1$이면 $L$ 대신 $KL$에 1을 쓸 수 없음을 보여라.
4. 1에서 $D$가 후르비츠 다항식이라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
$D$는 허수축 위에 근이 없고 오른쪽 반평면에도 없으므로 [[nyquist-criterion|나이퀴스트 판정]]의 $P$는 $0$이다.

**1.** $(D + N)(i\omega) = D(i\omega)\bigl(1 + L(i\omega)\bigr)$이고 $|L(i\omega)| < 1$이므로 $1 + L(i\omega) \ne 0$이다. 따라서 $D + N$은 허수축 위에 근이 없고 나이퀴스트 판정을 쓸 수 있다. 나이퀴스트 곡선 $\Gamma$의 값은 $0$이거나 $L(i\omega)$ 꼴이므로 모든 $t$에서 $|\Gamma(t)| < 1 = |-1|$이다. [[properties-of-winding-number|감는 수의 성질]]의 (8)에 의해 $W(\Gamma, -1) = 0$이고, 판정의 (3)에 의해 $D + N$은 후르비츠 다항식이다.

**2.** $L$ 대신 $KL = KN/D$를 쓴다. $\operatorname{Re}\bigl(1 + KL(i\omega)\bigr) \ge 1$이므로 $D + KN$은 허수축 위에 근이 없다. $KL$의 나이퀴스트 곡선 $\Gamma$는 모든 $t$에서 $\operatorname{Re}\bigl(\Gamma(t) + 1\bigr) \ge 1 > 0$을 만족한다. 감는 수의 성질의 (6)을 $a = -1$, $c = 1$에 쓰면 $W(\Gamma, -1) = 0$이고, $D + KN$은 후르비츠 다항식이다.

**3.** $D$는 계수가 모두 양수인 이차식이므로 후르비츠 다항식이다([[hurwitz-determinants|후르비츠 행렬식 판정]]의 (3)의 (i)). $D(i\omega) = (1 - \omega^2) + i\omega$이고
$$
\begin{aligned}
&(1 + i\omega)\overline{D(i\omega)} \\
&\quad = (1 - \omega^2) + \omega^2 \\
&\qquad + i\bigl(\omega(1 - \omega^2) - \omega\bigr) \\
&\quad = 1 - i\omega^3
\end{aligned}
$$
이므로
$$
\operatorname{Re} L(i\omega) = \frac{1}{|D(i\omega)|^2} > 0
$$
이다. 2에 의해 $K \ge 0$인 모든 $K$에서 $D + KN$은 후르비츠 다항식이다. 실제로 $D + KN = X^2 + (1 + K)X + (1 + K)$이다. 한편 $L(0) = 1$이므로 $K \ge 1$이면 $|KL(0)| = K \ge 1$이고 1의 조건이 깨진다. 1은 곡선의 크기만 보고, 2는 곡선이 놓인 쪽을 본다.

**4.** $D = X - 1$, $N = \tfrac{1}{2}$이면
$$
|L(i\omega)| = \frac{1}{2\sqrt{1 + \omega^2}} \le \frac{1}{2}
$$
이지만 $D + N = X - \tfrac{1}{2}$의 근은 $\tfrac{1}{2}$이므로 후르비츠 다항식이 아니다. 이때는 $P = 1$이고 곡선은 $-1$을 감지 않는다.
:::
