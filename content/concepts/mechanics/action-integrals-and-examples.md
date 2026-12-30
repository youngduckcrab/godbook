---
title: 작용 적분과 예
title_en: Action Integrals and Examples
aliases: [작용 적분, 케플러 문제의 작용–각 좌표, 에너지에 따른 넓이의 변화율, action integrals, action variables of the Kepler problem]
kind: theorem
field: mechanics
msc: ["70H06", "70F05", "37J35"]
level: undergrad
summary: 작용은 원환면의 각 하나를 한 바퀴 도는 닫힌 곡선을 따라 운동량을 자리에 대해 적분한 값을 2π 로 나눈 것이다. 자유도가 1 이면 그 적분을 에너지로 미분한 것이 주기이다. 조화 진동자와 평면의 케플러 문제의 작용을 구하고, 케플러 문제의 타원 운동이 모두 주기해인 까닭을 진동수에서 읽는다.
requires: [action-angle-coordinates, period-lattice-depends-smoothly, compact-level-sets-are-tori, completely-integrable-system, commuting-hamiltonian-flows, canonical-transformation, elliptic-kepler-motion, laplace-runge-lenz-vector, angular-momentum-brackets, orbit-of-an-autonomous-system, signed-area-of-periodic-curve, periodic-curve, differential-form, exterior-derivative, pullback-of-a-form, pullback-commutes-with-exterior-derivative, parameter-integral-on-an-open-set, fundamental-theorem-of-calculus-first-form, zero-derivative-on-connected-open-set, riemann-integral, smooth-map-on-a-subset, open-set-in-metric-space, lattice-in-rn, connected-component, connected-space, continuous-image-of-connected, continuous-image-of-compact, compact-space, cosine-and-sine, periodicity-of-trigonometric-functions, inverse-cosine, square-root-exists, hamiltonian-system-in-phase-space, poisson-bracket, first-integrals-and-hamiltonian-symmetry, change-of-variables, real-power]
proof: full
sources:
  - ref: dunajski-integrable-systems
    loc: "1.2절, 식 (1.2.6), p.11; 식 (1.2.7), p.13; 진동자와 케플러 문제의 예, pp.13–16; 5.1절, 문제 3, p.77"
    checked: original
    note: "출처는 작용을 순환 곡선을 따른 적분으로 정의하고, 여기서는 심플렉틱 조건으로 정의한 작용이 상수를 빼면 이 적분과 같음을 증명한다. 출처는 케플러 문제의 작용을 극좌표의 적분으로 계산해 각운동량과 반지름 방향의 작용을 쓴다. 여기서는 주기 격자의 기저를 구해 얻고, 에너지에만 의존하는 작용과 각운동량을 쓴다. 출처의 두 작용과, 해밀토니안이 두 작용의 합만의 함수라 두 진동수가 같다는 것은 예시 '다른 작용을 고르면'에 있다. (3)의 작용은 출처의 p.13 과 같다."
  - ref: cannas-symplectic-geometry
    loc: "5.5절, Examples 2, p.71"
    checked: original
    note: "출처는 구면 진자에서 두 보존량의 미분이 일차종속인 점의 해가 두 흐름의 공통 자취이고 수평인 원을 돈다고 적는다. 반례 '원 궤도는 (4)의 영역에 들지 않는다'와 같은 발상이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.4절, 식 (8.70), (8.71), p.244; 식 (8.80), 문제 8.17, p.246"
    checked: original
    note: "출처는 자유도가 1 인 진동에서 작용을 에너지로 미분하면 주기를 2π 로 나눈 것이라고 적분을 미분해 보인다. (2)와 같은 등식이다. 식 (8.80)과 문제 8.17 은 (3)의 진동자이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인(독립 검토 없음). 정칙점·콤팩트 조건이 빠진 설명 문장과 각운동량이 음수일 때 틀린 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
작용–각 좌표 $\Psi : \mathbb{R}^n \times D \to \mathcal{U}$와 조건 (a), (b), (c)는 [[action-angle-coordinates|작용–각 좌표]]의 것이고, $e_1, \dots, e_n$은 $\mathbb{R}^n$의 표준기저이다. 정칙점과 $M_y$는 [[completely-integrable-system|완전 적분가능계]], 주기 격자는 [[compact-level-sets-are-tori|콤팩트 준위집합은 원환면]], 주기해와 가장 작은 주기는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 것이다. 다음이 성립한다.

1. (작용 적분) $\Psi$가 $f$에 대한 $\mathcal{U}$ 위의 작용–각 좌표이고 $1 \le i \le n$이라 하자. $(\phi, I) \in \mathbb{R}^n \times D$마다, $s$에서의 값이 $\Psi(\phi + se_i, I)$인 닫힌 곡선의 자리와 운동량을 $q(s)$, $p(s)$로 쓰고
   $$
   \mathcal{A}_i(\phi, I) = \int_0^{2\pi} \langle p(s), q'(s) \rangle\,ds
   $$
   라 하자. 그러면 $\mathcal{A}_i(\phi, I) - 2\pi I_i$는 $(\phi, I)$에 의존하지 않는 상수이다. 따라서 작용에 상수를 더해 모든 $i$에서 $I_i = \mathcal{A}_i/2\pi$인 작용–각 좌표로 고칠 수 있다. $\mathcal{A}_i$를 $i$번째 **작용 적분**(action integral)이라 한다.
2. (자유도 $1$) $n = 1$이고 $H : \mathcal{D} \to \mathbb{R}$가 매끄러우며, $K$가 $M_c = \{x \in \mathcal{D} : H(x) = c\}$의 [[compact-space|콤팩트]]인 연결 성분이고 $K$의 모든 점에서 $\operatorname{grad} H \ne 0$이라 하자. [[period-lattice-depends-smoothly|주기 격자의 매끄러운 의존]]을 $f = H$에 써서 얻은 열린구간 $B \ni c$와 $y \in B$에서의 성분 $K_y$에 대하여, $K_y$의 점에서 출발한 $x' = X_H(x)$의 해 $(q, p)$의 가장 작은 주기를 $T(y)$라 하고
   $$
   A(y) = \int_0^{T(y)} p(t)\,q'(t)\,dt
   $$
   라 하자. $A(y)$는 $K_y$의 점을 고르는 방법에 의존하지 않고, $A$와 $T$는 $B$에서 매끄러우며
   $$
   A'(y) = T(y)
   $$
   이다. $A(y)$는 $(q, p)$ 평면의 $T(y)$-주기 곡선 $(q, p)$의 [[signed-area-of-periodic-curve|부호 있는 넓이]]에 $-1$을 곱한 것이고, $K_c$의 둘레의 작용은 $A/2\pi$로 둘 수 있다.
3. (조화 진동자) $\nu > 0$이고 $H = \tfrac{1}{2}(p^2 + \nu^2q^2)$이면
   $$
   \begin{aligned}
   \Psi(\phi, I) = \Bigl(&\sqrt{2I/\nu}\,\sin\phi, \\
   &\sqrt{2I\nu}\,\cos\phi\Bigr)
   \end{aligned}
   $$
   는 $D = \{I : I > 0\}$에서 정의된, $\mathbb{R}^2$에서 원점을 뺀 집합 위의 $H$에 대한 작용–각 좌표이다. $I = H/\nu = \mathcal{A}_1/2\pi$이고 $H \circ \Psi = \nu I$이다.
4. (평면의 케플러 문제) $k > 0$이고 $\mathcal{D} = \{(q, p) \in \mathbb{R}^4 : q \ne 0\}$이라 하고
   $$
   \begin{aligned}
   H(q, p) &= \tfrac{1}{2}\lVert p \rVert^2 - \frac{k}{\lVert q \rVert}, \\
   \ell(q, p) &= q_1p_2 - q_2p_1
   \end{aligned}
   $$
   라 하자. $E < 0$이고 $0 < |\lambda| < k/\sqrt{-2E}$인 실수의 쌍 $(E, \lambda)$ 전체의 집합을 $\mathcal{E}$라 하고, $f = (H, \ell)$, $T(E) = 2\pi k(-2E)^{-3/2}$이라 하자.
   - (i) $\{H, \ell\} = 0$이다. $y = (E, \lambda) \in \mathcal{E}$이면 $M_y$는 공집합이 아니고 콤팩트이며 연결이고, $M_y$의 모든 점은 정칙점이다. $M_y$의 주기 격자는 $(T(E), 0)$과 $(0, 2\pi)$를 $\mathbb{Z}$-기저로 갖는다.
   - (ii) $y \in \mathcal{E}$마다 $M_y$를 품는 열린집합 $\mathcal{U}$와 $\mathcal{U}$ 위의 작용–각 좌표가 있어 그 작용은
     $$
     I_1 = \frac{k}{\sqrt{-2H}}, \qquad I_2 = \ell
     $$
     이다. 이 좌표에서 해밀토니안은
     $$
     h(I) = -\frac{k^2}{2I_1^2}
     $$
     이고 $\operatorname{grad} h(I) = (k^2/I_1^3,\ 0)$이다.
   - (iii) 둘째 각은 해를 따라 변하지 않고, $M_y$의 점에서 출발한 모든 해는 가장 작은 주기가 $T(E) = 2\pi I_1^3/k^2$인 주기해이다.
:::

:::english
Action–angle coordinates $\Psi : \mathbb{R}^n \times D \to \mathcal{U}$ and the conditions (a), (b), (c) are as in the item on action–angle coordinates, and $e_1, \dots, e_n$ is the standard basis of $\mathbb{R}^n$. Regular points, $M_y$, period lattices, periodic solutions and minimal periods are as defined earlier. The following hold.

1. (Action integrals) Let $\Psi$ be action–angle coordinates on $\mathcal{U}$ for $f$, and let $1 \le i \le n$. For $(\phi, I) \in \mathbb{R}^n \times D$ write $q(s)$, $p(s)$ for the position and momentum of the closed curve with value $\Psi(\phi + se_i, I)$ at $s$, and put
   $$
   \mathcal{A}_i(\phi, I) = \int_0^{2\pi} \langle p(s), q'(s) \rangle\,ds.
   $$
   Then $\mathcal{A}_i(\phi, I) - 2\pi I_i$ is a constant that does not depend on $(\phi, I)$. Hence, by adding constants to the actions, we can obtain action–angle coordinates with $I_i = \mathcal{A}_i/2\pi$ for every $i$. We call $\mathcal{A}_i$ the $i$th **action integral**.
2. (One degree of freedom) Let $n = 1$, let $H : \mathcal{D} \to \mathbb{R}$ be smooth, and let $K$ be a compact connected component of $M_c = \{x \in \mathcal{D} : H(x) = c\}$ with $\operatorname{grad} H \ne 0$ at every point of $K$. For the open interval $B \ni c$ and the components $K_y$, $y \in B$, obtained from the theorem on smooth dependence of the period lattice with $f = H$, let $T(y)$ be the minimal period of the solution $(q, p)$ of $x' = X_H(x)$ starting at a point of $K_y$, and put
   $$
   A(y) = \int_0^{T(y)} p(t)\,q'(t)\,dt.
   $$
   Then $A(y)$ does not depend on the choice of the point of $K_y$, $A$ and $T$ are smooth on $B$, and
   $$
   A'(y) = T(y).
   $$
   $A(y)$ is $-1$ times the signed area of the $T(y)$-periodic curve $(q, p)$ in the $(q, p)$ plane, and the action near $K_c$ can be taken to be $A/2\pi$.
3. (The harmonic oscillator) If $\nu > 0$ and $H = \tfrac{1}{2}(p^2 + \nu^2q^2)$, then
   $$
   \begin{aligned}
   \Psi(\phi, I) = \Bigl(&\sqrt{2I/\nu}\,\sin\phi, \\
   &\sqrt{2I\nu}\,\cos\phi\Bigr),
   \end{aligned}
   $$
   defined for $D = \{I : I > 0\}$, are action–angle coordinates for $H$ on $\mathbb{R}^2$ with the origin removed. We have $I = H/\nu = \mathcal{A}_1/2\pi$ and $H \circ \Psi = \nu I$.
4. (The planar Kepler problem) Let $k > 0$, $\mathcal{D} = \{(q, p) \in \mathbb{R}^4 : q \ne 0\}$ and
   $$
   \begin{aligned}
   H(q, p) &= \tfrac{1}{2}\lVert p \rVert^2 - \frac{k}{\lVert q \rVert}, \\
   \ell(q, p) &= q_1p_2 - q_2p_1.
   \end{aligned}
   $$
   Let $\mathcal{E}$ be the set of all pairs $(E, \lambda)$ of real numbers with $E < 0$ and $0 < |\lambda| < k/\sqrt{-2E}$, and let $f = (H, \ell)$ and $T(E) = 2\pi k(-2E)^{-3/2}$.
   - (i) $\{H, \ell\} = 0$. If $y = (E, \lambda) \in \mathcal{E}$, then $M_y$ is nonempty, compact and connected, and all points of $M_y$ are regular points. The vectors $(T(E), 0)$ and $(0, 2\pi)$ form a $\mathbb{Z}$-basis of the period lattice of $M_y$.
   - (ii) For every $y \in \mathcal{E}$ there are an open set $\mathcal{U}$ containing $M_y$ and action–angle coordinates on $\mathcal{U}$ whose actions are
     $$
     I_1 = \frac{k}{\sqrt{-2H}}, \qquad I_2 = \ell.
     $$
     In these coordinates the Hamiltonian is
     $$
     h(I) = -\frac{k^2}{2I_1^2}
     $$
     and $\operatorname{grad} h(I) = (k^2/I_1^3,\ 0)$.
   - (iii) The second angle does not change along solutions, and every solution starting in $M_y$ is periodic with minimal period $T(E) = 2\pi I_1^3/k^2$.
:::

## 직관

작용–각 좌표의 작용은 주기 격자를 적분해서 얻었습니다. 이 항목은 같은 양을 그림으로 읽습니다. 원환면 위에서 $i$번째 각만 한 바퀴 돌리면 닫힌 곡선이 생기고, 그 곡선을 따라 "운동량 곱하기 자리의 변화"를 모두 더한 것이 상수를 빼면 $2\pi I_i$입니다. 자유도가 $1$이면 이것은 $(q, p)$ 평면의 닫힌 곡선의 부호 있는 넓이의 부호를 바꾼 것입니다.

(2)의 $A'(E) = T(E)$는 이렇게 볼 수 있습니다. 에너지가 조금 다른 두 닫힌 곡선 사이의 띠를 생각합시다. 띠의 폭은 $\operatorname{grad} H$가 큰 곳에서 좁고, 바로 그런 곳에서 해는 빨리 지나갑니다. $X_H$의 길이가 $\operatorname{grad} H$의 길이와 같기 때문입니다. 그래서 띠의 한 토막의 넓이는 그 토막을 지나가는 시간에 비례하고, 모두 더하면 한 바퀴 도는 시간이 됩니다.

평면의 케플러 문제에서는 각이 둘입니다. 하나는 타원 위의 어디에 있는지를, 다른 하나는 타원이 어느 쪽을 향하는지를 나타냅니다. 해가 움직이는 동안 타원의 방향은 변하지 않으므로 둘째 각은 멈추어 있습니다. 다른 중심력에서는 곡선의 방향이 조금씩 돌아가 해가 원환면을 채울 수도 있습니다. 케플러 문제의 타원 궤도가 모두 닫히는 것은 해밀토니안이 두 작용 가운데 하나에만 의존하는 특별한 사정입니다.

## 증명

:::idea
$\Psi^*(\sum p_j\,dq_j) - \sum I_i\,d\phi_i$는 닫힌 형식이고 계수가 $2\pi$-주기이다. 이런 형식을 $\phi_i$를 따라 한 주기 적분한 값은 상수이다. 케플러 문제에서는 라플라스–룽게–렌츠 벡터의 방향으로 고정군과 추이성을 읽는다.
:::

:::hint
$\sum p_j\,dq_j$의 외미분은 $-\omega_0$이고 $\sum I_i\,d\phi_i$의 외미분은 $-\sum d\phi_i \wedge dI_i$이다.
:::

:::hint
회전과 시간을 합친 이동이 한 점을 고정하면, 그 점의 라플라스–룽게–렌츠 벡터도 고정한다. 시간의 흐름은 이 벡터를 바꾸지 않는다.
:::

:::proof
**(1)** $\alpha = \sum_{j=1}^{n} p_j\,dq_j$라 하자. $d\alpha = \sum dp_j \wedge dq_j = -\omega_0$이다. $\Psi$가 매끄러우므로 [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]]의 (2)와 조건 (a)에 의해 $d(\Psi^*\alpha) = -\sum d\phi_i \wedge dI_i$이다. $d(\sum I_i\,d\phi_i) = \sum dI_i \wedge d\phi_i = -\sum d\phi_i \wedge dI_i$이므로
$$
\zeta = \Psi^*\alpha - \sum_{i=1}^{n} I_i\,d\phi_i
$$
는 $\mathbb{R}^n \times D$ 위의 닫힌 $1$-형식이다. $\mathbb{R}^n \times D$의 좌표를 차례로 $z_1, \dots, z_{2n}$이라 하고 $z_r$의 미분의 계수를 $\zeta_r$이라 하자. $z_i = \phi_i$($i \le n$)이다. (b)에 의해 $\Psi$는 각 $\phi_i$에 대하여 $2\pi$-주기이므로 $\zeta_r$도 그렇다. $i \le n$일 때 [[pullback-of-a-form|형식의 당김]]의 (6)에 의해 $\Psi^*\alpha$의 $d\phi_i$의 계수는 $\langle p, \partial_{\phi_i}q \rangle$이므로
$$
\begin{aligned}
&\mathcal{A}_i(\phi, I) - 2\pi I_i \\
&\quad = \int_0^{2\pi} \zeta_i(\phi + se_i, I)\,ds
\end{aligned}
\qquad (1)
$$
이다. 오른쪽을 $z_r$로 미분하자. [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (2)로 적분 안에서 미분할 수 있고, $\zeta$가 닫힌 형식이므로 [[exterior-derivative|외미분]]의 (2)의 (iii)에 의해 $\partial_{z_r}\zeta_i = \partial_{\phi_i}\zeta_r$이다. 따라서 도함수는
$$
\begin{aligned}
&\int_0^{2\pi} \partial_{\phi_i}\zeta_r(\phi + se_i, I)\,ds \\
&\quad = \zeta_r(\phi + 2\pi e_i, I) - \zeta_r(\phi, I) = 0
\end{aligned}
$$
이다. $\mathbb{R}^n \times D$는 연결 열린집합이므로 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]에 의해 식 (1)은 상수 $2\pi\kappa_i$이다. $\kappa = (\kappa_1, \dots, \kappa_n)$이라 하고 $D' = \{I + \kappa : I \in D\}$, $\Psi'(\phi, I') = \Psi(\phi, I' - \kappa)$라 하면 $\Psi'$도 조건 (a), (b), (c)를 만족하고 그 작용은 $I' = \mathcal{A}/2\pi$이다.

**(2)** $y_0 \in B$라 하자. 콤팩트 준위집합은 원환면의 (4)에 의해 $K_{y_0}$은 주기해의 궤도이고 주기 격자는 $T(y_0)\mathbb{Z}$이다. $K_{y_0}$과 그 주기 격자의 $\mathbb{Z}$-기저 $T(y_0)$에 주기 격자의 매끄러운 의존을 쓰면 $y_0$ 둘레의 열린구간 $B'$과 매끄러운 $\hat v : B' \to \mathbb{R}$, $\hat v(y_0) = T(y_0)$을 얻는다. 두 번 얻은 성분은 $y_0$에 가까운 $y$에서 같다. $\mathcal{U}$를 $B$로 얻은 열린집합이라 하고 $\sigma'$을 $B'$의 단면이라 하면 $\sigma'(y_0) \in K_{y_0} \subseteq \mathcal{U}$이므로 $y_0$에 가까운 $y$에서 $\sigma'(y) \in \mathcal{U} \cap M_y = K_y$이기 때문이다. $\hat v(y)$는 주기 격자 $T(y)\mathbb{Z}$의 $\mathbb{Z}$-기저이므로 $T(y)$이거나 $-T(y)$이고, $0$이 아닌 연속함수로 $y_0$에서 양수이므로 $T(y)$이다. 곧 $T$는 $y_0$의 둘레에서 매끄럽다.

작용–각 좌표의 (1)을 $\hat v = T$에 쓰면 $K_{y_0}$을 품는 열린집합 위의 작용–각 좌표 $\Psi$가 있어, 작용을 에너지의 함수 $I(y)$로 볼 때
$$
2\pi I'(y) = T(y) \qquad (2)
$$
이다. $\eta$가 $I(y)$의 역함수이면 $H(\Psi(\phi, I)) = \eta(I)$이고 $\eta'(I(y)) = 2\pi/T(y)$이다. 작용–각 좌표의 (2)에 의해 $\Psi(\phi_0, I(y))$에서 출발한 해의 시각 $t$에서의 값은 $\Psi(\phi_0 + 2\pi t/T(y), I(y))$이다. $s = 2\pi t/T(y)$로 변수를 바꾸면 $A(y) = \mathcal{A}_1(\phi_0, I(y))$이고, (1)에 의해 이것은 $2\pi I(y)$에 $y$와 $\phi_0$에 무관한 상수를 더한 것이다. 따라서 $A(y)$는 출발점에 의존하지 않고 매끄러우며 식 (2)에 의해 $A'(y) = T(y)$이다. $y_0$은 $B$의 임의의 점이므로 이것은 $B$ 전체에서 성립한다. 부호 있는 넓이의 (2)에 의해 $T(y)$-주기 곡선 $(q, p)$의 부호 있는 넓이는 $-\int_0^{T(y)} p\,q'\,dt = -A(y)$이다.

**(3)** $D$에서 $\Psi$는 매끄럽고, $\Psi$의 값에서 $H = \nu I$이다. $\Psi$의 야코비 행렬식은
$$
\begin{aligned}
&\sqrt{2I/\nu}\,\cos\phi \cdot \sqrt{\frac{\nu}{2I}}\,\cos\phi \\
&\quad + \sqrt{\frac{1}{2I\nu}}\,\sin\phi \cdot \sqrt{2I\nu}\,\sin\phi = 1
\end{aligned}
$$
이므로 [[canonical-transformation|정준변환]]의 (2)에 의해 (a)가 성립한다. $H = \nu I$에서 $I$가 정해지고, $I$가 같으면 두 점이 같은 것은 정확히 $\sin\phi$와 $\cos\phi$가 각각 같을 때이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 (b)가 성립한다. 원점이 아닌 $(q, p)$에 대하여 $I = H(q, p)/\nu > 0$이라 하면 $(\sqrt{\nu/2I}\,q,\ p/\sqrt{2I\nu})$의 성분의 제곱의 합이 $1$이므로 이것은 어떤 $\phi$의 $(\sin\phi, \cos\phi)$이다([[inverse-cosine|아크코사인]]의 (4)). 곧 $\Psi$는 원점을 뺀 평면으로의 전사이다. (c)의 $\eta$는 $\eta(I) = \nu I$이다. 또
$$
\begin{aligned}
\mathcal{A}_1 &= \int_0^{2\pi} \sqrt{2I\nu}\sqrt{2I/\nu}\,\cos^2 s\,ds \\
&= 2I\int_0^{2\pi} \cos^2 s\,ds = 2\pi I
\end{aligned}
$$
이다. $\phi$가 $0$이 아닌 곳에서 출발해도 한 주기의 적분이므로 같다.

**(4)** $q, p \in \mathbb{R}^2$를 $(q_1, q_2, 0)$, $(p_1, p_2, 0)$과 같게 보아 [[laplace-runge-lenz-vector|케플러 문제와 라플라스–룽게–렌츠 벡터]]와 [[elliptic-kepler-motion|타원 운동과 케플러 방정식]]의 결과를 쓴다. $H$의 해밀턴 방정식은 $q'' = -k\lVert q \rVert^{-3}q$, $p = q'$이고, $\mathbf{L} = (0, 0, \ell)$이며, $\mathbf{A}$는 셋째 성분이 $0$이다. $R_s$가 평면의 각 $s$의 회전이면 $X_\ell(q, p) = (-q_2, q_1, -p_2, p_1)$이므로 $x' = X_\ell(x)$의 흐름은 $(q, p)$를 $(R_sq, R_sp)$로 보낸다. $H$는 이 회전으로 변하지 않으므로 $\{H, \ell\} = 0$이다. $\mathbf{A}$의 정의에서 $\mathbf{A}(R_sq, R_sp) = R_s\mathbf{A}(q, p)$이다. $H$의 흐름을 $\varphi_t$로 쓴다.

$y = (E, \lambda) \in \mathcal{E}$라 하자. $a = -k/(2E)$이고 $\varepsilon = k^{-1}\sqrt{k^2 + 2E\lambda^2}$이라 하면 $0 < |\lambda| < k/\sqrt{-2E}$에서 $0 < \varepsilon < 1$이다. 타원 운동의 (2)에서 $f_1 = (1, 0, 0)$, $f_2 = (0, \pm 1, 0)$으로 두고 부호를 $\lambda$의 부호와 같게 하면 에너지가 $E$이고 각운동량이 $(0, 0, \lambda)$인 해를 얻는다. $\lvert\lambda\rvert = \sqrt{ka(1 - \varepsilon^2)}$이기 때문이다. 곧 $M_y \ne \emptyset$이다.

$M_y$의 점은 정칙점이다. $q \ne 0$이므로 $X_\ell \ne 0$이다. $M_y$의 점에서 $X_H = \mu X_\ell$인 실수 $\mu$가 있다고 하자. 앞의 두 성분에서 $p = \mu(-q_2, q_1)$이고, 뒤의 두 성분에서
$$
-\frac{k}{\lVert q \rVert^3}\,q = \mu(-p_2, p_1) = -\mu^2q
$$
이다. $r = \lVert q \rVert$이면 $\mu^2 = k/r^3$이므로 $\lVert p \rVert^2 = k/r$, $E = -k/(2r)$이고 $|\lambda| = |\mu|r^2 = \sqrt{kr} = k/\sqrt{-2E}$이다. 이것은 $y \in \mathcal{E}$에 어긋난다. 따라서 $X_H$와 $X_\ell$은 일차독립이다.

$M_y$는 두 흐름의 궤도 하나이다. $x, x' \in M_y$라 하자. $\mathbf{A}(x)$와 $\mathbf{A}(x')$은 라플라스–룽게–렌츠 벡터의 (3)에 의해 길이가 $k\varepsilon > 0$인 평면의 벡터이므로 $R_s\mathbf{A}(x) = \mathbf{A}(x')$인 $s$가 있다. $x$를 $R_s$로 옮긴 점과 $x'$은 $E$, $\mathbf{L}$, $\mathbf{A}$의 값이 모두 같다. 타원 운동의 (2)에 의해 두 점에서 출발한 해는 같은 $a$, $\varepsilon$, $f_1$, $f_2$로 쓰이고 $t_0$만 다를 수 있으므로, 어떤 $t$에서 $x' = \varphi_t(R_sx)$이다. 여기서 $R_sx$는 자리와 운동량을 함께 돌린 점이다. 같은 항목의 (4)에 의해 해는 $T(E)$를 주기로 갖는다. $a = k/(-2E)$이므로 $2\pi\sqrt{a^3/k} = 2\pi k(-2E)^{-3/2} = T(E)$이기 때문이다. 따라서 $x \in M_y$를 고정하면 $M_y$는 $0 \le t \le T(E)$, $0 \le s \le 2\pi$인 $(t, s)$에서 $\varphi_t(R_sx)$를 값으로 하는 연속 사상의 상이다. 그러므로 $M_y$는 콤팩트이고 연결이다.

$x \in M_y$이고 $(t, s)$가 $\varphi_t(R_sx) = x$를 만족한다고 하자. $\mathbf{A}$는 $\varphi_t$로 변하지 않으므로 $R_s\mathbf{A}(x) = \mathbf{A}(x)$이고, $\mathbf{A}(x) \ne 0$이므로 $s \in 2\pi\mathbb{Z}$이다. 그러면 $\varphi_t(x) = x$이고 타원 운동의 (4)에 의해 $t \in T(E)\mathbb{Z}$이다. 거꾸로 이런 $(t, s)$는 $x$를 고정한다. 이것이 (i)이다.

(ii)를 보이자. $y_0 \in \mathcal{E}$이고 $K = M_{y_0}$, $v_1 = (T(E_0), 0)$, $v_2 = (0, 2\pi)$라 하자. 주기 격자의 매끄러운 의존으로 얻은 $\hat v_1$, $\hat v_2$를 $y_0$ 둘레의 공 $B \subseteq \mathcal{E}$에서 생각한다. $M_y$가 연결이므로 $K_y = M_y$이다. $y \in B$에서 $\hat v_1(y)$, $\hat v_2(y)$와 $(T(E), 0)$, $(0, 2\pi)$는 같은 격자의 $\mathbb{Z}$-기저이므로 [[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (ii)에 의해 $GL_2(\mathbb{Z})$의 행렬로 이어진다. 그 성분은 $y$의 연속함수이고 정수이므로 연결인 $B$에서 상수이고, $y_0$에서 단위행렬이므로 늘 단위행렬이다. 곧 $\hat v_1(y) = (T(E), 0)$이고 $\hat v_2(y) = (0, 2\pi)$이다. 작용–각 좌표의 (1)에 의해 작용은
$$
\begin{aligned}
\frac{\partial I_1}{\partial E} &= k(-2E)^{-3/2}, & \frac{\partial I_1}{\partial \lambda} &= 0, \\
\frac{\partial I_2}{\partial E} &= 0, & \frac{\partial I_2}{\partial \lambda} &= 1
\end{aligned}
$$
을 만족한다. $k(-2E)^{-1/2}$과 $\lambda$도 같은 편도함수를 가지므로 $I_1$, $I_2$는 이 둘과 상수만큼 다르고, (1)의 증명 끝에서처럼 상수를 더해 $I_1 = k(-2E)^{-1/2}$, $I_2 = \lambda$로 고칠 수 있다. $-2E = k^2/I_1^2$이므로 $h(I) = -k^2/(2I_1^2)$이고, 미분하면 $\operatorname{grad} h(I) = (k^2/I_1^3, 0)$이다.

(iii)은 작용–각 좌표의 (2)에서 나온다. 해는 $\Psi(\phi_1 + tk^2/I_1^3, \phi_2, I)$이고, 처음 점으로 돌아오는 것은 정확히 $tk^2/I_1^3 \in 2\pi\mathbb{Z}$일 때이다. $2\pi I_1^3/k^2 = 2\pi k(-2E)^{-3/2} = T(E)$이다.
:::

## 예시와 반례

:::example[케플러 문제의 첫째 작용 적분을 직접 계산하기]
첫째 각을 한 바퀴 돌리는 곡선은 타원을 한 번 도는 해이므로 $\mathcal{A}_1$은 한 주기 동안의 $\int \lVert p \rVert^2\,dt$입니다. $\lVert p \rVert^2 = 2E + 2k/\lVert q \rVert$이고, 이심근점이각 $\psi$로 쓰면 $\lVert q \rVert = a(1 - \varepsilon\cos\psi)$, $dt = \nu^{-1}(1 - \varepsilon\cos\psi)\,d\psi$입니다. 여기서 $\nu = 2\pi/T(E)$이고 $a\nu = \sqrt{k/a} = \sqrt{-2E}$입니다. 따라서
$$
\begin{aligned}
\mathcal{A}_1 &= 2E\,T(E) + \frac{2k}{a\nu}\int_0^{2\pi} d\psi \\
&= -\frac{2\pi k}{\sqrt{-2E}} + \frac{4\pi k}{\sqrt{-2E}} \\
&= \frac{2\pi k}{\sqrt{-2E}}
\end{aligned}
$$
이고, $\mathcal{A}_1/2\pi$는 (4)의 $I_1$과 상수의 차이도 없이 같습니다. 둘째 각을 돌리는 곡선에서는 $q' = (-q_2, q_1)$이므로 $\langle p, q' \rangle = \ell$이고 $\mathcal{A}_2 = 2\pi\ell$입니다.
:::

:::example[다른 작용을 고르면]
$\ell > 0$인 곳에서 $\widetilde{I}_1 = I_1 - I_2$, $\widetilde{I}_2 = I_2$로 두면, 작용을 이어 주는 행렬이 정수 행렬이고 행렬식이 $1$이므로 이것도 작용–각 좌표의 작용입니다. $\widetilde{I}_1 = k/\sqrt{-2H} - \ell$은 반지름 방향의 작용입니다. 타원을 한 번 도는 동안 $\langle p, q' \rangle = r'^2 + \ell\,\vartheta'$이고($r$는 거리, $\vartheta$는 $q$의 편각) $\vartheta$는 $2\pi$만큼 늘어나므로, $2\pi\widetilde{I}_1$은 한 주기 동안의 $\int r'^2\,dt$입니다. 해밀토니안은 $-\tfrac{1}{2}k^2(\widetilde{I}_1 + \widetilde{I}_2)^{-2}$이 되고 두 진동수가 같습니다. 진동수 벡터가 $(1, 1)$의 실수배이므로 이 좌표에서도 모든 해가 주기해라는 것을 읽을 수 있습니다.
:::

:::example[네제곱 퍼텐셜]
$H = \tfrac{1}{2}p^2 + \tfrac{1}{4}q^4$이라 합시다. 에너지가 $y > 0$인 닫힌 곡선은 에너지가 $1$인 곡선의 $q$를 $y^{1/4}$배, $p$를 $y^{1/2}$배 한 것이므로 $A(y) = y^{3/4}A(1)$입니다. (2)에 의해 $T(y) = \tfrac{3}{4}y^{-1/4}A(1)$입니다. 주기의 식을 적분으로 풀지 않아도 에너지에 따라 어떻게 변하는지 알 수 있습니다.
:::

:::counterexample[원 궤도는 (4)의 영역에 들지 않는다]
$|\lambda| = k/\sqrt{-2E}$이면 해는 반지름이 $-k/(2E)$인 원을 일정한 빠르기로 돕니다. 이때 $H$의 흐름과 $\ell$의 흐름인 회전은 점을 같은 닫힌 곡선을 따라 움직입니다. $\lambda > 0$이면 같은 쪽으로, $\lambda < 0$이면 반대쪽으로 돕니다. 그래서 $X_H$와 $X_\ell$은 일차종속이고, $M_y$는 원환면이 아니라 닫힌 곡선 하나입니다. 이 점들은 정칙점이 아니므로 이 정리의 작용–각 좌표가 둘레에 없습니다. $\lambda = 0$이면 해가 원점으로 떨어져 유한한 시각에 끝나고 $M_y$는 콤팩트가 아닙니다.
:::

## 확인 질문

:::check[자유도가 1 일 때 A(y) 의 부호는 왜 부호 있는 넓이와 반대인가?]
부호 있는 넓이는 반시계 방향으로 도는 곡선에서 양수가 되도록 정했습니다. 진동자의 해는 $(q, p)$ 평면에서 $p > 0$일 때 $q$가 늘어나므로 시계 방향으로 돕니다. 그래서 부호 있는 넓이는 음수이고 $\int p\,q'\,dt$는 양수입니다.
:::

:::check[진동자의 주기가 에너지에 의존하지 않는다는 것을 (2)로 어떻게 읽는가?]
$A(y) = 2\pi y/\nu$는 $y$의 일차함수이고 그 도함수가 $T$이므로 $T = 2\pi/\nu$는 상수입니다. 거꾸로 주기가 에너지에 의존하지 않는 구간에서는 $A$가 일차함수입니다.
:::
