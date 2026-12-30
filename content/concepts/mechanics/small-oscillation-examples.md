---
title: "작은 진동의 예: 맥놀이, 사슬, 세 원자, 이중 진자"
title_en: "Examples of Small Oscillations: Beats, Chains, Three Atoms, the Double Pendulum"
aliases: [맥놀이, 결합 진동자, 용수철 사슬, 삼원자 분자, 이중 진자의 정규진동수, 이중 진자의 평형 자리, beats, coupled oscillators, spring chain, triatomic molecule, double pendulum]
kind: theorem
field: mechanics
msc: ["70J10", "70H14"]
level: undergrad
summary: 용수철로 이은 두 물체, 양 끝을 고정한 사슬, 한 직선 위의 세 원자, 길이와 질량이 같은 이중 진자의 정규모드를 끝까지 계산한다. 두 물체가 약하게 이어져 있으면 움직임이 한쪽에서 다른 쪽으로 옮겨 갔다가 돌아오고, 고정된 곳이 없는 세 원자에서는 진동하지 않는 등속운동이 나온다. 이중 진자는 네 가지 평형 자리 가운데 두 추가 모두 아래에 있을 때만 안정하다.
requires: [normal-modes, simultaneous-diagonalization-of-two-quadratic-forms, natural-lagrangian, lagrange-dirichlet-stability, trigonometric-addition-formulas, definition-of-pi, periodicity-of-trigonometric-functions, instability-of-a-potential-equilibrium]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "4.3.2 소절, 식 (4.35)–(4.37) (p.83), 식 (4.38), (4.39) (p.84); 4.3.3 소절, 식 (4.40)–(4.46) (p.85), 식 (4.47)–(4.49) (p.86); 연습문제 4.6 (p.88); 9.1절, 식 (9.1)–(9.4) (p.160)"
    checked: original
    note: "(1)의 정규진동수와 (3)의 정규모드는 출처의 4.3.2, 4.3.3 소절이 계산한 것과 같다. 출처의 식 (4.41)은 셋째 새 좌표를 η₂로 적었으나 앞뒤의 식으로 보아 η₃이다. 9.1절은 끝이 없는 사슬에서 파수와 진동수의 관계 (9.4)를 얻고, (2)는 양 끝을 고정한 유한한 사슬을 다룬다. (4)는 출처의 연습문제 4.6이 묻는 정규진동수를 계산하고 나머지 평형 자리의 불안정까지 판정한다."
  - ref: lebl-diffyqs
    loc: "3.6절 Second-order systems and applications, 3.6.1 소절의 세 물체와 용수철 (p.152), Exercise 3.6.1 (p.153), Exercise 3.6.102 (p.161)"
    checked: original
    note: "출처는 두 벽 사이에 용수철로 이어진 물체 셋의 방정식을 적고, Exercise 3.6.1에서 물체가 n 개일 때의 행렬을 묻는다. 질량과 용수철 상수가 모두 같으면 (2)의 사슬이다. Exercise 3.6.102는 질량이 같은 수레 셋을 용수철 둘로 이은 계의 일반해를 구하는 것이고, (3)에서 m₁ = m₂ 인 경우이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.4절 Completely integrable Hamiltonian systems, 식 (8.81)과 그 아래의 문단 (p.246), 연습문제 8.18 (p.247)"
    checked: original
    note: "출처는 양 끝을 고정한 같은 질량의 입자들의 사슬을 해밀토니안으로 적고, 연습문제 8.18의 첫 부분에서 이웃한 입자 사이의 힘이 선형일 때의 고윳값과 고유벡터를 묻는다. (2)가 이 계산이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산과 수치 적분)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
(1)–(3)은 [[normal-modes|정규모드]]의 방정식 $\mathsf{M}y'' = -Ky$를 다룬다. 퍼텐셜 에너지는 $W(y) = \tfrac{1}{2}\langle Ky, y \rangle$이고, $y_i$는 평형 자리에서 잰 $i$번째 물체의 변위이다. 정규모드, 정규진동수와 [[simultaneous-diagonalization-of-two-quadratic-forms|비의 고윳값]]은 그 항목의 것이다. 비의 고윳값 $\lambda$에 대하여 $Kv = \lambda\mathsf{M}v$, $v \ne 0$인 $v$를 $\lambda$의 **모드 벡터**라 부른다. 다음이 성립한다.

1. (두 물체와 맥놀이) $m > 0$, $k > 0$, $\kappa \ge 0$이고 $n = 2$, $\mathsf{M} = mI_2$,
   $$
   \begin{aligned}
   W(y) &= \tfrac{1}{2}k(y_1^2 + y_2^2) \\
   &\quad + \tfrac{1}{2}\kappa(y_1 - y_2)^2
   \end{aligned}
   $$
   이라 하자. 비의 고윳값은 $k/m$와 $(k + 2\kappa)/m$이고 모드 벡터는 차례로 $(1, 1)$, $(1, -1)$이다. $\omega_1 = \sqrt{k/m}$, $\omega_2 = \sqrt{(k + 2\kappa)/m}$, $\Delta = \tfrac{1}{2}(\omega_2 - \omega_1)$, $\Sigma = \tfrac{1}{2}(\omega_1 + \omega_2)$라 하면, $0$에서의 처음 상태가 $(a, 0) \frown (0, 0)$인 해는
   $$
   \begin{aligned}
   y_1(t) &= a\cos(\Delta t)\cos(\Sigma t), \\
   y_2(t) &= a\sin(\Delta t)\sin(\Sigma t)
   \end{aligned}
   $$
   이다.
2. (양 끝을 고정한 사슬) $m > 0$, $k > 0$이고 $n$이 자연수이며 $\mathsf{M} = mI_n$이라 하자. $y_0 = y_{n+1} = 0$으로 약속하고
   $$
   W(y) = \tfrac{1}{2}k\sum_{i=0}^{n} (y_{i+1} - y_i)^2
   $$
   이라 하자. 비의 고윳값은 $j = 1, \dots, n$에 대한
   $$
   \lambda_j = \frac{4k}{m}\Bigl(\sin\frac{\pi j}{2(n + 1)}\Bigr)^2
   $$
   이고 $0 < \lambda_1 < \cdots < \lambda_n < 4k/m$이다. $i$번째 성분이 $\sin(\pi ij/(n + 1))$인 벡터 $\mathbf{s}_j$는 $\lambda_j$의 모드 벡터이다.
3. (한 직선 위의 세 원자) $m_1$, $m_2$, $k$가 양수이고 $n = 3$, $\mathsf{M} = \operatorname{diag}(m_1, m_2, m_1)$,
   $$
   \begin{aligned}
   W(y) &= \tfrac{1}{2}k(y_2 - y_1)^2 \\
   &\quad + \tfrac{1}{2}k(y_3 - y_2)^2
   \end{aligned}
   $$
   이라 하자. 비의 고윳값과 모드 벡터는 다음과 같다.

   | 비의 고윳값 | 모드 벡터 |
   |---|---|
   | $0$ | $(1, 1, 1)$ |
   | $k/m_1$ | $(1, 0, -1)$ |
   | $k/m_1 + 2k/m_2$ | $(m_2, -2m_1, m_2)$ |

   $0$에서의 처음 상태가 $a \frown b$인 해가 $\mathbb{R}$에서 유계인 것은 정확히 $m_1b_1 + m_2b_2 + m_1b_3 = 0$일 때이다.
4. (이중 진자) $m$, $\ell$, $\gamma$가 양수라 하자. 각 $\theta = (\theta_1, \theta_2) \in \mathbb{R}^2$에 대하여 평면의 두 점을
   $$
   \begin{aligned}
   X_1(\theta) &= \ell(\sin\theta_1, -\cos\theta_1), \\
   X_2(\theta) &= X_1(\theta) \\
   &\quad + \ell(\sin\theta_2, -\cos\theta_2)
   \end{aligned}
   $$
   로 두고, 곡선 $\theta(t)$를 따라 움직이는 두 점의 운동에너지 $\tfrac{1}{2}m\lVert (X_1 \circ \theta)' \rVert^2 + \tfrac{1}{2}m\lVert (X_2 \circ \theta)' \rVert^2$과 높이에 $m\gamma$를 곱해 더한 퍼텐셜 에너지를 생각한다. 이것은 $U = \mathbb{R}^2$에서
   $$
   \begin{aligned}
   \mathsf{G}(\theta) &= m\ell^2\begin{pmatrix} 2 & \delta(\theta) \\ \delta(\theta) & 1 \end{pmatrix}, \\
   \delta(\theta) &= \cos(\theta_1 - \theta_2), \\
   W(\theta) &= -m\gamma\ell(2\cos\theta_1 \\
   &\qquad\quad + \cos\theta_2)
   \end{aligned}
   $$
   인 [[natural-lagrangian|자연 라그랑지언]]의 두 항이다. [[lagrange-dirichlet-stability|평형 자리]]는 $\theta_1$과 $\theta_2$가 모두 $\pi$의 정수배인 $\theta$이다. $\cos\theta_1$과 $\cos\theta_2$의 값에 따라, $\operatorname{Hess} W(\theta)$의 $\mathsf{G}(\theta)$에 대한 비의 고윳값과 안정은 다음과 같다.

   | $\cos\theta_1$ | $\cos\theta_2$ | 비의 고윳값 | 판정 |
   |---|---|---|---|
   | $1$ | $1$ | $(2 \pm \sqrt{2})\gamma/\ell$ | 안정 |
   | $1$ | $-1$ | $\pm\sqrt{2}\,\gamma/\ell$ | 불안정 |
   | $-1$ | $1$ | $\pm\sqrt{2}\,\gamma/\ell$ | 불안정 |
   | $-1$ | $-1$ | $(-2 \pm \sqrt{2})\gamma/\ell$ | 불안정 |

   $\theta = (0, 0)$에서 $(2 - \sqrt{2})\gamma/\ell$의 모드 벡터는 $(1, \sqrt{2})$이고 $(2 + \sqrt{2})\gamma/\ell$의 모드 벡터는 $(1, -\sqrt{2})$이다.
:::

:::english
Parts (1)–(3) concern the equation $\mathsf{M}y'' = -Ky$ of normal modes, with potential energy $W(y) = \tfrac{1}{2}\langle Ky, y \rangle$, where $y_i$ is the displacement of the $i$-th body from equilibrium. If $\lambda$ is a ratio eigenvalue, a vector $v \ne 0$ with $Kv = \lambda\mathsf{M}v$ is called a mode vector of $\lambda$. The following hold.

1. (Two bodies and beats) Let $m > 0$, $k > 0$, $\kappa \ge 0$, $n = 2$, $\mathsf{M} = mI_2$ and $W(y) = \tfrac{1}{2}k(y_1^2 + y_2^2) + \tfrac{1}{2}\kappa(y_1 - y_2)^2$. The ratio eigenvalues are $k/m$ and $(k + 2\kappa)/m$, with mode vectors $(1, 1)$ and $(1, -1)$ respectively. Put $\omega_1 = \sqrt{k/m}$, $\omega_2 = \sqrt{(k + 2\kappa)/m}$, $\Delta = \tfrac{1}{2}(\omega_2 - \omega_1)$, $\Sigma = \tfrac{1}{2}(\omega_1 + \omega_2)$. The solution with initial state $(a, 0) \frown (0, 0)$ at $0$ is $y_1(t) = a\cos(\Delta t)\cos(\Sigma t)$, $y_2(t) = a\sin(\Delta t)\sin(\Sigma t)$.
2. (Chain with fixed ends) Let $m > 0$, $k > 0$, let $n$ be a natural number and $\mathsf{M} = mI_n$. With the convention $y_0 = y_{n+1} = 0$ let $W(y) = \tfrac{1}{2}k\sum_{i=0}^{n} (y_{i+1} - y_i)^2$. The ratio eigenvalues are $\lambda_j = \frac{4k}{m}(\sin\frac{\pi j}{2(n+1)})^2$ for $j = 1, \dots, n$, and $0 < \lambda_1 < \cdots < \lambda_n < 4k/m$. The vector $\mathbf{s}_j$ whose $i$-th component is $\sin(\pi ij/(n + 1))$ is a mode vector of $\lambda_j$.
3. (Three atoms on a line) Let $m_1, m_2, k > 0$, $n = 3$, $\mathsf{M} = \operatorname{diag}(m_1, m_2, m_1)$ and $W(y) = \tfrac{1}{2}k(y_2 - y_1)^2 + \tfrac{1}{2}k(y_3 - y_2)^2$. The ratio eigenvalues are $0$, $k/m_1$ and $k/m_1 + 2k/m_2$, with mode vectors $(1, 1, 1)$, $(1, 0, -1)$ and $(m_2, -2m_1, m_2)$ respectively. The solution with initial state $a \frown b$ at $0$ is bounded on $\mathbb{R}$ if and only if $m_1b_1 + m_2b_2 + m_1b_3 = 0$.
4. (Double pendulum) Let $m, \ell, \gamma > 0$. For angles $\theta = (\theta_1, \theta_2) \in \mathbb{R}^2$ let $X_1(\theta) = \ell(\sin\theta_1, -\cos\theta_1)$ and $X_2(\theta) = X_1(\theta) + \ell(\sin\theta_2, -\cos\theta_2)$ be two points of the plane, and consider the kinetic energy $\tfrac{1}{2}m\lVert (X_1 \circ \theta)' \rVert^2 + \tfrac{1}{2}m\lVert (X_2 \circ \theta)' \rVert^2$ of the two points moving along a curve $\theta(t)$ and the potential energy given by $m\gamma$ times the sum of the heights. These are the two terms of the natural Lagrangian on $U = \mathbb{R}^2$ with $\mathsf{G}(\theta) = m\ell^2\begin{pmatrix} 2 & \cos(\theta_1 - \theta_2) \\ \cos(\theta_1 - \theta_2) & 1 \end{pmatrix}$ and $W(\theta) = -m\gamma\ell(2\cos\theta_1 + \cos\theta_2)$. The equilibrium positions are the $\theta$ for which $\theta_1$ and $\theta_2$ are both integer multiples of $\pi$. According to the values $(\cos\theta_1, \cos\theta_2)$, the ratio eigenvalues of $\operatorname{Hess} W(\theta)$ with respect to $\mathsf{G}(\theta)$ and the stability are: for $(1, 1)$, $(2 \pm \sqrt{2})\gamma/\ell$, stable; for $(1, -1)$ and for $(-1, 1)$, $\pm\sqrt{2}\,\gamma/\ell$, unstable; for $(-1, -1)$, $(-2 \pm \sqrt{2})\gamma/\ell$, unstable. At $\theta = (0, 0)$ a mode vector of $(2 - \sqrt{2})\gamma/\ell$ is $(1, \sqrt{2})$ and a mode vector of $(2 + \sqrt{2})\gamma/\ell$ is $(1, -\sqrt{2})$.
:::

## 직관

네 예는 같은 순서로 풉니다. 퍼텐셜 에너지와 운동에너지에서 $K$와 $\mathsf{M}$을 읽고, $Kv = \lambda\mathsf{M}v$를 만족하는 $v$를 찾고, [[normal-modes|정규모드]]의 (1)의 식에 처음 상태를 넣습니다. $v$를 찾을 때는 계의 대칭이 길잡이가 됩니다. 두 물체의 계는 좌우를 바꾸어도 그대로이므로 "나란히 움직이기"와 "마주 보고 움직이기"를 먼저 시험해 볼 만합니다.

(1)에서 두 물체를 이은 용수철이 약하면, 곧 $\kappa$가 작으면 두 정규진동수가 거의 같고 $\Delta$가 작습니다. 그러면 $\cos(\Delta t)$는 천천히 변하고 $\cos(\Sigma t)$는 빠르게 변합니다. 첫째 물체가 빠르게 흔들리는 폭이 천천히 줄어드는 동안 둘째 물체의 폭이 커지고, $\Delta t = \pi/2$가 되면 첫째 물체의 폭은 $0$이 됩니다. 그 뒤에는 반대로 돌아옵니다. 이것이 **맥놀이**(beats)입니다. $\kappa = 0$이면 $\Delta = 0$이어서 $y_2 = 0$이고, 움직임은 옮겨 가지 않습니다.

(2)의 모드 벡터는 양 끝이 고정된 줄의 모양을 물체가 있는 자리에서만 본 것입니다. $j$가 커지면 모양이 더 잘게 물결치고, 크기 $\lVert v \rVert$가 같은 모드 벡터에서 용수철에 쌓이는 에너지 $W(v)$가 커집니다. 그래서 진동수도 커집니다. 이 계산은 [[spectra-of-cycles-and-paths|경로 그래프의 스펙트럼]]의 계산과 같은 것입니다. $K$는 대각성분이 $2k$이고 이웃한 물체 사이의 성분이 $-k$인 행렬입니다.

(3)에는 고정된 곳이 없습니다. 셋을 똑같이 옮겨도 용수철의 길이가 그대로이므로 되돌리는 힘이 없고, 비의 고윳값 $0$이 나옵니다. 전체 운동량이 $0$이 아니면 계 전체가 등속으로 흘러가고, $0$이면 제자리에서 진동만 합니다.

(4)는 앞의 셋과 달리 방정식 자체가 선형이 아닙니다. 평형 자리마다 선형화해 비의 고윳값을 구하고, 부호로 안정한지를 판정합니다. 천천히 흔들리는 모드 $(1, \sqrt{2})$에서는 두 막대가 같은 쪽으로 기울고, 빨리 흔들리는 모드 $(1, -\sqrt{2})$에서는 서로 반대쪽으로 기웁니다.

## 증명

:::idea
(1)–(3)은 주어진 벡터가 $Kv = \lambda\mathsf{M}v$를 만족하는지 확인하고, 서로 다른 비의 고윳값을 $n$개 찾았으면 그것이 전부라는 것을 쓴다. (4)는 두 점의 속도를 계산해 $\mathsf{G}$를 얻고, 평형 자리에서 $\det(K - x\mathsf{M})$의 근을 구한다.
:::

:::hint
(2)에서는 $\sin(\vartheta(i - 1)) + \sin(\vartheta(i + 1)) = 2\cos\vartheta\sin(\vartheta i)$를 쓰라.
:::

:::hint
(4)에서는 $\varepsilon_1 = \cos\theta_1$, $\varepsilon_2 = \cos\theta_2$가 $1$이나 $-1$이므로 $\cos(\theta_1 - \theta_2) = \varepsilon_1\varepsilon_2$이다. 네 경우를 한꺼번에 계산하라.
:::

:::proof
아래에서 "동시 대각화 (n)"은 [[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 번호이다. 정규모드의 머리말에 의해 $\operatorname{grad} W(y) = Ky$이므로, $Kv = \lambda\mathsf{M}v$는 $\operatorname{grad} W(v) = \lambda\mathsf{M}v$로 확인할 수 있다.

**전부 찾았다는 것.** 서로 다른 실수 $\mu_1, \dots, \mu_n$마다 $Kv = \mu_j\mathsf{M}v$인 $v \ne 0$이 있으면, 동시 대각화 (3)에 의해 $\mu_j$마다 $\lambda_l(K, \mathsf{M}) = \mu_j$인 번호 $l$이 하나 이상 있다. 번호는 $n$개뿐이므로 $\mu_1, \dots, \mu_n$을 작은 것부터 늘어놓은 것이 비의 고윳값의 열이다.

**(1)** $\operatorname{grad} W(y)$의 두 성분은 $ky_1 + \kappa(y_1 - y_2)$와 $ky_2 - \kappa(y_1 - y_2)$이다. $(1, 1)$에서의 값은 $k(1, 1)$, $(1, -1)$에서의 값은 $(k + 2\kappa)(1, -1)$이고 $\mathsf{M} = mI_2$이므로 두 벡터는 $k/m$와 $(k + 2\kappa)/m$의 모드 벡터이다. $\kappa > 0$이면 두 수가 다르므로 이것이 전부이다. $\kappa = 0$이면 $K = kI_2$이므로 동시 대각화 (3)에 의해 $k/m$가 두 번 나온다.

정규모드의 (2)에 의해 $\cos(\omega_1t)(1, 1)$과 $\cos(\omega_2t)(1, -1)$은 해이고, 방정식이 선형이므로 이 둘에 $\tfrac{1}{2}a$를 곱해 더한 것도 해이다. 그 처음 상태는 $(a, 0) \frown (0, 0)$이다. 따라서
$$
\begin{aligned}
y_1(t) &= \tfrac{1}{2}a(\cos(\omega_1t) + \cos(\omega_2t)), \\
y_2(t) &= \tfrac{1}{2}a(\cos(\omega_1t) - \cos(\omega_2t))
\end{aligned}
$$
이다. $\omega_1 = \Sigma - \Delta$, $\omega_2 = \Sigma + \Delta$이므로 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2)를 쓰면 진술의 식이다.

**(2)** $1 \le i \le n$에서 $\partial_iW(y) = k(2y_i - y_{i-1} - y_{i+1})$이다. $\vartheta = \pi j/(n + 1)$이라 하면 $\mathbf{s}_j$의 $i$번째 성분은 $\sin(\vartheta i)$이고, 이 식은 $i = 0$과 $i = n + 1$에서도 약속한 값 $0$을 준다($\sin 0 = 0$, $\sin(\pi j) = 0$). 삼각함수의 덧셈정리의 (1), (2)에 의해 $\sin(\vartheta(i - 1)) + \sin(\vartheta(i + 1)) = 2\cos\vartheta\sin(\vartheta i)$이고, 그 항목의 (3)에 의해 $2 - 2\cos\vartheta = 4(\sin(\vartheta/2))^2$이므로
$$
\begin{aligned}
K\mathbf{s}_j &= 4k\Bigl(\sin\frac{\vartheta}{2}\Bigr)^2\mathbf{s}_j \\
&= \lambda_j\mathsf{M}\mathbf{s}_j
\end{aligned}
$$
이다. $0 < \vartheta < \pi$이므로 $\mathbf{s}_j$의 첫 성분 $\sin\vartheta = 2\sin(\vartheta/2)\cos(\vartheta/2)$는 [[definition-of-pi|원주율]]의 (2), (3)에 의해 양수이고 $\mathbf{s}_j \ne 0$이다. $(\sin(\vartheta/2))^2 = 1 - (\cos(\vartheta/2))^2$이고 $\vartheta/2$는 $j$가 커지면 $(0, \pi/2)$ 안에서 커지며, 그 구간에서 $\cos$는 양수이고 순감소한다(원주율의 (2)). 따라서 $0 < \lambda_1 < \cdots < \lambda_n < 4k/m$이고, 서로 다른 $n$개를 찾았으므로 이것이 전부이다.

**(3)** $\operatorname{grad} W(y) = k(y_1 - y_2,\ 2y_2 - y_1 - y_3,\ y_3 - y_2)$이다. $(1, 1, 1)$에서의 값은 $0$이고, $(1, 0, -1)$에서의 값은 $k(1, 0, -1) = (k/m_1)\mathsf{M}(1, 0, -1)$이다. $v = (m_2, -2m_1, m_2)$에서의 값은
$$
\begin{aligned}
&k(m_2 + 2m_1)\,(1, -2, 1) \\
&\quad = \frac{k(m_2 + 2m_1)}{m_1m_2}\,\mathsf{M}v
\end{aligned}
$$
이고 $k(m_2 + 2m_1)/(m_1m_2) = k/m_1 + 2k/m_2$이다. 세 수는 서로 다르므로 이것이 전부이다.

$P$를 동시 대각화 (1)의 행렬이라 하자. 가장 작은 비의 고윳값이 $0$이고 같은 항목의 (3)에 의해 $\{v : Kv = 0\}$은 일차원이므로 $\mathbf{p}_1 = \beta(1, 1, 1)$, $\beta \ne 0$이다. 정규모드의 (1)의 식에서 둘째와 셋째 항은 비의 고윳값이 양수이므로 유계이고, 첫째 항은 $(\langle \mathsf{M}a, \mathbf{p}_1 \rangle + \langle \mathsf{M}b, \mathbf{p}_1 \rangle t)\mathbf{p}_1$이다. 따라서 해가 유계인 것은 정확히
$$
\begin{aligned}
&\langle \mathsf{M}b, \mathbf{p}_1 \rangle \\
&\quad = \beta(m_1b_1 + m_2b_2 + m_1b_3)
\end{aligned}
$$
이 $0$일 때이다.

**(4)** $e(\vartheta) = (\cos\vartheta, \sin\vartheta)$라 하면 $(X_1 \circ \theta)' = \ell\theta_1'e(\theta_1)$이고 $(X_2 \circ \theta)' = \ell\theta_1'e(\theta_1) + \ell\theta_2'e(\theta_2)$이다. $\langle e(\theta_1), e(\theta_2) \rangle = \cos(\theta_1 - \theta_2)$이므로 운동에너지는
$$
\begin{aligned}
&\tfrac{1}{2}m\ell^2\bigl(2(\theta_1')^2 + (\theta_2')^2 \\
&\quad + 2\cos(\theta_1 - \theta_2)\theta_1'\theta_2'\bigr)
\end{aligned}
$$
이고 이것이 $\tfrac{1}{2}\langle \mathsf{G}(\theta)\theta', \theta' \rangle$이다. 높이의 합은 $-2\ell\cos\theta_1 - \ell\cos\theta_2$이므로 $W$도 진술과 같다. $\delta = \delta(\theta)$라 하면 $2v_1^2 + 2\delta v_1v_2 + v_2^2 = (2 - \delta^2)v_1^2 + (\delta v_1 + v_2)^2$이고 $2 - \delta^2 \ge 1$이므로 $\mathsf{G}(\theta)$는 양의 정부호이다. 성분과 $W$는 몇 번이든 연속미분가능하므로 자연 라그랑지언이 정해진다.

$\operatorname{grad} W(\theta) = m\gamma\ell(2\sin\theta_1, \sin\theta_2)$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 평형 자리는 진술과 같다. 평형 자리에서 $\varepsilon_1 = \cos\theta_1$, $\varepsilon_2 = \cos\theta_2$는 $1$이나 $-1$이고, 사인의 값이 $0$이므로 $\cos(\theta_1 - \theta_2) = \varepsilon_1\varepsilon_2$이다. 따라서 $K = \operatorname{Hess} W(\theta)$와 $\mathsf{M} = \mathsf{G}(\theta)$는
$$
\begin{aligned}
K &= m\gamma\ell\begin{pmatrix} 2\varepsilon_1 & 0 \\ 0 & \varepsilon_2 \end{pmatrix}, \\
\mathsf{M} &= m\ell^2\begin{pmatrix} 2 & \varepsilon_1\varepsilon_2 \\ \varepsilon_1\varepsilon_2 & 1 \end{pmatrix}
\end{aligned}
$$
이다. $x = \xi\gamma/\ell$로 두고 $(\varepsilon_1\varepsilon_2)^2 = 1$을 쓰면
$$
\begin{aligned}
&\det(K - x\mathsf{M}) \\
&= (m\gamma\ell)^2\bigl(2(\varepsilon_1 - \xi)(\varepsilon_2 - \xi) - \xi^2\bigr) \\
&= (m\gamma\ell)^2\bigl(\xi^2 - 2(\varepsilon_1 + \varepsilon_2)\xi \\
&\qquad\qquad + 2\varepsilon_1\varepsilon_2\bigr)
\end{aligned}
$$
이다. 동시 대각화 (3)에 의해 비의 고윳값은 이 이차식의 근 $\xi$에 $\gamma/\ell$를 곱한 것이다. $\varepsilon_1 = \varepsilon_2 = 1$이면 $\xi^2 - 4\xi + 2 = 0$에서 $\xi = 2 \pm \sqrt{2}$, $\varepsilon_1 + \varepsilon_2 = 0$이면 $\xi^2 - 2 = 0$에서 $\xi = \pm\sqrt{2}$, $\varepsilon_1 = \varepsilon_2 = -1$이면 $\xi^2 + 4\xi + 2 = 0$에서 $\xi = -2 \pm \sqrt{2}$이다. 첫 경우에는 가장 작은 것도 양수이므로 $K$는 양의 정부호이고 [[lagrange-dirichlet-stability|라그랑주–디리클레 안정 정리]]의 (2)의 (ii)에 의해 안정이다. 나머지 경우에는 음수인 비의 고윳값이 있으므로 [[instability-of-a-potential-equilibrium|퍼텐셜 에너지의 이계도함수와 불안정한 평형 자리]]의 (3)에 의해 불안정이다.

$\theta = (0, 0)$에서 $\sigma$가 $\sqrt{2}$나 $-\sqrt{2}$이고 $v = (1, \sigma)$이면
$$
\begin{aligned}
&(2 - \sigma)\frac{\gamma}{\ell}\mathsf{M}v \\
&\; = m\gamma\ell(2 - \sigma)(2 + \sigma,\ 1 + \sigma) \\
&\; = m\gamma\ell(2,\ \sigma) = Kv
\end{aligned}
$$
이다. 여기서 $\sigma^2 = 2$이므로 $(2 - \sigma)(2 + \sigma) = 2$이고 $(2 - \sigma)(1 + \sigma) = \sigma$이다.
:::

## 예시와 반례

:::example[움직임이 모두 옮겨 가는 시각]
(1)에서 $m = 1$, $k = 1$, $\kappa = \tfrac{21}{200}$이라 합시다. $k + 2\kappa = 1.21$이므로 $\omega_1 = 1$, $\omega_2 = 1.1$이고 $\Delta = 0.05$, $\Sigma = 1.05$입니다. $\Delta t = \pi/2$인 시각 $t = 10\pi$에 $y_1 = 0$이고, $\Sigma t = \tfrac{21}{2}\pi$이므로 $y_2 = a\sin(\tfrac{21}{2}\pi) = a$입니다. 처음에 첫째 물체가 있던 만큼 둘째 물체가 옮겨 가 있고, 속도는
$$
\begin{aligned}
y_1' &= -\tfrac{1}{2}a(\omega_1\sin(\omega_1t) \\
&\qquad + \omega_2\sin(\omega_2t)) = 0, \\
y_2' &= -\tfrac{1}{2}a(\omega_1\sin(\omega_1t) \\
&\qquad - \omega_2\sin(\omega_2t)) = 0
\end{aligned}
$$
입니다($\omega_1t = 10\pi$, $\omega_2t = 11\pi$). 두 물체가 역할을 완전히 바꾼 상태입니다.
:::

:::example[물체가 하나, 둘, 셋인 사슬]
(2)에서 $n = 1$이면 $\lambda_1 = (4k/m)(\sin(\pi/4))^2 = 2k/m$입니다. 물체 하나가 양쪽 용수철에 매여 있으므로 용수철의 세기가 두 배가 된 것과 같습니다. $n = 2$이면 $\lambda_1 = k/m$, $\lambda_2 = 3k/m$이고, 이것은 (1)에서 $\kappa = k$로 둔 값입니다. $n = 3$이면 $\lambda_2 = 2k/m$이고 $\mathbf{s}_2 = (1, 0, -1)$입니다. 가운데 물체가 가만히 있고 양쪽 물체가 반대로 움직이는 모드입니다.
:::

:::counterexample[고정된 곳이 없는 분자]
(3)에서 $W$는 원점에서 최소입니다. 그런데 비의 고윳값에 $0$이 있으므로 [[normal-modes|정규모드]]의 (4)에 의해 원점에 정지한 상태는 안정하지 않습니다. 세 원자를 같은 속도로 아주 조금만 밀어도 분자 전체가 한없이 멀어집니다. 원자들 사이의 거리는 그대로인데도 그렇습니다. 변위의 원점 근처에 머무는지를 묻는 것과 분자의 모양이 유지되는지를 묻는 것은 다른 물음입니다.
:::

## 확인 질문

:::check[(3)의 셋째 모드에서 가운데 원자의 변위가 반대 부호인 까닭은 무엇인가요?]
질량중심이 움직이지 않아야 하기 때문입니다. 모드 벡터 $v = (m_2, -2m_1, m_2)$에 대하여 $m_1v_1 + m_2v_2 + m_1v_3 = m_1m_2 - 2m_1m_2 + m_1m_2 = 0$입니다. 비의 고윳값 $\lambda \ne \mu$의 모드 벡터 $x$, $y$는 $\lambda\langle \mathsf{M}x, y \rangle = \langle Kx, y \rangle = \langle x, Ky \rangle = \mu\langle \mathsf{M}x, y \rangle$이므로 $\langle \mathsf{M}x, y \rangle = 0$이고, $(1, 1, 1)$과 수직이라는 것이 바로 이 식입니다. 둘째 모드 $(1, 0, -1)$도 같은 식을 만족합니다.
:::

:::check[이중 진자에서 위쪽 추만 맨 위에 있는 자리가 불안정한 것을 비의 고윳값을 구하지 않고 알 수 있나요?]
알 수 있습니다. $\theta = (\pi, 0)$에서 $\operatorname{Hess} W(\theta) = m\gamma\ell\operatorname{diag}(-2, 1)$이므로 $h = (1, 0)$에서 $\langle Kh, h \rangle < 0$입니다. [[instability-of-a-potential-equilibrium|퍼텐셜 에너지의 이계도함수와 불안정한 평형 자리]]의 (3)은 이런 $h$가 하나만 있으면 된다고 말합니다. $\mathsf{G}$는 볼 필요가 없습니다.
:::
