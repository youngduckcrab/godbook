---
title: 작용–각 좌표
title_en: Action–Angle Coordinates
aliases: [작용각 변수, 작용–각 변수, 리우빌–아르놀트 정리, action-angle variables, action-angle coordinates, Liouville–Arnold theorem]
kind: theorem
field: mechanics
msc: ["70H06", "37J35", "53D05"]
level: undergrad
summary: 콤팩트 원환면의 둘레에는 심플렉틱 조건을 만족하는 좌표로서, 절반은 원환면 위의 각이고 나머지 절반은 보존량만의 함수인 것이 있다. 이 좌표에서 해밀토니안은 작용만의 함수이고 해는 각이 일정한 빠르기로 늘어나는 운동이다. 작용은 정수 행렬과 상수를 빼면 하나로 정해진다.
requires: [period-lattice-depends-smoothly, compact-level-sets-are-tori, completely-integrable-system, commuting-hamiltonian-flows, canonical-transformation, symplectic-matrix, hamiltonian-system-in-phase-space, poisson-bracket, differential-form, exterior-derivative, closed-and-exact-forms, pullback-of-a-form, pullback-commutes-with-exterior-derivative, poincare-lemma-for-forms, wedge-product, basis-of-alternating-forms, smooth-map-on-a-subset, open-ball, open-set-in-metric-space, connected-space, connected-component, continuous-image-of-connected, locally-constant-function, lattice-in-rn, invertible-matrix-over-a-domain, inverse-function, invertible-matrix, matrix, transpose, partial-derivative, fundamental-theorem-of-calculus-first-form, rules-for-k-times-continuously-differentiable-maps, zero-derivative-on-connected-open-set, compact-space, continuous-image-of-compact, equilibrium-and-stability, jacobian-matrix, star-shaped-open-set-in-rn, invertible-linear-maps]
proof: full
sources:
  - ref: dunajski-integrable-systems
    loc: "1.2절, Theorem 1.2.2 와 증명, 진동자의 예, pp.9–14"
    checked: original
    note: "출처는 보존량을 운동량에 대해 풀 수 있다고 가정하고 생성함수의 편도함수로 각을 정한다. 여기서는 그 가정 없이 표준 심플렉틱 형식을 당겨 계수를 계산하고, 푸앵카레 보조정리로 작용과 각의 보정을 얻는다. 출처의 작용은 순환 곡선을 따른 적분으로 정의한다. p.11 은 보존량을 그대로 작용으로 두면 일반적으로 정준변환이 되지 않는다고 적는데, 반례 '보존량을 그대로 작용으로 쓰면'이 그 예이다. 예시 '진동자의 작용과 각'은 출처의 pp.13–14 에 있다."
  - ref: cannas-symplectic-geometry
    loc: "5.5절, Theorem 5.14 의 (b), pp.71–72"
    checked: original
    note: "출처는 작용 좌표가 있다는 것을 진술하고 증명은 다른 문헌에 맡긴다. p.72 는 작용 좌표가 보통은 주어진 보존량과 다르다고 적는데, 반례 '보존량을 그대로 작용으로 쓰면'과 같은 사실이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.4절, 식 (8.70)–(8.75), pp.244–245; 식 (8.80), p.246"
    checked: original
    note: "출처는 자유도가 1 인 진동에서 작용을 적분으로 정하고 생성함수로 각을 얻는다. 자유도가 n 일 때는 원환면의 순환 곡선을 따른 적분과 생성함수로 정한다고 적고 자세한 것은 다른 문헌에 맡긴다. 식 (8.80)은 예시 '진동자의 작용과 각'의 좌표이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인(독립 검토 없음). 정칙점·콤팩트 조건이 빠진 설명 문장과 각운동량이 음수일 때 틀린 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathcal{D}$는 $\mathbb{R}^{2n}$의 [[open-set-in-metric-space|열린집합]]이며, $f = (f_1, \dots, f_n) : \mathcal{D} \to \mathbb{R}^n$은 [[smooth-map-on-a-subset|매끄럽고]] 모든 괄호 $\{f_i, f_j\}$가 $0$이라 하자. 심플렉틱 조건은 [[canonical-transformation|정준변환]], 준위집합 $M_y$는 [[completely-integrable-system|완전 적분가능계]], 주기 격자는 [[compact-level-sets-are-tori|콤팩트 준위집합은 원환면]]의 것이다.

**작용–각 좌표.** $\mathcal{U} \subseteq \mathcal{D}$가 열린집합이고 $D \subseteq \mathbb{R}^n$이 공집합이 아닌 [[connected-space|연결]] 열린집합이라 하자. $\mathbb{R}^n \times D$의 점을 $(\phi, I)$로 쓰고 $\phi$를 자리, $I$를 운동량으로 보아 $\mathbb{R}^{2n}$의 열린집합으로 본다. 매끄러운 전사 $\Psi : \mathbb{R}^n \times D \to \mathcal{U}$가 다음 세 조건을 만족할 때, 정확히 그때 $\Psi$를 $f$에 대한 $\mathcal{U}$ 위의 **작용–각 좌표**(action–angle coordinates)라 하고, $I$를 **작용**(action), $\phi$를 **각**(angle)이라 한다.

- (a) $\Psi$는 심플렉틱 조건을 만족한다. 곧 $\Psi^*\omega_0 = d\phi_1 \wedge dI_1 + \cdots + d\phi_n \wedge dI_n$이다.
- (b) $\Psi(\phi, I) = \Psi(\phi', I')$인 것은 정확히 $I = I'$이고 $\phi - \phi' \in 2\pi\mathbb{Z}^n$일 때이다.
- (c) $D$에서 $\mathbb{R}^n$의 열린집합으로의 매끄러운 미분동형 $\eta$가 있어 $f(\Psi(\phi, I)) = \eta(I)$이다.

(b)에 의해 $I$는 $\mathcal{U}$ 위의 함수이고, (c)에 의해 $I = \eta^{-1}(f)$이다. 변분법의 작용은 곡선에 수를 대응시키는 적분이고 군의 작용은 또 다른 말이다. 이 항목의 작용은 좌표의 이름이다. 다음이 성립한다.

1. (있다) $K$가 $M_c$의 콤팩트인 [[connected-component|연결 성분]]이고 그 모든 점이 $f$의 정칙점이라 하자. $\hat v_1, \dots, \hat v_n : B \to \mathbb{R}^n$이 [[period-lattice-depends-smoothly|주기 격자의 매끄러운 의존]]의 것이면, $K$를 품는 열린집합 $\mathcal{U}$ 위의 작용–각 좌표 $\Psi : \mathbb{R}^n \times D \to \mathcal{U}$로서 $\eta(D) \subseteq B$이고, $\eta(D)$에서 정의된 매끄러운 사상 $I = \eta^{-1}$이 모든 $i$, $k$에서
   $$
   2\pi\,\frac{\partial I_i}{\partial y_k}(y) = \hat v_i(y)_k
   $$
   를 만족하는 것이 있다. 오른쪽은 $\hat v_i(y)$의 $k$번째 성분이다.
2. (운동) $\Psi$가 $\mathcal{U}$ 위의 작용–각 좌표이고, $H : \mathcal{D} \to \mathbb{R}$가 매끄러우며 모든 $i$에서 $\{H, f_i\} = 0$이라 하자. 그러면 매끄러운 $h : D \to \mathbb{R}$가 있어 $H(\Psi(\phi, I)) = h(I)$이다. $\Psi(\phi_0, I_0)$에서 출발한 $x' = X_H(x)$의 최대 해는 모든 실수 $t$에서 정의되고 그 값은
   $$
   \Psi(\phi_0 + t\operatorname{grad} h(I_0),\ I_0)
   $$
   이다.
3. (작용의 미분과 주기 격자) $\Psi$가 $\mathcal{U}$ 위의 작용–각 좌표이고 $\eta$가 (c)의 것이며 $y \in \eta(D)$라 하자. $\Psi(\mathbb{R}^n \times \{\eta^{-1}(y)\})$은 $M_y$의 콤팩트인 연결 성분이고 그 모든 점은 정칙점이다. $I = \eta^{-1}$일 때 벡터
   $$
   2\pi\Bigl(\frac{\partial I_i}{\partial y_1}(y), \dots, \frac{\partial I_i}{\partial y_n}(y)\Bigr)
   $$
   를 $i = 1, \dots, n$에 대하여 늘어놓으면 이 성분의 주기 격자의 [[lattice-in-rn|ℤ-기저]]이다.
4. (작용의 유일성) $\Psi$와 $\widetilde{\Psi}$가 같은 $f$에 대한 같은 $\mathcal{U}$ 위의 작용–각 좌표이면, [[invertible-matrix-over-a-domain|행렬]] $N \in GL_n(\mathbb{Z})$와 $\kappa \in \mathbb{R}^n$이 있어 $\mathcal{U}$에서 두 작용은
   $$
   \widetilde{I} = NI + \kappa
   $$
   로 이어진다.
:::

:::english
Let $n$ be a natural number, $\mathcal{D}$ an open subset of $\mathbb{R}^{2n}$, and $f = (f_1, \dots, f_n) : \mathcal{D} \to \mathbb{R}^n$ smooth with all brackets $\{f_i, f_j\}$ equal to $0$. The symplectic condition, the level sets $M_y$ and period lattices are as defined earlier.

**Action–angle coordinates.** Let $\mathcal{U} \subseteq \mathcal{D}$ be open and $D \subseteq \mathbb{R}^n$ a nonempty connected open set. We write points of $\mathbb{R}^n \times D$ as $(\phi, I)$ and regard this set as an open subset of $\mathbb{R}^{2n}$ with $\phi$ as position and $I$ as momentum. A smooth surjection $\Psi : \mathbb{R}^n \times D \to \mathcal{U}$ is called **action–angle coordinates** on $\mathcal{U}$ for $f$ exactly when the following three conditions hold; $I$ is then called the **action** and $\phi$ the **angle**.

- (a) $\Psi$ satisfies the symplectic condition. That is, $\Psi^*\omega_0 = d\phi_1 \wedge dI_1 + \cdots + d\phi_n \wedge dI_n$.
- (b) $\Psi(\phi, I) = \Psi(\phi', I')$ exactly when $I = I'$ and $\phi - \phi' \in 2\pi\mathbb{Z}^n$.
- (c) There is a smooth diffeomorphism $\eta$ from $D$ onto an open subset of $\mathbb{R}^n$ with $f(\Psi(\phi, I)) = \eta(I)$.

By (b), $I$ is a function on $\mathcal{U}$, and by (c), $I = \eta^{-1}(f)$. The action in the calculus of variations is an integral assigning a number to a curve, and a group action is yet another notion. Here the action is the name of a coordinate. The following hold.

1. (Existence) Let $K$ be a compact connected component of $M_c$ all of whose points are regular points of $f$. If $\hat v_1, \dots, \hat v_n : B \to \mathbb{R}^n$ are as in the theorem on smooth dependence of the period lattice, then there are action–angle coordinates $\Psi : \mathbb{R}^n \times D \to \mathcal{U}$ on an open set $\mathcal{U}$ containing $K$ such that $\eta(D) \subseteq B$ and the smooth map $I = \eta^{-1}$ on $\eta(D)$ satisfies, for all $i$, $k$,
   $$
   2\pi\,\frac{\partial I_i}{\partial y_k}(y) = \hat v_i(y)_k.
   $$
   The right-hand side is the $k$th component of $\hat v_i(y)$.
2. (The motion) Let $\Psi$ be action–angle coordinates on $\mathcal{U}$ and let $H : \mathcal{D} \to \mathbb{R}$ be smooth with $\{H, f_i\} = 0$ for every $i$. Then there is a smooth $h : D \to \mathbb{R}$ with $H(\Psi(\phi, I)) = h(I)$. The maximal solution of $x' = X_H(x)$ starting at $\Psi(\phi_0, I_0)$ is defined for every real $t$, and its value is
   $$
   \Psi(\phi_0 + t\operatorname{grad} h(I_0),\ I_0).
   $$
3. (Derivatives of the actions and the period lattice) Let $\Psi$ be action–angle coordinates on $\mathcal{U}$, let $\eta$ be as in (c), and let $y \in \eta(D)$. Then $\Psi(\mathbb{R}^n \times \{\eta^{-1}(y)\})$ is a compact connected component of $M_y$ and all its points are regular points. With $I = \eta^{-1}$, the vectors
   $$
   2\pi\Bigl(\frac{\partial I_i}{\partial y_1}(y), \dots, \frac{\partial I_i}{\partial y_n}(y)\Bigr),
   $$
   listed for $i = 1, \dots, n$, form a $\mathbb{Z}$-basis of the period lattice of this component.
4. (Uniqueness of the actions) If $\Psi$ and $\widetilde{\Psi}$ are action–angle coordinates on the same $\mathcal{U}$ for the same $f$, then there are a matrix $N \in GL_n(\mathbb{Z})$ and $\kappa \in \mathbb{R}^n$ such that on $\mathcal{U}$ the two actions are related by
   $$
   \widetilde{I} = NI + \kappa.
   $$
:::

## 직관

원환면의 이웃을 각 $\theta$와 보존량의 값 $y$로 나타내는 좌표는 이미 있습니다. 그런데 이 좌표에서는 해밀턴 방정식의 꼴이 깨집니다. $y$를 $1$만큼 바꿀 때와 $\theta$를 $1$만큼 바꿀 때의 눈금이 서로 맞지 않기 때문입니다. 이 정리는 눈금을 두 번 고칩니다.

첫째로 $y$의 눈금을 고칩니다. 심플렉틱 형식을 $(\theta, y)$로 쓰면 $d\theta_i \wedge dy_k$의 계수가 $\hat v_i(y)_k/2\pi$입니다. 이 계수들이 어떤 함수 $I_i(y)$의 편도함수라면 $\sum_k(\hat v_i(y)_k/2\pi)\,dy_k$를 $dI_i$로 쓸 수 있습니다. 그런 함수가 있는 까닭은 심플렉틱 형식이 닫힌 형식이라는 데 있습니다. 곧 새 눈금 $I_i$는 $y$를 바꿀 때 주기를 $2\pi$로 나눈 만큼의 빠르기로 늘어나는 양입니다.

둘째로 각의 출발점을 고칩니다. 원환면마다 $\theta = 0$인 점을 $\sigma(y)$로 정했는데 이 선택은 임의였습니다. 형식에 남아 있는 $dy_k \wedge dy_l$ 항이 이 임의성의 자취이고, 원환면마다 각의 출발점을 $\gamma(y)$만큼 옮기면 사라집니다.

그러고 나면 해밀토니안은 $I$만의 함수입니다. 해밀턴 방정식 $\phi' = \operatorname{grad} h(I)$, $I' = 0$은 바로 풀립니다. 완전 적분가능이라는 이름은 여기에서 뜻을 얻습니다.

$\Psi$를 원환면이 아니라 $\mathbb{R}^n \times D$에서 정의한 것은 편의를 위한 것입니다. 각을 $2\pi$마다 같은 것으로 보는 대신, $2\pi$만큼 다른 각이 같은 점으로 간다고 (b)에 적었습니다. 그러면 보통의 미분형식과 정준변환의 정리를 그대로 쓸 수 있습니다.

## 증명

:::idea
$\Phi(\theta, y)$로 $\omega_0$을 당기면 $\sum a_{ik}(y)\,d\theta_i \wedge dy_k + \sum b_{kl}\,dy_k \wedge dy_l$이다. 외미분이 $0$이라는 것과 $\theta$에 관한 주기성에서 $\sum_k a_{ik}\,dy_k$와 $\sum b_{kl}\,dy_k \wedge dy_l$이 $y$만의 닫힌 형식임을 얻고, 공 위에서 푸앵카레 보조정리를 쓴다.
:::

:::hint
$\omega_0(X_{f_l}, w) = df_l(w)$이고 $f_l(\Phi(\theta, y)) = y_l$이다.
:::

:::hint
$\theta_i$에 대한 편도함수가 $\theta$에 의존하지 않는 함수이고 $\theta_i$에 대하여 $2\pi$-주기이면 그 편도함수는 $0$이다.
:::

:::hint
$b = d\beta$이고 $\beta = \sum \gamma_i\,dI_i$이면 $\sum d\theta_i \wedge dI_i + b = \sum d(\theta_i + \gamma_i) \wedge dI_i$이다.
:::

:::proof
**(1)** 첫째, 당김의 계수를 구한다. $\Phi : \mathbb{R}^n \times B \to \mathcal{D}$와 $\hat v_i$를 주기 격자의 매끄러운 의존의 것이라 하자. $X_F = \mathbb{J}\operatorname{grad} F$이므로 모든 $w \in \mathbb{R}^{2n}$에서
$$
\begin{aligned}
\omega_0(X_F, w) &= \langle \mathbb{J}\operatorname{grad} F, \mathbb{J}w \rangle \\
&= \langle \operatorname{grad} F, w \rangle
\end{aligned}
\qquad (1)
$$
이다. $a_{ik}(y) = \hat v_i(y)_k/2\pi$로 두면 [[commuting-hamiltonian-flows|교환하는 해밀턴 흐름]]의 (5)의 (ii)에 의해 $\partial_{\theta_i}\Phi = \sum_{k=1}^{n} a_{ik}(y)X_{f_k}(\Phi)$이다. $\omega_0(X_{f_k}, X_{f_l}) = \{f_k, f_l\} = 0$이므로
$$
\omega_0(\partial_{\theta_i}\Phi, \partial_{\theta_j}\Phi) = 0
$$
이다. $f_l(\Phi(\theta, y)) = y_l$이므로 식 (1)에 의해 $\omega_0(X_{f_l}, \partial_{y_k}\Phi) = \partial_{y_k}(f_l \circ \Phi)$는 $k = l$이면 $1$이고 아니면 $0$이다. 따라서
$$
\omega_0(\partial_{\theta_i}\Phi, \partial_{y_k}\Phi) = a_{ik}(y)
$$
이다. $k < l$일 때 $b_{kl} = \omega_0(\partial_{y_k}\Phi, \partial_{y_l}\Phi)$라 하면 [[pullback-of-a-form|형식의 당김]]의 (6)에 의해
$$
\begin{aligned}
\Phi^*\omega_0 &= \sum_{i, k = 1}^{n} a_{ik}\,d\theta_i \wedge dy_k \\
&\quad + \sum_{k < l} b_{kl}\,dy_k \wedge dy_l
\end{aligned}
\qquad (2)
$$
이다. $a_{ik}$는 $y$만의 매끄러운 함수이고, $b_{kl}$은 $(\theta, y)$의 매끄러운 함수로 각 $\theta_i$에 대하여 $2\pi$-주기이다. $n = 1$이면 둘째 합이 없다.

둘째, $\omega_0$은 상수 형식이므로 $d\omega_0 = 0$이고, [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]]의 (3)의 (i)에 의해 $d(\Phi^*\omega_0) = 0$이다. $k < l$일 때 $d\theta_i \wedge dy_k \wedge dy_l$의 계수를 [[exterior-derivative|외미분]]의 (2)의 (ii)로 계산하면
$$
\partial_{\theta_i}b_{kl} - \partial_{y_k}a_{il} + \partial_{y_l}a_{ik} = 0 \qquad (3)
$$
이다. 따라서 $\partial_{\theta_i}b_{kl}$은 $\theta$에 의존하지 않는다. $\theta_i$를 $0$에서 $2\pi$까지 적분하면 주기성에 의해 $0$이므로 $\partial_{\theta_i}b_{kl} = 0$이다. $\mathbb{R}^n$에서 모든 $\theta_i$에 대한 편도함수가 $0$이므로 $b_{kl}$은 $y$만의 함수이고, 식 (3)에 의해
$$
\partial_{y_k}a_{il} = \partial_{y_l}a_{ik} \qquad (4)
$$
이다. $y$만의 $2$-형식 $b = \sum_{k < l} b_{kl}\,dy_k \wedge dy_l$은 $B$ 위의 형식으로 보아도 닫힌 형식이다. $dy_k \wedge dy_l \wedge dy_m$의 계수가 $\Phi^*\omega_0$의 외미분의 같은 계수이기 때문이다.

셋째, 작용을 정한다. 식 (4)에 의해 $1$-형식 $\sum_{k} a_{ik}\,dy_k$는 $B$ 위의 닫힌 형식이다. 공은 별 모양이므로 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (3)과 (1)의 (ii)에 의해 매끄러운 함수 $\hat I_i : B \to \mathbb{R}$와 매끄러운 $1$-형식 $\beta = \sum_{k} \beta_k\,dy_k$가 있어
$$
\begin{aligned}
d\hat I_i &= \sum_{k=1}^{n} a_{ik}\,dy_k, \\
d\beta &= b
\end{aligned}
$$
이다. $n = 1$이면 $b = 0$이고 $\beta = 0$으로 둔다. $\hat v_i(y)$들이 일차독립이므로 행렬 $(a_{ik}(y))$는 가역이고, 이것은 $\hat I = (\hat I_1, \dots, \hat I_n)$의 야코비 행렬이다. 부분집합 위의 매끄러운 사상의 (1)의 (iii)에 의해 $\hat I$는 $c$를 품는 열린집합 $B_1 \subseteq B$에서 $\hat I(c)$를 품는 열린집합으로의 매끄러운 미분동형이다. $B_1$을 $\hat I(c)$ 둘레의 열린 공의 역상으로 줄여 $D = \hat I(B_1)$이 열린 공이라 해도 된다. $\eta : D \to B_1$을 그 역이라 하자.

넷째, 각을 고친다. $(a_{ik})$가 가역이므로 $\beta_k = \sum_{i} \gamma_ia_{ik}$인 매끄러운 함수 $\gamma_i : B_1 \to \mathbb{R}$가 정확히 하나씩 있고 $\beta = \sum_{i} \gamma_i\,d\hat I_i$이다. $b = d\beta = \sum_{i} d\gamma_i \wedge d\hat I_i$이므로 식 (2)는 $\mathbb{R}^n \times B_1$에서
$$
\begin{aligned}
&\Phi^*\omega_0 \\
&\ = \sum_{i=1}^{n} (d\theta_i \wedge d\hat I_i + d\gamma_i \wedge d\hat I_i) \\
&\ = \sum_{i=1}^{n} d(\theta_i + \gamma_i) \wedge d\hat I_i
\end{aligned}
\quad (5)
$$
이 된다. $\chi(\phi, I) = (\phi - \gamma(\eta(I)), \eta(I))$라 하고
$$
\begin{aligned}
\Psi(\phi, I) &= \Phi(\chi(\phi, I)) \\
&= \Phi(\phi - \gamma(\eta(I)),\ \eta(I))
\end{aligned}
$$
라 하자. $\chi : \mathbb{R}^n \times D \to \mathbb{R}^n \times B_1$은 매끄러운 전단사이다. 함수 $\theta_i + \gamma_i(y)$와 $\hat I_i(y)$에 $\chi$를 합성하면 $\phi_i$와 $I_i$이므로, 형식의 당김의 (2), (3), (4)의 (i)과 식 (5)에 의해
$$
\Psi^*\omega_0 = \chi^*(\Phi^*\omega_0) = \sum_{i=1}^{n} d\phi_i \wedge dI_i
$$
이다. 정준변환의 (1)에 의해 이것이 (a)이다.

$\mathcal{U} = \Phi(\mathbb{R}^n \times B_1)$이라 하면 $\Psi$는 $\mathcal{U}$로의 전사이고, $\Phi$가 열린집합을 열린집합으로 보내므로 $\mathcal{U}$는 $K$를 품는 열린집합이다. $f(\Psi(\phi, I)) = \eta(I)$이므로 (c)가 성립한다. $\Psi(\phi, I) = \Psi(\phi', I')$이면 주기 격자의 매끄러운 의존의 (3)에 의해 $\eta(I) = \eta(I')$이고 두 $\theta$의 차이가 $2\pi\mathbb{Z}^n$에 든다. $I = I'$이고 $\gamma(\eta(I))$가 같으므로 차이는 $\phi - \phi'$이다. 거꾸로도 같다. 곧 (b)가 성립한다. $\eta^{-1} = \hat I$이므로 진술의 등식은 $a_{ik}$의 정의이다.

**준비.** (2)와 (3)에서 $\Psi$는 $\mathcal{U}$ 위의 작용–각 좌표이다. (a)에 의해 모든 점에서 $D\Psi$가 가역이므로 $\Psi$는 열린집합을 열린집합으로 보낸다. $\Psi$는 심플렉틱 조건을 만족하므로 정준변환의 (4)의 (i)에 의해, $F : \mathcal{U} \to \mathbb{R}$가 매끄러울 때 $F \circ \Psi$의 해밀턴 방정식의 해를 $\Psi$로 옮기면 $F$의 해밀턴 방정식의 해이다. 특히 $F \circ \Psi$가 $I$만의 함수 $k(I)$이면 그 방정식은 $\phi' = \operatorname{grad} k(I)$, $I' = 0$이므로, $\Psi(\phi_0, I_0)$에서 출발한 $x' = X_F(x)$의 해는
$$
\Psi(\phi_0 + t\operatorname{grad} k(I_0),\ I_0) \quad (6)
$$
이고 모든 실수 $t$에서 정의된다. $f_k \circ \Psi = \eta_k(I)$이므로 $f_k$에 이것을 쓰면 $a \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
&g^a(\Psi(\phi, I)) = \Psi(\phi + w,\ I), \\
&w = \sum_{k=1}^{n} a_k\operatorname{grad} \eta_k(I)
\end{aligned}
\qquad (7)
$$
이다. $g^a(x)$는 교환하는 해밀턴 흐름의 것이다.

**(2)** $H \circ \Psi = \widetilde{H}$라 하자. 정준변환의 (1)의 (라)에 의해 $\{\widetilde{H}, \eta_k(I)\} = \{H, f_k\} \circ \Psi = 0$이다. $\eta_k(I)$는 $\phi$에 의존하지 않으므로 이 등식은
$$
\sum_{i=1}^{n} \frac{\partial \widetilde{H}}{\partial \phi_i}\,\frac{\partial \eta_k}{\partial I_i} = 0
$$
이다. $k = 1, \dots, n$에 대하여 모은 연립방정식의 계수는 $\eta$의 야코비 행렬이고 가역이므로 $\widetilde{H}$의 $\phi_i$에 대한 편도함수는 모두 $0$이다. 따라서 $\widetilde{H}(\phi, I) = \widetilde{H}(0, I)$이고, 이것을 $h(I)$라 하면 매끄럽다. 식 (6)에서 $F = H$, $k = h$로 두면 나머지를 얻는다. 모든 실수에서 정의된 해이므로 최대 해이다.

**(3)** $I_0 = \eta^{-1}(y)$이고 $L = \Psi(\mathbb{R}^n \times \{I_0\})$이라 하자. (b)에 의해 $L$은 $[0, 2\pi]^n \times \{I_0\}$의 상이므로 콤팩트이고, $\mathbb{R}^n$의 연속 상이므로 연결이다. $f(\Psi(\phi, I)) = y$인 것은 정확히 $I = I_0$일 때이므로 $L = \mathcal{U} \cap M_y$는 $M_y$에서 열린집합이고, 콤팩트이므로 닫힌집합이다. 따라서 $L$은 $M_y$의 연결 성분이다. $f \circ \Psi$의 전미분이 전사이므로 $L$의 모든 점은 정칙점이다.

$Y$를 $(k, i)$ 성분이 $\partial \eta_k/\partial I_i(I_0)$인 행렬이라 하자. 식 (7)과 (b)에 의해 $a$가 $L$의 주기 격자의 원소인 것은 정확히 $Y^Ta = 2\pi m$인 $m \in \mathbb{Z}^n$이 있을 때이다. $\eta^{-1} = I$의 $y$에서의 야코비 행렬은 $Y^{-1}$이고 그 $(i, k)$ 성분은 $\partial I_i/\partial y_k$이다. 따라서
$$
\begin{aligned}
a &= 2\pi(Y^{-1})^Tm \\
&= \sum_{i=1}^{n} m_i \cdot 2\pi\Bigl(\frac{\partial I_i}{\partial y_1}, \dots, \frac{\partial I_i}{\partial y_n}\Bigr)
\end{aligned}
$$
이다. 진술의 벡터들은 가역행렬의 행의 실수배이므로 일차독립이고, 주기 격자의 $\mathbb{Z}$-기저이다.

**(4)** $\eta(D) = f(\mathcal{U}) = \widetilde{\eta}(\widetilde{D})$이고 이것은 연결 열린집합이다. 이 집합을 $E$, $\eta^{-1}$과 $\widetilde{\eta}^{-1}$을 $I$, $\widetilde{I}$라 하자. $y \in E$이면 (3)의 연결 성분은 두 좌표에서 모두 $\mathcal{U} \cap M_y$이므로 같다. $I$와 $\widetilde{I}$의 $y$에서의 야코비 행렬을 $S(y)$, $\widetilde{S}(y)$라 하면, (3)에 의해 $2\pi S(y)$의 행들과 $2\pi\widetilde{S}(y)$의 행들은 같은 격자의 $\mathbb{Z}$-기저이다. [[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (ii)에 의해 $\widetilde{S}(y) = N(y)S(y)$인 $N(y) \in GL_n(\mathbb{Z})$가 있다. $N(y) = \widetilde{S}(y)S(y)^{-1}$의 성분은 연속이고 정수이므로 국소 상수 함수이고, $E$가 연결이므로 [[locally-constant-function|국소 상수 함수]]의 (3)에 의해 상수 행렬 $N$이다. $\widetilde{I} - NI$의 야코비 행렬이 $E$에서 $0$이므로 이 사상은 상수 $\kappa$이다.
:::

## 예시와 반례

:::example[진동자의 작용과 각]
$n = 1$이고 $f_1 = \tfrac{1}{2}(p^2 + \nu^2q^2)$, $\nu > 0$이라 합시다. 주기가 $2\pi/\nu$이므로 (1)의 등식은 $I'(y) = 1/\nu$이고 $I = y/\nu$로 둘 수 있습니다. 실제로
$$
\begin{aligned}
\Psi(\phi, I) = \Bigl(&\sqrt{2I/\nu}\,\sin\phi, \\
&\sqrt{2I\nu}\,\cos\phi\Bigr)
\end{aligned}
$$
는 $I > 0$에서 원점을 뺀 평면으로의 작용–각 좌표입니다. $h(I) = \nu I$이므로 $\phi' = \nu$입니다.
:::

:::example[각의 출발점을 고치는 항]
$n = 2$이고 $f_1 = \tfrac{1}{2}(p_1^2 + q_1^2)$, $f_2 = \tfrac{1}{2}(p_2^2 + q_2^2)$이라 합시다. $\Psi_1$과 $\Psi_2$가 두 진동자의 작용–각 좌표일 때, 첫째 진동자의 출발점을 $\phi_1 = y_2$인 점으로 둡시다. 곧 $\theta_1 = \phi_1 - y_2$, $\theta_2 = \phi_2$입니다. 그러면
$$
\begin{aligned}
&d\phi_1 \wedge dy_1 + d\phi_2 \wedge dy_2 \\
&\quad = d\theta_1 \wedge dy_1 + d\theta_2 \wedge dy_2 \\
&\qquad - dy_1 \wedge dy_2
\end{aligned}
$$
이므로 식 (2)에 $dy_1 \wedge dy_2$ 항이 생깁니다. 증명의 $\gamma$가 이 항을 지웁니다. 여기에서는 $\gamma = (y_2, 0)$으로 둘 수 있습니다.
:::

:::counterexample[보존량을 그대로 작용으로 쓰면]
$f_1 = \tfrac{1}{2}(p^2 + \nu^2q^2)$이고 $\nu \ne 1$이라 합시다. $y = f_1$을 운동량 자리에 놓고 각을 $2\pi$-주기로 두면 $dq \wedge dp = \nu^{-1}\,d\theta \wedge dy$이므로 심플렉틱 조건이 깨집니다. 각을 $\nu^{-1}$배로 바꾸면 심플렉틱 조건은 맞지만 주기가 $2\pi$가 아니게 되어 (b)가 깨집니다. 두 조건을 함께 만족하는 것은 $\pm y/\nu$에 상수를 더한 것뿐입니다.
:::

:::counterexample[원환면마다 다른 좌표를 하나로 이을 수 없을 때]
$n = 1$이고 $f_1 = \tfrac{1}{2}p^2 - \tfrac{1}{2}q^2 + \tfrac{1}{4}q^4$이라 합시다. 에너지가 음수인 닫힌 곡선은 $q > 0$인 쪽과 $q < 0$인 쪽에 하나씩 있습니다. 에너지가 음수이고 정칙점인 점 전체를 $\mathcal{U}$로 하는 작용–각 좌표는 없습니다. (3)에 의해 $\mathcal{U} \cap M_y$는 $M_y$의 연결 성분 하나여야 하는데 여기에서는 둘이기 때문입니다. $q > 0$인 쪽만 $\mathcal{U}$로 하면 됩니다. (1)은 원환면 하나의 둘레에 대한 정리입니다.
:::

## 확인 질문

:::check[작용–각 좌표에서 해밀토니안이 작용만의 함수라는 것은 어디에서 나오는가?]
$\{H, f_k\} = 0$에서 나옵니다. $H$가 모든 $f_k$의 흐름을 따라 일정하고, 이 흐름들은 각을 모든 방향으로 움직이므로 $H$는 각에 의존할 수 없습니다. (2)의 증명은 이것을 새 좌표의 푸아송 괄호로 적은 것입니다.
:::

:::check[n = 1 일 때 (4)의 행렬 N 은 무엇이 될 수 있는가? 부호가 바뀌는 까닭은 무엇인가?]
$GL_1(\mathbb{Z})$의 원소는 $1$과 $-1$뿐이므로 $\widetilde{I} = \pm I + \kappa$입니다. $\Psi(\phi, I)$에서 $\phi$와 $I$의 부호를 함께 바꾸면 $d\phi \wedge dI$가 그대로이므로 다시 작용–각 좌표입니다. 각을 반대 방향으로 재면 작용의 부호도 바뀝니다.
:::
