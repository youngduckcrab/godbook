---
title: 격자가 너무 성기면 진행파가 멈춘다
title_en: Propagation Failure on a Coarse Lattice
aliases: [진행파의 멈춤, 격자에서의 전파 실패, 격자 고정, 반응확산 방정식의 비교 원리 (격자), propagation failure, lattice pinning, wave pinning, lattice Nagumo equation]
kind: theorem
field: numerical-analysis
msc: ["65M06", "34A33", "35K57"]
level: grad
summary: "쌍안정형 반응이 있는 방정식에서 자리만 격자로 바꾼 연립 상미분방정식을 본다. 격자의 간격이 문턱의 역수의 두 배 이상이면 1 에 가까운 값이 이웃 칸으로 건너가지 못한다는 것을 증명한다. 같은 반응을 가진 원래 방정식에는 양의 빠르기로 나아가는 진행파가 있다. 시각까지 격자로 바꾼 차분법에서도 시각의 간격을 줄이는 것으로는 이 멈춤이 없어지지 않는다."
requires: [implicit-explicit-scheme-for-reaction-diffusion, travelling-wave-of-reaction-diffusion, types-of-scalar-reaction-terms, system-of-first-order-equations, equilibrium-and-stability, continuously-differentiable-maps-are-locally-lipschitz, maximal-solution-leaves-compact-sets, mean-value-theorem, extreme-value-theorem, exponential-function, derivative, componentwise-order-on-rn, mathematical-induction, upper-bound-and-supremum, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절, p.2 의 (B)와 식 (1.3)"
    checked: original
    note: "쌍안정형의 정의와 보기 u(1 − u)(u − ρ), 0 < ρ < 1/2, 그리고 이때 진행파의 빠르기가 하나뿐이고 양수라는 것을 적은 곳이다. 출처는 연속인 방정식만 다룬다. (4)의 진행파가 그 하나뿐인 진행파이고, 빠르기와 모양의 식은 이 사이트에서 계산했다. (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$0 < a < \frac{1}{2}$이고
$$
f(s) = s(1 - s)(s - a)
$$
라 하자. $f$는 문턱이 $a$인 [[types-of-scalar-reaction-terms|쌍안정형]] 반응항이다. $J \ge 2$, $\ell > 0$, $h = \frac{\ell}{J}$이고, 거울 끝의 번호 $0, \dots, J$와 행렬 $A$, 음함수–양함수 차분법은 [[implicit-explicit-scheme-for-reaction-diffusion|확산은 음함수로, 반응은 양함수로 푸는 차분법]]의 것이다. 곧 $U_{-1} = U_1$, $U_{J+1} = U_{J-1}$로 두고 $(AU)_j = 2U_j - U_{j-1} - U_{j+1}$이다. $\partial_tu = \partial_x^2u + f(u)$에서 자리만 격자로 바꾼 [[system-of-first-order-equations|연립 1계 미분방정식]]
$$
\begin{aligned}
&u_j' = \frac{u_{j-1} - 2u_j + u_{j+1}}{h^2} + f(u_j) \\
&\qquad (0 \le j \le J)
\end{aligned}
$$
를 **격자 방정식**이라 부르자. 다음이 성립한다.

1. (**비교와 존재**)
   - (i) $T > 0$이고 $u, v : [0, T] \to \mathbb{R}^{J+1}$의 성분이 모두 연속이며 $(0, T]$에서 미분가능하다고 하자($T$에서는 한쪽 미분계수). $0 < t \le T$인 모든 $t$와 모든 $j$에서
     $$
     \begin{aligned}
     &u_j' + h^{-2}(Au)_j - f(u_j) \\
     &\ \le v_j' + h^{-2}(Av)_j - f(v_j)
     \end{aligned}
     $$
     이고 $u(0) \le v(0)$이면 모든 $t \in [0, T]$에서 $u(t) \le v(t)$이다.
   - (ii) $u(0) \in [0, 1]^{J+1}$이면 격자 방정식의 해가 $t \ge 0$ 전체에서 정확히 하나 있고, 모든 $t \ge 0$에서 $u(t) \in [0, 1]^{J+1}$이다.
2. (**건너가지 못한다**) $0 < \alpha < a$이고
   $$
   \frac{1}{h^2} \le \alpha(a - \alpha)
   $$
   라 하자. $0 \le j_0 \le J - 2$이고 $u(0) \in [0, 1]^{J+1}$이 $j > j_0$인 모든 $j$에서 $u_j(0) \le \alpha$이면, 모든 $t \ge 0$과 $j > j_0$인 모든 $j$에서 $u_j(t) \le \alpha$이다. 이 조건을 만족하는 $\alpha$가 있는 것은 정확히
   $$
   h \ge \frac{2}{a}
   $$
   일 때이고, 이때 $\alpha = \frac{a}{2}$로 둘 수 있다. 또 $h \ge \frac{2}{a}$이고 $1 \le j_0 \le J - 2$이며 $j \le j_0$인 모든 $j$에서 $u_j(0) \ge \frac{1 + a}{2}$이면, 모든 $t \ge 0$과 $j \le j_0$인 모든 $j$에서 $u_j(t) \ge \frac{1 + a}{2}$이다.
3. (**시각도 격자일 때**) $0 \le \theta \le 1$이고 $k > 0$이
   $$
   k\Bigl( \frac{2(1 - \theta)}{h^2} + 1 - a \Bigr) \le 1
   $$
   을 만족한다고 하자. 거울 끝의 음함수–양함수 차분법의 값 $U^0, U^1, U^2, \dots$에 대해서도, $u(0)$을 $U^0$으로, $u(t)$를 $U^m$으로, $t \ge 0$을 $m \ge 0$으로 바꾼 (2)의 주장이 모두 성립한다. $h$에 대한 조건은 (2)와 같고 $k$와 $\theta$에 따르지 않는다.
4. (**원래 방정식과의 대비**) $c = \dfrac{1 - 2a}{\sqrt{2}}$는 양수이고
   $$
   \varphi(z) = \frac{1}{1 + \exp(z/\sqrt{2})}
   $$
   은 $f$의 빠르기 $c$의 [[travelling-wave-of-reaction-diffusion|진행파]]이다. 따라서 $u(x, t) = \varphi(x - ct)$는 모든 실수 $x$, $t$에서 $\partial_tu = \partial_x^2u + f(u)$를 만족하고, 값이 $\frac{1}{2}$인 자리는 $x = ct$이다.
:::

:::english
Let $0 < a < \frac{1}{2}$ and $f(s) = s(1 - s)(s - a)$, a bistable reaction term with threshold $a$. Let $J \ge 2$, $\ell > 0$, $h = \ell/J$; the numbers $0, \dots, J$ for mirror ends, the matrix $A$ and the implicit-explicit scheme are those of the entry on that scheme. So $U_{-1} = U_1$, $U_{J+1} = U_{J-1}$ and $(AU)_j = 2U_j - U_{j-1} - U_{j+1}$. We call the system of first-order equations
$$
\begin{aligned}
&u_j' = \frac{u_{j-1} - 2u_j + u_{j+1}}{h^2} + f(u_j) \\
&\qquad (0 \le j \le J),
\end{aligned}
$$
obtained from $\partial_tu = \partial_x^2u + f(u)$ by replacing only space by a grid, the **lattice equation**. The following hold.

1. (**Comparison and existence**)
   - (i) Let $T > 0$ and let all components of $u, v : [0, T] \to \mathbb{R}^{J+1}$ be continuous, and differentiable on $(0, T]$ (one-sided derivative at $T$). If
     $$
     \begin{aligned}
     &u_j' + h^{-2}(Au)_j - f(u_j) \\
     &\ \le v_j' + h^{-2}(Av)_j - f(v_j)
     \end{aligned}
     $$
     for all $0 < t \le T$ and all $j$, and $u(0) \le v(0)$, then $u(t) \le v(t)$ for all $t \in [0, T]$.
   - (ii) If $u(0) \in [0, 1]^{J+1}$, the lattice equation has exactly one solution for all $t \ge 0$, and $u(t) \in [0, 1]^{J+1}$ for all $t \ge 0$.
2. (**No crossing**) Let $0 < \alpha < a$ and $\frac{1}{h^2} \le \alpha(a - \alpha)$. If $0 \le j_0 \le J - 2$ and $u(0) \in [0, 1]^{J+1}$ satisfies $u_j(0) \le \alpha$ for all $j > j_0$, then $u_j(t) \le \alpha$ for all $t \ge 0$ and all $j > j_0$. There is an $\alpha$ satisfying the condition if and only if $h \ge \frac{2}{a}$, and then $\alpha = \frac{a}{2}$ may be taken. Moreover, if $h \ge \frac{2}{a}$, $1 \le j_0 \le J - 2$ and $u_j(0) \ge \frac{1 + a}{2}$ for all $j \le j_0$, then $u_j(t) \ge \frac{1 + a}{2}$ for all $t \ge 0$ and all $j \le j_0$.
3. (**When time is discrete as well**) Let $0 \le \theta \le 1$ and let $k > 0$ satisfy $k\bigl( \frac{2(1 - \theta)}{h^2} + 1 - a \bigr) \le 1$. For the values $U^0, U^1, U^2, \dots$ of the implicit-explicit scheme with mirror ends, all claims of (2) hold with $u(0)$ replaced by $U^0$, $u(t)$ by $U^m$ and $t \ge 0$ by $m \ge 0$. The condition on $h$ is the same as in (2) and does not depend on $k$ or $\theta$.
4. (**Contrast with the original equation**) The number $c = (1 - 2a)/\sqrt{2}$ is positive and $\varphi(z) = 1/(1 + \exp(z/\sqrt{2}))$ is a travelling wave of $f$ with speed $c$. Hence $u(x, t) = \varphi(x - ct)$ satisfies $\partial_tu = \partial_x^2u + f(u)$ for all real $x$, $t$, and the place where its value is $\frac{1}{2}$ is $x = ct$.
:::

## 직관

도미노를 세운다고 생각해 봅시다. 간격이 좁으면 하나가 쓰러지며 다음 것을 넘어뜨리고, 쓰러짐이 끝까지 갑니다. 간격이 도미노의 키보다 넓으면 하나가 쓰러져도 다음 것에 닿지 않습니다. 쓰러지려는 힘이 약해서가 아니라 닿지 않아서 멈춥니다.

쌍안정형 반응에서는 값이 문턱 $a$를 넘어야 $1$로 올라갑니다. 왼쪽 칸이 모두 $1$이고 오른쪽 칸이 모두 $0$에 가깝다고 합시다. 경계 바로 오른쪽 칸은 왼쪽 이웃에게서 $\frac{1}{h^2}$ 정도의 빠르기로 받습니다. 그 칸의 반응은 값이 $a$보다 작은 동안 값을 $0$ 쪽으로 끌어내립니다. 받는 양이 끌어내리는 양보다 작으면 그 칸은 문턱을 넘지 못하고, 그다음 칸들도 그대로입니다.

원래 방정식에서는 이런 일이 없습니다. 자리가 이어져 있으므로 경계의 바로 옆에는 언제나 문턱을 막 넘으려는 자리가 있습니다. 그러니 (4)의 진행파가 있는데도 계산한 값이 멈추어 있으면, 그 멈춤은 방정식이 아니라 격자에서 온 것입니다.

경계의 폭과 견주어 볼 수도 있습니다. (4)의 진행파는 $z$가 $\sqrt{2}$쯤 변하는 사이에 값이 크게 바뀝니다. $h \ge \frac{2}{a} > 4$이면 그 폭 안에 격자점이 하나도 없을 수 있습니다.

(3)은 이 잘못이 $k$를 줄여서는 고쳐지지 않는다는 말입니다. 차분법의 [[implicit-explicit-scheme-for-reaction-diffusion|차분 정상해]]가 $k$와 $\theta$에 따르지 않는 것과 같은 까닭입니다. 막고 있는 벽이 시각과 상관없는 부등식을 만족하기 때문입니다.

:::figure{name="propagation-failure-on-a-lattice" alt="위 그림은 시각 150의 모습이다. 간격이 5인 격자의 값은 처음 경계 자리에서 거의 움직이지 않았고, 원래 방정식의 진행파는 오른쪽으로 21쯤 나아갔다. 아래 그림은 간격과 문턱의 평면이고, 점이 조건의 경계 곡선 위에 있다."}
왼쪽 칸이 모두 $1$, 오른쪽 칸이 모두 $0$인 처음 값에서 격자 방정식을 수치로 푼 것과, 같은 자리에서 출발한 (4)의 진행파입니다. 세로 점선이 처음 경계입니다. $h \ge \frac{2}{a}$이면 시각을 늘려도 격자의 값은 건너가지 못합니다. $h$를 줄이면 움직이기 시작하고 진행파에 가까워집니다. 칠한 곳은 멈추기에 충분한 조건일 뿐이어서, 그 바로 왼쪽에서도 멈춘 것으로 보이는 값이 있습니다.
:::

## 증명

:::idea
시각에 따라 변하지 않는 계단 모양의 벡터가 격자 방정식의 부등식 꼴을 만족하는지 본다. 만족하면 비교에 의해 그 아래에서 시작한 해는 계단을 넘지 못한다.
:::

:::hint
$j \le j_0$에서 $1$, $j > j_0$에서 $\alpha$인 벡터에서 부등식을 확인할 칸은 사실상 $j_0 + 1$ 하나이다.
:::

:::proof
$q = \frac{k}{h^2}$으로 쓴다.

**(1).** (i) $u$와 $v$의 성분은 $[0, T]$에서 연속이므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 그 값이 모두 어떤 구간 $[-M, M]$에 든다. $f$는 다항식이므로 $f'$은 $[-M, M]$에서 유계이고, [[mean-value-theorem|평균값 정리]]에 의해 $L \ge 0$이 있어 $[-M, M]$의 모든 $s$, $\sigma$에서 $|f(s) - f(\sigma)| \le L|s - \sigma|$이다. $w = u - v$로 두면
$$
\begin{aligned}
w_j' &\le \frac{w_{j-1} - 2w_j + w_{j+1}}{h^2} \\
&\quad + f(u_j) - f(v_j)
\end{aligned}
$$
이다. $\varepsilon > 0$에 대하여 모든 $t$와 $j$에서 $w_j(t) < \varepsilon\exp((L + 1)t)$임을 보이자. $t = 0$에서는 $w_j(0) \le 0 < \varepsilon$이므로 성립한다. 어떤 $t$와 $j$에서 성립하지 않는다면, 어느 한 $j$에서라도 $w_j(t) \ge \varepsilon\exp((L + 1)t)$인 $t$의 집합은 공집합이 아니고 닫혀 있으므로 가장 작은 원소 $t_\ast > 0$이 있다. $t < t_\ast$에서는 모든 $j$에서 $<$이므로, $t_\ast$에서는 모든 $i$에서 $w_i(t_\ast) \le \varepsilon\exp((L + 1)t_\ast)$이고 등호인 $j$가 있다. 이 $j$에서 $w_j(t) - \varepsilon\exp((L + 1)t)$는 $t < t_\ast$에서 음수이고 $t_\ast$에서 $0$이므로 $t_\ast$에서의 (왼쪽) 미분계수는 $0$ 이상이다. 곧
$$
w_j'(t_\ast) \ge (L + 1)w_j(t_\ast)
$$
이다. 그런데 $w_j(t_\ast) > 0$이고 $w_{j-1}(t_\ast), w_{j+1}(t_\ast) \le w_j(t_\ast)$이므로 위의 부등식에서 $w_j'(t_\ast) \le Lw_j(t_\ast)$이다. 모순이다. $\varepsilon$은 아무 양수이므로 $w \le 0$이다.

(ii) 격자 방정식의 오른쪽은 $\mathbb{R}^{J+1}$에서 연속미분가능한 사상이므로 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 국소 립시츠]]의 (4)에 의해 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고, 그 항목의 (1)에 의해 $u(0)$에서 시작하는 최대 해가 정확히 하나 있다. $T > 0$이 그 정의역의 원소이면 $[0, T]$에서 (i)을 쓴다. $f(0) = f(1) = 0$이므로 모든 성분이 $0$인 상수와 모든 성분이 $1$인 상수는 격자 방정식의 해이다. 따라서 $[0, T]$에서 $0 \le u_j \le 1$이다. 해가 $t \ge 0$에서 유계이므로 [[maximal-solution-leaves-compact-sets|최대 해와 콤팩트 집합]]의 (4)의 (ii)에 의해 $t \ge 0$ 전체에서 정의된다.

**계단 벡터.** $j \le j_0$에서 $\overline{u}_j = 1$, $j > j_0$에서 $\overline{u}_j = \alpha$라 하고
$$
h^{-2}(A\overline{u})_j \ge f(\overline{u}_j)
$$
를 모든 $j$에서 확인한다. 이 부등식을 (가)라 하자.

- $j < j_0$이면 이웃도 모두 $1$이므로 왼쪽은 $0$이고 $f(1) = 0$이다.
- $j = j_0$이면 이웃은 $1$이거나 $\alpha$이므로 왼쪽은 $0$ 이상이고 $f(1) = 0$이다.
- $j = j_0 + 1$이면 $j \le J - 1$이므로 이웃은 $1$과 $\alpha$이다. 왼쪽은 $-h^{-2}(1 - \alpha)$이고 오른쪽은 $-\alpha(1 - \alpha)(a - \alpha)$이다. $1 - \alpha > 0$으로 나누면 (가)는 $\frac{1}{h^2} \le \alpha(a - \alpha)$와 같은 말이다.
- $j > j_0 + 1$이면 이웃도 모두 $\alpha$이므로 왼쪽은 $0$이고, $0 < \alpha < a$이므로 $f(\alpha) < 0$이다.

$\alpha(a - \alpha) = \frac{a^2}{4} - (\alpha - \frac{a}{2})^2$이므로 조건을 만족하는 $\alpha$가 있는 것은 정확히 $\frac{1}{h^2} \le \frac{a^2}{4}$, 곧 $h \ge \frac{2}{a}$일 때이고 이때 $\alpha = \frac{a}{2}$이면 된다.

**아래쪽 계단.** $h \ge \frac{2}{a}$, $1 \le j_0 \le J - 2$라 하고 $b = \frac{1 + a}{2}$로 둔다. $j \le j_0$에서 $\underline{u}_j = b$, $j > j_0$에서 $\underline{u}_j = 0$이면 모든 $j$에서 $h^{-2}(A\underline{u})_j \le f(\underline{u}_j)$임을 보이자. $j > j_0$이면 이웃은 $0$ 이상이므로 왼쪽은 $0$ 이하이고 $f(0) = 0$이다. $j < j_0$이면 왼쪽은 $0$이고 $a < b < 1$이므로 $f(b) > 0$이다. $j = j_0$이면 $j_0 \ge 1$이므로 이웃은 $b$와 $0$이고, 왼쪽은 $h^{-2}b$, 오른쪽은 $b(1 - b)(b - a) = b\bigl( \frac{1 - a}{2} \bigr)^2$이다. $a < 1 - a$이므로 $\frac{1}{h^2} \le \frac{a^2}{4} < \frac{(1 - a)^2}{4}$이다.

**(2).** $u(0) \in [0, 1]^{J+1}$이고 $j > j_0$에서 $u_j(0) \le \alpha$이면 $u(0) \le \overline{u}$이다. $v$를 상수 $\overline{u}$로 두면 (가)에 의해 (1)의 (i)의 부등식에서 왼쪽은 $0$, 오른쪽은 $0$ 이상이다. 모든 $T$에서 $u(t) \le \overline{u}$이므로 $j > j_0$에서 $u_j(t) \le \alpha$이다. 마지막 주장은 $\underline{u} \le u(0)$이므로 $\underline{u}$와 $u$를 비교하면 나온다.

**(3).** $f'(s) = -3s^2 + 2(1 + a)s - a$는 이차항의 계수가 음수이므로 $[0, 1]$에서의 최솟값은 $f'(0) = -a$와 $f'(1) = -(1 - a)$ 가운데 작은 쪽이고, $a < \frac{1}{2}$이므로 $-(1 - a)$이다. 따라서 $k$에 대한 가정과 차분법 항목의 (2)의 (iii)에 의해 $[0, 1]$에서 순서 조건이 성립하고, 그 항목의 (3)에 의해 모든 $U^m$은 $[0, 1]^{J+1}$에 든다. (가)에 $k$를 곱하면 $qA\overline{u} \ge kf(\overline{u})$이고, 이것을 옮겨 적으면
$$
\begin{aligned}
&(I + \theta qA)\overline{u} \\
&\ \ge \bigl( I - (1 - \theta)qA \bigr)\overline{u} + kf(\overline{u})
\end{aligned}
$$
이다. 따라서 $U^m \le \overline{u}$이면 그 항목의 (2)의 (ii)를 $V = V' = \overline{u}$로 써서 $U^{m+1} \le \overline{u}$를 얻는다. $m$에 대한 귀납으로 모든 $m$에서 성립한다. 아래쪽 계단에서는 부등호를 모두 뒤집는다.

**(4).** $a < \frac{1}{2}$이므로 $c > 0$이다. $\varphi$를 미분하면
$$
\begin{aligned}
\varphi' &= -\frac{\varphi(1 - \varphi)}{\sqrt{2}}, \\
\varphi'' &= -\frac{(1 - 2\varphi)\varphi'}{\sqrt{2}} \\
&= \frac{\varphi(1 - \varphi)(1 - 2\varphi)}{2}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\varphi'' + c\varphi' + f(\varphi) \\
&= \varphi(1 - \varphi)\Bigl( \frac{1}{2} - \varphi \\
&\qquad - \frac{1 - 2a}{2} + \varphi - a \Bigr) = 0
\end{aligned}
$$
이다. 모든 $z$에서 $0 < \varphi(z) < 1$이므로 $\varphi' < 0$이고, $z \to -\infty$이면 $\varphi \to 1$, $z \to \infty$이면 $\varphi \to 0$이다. 곧 $\varphi$는 빠르기 $c$의 진행파이고, [[travelling-wave-of-reaction-diffusion|진행파]] 항목의 (6)을 $n = 1$, $e = 1$로 쓰면 $\varphi(x - ct)$가 방정식을 만족한다. $\varphi(z) = \frac{1}{2}$인 것은 정확히 $z = 0$일 때이다.
:::

## 예시와 반례

:::example[문턱이 0.4 이고 간격이 5 일 때]
$a = \frac{2}{5}$이면 $\frac{2}{a} = 5$입니다. $h = 5$이고 왼쪽 칸이 모두 $1$, 오른쪽 칸이 모두 $0.2$라 하고 경계 바로 오른쪽 칸을 봅시다.

- 이웃에게서 받는 양: $\frac{1 - 0.2}{25} = 0.032$
- 반응: $f(0.2) = 0.2 \cdot 0.8 \cdot (-0.2) = -0.032$

정확히 비깁니다. 이 칸의 값이 $0.2$에 이르면 더 오르지 못합니다. 원래 방정식의 진행파는 빠르기가 $\frac{1 - 0.8}{\sqrt{2}} \approx 0.141$이므로 시각 $400$까지 약 $56.6$만큼, 곧 열한 칸 넘게 나아갑니다.
:::

:::example[간격을 바꾸며 계산하기]
$a = 0.4$이고 $j \le 20$에서 $1$, 나머지에서 $0$인 처음 값으로 격자 방정식을 시각 $400$까지 계산했습니다. 값이 $\frac{1}{2}$인 자리(격자점 사이는 직선으로 잇는다)가 오른쪽으로 옮겨 간 거리는 다음과 같습니다.

| $h$ | 옮겨 간 거리 |
|---|---|
| $5$ | $0.161$ |
| $4.5$ | $0.225$ |
| $4.1$ | $0.365$ |
| $4$ | $4.6$ |
| $3.5$ | $32.1$ |
| $3$ | $43.5$ |
| $2$ | $52.9$ |
| $1$ | $55.6$ |

$h = 5$에서는 (2)가 말하는 대로 멈춥니다. $h = 4.5$와 $4.1$에서도 처음에 조금 움직인 뒤 멈춘 것으로 보입니다. (2)의 조건은 멈추기에 충분한 조건이고, 꼭 필요한 조건이라고 말하지는 않습니다. $h = 3$에서는 멈추지 않지만 원래 방정식의 $56.6$에 견주면 꽤 느립니다. $h$가 작아지면 거리가 $56.6$에 다가가는 것처럼 보입니다. $h \to 0$일 때 격자에서의 빠르기가 (4)의 $c$로 간다는 것은 이 사이트에서는 증명하지 않습니다.
:::

:::counterexample[문턱이 없는 반응에는 이 논법을 쓸 수 없다]
$f(s) = s(1 - s)$로 바꾸고 증명의 계단 벡터를 그대로 써 봅시다. 경계 바로 오른쪽 칸에서 필요한 부등식은
$$
-\frac{1 - \alpha}{h^2} \ge \alpha(1 - \alpha)
$$
입니다. $0 < \alpha < 1$이면 왼쪽은 음수이고 오른쪽은 양수이므로 $h$가 아무리 커도 성립하지 않습니다. 이웃에게서 아무리 조금 받아도 반응이 그것을 키우기 때문입니다.
:::

:::counterexample[경계가 끝에서 한 칸일 때]
(2)는 $j_0 \le J - 2$를 가정합니다. $j_0 = J - 1$이면 오른쪽에는 $j = J$ 한 칸만 있고, 거울 끝에서는 이 칸의 두 이웃이 모두 $1$입니다. 받는 양이 두 배가 되므로 $a = 0.4$, $h = 5$이고 모든 $j < J$에서 $u_j(0) = 1$, $u_J(0) = 0.2$이면
$$
u_J'(0) = \frac{2 \cdot 0.8}{25} - 0.032 = 0.032 > 0
$$
입니다. 곧바로 $0.2$를 넘습니다.
:::

## 확인 질문

:::check[$a = \frac{1}{4}$이면 (2)는 $h$가 얼마 이상일 때 멈춘다고 말합니까? 이때 $\theta = 1$인 차분법에서 $k$는 얼마까지 허락됩니까?]
$h \ge 8$입니다. $k(1 - a) \le 1$이므로 $k \le \frac{4}{3}$입니다.
:::

:::check[계산에서 경계가 움직이지 않았습니다. 원래 방정식의 성질인지 격자 때문인지 어떻게 가려 볼 수 있습니까?]
$h$를 줄여 다시 계산합니다. 격자 때문이라면 $h$를 줄였을 때 움직이기 시작합니다. $k$만 줄여서는 알 수 없습니다. (3)의 조건이 $k$에 따르지 않기 때문입니다. 반응항이 이 항목의 것이면 (4)의 빠르기와 견주어 볼 수도 있습니다.
:::
