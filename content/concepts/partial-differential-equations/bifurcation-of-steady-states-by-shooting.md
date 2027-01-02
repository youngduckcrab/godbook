---
title: 쏘기로 보는 정상해의 분기
title_en: Bifurcation of Steady States by Shooting
aliases: [정상해의 분기, 갈라지는 방향의 공식, 쏘기 방법으로 분기 찾기, bifurcation from the trivial solution, bifurcation from a simple eigenvalue, pitchfork bifurcation of steady states]
kind: method
field: partial-differential-equations
msc: ["34B15", "34C23", "35B32", "35K57"]
level: grad
summary: "매개변수가 바뀔 때 상수 정상해에서 상수가 아닌 정상해가 갈라져 나오는 것을, 경계값 문제를 초깃값 문제로 바꾸어 유한 차원의 음함수 정리로 보인다. 갈라지는 점의 조건, 갈라진 해의 모양, 어느 쪽으로 갈라지는지를 정하는 공식을 연립방정식까지 증명한다."
requires: [reaction-diffusion-equation, differentiable-dependence-on-initial-values, uniqueness-on-an-interval, higher-order-equation-as-system, implicit-function-theorem, k-times-differentiable-implicit-function-theorem, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, leibniz-integral-rule, taylor-theorem, extreme-value-theorem-for-compact-spaces, injective-iff-surjective-equal-dimension, rank-nullity-theorem, determinant-and-invertibility, standard-inner-product, fourier-coefficients, uniqueness-of-fourier-coefficients, integration-by-parts, time-map-for-steady-states]
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Stability of the zero steady state (p.71)"
    checked: original
    note: "출처에서 본 것은 양 끝의 값이 0 인 구간에서 정상해 0 의 선형화가 불안정해지는 조건 (π/X)² < f′(0) 이다. 그 경계인 (π/X)² = f′(0) 이 (5)에서 m = 1, N = 1 인 갈라지는 자리의 조건에 해당한다. (1)–(6)의 진술과 증명은 이 사이트에서 썼다."
  - ref: gambino-lupo-sammartino-schnakenberg
    loc: "2절 식 (2.6)과 그 뒤의 문단 (p.7), 2.1절 (pp.9–11)"
    checked: original
    note: "출처는 형식적인 전개로 진폭의 방정식 (2.6)을 얻고, 삼차항의 계수 L 의 부호로 supercritical 과 subcritical 을 가른다. (4)의 λ₂ 의 부호가 갈라지는 방향을 정한다는 것이 같은 구분이다. 이 항목은 정상해만 다루고 진폭의 시간에 따른 변화는 다루지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m \ge 1$, $k \ge 2$, $\ell > 0$이고, $O \subseteq \mathbb{R}^m \times \mathbb{R}$는 $(0, \lambda_0)$을 품는 열린집합이며, $G : O \to \mathbb{R}^m$은 [[k-times-continuously-differentiable|k번 연속미분가능]]하고 $(0, \lambda) \in O$이면 $G(0, \lambda) = 0$이다. $w : [0, \ell] \to \mathbb{R}^m$에 대한 경계값 문제
$$
\begin{gathered}
w'' + G(w, \lambda) = 0, \\
w'(0) = w'(\ell) = 0
\end{gathered}
\qquad (\mathrm{N})
$$
를 본다. 방정식은 $[0, \ell]$의 모든 점에서 성립해야 한다. [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \partial_x\partial_xu + G(u, \lambda)$의 정상해를 구하는 문제이고, 언제나 $w = 0$을 해로 가진다. $w$에 대한 전미분의 행렬을 $B(\lambda) = D_wG(0, \lambda)$, $B_0 = B(\lambda_0)$으로 쓰고
$$
\begin{gathered}
Q(a, b) = \tfrac{1}{2}D_w^2G(0, \lambda_0)[a, b], \\
\mathcal{C}(a, b, c) = \tfrac{1}{6}D_w^3G(0, \lambda_0)[a, b, c]
\end{gathered}
$$
로 둔다($\mathcal{C}$는 $k \ge 3$일 때만 쓴다). $w \to 0$일 때 $G(w, \lambda_0) = B_0w + Q(w, w) + \mathcal{C}(w, w, w) + o(|w|^3)$이 되는 대칭인 다중선형사상이다. $(w, \lambda)$의 크기는 $\max_x|w(x)| + |\lambda - \lambda_0|$으로 잰다. "$(0, \lambda_0)$ 가까이의 해"는 이 크기가 어떤 정해진 양수보다 작은 해를 말한다.

- **쓸 수 있는 때.** 공간이 구간이고, 매개변수 하나가 움직이며, 모든 매개변수 값에서 알려진 상수 정상해가 있을 때. 그 정상해를 $0$으로 옮겨 놓고 시작한다.
- **첫째 단계.** $B(\lambda) - (j\pi/\ell)^2I$가 가역이 아닌 $\lambda$와 정수 $j \ge 0$을 찾는다. 갈라질 수 있는 곳은 여기뿐이다((3)).
- **둘째 단계.** 그런 $\lambda_0$에서 $j$가 $N \ge 1$ 하나뿐이고 핵이 일차원인지 본다. 핵의 벡터 $v_0$과 왼쪽 핵의 벡터 $W_0$을 구한다.
- **셋째 단계.** $W_0 \cdot B'(\lambda_0)v_0 \ne 0$을 확인한다. 그러면 갈라진다((2)).
- **넷째 단계.** 연립일차방정식 둘을 풀어 $\lambda_2$를 구한다. 부호가 갈라지는 방향이고, 크기가 진폭을 준다((4)).
- **안 되는 때.** 핵이 이차원 이상일 때, $W_0 \cdot B'(\lambda_0)v_0 = 0$일 때, $\lambda_2 = 0$일 때(갈라지기는 하지만 방향은 더 높은 차수가 정한다). $(0, \lambda_0)$에서 먼 해와 해의 안정성은 이 방법이 말하지 않는다.

다음이 성립한다.

1. (**쏘기 사상**) $\delta_0 > 0$이 있어, $|\xi| < \delta_0$, $|\lambda - \lambda_0| < \delta_0$이면 $w'' + G(w, \lambda) = 0$, $w(0) = \xi$, $w'(0) = 0$의 해 $w(x; \xi, \lambda)$가 $[0, \ell]$에서 있고
   $$
   H(\xi, \lambda) = w'(\ell; \xi, \lambda)
   $$
   는 $k$번 연속미분가능하다. $H(0, \lambda) = 0$이고, $|w(0)| < \delta_0$, $|\lambda - \lambda_0| < \delta_0$인 (N)의 해는 $H$의 영점 $(w(0), \lambda)$와 일대일로 대응한다. $(\xi, \lambda) \to (0, \lambda_0)$이면 $\max_x|w(x; \xi, \lambda)| \to 0$이다. 또 $D_\xi H(0, \lambda)v = z'(\ell)$이고, $z$는 $z'' + B(\lambda)z = 0$, $z(0) = v$, $z'(0) = 0$의 해이다.
2. (**분기**) $N \ge 1$이 정수이고 $q = N\pi/\ell$이며 다음을 가정하자.
   - (가) $B_0 - q^2I$의 핵은 $v_0 \ne 0$이 생성하는 일차원이고, $j \ne N$인 모든 정수 $j \ge 0$에서 $B_0 - (j\pi/\ell)^2I$는 가역이다.
   - (나) $W_0 \ne 0$이고 $W_0^{\mathsf{T}}(B_0 - q^2I) = 0$이며 $W_0 \cdot B'(\lambda_0)v_0 \ne 0$이다.

   $v_0$에 수직인 벡터 전체를 $Z$라 하자. $s_0 > 0$과 $k - 1$번 연속미분가능한 $\zeta : (-s_0, s_0) \to Z$, $\lambda : (-s_0, s_0) \to \mathbb{R}$가 있어 $\zeta(0) = 0$, $\lambda(0) = \lambda_0$이고, $w_s = w(\,\cdot\,; s(v_0 + \zeta(s)), \lambda(s))$는 $\lambda = \lambda(s)$일 때의 (N)의 해이다. $(0, \lambda_0)$ 가까이의 (N)의 해 가운데 $w \ne 0$인 것은 모두 $0 < |s| < s_0$인 $(w_s, \lambda(s))$이고, $s$가 다르면 해가 다르다. $s \to 0$일 때 $x \in [0, \ell]$에서 고르게
   $$
   w_s(x) = s\bigl(v_0\cos qx + o(1)\bigr)
   $$
   이다.
3. (**필요조건**) $w \ne 0$인 (N)의 해가 $(0, \lambda_0)$에 얼마든지 가까이 있으면, 어떤 정수 $j \ge 0$에서 $\det(B_0 - (j\pi/\ell)^2I) = 0$이다.
4. (**방향**) (2)의 가정에 더해 $k \ge 3$이라 하자. 아래의 두 방정식은 각각 해가 하나이다.
   $$
   \begin{gathered}
   B_0y_0 = -\tfrac{1}{2}Q(v_0, v_0), \\
   (B_0 - 4q^2I)y_2 = -\tfrac{1}{2}Q(v_0, v_0)
   \end{gathered}
   $$
   $\lambda'(0) = 0$이고 $\lambda(s) = \lambda_0 + \lambda_2s^2 + o(s^2)$이며, $n_0 = 2Q(v_0, y_0) + Q(v_0, y_2) + \tfrac{3}{4}\mathcal{C}(v_0, v_0, v_0)$으로 두면
   $$
   \lambda_2 = -\frac{W_0 \cdot n_0}{W_0 \cdot B'(\lambda_0)v_0}
   $$
   이다. $\lambda_2 \ne 0$이면 $(0, \lambda_0)$ 가까이에서, $\lambda_0$에 충분히 가까운 $\lambda$마다 $(\lambda - \lambda_0)\lambda_2 > 0$일 때 $w \ne 0$인 해가 정확히 둘이고 $(\lambda - \lambda_0)\lambda_2 \le 0$일 때 없다. 그 둘은 $s = \pm\sqrt{(\lambda - \lambda_0)/\lambda_2}\,(1 + o(1))$에 해당한다. $m = 1$이면 $Q(a, b) = Q_1ab$, $\mathcal{C}(a, b, c) = C_1abc$로 쓸 때, $v_0 = 1$로 잡아
   $$
   \lambda_2 = \frac{1}{B'(\lambda_0)}\Bigl(\frac{5Q_1^2}{6q^2} - \frac{3C_1}{4}\Bigr)
   $$
   이다.
5. (**양 끝이 $0$인 경우**) 경계조건을 $w(0) = w(\ell) = 0$으로 바꾸고, $w(0) = 0$, $w'(0) = \xi$로 쏘아 $H(\xi, \lambda) = w(\ell)$로 둔다. (가)에서 $j \ge 0$을 $j \ge 1$로 바꾸면, $w'(0) = sq(v_0 + \zeta(s))$로 쓸 때 (2)가 성립하고 고르게 $w_s(x) = s(v_0\sin qx + o(1))$이다. (3)은 $j \ge 1$로 성립한다.
   - (i) $N$이 홀수이면
     $$
     \begin{aligned}
     &\frac{3N\pi}{8}\lambda'(0) \\
     &\ = -\frac{W_0 \cdot Q(v_0, v_0)}{W_0 \cdot B'(\lambda_0)v_0}
     \end{aligned}
     $$
     이고, $N$이 짝수이면 $\lambda'(0) = 0$이다.
   - (ii) $k \ge 3$이고 $Q = 0$이면 $\lambda'(0) = 0$, $\lambda(s) = \lambda_0 + \lambda_2s^2 + o(s^2)$이고
     $$
     \lambda_2 = -\frac{3}{4}\cdot\frac{W_0 \cdot \mathcal{C}(v_0, v_0, v_0)}{W_0 \cdot B'(\lambda_0)v_0}
     $$
     이며, $\lambda_2 \ne 0$일 때의 해의 수는 (4)와 같다.
6. (**확산 행렬이 있는 경우**) 방정식이 $\mathcal{D}(\lambda)w'' + \mathcal{G}(w, \lambda) = 0$이고, $\mathcal{G}$는 위의 $G$와 같은 가정을 만족하며 $\mathcal{D}(\lambda)$는 가역인 $m \times m$ 행렬로서 $k$번 연속미분가능하다고 하자. $G = \mathcal{D}^{-1}\mathcal{G}$로 두면 (1)–(5)가 적용된다. $A(\lambda) = D_w\mathcal{G}(0, \lambda)$, $A_0 = A(\lambda_0)$, $\mathcal{D}_0 = \mathcal{D}(\lambda_0)$이라 하고 $\mathcal{G}$의 둘째와 셋째 차수의 항을 $\hat{Q}$, $\hat{\mathcal{C}}$라 하자. $v_0$은 $A_0 - q^2\mathcal{D}_0$의 핵의 벡터이고, $\hat{W}^{\mathsf{T}}(A_0 - q^2\mathcal{D}_0) = 0$인 $\hat{W} \ne 0$으로 (4)의 $\lambda_2$는
   $$
   \begin{aligned}
   &A_0y_0 = -\tfrac{1}{2}\hat{Q}(v_0, v_0), \\
   &(A_0 - 4q^2\mathcal{D}_0)y_2 = -\tfrac{1}{2}\hat{Q}(v_0, v_0), \\
   &\hat{n}_0 = 2\hat{Q}(v_0, y_0) + \hat{Q}(v_0, y_2) \\
   &\qquad + \tfrac{3}{4}\hat{\mathcal{C}}(v_0, v_0, v_0), \\
   &\hat{d}_0 = \hat{W} \cdot (A'(\lambda_0) - q^2\mathcal{D}'(\lambda_0))v_0, \\
   &\lambda_2 = -(\hat{W} \cdot \hat{n}_0)/\hat{d}_0
   \end{aligned}
   $$
   이다.
:::

:::english
Let $m \ge 1$, $k \ge 2$, $\ell > 0$, let $O \subseteq \mathbb{R}^m \times \mathbb{R}$ be open with $(0, \lambda_0) \in O$, and let $G : O \to \mathbb{R}^m$ be $k$ times continuously differentiable with $G(0, \lambda) = 0$ whenever $(0, \lambda) \in O$. Consider the boundary value problem (N): $w'' + G(w, \lambda) = 0$ on $[0, \ell]$, $w'(0) = w'(\ell) = 0$, for $w : [0, \ell] \to \mathbb{R}^m$. It describes the steady states of $\partial_tu = \partial_x\partial_xu + G(u, \lambda)$ and always has the solution $w = 0$. Write $B(\lambda) = D_wG(0, \lambda)$, $B_0 = B(\lambda_0)$, $Q(a, b) = \frac{1}{2}D_w^2G(0, \lambda_0)[a, b]$ and, for $k \ge 3$, $\mathcal{C}(a, b, c) = \frac{1}{6}D_w^3G(0, \lambda_0)[a, b, c]$. The size of $(w, \lambda)$ is $\max_x|w(x)| + |\lambda - \lambda_0|$; "solutions near $(0, \lambda_0)$" are those whose size is below some fixed positive number.

- **When it applies.** The space is an interval, one parameter varies, and a constant steady state is known for every parameter value. Shift it to $0$ first.
- **First step.** Find the $\lambda$ and the integers $j \ge 0$ for which $B(\lambda) - (j\pi/\ell)^2I$ is not invertible. Branching is possible only there ((3)).
- **Second step.** At such a $\lambda_0$, check that $j = N \ge 1$ is the only one and that the kernel is one-dimensional. Find a vector $v_0$ of the kernel and a vector $W_0$ of the left kernel.
- **Third step.** Check $W_0 \cdot B'(\lambda_0)v_0 \ne 0$. Then a branch appears ((2)).
- **Fourth step.** Solve two linear systems to get $\lambda_2$. Its sign is the direction of the branch and its size gives the amplitude ((4)).
- **When it fails.** The kernel has dimension two or more, $W_0 \cdot B'(\lambda_0)v_0 = 0$, or $\lambda_2 = 0$ (a branch exists, but higher orders decide the direction). The method says nothing about solutions far from $(0, \lambda_0)$ or about stability.

The following hold.

1. (**The shooting map**) There is $\delta_0 > 0$ such that for $|\xi| < \delta_0$, $|\lambda - \lambda_0| < \delta_0$ the solution $w(x; \xi, \lambda)$ of $w'' + G(w, \lambda) = 0$, $w(0) = \xi$, $w'(0) = 0$ exists on $[0, \ell]$ and $H(\xi, \lambda) = w'(\ell; \xi, \lambda)$ is $k$ times continuously differentiable. One has $H(0, \lambda) = 0$, and the solutions of (N) with $|w(0)| < \delta_0$, $|\lambda - \lambda_0| < \delta_0$ correspond one-to-one to the zeros $(w(0), \lambda)$ of $H$. As $(\xi, \lambda) \to (0, \lambda_0)$, $\max_x|w(x; \xi, \lambda)| \to 0$. Moreover $D_\xi H(0, \lambda)v = z'(\ell)$, where $z'' + B(\lambda)z = 0$, $z(0) = v$, $z'(0) = 0$.
2. (**Bifurcation**) Let $N \ge 1$ be an integer, $q = N\pi/\ell$, and assume: (a) the kernel of $B_0 - q^2I$ is one-dimensional, spanned by $v_0 \ne 0$, and $B_0 - (j\pi/\ell)^2I$ is invertible for all integers $j \ge 0$, $j \ne N$; (b) $W_0 \ne 0$, $W_0^{\mathsf{T}}(B_0 - q^2I) = 0$ and $W_0 \cdot B'(\lambda_0)v_0 \ne 0$. Let $Z$ be the set of vectors orthogonal to $v_0$. There are $s_0 > 0$ and $k - 1$ times continuously differentiable $\zeta : (-s_0, s_0) \to Z$, $\lambda : (-s_0, s_0) \to \mathbb{R}$ with $\zeta(0) = 0$, $\lambda(0) = \lambda_0$ such that $w_s = w(\,\cdot\,; s(v_0 + \zeta(s)), \lambda(s))$ solves (N) with $\lambda = \lambda(s)$. The solutions of (N) near $(0, \lambda_0)$ with $w \ne 0$ are exactly the $(w_s, \lambda(s))$ with $0 < |s| < s_0$, and different $s$ give different solutions. Uniformly in $x$, $w_s(x) = s(v_0\cos qx + o(1))$ as $s \to 0$.
3. (**Necessary condition**) If there are solutions of (N) with $w \ne 0$ arbitrarily close to $(0, \lambda_0)$, then $\det(B_0 - (j\pi/\ell)^2I) = 0$ for some integer $j \ge 0$.
4. (**Direction**) In addition to the assumptions of (2) let $k \ge 3$. Each of $B_0y_0 = -\frac{1}{2}Q(v_0, v_0)$ and $(B_0 - 4q^2I)y_2 = -\frac{1}{2}Q(v_0, v_0)$ has exactly one solution. One has $\lambda'(0) = 0$, $\lambda(s) = \lambda_0 + \lambda_2s^2 + o(s^2)$, and, with $n_0 = 2Q(v_0, y_0) + Q(v_0, y_2) + \frac{3}{4}\mathcal{C}(v_0, v_0, v_0)$, $\lambda_2 = -(W_0 \cdot n_0)/(W_0 \cdot B'(\lambda_0)v_0)$. If $\lambda_2 \ne 0$, then near $(0, \lambda_0)$, for each $\lambda$ close enough to $\lambda_0$, there are exactly two solutions with $w \ne 0$ when $(\lambda - \lambda_0)\lambda_2 > 0$ and none when $(\lambda - \lambda_0)\lambda_2 \le 0$. The two correspond to $s = \pm\sqrt{(\lambda - \lambda_0)/\lambda_2}\,(1 + o(1))$. If $m = 1$, $Q(a, b) = Q_1ab$, $\mathcal{C}(a, b, c) = C_1abc$ and $v_0 = 1$, then $\lambda_2 = \bigl(5Q_1^2/(6q^2) - 3C_1/4\bigr)/B'(\lambda_0)$.
5. (**Zero values at both ends**) Replace the boundary conditions by $w(0) = w(\ell) = 0$, shoot with $w(0) = 0$, $w'(0) = \xi$ and put $H(\xi, \lambda) = w(\ell)$. With $j \ge 0$ replaced by $j \ge 1$ in (a), and writing $w'(0) = sq(v_0 + \zeta(s))$, (2) holds with $w_s(x) = s(v_0\sin qx + o(1))$ uniformly; (3) holds with $j \ge 1$.
   - (i) If $N$ is odd, $\lambda'(0) = -\frac{8}{3N\pi}\cdot\frac{W_0 \cdot Q(v_0, v_0)}{W_0 \cdot B'(\lambda_0)v_0}$; if $N$ is even, $\lambda'(0) = 0$.
   - (ii) If $k \ge 3$ and $Q = 0$, then $\lambda'(0) = 0$, $\lambda(s) = \lambda_0 + \lambda_2s^2 + o(s^2)$ with $\lambda_2 = -\frac{3}{4}\cdot\frac{W_0 \cdot \mathcal{C}(v_0, v_0, v_0)}{W_0 \cdot B'(\lambda_0)v_0}$, and for $\lambda_2 \ne 0$ the number of solutions is as in (4).
6. (**With a diffusion matrix**) Let the equation be $\mathcal{D}(\lambda)w'' + \mathcal{G}(w, \lambda) = 0$, where $\mathcal{G}$ satisfies the assumptions made on $G$ and $\mathcal{D}(\lambda)$ is an invertible $m \times m$ matrix, $k$ times continuously differentiable in $\lambda$. Then (1)–(5) apply to $G = \mathcal{D}^{-1}\mathcal{G}$. Let $A(\lambda) = D_w\mathcal{G}(0, \lambda)$, $A_0 = A(\lambda_0)$, $\mathcal{D}_0 = \mathcal{D}(\lambda_0)$, and let $\hat{Q}$, $\hat{\mathcal{C}}$ be the second and third order terms of $\mathcal{G}$. Here $v_0$ is in the kernel of $A_0 - q^2\mathcal{D}_0$, and with $\hat{W} \ne 0$, $\hat{W}^{\mathsf{T}}(A_0 - q^2\mathcal{D}_0) = 0$, the $\lambda_2$ of (4) is given by $A_0y_0 = -\frac{1}{2}\hat{Q}(v_0, v_0)$, $(A_0 - 4q^2\mathcal{D}_0)y_2 = -\frac{1}{2}\hat{Q}(v_0, v_0)$, $\hat{n}_0 = 2\hat{Q}(v_0, y_0) + \hat{Q}(v_0, y_2) + \frac{3}{4}\hat{\mathcal{C}}(v_0, v_0, v_0)$ and $\lambda_2 = -(\hat{W} \cdot \hat{n}_0)/\bigl(\hat{W} \cdot (A'(\lambda_0) - q^2\mathcal{D}'(\lambda_0))v_0\bigr)$.
:::

## 직관

경계값 문제는 양 끝에서 조건을 하나씩 겁니다. 왼쪽 끝에서 높이 $\xi$로, 기울기 $0$으로 쏘아 놓고 오른쪽 끝에서 기울기가 $0$인지 보면, 함수를 찾는 문제가 벡터 $\xi$를 찾는 문제로 바뀝니다. 미지수가 $m$개이고 방정식도 $m$개입니다.

$\xi = 0$은 언제나 답입니다. 그 가까이에 다른 답이 있으려면 $\xi$에 대한 미분이 가역이 아니어야 합니다. 그렇지 않으면 [[implicit-function-theorem|음함수 정리]]가 답이 하나뿐이라고 말해 주기 때문입니다. 미분이 가역이 아니라는 것은 선형화한 방정식에 코사인 모양의 해가 있다는 것이고, 이것이 $\det(B - (j\pi/\ell)^2I) = 0$입니다.

가역이 아닌 곳에서는 늘 있는 답 $\xi = 0$을 나누어 없애는 것이 요령입니다. $\xi = s(v_0 + \zeta)$로 쓰고 $H$를 $s$로 나누면 남은 방정식은 $s = 0$에서도 뜻이 있고, 이번에는 $(\zeta, \lambda)$에 대해 가역입니다. $\lambda$를 미지수로 삼았기 때문입니다. "이 진폭의 해가 있으려면 매개변수가 얼마여야 하는가"를 묻는 셈입니다.

방향의 공식은 진폭 $s$인 코사인이 자기 자신에게 미치는 효과를 모은 것입니다. 이차항은 코사인을 제곱하여 상수와 두 배 진동수의 코사인을 만들고, 그것이 $y_0$과 $y_2$입니다. 이들이 다시 이차항을 통해 처음의 코사인에 돌아옵니다. 삼차항은 곧바로 돌아오며, $\frac{3}{4}$은 $(\cos\theta)^3$에 들어 있는 $\cos\theta$의 몫입니다. 이 효과를 매개변수의 이동으로 상쇄하는 양이 $\lambda_2s^2$입니다.

## 왜 올바른가

아래에서 $c(x) = \cos qx$로 씁니다. $c'(0) = c'(\ell) = 0$, $c(\ell) = (-1)^N$이고
$$
\begin{gathered}
\int_0^\ell c^2 = \frac{\ell}{2}, \quad \int_0^\ell c^3 = 0, \\
\int_0^\ell c^4 = \frac{3\ell}{8}, \\
\int_0^\ell c^2\cos 2qx\,dx = \frac{\ell}{4}
\end{gathered}
\qquad (\mathrm{I})
$$
입니다.

**(1) 쏘기 사상.** $(w, w', \lambda)$를 미지수로 하는 연립방정식 $w' = P$, $P' = -G(w, \lambda)$, $\lambda' = 0$의 오른쪽은 $k$번 연속미분가능합니다. 초깃값 $(0, 0, \lambda_0)$의 해는 $[0, \ell]$에서 상수입니다. [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]](그 (2)와 (5))에 의해 가까운 초깃값의 해도 $[0, \ell]$에서 있고, 해는 초깃값의 함수로 $k$번 연속미분가능합니다. $[0, \ell]$이 콤팩트하므로 $(\xi, \lambda) \to (0, \lambda_0)$일 때 고르게 $w \to 0$입니다. (N)의 해는 $w'(0) = 0$인 해이므로 [[uniqueness-on-an-interval|유일성]]에 의해 $w(\,\cdot\,; w(0), \lambda)$이고, $w'(\ell) = 0$은 $H(w(0), \lambda) = 0$입니다. $\xi$에 대한 미분의 식은 같은 항목의 (3), 곧 변분방정식입니다.

**핵.** $M(\lambda) = D_\xi H(0, \lambda)$로 둡시다. $M(\lambda_0)v = 0$이면 (1)의 $z$는 $z'' + B_0z = 0$, $z'(0) = z'(\ell) = 0$을 만족합니다. $a_j = \int_0^\ell z(x)\cos(j\pi x/\ell)\,dx$로 두고 두 번 부분적분하면 경계의 항이 모두 $0$이고
$$
\bigl(B_0 - (j\pi/\ell)^2I\bigr)a_j = 0 \qquad (j \ge 0)
$$
입니다. 행렬이 모두 가역이면 $a_j$가 모두 $0$입니다. $z$를 주기 $2\ell$인 우함수로 넓히면 연속이고 푸리에 계수가 모두 $0$이므로 $z = 0$입니다([[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]). 곧 이때 $M(\lambda_0)$은 가역입니다. (가)의 경우에는 $j \ne N$인 $a_j$만 $0$이고 $a_N$은 $v_0$의 배수이므로, 같은 정리를 $z - \frac{2}{\ell}a_Nc$에 쓰면 $z$는 $v_0c$의 배수입니다. 거꾸로 $v_0c$는 그런 $z$입니다. 따라서
$$
\operatorname{Ker} M(\lambda_0) = \mathbb{R}v_0 \qquad (\mathrm{K})
$$
입니다.

**(3) 필요조건.** $H(0, \lambda) = 0$이므로 $\xi \ne 0$을 $\xi = |\xi|e$로 쓰면
$$
\begin{gathered}
H(\xi, \lambda) = |\xi|\,M_1(\xi, \lambda)e, \\
M_1(\xi, \lambda) = \int_0^1 D_\xi H(\sigma\xi, \lambda)\,d\sigma
\end{gathered}
$$
이고 $(\xi, \lambda) \to (0, \lambda_0)$이면 $M_1(\xi, \lambda) \to M(\lambda_0)$입니다. 모든 $j$에서 행렬식이 $0$이 아니면 $M(\lambda_0)$이 가역이므로 $|M(\lambda_0)e|$는 단위벡터 $e$ 전체에서 양의 최솟값을 가지고, $(\xi, \lambda)$가 $(0, \lambda_0)$에 가까우면 $M_1(\xi, \lambda)e \ne 0$입니다. 그러면 $\xi \ne 0$인 영점이 없습니다. $w \ne 0$인 해는 $w(0) \ne 0$이므로 대우를 얻습니다.

**(2) 분기.** $v \in \mathbb{R}^m$과 (1)의 $z$에 대해, $z'' + B(\lambda)z = 0$에 $W_0c$를 곱해 적분하고 두 번 부분적분하면
$$
\begin{aligned}
&(-1)^NW_0 \cdot M(\lambda)v \\
&\ = -\int_0^\ell W_0^{\mathsf{T}}(B(\lambda) - q^2I)z\,c\,dx
\end{aligned}
\qquad (\mathrm{T})
$$
입니다. $\lambda = \lambda_0$이면 오른쪽이 $0$이므로 $W_0 \cdot M(\lambda_0)v = 0$입니다. $v = v_0$으로 두고 $W_0^{\mathsf{T}}(B_0 - q^2I) = 0$을 빼서 $\lambda - \lambda_0$으로 나누면, $\lambda \to \lambda_0$일 때 $z \to v_0c$가 고르므로
$$
\begin{aligned}
&(-1)^NW_0 \cdot M'(\lambda_0)v_0 \\
&\ = -\frac{\ell}{2}W_0 \cdot B'(\lambda_0)v_0 \ne 0
\end{aligned}
\qquad (\mathrm{D})
$$
입니다.

$s$와 $\lambda - \lambda_0$과 $\zeta \in Z$가 작을 때
$$
\begin{aligned}
&\Phi(s, \zeta, \lambda) \\
&\ = \int_0^1 D_\xi H(\sigma s(v_0 + \zeta), \lambda)(v_0 + \zeta)\,d\sigma
\end{aligned}
$$
로 둡시다. 피적분함수가 $k - 1$번 연속미분가능하므로 [[leibniz-integral-rule|라이프니츠 적분 규칙]]을 변수마다 되풀이해 써서 $\Phi$도 그렇고,
$$
H(s(v_0 + \zeta), \lambda) = s\,\Phi(s, \zeta, \lambda)
$$
입니다. $\Phi(0, \zeta, \lambda) = M(\lambda)(v_0 + \zeta)$이므로 $\Phi(0, 0, \lambda_0) = 0$이고, 그 점에서 $(\zeta, \lambda)$에 대한 미분이 $(\eta, \mu) \in Z \times \mathbb{R}$에서 갖는 값은
$$
M(\lambda_0)\eta + \mu M'(\lambda_0)v_0
$$
입니다. 이것이 $0$이면 $W_0$과 내적하여 (D)에서 $\mu = 0$이고, (K)에서 $\eta \in Z \cap \mathbb{R}v_0 = \{0\}$입니다. $Z \times \mathbb{R}$는 $m$차원이므로 이 미분은 가역입니다. [[k-times-differentiable-implicit-function-theorem|k번 연속미분가능한 음함수 정리]]에 의해 $s_0$, $r > 0$과 $k - 1$번 연속미분가능한 $\zeta(s)$, $\lambda(s)$가 있어, $|s| < s_0$, $|\zeta| < r$, $|\lambda - \lambda_0| < r$에서 $\Phi(s, \zeta, \lambda) = 0$인 것은 정확히 $\zeta = \zeta(s)$, $\lambda = \lambda(s)$일 때입니다.

이제 가까이의 해가 이것뿐임을 봅시다. 단위벡터 $e$ 가운데 $t(v_0 + \zeta)$($t \ne 0$, $\zeta \in Z$, $|\zeta| < r$)의 꼴이 아닌 것 전체는 닫힌집합이고 콤팩트하며 $\pm v_0/|v_0|$을 품지 않습니다. (K)에 의해 거기서 $|M(\lambda_0)e|$의 최솟값은 양수이므로(그 집합이 공집합이면 볼 것이 없습니다), (3)에서와 같이 $(\xi, \lambda)$가 $(0, \lambda_0)$에 가까우면 $M_1(\xi, \lambda)e \ne 0$입니다. 따라서 가까이의 영점 $\xi \ne 0$은 $\xi = s(v_0 + \zeta)$, $|\zeta| < r$의 꼴이고, $s = \xi \cdot v_0/|v_0|^2$은 $0$이 아니며 작습니다. $\Phi(s, \zeta, \lambda) = 0$이므로 $\zeta = \zeta(s)$, $\lambda = \lambda(s)$입니다. 같은 식에서 $s$가 다르면 $\xi$가 다릅니다.

$w(x; 0, \lambda) = 0$이므로, $\beta(s) = v_0 + \zeta(s)$로 쓰면 $w_s = s\,\omega(\,\cdot\,, s)$이고
$$
\begin{aligned}
&\omega(x, s) \\
&\ = \int_0^1 D_\xi w(x; \sigma s\beta(s), \lambda(s))\beta(s)\,d\sigma
\end{aligned}
$$
입니다. $s \to 0$이면 이것은 $x$에 대해 고르게 $D_\xi w(x; 0, \lambda_0)v_0 = v_0c(x)$로 갑니다.

**(4) 방향.** $k \ge 3$이므로 $\zeta$, $\lambda$는 두 번 연속미분가능하고, $w$는 $(x, \xi, \lambda)$에 대해 $k$번 연속미분가능하므로 위의 $\omega$와 $\omega'$은 $s$에 대해 두 번 연속미분가능하며 그 도함수들은 $(x, s)$에 대해 연속입니다($\omega'$은 $x$로 미분한 것입니다). 그래서 고르게
$$
\omega(x, s) = v_0c(x) + s\,\omega_1(x) + o(s)
$$
입니다. 또 고르게
$$
\begin{aligned}
&\frac{1}{s}G(s\omega, \lambda(s)) \\
&\ = B(\lambda(s))\omega + s\,Q_{\lambda(s)}(\omega, \omega) \\
&\quad + s^2\,\mathcal{C}(\omega, \omega, \omega) + o(s^2)
\end{aligned}
\qquad (\mathrm{G})
$$
입니다. 여기서 $Q_\lambda = \frac{1}{2}D_w^2G(0, \lambda)$입니다. [[taylor-theorem|테일러 정리]]를 $\tau$의 함수 $G(\tau s\omega, \lambda(s))$의 각 성분에 쓰고 셋째 도함수의 연속을 쓴 것입니다.

(N)의 해 $w_s$에 $W_0c$를 곱해 적분하고 두 번 부분적분하면 경계의 항이 모두 $0$이므로, $s$로 나누어
$$
\begin{aligned}
&\int_0^\ell \frac{1}{s}W_0 \cdot G(s\omega, \lambda(s))\,c\,dx \\
&\ - q^2\int_0^\ell W_0 \cdot \omega\,c\,dx = 0
\end{aligned}
\qquad (\mathrm{S})
$$
을 얻습니다. (G)를 넣으면 $q^2W_0^{\mathsf{T}} = W_0^{\mathsf{T}}B_0$이므로 일차항은 $W_0 \cdot (B(\lambda(s)) - B_0)\omega$가 됩니다.

(S)를 $s$로 나누고 $s \to 0$으로 보내면 (I)에 의해
$$
\begin{aligned}
0 &= \lambda'(0)\frac{\ell}{2}W_0 \cdot B'(\lambda_0)v_0 \\
&\quad + W_0 \cdot Q(v_0, v_0)\int_0^\ell c^3
\end{aligned}
$$
이고 $\int_0^\ell c^3 = 0$이므로 $\lambda'(0) = 0$입니다. 그래서 $\lambda(s) = \lambda_0 + \lambda_2s^2 + o(s^2)$인 $\lambda_2$가 있습니다.

다음으로 $\omega_1$을 구합니다. $\omega'' = -\frac{1}{s}G(s\omega, \lambda(s))$를 적분한 식
$$
\omega'(x, s) = -\int_0^x \frac{1}{s}G(s\omega, \lambda(s))\,dt
$$
를 $s = 0$에서 $s$로 미분하면, (G)와 $\lambda'(0) = 0$에서
$$
\begin{gathered}
\omega_1'' + B_0\omega_1 + Q(v_0, v_0)c^2 = 0, \\
\omega_1'(0) = \omega_1'(\ell) = 0
\end{gathered}
$$
입니다. $c^2 = \frac{1}{2}(1 + \cos 2qx)$이므로 $y_0 + y_2\cos 2qx$가 해의 하나입니다. $B_0$은 $j = 0$의 행렬이고 $B_0 - 4q^2I$는 $j = 2N$의 행렬이며 $N \ge 1$이라 둘 다 $N$과 다르므로, (가)에 의해 가역이고 $y_0$, $y_2$가 하나씩 정해집니다. 차이는 (K)를 얻을 때의 $z$와 같은 조건을 만족하므로, 어떤 실수 $\alpha$가 있어
$$
\omega_1 = y_0 + y_2\cos 2qx + \alpha v_0c
$$
입니다.

(S)를 $s^2$으로 나누고 $s \to 0$으로 보냅시다. 첫째 항은 $\lambda_2\frac{\ell}{2}W_0 \cdot B'(\lambda_0)v_0$으로 갑니다. $k \ge 3$이고 $\lambda(s) - \lambda_0 = O(s^2)$이므로 $Q_{\lambda(s)} = Q + O(s^2)$이고, 둘째 항은
$$
\begin{aligned}
&\frac{1}{s}\int_0^\ell W_0 \cdot Q(\omega, \omega)c\,dx \\
&\ = \frac{1}{s}W_0 \cdot Q(v_0, v_0)\int_0^\ell c^3 \\
&\quad + 2\int_0^\ell W_0 \cdot Q(v_0, \omega_1)c^2\,dx + o(1)
\end{aligned}
$$
로 씁니다. 첫 항은 $0$이고, 둘째 항은 (I)에 의해
$$
\ell\,W_0 \cdot Q(v_0, y_0) + \frac{\ell}{2}W_0 \cdot Q(v_0, y_2)
$$
입니다($\alpha$의 항은 다시 $\int_0^\ell c^3 = 0$으로 사라집니다). 셋째 항은 $\frac{3\ell}{8}W_0 \cdot \mathcal{C}(v_0, v_0, v_0)$으로 갑니다. 모두 더한 것이 $0$이고, $\frac{2}{\ell}$를 곱하면
$$
\lambda_2\,W_0 \cdot B'(\lambda_0)v_0 + W_0 \cdot n_0 = 0
$$
입니다.

$\lambda_2 > 0$이라 합시다. $\lambda'(s) = 2\lambda_2s + o(s)$이므로 $s_0$을 줄이면 $\lambda$는 $[0, s_0)$에서 순증가하고 $(-s_0, 0]$에서 순감소합니다. 그래서 $\lambda_0$보다 조금 큰 $\lambda$마다 $\lambda(s) = \lambda$인 $s$가 양수에서 하나, 음수에서 하나 있고, $\lambda \le \lambda_0$이면 $s \ne 0$인 것이 없습니다. $\lambda - \lambda_0 = \lambda_2s^2(1 + o(1))$을 $s$에 대해 풀면 진술의 식입니다. $\lambda_2 < 0$이면 부호가 바뀝니다.

$m = 1$이면 $B_0 = q^2$이고 $W_0 = v_0 = 1$입니다. $y_0 = -Q_1/(2q^2)$, $y_2 = Q_1/(6q^2)$이므로 $2Q_1y_0 + Q_1y_2 = -5Q_1^2/(6q^2)$입니다.

**(5) 양 끝이 $0$인 경우.** 코사인을 $S(x) = \sin qx$로 바꿉니다. $z(0) = 0$인 해에 대해서는 사인 계수 $\int_0^\ell z\sin(j\pi x/\ell)\,dx$($j \ge 1$)를 쓰고, 주기 $2\ell$인 기함수로 넓혀 같은 결론을 얻습니다. (T)의 왼쪽은 부분적분의 경계의 항 $-z(\ell) \cdot W_0\,S'(\ell)$, 곧 $-(-1)^Nq\,W_0 \cdot M(\lambda)v$로 바뀌고 여전히 $M(\lambda)v$의 $0$이 아닌 배수입니다. $w'(0) = sq(v_0 + \zeta)$이면 $s \to 0$일 때 $\omega \to v_0S$입니다. 나머지는 그대로이므로 (2)와 (3)이 나옵니다.

(i) (S)를 $s$로 나눈 식에는 $\int_0^\ell S^3$이 나옵니다. 이것은 $N$이 홀수이면 $4/(3q) = 4\ell/(3N\pi)$이고 짝수이면 $0$입니다. $\int_0^\ell S^2 = \ell/2$로 나누면 진술의 식입니다. 여기에는 둘째 도함수까지만 쓰므로 $k \ge 2$로 충분합니다.

(ii) $Q = 0$이면 (i)에서 $\lambda'(0) = 0$이고 $Q_{\lambda(s)} = O(s^2)$이므로, (S)를 $s^2$으로 나눈 식에서 이차항은 사라지고 $\int_0^\ell S^4 = \frac{3\ell}{8}$만 남습니다. 해의 수는 (4)와 같은 논증입니다.

**(6) 확산 행렬이 있는 경우.** $\mathcal{D}^{-1}$의 성분은 크라메르 공식에 의해 $k$번 연속미분가능하므로 $G = \mathcal{D}^{-1}\mathcal{G}$도 그렇습니다. 모든 수 $\rho$에서 $B_0 - \rho I = \mathcal{D}_0^{-1}(A_0 - \rho\mathcal{D}_0)$이므로 핵이 같고 $W_0 = \mathcal{D}_0^{\mathsf{T}}\hat{W}$로 잡을 수 있습니다. 이때 $W_0^{\mathsf{T}}Q = \hat{W}^{\mathsf{T}}\hat{Q}$, $W_0^{\mathsf{T}}\mathcal{C} = \hat{W}^{\mathsf{T}}\hat{\mathcal{C}}$이고, $y_0$, $y_2$의 방정식은 양변에 $\mathcal{D}_0$을 곱한 것입니다. 분모는 $A_0v_0 = q^2\mathcal{D}_0v_0$을 써서
$$
\begin{aligned}
&W_0 \cdot B'(\lambda_0)v_0 \\
&\ = \hat{W} \cdot \bigl(A'(\lambda_0) - \mathcal{D}'(\lambda_0)\mathcal{D}_0^{-1}A_0\bigr)v_0 \\
&\ = \hat{W} \cdot \bigl(A'(\lambda_0) - q^2\mathcal{D}'(\lambda_0)\bigr)v_0
\end{aligned}
$$
입니다.

## 예시와 반례

:::example[세제곱으로 억눌리는 성장]
$w'' + \lambda(w - w^3) = 0$, $\ell = \pi$를 봅시다. $B(\lambda) = \lambda$이므로 양 끝의 미분계수가 $0$일 때 $\lambda_0 = N^2$($N \ge 1$)에서 (2)의 가정이 성립합니다. $B' = 1$, $Q = 0$, $\mathcal{C}$의 계수는 $C_1 = -N^2$이므로 (4)에서
$$
\lambda_2 = \frac{3N^2}{4}
$$
입니다. 해는 $\lambda > N^2$인 쪽으로 갈라지고 진폭은 $s \approx \pm\frac{2}{N}\sqrt{(\lambda - N^2)/3}$입니다. 양 끝의 값이 $0$일 때도 (5)의 (ii)가 같은 $\lambda_2$를 줍니다.

경계값 문제를 직접 수치로 풀어 견주면, $N = 1$이고 $s = 0.01$일 때 $(\lambda - 1)/s^2 \approx 0.7500$, $N = 2$일 때 $(\lambda - 4)/s^2 \approx 3.004$입니다. $\lambda = 0$에서는 $j = 0$의 행렬이 가역이 아니지만, 이때는 $N \ge 1$이라는 가정이 깨지므로 (2)를 쓸 수 없습니다.
:::

:::example[로지스틱 반응항과 길이 함수]
$w'' + \lambda(w - w^2) = 0$, $w(0) = w(\pi) = 0$입니다. $\lambda_0 = 1$, $N = 1$에서 $Q_1 = -1$이므로 (5)의 (i)에 의해
$$
\lambda'(0) = \frac{8}{3\pi} \approx 0.849
$$
입니다. $\lambda'(0) \ne 0$이므로 $\lambda = 1$의 양쪽에 작은 해가 하나씩 있습니다. $\lambda > 1$이면 $s > 0$인 양의 해이고, $\lambda < 1$이면 $s < 0$인 음의 해입니다.

양의 해는 [[time-map-for-steady-states|길이 함수]]로도 셀 수 있습니다. 그 항목의 (6)에 의해 최댓값이 $M$인 해는 $\sqrt{\lambda} = \Lambda(M)/\pi$일 때 있고, $\Lambda(0.01) \approx 3.15501$에서 $\lambda \approx 1.00856$입니다. $(\lambda - 1)/M \approx 0.856$으로 위의 값과 맞습니다.
:::

:::example[삼차항은 억누르는데 뒤로 갈라지는 연립방정식]
$\ell = \pi$이고 양 끝의 미분계수가 $0$인
$$
\begin{gathered}
w_1'' + \lambda w_1 - w_2 + w_1^2 - w_1^3 = 0, \\
w_2'' + 6w_1 - w_2 = 0
\end{gathered}
$$
을 봅시다. $\det(B(\lambda) - j^2I) = (\lambda - j^2)(-1 - j^2) + 6$이 $j = 1$에서 $0$이 되는 것은 $\lambda_0 = 4$일 때이고, 그때 다른 $j$에서는 $j^4 - 3j^2 + 2 = (j^2 - 1)(j^2 - 2) \ne 0$입니다.
$$
\begin{gathered}
B_0 - I = \begin{pmatrix} 3 & -1 \\ 6 & -2 \end{pmatrix}, \\
v_0 = (1, 3), \quad W_0 = (2, -1)
\end{gathered}
$$
이고 $W_0 \cdot B'(4)v_0 = 2$입니다. $Q(a, b) = (a_1b_1, 0)$이므로 두 연립방정식
$$
\begin{gathered}
\begin{pmatrix} 4 & -1 \\ 6 & -1 \end{pmatrix}y_0 = \begin{pmatrix} -\frac{1}{2} \\ 0 \end{pmatrix}, \\
\begin{pmatrix} 0 & -1 \\ 6 & -5 \end{pmatrix}y_2 = \begin{pmatrix} -\frac{1}{2} \\ 0 \end{pmatrix}
\end{gathered}
$$
을 풀면 $y_0 = (\frac{1}{4}, \frac{3}{2})$, $y_2 = (\frac{5}{12}, \frac{1}{2})$입니다. $n_0$의 첫째 성분은 $2 \cdot \frac{1}{4} + \frac{5}{12} - \frac{3}{4} = \frac{1}{6}$이고 둘째 성분은 $0$이므로
$$
\lambda_2 = -\frac{2 \cdot \frac{1}{6}}{2} = -\frac{1}{6}
$$
입니다.

이차항을 빼고 삼차항만 보면 $+\frac{3}{4}$입니다. 이차항이 만든 상수와 두 배 진동수의 성분이 방향을 뒤집었습니다. 경계값 문제를 수치로 풀면 $s = \pm 0.01$에서 $(\lambda - 4)/s^2$의 평균이 약 $-0.1665$입니다.
:::

:::counterexample[매개변수가 문턱을 넘지 않고 닿기만 할 때]
$w'' + (1 + \lambda^2)w + w^3 = 0$, $w'(0) = w'(\pi) = 0$, $\lambda_0 = 0$을 봅시다. $B_0 = 1$이므로 $N = 1$에서 핵은 일차원이지만 $B'(0) = 0$이라 (나)가 깨집니다.

$\mu = 1 + \lambda^2$을 매개변수로 삼으면 (4)에서 $\mu_2 = -\frac{3}{4}$이므로, 작은 해 $w \ne 0$은 $\mu < 1$일 때에만 있습니다. $1 + \lambda^2 \ge 1$이므로 처음 문제에는 $(0, 0)$ 가까이에 $w \ne 0$인 해가 없습니다. 핵이 생긴다는 (3)의 조건은 필요조건일 뿐입니다.
:::

:::counterexample[λ(s) 는 우함수가 아닐 수 있다]
$\lambda'(0) = 0$이라고 해서 $\lambda(-s) = \lambda(s)$인 것은 아닙니다. 위의 예시의 연립방정식에서 $s = 0.01$과 $s = -0.01$일 때의 $(\lambda - 4)/s^2$은 약 $-0.164$와 $-0.169$로 다릅니다.

$N$이 홀수이면 해 $w(x)$를 뒤집은 $w(\ell - x)$도 같은 $\lambda$에서 해이고, 첫째 근사로는 $s$의 부호가 바뀐 것입니다. 그러나 $s$는 왼쪽 끝의 값 $w(0)$으로 잰 진폭이고, 뒤집은 해의 왼쪽 끝의 값은 $w(\ell)$입니다. 이차항이 있으면 $w(\ell)$과 $-w(0)$은 $s^2$의 크기만큼 다를 수 있으므로 두 해의 $s$가 꼭 반대 부호의 같은 크기는 아닙니다.
:::

## 확인 질문

:::check[w″ + λw + w² = 0 이 양 끝의 미분계수가 0 이고 길이가 π 일 때, λ = 1 에서 어느 쪽으로 갈라집니까?]
$Q_1 = 1$, $C_1 = 0$, $q = 1$, $B' = 1$이므로 $\lambda_2 = \frac{5}{6} > 0$입니다. $\lambda > 1$인 쪽으로 갈라집니다. $w^2$을 $-w^2$으로 바꾸어도 $Q_1^2$은 같으므로 방향이 같습니다. $w$를 $-w$로 바꾸면 두 방정식이 서로 바뀐다는 것과 맞습니다.
:::

:::check[λ 가 바뀌는 동안 B(λ) − (jπ/ℓ)²I 가 j = 1 과 j = 2 에서 동시에 가역이 아니게 되면 무엇이 달라집니까?]
(가)가 깨져 (2)와 (4)를 쓸 수 없습니다. 쏘기 사상의 핵이 이차원 이상이 되어, $\lambda$ 하나를 미지수로 더해도 방정식의 수를 채우지 못합니다. (1)은 그대로 성립하므로 문제는 여전히 유한 차원의 방정식 $H(\xi, \lambda) = 0$이지만, 해의 모양은 두 코사인의 섞임으로 따로 살펴보아야 합니다.
:::
