---
title: 작은 진동의 근사와 그 오차
title_en: The Small-Oscillation Approximation and Its Error
aliases: [작은 진동 근사, 선형 근사의 오차, 선형화 방정식과 원래 해의 비교, 미소 진동, small oscillation approximation, error of linearization]
kind: theorem
field: mechanics
msc: ["70K99", "34A34", "34E10"]
level: undergrad
summary: 평형 자리에서 가까이 출발한 해와 선형화 방정식의 해를 견준다. 시간 구간을 고정하면 처음 상태가 작아질 때 오차는 처음 상태보다 빨리 작아진다. 주어진 함수들이 세 번 연속미분가능하면 오차는 처음 상태의 크기의 제곱으로 어림되고, 헤세 행렬이 양의 정부호이면 어림의 상수는 시간에 정비례해 커질 뿐이다. 이런 어림이 모든 시각에서 통하지는 않는 예도 계산한다.
requires: [natural-lagrangian, lagrange-dirichlet-stability, instability-of-a-potential-equilibrium, normal-modes, linearization-at-an-equilibrium, constant-coefficient-linear-system, operator-norm, integral-of-vector-valued-function, gronwall-inequality, heine-borel-in-rn, second-order-taylor-theorem-in-rn, hessian-matrix, positive-semidefinite-square-root, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "4.2절, 식 (4.13)–(4.16) (p.77); 4.3절, 식 (4.23), (4.24) (pp.80–81), 식 (4.30)–(4.32) (p.82)"
    checked: original
    note: "출처는 방정식이나 라그랑지언을 전개해 낮은 차수의 항만 남기고, 그 방정식의 해를 원래 방정식의 근사해라 부른다((4.15), (4.32)). 이 항목은 근사해와 원래 해의 차이를 처음 상태의 크기와 시간으로 어림하고, 어림이 통하지 않는 시간의 예를 계산한다."
  - ref: teschl-ode-dynamical-systems
    loc: "6.7절 Newton's equation in one dimension, 식 (6.48) (p.204), 식 (6.49)–(6.51) (p.205)"
    checked: original
    note: "출처는 진자의 방정식을 평형 자리 가까이에서 선형화한 방정식으로 근사한다고 적고, 퍼텐셜 에너지의 이계도함수가 양수인 자리에서 같은 말을 한다. 예시 '진자'가 이 방정식에서 차이를 어림한 것이다. 출처의 식 (6.50)은 이계도함수의 값을 ω²/2 로 적었으나 (6.51)에 맞는 값은 ω² 이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산과 수치 적분)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathcal{L}$은 $\mathbb{R}^n$의 열린집합 $U$에서 정의되고 질량 행렬이 $\mathsf{G}$, 퍼텐셜 에너지가 $W$인 [[natural-lagrangian|자연 라그랑지언]]이고, $q^* \in U$는 $\operatorname{grad} W(q^*) = 0$인 [[lagrange-dirichlet-stability|평형 자리]]이다. $K = \operatorname{Hess} W(q^*)$, $\mathsf{M} = \mathsf{G}(q^*)$라 하고, $\mathsf{M}y'' = -Ky$는 $q^*$에서의 [[instability-of-a-potential-equilibrium|선형화 방정식]]이다.

**견주는 두 해.** $\alpha$, $\beta \in \mathbb{R}^n$이고 $q^* + \alpha \in U$일 때 $h = \alpha \frown \beta \in \mathbb{R}^{2n}$이라 하자.

- $q_h : J_h \to \mathbb{R}^n$은 $\mathcal{L}$의 라그랑주 방정식의 최대 해로서 $0$에서의 처음 상태가 $(q^* + \alpha) \frown \beta$인 것이다.
- $y_h : \mathbb{R} \to \mathbb{R}^n$은 선형화 방정식의 최대 해로서 $0$에서의 처음 상태가 $\alpha \frown \beta$인 것이다([[normal-modes|정규모드]]의 (1)).

$t \in J_h$에서 두 해의 자리와 속도의 차이를 모은 벡터를
$$
\begin{aligned}
&D_h(t) = (q_h(t) - q^* - y_h(t)) \\
&\qquad \frown (q_h'(t) - y_h'(t)) \in \mathbb{R}^{2n}
\end{aligned}
$$
으로 쓴다. 다음이 성립한다.

1. (시간을 고정할 때) $T > 0$과 $\varepsilon > 0$마다 양수 $\delta$가 있어, $\lVert h \rVert < \delta$이면 $q^* + \alpha \in U$이고 $[-T, T] \subseteq J_h$이며 모든 $t \in [-T, T]$에서 $\lVert D_h(t) \rVert \le \varepsilon\lVert h \rVert$이다.
2. (제곱 어림) $\mathsf{G}$의 성분과 $W$가 모두 세 번 연속미분가능하다고 하자. 그러면 $\mathcal{L}$과 $q^*$로만 정해지는 실수 $r > 0$, $c \ge 0$, $\sigma \ge 0$이 있어, $T > 0$이고
   $$
   \lVert h \rVert(1 + T)\exp(\sigma T) \le r
   $$
   이면 $q^* + \alpha \in U$이고 $[-T, T] \subseteq J_h$이며 모든 $t \in [-T, T]$에서
   $$
   \begin{aligned}
   &\lVert D_h(t) \rVert \\
   &\quad \le c\,|t|\exp(2\sigma|t|)\,\lVert h \rVert^2
   \end{aligned}
   $$
   이다.
3. (헤세 행렬이 양의 정부호일 때) (2)의 가정에 더해 $K$가 양의 정부호이면 (2)에서 $\sigma = 0$으로 잡을 수 있다. 곧 $\lVert h \rVert(1 + T) \le r$이면 모든 $t \in [-T, T]$에서 $\lVert D_h(t) \rVert \le c\,|t|\,\lVert h \rVert^2$이다.
4. (모든 시각에 통하지는 않는다) $n = 2$, $U = \mathbb{R}^2$, $\mathsf{G} = I_2$, $W(x) = \tfrac{1}{2}\lVert x \rVert^2 + \tfrac{1}{4}\lVert x \rVert^4$, $q^* = 0$이라 하자. 그러면 $K = I_2$이고, $0 < s \le 1$, $\omega = \sqrt{1 + s^2}$, $h = (s, 0) \frown (0, \omega s)$이면
   $$
   \begin{aligned}
   q_h(t) &= (s\cos(\omega t),\ s\sin(\omega t)), \\
   y_h(t) &= (s\cos t,\ \omega s\sin t)
   \end{aligned}
   $$
   이다. $t_s = \pi/(\omega - 1) = \pi(\omega + 1)/s^2$에서 $\lVert q_h(t_s) - y_h(t_s) \rVert \ge 2s \ge \lVert h \rVert$이다.
:::

:::english
Let $\mathcal{L}$ be a natural Lagrangian on an open set $U \subseteq \mathbb{R}^n$ with mass matrix $\mathsf{G}$ and potential energy $W$, and let $q^* \in U$ be an equilibrium position, $\operatorname{grad} W(q^*) = 0$. Put $K = \operatorname{Hess} W(q^*)$ and $\mathsf{M} = \mathsf{G}(q^*)$; then $\mathsf{M}y'' = -Ky$ is the linearized equation at $q^*$.

The two solutions compared. For $\alpha, \beta \in \mathbb{R}^n$ with $q^* + \alpha \in U$ let $h = \alpha \frown \beta \in \mathbb{R}^{2n}$. Let $q_h : J_h \to \mathbb{R}^n$ be the maximal solution of Lagrange's equation of $\mathcal{L}$ with initial state $(q^* + \alpha) \frown \beta$ at $0$, and $y_h : \mathbb{R} \to \mathbb{R}^n$ the maximal solution of the linearized equation with initial state $\alpha \frown \beta$ at $0$. For $t \in J_h$ put $D_h(t) = (q_h(t) - q^* - y_h(t)) \frown (q_h'(t) - y_h'(t)) \in \mathbb{R}^{2n}$.

The following hold.

1. (Fixed time) For all $T > 0$ and $\varepsilon > 0$ there is $\delta > 0$ such that $\lVert h \rVert < \delta$ implies $q^* + \alpha \in U$, $[-T, T] \subseteq J_h$ and $\lVert D_h(t) \rVert \le \varepsilon\lVert h \rVert$ for all $t \in [-T, T]$.
2. (Quadratic estimate) Let the entries of $\mathsf{G}$ and $W$ be three times continuously differentiable. Then there are real numbers $r > 0$, $c \ge 0$, $\sigma \ge 0$, depending only on $\mathcal{L}$ and $q^*$, such that $T > 0$ and $\lVert h \rVert(1 + T)\exp(\sigma T) \le r$ imply $q^* + \alpha \in U$, $[-T, T] \subseteq J_h$ and $\lVert D_h(t) \rVert \le c\,|t|\exp(2\sigma|t|)\,\lVert h \rVert^2$ for all $t \in [-T, T]$.
3. (Positive definite Hessian) If, in addition to the hypothesis of (2), $K$ is positive definite, then $\sigma = 0$ is possible in (2): $\lVert h \rVert(1 + T) \le r$ implies $\lVert D_h(t) \rVert \le c\,|t|\,\lVert h \rVert^2$ for all $t \in [-T, T]$.
4. (Not for all times) Let $n = 2$, $U = \mathbb{R}^2$, $\mathsf{G} = I_2$, $W(x) = \tfrac{1}{2}\lVert x \rVert^2 + \tfrac{1}{4}\lVert x \rVert^4$, $q^* = 0$. Then $K = I_2$, and for $0 < s \le 1$, $\omega = \sqrt{1 + s^2}$, $h = (s, 0) \frown (0, \omega s)$ we have $q_h(t) = (s\cos(\omega t), s\sin(\omega t))$ and $y_h(t) = (s\cos t, \omega s\sin t)$. At $t_s = \pi/(\omega - 1) = \pi(\omega + 1)/s^2$ we have $\lVert q_h(t_s) - y_h(t_s) \rVert \ge 2s \ge \lVert h \rVert$.
:::

## 직관

진자를 조금만 흔들면 $\sin\theta$를 $\theta$로 바꾼 방정식의 해와 거의 같이 움직인다고 말합니다. 이 말을 정리로 만들려면 "거의"가 얼마인지, 그리고 얼마나 오래 그런지를 적어야 합니다.

처음 상태의 크기를 $s$라 하면 두 해는 모두 $s$ 정도의 크기로 움직입니다. 그래서 두 해의 차이가 작다는 것만으로는 뜻이 없고, 차이가 $s$보다 훨씬 작아야 근사라 부를 만합니다. (1)이 이것을 말합니다. 시간 구간을 먼저 정하고 $s$를 줄이면 차이를 $s$로 나눈 값이 $0$으로 갑니다. 선형화 방정식의 해는 처음 상태에 비례하므로, (1)은 $(q_{sh} - q^*)/s$가 $s$를 $0$으로 보낼 때 $y_h$로 고르게 수렴한다는 말이기도 합니다.

차이가 어디에서 생기는지 봅시다. 원래 방정식과 선형화 방정식의 가속도는 매 순간 $s^2$ 정도 다릅니다. 이 어긋남이 시간 $t$ 동안 쌓이면 $s^2t$ 정도가 됩니다. $K$가 양의 정부호이면 선형화 방정식은 한번 생긴 어긋남을 키우지 않으므로 이것이 전부이고, (3)의 식이 됩니다. $K$가 음수인 방향이 있으면 어긋남 자체가 지수함수로 커질 수 있으므로 (2)의 식처럼 지수함수가 붙습니다.

(3)의 어림 $c\,|t|s^2$이 $s$보다 작으려면 $|t|$가 $1/s$보다 작은 정도여야 합니다. 시간이 충분히 지나면 어림이 쓸모없어질 수 있고, 이것은 증명의 한계 때문만이 아닙니다. 흔들리는 폭에 따라 진동수가 조금씩 달라지는 계에서는, 진동수의 작은 차이가 쌓여 언젠가는 두 해가 정반대쪽에 있을 수 있습니다. (4)가 그런 예입니다. 두 해가 모두 안정하고 크기도 비슷하지만, 같은 때에 같은 곳에 있지는 않습니다.

## 증명

:::idea
평형점에서 잰 상태를 $\psi$라 하면 $\psi' = A\psi + \rho(\psi)$이고 $\rho$는 일차보다 작은 나머지이다. 뒤아멜 공식으로 적분방정식을 만들고, $\rho$의 크기를 알면 그론월 부등식으로 $\psi$를 묶는다. 그 어림을 다시 뒤아멜 공식의 적분에 넣으면 선형화 방정식의 해와의 차이가 나온다. (3)에서는 선형화 방정식이 크기를 보존하는 노름을 쓴다.
:::

:::hint
음수인 시각은 $t \ge 0$의 경우로 바꾸라. $q(t)$가 라그랑주 방정식의 해이면 $q(-t)$도 해이다.
:::

:::hint
(3)에서 $N(\alpha \frown \beta)^2 = \langle K\alpha, \alpha \rangle + \langle \mathsf{M}\beta, \beta \rangle$라 두면, 선형화 방정식의 에너지가 보존된다는 것은 $N$이 보존된다는 것이다.
:::

:::proof
$p = q^* \frown 0$이고, $x' = f(x)$는 [[natural-lagrangian|자연 라그랑지언과 라그랑주 방정식]]의 (4)의 1계 방정식, $A = [Df(p)]$, $\rho(z) = f(p + z) - Az$는 [[linearization-at-an-equilibrium|평형점에서의 선형화]]의 나머지이고, 그 정의역은 $V = \{z \in \mathbb{R}^{2n} : p + z \in U \frown \mathbb{R}^n\}$이다. $\psi_h(t) = (q_h(t) - q^*) \frown q_h'(t)$라 하면 그 항목의 (2)에 의해 $J_h$에서 $\psi_h' = A\psi_h + \rho(\psi_h)$, $\psi_h(0) = h$이다. $y_h \frown y_h'$은 [[instability-of-a-potential-equilibrium|퍼텐셜 에너지의 이계도함수와 불안정한 평형 자리]]의 (1)에 의해 $z' = Az$의 해이므로 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (2)에 의해 $\exp(tA)h$이다. 따라서 $D_h(t) = \psi_h(t) - \exp(tA)h$이고, 같은 항목의 (5)에 의해 $t \in J_h$에서
$$
\begin{aligned}
&D_h(t) \\
&\; = \int_0^t \exp((t - s)A)\rho(\psi_h(s))\,ds
\end{aligned}
$$
이다.

**크기를 재는 노름.** 가역인 $2n \times 2n$ 행렬 $S$와 실수 $\sigma \ge 0$이 있어, $N(z) = \lVert Sz \rVert$라 할 때 모든 $z \in \mathbb{R}^{2n}$과 $t \ge 0$에서
$$
N(\exp(tA)z) \le \exp(\sigma t)N(z)
$$
라 하자. 이 조건을 (가)라 한다. $N$은 삼각부등식과 $N(\alpha z) = |\alpha|N(z)$를 만족하고, [[operator-norm|선형사상의 연산자 노름]]의 (2)를 $S$와 $S^{-1}$에 쓰면 양수 $c_1$, $c_2$가 있어 $c_1\lVert z \rVert \le N(z) \le c_2\lVert z \rVert$이다. 또 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 (6)의 (i)과 (7)에 의해 연속인 곡선 $\gamma$와 $t \ge 0$에서 $N(\int_0^t\gamma) \le \int_0^tN(\gamma(s))\,ds$이다.

**보조 사실.** $R > 0$, $\eta \ge 0$, $T > 0$이고, $N(z) \le R$인 모든 $z$가 $V$에 들고 $N(\rho(z)) \le \eta N(z)$라 하자. $N(h)\exp((\sigma + \eta)T) < R$이면 $q^* + \alpha \in U$, $[0, T] \subseteq J_h$이고 모든 $t \in [0, T]$에서
$$
N(\psi_h(t)) \le N(h)\exp((\sigma + \eta)t)
$$
이다.

$N(h) < R$이므로 $h \in V$이고 $q^* + \alpha \in U$이다. $0 \le \tau \le T$, $\tau \in J_h$이고 모든 $t \in [0, \tau]$에서 $N(\psi_h(t)) \le R$라 하자. $\psi_h(t) = \exp(tA)h + D_h(t)$에 (가)를 쓰면 $t \in [0, \tau]$에서
$$
\begin{aligned}
&\exp(-\sigma t)N(\psi_h(t)) \le N(h) \\
&\quad + \int_0^t \eta\exp(-\sigma s)N(\psi_h(s))\,ds
\end{aligned}
$$
이므로 [[gronwall-inequality|그론월 부등식]]의 (1)에 의해 $N(\psi_h(t)) \le N(h)\exp((\sigma + \eta)t) < R$이다.

이런 $\tau$ 전체의 집합을 $S_0$이라 하자. $0 \in S_0$이고, $\tau \in S_0$이면 $[0, \tau] \subseteq S_0$이다. $T \in S_0$이면 끝난다. $T \notin S_0$이라 하고 $\tau_0 = \sup S_0 \le T$라 하자. $\tau_0 \in J_h$이면 연속성에 의해 $\tau_0 \in S_0$이므로 $\tau_0 < T$이고, 방금 얻은 $N(\psi_h(\tau_0)) < R$와 연속성, 그리고 $J_h$에 최댓값이 없다는 것에 의해 $\tau_0$보다 조금 큰 수도 $S_0$에 들어 모순이다. $\tau_0 \notin J_h$이면 $0$ 이상인 모든 $t \in J_h$에서 $N(\psi_h(t)) \le R$이고, $N(z) \le R$인 $z$에 대한 $p + z$ 전체는 $U \frown \mathbb{R}^n$에 포함되는 유계인 닫힌집합, 곧 [[heine-borel-in-rn|콤팩트 집합]]이므로 자연 라그랑지언의 (5)의 (ii)에 의해 $J_h$는 위로 유계가 아니다. 이것은 $\tau_0 \notin J_h$에 어긋난다. 보조 사실이 증명되었다.

**음수인 시각.** 자연 라그랑지언의 (3)의 성분식은 $q''$의 일차식과 $q_j'q_k'$의 식이므로, $q$가 $J$ 위의 해이면 $t$에서의 값이 $q(-t)$인 곡선은 $\{-t : t \in J\}$ 위의 해이다. 선형화 방정식도 같다. 따라서 $h^- = \alpha \frown (-\beta)$라 하면 $J_{h^-} = \{-t : t \in J_h\}$이고, $t \in J_h$이면 $D_h(t)$와 $D_{h^-}(-t)$는 뒤쪽 $n$개의 성분의 부호만 다르다. $\lVert h^- \rVert = \lVert h \rVert$이고 $\lVert D_h(t) \rVert = \lVert D_{h^-}(-t) \rVert$이다. 그러므로 (1)–(3)은 $[0, T]$에서 $\lVert h \rVert$에 관한 조건과 어림으로 증명하면 충분하다.

**(1)** $z$를 $Az$로 보내는 선형사상을 $T_A$라 하고 $S = I_{2n}$, $\sigma = \lVert T_A \rVert_{\mathrm{op}}$로 둔다. $x(t) = \exp(tA)z$는 $x' = Ax$의 해이므로 $\lVert x(t) \rVert \le \lVert z \rVert + \int_0^t \sigma\lVert x(s) \rVert\,ds$이고, 그론월 부등식의 (1)에 의해 (가)가 성립한다. $\eta = \varepsilon\,(1 + T)^{-1}\exp(-(\sigma + \varepsilon)T)$라 하면 $0 < \eta \le \varepsilon$이다. 평형점에서의 선형화의 (1)의 (iii)에 의해 이 $\eta$에 대하여 보조 사실의 가정이 성립하는 $R > 0$이 있다. $\delta = R\exp(-(\sigma + \eta)T)$라 하자. $\lVert h \rVert < \delta$이면 보조 사실에 의해 $[0, T] \subseteq J_h$이고 $t \in [0, T]$에서
$$
\begin{aligned}
&\lVert D_h(t) \rVert \\
&\le \int_0^t \exp(\sigma(t - s))\,\eta\,\lVert \psi_h(s) \rVert\,ds \\
&\le \eta\,\lVert h \rVert\,T\exp((\sigma + \eta)T) \\
&\le \varepsilon\lVert h \rVert
\end{aligned}
$$
이다. 둘째 부등식에서는 $\sigma(t - s) + (\sigma + \eta)s \le (\sigma + \eta)T$를 썼다.

**(2)** 자연 라그랑지언의 (4)에 의해 $f$는 두 번 연속미분가능하다. $N$은 (1)의 것으로 두어도 되지만, (3)에서도 쓰도록 (가)를 만족하는 아무 $S$, $\sigma$, $N$으로 증명한다. 먼저 양수 $R_0$, $c_0$이 있어 $N(z) \le R_0$인 모든 $z$가 $V$에 들고 $N(\rho(z)) \le c_0N(z)^2$이다. $f$의 성분 함수 $f_i$마다 $B_i = \operatorname{Hess} f_i(p)$라 하자. $f_i(p) = 0$이고 $Az$의 $i$번째 성분은 $f_i$의 $p$에서의 편도함수로 만든 일차식이므로, [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 (1)에 의해 $p$를 중심으로 하고 $U \frown \mathbb{R}^n$에 포함되는 공 안에서 $\rho_i(z) = \tfrac{1}{2}\langle \operatorname{Hess} f_i(p + \tau z)z, z \rangle$인 $\tau \in (0, 1)$이 있다. [[hessian-matrix|헤세 행렬]]의 (3)의 (iii)을 $\varepsilon = 1$로 쓰면 $z$가 충분히 작을 때 $|\rho_i(z)| \le \tfrac{1}{2}(\lVert T_{B_i} \rVert_{\mathrm{op}} + 1)\lVert z \rVert^2$이다. $\lVert \rho(z) \rVert \le \sum_i |\rho_i(z)|$이므로 $\lVert \rho(z) \rVert$는 $\lVert z \rVert^2$의 상수배 이하이고, $c_1$, $c_2$로 $N$으로 옮기면 된다.

$e = \exp(1)$, $R_1 = \min\{R_0, 1/c_0\}$이라 하고, $N(h)(1 + T)\exp(\sigma T) \le R_1/(2e)$라 하자. $\eta = (1 + T)^{-1}$, $R = R_1(1 + T)^{-1}$이라 하면 $N(z) \le R$일 때 $z \in V$이고 $N(\rho(z)) \le c_0R\,N(z) \le \eta N(z)$이다. 또 $\eta T \le 1$이므로
$$
\begin{aligned}
&N(h)\exp((\sigma + \eta)T) \\
&\quad \le e\,N(h)\exp(\sigma T) \\
&\quad \le \tfrac{1}{2}R < R
\end{aligned}
$$
이다. 보조 사실에 의해 $[0, T] \subseteq J_h$이고 $t \in [0, T]$에서 $N(\psi_h(t)) \le e\,N(h)\exp(\sigma t)$이다. 이것을 $D_h$의 식에 넣으면
$$
\begin{aligned}
&N(D_h(t)) \\
&\le \int_0^t \exp(\sigma(t - s))\,c_0N(\psi_h(s))^2\,ds \\
&\le c_0e^2N(h)^2\int_0^t \exp(\sigma(t + s))\,ds \\
&\le c_0e^2\,t\exp(2\sigma t)\,N(h)^2
\end{aligned}
$$
이다. $r = R_1/(2ec_2)$, $c = c_0e^2c_2^2/c_1$이라 하면 $\lVert h \rVert(1 + T)\exp(\sigma T) \le r$일 때 위의 가정이 성립하고 $\lVert D_h(t) \rVert \le c\,t\exp(2\sigma t)\lVert h \rVert^2$이다. (1)의 $S$와 $\sigma$는 $A$로 정해지므로 $r$, $c$, $\sigma$는 $\mathcal{L}$과 $q^*$로만 정해진다.

**(3)** $S = \begin{pmatrix} \sqrt{K} & O \\ O & \sqrt{\mathsf{M}} \end{pmatrix}$라 하자. [[positive-semidefinite-square-root|양의 준정부호 제곱근]]의 (4)에 의해 두 제곱근은 가역이므로 $S$도 가역이고
$$
\begin{aligned}
&N(\alpha \frown \beta)^2 \\
&\quad = \langle K\alpha, \alpha \rangle + \langle \mathsf{M}\beta, \beta \rangle
\end{aligned}
$$
이다. $\exp(tA)h = y_h(t) \frown y_h'(t)$이므로 $N(\exp(tA)h)^2$은 선형화 방정식의 에너지의 $2$배이고, 정규모드의 (3)에 의해 $t$에 무관하다. 따라서 (가)가 $\sigma = 0$으로 성립하고 (2)의 증명이 그대로 결론을 준다.

**(4)** $\operatorname{grad} W(x) = (1 + \lVert x \rVert^2)x$이므로 $\operatorname{grad} W(0) = 0$이고 $K = I_2$이다. 방정식은 $q'' = -(1 + \lVert q \rVert^2)q$이다. 진술의 $q_h$는 $\lVert q_h \rVert = s$이고 $q_h'' = -\omega^2q_h = -(1 + s^2)q_h$이므로 처음 상태가 $h$인 $\mathbb{R}$ 위의 해이고, $y_h$는 $y'' = -y$의 처음 상태가 $h$인 해이다. $\omega^2 - 1 = s^2$이므로 $t_s = \pi(\omega + 1)/s^2$이다. $\omega t_s = t_s + \pi$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $q_h(t_s) = -(s\cos t_s, s\sin t_s)$이고
$$
\begin{aligned}
&y_h(t_s) - q_h(t_s) \\
&\quad = s\,(2\cos t_s,\ (1 + \omega)\sin t_s)
\end{aligned}
$$
이다. $1 + \omega \ge 2$이므로 이 벡터의 노름은 $2s$ 이상이다. $\lVert h \rVert^2 = s^2(1 + \omega^2) = s^2(2 + s^2) \le 3s^2$이므로 $\lVert h \rVert \le 2s$이다.
:::

## 예시와 반례

:::example[진자]
$n = 1$, $\mathsf{G} = I_1$, $W(\theta) = 1 - \cos\theta$이면 방정식은 $\theta'' = -\sin\theta$이고 $0$에서의 선형화 방정식은 $y'' = -y$입니다. $K = I_1$이 양의 정부호이고 $W$는 몇 번이든 미분할 수 있으므로 (3)을 쓸 수 있습니다. 어떤 $r > 0$과 $c \ge 0$이 있어, 각 $\alpha$만큼 기울여 가만히 놓은 진자의 각 $\theta(t)$는 $|\alpha|(1 + T) \le r$이면 $|t| \le T$에서
$$
|\theta(t) - \alpha\cos t| \le c\,|t|\,\alpha^2
$$
을 만족합니다. 이 정리는 $r$와 $c$가 있다는 것만 말하고, 실제로 쓸 만한 값은 증명을 따라가며 구해야 합니다.
:::

:::example[불안정한 평형 자리에서의 근사]
$n = 1$, $U = \mathbb{R}$, $\mathsf{G} = I_1$, $W(x) = -\tfrac{1}{4}x^4$이면 $K = O$이고 선형화 방정식은 $y'' = 0$입니다. [[lagrange-dirichlet-stability|라그랑주–디리클레 안정 정리]]의 (4)에 의해 $0$은 불안정하지만, (1)에 의해 정해진 시간 $T$ 동안은 처음 상태가 작을수록 해가 등속운동 $\alpha + \beta t$에 가깝습니다. 선형화 방정식의 해가 가깝다는 것과 평형 자리가 안정하다는 것은 다른 이야기입니다.
:::

:::counterexample[해가 유한한 시각에 끝나는 경우]
$n = 1$, $U = \mathbb{R}$, $\mathsf{G} = I_1$, $W(x) = -\tfrac{1}{2}x^4$이라 하고 $s > 0$에 대하여 $h = s \frown s^2$이라 합시다. $q_h(t) = s/(1 - st)$는 $q_h' = q_h^2$, $q_h'' = 2q_h^3$을 만족하고 처음 상태가 $h$인 해입니다. $t$가 $1/s$에 다가갈 때 한없이 커지므로 $J_h$에는 $1/s$이 들지 않습니다. 선형화 방정식의 해 $y_h(t) = s + s^2t$는 모든 시각에서 있습니다. $s$를 아무리 줄여도 $J_h = \mathbb{R}$이 되지는 않습니다. (1)에서 $T$를 먼저 정하고 $\delta$를 나중에 잡는 순서가 필요한 까닭입니다.
:::

## 확인 질문

:::check[(1)의 결론을 "차이가 ε 보다 작다"로 쓰지 않고 "ε‖h‖ 이하"로 쓴 까닭은 무엇인가요?]
$h$가 작으면 $q_h - q^*$와 $y_h$가 $[-T, T]$에서 모두 작으므로 차이가 $\varepsilon$보다 작다는 것은 별로 알려 주는 것이 없습니다. $y_h$ 대신 값이 늘 $0$인 곡선을 넣어도 그 말은 성립합니다. 차이를 $\lVert h \rVert$로 나눈 값까지 작아져야 $y_h$가 움직임의 모양을 옳게 그린다고 할 수 있습니다.
:::

:::check[(4)는 (3)에 어긋나지 않나요?]
어긋나지 않습니다. (3)의 가정은 $\lVert h \rVert(1 + T) \le r$이므로 $T$는 $r/\lVert h \rVert$를 넘을 수 없습니다. (4)의 $t_s$는 $2\pi/s^2$보다 크고 $\lVert h \rVert$는 $\sqrt{3}\,s$ 이하이므로, $s$가 작으면 $t_s$는 (3)이 말하는 시간 범위 밖에 있습니다.
:::
