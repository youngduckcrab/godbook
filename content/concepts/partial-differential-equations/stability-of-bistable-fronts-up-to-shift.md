---
title: 쌍안정 진행파 가두기
title_en: Trapping Solutions Between Shifted Bistable Waves
aliases: [쌍안정 진행파의 안정성, 진행파의 옮김까지의 안정성, 파이프와 매클라우드의 윗해, 두 진행파 사이에 가두기, stability of bistable waves, stability up to shift, trapping between shifted waves, Fife–McLeod supersolutions]
kind: theorem
field: partial-differential-equations
msc: ["35B35", "35K57", "35C07", "35B40"]
level: grad
summary: "쌍안정형에서 처음 값이 왼쪽 끝에서 문턱보다 높고 오른쪽 끝에서 문턱보다 낮으면, 해는 조금씩 옮긴 두 진행파 사이에 지수적으로 줄어드는 오차만 두고 갇힌다. 그래서 해는 진행파와 같은 빠르기로 나아가고, 처음에 진행파와 가까우면 언제까지나 가깝다. 쓰이는 상수를 모두 적는다."
requires: [moving-subsolutions-from-the-phase-plane, types-of-scalar-reaction-terms, travelling-wave-of-reaction-diffusion, unique-speed-of-bistable-waves, explicit-travelling-fronts, comparison-on-space-time-regions, spatially-homogeneous-solutions, continuous-on-compact-is-uniformly-continuous, extreme-value-theorem-for-compact-spaces, intermediate-value-theorem]
proof: full
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절 식 (1.3) 뒤의 두 문단 (p.2)"
    checked: original
    note: "출처는 쌍안정형의 진행파가 하나뿐인 빠르기를 갖는다는 것과, 작은 흔들림에 대한 진행파의 반응이 많이 연구되었다는 것을 문헌과 함께 적는다. (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$f$는 문턱이 $a$인 [[types-of-scalar-reaction-terms|쌍안정형]]이다. $F(1)$의 부호는 가정하지 않는다. $c$를 $f$의 [[unique-speed-of-bistable-waves|하나뿐인 빠르기]], $\varphi$를 그 빠르기의 [[travelling-wave-of-reaction-diffusion|진행파]] 하나라 하고
$$
L = \max_{[0, 1]}|f'|, \quad B = \max_{\mathbb{R}}|\varphi'|
$$
로 둔다. 연속함수 $u_0 : \mathbb{R} \to [0, 1]$이 처음 값인 $\partial_tu = \partial_1\partial_1u + f(u)$의 해 $u$는 [[moving-subsolutions-from-the-phase-plane|위상평면에서 만드는 움직이는 아랫해]]의 $n = 1$인 것이다. $s < 0$에서 $\tilde f(s) = f'(0)s$, $0 \le s \le 1$에서 $\tilde f(s) = f(s)$, $s > 1$에서 $\tilde f(s) = f'(1)(s - 1)$로 둔다.

1. (**가두기**) $0 < q^+ < a$, $0 < q^- < 1 - a$라 하자. $f$, $\varphi$, $q^+$, $q^-$로 정해지는 양수 $\eta$, $K$가 있어 다음이 성립한다. $s_1, s_2 \in \mathbb{R}$, $0 \le q_1 \le q^-$, $0 \le q_2 \le q^+$이면
   $$
   \begin{aligned}
   &V^-(x, t) \\
   &\ = \varphi\bigl(x - ct - \xi_1(t)\bigr) - q_1e^{-\eta t}, \\
   &V^+(x, t) \\
   &\ = \varphi\bigl(x - ct - \xi_2(t)\bigr) + q_2e^{-\eta t}
   \end{aligned}
   $$
   는 차례로 $\partial_tw = \partial_1\partial_1w + \tilde f(w)$의 고전적인 [[comparison-on-space-time-regions|아랫해와 윗해]]이다. 여기서
   $$
   \begin{aligned}
   \xi_1(t) &= s_1 - Kq_1(1 - e^{-\eta t}), \\
   \xi_2(t) &= s_2 + Kq_2(1 - e^{-\eta t})
   \end{aligned}
   $$
   이다. 따라서 모든 $x$에서 $\varphi(x - s_1) - q_1 \le u_0(x)$이면 모든 $x$와 $t \ge 0$에서
   $$
   \begin{aligned}
   &\varphi(x - ct - s_1 + Kq_1) - q_1e^{-\eta t} \\
   &\ \le u(x, t)
   \end{aligned}
   $$
   이고, 모든 $x$에서 $u_0(x) \le \varphi(x - s_2) + q_2$이면
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ \le \varphi(x - ct - s_2 - Kq_2) \\
   &\qquad + q_2e^{-\eta t}
   \end{aligned}
   $$
   이다.
2. (**갇히는 처음 값**) $X > 0$, $0 < q_2 < a$, $0 < q_1 < 1 - a$가 있어 $x \ge X$에서 $u_0(x) \le q_2$, $x \le -X$에서 $u_0(x) \ge 1 - q_1$이라 하자. 그러면 $s_1$, $s_2$가 있어 모든 $x$에서
   $$
   \begin{aligned}
   \varphi(x - s_1) - q_1 &\le u_0(x) \\
   &\le \varphi(x - s_2) + q_2
   \end{aligned}
   $$
   이다.
3. (**같은 빠르기로 나아간다**) (2)의 가정 아래, $0 < \lambda < 1$이면 실수 $R$과 $t_1 \ge 0$이 있어 $t \ge t_1$일 때 $u(x, t) = \lambda$인 $x$가 있고, 그런 $x$는 모두 $|x - ct| \le R$을 만족한다. 그런 $x$를 시각마다 하나 잡은 것을 $x_\lambda(t)$라 하면 $x_\lambda(t)/t \to c$이다.
4. (**옮김을 허용하지 않은 안정성**) $q^+$, $q^-$와 (1)의 $K$에 대하여 $q_* = \min\{q^+, q^-\}$, $C = \max\{1/q_*,\ 1 + KB\}$라 하자. 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\sup_x |u(x, t) - \varphi(x - ct)| \\
   &\ \le C\sup_x |u_0(x) - \varphi(x)|
   \end{aligned}
   $$
   이다.
:::

:::english
Let $f$ be bistable with threshold $a$; no sign of $F(1)$ is assumed. Let $c$ be the unique speed of $f$, let $\varphi$ be a travelling wave with that speed, and put $L = \max_{[0,1]}|f'|$, $B = \max_{\mathbb{R}}|\varphi'|$. The solution $u$ of $\partial_tu = \partial_1\partial_1u + f(u)$ with continuous initial value $u_0 : \mathbb{R} \to [0, 1]$ is that of the item on moving subsolutions with $n = 1$. Put $\tilde f(s) = f'(0)s$ for $s < 0$, $\tilde f(s) = f(s)$ for $0 \le s \le 1$, and $\tilde f(s) = f'(1)(s - 1)$ for $s > 1$.

1. (**Trapping**) Let $0 < q^+ < a$ and $0 < q^- < 1 - a$. There are positive $\eta$, $K$, determined by $f$, $\varphi$, $q^+$ and $q^-$, such that the following holds. If $s_1, s_2 \in \mathbb{R}$, $0 \le q_1 \le q^-$ and $0 \le q_2 \le q^+$, then $V^-(x, t) = \varphi(x - ct - \xi_1(t)) - q_1e^{-\eta t}$ and $V^+(x, t) = \varphi(x - ct - \xi_2(t)) + q_2e^{-\eta t}$, with $\xi_1(t) = s_1 - Kq_1(1 - e^{-\eta t})$ and $\xi_2(t) = s_2 + Kq_2(1 - e^{-\eta t})$, are a classical subsolution and a classical supersolution of $\partial_tw = \partial_1\partial_1w + \tilde f(w)$, respectively. Hence if $\varphi(x - s_1) - q_1 \le u_0(x)$ for all $x$, then $\varphi(x - ct - s_1 + Kq_1) - q_1e^{-\eta t} \le u(x, t)$ for all $x$ and $t \ge 0$; and if $u_0(x) \le \varphi(x - s_2) + q_2$ for all $x$, then $u(x, t) \le \varphi(x - ct - s_2 - Kq_2) + q_2e^{-\eta t}$.
2. (**Data that are trapped**) Suppose there are $X > 0$, $0 < q_2 < a$ and $0 < q_1 < 1 - a$ with $u_0(x) \le q_2$ for $x \ge X$ and $u_0(x) \ge 1 - q_1$ for $x \le -X$. Then there are $s_1$, $s_2$ with $\varphi(x - s_1) - q_1 \le u_0(x) \le \varphi(x - s_2) + q_2$ for all $x$.
3. (**Same speed**) Under the assumptions of (2), for $0 < \lambda < 1$ there are real numbers $R$ and $t_1 \ge 0$ such that for $t \ge t_1$ there is an $x$ with $u(x, t) = \lambda$, and every such $x$ satisfies $|x - ct| \le R$. If $x_\lambda(t)$ denotes one such $x$ for each $t$, then $x_\lambda(t)/t \to c$.
4. (**Stability without allowing a shift**) For $q^+$, $q^-$ and the $K$ of (1), put $q_* = \min\{q^+, q^-\}$ and $C = \max\{1/q_*, 1 + KB\}$. For all $t \ge 0$ we have $\sup_x |u(x, t) - \varphi(x - ct)| \le C\sup_x |u_0(x) - \varphi(x)|$.
:::

## 직관

진행파를 조금 흔들면 어떻게 되는지 봅시다. 높은 쪽 $1$ 가까이와 낮은 쪽 $0$ 가까이에서는 반응이 값을 $1$과 $0$으로 도로 끌어당깁니다. 그래서 진행파에 작은 수 $q$를 더한 것은 양쪽 끝에서는 진행파로 돌아가려 하고, 그 오차는 $e^{-\eta t}$처럼 줄어듭니다.

가운데에서는 사정이 다릅니다. 중간 높이에서는 반응이 오차를 키울 수 있습니다. 대신 그곳에서는 진행파의 경사가 가파릅니다. 경사진 곳에서 그래프를 옆으로 조금 미는 것은 값을 위로 올리는 것과 같으므로, 커지는 오차를 옆으로 미는 것으로 갚을 수 있습니다. 오차가 지수적으로 줄어드니 미는 양의 합은 유한하고, 그 합이 $Kq$입니다.

그래서 윗해는 "조금 들어 올린 진행파"에서 출발하여 "조금 더 앞으로 간 진행파"로 끝납니다. 아래쪽도 같습니다. 해는 그 사이에 갇힙니다.

옮겨 간 만큼은 되돌아오지 않습니다. 진행파를 옮긴 것도 진행파이므로, 어느 자리로 돌아가야 한다는 힘이 없습니다. (4)는 처음의 오차가 작으면 옮겨 간 거리도 작다는 말입니다.

## 증명

:::idea
$\varphi(x - ct - \xi(t)) + q(t)$를 방정식에 넣으면 남는 것은 $-\xi'\varphi' + q' - [\tilde f(\varphi + q) - f(\varphi)]$이다. 끝 쪽에서는 반응이, 가운데에서는 옮기는 항 $-\xi'\varphi'$이 이것을 $0$ 이상으로 만든다.
:::

:::hint
$\tilde f(s + q) - \tilde f(s) = q\,G(s, q)$로 쓰고, $s = 0$과 $s = 1$에서 $G$가 음수인 것을 확인하세요.
:::

:::hint
$\eta$를 먼저, 다음에 $\delta$를, 그다음에 $\delta \le \varphi \le 1 - \delta$인 곳의 기울기의 최솟값 $\beta$를, 마지막으로 $K$를 정합니다.
:::

:::proof
$\tilde f$는 연속미분가능하고 $|\tilde f'| \le L$이다. $u$의 값은 $[0, 1]$에 들므로 $u$는 $\tilde f$에 대한 방정식의 해이기도 하다. $\varphi'(z) \to 0$ $(z \to \pm\infty)$이므로 $B$는 있다.

**(1). 상수를 정하는 순서.** $-q^- \le q \le q^+$, $0 \le s \le 1$에서
$$
G(s, q) = \int_0^1\tilde f'(s + \theta q)\,d\theta
$$
라 하자. $G$는 연속이고 $|G| \le L$이며 $\tilde f(s + q) - \tilde f(s) = q\,G(s, q)$이다.

*$\eta$.* $q > 0$이면 $G(0, q) = f(q)/q < 0$이고, $G(1, q) = f'(1) < 0$이다. $q < 0$이면 $G(0, q) = f'(0) < 0$이고
$$
G(1, q) = \frac{f(1 - |q|)}{-|q|} < 0
$$
이다. $|q| < 1 - a$이면 $1 - |q| > a$이기 때문이다. $q = 0$에서는 $f'(0)$과 $f'(1)$이다. 그러므로 콤팩트 집합 $\{0, 1\} \times [-q^-, q^+]$에서 연속인 $G$의 최댓값은 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]에 의해 있고 음수이다. 그것을 $-2\eta$라 한다.

*$\delta$.* $G$는 콤팩트 집합 위에서 연속이므로 [[continuous-on-compact-is-uniformly-continuous|고른 연속]]이고, $\delta \in (0, \frac12)$이 있어 $s \in [0, \delta] \cup [1 - \delta, 1]$이면 모든 $q \in [-q^-, q^+]$에서
$$
G(s, q) \le -\eta \quad (\mathrm{A})
$$
이다.

*$\beta$와 $K$.* $\varphi$의 값이 $[\delta, 1 - \delta]$에 드는 점 전체는 유계인 닫힌구간이고 그곳에서 $-\varphi'$은 연속이며 양수이다. 그 최솟값을 $\beta > 0$이라 하고
$$
K = \frac{\eta + L}{\eta\beta}
$$
로 둔다.

**윗해.** $z = x - ct - \xi_2(t)$, $q = q_2e^{-\eta t}$라 쓰면 $q' = -\eta q$, $\xi_2' = K\eta q \ge 0$이다. $\varphi'' + c\varphi' + f(\varphi) = 0$이므로
$$
\begin{aligned}
&\partial_tV^+ - \partial_1\partial_1V^+ - \tilde f(V^+) \\
&\ = -(c + \xi_2')\varphi' - \eta q \\
&\qquad - \varphi'' - \tilde f(\varphi + q) \\
&\ = -K\eta q\,\varphi'(z) - \eta q - q\,G(\varphi(z), q)
\end{aligned}
$$
이다. 이것이 $0$ 이상임을 보인다.
- $\varphi(z) \le \delta$이거나 $\varphi(z) \ge 1 - \delta$이면 $-\varphi' > 0$이고 $(\mathrm{A})$에 의해 $-\eta q - qG \ge -\eta q + \eta q = 0$이다.
- $\delta \le \varphi(z) \le 1 - \delta$이면 $-\varphi' \ge \beta$이고 $|G| \le L$이므로 값은 $q(K\eta\beta - \eta - L) = 0$ 이상이다.

**아랫해.** $z = x - ct - \xi_1(t)$, $q = q_1e^{-\eta t}$라 쓰면 $\xi_1' = -K\eta q$이고
$$
\begin{aligned}
&\partial_tV^- - \partial_1\partial_1V^- - \tilde f(V^-) \\
&\ = -(c + \xi_1')\varphi' + \eta q \\
&\qquad - \varphi'' - \tilde f(\varphi - q) \\
&\ = K\eta q\,\varphi'(z) + \eta q + q\,G(\varphi(z), -q)
\end{aligned}
$$
이다. 끝 쪽에서는 $\varphi' < 0$과 $(\mathrm{A})$에 의해 $\eta q - \eta q = 0$ 이하이고, 가운데에서는 $q(-K\eta\beta + \eta + L) = 0$ 이하이다.

**비교.** $V^\pm$은 유계이고 두 번 연속미분가능하므로 [[comparison-on-space-time-regions|비교 원리]]의 (1)에 의해 차례로 윗해와 아랫해이다. $V^+(x, 0) = \varphi(x - s_2) + q_2 \ge u_0(x)$이면 그 항목의 (5)에 의해 $u \le V^+$이고, $\varphi$가 감소하며 $\xi_2(t) \le s_2 + Kq_2$이므로 $V^+(x, t) \le \varphi(x - ct - s_2 - Kq_2) + q_2e^{-\eta t}$이다. 아래쪽도 $\xi_1(t) \ge s_1 - Kq_1$에서 같은 방법으로 나온다.

**(2).** $z \to -\infty$일 때 $\varphi(z) \to 1$이므로 $\varphi(X - s_2) + q_2 \ge 1$인 $s_2$가 있다. $x \le X$이면 $\varphi(x - s_2) + q_2 \ge 1 \ge u_0(x)$이고, $x \ge X$이면 $u_0(x) \le q_2$이다. 또 $\varphi(-X - s_1) \le q_1$인 $s_1$이 있다. $x \ge -X$이면 $\varphi(x - s_1) - q_1 \le 0 \le u_0(x)$이고, $x \le -X$이면 $\varphi(x - s_1) - q_1 \le 1 - q_1 \le u_0(x)$이다.

**(3).** (2)의 $q_1$, $q_2$에 대하여 $q^- = q_1$, $q^+ = q_2$로 두고 (1)을 쓴다. $\mu = \frac12\min\{\lambda, 1 - \lambda\}$라 하고 $t_1$을 $t \ge t_1$에서 $q_1e^{-\eta t}, q_2e^{-\eta t} \le \mu$이게 잡는다. $z = x - ct$라 하면 $t \ge t_1$에서
$$
\begin{aligned}
&\varphi(z - s_1 + Kq_1) - \mu \le u(x, t) \\
&\ \le \varphi(z - s_2 - Kq_2) + \mu
\end{aligned}
$$
이다. $R > 0$을 $\varphi(-R - s_1 + Kq_1) > \lambda + \mu$, $\varphi(R - s_2 - Kq_2) < \lambda - \mu$이게 잡을 수 있다. $\lambda + \mu < 1$, $\lambda - \mu > 0$이기 때문이다. 그러면 $z \le -R$에서 $u > \lambda$, $z \ge R$에서 $u < \lambda$이다. [[intermediate-value-theorem|중간값 정리]]에 의해 $u(x, t) = \lambda$인 $x$가 있고, 그런 $x$는 모두 $|x - ct| < R$이다. $t$로 나누면 마지막 말이 나온다.

**(4).** $\varepsilon = \sup_x |u_0(x) - \varphi(x)|$라 하자. $\varepsilon \ge q_*$이면 두 함수의 값이 $[0, 1]$에 들므로 왼쪽은 $1 \le \varepsilon/q_*$ 이하이다. $\varepsilon < q_*$이면 (1)을 $s_1 = s_2 = 0$, $q_1 = q_2 = \varepsilon$으로 쓴다. 평균값 정리에 의해
$$
\begin{aligned}
u(x, t) &\le \varphi(x - ct - K\varepsilon) + \varepsilon \\
&\le \varphi(x - ct) + KB\varepsilon + \varepsilon
\end{aligned}
$$
이고 아래쪽도 같다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 삼차식의 상수]
$f(s) = s(1 - s)(s - \frac14)$라 합시다. [[explicit-travelling-fronts|식으로 적는 진행파]]의 (2)에 의해 $c = \frac{1}{2\sqrt2} \approx 0.354$, $\varphi(z) = \dfrac{1}{1 + e^{z/\sqrt2}}$이고 $-\varphi' = \frac{1}{\sqrt2}\varphi(1 - \varphi)$입니다. 따라서 $B = \frac{1}{4\sqrt2} \approx 0.177$입니다. $f'(s) = -3s^2 + \frac52s - \frac14$의 크기는 $s = 1$에서 가장 크고 $L = \frac34$입니다.

$q^+ = q^- = \frac18$로 둡시다. $-f(q)/q = (1 - q)(\frac14 - q)$는 $q = \frac18$에서 가장 작고 그 값은 $\frac{7}{64}$입니다. $f(1 - q)/q = (1 - q)(\frac34 - q)$의 최솟값은 $\frac{35}{64}$이고 $-f'(0) = \frac14$, $-f'(1) = \frac34$이므로 $2\eta = \frac{7}{64}$, $\eta \approx 0.055$입니다. $\delta = \frac{1}{40}$이면 $(\mathrm{A})$가 성립하는 것을 수치로 확인할 수 있습니다. 그러면 $\beta = \frac{1}{\sqrt2} \cdot \frac{1}{40} \cdot \frac{39}{40} \approx 0.0172$이고 $K \approx 854$입니다.

이 $K$는 실제로 옮겨 가는 거리보다 아주 큰 수입니다. 중요한 것은 $K$가 $q$와 $t$에 따르지 않는다는 점입니다.
:::

:::example[모양이 전혀 다른 처음 값]
같은 $f$에서 $u_0$이 $x \le 0$에서 $1$, $x \ge 1$에서 $\frac15$이고 사이를 직선으로 이은 것이라 합시다. $\frac15 < \frac14$이므로 (2)의 가정이 $q_2 = \frac15$, $q_1 = \frac12$로 성립합니다. 오른쪽 끝의 값이 $0$이 아닌데도 해는 (3)에 의해 $0.354$의 빠르기로 나아갑니다. 먼 앞쪽에 남은 $\frac15$은 진행파가 그곳에 도착하기 전에 거의 $0$으로 줄어듭니다.
:::

:::counterexample[단안정형에서는 갇히지 않는다]
$f(s) = s(1 - s)$이고 $\varphi$가 빠르기 $2$의 진행파라 합시다. $0 < \varepsilon < 1$이고 $u_0(x) = \varphi(x) + \varepsilon(1 - \varphi(x))$라 하면 $|u_0 - \varphi| \le \varepsilon$이지만 모든 $x$에서 $u_0(x) \ge \varepsilon$입니다. [[spatially-homogeneous-solutions|자리에 관계없는 해]]의 (4)에 의해 $u$는 고르게 $1$로 가고, $\sup_x |u(x, t) - \varphi(x - 2t)| \to 1$입니다. 낮은 쪽 상태 $0$이 불안정하므로 (4)와 같은 안정성은 성립하지 않습니다.
:::

:::counterexample[앞쪽의 값이 문턱보다 크면]
쌍안정형이어도 $x \ge X$에서 $u_0(x) \ge q_2$이고 $q_2 > a$이며 $x \le X$에서도 $u_0(x) \ge q_2$이면, 같은 까닭으로 해는 고르게 $1$로 갑니다. 진행파 하나의 모양으로 나아가지 않습니다. (2)의 $q_2 < a$를 $a$보다 큰 수로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[u₀(x) = φ(x − 1)이면 해는 φ(x − ct)에 가까워지는가? 이것은 (4)와 어긋나는가?]
해는 $\varphi(x - ct - 1)$이고 $\varphi(x - ct)$와의 차의 상한은 언제까지나 처음과 같습니다. 가까워지지 않습니다. (4)는 차가 처음 차의 상수배를 넘지 않는다는 말이지 $0$으로 간다는 말이 아니므로 어긋나지 않습니다.
:::

:::check[증명에서 K를 정할 때 β로 나눈다. φ의 값이 0에 아주 가까운 곳까지 β를 정하려 하면 왜 안 되는가?]
$z \to \infty$일 때 $\varphi'(z) \to 0$이므로 그런 곳의 $-\varphi'$의 하한은 $0$이고 $K$를 정할 수 없습니다. 그래서 $\varphi$가 $0$이나 $1$에 가까운 곳은 반응의 끌어당김 $(\mathrm{A})$으로 따로 처리합니다.
:::
