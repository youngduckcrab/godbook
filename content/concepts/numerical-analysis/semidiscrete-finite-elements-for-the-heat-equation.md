---
title: 열방정식의 유한요소법
title_en: Finite Elements for the Heat Equation
aliases: [반이산 유한요소법, 열방정식의 일차 유한요소, 질량 행렬과 강성 행렬, 후진 오일러 유한요소법, semidiscrete finite element method, mass matrix, stiffness matrix, method of lines]
kind: theorem
field: numerical-analysis
msc: ["65M60", "65M15", "65M12"]
level: grad
summary: "자리의 변수만 일차 유한요소로 바꾸면 열방정식은 질량 행렬과 강성 행렬로 된 상미분방정식계가 된다. 그 오차가 간격의 제곱에 비례함을 증명하고, 시각까지 후진 오일러로 나눈 방법의 오차를 구한다. 시각의 간격이 아주 작으면 질량 행렬 때문에 최대 원리가 깨지는 것도 보인다."
requires: [galerkin-method-for-parabolic-problems, heat-semigroup, linear-finite-elements-on-an-interval, galerkin-method-and-cea-lemma, weak-solution-of-the-dirichlet-problem, poincare-friedrichs-inequality, sobolev-space-h1-zero, l2-space-of-an-open-set, integral-of-a-banach-valued-function, cauchy-schwarz-inequality, theta-scheme-for-the-heat-equation, strictly-diagonally-dominant-matrix, maximum-of-finite-set, finite-sum-of-reals, mathematical-induction]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "12.1 Time stepping methods (pp.102–103), 12.2 Galerkin methods 의 오차 어림 (p.104)"
    checked: original
    note: "질량 행렬과 강성 행렬로 된 상미분방정식계를 적고, 시각을 먼저 나누는 후진 오일러와 크랭크–니컬슨의 식을 준다. 12.2절은 크랭크–니컬슨을 고친 방법의 오차가 간격의 거듭제곱으로 눌린다는 어림을 다른 문헌을 가리키며 적는다. 진술의 틀은 여기서 왔고, 상수가 드러난 (2), (3)과 그 증명, (4)는 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega = (0, 1)$, $H = \mathbf{L}^2(\Omega)$, $V = \mathbf{H}^1_0(\Omega)$는 실수 위의 공간이고, 약한 도함수 $\mathsf{D}$, $J_\Omega$, 자연수 $N \ge 2$, 나눈 점 $0 = x_0 < \dots < x_N = 1$, $h_i = x_i - x_{i-1}$, 그 최댓값 $h$, 공간 $V_h$와 모자 함수 $\varphi_i$는 [[linear-finite-elements-on-an-interval|구간의 일차 유한요소]]의 것이다. $V$에는 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$와 노름 $\lVert \mathsf{D}w \rVert$를 준다([[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)). 아래첨자 없는 노름과 내적은 $H$의 것이다.

**작용소 $A$.** $w \in V$가 $D(A)$에 드는 것은 정확히 모든 $v \in V$에서 $\langle \mathsf{D}v, \mathsf{D}w \rangle = \langle v, g \rangle$인 $g \in H$가 있을 때이다. 그런 $g$는 하나뿐이고 $Aw$로 쓴다. 곧 $w$는 $-\operatorname{lap}w = Aw$의 약한 해이다. $f \in D(A)$이고 $Af \in D(A)$이면 $f \in D(A^2)$이라 하고 $A^2f = A(Af)$로 쓴다.

**사영 $R_h$.** $w \in V$에 대하여 $R_hw \in V_h$는 모든 $v \in V_h$에서 $\langle \mathsf{D}v, \mathsf{D}(w - R_hw) \rangle = 0$인 하나뿐인 원소이다([[galerkin-method-and-cea-lemma|갤러킨 방법]]의 (1)).

**두 방법.** $F : [0, T] \to H$가 연속이고 $g_h \in V_h$라 하자.

- **반이산 유한요소법**의 값은 $u_h(0) = g_h$이고 모든 $t \in [0, T]$와 $v \in V_h$에서
  $$
  \begin{aligned}
  &\langle v, u_h'(t) \rangle + \langle \mathsf{D}v, \mathsf{D}u_h(t) \rangle \\
  &\quad = \langle v, F(t) \rangle
  \end{aligned}
  $$
  인 연속미분가능한 함수 $u_h : [0, T] \to V_h$이다.
- $k > 0$, $t_m = mk$일 때 **후진 오일러 유한요소법**의 값은 $U^0 = g_h$이고 $t_{m+1} \le T$인 모든 $m \ge 0$과 $v \in V_h$에서
  $$
  \begin{aligned}
  &\langle v, U^{m+1} - U^m \rangle \\
  &\qquad + k\langle \mathsf{D}v, \mathsf{D}U^{m+1} \rangle \\
  &\quad = k\langle v, F(t_{m+1}) \rangle
  \end{aligned}
  $$
  인 $U^m \in V_h$이다.

다음이 성립한다.

1. (행렬로 쓰기) $M$과 $K$를 $(i, l)$ 성분이 각각 $\langle J_\Omega\varphi_i, J_\Omega\varphi_l \rangle$, $\langle \mathsf{D}J_\Omega\varphi_i, \mathsf{D}J_\Omega\varphi_l \rangle$인 크기 $N - 1$의 행렬이라 하고, 차례로 **질량 행렬**(mass matrix), **강성 행렬**(stiffness matrix)이라 한다. 둘은 대칭이고 $|i - l| \ge 2$인 성분은 $0$이며
   $$
   \begin{aligned}
   M_{i,i} &= \frac{h_i + h_{i+1}}{3}, \\
   M_{i,i+1} &= \frac{h_{i+1}}{6}, \\
   K_{i,i} &= \frac{1}{h_i} + \frac{1}{h_{i+1}}, \\
   K_{i,i+1} &= -\frac{1}{h_{i+1}}
   \end{aligned}
   $$
   이다. $u_h(t) = \sum_{i=1}^{N-1}z_i(t)J_\Omega\varphi_i$, $b_i(t) = \langle J_\Omega\varphi_i, F(t) \rangle$로 두면 반이산 유한요소법의 식은 $Mz' + Kz = b$이고, 값은 정확히 하나 있다. $U^m = \sum_{i=1}^{N-1}z^m_iJ_\Omega\varphi_i$로 두면 후진 오일러 유한요소법의 식은 $(M + kK)z^{m+1} = Mz^m + kb(t_{m+1})$이고, 값은 정확히 하나 있다.
2. (반이산 오차) $u : [0, T] \to V$가 $V$의 노름으로 연속미분가능하고, 모든 $t$에서 $u(t), u'(t) \in D(A)$이고 $u'(t) + Au(t) = F(t)$이며, $Au'$이 $[0, T]$에서 $H$로 가는 연속함수라 하자.
   - (i) $0 \le t \le T$에서
     $$
     \begin{aligned}
     &\lVert u_h(t) - u(t) \rVert \\
     &\quad \le \lVert g_h - R_hu(0) \rVert \\
     &\quad + \Bigl( \frac{h}{\pi} \Bigr)^2\lVert Au(t) \rVert \\
     &\quad + \Bigl( \frac{h}{\pi} \Bigr)^2\int_0^t\lVert Au'(s) \rVert\,ds
     \end{aligned}
     $$
     이다.
   - (ii) $F = 0$, $f \in D(A^2)$, $u(t) = \mathsf{S}(t)f$($\mathsf{S}$는 이 $V$와 내적이 주는 [[heat-semigroup|열 반군]]), $g_h = R_hf$이면 위의 가정이 성립하고, 모든 $t \ge 0$에서
     $$
     \begin{aligned}
     &\lVert u_h(t) - u(t) \rVert \\
     &\le \Bigl( \frac{h}{\pi} \Bigr)^2\Bigl( \lVert Af \rVert + \frac{\lVert A^2f \rVert}{\pi^2} \Bigr)
     \end{aligned}
     $$
     이다.
3. (시각까지 나눈 오차) (2)의 가정에 더해 $u$가 $[0, T]$에서 $H$로 가는 함수로 두 번 연속미분가능하고 $g_h = R_hu(0)$이면, $t_m \le T$인 모든 $m$에서
   $$
   \begin{aligned}
   &\lVert U^m - u(t_m) \rVert \\
   &\quad \le \Bigl( \frac{h}{\pi} \Bigr)^2\lVert Au(t_m) \rVert \\
   &\qquad + \Bigl( \frac{h}{\pi} \Bigr)^2\int_0^{t_m}\lVert Au'(s) \rVert\,ds \\
   &\qquad + k\int_0^{t_m}\lVert u''(s) \rVert\,ds
   \end{aligned}
   $$
   이다. $k$와 $h$ 사이에는 아무 조건이 없다.
4. (최대 원리는 조건부이다) $h_i = h = 1/N$이고 $F = 0$이라 하자. $r = k/h^2$이고, $z^m_0 = z^m_N = 0$으로 읽는다.
   - (i) $r \ge \tfrac{1}{6}$이고 실수 $\mu_1 \le 0 \le \mu_2$가 모든 $i$에서 $\mu_1 \le z^0_i \le \mu_2$를 만족하면, 모든 $m$과 $i$에서 $\mu_1 \le z^m_i \le \mu_2$이다.
   - (ii) $0 < r < \tfrac{1}{6}$이고 $N = 2c$, $c \ge 3$이라 하자. $z^0_c = 1$이고 나머지 $z^0_i$가 $0$이면 $z^1_{c-2} < 0$이다.
:::

:::english
Let $\Omega = (0, 1)$, and let $H = \mathbf{L}^2(\Omega)$, $V = \mathbf{H}^1_0(\Omega)$ be real spaces. The weak derivative $\mathsf{D}$, $J_\Omega$, the natural number $N \ge 2$, the nodes $0 = x_0 < \dots < x_N = 1$, $h_i = x_i - x_{i-1}$ and their maximum $h$, the space $V_h$ and the hat functions $\varphi_i$ are those of the entry on linear finite elements on an interval. Give $V$ the inner product $\langle \mathsf{D}v, \mathsf{D}w \rangle$ and norm $\lVert \mathsf{D}w \rVert$ ((3) of the Poincaré–Friedrichs inequality). Norms and inner products without subscript are those of $H$.

**The operator $A$.** An element $w \in V$ belongs to $D(A)$ if and only if there is $g \in H$ with $\langle \mathsf{D}v, \mathsf{D}w \rangle = \langle v, g \rangle$ for all $v \in V$. Such $g$ is unique and is written $Aw$. That is, $w$ is the weak solution of $-\operatorname{lap}w = Aw$. If $f \in D(A)$ and $Af \in D(A)$, we say $f \in D(A^2)$ and write $A^2f = A(Af)$.

**The projection $R_h$.** For $w \in V$, $R_hw \in V_h$ is the unique element with $\langle \mathsf{D}v, \mathsf{D}(w - R_hw) \rangle = 0$ for all $v \in V_h$ ((1) of the Galerkin method).

**Two schemes.** Let $F : [0, T] \to H$ be continuous and $g_h \in V_h$.

- The value of the **semidiscrete finite element method** is the continuously differentiable function $u_h : [0, T] \to V_h$ with $u_h(0) = g_h$ and, for all $t \in [0, T]$ and $v \in V_h$,
  $$
  \begin{aligned}
  &\langle v, u_h'(t) \rangle + \langle \mathsf{D}v, \mathsf{D}u_h(t) \rangle \\
  &\quad = \langle v, F(t) \rangle.
  \end{aligned}
  $$
- For $k > 0$, $t_m = mk$, the values of the **backward Euler finite element method** are the $U^m \in V_h$ with $U^0 = g_h$ and, for all $m \ge 0$ with $t_{m+1} \le T$ and all $v \in V_h$,
  $$
  \begin{aligned}
  &\langle v, U^{m+1} - U^m \rangle \\
  &\qquad + k\langle \mathsf{D}v, \mathsf{D}U^{m+1} \rangle \\
  &\quad = k\langle v, F(t_{m+1}) \rangle.
  \end{aligned}
  $$

The following hold.

1. (Matrix form) Let $M$ and $K$ be the matrices of size $N - 1$ whose $(i, l)$ entries are $\langle J_\Omega\varphi_i, J_\Omega\varphi_l \rangle$ and $\langle \mathsf{D}J_\Omega\varphi_i, \mathsf{D}J_\Omega\varphi_l \rangle$; they are called the **mass matrix** and the **stiffness matrix** respectively. Both are symmetric, their entries with $|i - l| \ge 2$ are $0$, and
   $$
   \begin{aligned}
   M_{i,i} &= \frac{h_i + h_{i+1}}{3}, \\
   M_{i,i+1} &= \frac{h_{i+1}}{6}, \\
   K_{i,i} &= \frac{1}{h_i} + \frac{1}{h_{i+1}}, \\
   K_{i,i+1} &= -\frac{1}{h_{i+1}}.
   \end{aligned}
   $$
   With $u_h(t) = \sum_{i=1}^{N-1}z_i(t)J_\Omega\varphi_i$ and $b_i(t) = \langle J_\Omega\varphi_i, F(t) \rangle$, the semidiscrete equation is $Mz' + Kz = b$, and there is exactly one value. With $U^m = \sum_{i=1}^{N-1}z^m_iJ_\Omega\varphi_i$, the backward Euler equation is $(M + kK)z^{m+1} = Mz^m + kb(t_{m+1})$, and there is exactly one set of values.
2. (Semidiscrete error) Suppose $u : [0, T] \to V$ is continuously differentiable in the norm of $V$, that $u(t), u'(t) \in D(A)$ and $u'(t) + Au(t) = F(t)$ for all $t$, and that $Au'$ is a continuous function from $[0, T]$ to $H$.
   - (i) For $0 \le t \le T$
     $$
     \begin{aligned}
     &\lVert u_h(t) - u(t) \rVert \\
     &\quad \le \lVert g_h - R_hu(0) \rVert \\
     &\quad + \Bigl( \frac{h}{\pi} \Bigr)^2\lVert Au(t) \rVert \\
     &\quad + \Bigl( \frac{h}{\pi} \Bigr)^2\int_0^t\lVert Au'(s) \rVert\,ds.
     \end{aligned}
     $$
   - (ii) If $F = 0$, $f \in D(A^2)$, $u(t) = \mathsf{S}(t)f$ (where $\mathsf{S}$ is the heat semigroup given by this $V$ and inner product), and $g_h = R_hf$, then the assumptions above hold and for all $t \ge 0$
     $$
     \begin{aligned}
     &\lVert u_h(t) - u(t) \rVert \\
     &\le \Bigl( \frac{h}{\pi} \Bigr)^2\Bigl( \lVert Af \rVert + \frac{\lVert A^2f \rVert}{\pi^2} \Bigr).
     \end{aligned}
     $$
3. (Error after discretizing time) If, in addition to the assumptions of (2), $u$ is twice continuously differentiable as a function from $[0, T]$ to $H$ and $g_h = R_hu(0)$, then for all $m$ with $t_m \le T$
   $$
   \begin{aligned}
   &\lVert U^m - u(t_m) \rVert \\
   &\quad \le \Bigl( \frac{h}{\pi} \Bigr)^2\lVert Au(t_m) \rVert \\
   &\qquad + \Bigl( \frac{h}{\pi} \Bigr)^2\int_0^{t_m}\lVert Au'(s) \rVert\,ds \\
   &\qquad + k\int_0^{t_m}\lVert u''(s) \rVert\,ds.
   \end{aligned}
   $$
   No relation between $k$ and $h$ is assumed.
4. (The maximum principle is conditional) Let $h_i = h = 1/N$ and $F = 0$. Put $r = k/h^2$ and read $z^m_0 = z^m_N = 0$.
   - (i) If $r \ge \tfrac{1}{6}$ and real numbers $\mu_1 \le 0 \le \mu_2$ satisfy $\mu_1 \le z^0_i \le \mu_2$ for all $i$, then $\mu_1 \le z^m_i \le \mu_2$ for all $m$ and $i$.
   - (ii) Let $0 < r < \tfrac{1}{6}$ and $N = 2c$ with $c \ge 3$. If $z^0_c = 1$ and the other $z^0_i$ are $0$, then $z^1_{c-2} < 0$.
:::

## 직관

차분법은 격자점의 온도만 봅니다. 유한요소법은 점과 점 사이를 곧은 선으로 이은 온도 그래프 전체를 봅니다. 울타리의 말뚝만 세는 것과 말뚝 사이에 친 줄까지 함께 보는 것의 차이입니다. 그래서 시각의 도함수에도 이웃한 점의 값이 섞여 들어오고, 그 섞는 비율을 적은 것이 질량 행렬 $M$입니다. 간격이 고르면 $M$의 한 행은 $h$에 $\tfrac{1}{6}, \tfrac{2}{3}, \tfrac{1}{6}$을 곱한 것입니다.

오차는 두 조각으로 나눕니다. 먼저 참해를 시각마다 유한요소 공간에 가장 잘 맞춘 $R_hu(t)$를 생각합니다. 참해와 $R_hu(t)$의 차이는 시각이 없는 문제의 오차이므로 [[linear-finite-elements-on-an-interval|구간의 일차 유한요소]]가 이미 세어 두었습니다. 남은 조각 $u_h - R_hu$는 $V_h$ 안에서 열방정식을 따르므로 에너지가 줄어드는 성질로 누릅니다.

(4)는 이 방법의 약점입니다. 아주 짧은 시각이 지나면 참해는 한 점의 열이 이웃으로 조금 퍼진 모양이고 어디서도 음수가 아닙니다. 그런데 질량 행렬은 이웃의 값을 이미 섞어 놓았습니다. 그 섞임을 되돌리려면 한 칸 건너마다 부호를 바꾸어야 하고, 걸음이 너무 짧으면 열의 흐름이 그것을 덮지 못합니다. 걸음을 줄이면 더 안전할 것이라는 짐작이 여기서는 빗나갑니다.

## 증명

:::idea
(2)와 (3)은 $u_h - u = (u_h - R_hu) - (u - R_hu)$로 나눈다. 뒤의 조각은 시각을 멈춘 문제의 오차이고, 앞의 조각은 $V_h$ 안의 식에 자기 자신을 시험함수로 넣어 누른다. (4)의 (ii)는 한 걸음의 행렬을 역행렬과 단위행렬로 나누어 부호를 읽는다.
:::

:::hint
$w \in D(A)$이면 $w$는 오른쪽이 $Aw$인 디리클레 문제의 약한 해이고 $R_hw$는 그 유한요소 근사이다. $\lVert w - R_hw \rVert$는 얼마 이하인가?
:::

:::hint
(3)에서 $ku'(t_{m+1}) - (u(t_{m+1}) - u(t_m))$을 $u''$의 적분 하나로 적어 보라.
:::

:::proof
**준비.** $w \in D(A)$이면 $w$는 $-\operatorname{lap}w = Aw$의 약한 해이고 $R_hw$는 [[linear-finite-elements-on-an-interval|구간의 일차 유한요소]]의 (1)의 유한요소 근사이므로, 그 항목의 (3)에 의해
$$
\lVert w - R_hw \rVert \le \Bigl( \frac{h}{\pi} \Bigr)^2\lVert Aw \rVert
$$
이다. 이것을 (가)라 하자.

**(1).** $\varphi_i$는 $[x_{i-1}, x_i]$에서 $0$부터 $1$까지, $[x_i, x_{i+1}]$에서 $1$부터 $0$까지 일차로 변하고 다른 곳에서 $0$이다. 길이 $\ell$인 구간에서 $0$부터 $1$까지 가는 일차함수의 제곱의 적분은 $\tfrac{\ell}{3}$이고, 그것과 $1$부터 $0$까지 가는 일차함수의 곱의 적분은 $\tfrac{\ell}{6}$이다. 도함수는 각각 $\tfrac{1}{\ell}$, $-\tfrac{1}{\ell}$이다. 여기서 성분의 식이 나온다. 두 방법의 식은 $v$에 대하여 선형이므로 $v = J_\Omega\varphi_i$에서만 성립하면 되고, 그것이 진술의 행렬의 식이다. 반이산 유한요소법의 값이 정확히 하나라는 것은 [[galerkin-method-for-parabolic-problems|포물형 문제의 갤러킨 방법]]의 (1)이다. 영벡터가 아닌 $y \in \mathbb{R}^{N-1}$과 $w = \sum_{i=1}^{N-1}y_iJ_\Omega\varphi_i \ne 0$에서 $y$와 $(M + kK)y$의 내적은 $\lVert w \rVert^2 + k\lVert \mathsf{D}w \rVert^2 > 0$이다. 따라서 $(M + kK)y = 0$인 $y$는 $0$뿐이고 $M + kK$는 가역이다.

**(2).** (i) 가정에서 $u$는 초깃값이 $u(0)$이고 열원이 $F$인 약해이다. 같은 항목의 (2)에 의해
$$
\begin{aligned}
&\lVert u_h(t) - u(t) \rVert \\
&\quad \le \lVert g_h - R_hu(0) \rVert \\
&\qquad + \lVert u(t) - R_hu(t) \rVert \\
&\qquad + \int_0^t\lVert u'(s) - R_hu'(s) \rVert\,ds
\end{aligned}
$$
이다. $u(t)$와 $u'(s)$에 (가)를 쓴다.

(ii) $\lambda_1$을 $\mathsf{S}$를 만드는 고윳값 가운데 가장 작은 것이라 하고 $e$를 $\lVert e \rVert = 1$인 그 고유벡터라 하면 $\lambda_1 = \lVert \mathsf{D}e \rVert^2$이고, [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에서 $d = 1$로 두면 $\lambda_1 \ge \pi^2$이다.

$D(A)$와 $A$, $D(A^2)$은 [[heat-semigroup|열 반군]]의 것과 같다. $w \in D(A)$이면 그 항목의 (3)의 (i)에 의해 $\mathsf{S}(t)w \in D(A)$이고 $A\mathsf{S}(t)w = \mathsf{S}(t)Aw$이다. 또 (5)의 (ii)에 의해 $\mathsf{S}(\cdot)w$는 $H$의 노름으로 연속미분가능하고 도함수는 $-A\mathsf{S}(t)w = -\mathsf{S}(t)Aw$이다.

$w = f$와 $w = Af$에 이것을 쓴다. $p(t) = -\mathsf{S}(t)Af$로 두면 $p(t) \in D(A)$이고 $Ap(t) = -\mathsf{S}(t)A^2f$는 $H$로 가는 연속함수이다. $s \ne 0$이고 $t, t + s \ge 0$일 때
$$
q = \frac{u(t + s) - u(t)}{s} - p(t)
$$
는 $D(A)$의 원소이고, $s$가 $0$으로 갈 때 $q$는 $H$에서 $0$으로 간다. $Aq$도 $\mathsf{S}(\cdot)Af$의 차분몫과 그 도함수의 차이므로 $H$에서 $0$으로 간다. $D(A)$의 정의에서 $v = q$로 두고 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 쓰면 $\lVert \mathsf{D}q \rVert^2 = \langle q, Aq \rangle \le \lVert q \rVert\lVert Aq \rVert$이므로 $q$는 $V$에서도 $0$으로 간다. 같은 부등식을 $p(t + s) - p(t)$에 쓰면 $p$는 $V$의 노름으로 연속이다. 따라서 $u$는 $V$의 노름으로 연속미분가능하고 $u' = p$, $u' + Au = 0$이며 (2)의 가정이 모든 $T$에서 성립한다.

열 반군의 (1)의 (i)에 의해 $\mathsf{S}(t)$의 작용소 노름은 $\exp(-\lambda_1t) \le \exp(-\pi^2t)$이므로 $\lVert Au(t) \rVert = \lVert \mathsf{S}(t)Af \rVert \le \lVert Af \rVert$이고
$$
\begin{aligned}
&\int_0^t\lVert Au'(s) \rVert\,ds \\
&\quad \le \lVert A^2f \rVert\int_0^t\exp(-\pi^2s)\,ds \\
&\quad \le \frac{\lVert A^2f \rVert}{\pi^2}
\end{aligned}
$$
이다. $g_h = R_hf$이므로 (i)의 첫 항은 $0$이다.

**(3).** $\vartheta^m = U^m - R_hu(t_m) \in V_h$로 두면 $\vartheta^0 = 0$이다. $v \in V_h$이면 $\langle \mathsf{D}v, \mathsf{D}R_hu(t_{m+1}) \rangle = \langle \mathsf{D}v, \mathsf{D}u(t_{m+1}) \rangle = \langle v, Au(t_{m+1}) \rangle$이고 $F(t_{m+1}) - Au(t_{m+1}) = u'(t_{m+1})$이므로, $\delta = u(t_{m+1}) - u(t_m)$으로 쓸 때
$$
\begin{aligned}
&\langle v, \vartheta^{m+1} - \vartheta^m \rangle + k\langle \mathsf{D}v, \mathsf{D}\vartheta^{m+1} \rangle \\
&\quad = \langle v, ku'(t_{m+1}) - R_h\delta \rangle \\
&\quad = \langle v, ku'(t_{m+1}) - \delta \rangle \\
&\qquad + \langle v, \delta - R_h\delta \rangle
\end{aligned}
$$
이다. $(s - t_m)u'(s) - u(s)$의 도함수는 $(s - t_m)u''(s)$이므로 [[integral-of-a-banach-valued-function|벡터값 함수의 적분]]의 (3)과 (2)의 (ii)에 의해
$$
\begin{aligned}
&\lVert ku'(t_{m+1}) - \delta \rVert \\
&\quad = \Bigl\lVert \int_{t_m}^{t_{m+1}}(s - t_m)u''(s)\,ds \Bigr\rVert \\
&\quad \le k\int_{t_m}^{t_{m+1}}\lVert u''(s) \rVert\,ds
\end{aligned}
$$
이다. $R_h$는 $V$에서 $V_h$로 가는 선형사상이고 $V$의 노름을 늘리지 않으므로($\lVert \mathsf{D}R_hw \rVert^2 = \langle \mathsf{D}R_hw, \mathsf{D}w \rangle$) 그 항목의 (2)의 (iii)에 의해 $\delta - R_h\delta$는 $u'(s) - R_hu'(s)$의 적분이다. (가)에 의해 그 노름은 $(\tfrac{h}{\pi})^2\int_{t_m}^{t_{m+1}}\lVert Au'(s) \rVert\,ds$ 이하이다. 두 상한의 합을 $\eta_m$이라 하자.

$v = \vartheta^{m+1}$로 두면 $k\lVert \mathsf{D}\vartheta^{m+1} \rVert^2 \ge 0$이므로
$$
\begin{aligned}
&\lVert \vartheta^{m+1} \rVert^2 \\
&\quad \le \lVert \vartheta^{m+1} \rVert\bigl( \lVert \vartheta^m \rVert + \eta_m \bigr)
\end{aligned}
$$
이고 $\lVert \vartheta^{m+1} \rVert \le \lVert \vartheta^m \rVert + \eta_m$이다. 귀납으로 $\lVert \vartheta^m \rVert$은 $\eta_0, \dots, \eta_{m-1}$의 합 이하이다. 여기에 (가)의 $\lVert R_hu(t_m) - u(t_m) \rVert \le (\tfrac{h}{\pi})^2\lVert Au(t_m) \rVert$을 더한다.

**(4).** $(M + kK)z^{m+1} = Mz^m$을 $h$로 나누고 $p = \tfrac{1}{6} - r$, $d = \tfrac{2}{3} + 2r$로 쓰면 $1 \le i \le N - 1$에서
$$
\begin{aligned}
&dz^{m+1}_i + p(z^{m+1}_{i-1} + z^{m+1}_{i+1}) \\
&\quad = \frac{2}{3}z^m_i + \frac{1}{6}(z^m_{i-1} + z^m_{i+1})
\end{aligned}
$$
이다.

(i) 한 걸음에서 보이면 된다. 오른쪽은 $\mu_1$ 이상 $\mu_2$ 이하인 수들의 가중평균이므로 역시 그 사이에 있다(양 끝의 $0$도 그 사이에 있다). $\mu$를 $z^{m+1}_1, \dots, z^{m+1}_{N-1}$의 [[maximum-of-finite-set|최댓값]]이라 하자. $\mu \le 0$이면 $\mu \le \mu_2$이다. $\mu > 0$이면 $\mu = z^{m+1}_i$인 $i$에서 $-p = r - \tfrac{1}{6} \ge 0$이므로
$$
d\mu \le \mu_2 + 2\Bigl( r - \frac{1}{6} \Bigr)\mu
$$
이고, $d - 2r + \tfrac{1}{3} = 1$이므로 $\mu \le \mu_2$이다. $-z$에 같은 것을 쓰면 $\mu_1$ 쪽이 나온다.

(ii) $0 < p < \tfrac{1}{6}$이다. $I$를 단위행렬, $P$를 대각성분이 $d$이고 대각에 이웃한 성분이 $p$인 크기 $N - 1$의 삼중대각행렬, $Q$를 그 자리가 각각 $\tfrac{2}{3}$, $\tfrac{1}{6}$인 행렬이라 하면 $Pz^1 = Qz^0$이다. $d - 2p = \tfrac{1}{3} + 4r > 0$이므로 $P$는 [[strictly-diagonally-dominant-matrix|강한 대각우세]]이고 가역이다. $6p = 1 - 6r$이므로
$$
Q = \frac{1}{1 - 6r}P - \frac{6r}{1 - 6r}I
$$
이다(대각에서 $\tfrac{2}{3} + 2r - 6r = \tfrac{2}{3}(1 - 6r)$을 확인한다). 따라서 $z^0$을 $e$로 쓰면
$$
z^1 = \frac{1}{1 - 6r}e - \frac{6r}{1 - 6r}P^{-1}e
$$
이고, $(P^{-1}e)_{c-2} > 0$임을 보이면 된다.

$\sigma = \sqrt{d^2 - 4p^2} > 0$, $\rho = \dfrac{\sigma - d}{2p}$로 두자. $\sigma < d$이므로 $\rho < 0$이고, $(d - 2p)^2 < (d - 2p)(d + 2p) = \sigma^2$이므로 $d - \sigma < 2p$, 곧 $\rho > -1$이다. $2p\rho = -d + \sigma$이고 $\tfrac{2p}{\rho} = -d - \sigma$이므로 $p\bigl( \rho + \tfrac{1}{\rho} \bigr) = -d$이다. $0 \le i \le N$에서 $l = |c - i|$로 쓰고
$$
y_i = \frac{\rho^l - \rho^{N-l}}{\sigma(1 + \rho^N)}
$$
으로 두면 $y_0 = y_N = 0$이고, $i \ne c$인 안쪽의 $i$에서 $dy_i + p(y_{i-1} + y_{i+1}) = 0$이다. $i = c$에서는
$$
\begin{aligned}
&\sigma(1 + \rho^N)(dy_c + 2py_{c-1}) \\
&\quad = (d + 2p\rho) - \rho^N\Bigl( d + \frac{2p}{\rho} \Bigr) \\
&\quad = \sigma + \sigma\rho^N
\end{aligned}
$$
이므로 $y = P^{-1}e$이다. $N$은 짝수이고 $N - 2 \ge 4$이며 $0 < |\rho| < 1$이므로 $\rho^2 - \rho^{N-2} > 0$이다. 곧 $y_{c-2} > 0$이다.
:::

## 예시와 반례

:::example[사인 모양의 초깃값에서 실제 오차와 상한]
$f(x) = \sin\pi x$, $F = 0$이고 간격이 고르다고 합시다. 참해는 $\exp(-\pi^2t)\sin\pi x$입니다. $R_hf$는 나눈 점에서 $f$와 값이 같으므로 처음의 $z_i$는 $\sin(\pi x_i)$입니다. 이 벡터는 $M$과 $K$에 대하여 함께 고유벡터이고
$$
\begin{aligned}
z_i(t) &= \exp(-\lambda^ht)\sin(\pi x_i), \\
\lambda^h &= \frac{6}{h^2}\cdot\frac{1 - \cos\pi h}{2 + \cos\pi h}
\end{aligned}
$$
입니다. $Af = \pi^2f$, $A^2f = \pi^4f$, $\lVert f \rVert = \tfrac{1}{\sqrt{2}}$이므로 (2)의 (ii)의 상한은 $\sqrt{2}h^2$입니다.

| $N$ | $\lambda^h$ | $t = 0.1$의 오차 | 상한 |
|---|---|---|---|
| $4$ | $10.3866$ | $2.65 \times 10^{-2}$ | $8.84 \times 10^{-2}$ |
| $8$ | $9.9971$ | $6.83 \times 10^{-3}$ | $2.21 \times 10^{-2}$ |
| $16$ | $9.9014$ | $1.72 \times 10^{-3}$ | $5.52 \times 10^{-3}$ |
| $32$ | $9.8775$ | $4.31 \times 10^{-4}$ | $1.38 \times 10^{-3}$ |

오차는 $H$의 노름으로 쟀습니다. $N$이 두 배가 되면 $4$분의 $1$로 줄고, $\lambda^h$는 $\pi^2 \approx 9.8696$에 위에서 다가갑니다.
:::

:::example[간격이 고르지 않은 두 행렬]
$x_0, x_1, x_2, x_3 = 0, \tfrac{1}{2}, \tfrac{3}{4}, 1$이면 $h_1 = \tfrac{1}{2}$, $h_2 = h_3 = \tfrac{1}{4}$입니다. 그래서
$$
\begin{aligned}
M &= \begin{pmatrix} \tfrac{1}{4} & \tfrac{1}{24} \\ \tfrac{1}{24} & \tfrac{1}{6} \end{pmatrix}, \\
K &= \begin{pmatrix} 6 & -4 \\ -4 & 8 \end{pmatrix}
\end{aligned}
$$
입니다. 온도의 그래프가 완만한 곳에는 점을 성기게, 많이 휘는 곳에는 촘촘하게 둘 수 있습니다. 오차의 상한에는 가장 큰 간격 $h = \tfrac{1}{2}$이 들어갑니다.
:::

:::counterexample[걸음을 줄였더니 나타난 음의 값]
$N = 6$, $r = \tfrac{1}{12}$이고 가운데 점에서만 $z^0_3 = 1$이라 합시다. 한 걸음 뒤의 정확한 값은
$$
\begin{aligned}
z^1_1 = z^1_5 &= -\frac{6}{485}, \\
z^1_2 = z^1_4 &= \frac{60}{485}, \\
z^1_3 &= \frac{376}{485}
\end{aligned}
$$
입니다. 처음 온도는 어디서도 음수가 아닌데 끝 가까이에서 약 $-0.0124$가 됩니다. $N = 8$에서 $r$을 바꾸며 계산한 가장 작은 값은 $r = 0.02, 0.05, 0.1$에서 차례로 약 $-0.0100$, $-0.0142$, $-0.0105$이고 $r = 0.2$에서는 양수입니다.
:::

:::counterexample[안쪽의 점이 셋뿐이면 나오지 않는 음의 값]
$N = 4$이면 (4)의 (ii)의 가정 $c \ge 3$이 깨집니다. 이때 $c - 2 = 0$은 끝점이고 거기서는 값이 $0$입니다. $r = 0.05$에서 안쪽의 세 값은 약 $0.0892$, $0.8424$, $0.0892$로 모두 양수입니다. 음의 값은 가운데에서 두 칸 떨어진 안쪽의 점이 있을 때 보입니다.
:::

## 확인 질문

:::check[식 $Mz' + Kz = b$를 시각에 대하여 양함수 방법으로 풀어도 걸음마다 연립방정식을 풀어야 하는가?]
그렇습니다. $z^{m+1} = z^m + kM^{-1}(b - Kz^m)$이라서 걸음마다 $M$으로 된 연립방정식이 남습니다. $M$은 대각행렬이 아니기 때문입니다. 그래서 차분법에서와 달리 양함수를 골라도 풀 일이 줄지 않습니다.
:::

:::check[(3)에서 $k = h$로 두면 오차의 상한은 $h$의 몇 제곱에 비례하는가? $h^2$의 정확도를 지키려면 $k$를 어떻게 잡아야 하는가?]
$u''$이 $0$이 아니면 마지막 항이 $h$에 비례하므로 상한은 $h$의 일차입니다. $k$를 $h^2$에 비례하게 잡으면 상한 전체가 $h^2$에 비례합니다. 이것은 정확도를 위한 선택이고 안정성 때문이 아닙니다.
:::
