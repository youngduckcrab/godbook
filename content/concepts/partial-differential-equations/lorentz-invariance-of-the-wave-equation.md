---
title: 파동방정식의 로런츠 불변성
title_en: Lorentz Invariance of the Wave Equation
aliases: [파동방정식과 로런츠 변환, 파동방정식을 지키는 일차 변환, 파동방정식과 갈릴레이 변환, 움직이는 정상파, Lorentz invariance of the wave equation, Lorentz transformation of waves, Galilean transformation of the wave equation]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35B06", "83A05"]
level: grad
summary: 시각에 속도 c 를 곱해 시공간의 좌표로 삼으면 로런츠 변환이 파동방정식의 해를 해로 보낸다는 것을 보인다. 거꾸로 모든 해를 해로 보내는 가역인 일차 변환은, 공간의 차원이 2 이상이면 로런츠 변환의 양수 배뿐이다. 갈릴레이 변환은 해를 해로 보내지 않는다.
requires: [wave-equation-in-several-dimensions, linear-change-of-variables-in-pde, lorentz-group, lorentz-boost, minkowski-form, causal-vectors, proportional-quadratic-forms, trace, trace-of-product, matrix, matrix-product, transpose, invertible-matrix, second-partial-derivatives, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, finite-sum-of-reals, cosine-and-sine]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.5절, Lemma 8 (p.14)과 그 적용 (p.15)"
    checked: original
    note: "출처의 적용은 빛꼴 벡터를 빛꼴 벡터로 보내는 일차 변환이 로런츠 변환의 배수라는 것이다. (3)은 이것을 전치행렬에 쓴다. 해를 해로 보낸다는 조건을 빛꼴 벡터의 조건으로 고치는 계산과 (1), (2), (4)의 증명은 이 사이트에서 썼다."
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1절, 식 (1.2) (p.2)"
    checked: original
    note: "출처는 비선형 항이 있는 방정식에서 빛의 속도를 1 로 두고, 크기가 1 보다 작은 벡터 방향의 로런츠 변환이 해를 해로 보낸다는 것을 증명 없이 적는다. 좌표축 방향의 변환이 (2)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수이다. 점 $(x, t) \in \mathbb{R}^{n+1}$, $\partial_t$, $\operatorname{lap}$과 파동방정식의 해는 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고, 파동방정식의 속도는 모두 $c$이다. 시각을 첫 좌표로 쓰는 $\mathbb{R}^{1+n}$과 $J = \operatorname{diag}(-1, 1, \dots, 1)$은 [[minkowski-form|민코프스키 공간]], $\operatorname{O}(1, n)$은 [[lorentz-group|로런츠 군]]의 것이다.

**두 좌표를 잇는 사상.** 일차 사상 $D : \mathbb{R}^{n+1} \to \mathbb{R}^{1+n}$을
$$
D(x, t) = (ct, x)
$$
로 정한다. 그 행렬도 $D$로 쓴다. $D$는 [[invertible-matrix|가역]]이다. $\Lambda \in \operatorname{O}(1, n)$에 대하여 $L_\Lambda = D^{-1}\Lambda D$로 둔다. $(n + 1) \times (n + 1)$ 행렬 $A$는 일차 사상 $\mathbb{R}^{n+1} \to \mathbb{R}^{n+1}$으로도 보고, 두 번 연속미분가능한 함수 $u$에 대하여
$$
Mu = \partial_t\partial_tu - c^2\operatorname{lap} u
$$
로 쓴다. $Mu = 0$인 것이 파동방정식이다. $D$, $L_\Lambda$, $M$은 이 항목에서만 쓰는 이름이다.

다음이 성립한다.

1. (**로런츠 변환은 해를 해로 보낸다**) $\Lambda \in \operatorname{O}(1, n)$, $d \in \mathbb{R}^{n+1}$이고 $\psi(z) = L_\Lambda z + d$라 하자. $G$가 $\mathbb{R}^{n+1}$의 열린집합이고 $u : G \to \mathbb{R}$가 두 번 연속미분가능하면, $u \circ \psi$는 열린집합 $\psi^{-1}(G)$에서 두 번 연속미분가능하고
   $$
   M(u \circ \psi) = (Mu) \circ \psi
   $$
   이다. 특히 $u$가 $G$에서 파동방정식의 해인 것은 정확히 $u \circ \psi$가 $\psi^{-1}(G)$에서 그럴 때이다.
2. (**한 방향의 로런츠 변환**) $v$가 $|v| < c$인 실수이고 $\gamma = (1 - v^2/c^2)^{-1/2}$이라 하자.
   $$
   \begin{aligned}
   &\psi(x, t) = \Bigl(\gamma(x_1 - vt), \\
   &\quad x_2, \dots, x_n,\ \gamma\Bigl(t - \frac{vx_1}{c^2}\Bigr)\Bigr)
   \end{aligned}
   $$
   는 어떤 $\Lambda \in \operatorname{O}(1, n)$의 $L_\Lambda$이다. 따라서 $u$가 $G$에서 파동방정식의 해이면 $u \circ \psi$는 $\psi^{-1}(G)$에서 해이다.
3. (**거꾸로**) $A$가 가역인 $(n+1) \times (n+1)$ 실행렬이고, $\mathbb{R}^{n+1}$에서 파동방정식의 해인 모든 $u$에 대하여 $u \circ A$도 해라고 하자.
   - (i) $0$이 아닌 실수 $\alpha$가 꼭 하나 있어, 두 번 연속미분가능한 모든 $w : \mathbb{R}^{n+1} \to \mathbb{R}$에서 $M(w \circ A) = \alpha\,(Mw) \circ A$이다.
   - (ii) $n \ge 2$이면 $\alpha > 0$이고 $A = \sqrt{\alpha}\,L_\Lambda$인 $\Lambda \in \operatorname{O}(1, n)$이 있다.
   - (iii) $n = 1$이고 $\alpha > 0$이면 (ii)와 같다. $n = 1$이고 $\alpha < 0$이면 $S(x, t) = (ct, x/c)$로 정한 일차 사상 $S$에 대하여 $A = \sqrt{|\alpha|}\,SL_\Lambda$인 $\Lambda \in \operatorname{O}(1, 1)$이 있다.

   거꾸로 $\beta > 0$이고 $\Lambda \in \operatorname{O}(1, n)$이면 $\beta L_\Lambda$는 모든 해를 해로 보내고, $n = 1$이면 $\beta SL_\Lambda$도 그렇다.
4. (**갈릴레이 변환**) $0 \ne v \in \mathbb{R}$이고 $F : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하며 $F''$이 영함수가 아니라 하자. $u_1(x, t) = F(x_1 - ct)$와 $u_2(x, t) = F(x_1 + ct)$는 파동방정식의 해이지만, 갈릴레이 변환과 합성한
   $$
   \begin{aligned}
   &u_1(x - vte_1, t), \\
   &u_2(x - vte_1, t)
   \end{aligned}
   $$
   가운데 적어도 하나는 해가 아니다. 첫째가 해인 것은 정확히 $v = -2c$일 때이고, 둘째가 해인 것은 정확히 $v = 2c$일 때이다.
:::

:::english
Let $n$ be a natural number and $c$ a positive real number. Points $(x, t) \in \mathbb{R}^{n+1}$, $\partial_t$, $\operatorname{lap}$ and solutions of the wave equation are those of the entry on the wave equation in several dimensions, always with speed $c$. The space $\mathbb{R}^{1+n}$, whose first coordinate is time, and $J = \operatorname{diag}(-1, 1, \dots, 1)$ are those of Minkowski space, and $\operatorname{O}(1, n)$ is the Lorentz group.

**The map between the two kinds of coordinates.** Let $D : \mathbb{R}^{n+1} \to \mathbb{R}^{1+n}$ be the linear map $D(x, t) = (ct, x)$, and write $D$ also for its matrix, which is invertible. For $\Lambda \in \operatorname{O}(1, n)$ put $L_\Lambda = D^{-1}\Lambda D$. An $(n + 1) \times (n + 1)$ matrix $A$ is also regarded as a linear map of $\mathbb{R}^{n+1}$. For twice continuously differentiable $u$ write $Mu = \partial_t\partial_tu - c^2\operatorname{lap} u$; the wave equation is $Mu = 0$. The names $D$, $L_\Lambda$, $M$ are used in this entry only.

The following hold.

1. (Lorentz transformations send solutions to solutions) Let $\Lambda \in \operatorname{O}(1, n)$, $d \in \mathbb{R}^{n+1}$ and $\psi(z) = L_\Lambda z + d$. If $G$ is open in $\mathbb{R}^{n+1}$ and $u : G \to \mathbb{R}$ is twice continuously differentiable, then $u \circ \psi$ is twice continuously differentiable on the open set $\psi^{-1}(G)$ and $M(u \circ \psi) = (Mu) \circ \psi$. In particular, $u$ is a solution of the wave equation on $G$ exactly when $u \circ \psi$ is one on $\psi^{-1}(G)$.
2. (The Lorentz transformation in one direction) Let $v$ be a real number with $|v| < c$ and let $\gamma = (1 - v^2/c^2)^{-1/2}$. The map $\psi(x, t) = (\gamma(x_1 - vt), x_2, \dots, x_n, \gamma(t - vx_1/c^2))$ is $L_\Lambda$ for some $\Lambda \in \operatorname{O}(1, n)$. Hence, if $u$ is a solution of the wave equation on $G$, then $u \circ \psi$ is a solution on $\psi^{-1}(G)$.
3. (Converse) Let $A$ be an invertible real $(n+1) \times (n+1)$ matrix such that $u \circ A$ is a solution for every solution $u$ of the wave equation on $\mathbb{R}^{n+1}$.
   - (i) There is exactly one nonzero real $\alpha$ with $M(w \circ A) = \alpha\,(Mw) \circ A$ for all twice continuously differentiable $w : \mathbb{R}^{n+1} \to \mathbb{R}$.
   - (ii) If $n \ge 2$, then $\alpha > 0$ and $A = \sqrt{\alpha}\,L_\Lambda$ for some $\Lambda \in \operatorname{O}(1, n)$.
   - (iii) If $n = 1$ and $\alpha > 0$, the conclusion of (ii) holds. If $n = 1$ and $\alpha < 0$, let $S$ be the linear map $S(x, t) = (ct, x/c)$; then $A = \sqrt{|\alpha|}\,SL_\Lambda$ for some $\Lambda \in \operatorname{O}(1, 1)$.

   Conversely, for $\beta > 0$ and $\Lambda \in \operatorname{O}(1, n)$ the map $\beta L_\Lambda$ sends every solution to a solution, and for $n = 1$ so does $\beta SL_\Lambda$.
4. (Galilean transformations) Let $0 \ne v \in \mathbb{R}$ and let $F : \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable with $F''$ not the zero function. The functions $u_1(x, t) = F(x_1 - ct)$ and $u_2(x, t) = F(x_1 + ct)$ are solutions of the wave equation, but at least one of $u_1(x - vte_1, t)$ and $u_2(x - vte_1, t)$, their compositions with the Galilean transformation, is not. The first is a solution exactly when $v = -2c$, and the second exactly when $v = 2c$.
:::

## 직관

회전이 $\operatorname{lap}$을 지키는 것은 회전이 길이 $x_1^2 + \dots + x_n^2$을 지키기 때문입니다. 파동방정식의 연산자에는 시각의 미분이 반대 부호로 들어 있으므로, 지켜야 할 것이 $-(ct)^2 + x_1^2 + \dots + x_n^2$으로 바뀝니다. 이것을 지키는 일차 변환이 로런츠 변환입니다. 회전이 공간의 방향을 섞듯이 로런츠 변환은 공간과 시각을 섞습니다.

움직이는 관찰자가 쓸 좌표로 $x - vt$만 바꾸는 갈릴레이 변환이 먼저 떠오릅니다. 그러나 그렇게 하면 오른쪽으로 가는 파동의 속력과 왼쪽으로 가는 파동의 속력이 달라지고, 두 속력이 모두 $c$인 방정식의 해로 남을 수 없습니다. 소리에서는 이것이 이상하지 않습니다. 공기에 대하여 가만히 있는 관찰자가 따로 있기 때문입니다. 진공의 빛에서는 그런 관찰자를 찾을 수 없었고, 그래서 시각까지 함께 바꾸는 (2)의 변환이 필요했습니다. 맥스웰 방정식에서 같은 일을 하는 것이 [[lorentz-invariance-of-maxwell-equations|맥스웰 방정식의 로런츠 불변성]]입니다.

(3)은 이 밖의 일차 변환이 없다는 말입니다. 두 변수를 같은 비율로 늘이는 것이 양수 배 $\sqrt{\alpha}$로 나타나고, 회전과 시각 뒤집기는 이미 $\operatorname{O}(1, n)$에 들어 있습니다. 공간이 한 차원이면 $x$와 $ct$가 부호만 다르게 나타나 둘을 맞바꾸는 것도 허용됩니다. 두 차원부터는 공간의 방향이 시각의 방향보다 많아서 맞바꿀 수 없습니다.

## 증명

:::idea
$(ct, x)$를 좌표로 쓰면 $Mu$는 이계 편도함수의 행렬 $H$와 $J$의 곱의 대각합에 $-c^2$을 곱한 것이다. 일차 사상과 합성하면 $H$가 $\Lambda^TH\Lambda$로 바뀌고, 대각합의 성질로 $\Lambda$를 $J$ 쪽으로 옮긴다. (3)은 $(\langle x, \omega \rangle - ct)^2$이라는 해들만 써서 조건을 빛꼴 벡터의 조건으로 바꾼다.
:::

:::hint
로런츠 군은 전치행렬에 대하여 닫혀 있으므로 $\Lambda J\Lambda^T = J$이다.
:::

:::hint
$k = (-1, \omega)$로 두면 $\langle x, \omega \rangle - ct = \langle k, D(x, t) \rangle$이다. $A$와 합성한 것이 어떤 벡터와의 내적의 제곱이 되는지 본다.
:::

:::proof
$u : G \to \mathbb{R}$가 두 번 연속미분가능할 때 $\tilde{u} = u \circ D^{-1}$는 열린집합 $D(G) \subseteq \mathbb{R}^{1+n}$에서 두 번 연속미분가능하다([[linear-change-of-variables-in-pde|일차 변수 바꾸기]]의 (1)). $X \in D(G)$에서 $(\mu, \nu)$ 성분이 $\partial_\mu\partial_\nu\tilde{u}(X)$인 $(n+1) \times (n+1)$ 행렬을 $H_u(X)$로 쓴다($\mu, \nu \in \{0, \dots, n\}$). $u = \tilde{u} \circ D$이므로 같은 항목의 (1)에 의해 $\partial_t\partial_tu = c^2(\partial_0\partial_0\tilde{u}) \circ D$, $\partial_j\partial_ju = (\partial_j\partial_j\tilde{u}) \circ D$이다. 따라서
$$
Mu = -c^2\operatorname{tr}(JH_u) \circ D \qquad (\dagger)
$$
이다. 오른쪽은 $z$에서의 값이 $-c^2\operatorname{tr}(JH_u(Dz))$인 함수이다.

**합성의 식.** $B$가 $(n+1) \times (n+1)$ 실행렬이고 $d \in \mathbb{R}^{n+1}$, $\psi(z) = Bz + d$라 하자. $N = DBD^{-1}$로 두면 $D\psi(z) = NDz + Dd$이므로, $D(\psi^{-1}(G))$에서 $(u \circ \psi) \circ D^{-1}$은 $X$를 $\tilde{u}(NX + Dd)$로 보내는 함수이다. 일차 변수 바꾸기의 (1)의 (ii)를 행렬로 쓰면 그 이계 편도함수의 행렬은 $N^TH_u(NX + Dd)N$이다. $(\dagger)$와 [[trace-of-product|곱의 대각합]]의 (2)에 의해
$$
\begin{aligned}
&M(u \circ \psi)(z) \\
&= -c^2\operatorname{tr}\bigl(JN^TH_u(D\psi(z))N\bigr) \\
&= -c^2\operatorname{tr}\bigl(NJN^TH_u(D\psi(z))\bigr)
\end{aligned} \quad (\ddagger)
$$
이다.

**1의 증명.** $B = L_\Lambda$이면 $N = \Lambda$이다. 로런츠 군의 (2)에 의해 $\Lambda^T \in \operatorname{O}(1, n)$이므로 $\Lambda J\Lambda^T = J$이고, $(\ddagger)$의 오른쪽은 $(\dagger)$에 의해 $(Mu)(\psi(z))$이다. $L_\Lambda$는 가역이므로 $\psi$는 $\psi^{-1}(G)$를 $G$ 위로 보내고 마지막 문장이 나온다.

**2의 증명.** $\beta = v/c$로 쓰면 $|\beta| < 1$이다. $\mathbf{u} = -\gamma\beta e_1 \in \mathbb{R}^n$에 대하여 $(\gamma, \mathbf{u})$는 [[lorentz-boost|부스트]]의 (8)에서 속도 $-\beta e_1$에 대응하는 벡터이고, (3)에 의해 그 부스트 $\Lambda$는 $\operatorname{O}(1, n)$의 원소이다. 정의에 의해 $\Lambda(ct, x)$의 시간 성분은 $\gamma ct - \gamma\beta x_1 = c\gamma(t - vx_1/c^2)$이다. 공간 성분은 $x$에 $e_1$의
$$
\begin{aligned}
&-\gamma\beta\Bigl(ct - \frac{\gamma\beta x_1}{1 + \gamma}\Bigr) \\
&\quad = -\gamma vt + \frac{\gamma^2\beta^2}{1 + \gamma}x_1
\end{aligned}
$$
배를 더한 것이다. $\gamma^2\beta^2 = \gamma^2 - 1$이므로 $x_1$의 계수는 $1 + (\gamma - 1) = \gamma$이고 첫 성분은 $\gamma(x_1 - vt)$, 나머지는 $x_2, \dots, x_n$이다. 따라서 $\psi = D^{-1}\Lambda D = L_\Lambda$이다. 나머지는 (1)이다.

**3의 증명.** $N = DAD^{-1}$로 둔다. $N$은 가역이다.

*빛꼴 벡터의 조건.* $\omega \in \mathbb{R}^n$이 단위벡터이고 $k = (-1, \omega)$라 하자. $u(x, t) = (\langle x, \omega \rangle - ct)^2 = \langle k, D(x, t) \rangle^2$은 평면파이므로 해이다. $m = N^Tk$로 두면
$$
\begin{aligned}
u(Az) &= \langle k, DAz \rangle^2 = \langle k, NDz \rangle^2 \\
&= \langle m, Dz \rangle^2
\end{aligned}
$$
이다. $m = (m_0, \mathbf{m})$으로 쓰면 이것은 $(m_0ct + \langle \mathbf{m}, x \rangle)^2$이므로 $M(u \circ A) = 2c^2(m_0^2 - \lVert \mathbf{m} \rVert^2) = -2c^2q(m)$이다. 가정에 의해 $q(N^Tk) = 0$이다. 빛꼴 벡터 $(k_0, \mathbf{k})$에서는 $|k_0| = \lVert \mathbf{k} \rVert \ne 0$이므로, 그것은 단위벡터 $\omega = -k_0^{-1}\mathbf{k}$에 대한 $(-1, \omega)$의 $-k_0$배이다. $q$는 이차식이므로 모든 빛꼴 벡터 $k$에서 $q(N^Tk) = 0$이다.

(i) [[proportional-quadratic-forms|빛꼴 벡터와 이차형식의 비례]]의 (2)를 가역행렬 $N^T$에 쓰면 $\alpha \ne 0$이 있어 모든 $X$, $Y$에서 $\eta(N^TX, N^TY) = \alpha\,\eta(X, Y)$이다. $\eta(X, Y) = \langle JX, Y \rangle$이므로 이것은 $NJN^T = \alpha J$와 같다. $(\ddagger)$와 $(\dagger)$에서 $M(w \circ A) = \alpha\,(Mw) \circ A$이다. $w(x, t) = t^2$이면 $Mw = 2$이므로 $\alpha$는 하나뿐이다.

(ii) $n \ge 2$이면 같은 항목의 (3)에 의해 $\alpha > 0$이고 $\alpha^{-1/2}N^T \in \operatorname{O}(1, n)$이다. 로런츠 군의 (2)에 의해 그 전치행렬 $\Lambda = \alpha^{-1/2}N$도 그렇고, $A = D^{-1}ND = \sqrt{\alpha}\,L_\Lambda$이다.

(iii) $\alpha > 0$이면 $\Lambda = \alpha^{-1/2}N$이 $\Lambda J\Lambda^T = J$를 만족하므로 $\Lambda^T \in \operatorname{O}(1, 1)$이고 따라서 $\Lambda \in \operatorname{O}(1, 1)$이다. $\alpha < 0$이라 하자. $K = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$로 두면 $K^T = K$, $K^2 = I_2$, $KJK = -J$이다. $\Lambda = |\alpha|^{-1/2}KN$으로 두면
$$
\begin{aligned}
\Lambda J\Lambda^T &= |\alpha|^{-1}K(NJN^T)K \\
&= -KJK = J
\end{aligned}
$$
이므로 $\Lambda \in \operatorname{O}(1, 1)$이고 $N = \sqrt{|\alpha|}\,K\Lambda$이다. $D^{-1}KD(x, t) = D^{-1}(x, ct) = (ct, x/c) = S(x, t)$이므로 $A = \sqrt{|\alpha|}\,SL_\Lambda$이다.

마지막 문장을 보인다. $(\ddagger)$에서 $\psi = \beta L_\Lambda$이면 $NJN^T = \beta^2J$이고, $n = 1$이고 $\psi = \beta SL_\Lambda$이면 $NJN^T = \beta^2K\Lambda J\Lambda^TK = -\beta^2J$이다. 어느 쪽이든 $Mu = 0$이면 $M(u \circ \psi) = 0$이다.

**4의 증명.** 두 함수는 차례로 $F(x_1 - (v + c)t)$와 $F(x_1 - (v - c)t)$이다. [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (3)의 (ii)에서 $\xi = e_1$로 두면, 첫째가 해인 것은 정확히 $(v + c)^2 = c^2$, 곧 $v(v + 2c) = 0$일 때이고, 둘째가 해인 것은 정확히 $v(v - 2c) = 0$일 때이다. $v \ne 0$이므로 $v = -2c$와 $v = 2c$이고, 둘이 함께 성립하지 않는다.
:::

## 예시와 반례

:::example[움직이는 정상파]
$n = 1$에서 정상파 $u(x, t) = \sin x \cos(ct)$를 (2)의 $\psi$와 합성하면
$$
\begin{aligned}
w(x, t) = &\sin(\gamma(x - vt)) \\
&\cdot \cos\Bigl(\gamma\Bigl(ct - \frac{vx}{c}\Bigr)\Bigr)
\end{aligned}
$$
입니다. $u$가 늘 $0$인 점 $x = m\pi$($m$은 정수)는 $w$에서 $x = vt + m\pi/\gamma$인 점이 됩니다. 마디가 속력 $v$로 움직이고, 마디 사이의 간격은 $\pi$에서 $\pi/\gamma$로 줄었습니다. 로런츠 수축이라 부르는 것이 파동방정식의 해에서 보입니다. 곱을 합으로 고치면
$$
\begin{aligned}
w = \tfrac{1}{2}\bigl(&\sin(\gamma(1 - \tfrac{v}{c})(x + ct)) \\
&+ \sin(\gamma(1 + \tfrac{v}{c})(x - ct))\bigr)
\end{aligned}
$$
입니다. $v > 0$이면 오른쪽으로 가는 파동은 파장이 짧아지고 왼쪽으로 가는 파동은 길어졌습니다.
:::

:::counterexample[공간만 맞바꾸는 것은 되지만 시각과 맞바꾸는 것은 안 된다]
$n = 2$, $c = 1$이고 $u(x, t) = (x_1 - t)^2 + x_2$를 봅니다. $u$는 해입니다. $x_1$과 $t$를 맞바꾸면 $(t - x_1)^2 + x_2$로 여전히 해이지만, 이 해만 보아서는 안 됩니다. $w(x, t) = (x_2 - t)^2$도 해이고, 여기서 $x_1$과 $t$를 맞바꾼 $(x_2 - x_1)^2$은 $\partial_t\partial_t$가 $0$이고 $\operatorname{lap}$이 $4$이므로 해가 아닙니다. $n = 1$이면 맞바꾸기 $S$가 모든 해를 해로 보냅니다.
:::

:::counterexample[속도 2c 로 움직이는 갈릴레이 변환]
$v = -2c$이면 $F(x_1 - ct)$는 $F(x_1 + ct)$로 바뀌어 여전히 해입니다. 앞으로 가던 파동이 뒤로 가는 파동으로 보이는 것입니다. 그래서 갈릴레이 변환이 해를 지키지 않는다는 것을 보이려면 한 해만 보아서는 안 됩니다. 같은 변환에서 $F(x_1 + ct)$는 $F(x_1 + 3ct)$가 되어 해가 아닙니다.
:::

## 확인 질문

:::check[(3)의 결론에서 양수 배 $\sqrt{\alpha}$를 뺄 수 있습니까?]
없습니다. $A = 2I_{n+1}$이면 $u(2x, 2t)$는 $u$가 해일 때마다 해이지만 $2I_{n+1}$은 어떤 $L_\Lambda$와도 같지 않습니다. 이때 $M(w \circ A) = 4\,(Mw) \circ A$이므로 $\alpha = 4$입니다.
:::

:::check[시각 뒤집기 $u(x, -t)$는 (1)의 어떤 $\Lambda$입니까?]
$\Lambda = J = \operatorname{diag}(-1, 1, \dots, 1)$입니다. $J^TJJ = J$이므로 $J \in \operatorname{O}(1, n)$이고, $L_J(x, t) = (x, -t)$입니다.
:::
