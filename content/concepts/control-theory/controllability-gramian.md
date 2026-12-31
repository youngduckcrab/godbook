---
title: 제어가능성 그람 행렬
title_en: Controllability Gramian
aliases: [제어가능성 그라미안, 그람 행렬 판정, 그람 행렬의 미분방정식, 제어가능성의 그람 판정, controllability Gramian, reachability Gramian, Gramian criterion, Lyapunov differential equation]
kind: theorem
field: control-theory
msc: ["93B05", "15A63"]
level: undergrad
summary: 행렬 지수와 입력 행렬로 만든 적분 하나가 정해진 시간에 닿을 수 있는 상태를 모두 알려 준다. 이 대칭행렬의 열공간이 도달집합이고, 계가 그 시간에 제어가능한 것은 정확히 이 행렬이 양의 정부호일 때이다. 이 행렬은 시간에 대한 일차 미분방정식을 만족하고 시간이 늘면 커진다.
requires: [linear-control-system, reachable-set-and-controllability, transpose, rank-of-a-matrix, positive-definite-matrix, matrix-valued-functions, invertible-matrix, orthogonal-complement, complex-matrix-exponential-laws, standard-inner-product, derivative-of-matrix-exponential, piecewise-c1-function, kernel-of-transpose-product]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.2절, Theorem 3, Remark 7 (p.15), Theorem 3의 증명과 Remark 9 (p.16)"
    checked: original
    note: "출처는 계수가 시각에 따라 변하는 계의 그람 행렬이 가역일 조건을 증명하고, Remark 9에서 상수계수의 꼴을 적는다. 이 항목은 상수계수만 다루고, 가역이 아닌 경우까지 포함해 열공간이 도달집합과 같다는 (2)를 증명한다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "5.2절, 식 (5.3)과 Theorem 5.2 (p.93–95)"
    checked: original
    note: "출처의 그람 행렬은 시각에 따라 변하는 계의 것이고 상태를 처음 시각으로 되돌린 꼴이어서, 상수계수에서는 이 항목의 것과 지수의 부호가 다르다. 출처는 그것이 가역인 것과 제어가능한 것이 같다는 것을 증명한다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "2절, 식 (2.11)–(2.17) (p.5–6), Proposition 2.2 (p.9)"
    checked: original
    note: "출처는 칼만의 계수 조건을 증명하면서 상수계수의 그람 행렬이 가역인 것과 제어가능한 것이 같다는 것을 보이고, Proposition 2.2 에서 원점에서 닿을 수 있는 상태가 그 열공간이라는 것까지 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $(A, B)$는 $A$가 $n \times n$, $B$가 $n \times m$인 [[linear-control-system|선형 제어계]]이다. $\mathcal{R}_T$와 제어가능성은 [[reachable-set-and-controllability|도달집합과 제어가능성]]의 것이고, $A^T$는 [[transpose|전치행렬]], $\operatorname{Col}$은 [[rank-of-a-matrix|행렬의 계수]]의 열공간, 양의 준정부호와 양의 정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것, 행렬값 함수의 적분과 도함수는 [[matrix-valued-functions|행렬값 함수]]의 것이다.

$T \ge 0$에 대하여 $n \times n$ 행렬
$$
W_T = \int_0^T \exp(sA)BB^T\exp(sA^T)\,ds
$$
를 $(A, B)$의 시간 $T$의 **제어가능성 그람 행렬**(controllability Gramian)이라 한다. $W_0 = O$이다.

다음이 성립한다. (1)–(3)에서 $T$는 양수이다.

1. (이차형식) $W_T$는 대칭이고, 모든 $\eta$, $\xi \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &\langle W_T\eta, \xi \rangle \\
   &= \int_0^T \langle B^T\exp(sA^T)\eta, \\
   &\qquad\quad B^T\exp(sA^T)\xi \rangle\,ds
   \end{aligned}
   $$
   이다. 특히 $\langle W_T\eta, \eta \rangle = \int_0^T \lVert B^T\exp(sA^T)\eta \rVert^2\,ds$이고 $W_T$는 양의 준정부호이다. $\eta \in \mathbb{R}^n$에 대하여 다음 셋은 서로 같다. (i) $W_T\eta = 0$이다. (ii) 모든 $s \in [0, T]$에서 $B^T\exp(sA^T)\eta = 0$이다. (iii) $\eta$는 $\mathcal{R}_T$의 모든 원소와 직교한다.
2. (도달집합) $\mathcal{R}_T = \operatorname{Col} W_T$이다.
3. (제어가능성) 다음 셋은 서로 같다. (i) $(A, B)$는 시간 $T$에 제어가능하다. (ii) $W_T$는 [[invertible-matrix|가역]]이다. (iii) $W_T$는 양의 정부호이다.
4. (시간에 따른 변화) $T$에서의 값이 $W_T$인 행렬값 함수는 $[0, \infty)$에서 연속미분가능하고, 모든 $T \ge 0$에서
   $$
   \begin{aligned}
   &\tfrac{d}{dT}W_T \\
   &= \exp(TA)BB^T\exp(TA^T) \\
   &= AW_T + W_TA^T + BB^T
   \end{aligned}
   $$
   이다. $0 \le T \le T'$이면 $W_{T'} - W_T$는 양의 준정부호이다.
:::

:::english
Let $(A, B)$ be a linear control system with $A$ of size $n \times n$ and $B$ of size $n \times m$. For $T \ge 0$ the matrix $W_T = \int_0^T \exp(sA)BB^T\exp(sA^T)\,ds$ is the **controllability Gramian** in time $T$. In (1)–(3), $T > 0$.

1. (Quadratic form) $W_T$ is symmetric and $\langle W_T\eta, \xi \rangle = \int_0^T \langle B^T\exp(sA^T)\eta, B^T\exp(sA^T)\xi \rangle\,ds$ for all $\eta, \xi$. In particular $\langle W_T\eta, \eta \rangle = \int_0^T \lVert B^T\exp(sA^T)\eta \rVert^2\,ds$, so $W_T$ is positive semidefinite. For $\eta \in \mathbb{R}^n$ the following are equivalent: (i) $W_T\eta = 0$; (ii) $B^T\exp(sA^T)\eta = 0$ for all $s \in [0, T]$; (iii) $\eta$ is orthogonal to every element of $\mathcal{R}_T$.
2. (Reachable set) $\mathcal{R}_T = \operatorname{Col} W_T$.
3. (Controllability) The following are equivalent: (i) $(A, B)$ is controllable in time $T$; (ii) $W_T$ is invertible; (iii) $W_T$ is positive definite.
4. (Dependence on time) $T \in [0, \infty)$ gives a continuously differentiable matrix-valued function $W_T$ with $\frac{d}{dT}W_T = \exp(TA)BB^T\exp(TA^T) = AW_T + W_TA^T + BB^T$. If $0 \le T \le T'$ then $W_{T'} - W_T$ is positive semidefinite.
:::

## 직관

방 안의 가구를 밀어 옮기는데 어느 방향으로는 가볍게 밀리고 어느 방향으로는 꿈쩍도 하지 않는다고 합시다. 방향마다 얼마나 잘 밀리는지를 한 장의 표로 만든 것이 그람 행렬입니다. 방향 $\eta$에 대한 값 $\langle W_T\eta, \eta \rangle$은 입력이 그 방향으로 미치는 힘의 세기를 시간 $T$ 동안 모은 것입니다. 이 값이 $0$이면 그 방향으로는 한순간도 힘이 닿지 않습니다.

(1)의 마지막 문장이 핵심입니다. 도달집합과 직교하는 방향은 정확히 이 값이 $0$인 방향입니다. 그래서 그람 행렬의 열공간이 도달집합 그 자체가 됩니다. 함수의 공간에 있는 제어를 하나하나 살피지 않고, $n \times n$ 행렬 하나를 계산하면 어디까지 갈 수 있는지를 압니다.

그람 행렬은 갈 수 있는지뿐 아니라 얼마나 힘든지도 담고 있습니다. $W_T$의 작은 고윳값에 속하는 방향으로 가려면 큰 입력이 듭니다.

## 증명

:::idea
$\mathcal{R}_T$와 직교하는 벡터를 찾는다. $\eta$가 그런 벡터이면 입력으로 $u(s) = B^T\exp((T - s)A^T)\eta$를 넣어 보아 적분 $\int \lVert B^T\exp(sA^T)\eta \rVert^2$이 $0$임을 안다. 두 부분공간의 직교 여공간이 같으면 두 부분공간이 같다.
:::

:::hint
$\eta \in \mathbb{R}^n$일 때 $W_T\eta$는 어떤 제어로 닿은 상태인가?
:::

:::proof
"계 (n)"은 [[linear-control-system|선형 제어계]]의 번호, "직교 (n)"은 [[orthogonal-complement|직교 여공간]]의 번호이다. $\exp(sA)^T = \exp(sA^T)$인 것은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (3)이고, $\langle Mx, y \rangle = \langle x, M^Ty \rangle$인 것은 [[standard-inner-product|표준내적]]의 (4)이다. $E(s) = \exp(sA)BB^T\exp(sA^T)$로 쓴다. $E$는 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)와 [[matrix-valued-functions|행렬값 함수]]의 (3)에 의해 연속미분가능하다.

**(1)** $E(s)^T = E(s)$이므로 $W_T$는 대칭이다. 계 (6)의 (ii)를 $E(s)\eta$에 쓰고 전치를 옮기면
$$
\begin{aligned}
&\langle W_T\eta, \xi \rangle = \int_0^T \langle E(s)\eta, \xi \rangle\,ds \\
&= \int_0^T \langle B^T\exp(sA^T)\eta, \\
&\qquad\quad B^T\exp(sA^T)\xi \rangle\,ds
\end{aligned}
$$
이다. ($E(s)\eta$의 적분이 $W_T\eta$인 것은 행렬값 함수의 (7)의 (iii)을 $n \times 1$ 행렬에 쓴 것이다.) $\xi = \eta$이면 피적분함수가 $0$ 이상이므로 $W_T$는 양의 준정부호이다.

(i)이면 $\int_0^T \lVert B^T\exp(sA^T)\eta \rVert^2\,ds = 0$이고 피적분함수가 연속이므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 (ii)이다. (ii)이면 임의의 제어 $u$에 대하여 계 (6)의 (ii)에 의해
$$
\begin{aligned}
&\Bigl\langle \int_0^T \exp((T - s)A)Bu(s)\,ds, \eta \Bigr\rangle \\
&= \int_0^T \langle u(s), \\
&\qquad\quad B^T\exp((T - s)A^T)\eta \rangle\,ds \\
&= 0
\end{aligned}
$$
이므로 (iii)이다. (iii)이라 하자. $u(s) = B^T\exp((T - s)A^T)\eta$로 두면 계 (6)의 (iv)에 의해
$$
\begin{aligned}
&\int_0^T \exp((T - s)A)Bu(s)\,ds \\
&= \int_0^T E(T - s)\eta\,ds = W_T\eta
\end{aligned}
$$
이므로 $W_T\eta \in \mathcal{R}_T$이다. 따라서 $\langle W_T\eta, \eta \rangle = 0$이고, $W_T$가 양의 준정부호이므로 [[positive-definite-matrix|양의 정부호 행렬]]의 (5)의 (ii)에 의해 $W_T\eta = 0$이다.

**(2)** 방금 계산은 $\eta$가 무엇이든 성립하므로 $\operatorname{Col} W_T \subseteq \mathcal{R}_T$이다. $W_T$가 대칭이므로 [[kernel-of-transpose-product|AᵀA 의 핵과 가역성]]의 (5)에 의해 $(\operatorname{Col} W_T)^\perp$는 $W_T\eta = 0$인 $\eta$ 전체의 집합이고, (1)에 의해 이것은 $\mathcal{R}_T^\perp$와 같다. 도달집합과 제어가능성의 (1)에 의해 $\mathcal{R}_T$는 부분공간이므로 직교 (5)에 의해 $\mathcal{R}_T = (\mathcal{R}_T^\perp)^\perp = \bigl((\operatorname{Col} W_T)^\perp\bigr)^\perp = \operatorname{Col} W_T$이다.

**(3)** 도달집합과 제어가능성의 (3)에 의해 (i)은 $\mathcal{R}_T = \mathbb{R}^n$과 같고, (2)에 의해 $\operatorname{Col} W_T = \mathbb{R}^n$, 곧 행렬의 계수의 (3)과 (5)에 의해 $W_T$가 가역인 것과 같다. 양의 준정부호인 $W_T$가 가역인 것과 양의 정부호인 것이 같다는 것은 양의 정부호 행렬의 (5)의 (iii)이다.

**(4)** $E$가 연속이므로 행렬값 함수의 (7)의 (iv)에 의해 $W_T$는 $T$에 대해 연속미분가능하고 도함수는 $E(T)$이다. 또 곱의 미분에 의해 $E'(s) = AE(s) + E(s)A^T$이므로, 같은 (7)의 (iii)과 (iv)에 의해
$$
\begin{aligned}
E(T) - BB^T &= \int_0^T E'(s)\,ds \\
&= AW_T + W_TA^T
\end{aligned}
$$
이다. $T \le T'$이면 $\langle (W_{T'} - W_T)\eta, \eta \rangle = \int_T^{T'} \lVert B^T\exp(sA^T)\eta \rVert^2\,ds \ge 0$이다.
:::

## 예시와 반례

:::example[상태가 하나인 계의 그람 행렬]
$n = m = 1$, $A = (a)$, $B = (b)$이면 $W_T = \bigl(b^2\int_0^T \exp(2as)\,ds\bigr)$입니다. $a = 0$이면 성분은 $b^2T$이고, $a \ne 0$이면 $b^2(\exp(2aT) - 1)/(2a)$입니다. $b \ne 0$이면 $T > 0$에서 양수입니다. $a < 0$이면 $T$가 커져도 $b^2/(-2a)$를 넘지 않고, $a \ge 0$이고 $b \ne 0$이면 한없이 커집니다.
:::

:::example[이중 적분기의 그람 행렬]
$x_1' = x_2$, $x_2' = u$이면 $\exp(sA)B = \begin{pmatrix} s \\ 1 \end{pmatrix}$이므로
$$
\begin{aligned}
W_T &= \int_0^T \begin{pmatrix} s^2 & s \\ s & 1 \end{pmatrix}ds \\
&= \begin{pmatrix} T^3/3 & T^2/2 \\ T^2/2 & T \end{pmatrix}
\end{aligned}
$$
입니다. 행렬식은 $T^4/12$이고 $T > 0$이면 양수이므로 이 계는 아무리 짧은 시간에도 제어가능합니다. $T$가 작으면 왼쪽 위 성분 $T^3/3$이 아주 작습니다. 짧은 시간에 자리를 옮기는 일은 속도를 바꾸는 일보다 훨씬 힘듭니다.
:::

:::counterexample[피적분 행렬이 가역이어야 하는 것은 아니다]
위의 이중 적분기에서 피적분 행렬 $\exp(sA)BB^T\exp(sA^T)$는 모든 $s$에서 계수가 $1$이고 가역이 아닙니다. 순간마다 입력은 한 방향으로만 힘을 줍니다. 그 방향 $(s, 1)$이 시간에 따라 돌기 때문에 모은 것이 가역이 됩니다. $A = O$이면 방향이 돌지 않아 $W_T = T\,BB^T$이고, 이것은 $B$의 계수가 $n$일 때에만 가역입니다.
:::

## 확인 질문

:::check[$W_T$의 정의에서 $\exp(sA)$를 $\exp((T - s)A)$로 바꾸면 달라지는가?]
전치인 쪽도 함께 바꾸면 달라지지 않습니다. [[linear-control-system|선형 제어계]]의 (6)의 (iv)에 의해 $s$를 $T - s$로 바꾸어도 적분은 같습니다. 해의 공식에는 $\exp((T - s)A)$가 나오므로 이 꼴로 적는 책도 많습니다.
:::

:::check[$W_1$이 가역이 아니면 $W_2$는 가역일 수 있는가?]
상수계수에서는 그럴 수 없습니다. $W_1\eta = 0$이면 (1)에 의해 $[0, 1]$에서 $B^T\exp(sA^T)\eta = 0$이고, 이 함수의 성분은 모든 실수에서 수렴하는 멱급수이므로 한 구간에서 $0$이면 어디서나 $0$입니다. 따라서 $W_2\eta = 0$입니다.
:::
