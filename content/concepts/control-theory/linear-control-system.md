---
title: 선형 제어계
title_en: Linear Control System
aliases: [선형 제어계의 해, 제어, 상태궤적, 상태공간 모형, 매개변수 변화법, 조각마다 연속인 제어, linear control system, state equation, control input, trajectory, variation of constants formula]
kind: definition
field: control-theory
msc: ["93B05", "93C05", "34H05"]
level: undergrad
summary: 상태의 변화율이 상태와 입력의 일차식으로 정해지는 방정식을 선형 제어계라 한다. 조각마다 연속인 입력과 처음 상태마다 상태궤적이 정확히 하나 있고, 행렬 지수와 입력의 적분으로 적힌다. 궤적은 처음 상태와 입력에 대해 선형이고, 시각을 옮기거나 구간을 자르고 잇거나 좌표를 바꾸어도 다시 궤적이다.
requires: [matrix, matrix-vector-product, standard-inner-product, norm-in-inner-product-space, matrix-exponential, piecewise-c1-function, invertible-matrix, matrix-valued-functions, cauchy-schwarz-inequality, chain-rule, derivative-of-matrix-exponential, properties-of-matrix-exponential]
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "2절, 식 (2.1)–(2.2), Lemma 2.1 (p.2), 식 (2.6) (p.5)"
    checked: original
    note: "Lemma 2.1 은 계수 행렬이 유계 가측이고 비동차항이 적분가능할 때 적분방정식의 연속인 해가 정확히 하나 있다는 것이고, 식 (2.6)은 상수계수에서의 해의 공식이다. 이 항목도 해를 적분방정식으로 정하되, 계수가 상수이고 제어가 조각마다 연속인 경우만 다루어 리만 적분으로 공식과 유일성을 함께 증명한다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1장의 첫머리, 식 (1.1)과 선형 제어계의 정의 (p.7), 1.1.1절, 식 (1.2) (p.9), Definition 4 (p.12)"
    checked: original
    note: "출처의 선형 제어계는 계수 행렬이 시각에 따라 변할 수 있고 비동차항이 있으며, 제어는 유계 가측함수이다. 이 항목은 계수가 상수이고 비동차항이 없는 경우이다. 식 (1.2)는 상수계수에서의 해의 공식이다. (5)의 좌표변환으로 이어지는 두 계를 출처는 Definition 4에서 닮은 계로 정의한다. 출처의 P는 이 항목의 P의 역행렬이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $k$, $\ell$은 자연수이고 $a < b$, $t_0 < t_1$은 실수이다. [[matrix|행렬]], [[matrix-vector-product|행렬과 벡터의 곱]], $\mathbb{R}^k$의 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 쓰고, $\exp(tA)$는 [[matrix-exponential|행렬 지수]]이다.

**조각마다 연속인 곡선.** $[a, b]$에서 유한 개의 점을 뺀 집합에서 $\mathbb{R}^k$로 가는 함수 $g$의 성분 함수 $g_1, \dots, g_k$가 모두 $[a, b]$ 위의 [[piecewise-c1-function|조각마다 연속인 함수]]일 때 $g$를 $[a, b]$ 위의 **조각마다 연속인 곡선**이라 하고, $i$번째 성분이 $\int_a^b g_i$인 벡터를 $\int_a^b g$ 또는 $\int_a^b g(s)\,ds$로 쓴다. $\int_a^a g = 0$으로 둔다.

**선형 제어계.** $A$가 $n \times n$ 행렬이고 $B$가 $n \times m$ 행렬일 때, 방정식
$$
x' = Ax + Bu
$$
를 **선형 제어계**(linear control system)라 하고 $(A, B)$로 나타낸다. $[t_0, t_1]$ 위의 조각마다 연속인 곡선 $u$를 $[t_0, t_1]$ 위의 **제어**(control) 또는 입력이라 하고, 그 값은 $\mathbb{R}^m$에 든다. $x_0 \in \mathbb{R}^n$일 때, 연속인 곡선 $x : [t_0, t_1] \to \mathbb{R}^n$이 모든 $t \in [t_0, t_1]$에서
$$
\begin{aligned}
x(t) &= x_0 \\
&\quad + \int_{t_0}^{t} \bigl(Ax(s) + Bu(s)\bigr)\,ds
\end{aligned}
$$
를 만족하면 $x$를 제어 $u$와 처음 상태 $x_0$에 대한 $(A, B)$의 **상태궤적** 또는 줄여서 **궤적**(trajectory)이라 하고, $x(t)$를 시각 $t$의 **상태**(state)라 한다.

다음이 성립한다. $u$, $v$는 $[t_0, t_1]$ 위의 제어이고 $x_0$, $z_0 \in \mathbb{R}^n$이다.

1. (해의 공식) $u$와 $x_0$에 대한 궤적 $x$는 정확히 하나 있고, 모든 $t \in [t_0, t_1]$에서
   $$
   \begin{aligned}
   &x(t) = \exp((t - t_0)A)x_0 \\
   &\ + \int_{t_0}^{t} \exp((t - s)A)Bu(s)\,ds
   \end{aligned}
   $$
   이다. 유한 개의 점을 뺀 모든 $t$에서 $x$는 미분가능하고 $x'(t) = Ax(t) + Bu(t)$이다. 거꾸로 $x(t_0) = x_0$이고 성분이 모두 조각마다 연속미분가능한 곡선 $x$가 유한 개의 점을 뺀 모든 $t$에서 이 식을 만족하면 $x$는 이 궤적이다.
2. (유한 개의 점) 유한 개의 점을 뺀 모든 $t$에서 $u(t) = v(t)$이면, 같은 처음 상태에 대한 $u$의 궤적과 $v$의 궤적은 같다. 이때 $u$와 $v$가 **같은 제어**라고 한다.
3. (선형성) $x$가 $u$와 $x_0$에 대한 궤적, $z$가 $v$와 $z_0$에 대한 궤적이고 $\alpha$가 실수이면, $\alpha x + z$는 $\alpha u + v$와 $\alpha x_0 + z_0$에 대한 궤적이다.
4. (시각의 이동, 자르기, 잇기) $x$가 $u$와 $x_0$에 대한 궤적이라 하자.
   - (i) $\sigma$가 실수이면, $t$에서의 값이 $x(t + \sigma)$인 곡선은 $t$에서의 값이 $u(t + \sigma)$인 $[t_0 - \sigma, t_1 - \sigma]$ 위의 제어와 $x_0$에 대한 궤적이다.
   - (ii) $t_0 \le c < d \le t_1$이면 $x|_{[c, d]}$는 $u$를 $[c, d]$로 제한한 제어와 $x(c)$에 대한 궤적이다.
   - (iii) $t_1 < t_2$이고 $w$가 $[t_1, t_2]$ 위의 제어이며 $y$가 $w$와 $x(t_1)$에 대한 궤적이면, $[t_0, t_1]$에서 $x$이고 $[t_1, t_2]$에서 $y$인 곡선은, $[t_0, t_1)$에서 $u$이고 $(t_1, t_2]$에서 $w$인 제어와 $x_0$에 대한 $[t_0, t_2]$ 위의 궤적이다.
5. (좌표변환) $P$가 [[invertible-matrix|가역]]인 $n \times n$ 행렬이라 하자. $x$가 $u$와 $x_0$에 대한 $(A, B)$의 궤적인 것은 정확히 $z = P^{-1}x$가 $u$와 $P^{-1}x_0$에 대한 $(P^{-1}AP, P^{-1}B)$의 궤적일 때이다.
6. (적분의 규칙) $g$, $h$가 $[a, b]$ 위의 $\mathbb{R}^k$로 가는 조각마다 연속인 곡선이고, $F$가 $[a, b]$에서 $\ell \times k$ 행렬로 가는 연속인 [[matrix-valued-functions|행렬값 함수]]라 하자.
   - (i) $Fg$, $\alpha g + h$($\alpha$는 실수), $\langle g, h \rangle$, $\lVert g \rVert$는 조각마다 연속이다. 적분은 $g$에 대해 선형이고, $a \le c \le b$이면 $\int_a^b g = \int_a^c g + \int_c^b g$이며, 유한 개의 점에서 $g$를 바꾸어도 적분은 같다.
   - (ii) $M$이 $\ell \times k$ 행렬이고 $c \in \mathbb{R}^k$이면 $\int_a^b Mg = M\int_a^b g$이고 $\int_a^b \langle c, g \rangle = \langle c, \int_a^b g \rangle$이다.
   - (iii) $\lVert \int_a^b g \rVert \le \int_a^b \lVert g \rVert$이다.
   - (iv) $\int_a^b g(s)\,ds = \int_0^{b-a} g(a + r)\,dr = \int_0^{b-a} g(b - r)\,dr$이다.
:::

:::english
Let $n, m, k, \ell$ be natural numbers and $a < b$, $t_0 < t_1$ real numbers. A **piecewise continuous curve** on $[a, b]$ is a function $g$ to $\mathbb{R}^k$, defined off finitely many points, all of whose components are piecewise continuous; $\int_a^b g$ is taken componentwise, and $\int_a^a g = 0$.

For an $n \times n$ matrix $A$ and an $n \times m$ matrix $B$, the equation $x' = Ax + Bu$ is a **linear control system**, denoted $(A, B)$. A **control** on $[t_0, t_1]$ is a piecewise continuous curve $u$ with values in $\mathbb{R}^m$. The **trajectory** for $u$ and the initial state $x_0$ is a continuous curve $x : [t_0, t_1] \to \mathbb{R}^n$ with $x(t) = x_0 + \int_{t_0}^{t} (Ax(s) + Bu(s))\,ds$ for all $t$; $x(t)$ is the **state** at time $t$.

The following hold for controls $u, v$ on $[t_0, t_1]$ and $x_0, z_0 \in \mathbb{R}^n$.

1. (Solution formula) There is exactly one trajectory for $u$ and $x_0$, namely $x(t) = \exp((t - t_0)A)x_0 + \int_{t_0}^{t} \exp((t - s)A)Bu(s)\,ds$. Off finitely many points $x$ is differentiable with $x'(t) = Ax(t) + Bu(t)$. Conversely, a curve with piecewise continuously differentiable components, $x(t_0) = x_0$, which satisfies this equation off finitely many points is the trajectory.
2. (Finitely many points) If $u = v$ off finitely many points, the trajectories from the same initial state coincide. We then call $u$ and $v$ the same control.
3. (Linearity) If $x$, $z$ are the trajectories for $(u, x_0)$ and $(v, z_0)$ and $\alpha \in \mathbb{R}$, then $\alpha x + z$ is the trajectory for $(\alpha u + v, \alpha x_0 + z_0)$.
4. (Shifting, cutting, joining) Let $x$ be the trajectory for $(u, x_0)$. (i) The curve $x(t + \sigma)$ is the trajectory for the control $u(t + \sigma)$ on $[t_0 - \sigma, t_1 - \sigma]$ and $x_0$. (ii) For $t_0 \le c < d \le t_1$, $x|_{[c, d]}$ is the trajectory for the restriction of $u$ and $x(c)$. (iii) If $t_1 < t_2$ and $y$ is the trajectory for a control $w$ on $[t_1, t_2]$ and $x(t_1)$, then $x$ followed by $y$ is the trajectory on $[t_0, t_2]$ for $u$ followed by $w$ and $x_0$.
5. (Change of coordinates) For an invertible $P$, $x$ is the trajectory of $(A, B)$ for $(u, x_0)$ exactly when $P^{-1}x$ is the trajectory of $(P^{-1}AP, P^{-1}B)$ for $(u, P^{-1}x_0)$.
6. (Rules for the integral) Let $g, h$ be piecewise continuous curves in $\mathbb{R}^k$ on $[a, b]$ and $F$ a continuous $\ell \times k$ matrix-valued function. (i) $Fg$, $\alpha g + h$, $\langle g, h \rangle$ and $\lVert g \rVert$ are piecewise continuous; the integral is linear, additive over $[a, c]$ and $[c, b]$, and unaffected by changes at finitely many points. (ii) $\int_a^b Mg = M\int_a^b g$ and $\int_a^b \langle c, g \rangle = \langle c, \int_a^b g \rangle$ for a matrix $M$ and a vector $c$. (iii) $\lVert \int_a^b g \rVert \le \int_a^b \lVert g \rVert$. (iv) $\int_a^b g(s)\,ds = \int_0^{b-a} g(a + r)\,dr = \int_0^{b-a} g(b - r)\,dr$.
:::

## 직관

욕조의 물 온도를 생각해 봅시다. 물은 저절로 식고, 우리는 더운물 꼭지를 열어 온도를 올립니다. 저절로 식는 부분이 $Ax$이고 꼭지가 $Bu$입니다. 한 시각의 온도는 처음 온도가 식고 남은 몫에, 그동안 부은 더운물이 각각 식고 남은 몫을 모두 더한 것입니다. (1)의 공식이 바로 이 말입니다. 시각 $s$에 넣은 $Bu(s)$는 시각 $t$까지 $t - s$만큼의 시간 동안 저절로 변해 $\exp((t - s)A)Bu(s)$가 되고, 적분이 그것을 모읍니다.

제어를 연속인 곡선으로만 두면 꼭지를 갑자기 열거나 잠그는 일을 적을 수 없습니다. 그래서 유한 번 끊기는 것을 허락합니다. 끊기는 순간에는 $x$가 꺾여 도함수가 없을 수 있으므로, 방정식을 모든 점에서 요구하는 대신 적분한 꼴로 요구합니다. 상태는 끊기지 않습니다. 꼭지는 한순간에 돌아가도 물의 온도는 한순간에 바뀌지 않습니다.

(2)는 한순간의 입력이 아무 힘도 없다는 뜻입니다. 그래서 끊기는 점에서 $u$의 값을 무엇으로 정할지 고민하지 않아도 됩니다.

## 성질의 증명

:::idea
$x$에 $\exp(-(t - t_0)A)$를 곱하면 $Ax$의 항이 사라지고 입력의 항만 남는다. 그것을 적분하고 다시 $\exp((t - t_0)A)$를 곱한다. 조각마다 연속인 곡선의 적분은 성분마다 이미 아는 규칙을 쓴다.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다.

**(6)** (i) $F$의 성분은 연속이므로 조각마다 연속이고, $Fg$, $\alpha g + h$의 성분과 $\langle g, h \rangle$은 조각마다 연속인 함수의 곱과 합이므로 조각 (2)에 의해 조각마다 연속이다. $g$의 모든 성분에 함께 쓸 수 있는 분할을 잡으면(조각 (1)의 (iii)) 각 작은 구간의 안에서 $g$는 연속인 곡선과 같고, 연속인 곡선의 노름은 연속이므로 $\lVert g \rVert$도 조각마다 연속이다. 나머지는 성분마다 조각 (3)의 (ii)와 (iii)이다. (ii) $Mg$의 $i$번째 성분은 $\sum_j m_{ij}g_j$이고 $\langle c, g \rangle = \sum_j c_jg_j$이므로 조각 (3)의 (ii)를 되풀이해 쓴다. (iii) $c = \int_a^b g$라 하면 (ii)와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]], 조각 (3)의 (iii)에 의해
$$
\begin{aligned}
\lVert c \rVert^2 &= \int_a^b \langle c, g \rangle \\
&\le \lVert c \rVert \int_a^b \lVert g \rVert
\end{aligned}
$$
이다. $c = 0$이면 결론이 분명하고, $c \ne 0$이면 $\lVert c \rVert$로 나눈다. (iv) 성분마다 보면 되므로 $k = 1$이라 하자. $w(t) = \int_a^t g$라 하면 조각 (7)에 의해 $w$는 조각마다 연속미분가능하고 유한 개의 점을 빼고 $w' = g$이다. $[0, b - a]$에서 $p(r) = w(a + r)$와 $q(r) = w(b) - w(b - r)$는, $w$의 분할의 점 $c$를 각각 $c - a$와 $b - c$로 옮긴 분할에 대해 조각마다 연속미분가능하고, [[chain-rule|연쇄법칙]]에 의해 유한 개의 점을 빼고 $p'(r) = g(a + r)$, $q'(r) = g(b - r)$이다. $p(0) = q(0) = 0$이고 $p(b - a) = q(b - a) = w(b)$이므로 조각 (6)에서 두 등식을 얻는다.

**(1)** 성분이 모두 조각마다 연속미분가능한 곡선 $x$에 대하여 $x(t_0) = x_0$이고 유한 개의 점을 빼고 $x' = Ax + Bu$라 하자. $y(t) = \exp(-(t - t_0)A)x(t)$로 두면, [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (3)과 조각 (8)에 의해 $y$의 성분은 조각마다 연속미분가능하고, 유한 개의 점을 빼고
$$
\begin{aligned}
&y'(t) \\
&= \exp(-(t - t_0)A) \\
&\qquad \cdot \bigl(-Ax(t) + x'(t)\bigr) \\
&= \exp(-(t - t_0)A)Bu(t)
\end{aligned}
$$
이다. $y(t_0) = x_0$이므로 조각 (7)에 의해 $y(t) = x_0 + \int_{t_0}^{t} \exp(-(s - t_0)A)Bu(s)\,ds$이다. $\exp((t - t_0)A)$를 곱하고 (6)의 (ii)와 [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (2)를 쓰면 진술의 공식이 된다. 따라서 이런 $x$는 많아야 하나이다.

$x$가 궤적이면 $Ax + Bu$가 조각마다 연속이므로 조각 (7)에 의해 $x$는 앞 문단의 조건을 만족하고, 그래서 공식으로 주어진다. 거꾸로 공식으로 $x$를 정하면 $x(t) = \exp((t - t_0)A)y(t)$이고 $y$는 위의 적분으로 정한 곡선이다. $x(t_0) = x_0$이고, 조각 (7)과 (8)에 의해 $x$의 성분은 조각마다 연속미분가능하며, 유한 개의 점을 빼고
$$
\begin{aligned}
x'(t) &= A\exp((t - t_0)A)y(t) \\
&\quad + \exp((t - t_0)A)y'(t) \\
&= Ax(t) + Bu(t)
\end{aligned}
$$
이다. 이런 $x$는 조각 (7)의 마지막 문장에 의해 적분방정식을 만족하므로 궤적이다.

**(2)** 공식의 적분이 (6)의 (i)에 의해 같다.

**(3)** 공식의 두 항이 처음 상태와 제어에 대해 선형이다.

**(4)** (i) 적분방정식의 변수를 $\sigma$만큼 옮긴다. (6)의 (iv)의 첫 등식을 $[t_0, t + \sigma]$와 $[t_0 - \sigma, t]$에 쓰면 된다. (ii) $t \in [c, d]$에서의 적분방정식에서 $t = c$에서의 것을 빼면 $x(t) = x(c) + \int_c^t (Ax + Bu)$이다. (iii) 이어 붙인 곡선은 $t_1$에서 두 값이 같으므로 연속이다. $t \le t_1$에서는 $x$의 적분방정식이고, $t > t_1$에서는 $y$의 적분방정식에 $x(t_1) = x_0 + \int_{t_0}^{t_1} (Ax + Bu)$를 넣고 적분을 합친다.

**(5)** $x$의 적분방정식에 $P^{-1}$을 곱하면 (6)의 (ii)와 $P^{-1}Ax = (P^{-1}AP)z$에 의해 $z$의 적분방정식이 되고, $z$의 적분방정식에 $P$를 곱하면 $x$의 것이 된다.
:::

## 예시와 반례

:::example[밀거나 당기는 수레]
마찰이 없는 직선 위의 수레의 자리를 $x_1$, 속도를 $x_2$라 하고 수레에 주는 가속도를 $u$라 하면 $x_1' = x_2$, $x_2' = u$입니다. 곧
$$
A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad B = \begin{pmatrix} 0 \\ 1 \end{pmatrix}
$$
입니다. 이 계를 **이중 적분기**라 부릅니다. $A^2 = O$이므로 $\exp(tA) = I_2 + tA$이고, $t_0 = 0$인 궤적은
$$
\begin{aligned}
x_1(t) &= x_1(0) + tx_2(0) \\
&\quad + \int_0^t (t - s)u(s)\,ds, \\
x_2(t) &= x_2(0) + \int_0^t u(s)\,ds
\end{aligned}
$$
입니다. $[0, 1)$에서 $u = 1$, $(1, 2]$에서 $u = -1$이고 처음 상태가 $(0, 0)$이면 $x(1) = (\tfrac{1}{2}, 1)$이고 $x(2) = (1, 0)$입니다. 수레는 한 칸 옆으로 옮겨 가 멈춥니다. 속도 $x_2$는 시각 $1$에서 꺾이지만 끊기지는 않습니다.
:::

:::example[제어가 닿지 않는 경우]
$B = O$이면 제어가 무엇이든 궤적은 $x(t) = \exp((t - t_0)A)x_0$ 하나입니다. $A = O$이고 $B = I_n$이면 $x(t) = x_0 + \int_{t_0}^{t} u$이므로 제어는 상태의 속도 그 자체입니다.
:::

:::counterexample[모든 점에서 미분가능하기를 바랄 수 없다]
$n = m = 1$, $A = 0$, $B = 1$이고 $[0, 2]$에서 $t < 1$이면 $u(t) = 0$, $t > 1$이면 $u(t) = 1$이라 합시다. $x_0 = 0$에 대한 궤적은 $t \le 1$에서 $0$, $t \ge 1$에서 $t - 1$입니다. $t = 1$에서 왼쪽 미분계수는 $0$이고 오른쪽 미분계수는 $1$이므로 미분가능하지 않습니다. $u(1)$의 값을 어떻게 정해도 $x'(1) = Ax(1) + Bu(1)$이 되게 할 수 없습니다.
:::

## 확인 질문

:::check[같은 처음 상태에서 서로 다른 제어가 같은 궤적을 줄 수 있는가?]
그렇습니다. $B = O$이면 모든 제어가 같은 궤적을 줍니다. 일반적으로 $u$와 $v$의 궤적이 같은 것은 정확히 유한 개의 점을 빼고 $Bu(t) = Bv(t)$일 때입니다. $B$의 열이 일차독립이면 이것은 $u$와 $v$가 유한 개의 점을 빼고 같다는 뜻입니다.
:::

:::check[끝 시각의 상태를 알면 처음 상태를 알 수 있는가?]
제어를 알면 그렇습니다. (1)의 공식을 $x_0$에 대하여 풀면
$$
\begin{aligned}
x_0 &= \exp(-(t_1 - t_0)A)x(t_1) \\
&\quad - \int_{t_0}^{t_1} \exp((t_0 - s)A)Bu(s)\,ds
\end{aligned}
$$
입니다. 제어를 모르면 일반적으로는 알 수 없습니다.
:::
