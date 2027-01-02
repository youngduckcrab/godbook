---
title: 헬름홀츠 방정식의 유한요소법
title_en: The Finite Element Method for the Helmholtz Equation
aliases: [헬름홀츠 방정식의 일차 유한요소, finite element method for the Helmholtz equation, h-FEM for the Helmholtz equation, quasi-optimality for the Helmholtz equation]
kind: method
field: numerical-analysis
msc: ["65N30", "65N15", "35J05"]
level: grad
summary: "헬름홀츠 방정식을 약한 꼴로 적어 조각마다 일차인 함수로 푼다. 구간의 나가는 문제와 정사각형의 디리클레 문제에서, 칸이 얼마나 작으면 답이 하나 있고 오차가 얼마인지를 파수가 드러나는 상수로 증명한다. 그 밖의 영역에서는 파수를 고정했을 때의 수렴만 증명한다."
requires: [galerkin-method-for-garding-forms, pollution-effect, helmholtz-equation-on-an-interval, interior-helmholtz-problem-and-resonance, exterior-problems-on-a-truncated-domain, finite-element-error-for-the-poisson-equation, linear-finite-elements-on-triangles, linear-finite-elements-on-an-interval, dirichlet-eigenvalues-of-a-bounded-open-set, complex-l2-and-sobolev-spaces, sobolev-functions-on-an-interval, sobolev-space-h1-zero, poincare-friedrichs-inequality, vanishing-boundary-values-criterion, approximation-on-smooth-domains, complex-valued-products-and-integration-by-parts, rank-nullity-over-a-field, distance-to-a-set, weak-derivative, cauchy-schwarz-inequality]
sources:
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "2.1절 정의 2.1과 정의 2.2, p.2; 식 (2.3)–(2.5), 2.1.1절, p.3; Remark 2.4와 Remark 2.5, p.4"
    checked: original
    note: "출처는 임피던스 경계 조건의 문제를 갤러킨 방법으로 푸는 연립방정식 (2.4)와 파수를 넣은 노름 (2.5)를 적는다. 일차 요소에서 hk² 이 충분히 작으면 준최적이라는 결과를 1차원은 Ihlenburg 와 Babuška, 2·3차원은 Melenk 의 것으로 인용하고, 상대 오차는 1차원에서 hk^{3/2} 을 작게 하면 눌린다고 적는다. 이 항목의 (1)의 (ii)는 1차원의 준최적성을 상수를 드러내어 적은 것이다. 진술의 상수와 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 반사율·상수·표의 값을 따로 계산해 맞추어 보았다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$k > 0$이다. 유계 열린집합 $\Omega$와 $v \in \mathbf{H}^1(\Omega; \mathbb{C})$에 대하여 $\lVert v \rVert_k^2 = \lVert \mathsf{D}v \rVert^2 + k^2\lVert v \rVert^2$으로 쓴다. 복소수값 공간은 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이고, **갤러킨 해**와 거리 $\operatorname{dist}$는 [[galerkin-method-for-garding-forms|고르딩 부등식과 갤러킨 방법]]의 것이다. 거리는 $\lVert \cdot \rVert_k$로 잰다.

**쓸 수 있는 때.** 유계인 영역에서 $-\operatorname{lap} u - k^2u = f$를 풀 때 쓴다. 영역이 격자에 맞지 않아도, 해가 네 번 미분가능하지 않아도 된다. 바깥 문제는 먼저 [[exterior-problems-on-a-truncated-domain|잘라 낸 영역의 문제]]로 바꾼다. 경계에서 값이 $0$인 문제에서는 $k^2$이 디리클레 고윳값이 아니어야 한다.

**절차.**

- 첫째, 방정식에 $\overline{v}$를 곱하고 부분적분하여 $a(u, v) = \ell(v)$의 꼴로 적는다. 나가는 조건 $\partial_\nu u = iku$는 $a$에 경계의 항 $-ik\int u\overline{v}$로 들어간다.
- 둘째, 영역을 칸으로 나눈다. 칸의 크기 $h$는 $kh$가 작아야 파동의 모양을 나타내고, $k^2h$가 작아야 (1)과 (2)의 보장을 얻는다. 디리클레 문제에서는 $k^2$과 고윳값의 거리도 본다.
- 셋째, 조각마다 일차인 함수의 공간에서 연립방정식을 세워 푼다. 행렬은 강성행렬에서 질량 행렬의 $k^2$배와 경계의 항을 뺀 것이다.
- 넷째, $h$를 반으로 줄여 다시 풀고 두 답을 견준다.

**안 되는 때.** $kh$만 작게 해 두고 $k$를 키우면 [[pollution-effect|오염 효과]]로 답이 틀린다. $k^2$이 디리클레 고윳값에 가까우면 필요한 $h$가 아주 작아진다. 칸이 거칠면 본래의 문제에 해가 하나 있어도 연립방정식은 풀리지 않을 수 있다((2)의 (ii)).

다음이 성립한다.

1. (**구간의 나가는 문제**) $f : [0, 1] \to \mathbb{C}$가 연속이고 $u$가 $-u'' - k^2u = f$, $u(0) = 0$, $u'(1) = iku(1)$의 하나뿐인 해라 하자([[helmholtz-equation-on-an-interval|구간의 헬름홀츠 방정식]]의 (4)). $0 = x_0 < \dots < x_N = 1$이고 칸의 길이 $x_j - x_{j-1}$ 가운데 가장 큰 것이 $h$이다. $V$는 $0$에서 값이 $0$인 $\mathbf{H}^1((0, 1); \mathbb{C})$의 원소 전체이고([[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)의 연속함수로 읽는다), $W_h$는 칸마다 일차식인 연속함수가 주는 $V$의 원소 전체이다. $v, w \in V$에 대하여
   $$
   \begin{aligned}
   &a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle - k^2\langle v, w \rangle \\
   &\quad - ik\,v(1)\overline{w(1)}
   \end{aligned}
   $$
   라 하자.
   - (i) 칸이 아무리 거칠어도, 모든 $w \in W_h$에서 $a(u_h, w) = \langle f, w \rangle$인 $u_h \in W_h$가 정확히 하나 있다.
   - (ii) $k(1 + k)h \le \frac{3}{4}$이면
     $$
     \begin{aligned}
     &\lVert u - u_h \rVert_k \le 4\operatorname{dist}(u, W_h), \\
     &\lVert u - u_h \rVert_k \le \tfrac{4}{3}(1 + k)h\,\lVert f \rVert, \\
     &\lVert u - u_h \rVert \le (1 + k)^2h^2\lVert f \rVert
     \end{aligned}
     $$
     이다.
2. (**정사각형의 디리클레 문제**) $Q = (0, 1)^2$이고 $k^2$이 $Q$의 디리클레 고윳값 $\lambda_j$가 아니라 하자. $d = \min_j|\lambda_j - k^2|$, $M = 1 + \frac{k^2}{d}$으로 둔다. $f \in \mathbf{L}^2(Q; \mathbb{C})$이고 $u \in \mathbf{H}^1_0(Q; \mathbb{C})$는 $-\operatorname{lap} u - k^2u = f$의 [[interior-helmholtz-problem-and-resonance|약한 해]]이다. $N$은 자연수, $h = \frac{1}{N}$이고 $W_h$는 간격 $h$의 격자 삼각형 분할([[linear-finite-elements-on-triangles|삼각형의 일차 유한요소]]의 (4))의 일차 유한요소 공간 $V_{\mathcal{T}}$의 복소화이다.
   - (i) $kMh \le \frac{4}{5}$이면 모든 $w \in W_h$에서 $\langle \mathsf{D}u_h, \mathsf{D}w \rangle - k^2\langle u_h, w \rangle = \langle f, w \rangle$인 $u_h \in W_h$가 정확히 하나 있고
     $$
     \begin{aligned}
     &\lVert u - u_h \rVert_k \le 2\operatorname{dist}(u, W_h), \\
     &\lVert u - u_h \rVert_k \le \tfrac{9}{8}Mh\,\lVert f \rVert, \\
     &\lVert u - u_h \rVert \le \tfrac{2}{3}M^2h^2\lVert f \rVert
     \end{aligned}
     $$
     이다.
   - (ii) (거친 칸에서는 풀리지 않을 수 있다) $k^2 = 32$는 $Q$의 디리클레 고윳값이 아니다. 그러나 $N = 2$이면 $W_h$는 모자 함수 하나 $\varphi$로 생성되고, $\langle f, \varphi \rangle \ne 0$인 $f$에서는 (i)의 $u_h$가 없다.
3. (**파수를 고정했을 때의 수렴**)
   - (i) $\Omega$가 평면의 공집합이 아닌 유계 열린집합이고 $k^2$이 $\Omega$의 디리클레 고윳값이 아니며, $(\mathcal{T}_m)$이 [[finite-element-error-for-the-poisson-equation|푸아송 방정식의 유한요소 오차]]의 (5)의 가정을 만족하는 삼각형 분할의 열이라 하자. $f \in \mathbf{L}^2(\Omega; \mathbb{C})$이고 $u$가 약한 해이면, 어떤 번호부터는 $V_{\mathcal{T}_m}$의 복소화에서 갤러킨 해 $u_m$이 정확히 하나 있고 $\lVert u - u_m \rVert_k \to 0$이다.
   - (ii) (바깥 문제) 공간의 차원이 $3$이고 $V_R$, $a_R$, $F$, $u$가 잘라 낸 영역의 문제의 (2)의 것이라 하자. $(W_m)$이 $V_R$의 유한차원 부분공간의 열이고 모든 $v \in V_R$에서 $\operatorname{dist}(v, W_m) \to 0$이면, 어떤 번호부터는 모든 $w \in W_m$에서 $a_R(u_m, w) = F(w)$인 $u_m \in W_m$이 정확히 하나 있고 $\lVert u - u_m \rVert_k \to 0$이다.

(3)은 어느 번호부터인지, 얼마나 빨리 줄어드는지, 그것이 $k$에 어떻게 따르는지를 말하지 않는다.
:::

:::english
Let $k > 0$. For a bounded open set $\Omega$ and $v \in \mathbf{H}^1(\Omega; \mathbb{C})$ write $\lVert v \rVert_k^2 = \lVert \mathsf{D}v \rVert^2 + k^2\lVert v \rVert^2$. The complex-valued spaces are those of the entry on complex $\mathbf{L}^2$ and Sobolev spaces. The Galerkin solution and the distance $\operatorname{dist}$ are those of the entry on Gårding's inequality and the Galerkin method. Distances are measured in $\lVert \cdot \rVert_k$.

**When it applies.** The method is used to solve $-\operatorname{lap} u - k^2u = f$ on a bounded domain. The domain need not fit a grid, and the solution need not be four times differentiable. An exterior problem is first turned into a problem on a truncated domain. For the problem with value $0$ on the boundary, $k^2$ must not be a Dirichlet eigenvalue.

**Procedure.**

- First, multiply the equation by $\overline{v}$, integrate by parts and write it as $a(u, v) = \ell(v)$. The outgoing condition $\partial_\nu u = iku$ enters $a$ as the boundary term $-ik\int u\overline{v}$.
- Second, divide the domain into cells. The cell size $h$ must make $kh$ small in order to represent the shape of the wave, and $k^2h$ small in order to have the guarantees of (1) and (2). For the Dirichlet problem, also look at the distance from $k^2$ to the eigenvalues.
- Third, set up and solve the linear system in the space of piecewise linear functions. The matrix is the stiffness matrix minus $k^2$ times the mass matrix and minus the boundary term.
- Fourth, halve $h$, solve again and compare the two answers.

**When it fails.** If only $kh$ is kept small while $k$ grows, the answer is wrong because of the pollution effect. If $k^2$ is close to a Dirichlet eigenvalue, the required $h$ becomes very small. If the cells are coarse, the linear system may be unsolvable although the original problem has exactly one solution (see (2)(ii)).

The following hold.

1. (**The outgoing problem on an interval**) Let $f : [0, 1] \to \mathbb{C}$ be continuous and let $u$ be the unique solution of $-u'' - k^2u = f$, $u(0) = 0$, $u'(1) = iku(1)$ (part (4) of the entry on the Helmholtz equation on an interval). Let $0 = x_0 < \dots < x_N = 1$ and let $h$ be the largest of the cell lengths $x_j - x_{j-1}$. Let $V$ be the set of all elements of $\mathbf{H}^1((0, 1); \mathbb{C})$ with value $0$ at $0$ (read as the continuous functions of part (2) of the entry on Sobolev spaces on an interval), and let $W_h$ be the set of all elements of $V$ given by continuous functions that are linear on each cell. For $v, w \in V$ put
   $$
   \begin{aligned}
   &a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle - k^2\langle v, w \rangle \\
   &\quad - ik\,v(1)\overline{w(1)} .
   \end{aligned}
   $$
   - (i) However coarse the cells are, there is exactly one $u_h \in W_h$ with $a(u_h, w) = \langle f, w \rangle$ for all $w \in W_h$.
   - (ii) If $k(1 + k)h \le \frac{3}{4}$, then
     $$
     \begin{aligned}
     &\lVert u - u_h \rVert_k \le 4\operatorname{dist}(u, W_h), \\
     &\lVert u - u_h \rVert_k \le \tfrac{4}{3}(1 + k)h\,\lVert f \rVert, \\
     &\lVert u - u_h \rVert \le (1 + k)^2h^2\lVert f \rVert .
     \end{aligned}
     $$
2. (**The Dirichlet problem on a square**) Let $Q = (0, 1)^2$ and suppose that $k^2$ is not one of the Dirichlet eigenvalues $\lambda_j$ of $Q$. Put $d = \min_j|\lambda_j - k^2|$ and $M = 1 + \frac{k^2}{d}$. Let $f \in \mathbf{L}^2(Q; \mathbb{C})$ and let $u \in \mathbf{H}^1_0(Q; \mathbb{C})$ be the weak solution of $-\operatorname{lap} u - k^2u = f$. Let $N$ be a natural number, $h = \frac{1}{N}$, and let $W_h$ be the complexification of the linear finite element space $V_{\mathcal{T}}$ of the grid triangulation with spacing $h$ (part (4) of the entry on linear finite elements on triangles).
   - (i) If $kMh \le \frac{4}{5}$, there is exactly one $u_h \in W_h$ with $\langle \mathsf{D}u_h, \mathsf{D}w \rangle - k^2\langle u_h, w \rangle = \langle f, w \rangle$ for all $w \in W_h$, and
     $$
     \begin{aligned}
     &\lVert u - u_h \rVert_k \le 2\operatorname{dist}(u, W_h), \\
     &\lVert u - u_h \rVert_k \le \tfrac{9}{8}Mh\,\lVert f \rVert, \\
     &\lVert u - u_h \rVert \le \tfrac{2}{3}M^2h^2\lVert f \rVert .
     \end{aligned}
     $$
   - (ii) (With coarse cells the system may be unsolvable) $k^2 = 32$ is not a Dirichlet eigenvalue of $Q$. But for $N = 2$ the space $W_h$ is spanned by a single hat function $\varphi$, and for $f$ with $\langle f, \varphi \rangle \ne 0$ there is no $u_h$ as in (i).
3. (**Convergence for fixed wavenumber**)
   - (i) Let $\Omega$ be a nonempty bounded open set in the plane, let $k^2$ not be a Dirichlet eigenvalue of $\Omega$, and let $(\mathcal{T}_m)$ be a sequence of triangulations satisfying the hypotheses of part (5) of the entry on the finite element error for the Poisson equation. If $f \in \mathbf{L}^2(\Omega; \mathbb{C})$ and $u$ is the weak solution, then from some index on there is exactly one Galerkin solution $u_m$ in the complexification of $V_{\mathcal{T}_m}$, and $\lVert u - u_m \rVert_k \to 0$.
   - (ii) (Exterior problem) Let the space dimension be $3$ and let $V_R$, $a_R$, $F$, $u$ be those of part (2) of the entry on exterior problems on a truncated domain. If $(W_m)$ is a sequence of finite-dimensional subspaces of $V_R$ with $\operatorname{dist}(v, W_m) \to 0$ for every $v \in V_R$, then from some index on there is exactly one $u_m \in W_m$ with $a_R(u_m, w) = F(w)$ for all $w \in W_m$, and $\lVert u - u_m \rVert_k \to 0$.

Part (3) does not say from which index on, how fast the error decreases, or how this depends on $k$.
:::

## 직관

푸아송 방정식에서 유한요소의 답은 그 공간에서 고를 수 있는 가장 좋은 함수였습니다. 팽팽한 고무막이 정해진 틀 안에서 가장 낮은 자리를 찾는 것과 같아서, 틀이 거칠어도 그 틀에서 할 수 있는 만큼은 해냅니다. 헬름홀츠 방정식의 답은 낮은 자리가 아니라 균형입니다. 연필을 세우는 일에 가깝습니다. 손끝이 조금 무뎌도 괜찮지만 너무 무디면 아예 세울 수 없습니다. 여기서 손끝의 무딘 정도가 칸의 크기입니다.

얼마나 작아야 하는지를 재는 것이 두 수입니다. $kh$는 한 파장에 칸이 몇 개 드는지를 말합니다. 이것이 크면 파동의 모양을 그릴 수조차 없습니다. $k^2h$는 수반 문제의 해를 얼마나 잘 그리는지를 말합니다. 이것이 작으면 계산한 답이 가장 좋은 답의 네 배(정사각형에서는 두 배) 안에 든다는 것이 보장됩니다. $k = 100$이면 첫째 수를 $\frac{3}{5}$으로 하는 데는 구간에 칸 $167$개면 되지만, (1)의 (ii)의 조건에는 $13467$개가 듭니다.

보장이 없다고 답이 반드시 틀린 것은 아닙니다. 구간에서는 어떤 칸에서도 연립방정식이 풀리고, 오염 효과의 (4)의 (ii)에 따르면 $kh$와 $k^3h^2$이 작기만 해도 상대 오차가 작습니다. $k$가 크면 $k^2h$가 작다는 조건은 그보다 셉니다. 대신 그 조건은 오염 효과처럼 격자가 고르고 해의 식을 아는 경우에 매이지 않고, 칸의 길이가 제각각이어도 쓸 수 있습니다.

디리클레 문제에는 $k$ 말고 또 하나의 적이 있습니다. $k^2$이 고윳값에 가까우면 $M$이 큽니다. 그때 본래의 문제 자체가 예민하여, 행렬이 조금만 달라져도 답이 크게 달라집니다.

## 왜 올바른가

:::idea
갤러킨 방법의 준최적성은 수반 문제의 해를 부분공간이 얼마나 잘 어림하는지를 나타내는 수 $\eta$ 하나로 정해진다. 수반 문제의 해는 본래의 문제의 해의 켤레이므로, 본래의 문제의 해의 이계 도함수를 누르면 $\eta$가 눌린다. 구간에서는 해의 식이, 정사각형에서는 $-\operatorname{lap} u = f + k^2u$로 읽은 푸아송 방정식이 그 일을 한다.
:::

:::hint
(1)의 (i)에서는 오른쪽이 $0$일 때 $a(u_h, u_h)$의 허수부를 보라. 오른쪽 끝의 값이 $0$이면 마지막 칸부터 차례로 어떻게 되는가?
:::

:::hint
$\lVert \cdot \rVert_k$에서 고르딩 꼴의 부등식의 상수는 $\alpha = 1$, $\kappa = 2k^2$이다. 준최적성의 조건을 $k\eta$에 대한 조건으로 바꾸어라.
:::

:::hint
(2)에서 $u$를 어림할 때, 오른쪽이 $f + k^2u$인 푸아송 방정식의 유한요소의 답을 후보로 써라.
:::

:::proof
$\lVert \cdot \rVert_k$는 $\mathbf{H}^1$의 노름과 서로 상수배로 눌리고 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle + k^2\langle v, w \rangle$에서 나온다. 이 내적을 준 공간에 고르딩 부등식과 갤러킨 방법을 쓴다. $\iota$는 $\mathbf{L}^2$로의 포함사상이다.

**1의 준비.** $v$를 $v(0)$으로 보내는 범함수는 연속이므로 $V$는 닫힌 부분공간이다. $\iota$는 [[approximation-on-smooth-domains|매끄러운 영역에서의 어림과 콤팩트 포함]]의 (3)에 의해 콤팩트 작용소이다. $v \in V$의 실수부와 허수부에 구간 위의 소볼레프 공간의 (4)를 쓰면 $|v(1)|^2 = 2\operatorname{Re}\langle \mathsf{D}v, v \rangle$이므로
$$
\begin{aligned}
k|v(1)|^2 &\le 2\lVert \mathsf{D}v \rVert \cdot k\lVert v \rVert \\
&\le \lVert v \rVert_k^2
\end{aligned}
$$
이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $a$의 앞의 두 항의 합의 절댓값은 $\lVert v \rVert_k\lVert w \rVert_k$ 이하이므로 $|a(v, w)| \le 2\lVert v \rVert_k\lVert w \rVert_k$이다. 또 $\operatorname{Re}a(v, v) = \lVert v \rVert_k^2 - 2k^2\lVert v \rVert^2$이다. 곧 $C = 2$, $\alpha = 1$, $\kappa = 2k^2$이다.

*해의 관계.* $f$가 연속이고 $u$가 진술의 해이면, 구간 위의 소볼레프 공간의 (4)를 $u'$과 $v$에 쓸 때 모든 $v \in V$에서 $a(u, v) = \langle f, v \rangle$이다. 거꾸로 $u \in V$가 모든 $v \in V$에서 $a(u, v) = 0$이라 하자. $v$를 시험함수로 잡으면 $\mathsf{D}(\mathsf{D}u) = -k^2u$이다. 따라서 $\mathsf{D}u \in \mathbf{H}^1$이고, 구간 위의 소볼레프 공간의 (5)를 $\mathsf{D}u$와 $u$에 차례로 쓰면 $u$는 $u'' = -k^2u$, $u(0) = 0$인 두 번 연속미분가능한 함수이다. 다시 부분적분하면 모든 $v \in V$에서 $(u'(1) - iku(1))\overline{v(1)} = 0$이므로 $u'(1) = iku(1)$이고, 구간의 헬름홀츠 방정식의 (4)의 유일성에 의해 $u = 0$이다. 그러므로 고르딩 부등식과 갤러킨 방법의 (1)의 네 조건이 성립한다.

**1의 (i).** $W_h$는 유한차원이므로 오른쪽이 $0$일 때 해가 $0$뿐임을 보이면 된다([[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)). $w \in W_h$가 모든 $v \in W_h$에서 $a(w, v) = 0$이라 하고 $w_j = w(x_j)$라 하자. $0 = \operatorname{Im}a(w, w) = -k|w_N|^2$이므로 $w_N = 0$이다. $x_j$에서 $1$이고 다른 나눈 점에서 $0$인 함수를 $\varphi_j$, $x_j - x_{j-1} = h_j$라 하자. $1 \le j \le N$이고 $l \ge j$인 모든 $l$에서 $w_l = 0$이면 $w$와 $\varphi_j$가 모두 $0$이 아닌 칸은 $(x_{j-1}, x_j)$뿐이므로
$$
\begin{aligned}
0 &= a(w, \varphi_j) \\
&= -w_{j-1}\Bigl(\frac{1}{h_j} + \frac{k^2h_j}{6}\Bigr)
\end{aligned}
$$
이고 $w_{j-1} = 0$이다. $j = N, N - 1, \dots, 1$에 차례로 쓰면 $w = 0$이다.

**1의 (ii).** *보간.* $z : [0, 1] \to \mathbb{C}$가 두 번 연속미분가능하고 $z(0) = 0$이라 하자. 나눈 점에서 $z$와 값이 같은 $W_h$의 함수를 $Iz$, $e = z - Iz$라 하자. 칸마다 $e$는 두 끝에서 $0$이고 $e'' = z''$이므로, 칸 위의 노름을 $\lVert \cdot \rVert_j$로 쓰면 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (3), [[complex-valued-products-and-integration-by-parts|부분적분]]과 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해
$$
\begin{aligned}
\lVert e' \rVert_j^2 &\le \lVert z'' \rVert_j\lVert e \rVert_j, \\
\lVert e \rVert_j &\le \frac{h}{\pi}\lVert e' \rVert_j
\end{aligned}
$$
이다. 그러므로 $\lVert e' \rVert_j \le \frac{h}{\pi}\lVert z'' \rVert_j$이고, 제곱하여 더하면
$$
\begin{aligned}
&\operatorname{dist}(z, W_h) \le \lVert e \rVert_k \\
&\quad \le \frac{h}{\pi}\Bigl(1 + \frac{k^2h^2}{\pi^2}\Bigr)^{1/2}\lVert z'' \rVert
\end{aligned}
$$
이다.

*수반 문제.* $a(v, z) = a(\overline{z}, \overline{v})$이므로, $g$가 연속이면 수반 문제의 해 $z_g$는 오른쪽이 $\overline{g}$인 본래의 문제의 해의 켤레이다. 구간의 헬름홀츠 방정식의 (4)에 의해 $\lVert z_g'' \rVert \le (1 + k)\lVert g \rVert$이다. $g$를 $z_g$로 보내는 사상은 연속이고 연속함수가 주는 원소는 $\mathbf{L}^2$에서 조밀하므로, $\eta = \eta(W_h)$는 연속인 $g$만으로 계산한 상한과 같다. $k(1 + k)h \le \frac{3}{4}$이면 $kh < \frac{3}{4}$이므로
$$
\begin{aligned}
k\eta &\le \frac{3}{4\pi}\Bigl(1 + \frac{9}{16\pi^2}\Bigr)^{1/2} \\
&< 0.2455 < \frac14
\end{aligned}
$$
이다. 준최적성의 조건 $\kappa C^2\eta^2 \le \frac{\alpha}{2}$는 $8k^2\eta^2 \le \frac12$, 곧 $k\eta \le \frac14$이므로 성립한다.

고르딩 부등식과 갤러킨 방법의 (2)에서 $\frac{2C}{\alpha} = 4$이므로 첫째 식이 나온다. $c = \bigl(1 + \frac{9}{16\pi^2}\bigr)^{1/2} < 1.0282$라 하면 $\lVert u'' \rVert \le (1 + k)\lVert f \rVert$에서
$$
\begin{aligned}
\lVert u - u_h \rVert_k &\le \frac{4c}{\pi}(1 + k)h\lVert f \rVert, \\
\lVert u - u_h \rVert &\le 2\eta\lVert u - u_h \rVert_k \\
&\le \frac{8c^2}{\pi^2}(1 + k)^2h^2\lVert f \rVert
\end{aligned}
$$
이고 $\frac{4c}{\pi} < 1.31$, $\frac{8c^2}{\pi^2} < 0.86$이다.

**2의 (i).** $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle - k^2\langle v, w \rangle$라 하자. $C = 1$, $\alpha = 1$, $\kappa = 2k^2$이다. 포함사상 $\mathbf{H}^1_0(Q; \mathbb{C}) \to \mathbf{L}^2(Q; \mathbb{C})$는 콤팩트 작용소이고([[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)), 공명이 아니므로 유계 영역의 헬름홀츠 방정식과 공명의 (1)에 의해 네 조건이 성립한다. $C_0 = \bigl(\frac{1}{\pi^2} + \frac16\bigr)^{1/2} < 0.5177$이라 하자.

$u$는 오른쪽이 $g = f + k^2u$인 푸아송 방정식의 약한 해이고, 유계 영역의 헬름홀츠 방정식과 공명의 (1)에 의해 $\lVert u \rVert \le \frac1d\lVert f \rVert$이므로 $\lVert g \rVert \le M\lVert f \rVert$이다. 이 푸아송 방정식의 유한요소의 답을 실수부와 허수부에서 각각 구해 합친 것을 $w \in W_h$라 하면, 푸아송 방정식의 유한요소 오차의 (2)와 (3)에 의해 $\lVert \mathsf{D}(u - w) \rVert \le C_0h\lVert g \rVert$이고 $\lVert u - w \rVert \le C_0^2h^2\lVert g \rVert$이다. 따라서
$$
\begin{aligned}
&\operatorname{dist}(u, W_h) \\
&\quad \le C_0h\,(1 + C_0^2k^2h^2)^{1/2}M\lVert f \rVert
\end{aligned}
$$
이다. 형식은 $a(v, w) = \overline{a(w, v)}$를 만족하므로 수반 문제의 해 $z_g$는 오른쪽이 $g$인 본래의 문제의 해이고, 같은 어림이 $\eta$를 누른다. $M \ge 1$이므로 $kh \le \frac45$이고 $c = \bigl(1 + \frac{16}{25}C_0^2\bigr)^{1/2} < 1.0825$라 하면 $k\eta \le \frac45C_0c < 0.449 < \frac12$이다. 이것은 조건 $2k^2\eta^2 \le \frac12$이다. 고르딩 부등식과 갤러킨 방법의 (2)에 의해
$$
\begin{aligned}
\lVert u - u_h \rVert_k &\le 2\operatorname{dist}(u, W_h) \\
&\le 2C_0c\,Mh\lVert f \rVert, \\
\lVert u - u_h \rVert &\le \eta\lVert u - u_h \rVert_k \\
&\le 2C_0^2c^2M^2h^2\lVert f \rVert
\end{aligned}
$$
이고 $2C_0c < 1.121$, $2C_0^2c^2 < 0.629$이다.

**2의 (ii).** $Q$의 디리클레 고윳값은 $\pi^2(m^2 + l^2)$이고 작은 것부터 $2\pi^2 < 20$, $5\pi^2 > 49$이므로 $32$는 고윳값이 아니다. $N = 2$이면 안쪽 꼭짓점은 $(\frac12, \frac12)$ 하나이고 모자 함수 $\varphi$의 받침은 넓이가 $\frac{h^2}{2} = \frac18$인 삼각형 여섯 개이다. 격자 삼각형 분할의 강성행렬은 5점 차분법의 행렬의 $h^2$배이므로 $\lVert \mathsf{D}\varphi \rVert^2 = 4$이다. 삼각형 하나에서 한 꼭짓점의 일차식의 제곱의 적분은 넓이의 $\frac16$배이므로 $\lVert \varphi \rVert^2 = 6 \cdot \frac18 \cdot \frac16 = \frac18$이다. 따라서 $a(\varphi, \varphi) = 4 - \frac{32}{8} = 0$이고, 모든 $w \in W_h$에서 $a(w, \varphi) = 0$이다. $\langle f, \varphi \rangle \ne 0$이면 $u_h$는 없다.

**3의 (i).** $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서 2의 (i)과 같은 형식을 쓴다. 네 조건과 콤팩트성의 근거도 같다. 실수값인 $\varphi \in C_c^\infty(\Omega)$는 오른쪽이 $-\operatorname{lap}\varphi$인 디리클레 문제의 약한 해이므로 푸아송 방정식의 유한요소 오차의 (5)에 의해 $\operatorname{dist}(\varphi, V_{\mathcal{T}_m}) \to 0$이다. 거리는 $1$-립시츠이고([[distance-to-a-set|점과 집합 사이의 거리]]의 (3)) 시험함수는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]에서 조밀하므로 모든 $v$에서 거리가 $0$으로 간다. 실수부와 허수부를 나누면 복소화에서도 그렇다. 고르딩 부등식과 갤러킨 방법의 (3)을 쓴다.

**3의 (ii).** 잘라 낸 영역의 문제의 (1)의 (i)이 고르딩 꼴의 부등식이고, 유계인 것도 그 (1)에 있다. $V_R$은 $\mathbf{H}^1(\Omega_R; \mathbb{C})$의 닫힌 부분공간이고, 매끄러운 영역에서의 어림과 콤팩트 포함의 (3)에 의해 포함사상은 콤팩트 작용소이다. 그 항목의 (2)가 네 조건 가운데 (c)이다. 고르딩 부등식과 갤러킨 방법의 (3)을 쓴다.
:::

## 예시와 반례

:::example[구간에서 보장과 실제를 견주기]
(1)에서 $f = 1$로 두고 칸의 길이를 모두 $h = \frac1N$로 하여 계산한 상대 오차입니다. 오차와 가장 좋은 어림을 $\lVert u \rVert_k$로 나누었습니다.

| $k$ | $N$ | $k(1 + k)h$ | $u_h$의 오차 | 가장 좋은 어림 | 비 |
|---|---|---|---|---|---|
| $10$ | $10$ | $11$ | $0.319$ | $0.179$ | $1.78$ |
| $10$ | $40$ | $2.75$ | $0.0479$ | $0.0444$ | $1.08$ |
| $10$ | $147$ | $0.748$ | $0.0121$ | $0.0121$ | $1.01$ |
| $20$ | $20$ | $21$ | $0.417$ | $0.179$ | $2.33$ |
| $20$ | $80$ | $5.25$ | $0.0567$ | $0.0440$ | $1.29$ |
| $20$ | $560$ | $0.75$ | $0.0063$ | $0.0063$ | $1.01$ |

보장은 비가 $4$ 이하라는 것인데, 조건이 성립하는 줄에서 실제의 비는 $1.01$입니다. 조건이 성립하지 않는 줄에서도 답은 있고 칸을 줄이면 나아집니다. 정리의 조건은 충분한 것이지 필요한 것이 아닙니다. 그래도 $kh = 1$인 두 줄을 견주면 가장 좋은 어림은 그대로인데 비가 $1.78$에서 $2.33$으로 커집니다. 오염 효과입니다.
:::

:::example[고윳값에 가까운 파수]
정사각형에서 $u = \sin(\pi x)\sin(2\pi y)$가 해가 되도록 $f = (5\pi^2 - k^2)u$로 둡니다. $5\pi^2 = 49.3\dots$입니다. $k^2 = 30$이면 $d = 10.3$, $M = 3.92$이고, $k^2 = 45$이면 $d = 4.35$, $M = 11.3$입니다. $u_h$의 상대 오차($\lVert \cdot \rVert_k$)는 다음과 같습니다.

| $N$ | $k^2 = 30$ | $k^2 = 45$ |
|---|---|---|
| $4$ | $0.558$ | $0.809$ |
| $8$ | $0.267$ | $0.505$ |
| $16$ | $0.122$ | $0.214$ |
| $32$ | $0.0584$ | $0.0763$ |
| $64$ | $0.0288$ | $0.0300$ |
| $128$ | $0.0144$ | $0.0137$ |

파수는 $5.48$과 $6.71$로 크게 다르지 않고 나타내려는 함수는 똑같습니다. 그런데 거친 칸에서는 고윳값에 가까운 쪽이 훨씬 나쁩니다. 이산 문제의 고윳값이 본래의 고윳값에서 조금 밀려나 있어서, $k^2$과 고윳값의 차가 작으면 그 밀린 정도가 크게 보이기 때문입니다. (2)의 (i)의 조건이 성립하는 것은 각각 $N \ge 27$과 $N \ge 96$일 때입니다.
:::

:::counterexample[본래의 문제는 멀쩡한데 연립방정식이 풀리지 않는 칸]
$k^2 = 32$, $f = 1$이라 합시다. $32$는 $2\pi^2$과 $5\pi^2$ 사이에 넉넉히 떨어져 있습니다. $N = 2$이면 연립방정식은 $0 \cdot z = \frac14$입니다. 답이 없습니다. 칸을 줄이면 한가운데의 값은 $N = 4, 8, 16, 32, 64$에서 $-0.2040$, $-0.1567$, $-0.1481$, $-0.1461$, $-0.1456$이고, 본래의 해의 값은 $-0.1455$입니다.

푸아송 방정식에서는 어떤 분할에서도 답이 하나 있었습니다. 강성행렬이 양의 정부호였기 때문입니다. 여기서는 $k^2$을 뺀 행렬의 고윳값이 $0$을 지나갈 수 있습니다.
:::

## 확인 질문

:::check[(1)의 (i)의 논법은 왜 정사각형의 디리클레 문제에 통하지 않는가?]
그 논법은 $a(w, w)$의 허수부가 $-k|w(1)|^2$이라는 데서 출발합니다. 나가는 조건이 에너지를 내보내기 때문에 생긴 항입니다. 디리클레 문제에는 이 항이 없어 허수부가 언제나 $0$이고 아무 정보도 주지 않습니다. (2)의 (ii)가 보여 주듯 결론도 거짓입니다.
:::

:::check[$k$를 두 배로 하면 (1)의 (ii)의 조건을 지키기 위해 칸을 얼마나 늘려야 하는가?]
조건은 $N \ge \frac43k(1 + k)$입니다. $k$가 크면 약 네 배입니다. 한 파장에 드는 칸의 수를 지키는 데는 두 배면 됩니다.
:::

:::check[(3)에서 칸을 잘게 하면 수렴한다고 했으니 $k$가 얼마든 걱정할 것이 없지 않은가?]
$k$를 정하고 나면 언젠가는 수렴합니다. 그러나 어디서부터 좋아지는지는 $k$와 영역에 따라 달라지고 (3)은 그것을 말하지 않습니다. 계산할 수 있는 칸의 수에는 한계가 있으므로, $k$가 크면 좋아지기 전에 멈추게 될 수 있습니다.
:::
