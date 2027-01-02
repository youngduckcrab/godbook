---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[면 위의 크기를 안쪽의 두 노름으로 누르기]
$n \ge 2$이고 $Q = \{x \in \mathbb{R}^n : \text{모든 } i\text{에서 } a_i < x_i < b_i\}$이다. $j$를 하나 고정하고 $b = b_j$, $\ell = b_j - a_j$로 쓴다.

1. 모든 $u \in \mathbf{H}^1(Q)$에서
   $$
   \lVert \mathsf{s}^j_bu \rVert^2 \le \frac1\ell\lVert u \rVert^2 + 2\lVert u \rVert\,\lVert \mathsf{D}_ju \rVert
   $$
   임을 보이고, 등호가 성립하는 $u \ne 0$을 하나 들어라.
2. $(u_m)$이 $\mathbf{H}^1(Q)$의 수열이고 $(\lVert u_m \rVert_{\mathbf{H}^1})$이 유계이며 $(u_m)$이 $\mathbf{L}^2(Q)$에서 $u$로 수렴하면, $u \in \mathbf{H}^1(Q)$이고 $\mathsf{s}^j_bu_m$은 $\mathsf{s}^j_bu$로 수렴함을 보여라. $(\mathsf{D}_ju_m)$이 수렴한다는 가정은 없다.
:::

:::solution
**1.** $\eta(x) = \frac{x_j - a_j}{\ell}$로 두면 $\eta \in C^\infty(\overline{Q})$이고 $\partial_j\eta = \frac1\ell$이며, 면 $x_j = a_j$에서 $0$, 면 $x_j = b$에서 $1$이다. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)에 의해 $v = \mathsf{M}_\eta u$는 $\mathbf{H}^1(Q)$의 원소이고 $\mathsf{D}_jv = \mathsf{M}_\eta\mathsf{D}_ju + \frac1\ell u$이다. [[slices-and-boundary-trace-on-a-box|상자의 단면과 경계 자취]]의 (6)의 (i)에 의해 $\mathsf{s}^j_{a_j}v = 0$이고 $\mathsf{s}^j_bv = \mathsf{s}^j_bu$이므로, 그 (3)을 $u$와 $v$에 쓰면
$$
\begin{aligned}
\lVert \mathsf{s}^j_bu \rVert^2 &= \langle \mathsf{D}_ju, v \rangle + \langle u, \mathsf{D}_jv \rangle \\
&= 2\langle \mathsf{D}_ju, \mathsf{M}_\eta u \rangle + \frac1\ell\lVert u \rVert^2
\end{aligned}
$$
이다. $0 \le \eta \le 1$이므로 $\lVert \mathsf{M}_\eta u \rVert \le \lVert u \rVert$이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에서 부등식이 나온다.

$u = J_Q1$이면 $\mathsf{D}_ju = 0$이다. 나머지 좌표의 상자를 $Q'$이라 하면 왼쪽은 $\operatorname{vol}(Q')$이고 오른쪽은 $\frac1\ell\operatorname{vol}(Q) = \operatorname{vol}(Q')$이므로 등호가 성립한다.

**2.** 실수 $C$가 모든 $m$에서 $\lVert u_m \rVert_{\mathbf{H}^1} \le C$를 만족한다고 하자. [[weak-derivative|약한 도함수]]의 (4)의 (iii)에 의해 모든 $i$에서 $\mathsf{D}_iu$가 있고 $\lVert \mathsf{D}_iu \rVert \le C$이므로 $u \in \mathbf{H}^1(Q)$이다. 1을 $u_m - u$에 쓰면
$$
\begin{aligned}
&\lVert \mathsf{s}^j_bu_m - \mathsf{s}^j_bu \rVert^2 \\
&\quad \le \frac1\ell\lVert u_m - u \rVert^2 + 4C\lVert u_m - u \rVert
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다.
:::

:::exercise[한 변만 붙든 정사각형의 막]
$Q = (0, 1) \times (0, 1)$이고 $V$는 면 $x_1 = 0$에서의 경계 자취가 $0$인 $\mathbf{H}^1(Q)$의 원소 전체의 집합이다.

1. $f \in \mathbf{L}^2(Q)$마다 모든 $v \in V$에서 $\langle \mathsf{D}v, \mathsf{D}u \rangle = \langle v, f \rangle$인 $u \in V$가 정확히 하나 있고 $\lVert \mathsf{D}u \rVert \le \frac{1}{\sqrt2}\lVert f \rVert$임을 보여라.
2. $f = J_Q1$일 때 $u$가 $x$에서의 값이 $x_1 - \frac{x_1^2}{2}$인 함수가 주는 원소임을 보여라.
3. $V$를 $\mathbf{H}^1(Q)$로 바꾸면 $f = J_Q1$일 때 1의 존재가 성립하는가?
:::

:::solution
**1.** [[zero-trace-on-a-box|상자에서 경계 자취가 0 인 원소]]의 (3)에 의해 $V$는 $\mathbf{H}^1(Q)$의 닫힌 부분공간이고 모든 $v \in V$에서
$$
\lVert v \rVert_{\mathbf{H}^1}^2 \le \frac32\lVert \mathsf{D}v \rVert^2
$$
이다. 따라서 $a(v, u) = \langle \mathsf{D}v, \mathsf{D}u \rangle$는 힐베르트 공간 $V$ 위의 유계인 반쌍선형 형식이고 상수 $\frac23$으로 강압적이다. $v$를 $\langle v, f \rangle$로 보내는 것은 $V$ 위의 유계 범함수이므로 [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 $u$가 정확히 하나 있다. $v = u$로 두고 상자에서 경계 자취가 0 인 원소의 (2)를 쓰면
$$
\begin{aligned}
\lVert \mathsf{D}u \rVert^2 &= \langle u, f \rangle \le \lVert u \rVert\,\lVert f \rVert \\
&\le \frac{1}{\sqrt2}\lVert \mathsf{D}u \rVert\,\lVert f \rVert
\end{aligned}
$$
이고, 여기서 부등식이 나온다.

**2.** $z$를 $x$에서의 값이 $1 - x_1$인 함수가 주는 원소라 하고, $u$를 문제의 함수가 주는 원소라 하자. 그 함수는 면 $x_1 = 0$에서 $0$이므로 [[slices-and-boundary-trace-on-a-box|상자의 단면과 경계 자취]]의 (5)에 의해 $u \in V$이다. $\mathsf{D}_1u = z$, $\mathsf{D}_2u = 0$, $\mathsf{D}_1z = -J_Q1$이다. $v \in V$이면 그 (3)에 의해
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}u \rangle = \langle \mathsf{D}_1v, z \rangle \\
&\ = \langle \mathsf{s}^1_1v, \mathsf{s}^1_1z \rangle - \langle \mathsf{s}^1_0v, \mathsf{s}^1_0z \rangle + \langle v, J_Q1 \rangle
\end{aligned}
$$
이다. $1 - x_1$은 면 $x_1 = 1$에서 $0$이므로 $\mathsf{s}^1_1z = 0$이고, $v \in V$이므로 $\mathsf{s}^1_0v = 0$이다. 그러므로 오른쪽은 $\langle v, J_Q1 \rangle$이고, 1의 유일성에 의해 이 $u$가 구하는 원소이다. 놓아 준 면 $x_1 = 1$에서 $x_1$ 방향의 도함수가 $0$이라는 조건은 $V$에 적지 않았는데도 해에 나타났다.

**3.** 성립하지 않는다. $V$를 $\mathbf{H}^1(Q)$로 바꾼 것은 노이만 문제이고, $\langle J_Q1, J_Q1 \rangle = 1 \ne 0$이므로 [[neumann-problem-in-weak-form|약한 꼴의 노이만 문제]]의 (2)에 의해 약한 해가 없다.
:::

:::exercise[테두리에서만 미는 원판의 막]
$R > 0$, $B = B(0, R) \subseteq \mathbb{R}^2$이고 $g \in \mathbf{L}^2((-\pi, \pi))$이다. $u \in \mathbf{H}^1(B)$에 대한 조건
$$
\begin{gathered}
\text{모든 } v \in \mathbf{H}^1(B)\text{에서} \\
\langle \mathsf{D}v, \mathsf{D}u \rangle = R\,\langle \mathsf{s}_Rv, g \rangle
\end{gathered}
$$
를 생각한다. $J$는 $\mathbf{L}^2((-\pi, \pi))$의 사상이다.

1. 조건을 만족하는 $u$가 있는 것은 정확히 $\langle g, J1 \rangle = 0$일 때임을 보여라.
2. $m$이 자연수이고 $g$가 $\theta$에서의 값이 $\cos(m\theta)$인 함수가 주는 원소일 때, 평균이 $0$인 $u$를 구하라.
:::

:::solution
**1.** $u$가 조건을 만족하면 $v = J_B1$을 넣어 $0 = R\langle J1, g \rangle$이다.

거꾸로 $\langle g, J1 \rangle = 0$이라 하자. $V_0 = \{v \in \mathbf{H}^1(B) : \langle v, J_B1 \rangle = 0\}$은 $\mathbf{H}^1(B)$의 닫힌 부분공간이고, [[neumann-problem-in-weak-form|약한 꼴의 노이만 문제]]의 (1)에 의해 실수 $C_B$가 있어 모든 $v \in V_0$에서 $\lVert v \rVert \le C_B\lVert \mathsf{D}v \rVert$이다. 따라서 $V_0$ 위의 형식 $\langle \mathsf{D}v, \mathsf{D}u \rangle$는 유계이고 상수 $(1 + C_B^2)^{-1}$로 강압적이다. [[boundary-trace-on-circles|원 위의 경계 자취]]의 (2)에 의해 $v$를 $R\langle \mathsf{s}_Rv, g \rangle$로 보내는 것은 유계 범함수이므로, [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 모든 $v \in V_0$에서 조건의 등식을 만족하는 $u \in V_0$이 있다. 아무 $v \in \mathbf{H}^1(B)$는 $V_0$의 원소와 $J_B1$의 실수배의 합이고, $v = J_B1$에서는 등식의 양쪽이 모두 $0$이다. 그러므로 모든 $v \in \mathbf{H}^1(B)$에서 등식이 성립한다.

**2.** 두 해의 차 $z$는 모든 $v$에서 $\langle \mathsf{D}v, \mathsf{D}z \rangle = 0$을 만족하므로 $-\operatorname{lap}z = 0$의 노이만 문제의 약한 해이고, 약한 꼴의 노이만 문제의 (2)에 의해 상수함수가 준다. 따라서 평균이 $0$인 해는 하나뿐이다.

$\operatorname{hc}_m$과 그 편도함수 $\partial_1\operatorname{hc}_m = m\operatorname{hc}_{m-1}$, $\partial_2\operatorname{hc}_m = -m\operatorname{hs}_{m-1}$은 다항식이다([[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 (2)). 원 위의 경계 자취의 (4)를 $v$와 $J_B\partial_j\operatorname{hc}_m$에 쓰고 $j = 1, 2$에 대하여 더하면, $\operatorname{lap}\operatorname{hc}_m = 0$이므로
$$
\langle \mathsf{D}v, \mathsf{D}J_B\operatorname{hc}_m \rangle = R\,\langle \mathsf{s}_Rv, Jq \rangle
$$
이다. 여기서
$$
\begin{aligned}
q(\theta) &= mR^{m-1}\bigl(\cos\theta\cos((m - 1)\theta) \\
&\qquad - \sin\theta\sin((m - 1)\theta)\bigr) \\
&= mR^{m-1}\cos(m\theta)
\end{aligned}
$$
이다. 그러므로
$$
u = \frac{1}{mR^{m-1}}J_B\operatorname{hc}_m
$$
이 조건을 만족한다. $m \ge 1$이므로 $\int_{-\pi}^{\pi}\cos(m\theta)\,d\theta = 0$이고 원 위의 경계 자취의 (3)에서 $v = J_B1$로 두면 $u$의 평균은 $0$이다.
:::

:::exercise[안쪽을 정해 두고 바깥을 가장 싸게 잇기]
$B = B(0, 2) \subseteq \mathbb{R}^2$이고 $A = \{x : 1 < \lVert x \rVert < 2\}$이다. 연속함수 $w : \overline{B} \to \mathbb{R}$를 $\lVert x \rVert \le 1$에서 $w(x) = x_1^2 - x_2^2$, $1 \le \lVert x \rVert \le 2$에서
$$
w(x) = \frac{1}{15}\Bigl(\frac{16}{\lVert x \rVert^4} - 1\Bigr)(x_1^2 - x_2^2)
$$
으로 정한다.

1. $J_Bw \in \mathbf{H}^1_0(B)$이고 $\lVert \mathsf{D}J_Bw \rVert^2 = \frac{64\pi}{15}$임을 보여라.
2. $u \in \mathbf{H}^1_0(B)$가 $B(0, 1)$에서 $x_1^2 - x_2^2$이 주는 원소와 같으면 $\lVert \mathsf{D}u \rVert^2 \ge \frac{64\pi}{15}$이고, 등호는 $u = J_Bw$일 때만 성립함을 보여라.
:::

:::solution
$x = (r\cos\theta, r\sin\theta)$이면 $x_1^2 - x_2^2 = r^2\cos 2\theta$이므로 $A$에서
$$
w(x) = \frac{1}{15}\bigl(16r^{-2} - r^2\bigr)\cos 2\theta
$$
이다. $r = 1$에서 두 식의 값은 $\cos2\theta$로 같고 $r = 2$에서 $w = 0$이다.

**1.** $w$는 $\overline{B}$에서 연속이고 $\partial B$에서 $0$이며, $\lVert x \rVert = 1$인 원을 뺀 곳에서 연속미분가능하고 편도함수가 유계이다. 원은 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (ii)에 의해 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)의 조건을 만족하므로 $J_Bw \in \mathbf{H}^1_0(B)$이고 약한 도함수는 보통의 편도함수가 준다.

$B(0, 1)$에서 기울기의 크기의 제곱은 $4\lVert x \rVert^2$이므로 에너지는 $2\pi\int_0^14r^3\,dr = 2\pi$이다.

$A$에서의 에너지를 셈하자. $w_A = \operatorname{res}_A(J_Bw)$라 하자. $A$에서 $w$는 $\operatorname{hc}_2$와 $\lVert x \rVert^{-4}\operatorname{hc}_2(x)$의 일차결합이다. 뒤의 것의 라플라시안은
$$
\begin{aligned}
&(\operatorname{lap}\lVert x \rVert^{-4})\operatorname{hc}_2 \\
&\quad + 2\bigl\langle \operatorname{grad}\lVert x \rVert^{-4}, \operatorname{grad}\operatorname{hc}_2 \bigr\rangle \\
&\ = (16 - 2 \cdot 4 \cdot 2)\lVert x \rVert^{-6}\operatorname{hc}_2(x) = 0
\end{aligned}
$$
이다. 여기서 $\operatorname{lap}\lVert x \rVert^{-4} = 16\lVert x \rVert^{-6}$이고([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)의 식), $\operatorname{grad}\lVert x \rVert^{-4} = -4\lVert x \rVert^{-6}x$이며 $\langle x, \operatorname{grad}\operatorname{hc}_2(x) \rangle = 2\operatorname{hc}_2(x)$이다. 따라서 $w$는 $A$의 폐포를 포함하는 열린집합에서 정해진 조화함수를 $A$로 제한한 것이다. [[boundary-trace-on-circles|원 위의 경계 자취]]의 (4)를 $z \in \mathbf{H}^1(A)$와 $w$의 편도함수에 쓰고 더하면
$$
\begin{aligned}
&\langle \mathsf{D}z, \mathsf{D}w_A \rangle \\
&\quad = 2\langle \mathsf{s}_2z, Jq_2 \rangle - \langle \mathsf{s}_1z, Jq_1 \rangle
\end{aligned}
\qquad (*)
$$
이다. $q_r(\theta)$는 반지름이 $r$인 원의 각이 $\theta$인 점에서 $w$의 $r$에 대한 미분계수이고 $q_1(\theta) = \frac{1}{15}(-32 - 2)\cos2\theta = -\frac{34}{15}\cos2\theta$이다. $z = w_A$로 두면 $\mathsf{s}_2w_A = 0$이고 $\mathsf{s}_1w_A$는 $\cos2\theta$가 주는 원소이므로
$$
\lVert \mathsf{D}w_A \rVert^2 = \frac{34}{15}\int_{-\pi}^{\pi}\cos^22\theta\,d\theta = \frac{34\pi}{15}
$$
이다. 합은 $2\pi + \frac{34\pi}{15} = \frac{64\pi}{15}$이다.

**2.** $z = u - J_Bw \in \mathbf{H}^1_0(B)$라 하자. $\operatorname{res}_{B(0,1)}z = 0$이므로 $z$의 단면은 원 위의 경계 자취의 (5)의 (iii)에 의해 $r = 1$에서 $0$이고, (6)에 의해 $r = 2$에서도 $0$이다. $z_A = \operatorname{res}_Az$를 $(*)$에 넣으면 $\langle \mathsf{D}z_A, \mathsf{D}w_A \rangle = 0$이다. $B(0, 1)$에서는 $\mathsf{D}z$의 제한이 $0$이므로 $\langle \mathsf{D}z, \mathsf{D}J_Bw \rangle = 0$이고
$$
\begin{aligned}
\lVert \mathsf{D}u \rVert^2 &= \lVert \mathsf{D}J_Bw \rVert^2 + \lVert \mathsf{D}z \rVert^2 \\
&\ge \frac{64\pi}{15}
\end{aligned}
$$
이다. 등호가 성립하면 $\mathsf{D}z = 0$이고 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해 $z = 0$이다.
:::

:::exercise[일차함수 둘로 누르는 원판의 노이만 고윳값]
$R > 0$이고 $B = B(0, R) \subseteq \mathbb{R}^2$이다.

1. $\mu_3(B) \le \frac{4}{R^2}$임을 보여라.
2. $\mu_3(B) < \lambda_1(B)$임을 보여라.
3. 모든 $u \in \mathbf{H}^1(B)$에서 $\lVert u - \overline{u}\,J_B1 \rVert \le CR\,\lVert \mathsf{D}u \rVert$이면 $C \ge \frac12$임을 보여라.
:::

:::solution
**1.** $\mathbf{H}^1(B)$와 포함사상 $\mathbf{H}^1(B) \to \mathbf{L}^2(B)$, 형식 $\langle v, u \rangle_{\mathbf{H}^1}$을 생각하자. 포함사상은 [[gluing-and-extension-across-circles-and-faces|이어 붙이기와 바깥으로 늘이기]]의 (5)에 의해 콤팩트 작용소이므로 이들은 [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 짝이다. $\langle v, e \rangle_{\mathbf{H}^1} = (1 + \mu)\langle v, e \rangle$인 것은 $\langle \mathsf{D}v, \mathsf{D}e \rangle = \mu\langle v, e \rangle$인 것과 같으므로 그 고윳값의 목록은 $(1 + \mu_k(B))$이다.

$E$를 $1$, $x_1$, $x_2$가 주는 세 원소의 생성이라 하자. 반지름 방향으로 적분하면 $\int_Bx_1^2 = \int_Bx_2^2 = \pi\int_0^Rr^3\,dr = \frac{\pi R^4}{4}$이고 $x_1$, $x_2$, $x_1x_2$의 적분은 $0$이다. $v$가 $\alpha + \beta x_1 + \gamma x_2$가 주는 원소이면
$$
\begin{gathered}
\lVert \mathsf{D}v \rVert^2 = \pi R^2(\beta^2 + \gamma^2), \\
\lVert v \rVert^2 = \pi R^2\alpha^2 + \frac{\pi R^4}{4}(\beta^2 + \gamma^2)
\end{gathered}
$$
이므로 $\lVert \mathsf{D}v \rVert^2 \le \frac{4}{R^2}\lVert v \rVert^2$이다. 또 $v = 0$이면 $\alpha = \beta = \gamma = 0$이므로 $\dim E = 3$이다. 최소최대 원리와 영역의 단조성의 (1)에 의해 $1 + \mu_3(B) \le 1 + \frac{4}{R^2}$이다.

**2.** $B$는 변의 길이가 $2R$인 정사각형에 포함되므로 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (3)에 의해 $\lambda_1(B) \ge \frac{2\pi^2}{4R^2} = \frac{\pi^2}{2R^2}$이다. $\pi^2 > 9$이므로 이것은 $\frac{4}{R^2}$보다 크다. 번호가 같을 때의 비교 $\mu_k(B) \le \lambda_k(B)$보다 강한 말이다.

**3.** 원판은 연결이므로 [[neumann-eigenvalues|노이만 고윳값]]의 (3)에 의해 부등식이 모든 $u$에서 성립하면 $C^2R^2 \ge \frac{1}{\mu_2(B)}$이다. $0 < \mu_2(B) \le \mu_3(B) \le \frac{4}{R^2}$이므로 $C^2R^2 \ge \frac{R^2}{4}$이고 $C \ge \frac12$이다.
:::

:::exercise[미분할 수 있는 경계값과 양 끝의 이음매]
$B = B(0, 1) \subseteq \mathbb{R}^2$이고 $g \in \mathbf{H}^1((-\pi, \pi))$이다. $f : [-\pi, \pi] \to \mathbb{R}$는 $g$를 주는 연속함수이고, $\alpha_n(g)$, $\beta_n(g)$, $\mathcal{E}(g)$는 [[boundary-values-of-finite-energy|에너지가 유한한 경계값]]의 것이다.

1. $f(-\pi) = f(\pi)$이면 $\mathcal{E}(g) \le \lVert \mathsf{D}g \rVert^2$임을 보여라. 따라서 $g$는 $\mathbf{H}^1(B)$의 어떤 원소의 경계 자취이다. 등호는 언제 성립하는가?
2. $f(\theta) = \theta$이면 $g$는 $\mathbf{H}^1(B)$의 어떤 원소의 경계 자취도 아님을 보여라.
3. $\theta$에서의 값이 $\sum_{n=1}^{\infty}n^{-3/2}\cos(n\theta)$인 함수가 주는 원소는 $\mathbf{H}^1(B)$의 어떤 원소의 경계 자취이지만 $\mathbf{H}^1((-\pi, \pi))$의 원소는 아님을 보여라.
:::

:::solution
$\kappa_n$과 $\sigma_n$은 $\theta$에서의 값이 $\cos(n\theta)$와 $\sin(n\theta)$인 함수이다. $n \ge 1$이라 하자. [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (4)를 $g$와 $J\kappa_n$, $J\sigma_n$에 쓰면 $\sigma_n(\pm\pi) = 0$이고 $\kappa_n(\pm\pi) = (-1)^n$이므로
$$
\begin{aligned}
\langle \mathsf{D}g, J\kappa_n \rangle &= n\pi\beta_n(g) \\
&\ + (-1)^n(f(\pi) - f(-\pi)), \\
\langle \mathsf{D}g, J\sigma_n \rangle &= -n\pi\alpha_n(g)
\end{aligned}
$$
이다. 또 $\langle \mathsf{D}g, J1 \rangle = f(\pi) - f(-\pi)$이다.

**1.** $f(\pi) = f(-\pi)$이면 덧붙은 항이 모두 $0$이다. $\frac{1}{\sqrt{2\pi}}J1$, $\frac{1}{\sqrt\pi}J\kappa_n$, $\frac{1}{\sqrt\pi}J\sigma_n$은 $\mathbf{L}^2((-\pi, \pi))$의 정규직교 기저이므로([[fourier-basis-of-square-integral-completion|𝐋² 의 푸리에 기저]]의 (5), 구간 위의 소볼레프 공간의 (1))
$$
\lVert \mathsf{D}g \rVert^2 = \pi\sum_{n=1}^{\infty}n^2\bigl(\alpha_n(g)^2 + \beta_n(g)^2\bigr)
$$
이다. $n \le n^2$이므로 $\mathcal{E}(g) \le \lVert \mathsf{D}g \rVert^2 < \infty$이고, 에너지가 유한한 경계값의 (1)에 의해 $g$는 경계 자취이다. 두 합의 차는 $\pi\sum_{n \ge 2}n(n - 1)(\alpha_n(g)^2 + \beta_n(g)^2)$이므로, 등호가 성립하는 것은 정확히 $n \ge 2$인 모든 계수가 $0$일 때, 곧 $f(\theta) = a + b\cos\theta + c\sin\theta$인 실수 $a$, $b$, $c$가 있을 때이다.

**2.** $\mathsf{D}g = J1$이고 $J1$은 $J\kappa_n$과 직교하므로 위의 첫 식에서 $0 = n\pi\beta_n(g) + 2\pi(-1)^n$, 곧 $\beta_n(g) = \frac{2(-1)^{n+1}}{n}$이다. 따라서
$$
\mathcal{E}(g) \ge \pi\sum_{n=1}^{\infty}n \cdot \frac{4}{n^2} = \infty
$$
이고 에너지가 유한한 경계값의 (1)에 의해 $g$는 경계 자취가 아니다. $f$는 구간 안에서 매끄럽지만 원으로 말면 $\theta = \pm\pi$인 점에서 값이 $2\pi$만큼 뛴다.

**3.** $\sum n^{-3/2}$이 수렴하므로 급수는 고르게 수렴하고, 그 합 $F$는 $[-\pi, \pi]$에서 연속이며 $F(-\pi) = F(\pi)$이다. $F$가 주는 원소를 $g$라 하자. 항별로 적분하면 $\alpha_n(g) = n^{-3/2}$($n \ge 1$)이고 $\beta_n(g) = 0$이므로
$$
\mathcal{E}(g) = \pi\sum_{n=1}^{\infty}n \cdot n^{-3} < \infty
$$
이고 $g$는 경계 자취이다. $g \in \mathbf{H}^1((-\pi, \pi))$라면 $F(-\pi) = F(\pi)$이므로 1의 식이 성립하여 $\sum n^2 \cdot n^{-3} = \sum\frac1n$이 수렴해야 한다. 모순이다.
:::

:::exercise[안쪽 원에서만 붙든 고리]
$0 < R_1 < R_2$이고 $G = \{x \in \mathbb{R}^2 : R_1 < \lVert x \rVert < R_2\}$이다.

1. $u \in \mathbf{H}^1(G)$이고 $\mathsf{s}_{R_1}u = 0$이면
   $$
   \begin{aligned}
   \lVert u \rVert^2 \le \Bigl(&\frac{R_2^2}{2}\ln\frac{R_2}{R_1} \\
   &- \frac{R_2^2 - R_1^2}{4}\Bigr)\lVert \mathsf{D}u \rVert^2
   \end{aligned}
   $$
   임을 보여라.
2. $R_2 = 1$이고 $0 < R_1 < 1$이라 하자. $L = \ln\frac{1}{R_1}$로 쓸 때, 1의 부등식의 괄호를 $\frac{L - 1}{2}$보다 작은 수로 바꾸면 거짓이 됨을 보여라.
3. 실수 $C$가 있어 모든 $0 < R_1 < 1$과, $R_2 = 1$인 $G$에서 $\mathsf{s}_{R_1}u = 0$인 모든 $u \in \mathbf{H}^1(G)$에 대하여 $\lVert u \rVert \le C\lVert \mathsf{D}u \rVert$일 수 있는가?
:::

:::solution
**1.** $\mathsf{s}_{R_1}u = 0$이므로 [[boundary-trace-on-circles|원 위의 경계 자취]]의 (2)에 의해 $R_1 \le r \le R_2$에서 $\lVert \mathsf{s}_ru \rVert^2 \le \ln\frac{r}{R_1}\,\lVert \mathsf{D}u \rVert^2$이다. 그 (3)에 의해
$$
\begin{aligned}
\lVert u \rVert^2 &= \int_{R_1}^{R_2}r\,\lVert \mathsf{s}_ru \rVert^2\,dr \\
&\le \lVert \mathsf{D}u \rVert^2\int_{R_1}^{R_2}r\ln\frac{r}{R_1}\,dr
\end{aligned}
$$
이다. $\frac{r^2}{2}\ln\frac{r}{R_1} - \frac{r^2}{4}$의 도함수가 $r\ln\frac{r}{R_1}$이므로 마지막 적분은 괄호 안의 수이다.

**2.** $u$를 $x$에서의 값이 $\ln\lVert x \rVert + L$인 함수가 주는 원소라 하자. $\lVert x \rVert = R_1$에서 이 함수는 $0$이므로 그 항목의 (5)의 (i)에 의해 $\mathsf{s}_{R_1}u = 0$이다. 기울기의 크기는 $\frac{1}{\lVert x \rVert}$이므로 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해 $\lVert \mathsf{D}u \rVert^2 = 2\pi L$이고
$$
\begin{aligned}
\lVert u \rVert^2 &= 2\pi\int_{R_1}^{1}r(\ln r + L)^2\,dr \\
&= 2\pi\Bigl(\frac{L^2}{2} - \frac L2 + \frac{1 - R_1^2}{4}\Bigr)
\end{aligned}
$$
이다. 여기서 $\frac{r^2}{2}\bigl(s^2 - s + \frac12\bigr)$의 도함수가 $rs^2$이라는 것을 썼다($s = \ln r + L$). $R_1 < 1$이므로
$$
\frac{\lVert u \rVert^2}{\lVert \mathsf{D}u \rVert^2} = \frac{L - 1}{2} + \frac{1 - R_1^2}{4L} > \frac{L - 1}{2}
$$
이다. 따라서 괄호를 $\frac{L-1}{2}$보다 작은 수로 바꾸면 이 $u$에서 부등식이 거짓이다.

**3.** 없다. $R_1$이 $0$으로 가면 $L$이 한없이 커지므로 2에 의해 $C^2 \ge \frac{L - 1}{2}$인 실수 $C$가 모든 $R_1$에 공통으로 있을 수 없다. 붙든 원이 작아질수록 막을 붙드는 힘이 약해지고, 그 빠르기는 로그이다. 1의 괄호도 $R_2 = 1$이면 $\frac L2$보다 작으므로 두 어림의 차는 $\frac12$를 넘지 않는다.
:::
