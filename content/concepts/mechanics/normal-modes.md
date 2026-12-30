---
title: 정규모드
title_en: Normal Modes
aliases: [정규진동수, 기준모드, 기준 진동, 고유 진동, 선형 진동계, normal mode, normal frequency, normal coordinates]
kind: theorem
field: mechanics
msc: ["70J10", "34A30"]
level: undergrad
summary: 힘이 자리의 선형 함수이고 대칭행렬로 적히는 뉴턴 방정식은 비의 고윳값마다 하나씩, 서로 얽히지 않은 방정식으로 갈라진다. 비의 고윳값이 양수이면 진동하고, 0이면 등속으로 움직이고, 음수이면 지수함수로 커지는 해가 있다. 모든 해가 유계인 것과 평형점이 안정인 것은 둘 다 힘의 행렬이 양의 정부호인 것과 같다.
requires: [standard-inner-product, positive-definite-matrix, newton-equation-of-motion, simultaneous-diagonalization-of-two-quadratic-forms, hyperbolic-cosine-and-sine, equilibrium-and-stability, derivatives-of-cosine-and-sine, chain-rule, one-sided-inverse-of-square-matrix, curves-and-mean-value-inequality, derivative-and-monotonicity, cosine-and-sine, laws-of-exponential-function, triangle-inequality-for-norm, periodicity-of-trigonometric-functions, sqrt2-is-irrational]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "4.3.1 소절, 식 (4.25)–(4.29) (p.81), 식 (4.30)–(4.32) (p.82)"
    checked: original
    note: "출처는 퍼텐셜 에너지의 최소에서 얻은 두 행렬을 놓고, 퍼텐셜 쪽 행렬이 양의 준정부호인 경우에 좌표를 바꾸어 진동수가 0이 아닌 식과 0인 식을 (4.31)에 적는다. 출처의 정규모드는 바꾼 좌표 하나하나를 가리키는데, 이 항목은 한 벡터의 실수배로만 움직이는 해를 정규모드라 부른다. 이 항목의 진술은 음수인 비의 고윳값을 함께 다루고, 유계인 것과 안정인 것의 판정, 공통 주기의 판정을 더해 증명한다."
  - ref: lebl-diffyqs
    loc: "3.6절 Second-order systems and applications, 3.6.1 소절 (pp.152–154)과 Theorem 3.6.1 (p.154), Exercise 3.6.2 (p.154), Example 3.6.1 (pp.154–156)"
    checked: original
    note: "출처는 용수철로 이어진 물체들의 방정식을 질량 행렬과 강성 행렬로 적고 질량 행렬의 역행렬을 곱한 뒤, 고윳값이 서로 다르고 0 이하인 경우의 일반해를 Theorem 3.6.1로 적는다. 출처의 강성 행렬은 이 항목의 K 와 부호가 반대이다. Exercise 3.6.2는 (5)의 고윳값이 0인 경우와 같다. 출처는 일반해의 항 하나하나를 정규모드라 부른다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산과 수치 적분)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 노름을 준다. $K$와 $\mathsf{M}$은 $n \times n$ 대칭행렬이고 $\mathsf{M}$은 [[positive-definite-matrix|양의 정부호]]이다. $W(a) = \tfrac{1}{2}\langle Ka, a \rangle$이면 $\operatorname{grad} W(a) = Ka$이다. 질량 행렬이 $\mathsf{M}$이고 $a \frown b \in \mathbb{R}^n \frown \mathbb{R}^n$에서의 힘이 $-Ka$인 [[newton-equation-of-motion|뉴턴 방정식]]
$$
\mathsf{M}y'' = -Ky
$$
를 생각한다. $\lambda_k = \lambda_k(K, \mathsf{M})$은 [[simultaneous-diagonalization-of-two-quadratic-forms|비의 고윳값]]이고, $P$는 그 항목의 (1)에서와 같이 $P^T\mathsf{M}P = I_n$, $P^TKP = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$인 가역행렬이다. $P$의 $k$번째 열을 $\mathbf{p}_k$로 쓴다.

**기본이 되는 두 함수.** 실수 $\lambda$마다 함수 $\mathsf{c}_\lambda, \mathsf{s}_\lambda : \mathbb{R} \to \mathbb{R}$를 다음과 같이 정한다. $\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]이다.

| | $\mathsf{c}_\lambda(t)$ | $\mathsf{s}_\lambda(t)$ |
|---|---|---|
| $\lambda > 0$, $\omega = \sqrt{\lambda}$ | $\cos(\omega t)$ | $\sin(\omega t)/\omega$ |
| $\lambda = 0$ | $1$ | $t$ |
| $\lambda < 0$, $\kappa = \sqrt{-\lambda}$ | $\cosh(\kappa t)$ | $\sinh(\kappa t)/\kappa$ |

**정규모드.** $v \in \mathbb{R}^n$이 $0$이 아니고 $\eta : \mathbb{R} \to \mathbb{R}$가 영함수가 아니며, $t$에서의 값이 $\eta(t)v$인 곡선이 위 방정식의 해이면 이 해를 **정규모드**(normal mode)라 한다. $\lambda_k > 0$이면 $\sqrt{\lambda_k}$를 이 방정식의 **정규진동수**(normal frequency)라 한다.

다음이 성립한다.

1. (모든 해) 곡선 $y : I \to \mathbb{R}^n$이 구간 $I$ 위의 해인 것은 정확히, $\eta = P^{-1}y = P^T\mathsf{M}y$의 성분이 모두 두 번 미분가능하고 모든 $k$에서 $\eta_k'' = -\lambda_k\eta_k$일 때이다. $a$, $b \in \mathbb{R}^n$이면 $0$에서의 처음 상태가 $a \frown b$인 최대 해는 정의역이 $\mathbb{R}$이고
   $$
   \begin{aligned}
   y(t) = \sum_{k=1}^{n} \bigl(&\langle \mathsf{M}a, \mathbf{p}_k \rangle\,\mathsf{c}_{\lambda_k}(t) \\
   &+ \langle \mathsf{M}b, \mathbf{p}_k \rangle\,\mathsf{s}_{\lambda_k}(t)\bigr)\mathbf{p}_k
   \end{aligned}
   $$
   이다.
2. (정규모드의 꼴) $v \ne 0$이고 $\eta : \mathbb{R} \to \mathbb{R}$가 영함수가 아니라 하자. $\eta(t)v$가 해인 것은 정확히, $\eta$가 두 번 미분가능하고 어떤 실수 $\lambda$에 대하여 $Kv = \lambda\mathsf{M}v$, $\eta'' = -\lambda\eta$일 때이다. 이때 $\lambda$는 비의 고윳값이다.
3. (에너지) $y$가 해이고 $\eta = P^{-1}y$이면
   $$
   \begin{aligned}
   &\tfrac{1}{2}\langle \mathsf{M}y', y' \rangle + \tfrac{1}{2}\langle Ky, y \rangle \\
   &\quad = \sum_{k=1}^{n} \tfrac{1}{2}\bigl((\eta_k')^2 + \lambda_k\eta_k^2\bigr)
   \end{aligned}
   $$
   이고, 오른쪽 합의 $n$개의 항은 하나하나가 $t$에 무관하다.
4. (유계와 안정) 다음 넷은 서로 같다.
   - (i) $K$는 양의 정부호이다. 곧 $\lambda_1 > 0$이다.
   - (ii) $\mathbb{R}$ 위의 모든 해가 유계이다.
   - (iii) $\mathbb{R}$ 위의 모든 해가 $\{t \in \mathbb{R} : t \ge 0\}$에서 유계이다.
   - (iv) $0 \in \mathbb{R}^{2n}$은 뉴턴 방정식과 상태공간의 (1)의 1계 방정식 $x' = f(x)$의 안정인 [[equilibrium-and-stability|평형점]]이다.
5. ($0$ 이하인 비의 고윳값) $v \ne 0$이고 $Kv = \lambda\mathsf{M}v$라 하자. $\lambda = 0$이면 모든 실수 $\alpha$, $\beta$에서 $(\alpha + \beta t)v$가 해이다. $\lambda < 0$이면 $\kappa = \sqrt{-\lambda}$에 대하여 $\exp(\kappa t)v$와 $\exp(-\kappa t)v$가 해이다. $K$가 양의 준정부호이면, 해 $y : \mathbb{R} \to \mathbb{R}^n$마다 실수 $C$가 있어 모든 $t$에서 $\lVert y(t) \rVert \le C(1 + |t|)$이다.
6. (공통 주기) $K$가 양의 정부호라 하자. $T > 0$일 때, 모든 해 $y$와 모든 실수 $t$에서 $y(t + T) = y(t)$인 것은 정확히 모든 $k$에서 $\sqrt{\lambda_k}\,T/(2\pi)$가 정수일 때이다. 이런 $T > 0$이 있는 것은 정확히 모든 $k$에서 $\sqrt{\lambda_k}/\sqrt{\lambda_1}$이 유리수일 때이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$ and its norm. Let $K$ and $\mathsf{M}$ be symmetric $n \times n$ matrices with $\mathsf{M}$ positive definite. If $W(a) = \tfrac{1}{2}\langle Ka, a \rangle$, then $\operatorname{grad} W(a) = Ka$. Consider Newton's equation $\mathsf{M}y'' = -Ky$ with mass matrix $\mathsf{M}$ and force $-Ka$ at $a \frown b \in \mathbb{R}^n \frown \mathbb{R}^n$. Let $\lambda_k = \lambda_k(K, \mathsf{M})$ be the ratio eigenvalues, and let $P$ be an invertible matrix with $P^T\mathsf{M}P = I_n$ and $P^TKP = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$; write $\mathbf{p}_k$ for its $k$-th column.

Two basic functions. For real $\lambda$ define $\mathsf{c}_\lambda, \mathsf{s}_\lambda : \mathbb{R} \to \mathbb{R}$ by: $\cos(\omega t)$ and $\sin(\omega t)/\omega$ if $\lambda > 0$, $\omega = \sqrt{\lambda}$; $1$ and $t$ if $\lambda = 0$; $\cosh(\kappa t)$ and $\sinh(\kappa t)/\kappa$ if $\lambda < 0$, $\kappa = \sqrt{-\lambda}$.

Normal modes. If $v \in \mathbb{R}^n$ is nonzero, $\eta : \mathbb{R} \to \mathbb{R}$ is not the zero function, and the curve $\eta(t)v$ is a solution, this solution is called a normal mode. If $\lambda_k > 0$, then $\sqrt{\lambda_k}$ is called a normal frequency of the equation.

The following hold.

1. (All solutions) A curve $y : I \to \mathbb{R}^n$ is a solution on the interval $I$ if and only if the components of $\eta = P^{-1}y = P^T\mathsf{M}y$ are twice differentiable and $\eta_k'' = -\lambda_k\eta_k$ for all $k$. For $a, b \in \mathbb{R}^n$ the maximal solution with initial state $a \frown b$ at $0$ has domain $\mathbb{R}$ and is $y(t) = \sum_k (\langle \mathsf{M}a, \mathbf{p}_k \rangle\,\mathsf{c}_{\lambda_k}(t) + \langle \mathsf{M}b, \mathbf{p}_k \rangle\,\mathsf{s}_{\lambda_k}(t))\mathbf{p}_k$.
2. (Form of a normal mode) Let $v \ne 0$ and let $\eta : \mathbb{R} \to \mathbb{R}$ not be the zero function. Then $\eta(t)v$ is a solution if and only if $\eta$ is twice differentiable and $Kv = \lambda\mathsf{M}v$, $\eta'' = -\lambda\eta$ for some real $\lambda$. In this case $\lambda$ is a ratio eigenvalue.
3. (Energy) If $y$ is a solution and $\eta = P^{-1}y$, then $\tfrac{1}{2}\langle \mathsf{M}y', y' \rangle + \tfrac{1}{2}\langle Ky, y \rangle = \sum_k \tfrac{1}{2}((\eta_k')^2 + \lambda_k\eta_k^2)$, and each of the $n$ terms on the right is independent of $t$.
4. (Boundedness and stability) The following are equivalent: (i) $K$ is positive definite, that is, $\lambda_1 > 0$; (ii) every solution on $\mathbb{R}$ is bounded; (iii) every solution on $\mathbb{R}$ is bounded on $\{t \in \mathbb{R} : t \ge 0\}$; (iv) $0 \in \mathbb{R}^{2n}$ is a stable equilibrium of the associated first-order equation $x' = f(x)$.
5. (Ratio eigenvalues $\le 0$) Let $v \ne 0$ and $Kv = \lambda\mathsf{M}v$. If $\lambda = 0$, then $(\alpha + \beta t)v$ is a solution for all real $\alpha$, $\beta$. If $\lambda < 0$ and $\kappa = \sqrt{-\lambda}$, then $\exp(\kappa t)v$ and $\exp(-\kappa t)v$ are solutions. If $K$ is positive semidefinite, then for every solution $y : \mathbb{R} \to \mathbb{R}^n$ there is a real $C$ with $\lVert y(t) \rVert \le C(1 + |t|)$ for all $t$.
6. (Common period) Let $K$ be positive definite. For $T > 0$ we have $y(t + T) = y(t)$ for all solutions $y$ and all real $t$ if and only if $\sqrt{\lambda_k}\,T/(2\pi)$ is an integer for every $k$. Such a $T > 0$ exists if and only if $\sqrt{\lambda_k}/\sqrt{\lambda_1}$ is rational for every $k$.
:::

## 직관

똑같은 물체 둘이 저마다 같은 세기의 용수철로 벽에 매여 있고, 두 물체 사이도 용수철로 이어져 있다고 합시다. 하나를 건드리면 다른 것도 움직이기 때문에 두 자리의 방정식은 서로 얽혀 있습니다. 그런데 두 물체를 같은 쪽으로 똑같이 옮겼다가 놓으면 둘은 계속 나란히 움직입니다. 움직이는 동안 자리들의 비가 바뀌지 않는 이런 운동이 정규모드입니다. (2)는 그 비를 적는 벡터 $v$가 $Kv = \lambda\mathsf{M}v$를 만족해야 한다고 말합니다. 힘 $-Kv$가 $\mathsf{M}v$의 실수배여야 가속도가 $v$의 실수배가 되어 비가 유지되기 때문입니다.

[[simultaneous-diagonalization-of-two-quadratic-forms|동시 대각화]]는 그런 벡터 $\mathbf{p}_1, \dots, \mathbf{p}_n$이 공간 전체의 기저를 이룰 만큼 있다고 말합니다. 그래서 아무 해나 이 방향들로 나누면 성분마다 $\eta_k'' = -\lambda_k\eta_k$라는 방정식 하나씩만 남습니다. (1)의 식은 처음 자리와 처음 속도를 이 방향들로 나눈 다음, 성분을 따로 풀어 다시 더한 것입니다. 성분을 구할 때 $\langle a, \mathbf{p}_k \rangle$가 아니라 $\langle \mathsf{M}a, \mathbf{p}_k \rangle$를 쓴다는 점에 주의하세요. $\mathbf{p}_k$들은 표준내적이 아니라 $\langle \mathsf{M}x, y \rangle$라는 내적에 대하여 서로 수직입니다.

$\lambda_k$의 부호는 그 방향으로 밀었을 때 힘이 어느 쪽을 향하는지 알려 줍니다. 양수이면 되돌리는 힘이어서 진동하고, $0$이면 힘이 없어서 등속으로 움직이고, 음수이면 밀어내는 힘이어서 지수함수로 멀어지는 해가 생깁니다.

## 증명

:::idea
$y = P\eta$로 바꾸고 방정식의 왼쪽에 $P^T$를 곱하면 $\mathsf{M}$은 단위행렬로, $K$는 대각행렬로 바뀌어 성분마다의 방정식이 된다. (2)는 $\eta$가 $0$이 아닌 시각 하나를 골라 $v$에 관한 식을 얻는다. (4)와 (6)은 정규모드 하나하나를 해로 넣어 보면 필요한 조건이 나온다.
:::

:::hint
$\mathsf{c}_\lambda' = -\lambda\mathsf{s}_\lambda$와 $\mathsf{s}_\lambda' = \mathsf{c}_\lambda$를 세 경우에 모두 확인하라.
:::

:::hint
(4)에서 $\lambda_1 \le 0$이면 $t \ge 0$에서 유계가 아닌 해를 $\eta(t)\mathbf{p}_1$ 꼴로 찾으라. (iv)는 속도까지 유계여야 한다는 조건이다.
:::

:::proof
$W$는 성분의 이차 다항식이고 $K$가 대칭이므로 $\partial_i W(a) = \sum_{j} k_{ij}a_j$, 곧 $\operatorname{grad} W(a) = Ka$이다. 아래에서 "동시 대각화 (n)"은 [[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 번호, "뉴턴 (n)"은 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 번호이다. $\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이라 하자.

**두 함수의 도함수.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 쌍곡코사인과 쌍곡사인의 (4), 그리고 [[chain-rule|연쇄법칙]]에 의해 모든 실수 $\lambda$에서
$$
\begin{aligned}
\mathsf{c}_\lambda' &= -\lambda\mathsf{s}_\lambda, & \mathsf{s}_\lambda' &= \mathsf{c}_\lambda, \\
\mathsf{c}_\lambda(0) &= 1, & \mathsf{s}_\lambda(0) &= 0
\end{aligned}
$$
이다. 예컨대 $\lambda < 0$이면 $\mathsf{c}_\lambda' = \kappa\sinh(\kappa t) = \kappa^2\mathsf{s}_\lambda = -\lambda\mathsf{s}_\lambda$이다. 따라서 $\mathsf{c}_\lambda'' = -\lambda\mathsf{c}_\lambda$이고 $\mathsf{s}_\lambda'' = -\lambda\mathsf{s}_\lambda$이다.

**(1)** $(P^T\mathsf{M})P = I_n$이므로 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $P^{-1} = P^T\mathsf{M}$이다. $y = P\eta$이고, 상수 행렬을 곱하는 것은 미분과 바꿀 수 있으므로([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)) $y$가 두 번 미분가능한 것과 $\eta$가 두 번 미분가능한 것은 같고 $y'' = P\eta''$이다. $P^T$는 가역이므로 $\mathsf{M}y'' = -Ky$는
$$
\begin{aligned}
P^T\mathsf{M}P\eta'' &= -P^TKP\eta, \\
\eta'' &= -\Lambda\eta
\end{aligned}
$$
와 같다. 성분으로 쓰면 첫 주장이다.

$\alpha = P^T\mathsf{M}a$, $\beta = P^T\mathsf{M}b$라 하면 $\alpha_k = \langle \mathsf{M}a, \mathbf{p}_k \rangle$, $\beta_k = \langle \mathsf{M}b, \mathbf{p}_k \rangle$이다. $\eta_k = \alpha_k\mathsf{c}_{\lambda_k} + \beta_k\mathsf{s}_{\lambda_k}$는 $\eta_k'' = -\lambda_k\eta_k$, $\eta_k(0) = \alpha_k$, $\eta_k'(0) = \beta_k$를 만족한다. 따라서 $y = P\eta = \sum_k \eta_k\mathbf{p}_k$는 $\mathbb{R}$ 위의 해이고 $y(0) = P\alpha = PP^{-1}a = a$, $y'(0) = P\beta = b$이다. 뉴턴 (2)의 최대 해의 정의역은 처음 상태가 같은 모든 해의 정의역을 포함하므로 $\mathbb{R}$이고, 최대 해는 이 $y$이다.

**(2)** 조건이 성립하면 $\mathsf{M}(\eta v)'' = \eta''\mathsf{M}v = -\eta\lambda\mathsf{M}v = -K(\eta v)$이므로 $\eta v$는 해이다. 거꾸로 $\eta v$가 해라 하자. $v_i \ne 0$인 $i$가 있고 $\eta$는 해의 $i$번째 성분을 $v_i$로 나눈 것이므로 두 번 미분가능하다. 방정식은 모든 $t$에서
$$
\eta''(t)\mathsf{M}v = -\eta(t)Kv
$$
라는 것이다. $\eta(t_1) \ne 0$인 $t_1$을 잡고 $\lambda = -\eta''(t_1)/\eta(t_1)$이라 하면 $t = t_1$에서의 식은 $Kv = \lambda\mathsf{M}v$이다. 이것을 다시 넣으면 모든 $t$에서 $(\eta''(t) + \lambda\eta(t))\mathsf{M}v = 0$이고, $\mathsf{M}$은 가역이므로 $\mathsf{M}v \ne 0$이어서 $\eta'' = -\lambda\eta$이다. $v \ne 0$이므로 동시 대각화 (3)에 의해 $\lambda$는 비의 고윳값이다.

**(3)** $y = P\eta$, $y' = P\eta'$이므로 동시 대각화 (1)의 두 식에 의해 $\langle \mathsf{M}y', y' \rangle = \sum_k (\eta_k')^2$이고 $\langle Ky, y \rangle = \sum_k \lambda_k\eta_k^2$이다. $k$번째 항의 도함수는 $\eta_k'\eta_k'' + \lambda_k\eta_k\eta_k' = \eta_k'(\eta_k'' + \lambda_k\eta_k) = 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 상수이다.

**(4)** (i)의 두 조건이 같은 것은 동시 대각화 (5)이다.

(i)이면 모든 $\lambda_k > 0$이므로 $|\mathsf{c}_{\lambda_k}| \le 1$, $|\mathsf{s}_{\lambda_k}| \le 1/\sqrt{\lambda_k}$이다([[cosine-and-sine|코사인과 사인]]의 (4)). 모든 해는 (1)에 의해 $\mathbb{R}$ 위의 해를 제한한 것이므로 (ii)가 성립한다. 또 $y'$의 $\mathbf{p}_k$의 계수는 $-\alpha_k\lambda_k\mathsf{s}_{\lambda_k} + \beta_k\mathsf{c}_{\lambda_k}$이므로 $y'$도, 따라서 $y \frown y'$도 유계이다. 뉴턴 (1)의 $f(a \frown b) = b \frown (-\mathsf{M}^{-1}Ka)$는 선형사상이고, $x' = f(x)$의 해는 모두 $y \frown y'$ 꼴이다. [[equilibrium-and-stability|평형점과 점근 안정]]의 (5)의 (ii)에 의해 (iv)가 성립한다.

(ii)이면 (iii)인 것은 분명하고, (iv)이면 같은 항목의 (5)의 (ii)에 의해 모든 $y \frown y'$이 $t \ge 0$에서 유계이므로 (iii)이다. 끝으로 (iii)이면 (i)임을 대우로 보인다. $\lambda_1 \le 0$이라 하자. $\lambda_1 = 0$이면 (1)에 의해 $t\,\mathbf{p}_1$이 해이고 $t \ge 0$에서 유계가 아니다. $\lambda_1 < 0$이면 $\cosh(\kappa t)\mathbf{p}_1$이 해이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $t \ge 0$에서 $\cosh(\kappa t) \ge \tfrac{1}{2}\exp(\kappa t) \ge \tfrac{1}{2}(1 + \kappa t)$이므로 유계가 아니다.

**(5)** $\alpha + \beta t$의 이계도함수는 $0$이고 $\exp(\pm\kappa t)$의 이계도함수는 $\kappa^2\exp(\pm\kappa t) = -\lambda\exp(\pm\kappa t)$이므로 (2)에서 앞의 두 주장이 나온다($\alpha = \beta = 0$이면 값이 $0$인 해이다). $K$가 양의 준정부호이면 동시 대각화 (5)에 의해 모든 $\lambda_k \ge 0$이고, (1)의 식에서 $\lambda_k > 0$인 계수는 유계이며 $\lambda_k = 0$인 계수는 $\alpha_k + \beta_kt$이므로 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (5)에 의해 결론이 나온다.

**(6)** $\omega_k = \sqrt{\lambda_k}$라 하자. 모든 $\omega_kT/(2\pi)$가 정수이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\mathsf{c}_{\lambda_k}$와 $\mathsf{s}_{\lambda_k}$의 값이 $t + T$와 $t$에서 같으므로 (1)에 의해 모든 해가 그렇다. 거꾸로 모든 해가 그렇다면 해 $\cos(\omega_kt)\mathbf{p}_k$의 $T$와 $0$에서의 값이 같으므로 $\cos(\omega_kT) = 1$이고, 삼각함수의 주기성의 (3)에 의해 $\omega_kT/(2\pi)$는 정수이다.

이런 $T > 0$이 있으면 $\omega_k/\omega_1$은 양의 정수 둘의 비이므로 유리수이다. 거꾸로 모든 $\omega_k/\omega_1$이 유리수이면 공통분모 $q$를 잡아 $T = 2\pi q/\omega_1$이라 하면 $\omega_kT/(2\pi) = q\,\omega_k/\omega_1$은 모두 정수이다.
:::

## 예시와 반례

:::example[주기가 맞지 않는 두 진동]
$n = 2$, $\mathsf{M} = I_2$, $K = \operatorname{diag}(1, 2)$이면 정규진동수는 $1$과 $\sqrt{2}$입니다. $\sqrt{2}$는 [[sqrt2-is-irrational|유리수가 아니므로]] (6)에 의해 모든 해에 통하는 주기는 없습니다. 해 $y(t) = (\cos t, \cos(\sqrt{2}\,t))$는 스스로도 주기를 갖지 않습니다. 어떤 $T > 0$이 주기이면 $y(T) = y(0) = (1, 1)$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $T/(2\pi)$와 $\sqrt{2}\,T/(2\pi)$가 모두 정수이고, 두 수의 비 $\sqrt{2}$가 유리수가 됩니다. $K = \operatorname{diag}(1, 4)$로 바꾸면 정규진동수가 $1$, $2$이고 $T = 2\pi$가 모든 해의 주기입니다.
:::

:::example[자유 입자와 언덕이 섞인 계]
$n = 3$, $\mathsf{M} = I_3$, $K = \operatorname{diag}(-1, 0, 1)$이라 합시다. $0$에서의 처음 상태가 $a \frown b$인 해는
$$
\begin{aligned}
y_1(t) &= a_1\cosh t + b_1\sinh t, \\
y_2(t) &= a_2 + b_2t, \\
y_3(t) &= a_3\cos t + b_3\sin t
\end{aligned}
$$
입니다. $b_1 = -a_1$이고 $b_2 = 0$이면 $y_1(t) = a_1\exp(-t)$이므로 이 해는 $t \ge 0$에서 유계입니다. 그래서 (4)는 해 하나가 아니라 모든 해에 관한 판정입니다. 질점이 원점에서 가만히 있는 해는 언제나 유계이지만 평형점은 불안정합니다.
:::

:::counterexample[같은 정규진동수의 정규모드 둘을 더한 해]
$n = 2$, $K = \mathsf{M} = I_2$라 합시다. $(\cos t, 0)$과 $(0, \sin t)$는 정규모드입니다. 두 해의 합 $y(t) = (\cos t, \sin t)$도 해이지만 정규모드는 아닙니다. $\eta(t)v$ 꼴이라면 $y(0) = (1, 0)$과 $y(\pi/2) = (0, 1)$이 모두 $v$의 실수배여야 하는데 그럴 수 없습니다. 정규진동수가 하나뿐이어도 직선 위를 오가지 않는 해가 있습니다.
:::

:::counterexample[대칭이 아닌 힘의 행렬]
$n = 2$, $\mathsf{M} = I_2$이고 힘이 $-Ba$, $B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이라 합시다. $B$의 고윳값은 $1$뿐이어서 양수이지만 모든 해가 유계인 것은 아닙니다. $y(t) = (-\tfrac{1}{2}t\sin t, \cos t)$는 $y_2'' = -y_2$이고 $y_1'' = -\cos t + \tfrac{1}{2}t\sin t = -y_1 - y_2$이므로 해인데, 첫째 성분이 유계가 아닙니다. $K$가 대칭이라는 가정, 곧 힘이 퍼텐셜 에너지에서 나온다는 가정이 (1)의 대각화에 쓰였습니다.
:::

## 확인 질문

:::check[비의 고윳값이 K 의 고윳값과 다른 까닭은 무엇인가요?]
비의 고윳값은 $Kv = \lambda v$가 아니라 $Kv = \lambda\mathsf{M}v$에서 나옵니다. $n = 1$이면 $K = (k)$, $\mathsf{M} = (m)$에 대하여 $\lambda = k/m$입니다. 용수철이 같아도 질량이 크면 천천히 흔들립니다. $\mathsf{M} = I_n$일 때만은 [[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 (6)에 의해 $K$의 고윳값과 같습니다.
:::

:::check[K 가 양의 준정부호이지만 양의 정부호가 아니면 평형점은 안정할까요?]
안정하지 않습니다. (4)의 (i)과 (iv)가 같으므로 양의 정부호여야 합니다. 이때는 $\lambda_1 = 0$이고, 해 $\beta t\,\mathbf{p}_1$은 $\beta \ne 0$이 아무리 작아도 원점에서 한없이 멀어집니다. 다만 (5)에 의해 멀어지는 빠르기는 $|t|$의 일차식을 넘지 못합니다.
:::
