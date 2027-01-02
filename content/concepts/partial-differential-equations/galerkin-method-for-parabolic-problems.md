---
title: 포물형 문제의 갤러킨 방법
title_en: The Galerkin Method for Parabolic Problems
aliases: [반이산 갤러킨 근사, 선의 방법, 질량 행렬과 강성 행렬, 공간만 이산화하기, method of lines, semidiscrete Galerkin approximation, mass matrix, stiffness matrix]
kind: method
field: partial-differential-equations
msc: ["65M60", "35K90", "65M20"]
level: grad
summary: "포물형 문제의 공간을 유한차원 부분공간으로 줄여 시각에 대한 연립 상미분방정식으로 바꾸어 푸는 방법이다. 질량 행렬과 강성 행렬을 세우는 절차, 정상 문제의 갤러킨 사영으로 나눈 오차 어림, 부분공간이 전체를 채울 때의 수렴을 담고, 언제 통하지 않는지도 적는다."
requires: [weak-solution-of-a-parabolic-problem, existence-of-weak-parabolic-solutions, hilbert-space-valued-functions-of-time, galerkin-method-and-cea-lemma, eigenvalues-of-a-compactly-embedded-form, lax-milgram-theorem, orthogonal-decomposition-of-a-hilbert-space, norms-on-finite-dimensional-spaces, positive-definite-matrix, linear-system-existence-and-uniqueness, cauchy-schwarz-inequality, dense-subset, basis, classical-and-weak-solutions, min-max-and-domain-monotonicity]
sources:
  - ref: clason-finite-element-methods
    loc: "12.1 Time stepping methods, Method of lines (p.102), Rothe's method (pp.102–103)"
    checked: original
    note: "출처는 공간을 유한요소로 먼저 이산화해 질량 행렬과 강성 행렬의 상미분방정식을 얻는 것과, 시각을 먼저 이산화하는 것을 견준다. 초깃값은 𝐋² 사영으로 잡는다. 이 항목의 절차는 앞의 것을 일반의 부분공간에서 적은 것이고, (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V$, $H$, $a$, $H_0$, $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$와 약해는 [[weak-solution-of-a-parabolic-problem|포물형 문제의 약해]]의 것이고, $C([0, T]; H)$와 $C^1([0, T]; V)$는 [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 것이다. $T > 0$, $f \in H_0$, $F \in C([0, T]; H)$이고 $u$는 자료 $f$, $F$의 약해이다.

**쓸 수 있는 때.** 공간 부분이 대칭이고 강압적인 형식 $a$로 적히는 포물형 문제이면 된다. 영역의 모양과 계수에 상관없고, 고유벡터를 몰라도 된다. 필요한 것은 $V$의 원소를 잘 어림하는 유한차원 부분공간이다.

**절차.**

1. (부분공간) $V$의 유한차원 부분공간 $V_m \ne \{0\}$과 그 [[basis|기저]] $b_1, \dots, b_N$을 정한다.
2. (행렬) $N \times N$ 행렬 $M$, $K$와 벡터 $y(t)$의 성분을
   $$
   \begin{gathered}
   M_{ij} = \langle b_i, b_j \rangle, \quad K_{ij} = a(b_i, b_j), \\
   y_i(t) = \langle b_i, F(t) \rangle
   \end{gathered}
   $$
   로 계산한다. $M$을 **질량 행렬**, $K$를 **강성 행렬**이라 한다.
3. (초깃값) $f$를 어림하는 $g_m = \sum_{j=1}^{N}x_j^0b_j \in V_m$을 정한다. $H$의 내적으로 $f$를 $V_m$에 사영한 것을 쓰면 $x^0$은 $(Mx^0)_i = \langle b_i, f \rangle$의 해이다.
4. (상미분방정식) $[0, T]$에서
   $$
   \begin{gathered}
   Mx' + Kx = y(t), \\
   x(0) = x^0
   \end{gathered}
   $$
   를 풀고 $u_m(t) = \sum_{j=1}^{N}x_j(t)b_j$로 둔다. $M^{-1}K$의 고윳값과 고유벡터로 정확히 풀거나, 시각도 나누어 수치로 푼다.
5. (오차) 아래 (2)로 오차를 정상 문제의 오차에서 읽는다.

**반이산 갤러킨 근사.** 연속미분가능한 $u_m : [0, T] \to V_m$이 모든 $v \in V_m$과 $t \in [0, T]$에서
$$
\begin{gathered}
\langle v, u_m'(t) \rangle + a(v, u_m(t)) = \langle v, F(t) \rangle, \\
u_m(0) = g_m
\end{gathered}
$$
을 만족할 때 이것을 초깃값 $g_m \in V_m$의 **반이산 갤러킨 근사**라 한다. 절차의 4는 이것을 좌표로 적은 것이다. $w \in V$에 대하여, 모든 $v \in V_m$에서 $a(v, w - R_mw) = 0$인 하나뿐인 $R_mw \in V_m$을 $w$의 **형식 $a$의 사영**이라 한다. 이것은 $w$를 해로 갖는 정상 문제의 [[galerkin-method-and-cea-lemma|갤러킨 근사]]이다.

다음이 성립한다.

1. (존재와 안정성) $g_m \in V_m$마다 반이산 갤러킨 근사 $u_m$이 정확히 하나 있고, 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   \lVert u_m(t) \rVert &\le \lVert u_m(0) \rVert \\
   &\quad + \int_0^t \lVert F(s) \rVert\,ds
   \end{aligned}
   $$
   이다.
2. (오차) $u \in C^1([0, T]; V)$이면 $f \in V$이고 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   &\lVert u_m(t) - u(t) \rVert \\
   &\quad \le \lVert u_m(0) - R_mf \rVert \\
   &\qquad + \lVert u(t) - R_mu(t) \rVert \\
   &\qquad + \int_0^t \lVert u'(s) - R_mu'(s) \rVert\,ds
   \end{aligned}
   $$
   이다.
3. (수렴) $(V_m)_{m \in \mathbb{N}}$이 $V$의 $\{0\}$이 아닌 유한차원 부분공간의 수열이고 $V_m \subseteq V_{m+1}$이며 합집합이 $V$에서 [[dense-subset|조밀]]하다고 하자. $u_m(0) = \operatorname{proj}_{V_m}f$가 $H$의 내적으로 한 직교사영이면, $C([0, T]; H)$에서 $u_m \to u$이다. $f$와 $F$에 더 둘 가정은 없다.
4. (고유벡터를 쓰면) $m \in I$이고 $V_m$이 $e_1, \dots, e_m$의 생성이며 $u_m(0) = \operatorname{proj}_{V_m}f$이면 $u_m(t) = \sum_{k=1}^{m}\langle u(t), e_k \rangle e_k$이다.

**안 되는 때.**

- 부분공간의 합집합이 $V$에서 조밀하지 않으면 근사는 $u$가 아닌 것으로 수렴할 수 있다.
- $u_m$은 $u$의 부호나 최댓값을 물려받지 않을 수 있다. 최대 원리가 필요한 문제에서는 부분공간을 따로 골라야 한다.
- 한 방향으로 실어 나르는 항(대류)이 퍼지는 항보다 훨씬 크면 형식이 대칭이 아니어서 이 항목의 진술을 그대로 쓸 수 없고, 공간을 충분히 잘게 나누지 않으면 근사가 진동한다.
:::

:::english
$V$, $H$, $a$, $H_0$, $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$ and weak solutions are as in the entry on weak solutions of a parabolic problem, and $C([0, T]; H)$ and $C^1([0, T]; V)$ are as in the entry on Hilbert-space-valued functions of time. Let $T > 0$, $f \in H_0$, $F \in C([0, T]; H)$, and let $u$ be the weak solution for the data $f$, $F$.

**When it applies.** It applies to any parabolic problem whose space part is given by a symmetric coercive form $a$, whatever the shape of the domain and the coefficients, and without knowing the eigenvectors. What is needed is a finite-dimensional subspace that approximates the elements of $V$ well.

**Procedure.**

1. (Subspace) Choose a finite-dimensional subspace $V_m \ne \{0\}$ of $V$ and a basis $b_1, \dots, b_N$ of it.
2. (Matrices) Compute the $N \times N$ matrices $M$, $K$ and the vector $y(t)$ with entries
   $$
   \begin{gathered}
   M_{ij} = \langle b_i, b_j \rangle, \quad K_{ij} = a(b_i, b_j), \\
   y_i(t) = \langle b_i, F(t) \rangle .
   \end{gathered}
   $$
   $M$ is the **mass matrix** and $K$ the **stiffness matrix**.
3. (Initial value) Choose $g_m = \sum_{j=1}^{N}x_j^0b_j \in V_m$ approximating $f$. For the projection of $f$ to $V_m$ in the inner product of $H$, $x^0$ is the solution of $(Mx^0)_i = \langle b_i, f \rangle$.
4. (Ordinary differential equations) Solve
   $$
   \begin{gathered}
   Mx' + Kx = y(t), \\
   x(0) = x^0
   \end{gathered}
   $$
   on $[0, T]$ and put $u_m(t) = \sum_{j=1}^{N}x_j(t)b_j$. Solve exactly with the eigenvalues and eigenvectors of $M^{-1}K$, or numerically after dividing time as well.
5. (Error) Read the error off from errors of stationary problems by (2) below.

**Semidiscrete Galerkin approximation.** A continuously differentiable $u_m : [0, T] \to V_m$ with
$$
\begin{gathered}
\langle v, u_m'(t) \rangle + a(v, u_m(t)) = \langle v, F(t) \rangle, \\
u_m(0) = g_m
\end{gathered}
$$
for all $v \in V_m$ and $t \in [0, T]$ is the **semidiscrete Galerkin approximation** with initial value $g_m \in V_m$. Step 4 is this condition in coordinates. For $w \in V$ let $R_mw \in V_m$ be the only element with $a(v, w - R_mw) = 0$ for all $v \in V_m$; it is the **projection of $w$ with respect to the form $a$**, and it is the Galerkin approximation of the stationary problem with solution $w$.

The following hold.

1. (Existence and stability) For each $g_m \in V_m$ there is exactly one semidiscrete Galerkin approximation $u_m$, and for all $t \in [0, T]$
   $$
   \begin{aligned}
   \lVert u_m(t) \rVert &\le \lVert u_m(0) \rVert \\
   &\quad + \int_0^t \lVert F(s) \rVert\,ds .
   \end{aligned}
   $$
2. (Error) If $u \in C^1([0, T]; V)$, then $f \in V$ and for all $t \in [0, T]$
   $$
   \begin{aligned}
   &\lVert u_m(t) - u(t) \rVert \\
   &\quad \le \lVert u_m(0) - R_mf \rVert \\
   &\qquad + \lVert u(t) - R_mu(t) \rVert \\
   &\qquad + \int_0^t \lVert u'(s) - R_mu'(s) \rVert\,ds .
   \end{aligned}
   $$
3. (Convergence) Let $(V_m)_{m \in \mathbb{N}}$ be a sequence of finite-dimensional subspaces of $V$, none of them $\{0\}$, with $V_m \subseteq V_{m+1}$ and with union dense in $V$. If $u_m(0) = \operatorname{proj}_{V_m}f$ is the orthogonal projection in the inner product of $H$, then $u_m \to u$ in $C([0, T]; H)$. Nothing more is assumed about $f$ and $F$.
4. (With eigenvectors) If $m \in I$, $V_m$ is the span of $e_1, \dots, e_m$ and $u_m(0) = \operatorname{proj}_{V_m}f$, then $u_m(t) = \sum_{k=1}^{m}\langle u(t), e_k \rangle e_k$.

**When it fails.**

- If the union of the subspaces is not dense in $V$, the approximations can converge to something other than $u$.
- $u_m$ need not inherit the sign or the maximum of $u$. Where a maximum principle is needed, the subspaces must be chosen for that purpose.
- If a transport term (convection) is much larger than the diffusion term, the form is not symmetric, so the statements of this entry do not apply as they stand, and the approximations oscillate unless space is divided finely enough.
:::

## 직관

포물형 문제는 무한차원 공간에서 움직이는 점의 상미분방정식입니다. 점이 움직일 수 있는 곳을 유한차원 부분공간 $V_m$으로 줄이면 진짜 연립 상미분방정식이 됩니다. 속도를 $V_m$ 안에서 잴 수 있는 만큼만, 곧 $V_m$의 벡터로 시험해서 방정식과 맞춥니다.

시험하는 벡터들이 서로 직교하지 않으므로 $x'$ 앞에 단위행렬이 아닌 $M$이 붙습니다. 진동하는 물체의 방정식 $Mx'' + Kx = 0$에서 질량과 용수철의 세기가 놓이는 자리의 행렬이어서 질량 행렬, 강성 행렬이라 부릅니다. 고유벡터로 부분공간을 만들면 $M$은 단위행렬, $K$는 대각행렬이 되고 (4)에서 보듯 급수 풀이를 자른 것이 됩니다. 갤러킨 방법은 고유벡터를 모르는 문제로 급수 풀이를 넓힌 것입니다.

(2)는 오차를 두 걸음으로 잽니다. $u(t)$에서 $R_mu(t)$까지는 시각을 멈춘 정상 문제의 오차이고, 얼마나 작은지는 [[galerkin-method-and-cea-lemma|갤러킨 방법과 세아의 보조정리]]로 압니다. $R_mu(t)$와 $u_m(t)$는 둘 다 $V_m$ 안에 있고, 그 차이를 움직이는 힘은 $R_m$이 $u'$을 놓친 만큼뿐입니다. $H$의 사영이 아니라 형식 $a$의 사영을 가운데에 두는 까닭은 $a$가 들어간 항이 통째로 지워지기 때문입니다.

## 왜 올바른가

**$R_m$의 확인.** $w \in V$이면 $a(\cdot, w)$는 $V$ 위의 유계 범함수이고 $w$는 그 범함수에 대한 정상 문제의 해입니다. 갤러킨 방법과 세아의 보조정리의 (1)에 의해 $R_mw$는 정확히 하나 있습니다. 하나뿐이므로 $R_m : V \to V_m$은 선형입니다. 그 (3)의 (ii)에서 $a(R_mw, R_mw) \le a(w, w)$이므로 $R_m$은 $V$에서 유계입니다.

**안정성의 부등식.** $\theta : [0, T] \to V_m$이 연속미분가능하고 $G \in C([0, T]; H)$이며 모든 $v \in V_m$에서
$$
\langle v, \theta' \rangle + a(v, \theta) = \langle v, G \rangle
$$
이면
$$
\lVert \theta(t) \rVert \le \lVert \theta(0) \rVert + \int_0^t \lVert G(s) \rVert\,ds
$$
입니다. 이것을 (안정)이라 합시다. $v = \theta(t)$를 넣으면 $a(\theta, \theta) \ge 0$이므로 $\langle \theta, \theta' \rangle \le \lVert \theta \rVert\lVert G \rVert$입니다. $\varepsilon > 0$이고 $q = (\lVert \theta \rVert^2 + \varepsilon)^{1/2}$이면 시각의 힐베르트 공간 값 함수의 (2)의 (i)에 의해
$$
q' = \frac{\langle \theta, \theta' \rangle}{q} \le \frac{\lVert \theta \rVert}{q}\lVert G \rVert \le \lVert G \rVert
$$
이므로 $q(t) \le q(0) + \int_0^t \lVert G \rVert$입니다. $\varepsilon \to 0$으로 보내면 됩니다. $\varepsilon$은 $\theta = 0$인 시각에 $\lVert \theta \rVert$가 미분되지 않을 수 있어서 넣은 것입니다.

**1의 확인.** 유한차원 공간 $V_m$에서는 $H$의 노름과 $V$의 노름이 서로 상수배로 누르므로([[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]) 연속미분가능의 뜻이 어느 노름으로나 같고, 좌표 $x_j$가 연속미분가능하다는 것과도 같습니다. 방정식은 $v$에 대하여 선형이므로 $v = b_i$에서만 확인하면 되고, 그것이 $Mx' + Kx = y$입니다. $M$은 $V_m$에 $H$의 내적을 준 공간의, $K$는 내적 $a$를 준 공간의 그람 행렬이므로 [[positive-definite-matrix|양의 정부호 행렬]]의 (8)의 (i)과 (6)의 (i)에 의해 양의 정부호이고 $M$은 가역입니다. 따라서 방정식은 $x' = -M^{-1}Kx + M^{-1}y(t)$이고, [[linear-system-existence-and-uniqueness|선형 연립 방정식의 해]]의 (2)의 (i)에 의해 $[0, T]$에서 초깃값마다 해가 정확히 하나 있습니다. 어림은 $\theta = u_m$, $G = F$인 (안정)입니다.

**2의 확인.** $u \in C^1([0, T]; V)$이면 $f = u(0) \in V$입니다. $V$의 수렴은 $H$의 수렴을 주므로 $u \in C^1([0, T]; H)$이고 도함수도 같습니다. 약해의 조건에서 모든 $v \in V$와 $0 < t \le T$에서 $\langle v, u' \rangle + a(v, u) = \langle v, F \rangle$이고, 모든 항이 $[0, T]$에서 연속이므로 $t = 0$에서도 성립합니다. $R_m$은 유계인 선형사상이므로 $R_mu \in C^1([0, T]; V)$이고 $(R_mu)' = R_mu'$입니다.

$\theta = R_mu - u_m$이라 합시다. $v \in V_m$이면 $a(v, R_mu) = a(v, u)$이므로
$$
\begin{aligned}
&\langle v, \theta' \rangle + a(v, \theta) \\
&\quad = \langle v, R_mu' \rangle + a(v, u) - \langle v, F \rangle \\
&\quad = -\langle v, u' - R_mu' \rangle
\end{aligned}
$$
입니다. (안정)에 의해 $\lVert \theta(t) \rVert \le \lVert R_mf - u_m(0) \rVert + \int_0^t \lVert u' - R_mu' \rVert$이고, $u_m - u = -\theta - (u - R_mu)$에 삼각부등식을 쓰면 됩니다.

**3의 확인.** $N \in I$를 잡아 자료를 처음 $N$개의 고유벡터로 자릅니다.
$$
\begin{gathered}
f^N = \sum_{k \le N}f_ke_k, \quad F^N(t) = \sum_{k \le N}F_k(t)e_k, \\
\eta_N = \lVert f - f^N \rVert \\
\quad + T\sup_{0 \le t \le T}\lVert \operatorname{proj}_{H_0}F(t) - F^N(t) \rVert
\end{gathered}
$$
$f \in H_0$과 시각의 힐베르트 공간 값 함수의 (3)에 의해 $I = \mathbb{N}$이면 $\eta_N \to 0$이고, $I = \{1, \dots, d\}$이면 $\eta_d = 0$입니다. 자료 $f^N$, $F^N$의 약해를 $u^N$, 이 자료와 초깃값 $\operatorname{proj}_{V_m}f^N$의 반이산 갤러킨 근사를 $u_m^N$이라 하고, 셋으로 나눕니다.

- *$u - u^N$.* $u$는 열원 $\operatorname{proj}_{H_0}F$의 약해이기도 하므로(포물형 문제의 약해의 (4)) [[existence-of-weak-parabolic-solutions|약해의 존재와 에너지 어림]]의 (3)에 의해 $\lVert u(t) - u^N(t) \rVert \le \eta_N$입니다.
- *$u_m - u_m^N$.* $v \in V_m \subseteq H_0$이면 $\langle v, F - F^N \rangle = \langle v, \operatorname{proj}_{H_0}F - F^N \rangle$이므로 (안정)에 의해 $\lVert u_m(t) - u_m^N(t) \rVert \le \lVert \operatorname{proj}_{V_m}(f - f^N) \rVert + \eta_N - \lVert f - f^N \rVert \le \eta_N$입니다.
- *$u_m^N - u^N$.* $c_k(t) = \langle u(t), e_k \rangle$이면 $u^N = \sum_{k \le N}c_ke_k$이고, $c_k' = -\lambda_kc_k + F_k$는 $[0, T]$에서 연속이므로 $u^N \in C^1([0, T]; V)$입니다. 그래서 (2)를 쓸 수 있습니다. $R_mf^N \in V_m$이므로
  $$
  \begin{aligned}
  &\lVert \operatorname{proj}_{V_m}f^N - R_mf^N \rVert \\
  &\quad = \lVert \operatorname{proj}_{V_m}(f^N - R_mf^N) \rVert \\
  &\quad \le \lVert f^N - R_mf^N \rVert
  \end{aligned}
  $$
  이고, $f^N$, $u^N(t)$, $(u^N)'(t)$는 모두 $e_1, \dots, e_N$의 일차결합이며 그 계수는 $m$과 $t$에 상관없는 수 $C_N$ 이하입니다. 따라서
  $$
  \begin{aligned}
  &\lVert u_m^N(t) - u^N(t) \rVert \\
  &\quad \le (2 + T)\,C_N\sum_{k \le N}\lVert e_k - R_me_k \rVert
  \end{aligned}
  $$
  입니다.

갤러킨 방법과 세아의 보조정리의 (4)에 의해 $k$마다 $m \to \infty$일 때 $R_me_k \to e_k$가 $V$에서, 따라서 $H$에서 성립합니다. 양수 $\varepsilon$이 주어지면 $2\eta_N < \varepsilon$인 $N$을 먼저 정하고, 그 $N$에서 마지막 식의 오른쪽이 $\varepsilon$보다 작아지게 $m$을 키웁니다. 그러면 모든 $t \in [0, T]$에서 $\lVert u_m(t) - u(t) \rVert < 2\varepsilon$입니다.

**4의 확인.** $w(t) = \sum_{k \le m}c_k(t)e_k$로 두면 $w$는 $V_m$의 값을 갖고 연속미분가능합니다. $1 \le i \le m$에서 $\langle e_i, w' \rangle + a(e_i, w) = c_i' + \lambda_ic_i = F_i = \langle e_i, F \rangle$이고 $w(0) = \sum_{k \le m}f_ke_k = \operatorname{proj}_{V_m}f$이므로 (1)의 유일성에 의해 $w = u_m$입니다.

## 예시와 반례

:::example[다항식 두 개로 푸는 막대의 냉각]
양 끝의 온도가 $0$이고 처음 온도가 어디서나 $1$인 막대 $\Omega = (0, 1)$을 풉니다. $V = \mathbf{H}^1_0(\Omega)$, $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$, $F = 0$, $f = J_\Omega1$입니다.

*1. 부분공간.* 끝점에서 $0$인 다항식 $b_1 = x(1 - x)$와 $b_2 = x^2(1 - x)^2$이 주는 원소로 $V_2$를 만듭니다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 둘은 $V$의 원소입니다. 가운데에 대하여 대칭인 문제이므로 대칭인 함수만 골랐습니다.

*2. 행렬.* $b_1' = 1 - 2x$, $b_2' = 2b_1b_1'$을 써서 적분하면
$$
\begin{gathered}
M = \begin{pmatrix} \frac{1}{30} & \frac{1}{140} \\[2pt] \frac{1}{140} & \frac{1}{630} \end{pmatrix}, \\
K = \begin{pmatrix} \frac{1}{3} & \frac{1}{15} \\[2pt] \frac{1}{15} & \frac{2}{105} \end{pmatrix}, \quad y = 0
\end{gathered}
$$
입니다.

*3. 초깃값.* $\langle b_1, f \rangle = \frac{1}{6}$, $\langle b_2, f \rangle = \frac{1}{30}$이고 $Mx^0 = (\frac{1}{6}, \frac{1}{30})$을 풀면 $x^0 = (14, -42)$입니다.

*4. 상미분방정식.*
$$
M^{-1}K = \begin{pmatrix} 28 & -16 \\ -84 & 84 \end{pmatrix}
$$
의 고윳값은 $\mu^2 - 112\mu + 1008 = 0$의 근 $\mu_1 = 56 - 4\sqrt{133} = 9.8697$과 $\mu_2 = 56 + 4\sqrt{133} = 102.13$입니다. 고유벡터의 둘째 성분은 첫째 성분의 $\frac{28 - \mu}{16}$배이므로 초깃값을 나누면
$$
\begin{aligned}
x_1(t) &= 3.9651\,e^{-\mu_1t} \\
&\quad + 10.0349\,e^{-\mu_2t}, \\
x_2(t) &= 4.4930\,e^{-\mu_1t} \\
&\quad - 46.4930\,e^{-\mu_2t}
\end{aligned}
$$
입니다. 가운데의 온도는 $u_2(\frac{1}{2}, t) = \frac{1}{4}x_1(t) + \frac{1}{16}x_2(t)$입니다.

*5. 견주기.* 정확한 값은 급수 $\sum_{k\text{ 홀수}}\frac{4}{k\pi}e^{-k^2\pi^2t}\sin\frac{k\pi}{2}$입니다. 첫 줄은 $b_1$만 쓴 근사 $\frac{5}{4}e^{-10t}$입니다.

| $t$ | $0.01$ | $0.05$ | $0.1$ |
|---|---|---|---|
| $b_1$만 | $1.1310$ | $0.7582$ | $0.4598$ |
| $b_1$, $b_2$ | $1.0095$ | $0.7742$ | $0.4741$ |
| 정확한 값 | $0.9992$ | $0.7723$ | $0.4745$ |

함수 두 개로 $t = 0.1$에서 상대 오차가 $0.1\%$보다 작습니다. 첫 고윳값 $\pi^2 = 9.8696$을 $9.8697$로 얻은 덕분입니다. $t = 0.01$에서는 근사가 처음 온도 $1$을 넘습니다. 진짜 온도는 $1$을 넘지 않으므로, 갤러킨 근사가 최대 원리를 물려받지 않는 예이기도 합니다.
:::

:::counterexample[채우지 못하는 부분공간]
$\Omega = (0, 1)$에서 위와 같은 꼴로 $x(1 - x)$의 거듭제곱 $b_1, b_1^2, \dots, b_1^m$만으로 $V_m$을 만들면, $m$을 아무리 키워도 $V_m$의 원소는 모두 가운데에 대하여 대칭입니다. $f$가 $\sin2\pi x$가 주는 원소이고 $F = 0$이면 $f$는 대칭인 원소와 직교하므로 $\operatorname{proj}_{V_m}f = 0$이고 $u_m = 0$입니다. 그러나 해는 $e^{-4\pi^2t}f$입니다. 계산은 탈 없이 끝나고 답만 틀립니다. 부분공간이 $V$를 채우는지는 미리 따져야 합니다.
:::

:::counterexample[대류가 클 때의 진동]
$(0, 1)$에서 $-\varepsilon w'' + w' = 0$, $w(0) = 0$, $w(1) = 1$을 봅시다. $\partial_tu = \varepsilon\partial_x^2u - \partial_xu$의 정상 상태이고, 해는 $0$에서 $1$까지 늘어나기만 합니다. 간격이 $h$인 점에서 꺾이는 연속인 조각별 일차함수로 갤러킨 방법을 쓰면 나눈 점의 값 $z_i$는
$$
\begin{aligned}
&-\frac{\varepsilon}{h}(z_{i+1} - 2z_i + z_{i-1}) \\
&\quad + \frac{1}{2}(z_{i+1} - z_{i-1}) = 0
\end{aligned}
$$
을 만족하고, 이 식에서
$$
z_{i+1} - z_i = \frac{2\varepsilon + h}{2\varepsilon - h}\,(z_i - z_{i-1})
$$
입니다($h \ne 2\varepsilon$). $h > 2\varepsilon$이면 이웃한 차이의 부호가 번갈아 바뀌므로 값이 톱니처럼 오르내립니다. $h < 2\varepsilon$이 되게 잘게 나누면 사라집니다.
:::

## 확인 질문

:::check[초깃값의 사영을 바꾸면]
(2)의 조건에서 $u_m(0) = R_mf$로 잡으면 오차의 어림은 어떻게 됩니까? $f \in H_0$이지만 $f \notin V$이면 이렇게 잡을 수 있습니까?

---

첫 항이 $0$이 되어 $\lVert u - R_mu \rVert(t)$와 $\int_0^t \lVert u' - R_mu' \rVert$만 남습니다. $R_m$은 $V$의 원소에서만 정해지므로 $f \notin V$이면 쓸 수 없고, 그때는 $H$의 사영을 씁니다.
:::

:::check[질량 행렬이 단위행렬일 때]
$b_1, \dots, b_N$이 $H$에서 정규직교이면 $M$은 단위행렬입니다. 그러면 연립방정식이 성분마다 나뉩니까?

---

나뉘지 않을 수 있습니다. $K$가 대각행렬이 아니면 $x' + Kx = y$의 성분은 서로 섞입니다. $b_j = e_j$처럼 $a$에 대해서도 직교이면 $K$가 대각행렬이 되어 나뉩니다.
:::
