---
title: 유일하지 않은 정상해
title_en: Nonunique Steady Flows
aliases: [정상 나비에–스토크스 방정식의 해가 여럿인 예, 도는 흐름과 고리 모양 소용돌이, nonuniqueness of steady Navier–Stokes solutions]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "35A02"]
level: grad
summary: "같은 힘과 같은 경계 속도를 갖는 정상 흐름이 둘일 수 있다는 것을 증명한다. 두 흐름이 같은 힘을 갖는 조건을 가운데 흐름의 선형 방정식으로 바꾸고, 두 원기둥 사이의 도는 흐름에서 그 방정식의 영이 아닌 해를 콤팩트 작용소의 고윳값으로 찾는다."
requires:
  - solenoidal-spaces
  - trilinear-form-of-navier-stokes
  - change-of-variables-in-l2
  - product-and-change-of-variables-in-h1
  - lax-milgram-theorem
  - compact-operator
  - eigenvalue-of-a-compact-self-adjoint-operator
  - riesz-representation-in-hilbert-space
  - poincare-friedrichs-inequality
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§12 의 정상 나비에–스토크스 방정식 (p.50)"
    checked: original
    note: "출처는 정상 흐름의 방정식을 적는다. 이 항목은 그 방정식의 해가 하나가 아닐 수 있다는 것을 다룬다. 힘을 해에 맞추어 만드는 구성과 그 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\nu > 0$이다. 틀 (D)의 $(\mathcal{V}, V, H) = (\mathcal{V}(\Omega), V(\Omega), H(\Omega))$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고 $n \in \{2, 3\}$이다. $\overline{U} : \Omega \to \mathbb{R}^n$는 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (7)의 가정을 만족하는 흐름이다. 곧 연속미분가능하고 발산이 $0$이며 $\overline{U}_i$와 $\partial_j\overline{U}_i$가 유계이다. 경계에서 $0$이라고는 하지 않는다. $b$는 그 항목의 형식이고, $\overline{U}$가 든 값은 그 (7)의 것이다. $z \in V$와 $v \in V$에 대하여
$$
\begin{aligned}
&\mathcal{N}_{\overline{U} + z}(v) \\
&\quad = \nu\sum_{i,j=1}^{n}\langle J_\Omega\partial_j\overline{U}_i + \mathsf{D}_jz_i,\ \mathsf{D}_jv_i \rangle \\
&\qquad + b(\overline{U}, \overline{U}, v) + b(\overline{U}, z, v) \\
&\qquad + b(z, \overline{U}, v) + b(z, z, v)
\end{aligned}
$$
로 둔다. $\overline{U} + z$는 경계 속도가 $\overline{U}$와 같은 흐름이고, $V$의 유계인 선형함수 $\mathcal{N}_{\overline{U} + z}$는 그것이 정상해가 되게 하는 힘이다. 다음이 성립한다.

1. (두 흐름의 힘이 같을 조건) $w \in V$라 하자. $\mathcal{N}_{\overline{U} + w/2} = \mathcal{N}_{\overline{U} - w/2}$인 것은 정확히 모든 $v \in V$에서
   $$
   \begin{aligned}
   &\nu\langle \mathsf{D}w, \mathsf{D}v \rangle + b(\overline{U}, w, v) \\
   &\quad + b(w, \overline{U}, v) = 0 \qquad (\star)
   \end{aligned}
   $$
   일 때이다. 이때 두 함수의 공통된 값은 $\mathcal{N}_{\overline{U}}(v) + \frac14b(w, w, v)$이다.
2. (**두 정상 흐름의 예**) $n = 3$이고
   $$
   \begin{gathered}
   \Omega = \{1 < r < 2,\ 0 < x_3 < 1\}, \\
   U_\lambda(x) = \frac{\lambda}{r^4}(-x_2, x_1, 0)
   \end{gathered}
   $$
   라 하자. $r = (x_1^2 + x_2^2)^{1/2}$이고 $\lambda$는 실수이다. $U_\lambda$는 (7)의 가정을 만족하고, $\overline{U} = U_\lambda$로 $(\star)$가 모든 $v \in V$에서 성립하는 $\lambda \ne 0$과 $0 \ne w \in V$가 있다. 따라서 서로 다른 두 흐름 $U_\lambda \pm \frac12w$는 경계 속도와 힘이 같은 정상 흐름이다.
3. (힘의 모양) (2)의 $\lambda$와 $w$에서 공통된 힘은, 지름에 수직으로 도는 쪽의 단위벡터를 $e_\theta$라 할 때
   $$
   \begin{gathered}
   f = -\frac{8\nu\lambda}{r^5}\,e_\theta, \\
   F_{ij} = \tfrac14w_iw_j
   \end{gathered}
   $$
   로 적은 $v \in V$의 함수 $\langle J_\Omega f, v \rangle - \sum_{i,j}\langle F_{ij}, \mathsf{D}_jv_i \rangle$이다.
4. (느린 흐름에서는 이런 일이 없다) $|\lambda| < \frac{9\pi^2}{16}\nu$이면, $\overline{U} = U_\lambda$로 $(\star)$를 만족하는 $w \in V$는 $0$뿐이다.
:::

:::english
Let $\nu > 0$ and $n \in \{2, 3\}$, and let $V$ be the space of frame (D) of the item on $H$ and $V$. Let $\overline{U}$ satisfy the hypotheses of (7) of the item on the trilinear form: continuously differentiable, divergence free, with bounded components and bounded first derivatives, but not necessarily zero at the boundary. Values of $b$ involving $\overline{U}$ are those of that (7). For $z, v \in V$ put $\mathcal{N}_{\overline{U} + z}(v) = \nu\sum_{i,j}\langle J_\Omega\partial_j\overline{U}_i + \mathsf{D}_jz_i, \mathsf{D}_jv_i \rangle + b(\overline{U}, \overline{U}, v) + b(\overline{U}, z, v) + b(z, \overline{U}, v) + b(z, z, v)$. The flow $\overline{U} + z$ has the boundary velocity of $\overline{U}$, and the bounded linear function $\mathcal{N}_{\overline{U} + z}$ is the force that makes it a steady solution.

1. (When two flows have the same force) For $w \in V$ we have $\mathcal{N}_{\overline{U} + w/2} = \mathcal{N}_{\overline{U} - w/2}$ exactly when $(\star)$ $\nu\langle \mathsf{D}w, \mathsf{D}v \rangle + b(\overline{U}, w, v) + b(w, \overline{U}, v) = 0$ for all $v \in V$; the common value is then $\mathcal{N}_{\overline{U}}(v) + \frac14b(w, w, v)$.
2. (**An example of two steady flows**) Let $n = 3$, $\Omega = \{1 < r < 2,\ 0 < x_3 < 1\}$ with $r = (x_1^2 + x_2^2)^{1/2}$, and $U_\lambda = \lambda r^{-4}(-x_2, x_1, 0)$. There are $\lambda \ne 0$ and $0 \ne w \in V$ such that $(\star)$ holds with $\overline{U} = U_\lambda$ for all $v \in V$. Hence the two different flows $U_\lambda \pm \frac12w$ are steady with the same boundary velocity and the same force.
3. (The force) In (2) the common force is $v \mapsto \langle J_\Omega f, v \rangle - \sum_{i,j}\langle F_{ij}, \mathsf{D}_jv_i \rangle$ with $f = -8\nu\lambda r^{-5}e_\theta$ and $F_{ij} = \frac14w_iw_j$.
4. (Not for slow flows) If $|\lambda| < \frac{9\pi^2}{16}\nu$, then $w = 0$ is the only $w \in V$ satisfying $(\star)$ with $\overline{U} = U_\lambda$.
:::

## 직관

힘이 작으면 정상해는 하나뿐입니다. 힘이 크면 정말로 여럿일 수 있는지를 묻는 것이 이 항목입니다. 두 해를 바로 찾으려 하면 어렵지만, 거꾸로 생각하면 쉬워집니다. 두 흐름을 먼저 정하고 힘을 나중에 맞춥니다. 두 흐름의 가운데를 $\overline{U}$, 차를 $w$라 하면 이차항의 대칭성 때문에 힘이 같다는 조건은 $w$에 대한 일차방정식이 됩니다.

그 일차방정식은 익숙한 것입니다. $\overline{U}$를 조금 흔들었을 때 흔들림 $w$가 자라지도 줄지도 않고 그대로 있다는 조건과 같습니다. 그러므로 안정과 불안정의 경계에 놓인 흐름을 찾으면 됩니다.

두 원기둥 사이에서 안쪽이 빨리 도는 흐름이 그런 후보입니다. 안쪽의 유체가 바깥으로 조금 나가면 둘레보다 빨리 돌아서 원심력에 더 밀려 나가고, 점성이 이것을 막습니다. 실제 실험에서는 안쪽 원기둥을 어느 빠르기보다 빨리 돌리면 도넛 모양의 소용돌이가 층층이 나타납니다. 이것을 테일러 소용돌이라 합니다. 이 항목의 $w$도 같은 까닭에서 생기지만, 이 항목이 그 실험의 흐름을 구성하는 것은 아닙니다. 여기의 가운데 흐름은 힘이 없을 때의 쿠에트 흐름이 아니고, 두 흐름을 함께 지탱하도록 힘을 만들어 넣었습니다. 위아래의 벽에서 속도도 유체와 함께 도는 것으로 두었습니다.

실험의 경계 조건에서 힘이 없을 때에도 해가 여럿이라는 정리는 이 사이트에서 증명하지 않습니다.

## 증명

:::idea
회전해도 변하지 않는 벡터장만 모은 공간에서는, 도는 흐름을 미분하는 항이 미분이 없는 행렬의 곱으로 바뀌고 그 행렬은 대칭이다. 그래서 $(\star)$는 콤팩트하고 자기수반인 작용소의 고윳값 문제가 된다. 작용소가 $0$이 아니라는 것은 시험장 하나로 확인하고, 회전 대칭을 써서 모든 시험장으로 넓힌다.
:::

:::hint
회전해도 변하지 않는 벡터장 $w$에서 $\sum_jA_j\partial_jw$를 계산해 보세요. 여기서 $A = (-x_2, x_1, 0)$입니다.
:::

:::hint
$w$를 회전해도 변하지 않는 공간에서만 찾고 $(\star)$를 그 공간의 $v$로만 확인했다고 하세요. $(\star)$의 왼쪽을 $v$의 함수로 보고 그것을 나타내는 벡터를 회전해 보세요.
:::

:::proof
**1의 증명.** $\mathcal{N}_{\overline{U} + w/2} - \mathcal{N}_{\overline{U} - w/2}$에서 $w$에 대하여 짝수 차수인 항은 사라지고 일차항이 남아 $(\star)$의 왼쪽이 된다. $(\star)$가 성립하면 $\mathcal{N}_{\overline{U} + w/2}$의 일차항은 $0$이고 이차항은 $\frac14b(w, w, v)$이다.

이제 $\Omega$와 $U_\lambda$는 (2)의 것이고, $A(x) = (-x_2, x_1, 0)$, $U_1 = r^{-4}A$, $U_\lambda = \lambda U_1$이다. $E$는 $E\xi = (-\xi_2, \xi_1, 0)$인 행렬이고 $A(x) = Ex$이다. $r > 1$이므로 $U_1$과 그 도함수는 $\Omega$에서 유계이고, $\operatorname{div} A = 0$이며 $r^{-4}$의 기울기는 $A$와 직교하므로 $\operatorname{div} U_1 = 0$이다.

**회전.** 실수 $\alpha$마다 $x_3$축을 중심으로 각 $\alpha$만큼 돌리는 행렬을 $R_\alpha$라 하자. $\Omega$는 $R_\alpha$로 변하지 않는다. $\varphi \in \mathcal{V}$에 대하여 $(\rho_\alpha\varphi)(x) = R_\alpha\varphi(R_\alpha^{-1}x)$로 두면 $\rho_\alpha\varphi \in \mathcal{V}$이다. [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (2)와 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (4)의 (i)에 의해 $\rho_\alpha$는 $\mathbf{L}^2(\Omega)^3$과 $V$의 내적을 보존하는 선형사상으로 늘어나고, $V$를 $V$로 보낸다. $\rho_\alpha\rho_\beta = \rho_{\alpha + \beta}$이고
$$
\begin{aligned}
V_{\mathrm{ax}} = \{&w \in V : \text{모든 } \alpha\text{에서} \\
&\rho_\alpha w = w\}
\end{aligned}
$$
는 $V$의 닫힌 부분공간이다.

**미분이 사라진다.** $w \in V_{\mathrm{ax}}$이면
$$
\sum_{j=1}^{3}\mathsf{M}_{A_j}\mathsf{D}_jw = Ew \qquad (a)
$$
임을 보이자. $\varphi \in C_c^\infty(\Omega)^3$이면 $\langle w, J_\Omega\varphi \rangle = \langle \rho_\alpha w, \rho_\alpha J_\Omega\varphi \rangle = \langle w, \rho_\alpha J_\Omega\varphi \rangle$이므로 이 값은 $\alpha$에 따르지 않는다. $\rho_\alpha\varphi$는 $(\alpha, x)$의 매끄러운 함수이고 $|\alpha| \le 1$에서 $\Omega$의 한 콤팩트 집합 밖에서 $0$이므로, $\alpha \to 0$일 때 $\alpha^{-1}(\rho_\alpha\varphi - \varphi)$는 $E\varphi - \sum_jA_j\partial_j\varphi$로 고르게 수렴한다. 따라서
$$
\Bigl\langle w, J_\Omega\Bigl(E\varphi - \sum_{j=1}^{3}A_j\partial_j\varphi\Bigr)\Bigr\rangle = 0
$$
이다. $E$의 전치행렬은 $-E$이고 $\operatorname{div} A = 0$이므로, 이것은 $\langle -Ew + \sum_j\mathsf{M}_{A_j}\mathsf{D}_jw, J_\Omega\varphi \rangle = 0$이라는 뜻이다. $\varphi$가 임의이므로 (a)이다.

**대칭인 형식.** $w \in V_{\mathrm{ax}}$이고 $v \in V$라 하자. $e_r = r^{-1}(x_1, x_2, 0)$, $e_\theta = r^{-1}A$로 쓰고 $w$의 그 방향의 성분을 $w_r$, $w_\theta$라 하자. (a)에서
$$
\begin{aligned}
b(U_1, w, v) &= \langle \mathsf{M}_{r^{-4}}Ew, v \rangle, \\
Ew &= w_re_\theta - w_\theta e_r
\end{aligned}
$$
이다. $r^{-4}$의 기울기는 $-4r^{-5}e_r$이므로
$$
\begin{aligned}
&\sum_{j=1}^{3}w_j\partial_jU_1 \\
&\quad = r^{-4}Ew - 4r^{-5}w_rA \\
&\quad = r^{-4}(-3w_re_\theta - w_\theta e_r)
\end{aligned}
$$
이다. 둘을 더하면
$$
\begin{aligned}
&b(U_1, w, v) + b(w, U_1, v) \\
&\quad = \langle \mathsf{M}_Sw, v \rangle, \qquad (b)
\end{aligned}
$$
$$
S\xi = -\frac{2}{r^4}\bigl(\langle \xi, e_\theta \rangle e_r + \langle \xi, e_r \rangle e_\theta\bigr)
$$
이다. $S(x)$는 대칭행렬이고 $|S(x)\xi| \le 2|\xi|$이며 성분은 $\Omega$에서 매끄럽다. $k(w, v) = \langle \mathsf{M}_Sw, v \rangle$로 쓰면 $k$는 $\mathbf{L}^2(\Omega)^3$에서 대칭이고 $|k(w, v)| \le 2\lVert w \rVert\lVert v \rVert$이다. $S(R_\alpha x)R_\alpha = R_\alpha S(x)$이므로 $k(\rho_\alpha w, \rho_\alpha v) = k(w, v)$이다.

**콤팩트 작용소.** $V_{\mathrm{ax}}$는 내적 $\langle \mathsf{D}w, \mathsf{D}v \rangle$로 힐베르트 공간이다. [[lax-milgram-theorem|랙스–밀그램 정리]]의 (1)에 의해 모든 $w, v \in V_{\mathrm{ax}}$에서
$$
\langle \mathsf{D}Kw, \mathsf{D}v \rangle = k(w, v)
$$
인 유계 작용소 $K : V_{\mathrm{ax}} \to V_{\mathrm{ax}}$가 있고, $k$가 대칭이므로 $K$는 자기수반이다. $v = Kw$로 두면 $\lVert \mathsf{D}Kw \rVert \le 2\lambda_1^{-1/2}\lVert w \rVert$이다. 여기서 $\lambda_1$은 $V$의 첫 고윳값이다. 포함사상 $V \to H$가 콤팩트하므로 $V_{\mathrm{ax}}$의 단위 공은 $H$의 노름으로 완전유계이고, 그 상은 $V$의 노름으로 완전유계이다. 그러므로 $K$는 [[compact-operator|콤팩트 작용소]]이다.

**$K \ne 0$.** $0$이 아닌 $\psi \in C_c^\infty((1, 2) \times (0, 1))$을 잡고, $(r, x_3)$의 함수
$$
\begin{gathered}
v_r = v_\theta = -\frac1r\partial_{x_3}\psi, \\
v_3 = \frac1r\partial_r\psi
\end{gathered}
$$
로 $v = v_re_r + v_\theta e_\theta + v_3e_3$이라 하자. 여기서 $e_3 = (0, 0, 1)$이다. $v$는 $\Omega$의 콤팩트 집합 밖에서 $0$인 매끄러운 벡터장이고 회전해도 변하지 않으며
$$
\begin{aligned}
\operatorname{div} v &= \frac1r\partial_r(rv_r) + \partial_{x_3}v_3 \\
&= \frac1r(-\partial_r\partial_{x_3}\psi + \partial_{x_3}\partial_r\psi) = 0
\end{aligned}
$$
이므로 $J_\Omega v \in V_{\mathrm{ax}}$이다. $\partial_{x_3}\psi$가 모든 점에서 $0$이면 $\psi$의 받침이 콤팩트이므로 $\psi = 0$이다. 그러므로 $\partial_{x_3}\psi$는 어떤 점에서 $0$이 아니고
$$
k(J_\Omega v, J_\Omega v) = -4\int_\Omega\frac{v_r^2}{r^4} < 0
$$
이다. 따라서 $K \ne 0$이다.

**2의 증명.** [[eigenvalue-of-a-compact-self-adjoint-operator|콤팩트 자기수반작용소의 고윳값]]의 (1)에 의해 $K$는 $0$이 아닌 고윳값 $\mu$를 갖는다. 그 고유벡터를 $0 \ne w \in V_{\mathrm{ax}}$라 하고 $\lambda = -\nu/\mu$로 두자. $v \in V$에서
$$
\mathcal{L}(v) = \nu\langle \mathsf{D}w, \mathsf{D}v \rangle + \lambda k(w, v)
$$
로 두면 $v \in V_{\mathrm{ax}}$일 때 $\mathcal{L}(v) = (\nu + \lambda\mu)\langle \mathsf{D}w, \mathsf{D}v \rangle = 0$이다.

모든 $v \in V$에서 $\mathcal{L}(v) = 0$임을 보이자. $\rho_\alpha w = w$이고 두 형식이 $\rho_\alpha$로 변하지 않으므로 $\mathcal{L}(\rho_\alpha v) = \mathcal{L}(v)$이다. [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)에 의해 $\mathcal{L}(v) = \langle \mathsf{D}q, \mathsf{D}v \rangle$인 $q \in V$가 하나 있다. $\langle \mathsf{D}\rho_\alpha q, \mathsf{D}v \rangle = \langle \mathsf{D}q, \mathsf{D}\rho_{-\alpha}v \rangle = \mathcal{L}(v)$이므로 $\rho_\alpha q = q$, 곧 $q \in V_{\mathrm{ax}}$이다. 그러면 $\lVert \mathsf{D}q \rVert^2 = \mathcal{L}(q) = 0$이고 $\mathcal{L} = 0$이다.

(b)와 $b(U_\lambda, w, v) = \lambda b(U_1, w, v)$, $b(w, U_\lambda, v) = \lambda b(w, U_1, v)$에 의해 $\mathcal{L}(v)$는 $(\star)$의 왼쪽이다. 1을 쓰면 두 흐름의 힘이 같고, $w \ne 0$이므로 두 흐름은 다르다.

**3의 증명.** $r^{-3}e_\theta$의 성분은 $-r^{-3}\sin\theta$와 $r^{-3}\cos\theta$이고
$$
\begin{aligned}
&\operatorname{lap}(r^{-3}\cos\theta) \\
&\quad = (12 - 3 - 1)r^{-5}\cos\theta
\end{aligned}
$$
이며 $\sin\theta$에서도 같다. 따라서 $\operatorname{lap} U_\lambda = 8\lambda r^{-5}e_\theta$이다. 또 $(U_\lambda \cdot \nabla)U_\lambda = -\lambda^2r^{-7}e_r$은 $\frac{\lambda^2}{6}r^{-6}$의 기울기이므로 $v \in V$와의 내적이 $0$이다. $\mathcal{V}$의 원소로 부분적분하고 극한을 잡으면 $\mathcal{N}_{U_\lambda}(v) = -\nu\langle J_\Omega\operatorname{lap} U_\lambda, v \rangle = \langle J_\Omega f, v \rangle$이다. $\frac14b(w, w, v)$는 $b$의 정의에서 $-\sum_{i,j}\langle F_{ij}, \mathsf{D}_jv_i \rangle$이다.

**4의 증명.** $w \in V$가 $(\star)$를 만족한다고 하자. $v = w$로 두면 $b(U_\lambda, w, w) = 0$이므로 $\nu\lVert \mathsf{D}w \rVert^2 = -\lambda b(w, U_1, w)$이다. 위에서 구한 $\sum_jw_j\partial_jU_1$의 식은 점마다의 계산이므로 회전 대칭이 없어도 성립하고
$$
\begin{aligned}
&\Bigl\langle \sum_{j=1}^{3}\xi_j\partial_jU_1, \xi \Bigr\rangle \\
&\quad = -4r^{-4}\langle \xi, e_r \rangle\langle \xi, e_\theta \rangle
\end{aligned}
$$
의 절댓값은 $2|\xi|^2$ 이하이다. 그러므로 $\nu\lVert \mathsf{D}w \rVert^2 \le 2|\lambda|\lVert w \rVert^2$이다. $\Omega$는 변의 길이가 $4$, $4$, $1$인 상자에 들므로 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (2)에 의해
$$
\begin{aligned}
\lVert \mathsf{D}w \rVert^2 &\ge \pi^2\Bigl(\frac1{16} + \frac1{16} + 1\Bigr)\lVert w \rVert^2 \\
&= \frac{9\pi^2}{8}\lVert w \rVert^2
\end{aligned}
$$
이다. $w \ne 0$이면 $\nu \cdot \frac{9\pi^2}{8} \le 2|\lambda|$이다.
:::

## 예시와 반례

:::example[평면의 장난감 방정식]
$\mathbb{R}^2$에서 $F(u) = \nu u + u_1(-u_2, u_1)$을 봅니다. 이차항은 $u$와 직교하므로 에너지를 만들지 않습니다. 두 점 $u_\pm = (\pm\frac12, \nu)$의 가운데는 $\overline{u} = (0, \nu)$, 차는 $w = (1, 0)$입니다. 가운데에서 잡은 일차항은
$$
\nu w + w_1(-\overline{u}_2, \overline{u}_1) = (\nu - \nu,\ 0) = 0
$$
이므로 (1)의 조건이 성립하고, 두 점에서 $F$의 값은 모두 $(0, \nu^2 + \frac14)$입니다. (2)의 구성은 이 계산을 무한차원에서 하는 것입니다.
:::

:::example[두 흐름은 한 쌍으로 끝나지 않는다]
(2)의 $\lambda$에서 $w$를 $t > 0$배 해도 $(\star)$가 성립합니다. 그러므로 $t$마다 흐름의 쌍 $U_\lambda \pm \frac t2w$가 있고, 그 힘의 $F_{ij}$는 $\frac{t^2}{4}w_iw_j$입니다. $t$가 작으면 두 흐름은 가깝고 힘은 $U_\lambda$ 하나를 지탱하는 힘과 거의 같습니다. 두 흐름을 견주면 $x_3$방향으로 오르내리는 도넛 모양의 소용돌이가 서로 반대로 돕니다.
:::

:::counterexample[작은 힘에서는 짝이 없다]
(4)에 의해 $|\lambda|$가 $\frac{9\pi^2}{16}\nu \approx 5.55\nu$보다 작으면 이런 짝은 없습니다. 이 한계는 넉넉하게 잡은 것입니다. 회전해도 변하지 않는 $w$에 대하여 유한 개의 시험장으로 근사한 수치 계산에서는 $(\star)$의 해가 있는 가장 작은 $|\lambda|$가 약 $140\nu$입니다. 이 값은 증명한 것이 아니라 계산한 값입니다.
:::

## 확인 질문

:::check[이 정리는 정상해의 존재 정리나 작은 자료의 유일성과 어긋나는가?]
어긋나지 않습니다. 존재 정리는 해가 하나뿐이라고 말하지 않습니다. 유일성은 힘이 점성의 제곱에 견주어 작을 때의 정리이고, 여기서는 $|\lambda|$가 $5.55\nu$ 이상이어야 짝이 생깁니다. 또 여기의 흐름은 벽에서 $0$이 아니라는 점에서도 그 두 정리의 자리 밖에 있습니다.
:::

:::check[바탕 흐름의 미분이 든 항을 대칭인 형식으로 바꾸는 데 무엇을 썼는가?]
$w$가 회전해도 변하지 않는다는 것을 썼습니다. 그러면 도는 방향의 미분 $\sum_jA_j\mathsf{D}_jw$가 미분이 없는 $Ew$가 됩니다. 회전 대칭이 없는 $w$에서는 이 항이 남고, 형식은 대칭이 아닙니다.
:::
