---
title: 반응항이 있는 방정식의 비교 원리
title_en: Comparison Principle for Semilinear Heat Equations
aliases: [반응 확산 방정식의 비교 원리, 반선형 열방정식의 비교 원리, 상미분방정식으로 만드는 장벽, 피셔 방정식의 비교, comparison principle for reaction-diffusion equations, semilinear heat equation, invariant interval, Fisher equation]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35B51", "35B44"]
level: grad
summary: "온도에 따라 열이 생기거나 없어지는 방정식 ∂_tu = lap u + g(u) 에서도 처음과 경계에서 작은 해는 끝까지 작다. 공간을 지운 상미분방정식의 해가 장벽이 되어, 해가 머무는 구간과 줄어드는 빠르기와 유한한 시각에 한없이 커지는 일을 알려 준다."
requires: [euclidean-metric-on-rn, continuous-map, second-partial-derivatives, vector-fields-and-forms, heat-equation-in-n-variables, maximum-principle-for-parabolic-equations, extreme-value-theorem-for-compact-spaces, derivative, exponential-function]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Maximum Principle 절의 Theorem [Weak Maximum Principle] 과 이어지는 따름정리 (heat.tex:967–1060)"
    checked: original
    note: "출처의 정리와 따름정리는 반응항이 없는 열방정식의 최대 원리와 유일성이다. 반응항이 있는 진술의 틀은 널리 알려진 것이고, 차를 선형 방정식으로 바꾸어 최대 원리를 쓰는 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.5 Nonlinear stability theory (pp.160–170)"
    checked: original
    note: "출처는 열원이 λu(1 − u²) 인 열방정식에서 0 인 해의 안정성을 선형화로 따지고, x 에 상관없는 해를 상미분방정식으로 구한다(식 (463)–(465)). (2)는 그런 해를 다른 해의 위아래 한계로 쓴다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Reaction–diffusion PDEs (p.68)"
    checked: original
    note: "출처는 구간에서 u_t = u_xx + f(u) 를 들고, 퍼지는 항과 반응항이 서로 겨룬다고 설명한다. 그 뒤에서 다루는 것은 정상해의 안정성이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이고 $x$에 대한 것이다. $T > 0$이다.

$g : \mathbb{R} \to \mathbb{R}$는 모든 $R > 0$에 대하여 실수 $L_R \ge 0$이 있어 $|y|, |z| \le R$이면 $|g(y) - g(z)| \le L_R|y - z|$인 함수이다. 이런 $g$를 **국소 립시츠**(locally Lipschitz)라 한다. 다음 두 경우를 함께 다룬다.

- **(가) 유계 영역.** $D = \overline{\Omega}$이고 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 열린집합이다. 포물 경계 $\Gamma_T$는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 것이다. $S = \Gamma_T$, $\Omega_0 = \Omega$로 둔다.
- **(나) 전체 공간.** $D = \Omega_0 = \mathbb{R}^n$이고 $S = \mathbb{R}^n \times \{0\}$이다.

이 항목에서 $u$, $v$는 $D \times [0, T]$에서 $\mathbb{R}$로의 연속함수이고, $\Omega_0 \times (0, T)$의 모든 점에서 $\partial_tu$가 있으며, $0 < t < T$마다 $x$에서의 값이 $u(x, t)$인 함수는 $\Omega_0$에서 두 번 연속미분가능하다($v$도 같다). (나)에서는 $u$와 $v$가 유계라는 것도 가정한다. $\Omega_0 \times (0, T)$에서
$$
\mathsf{N}u = \partial_tu - \operatorname{lap} u - g(u)
$$
로 쓴다. $\mathsf{N}$은 이 항목 안의 이름이다. $\mathsf{N}u = 0$인 $u$가 있다는 것은 이 항목에서 주장하지 않는다.

1. (**비교 원리**) $\Omega_0 \times (0, T)$에서 $\mathsf{N}u \le \mathsf{N}v$이고 $S$에서 $u \le v$이면, $D \times [0, T]$에서 $u \le v$이다. 따라서 $\mathsf{N}u = \mathsf{N}v$이고 $S$에서 $u = v$이면 $u = v$이다.
2. (**상미분방정식의 장벽**) $y, z : [0, T] \to \mathbb{R}$가 연속이고 $(0, T)$에서 미분가능하며 $y' \le g(y)$, $z' \ge g(z)$라 하자. $\mathsf{N}u = 0$이고 $S$의 모든 점 $(x, t)$에서 $y(t) \le u(x, t) \le z(t)$이면, $D \times [0, T]$의 모든 점에서 그러하다. 두 부등식 가운데 하나만 가정하면 그 하나가 성립한다.
3. (**지켜지는 구간**) $\alpha \le \beta$이고 $g(\alpha) \ge 0 \ge g(\beta)$라 하자. $\mathsf{N}u = 0$이고 $S$에서 $\alpha \le u \le \beta$이면 $D \times [0, T]$에서 $\alpha \le u \le \beta$이다. 특히 $g(0) = g(1) = 0$이면 $S$에서 $0 \le u \le 1$인 해는 끝까지 그러하다.
4. (**유한한 시각의 폭발**) (나)의 경우이고 $g(y) = y^2$, $\mathsf{N}u = 0$이라 하자. 실수 $m > 0$이 모든 $x$에서 $u(x, 0) \ge m$을 만족하면 $mT < 1$이고, $\mathbb{R}^n \times [0, T]$에서
   $$
   u(x, t) \ge \frac{m}{1 - mt}
   $$
   이다.
:::

:::english
Let $T > 0$ and let $g : \mathbb{R} \to \mathbb{R}$ be locally Lipschitz: for every $R > 0$ there is $L_R \ge 0$ with $|g(y) - g(z)| \le L_R|y - z|$ whenever $|y|, |z| \le R$. Two cases are treated together. (a) $D = \overline{\Omega}$ with $\Omega = \Omega_0$ a nonempty bounded open subset of $\mathbb{R}^n$, and $S = \Gamma_T$ the parabolic boundary. (b) $D = \Omega_0 = \mathbb{R}^n$ and $S = \mathbb{R}^n \times \{0\}$. Here $u$, $v$ are continuous on $D \times [0, T]$, have $\partial_tu$ at every point of $\Omega_0 \times (0, T)$ and are twice continuously differentiable in $x$ for $0 < t < T$; in case (b) they are also bounded. Write $\mathsf{N}u = \partial_tu - \operatorname{lap} u - g(u)$. Existence of $u$ with $\mathsf{N}u = 0$ is not claimed.

1. (**Comparison principle**) If $\mathsf{N}u \le \mathsf{N}v$ and $u \le v$ on $S$, then $u \le v$ on $D \times [0, T]$. Hence $\mathsf{N}u = \mathsf{N}v$ and $u = v$ on $S$ imply $u = v$.
2. (**Barriers from ordinary differential equations**) Let $y, z : [0, T] \to \mathbb{R}$ be continuous, differentiable on $(0, T)$, with $y' \le g(y)$ and $z' \ge g(z)$. If $\mathsf{N}u = 0$ and $y(t) \le u(x, t) \le z(t)$ on $S$, then this holds on $D \times [0, T]$. If only one of the two inequalities is assumed, that one follows.
3. (**Invariant intervals**) Let $\alpha \le \beta$ and $g(\alpha) \ge 0 \ge g(\beta)$. If $\mathsf{N}u = 0$ and $\alpha \le u \le \beta$ on $S$, then $\alpha \le u \le \beta$ on $D \times [0, T]$. In particular, if $g(0) = g(1) = 0$, a solution with $0 \le u \le 1$ on $S$ keeps these bounds.
4. (**Blow-up in finite time**) In case (b) let $g(y) = y^2$ and $\mathsf{N}u = 0$. If $m > 0$ and $u(x, 0) \ge m$ for all $x$, then $mT < 1$ and $u(x, t) \ge m/(1 - mt)$ on $\mathbb{R}^n \times [0, T]$.
:::

## 직관

온도가 $y$인 자리에서 열이 $g(y)$의 빠르기로 저절로 생긴다고 합시다. 불이 붙은 연료라면 $g$는 온도와 함께 커지고, 병균의 밀도라면 $y(1 - y)$처럼 자리가 차면 멈춥니다. 확산은 높은 곳을 낮추고 낮은 곳을 높입니다. 그래서 두 해 $u \le v$가 처음으로 만나는 자리와 시각이 있다면, 그 자리에서 $v - u$는 공간에 대해 최솟값 $0$을 갖고, 반응항 $g(u)$와 $g(v)$는 그 자리에서 같습니다. 남는 것은 확산뿐이고 확산은 $v - u$를 밀어 올립니다.

상수에서 출발한 해는 공간을 볼 필요가 없습니다. $y' = g(y)$를 풀면 됩니다. 비교 원리는 이 간단한 해를 자로 삼게 해 줍니다. 처음 온도가 $y(0)$ 이상이면 뒤의 온도도 $y(t)$ 이상입니다. 다만 유계 영역에서는 옆 경계에서도 자와 견주어야 합니다. 겉면을 차게 해 두면 아래쪽 자는 쓸 수 없습니다.

이 정리는 이미 있는 해를 견줄 뿐입니다. 해가 있다는 것은 뒤의 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]가 증명합니다.

## 증명

:::idea
두 해의 차 $w = u - v$는 선형 방정식을 만족합니다. $g(u) - g(v)$를 $w$로 나눈 몫을 계수로 보면 되고, 이 계수는 유계입니다. 연속인지는 알 수 없지만, [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]는 계수의 연속을 요구하지 않습니다.
:::

:::hint
전체 공간에서는 큰 공에서 시작합니다. 공의 겉면에서 $w$의 상한 이상이고 공을 키우면 안쪽의 점에서 $0$으로 가는 함수를 찾아 보세요. $\lVert x \rVert^2 + 2nt$가 열방정식의 해라는 것이 도움이 됩니다.
:::

:::hint
(4)에서 $mT \ge 1$이라고 가정하고, $\frac{1}{m}$보다 작은 시각까지만 상미분방정식의 해와 견주어 보세요.
:::

:::proof
**1의 증명.** $u$와 $v$는 유계이다. (가)에서는 $\overline{\Omega} \times [0, T]$가 콤팩트이기 때문이고(ℝⁿ 의 열방정식의 (7), [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]), (나)에서는 가정이다. $|u|, |v| \le R$인 $R > 0$을 잡고 $L = L_R$라 하자. $w = u - v$로 두고, $\Omega_0 \times (0, T)$의 점에서 $w \ne 0$이면
$$
c = \frac{g(u) - g(v)}{u - v},
$$
$w = 0$이면 $c = 0$으로 정한다. $|c| \le L$이고 언제나 $g(u) - g(v) = cw$이다. 따라서
$$
\begin{aligned}
&\partial_tw - \operatorname{lap} w - cw \\
&\quad = \mathsf{N}u - \mathsf{N}v \le 0
\end{aligned}
$$
이다.

(가) $\Gamma_T$에서 $w \le 0$이고 $c \le L$이므로, 포물형 방정식의 약한 최대 원리의 (3)을 $w$와 영함수에 쓰면 $w \le 0$이다.

(나) $|w| \le K$인 $K > 0$을 잡고 $R_1 > 0$이라 하자.
$$
\begin{aligned}
&\psi(x, t) \\
&\quad = \frac{K}{R_1^2}e^{Lt}\bigl(\lVert x \rVert^2 + 2nt\bigr)
\end{aligned}
$$
로 둔다. $\operatorname{lap}\lVert x \rVert^2 = 2n$이므로 $t > 0$에서
$$
\begin{aligned}
&\partial_t\psi - \operatorname{lap}\psi - c\psi \\
&\quad = (L - c)\psi \ge 0
\end{aligned}
$$
이다. 공 $B(0, R_1)$의 닫힌 원기둥 $\{\lVert x \rVert \le R_1\} \times [0, T]$의 포물 경계에서 $w \le \psi$이다. $t = 0$이면 $w \le 0 \le \psi$이고, $\lVert x \rVert = R_1$이면 $w \le K \le \psi$이기 때문이다. 같은 (3)에 의해 이 원기둥에서 $w \le \psi$이다. 점 $(x, t)$를 정하고 $R_1$을 한없이 키우면 $\psi(x, t)$는 $0$으로 가므로 $w(x, t) \le 0$이다.

둘째 문장은 $u$와 $v$의 자리를 바꾸어 한 번 더 쓴 것이다.

**2의 증명.** $(x, t)$에서의 값이 $y(t)$인 함수를 $\tilde{y}$라 하자. 이것은 이 항목의 $u$에 대한 조건을 만족하고($[0, T]$가 콤팩트이므로 (나)에서도 유계이다) $\mathsf{N}\tilde{y} = y' - g(y) \le 0 = \mathsf{N}u$이다. (1)에 의해 $\tilde{y} \le u$이다. $z$도 마찬가지이다.

**3의 증명.** (2)에서 $y$를 상수 $\alpha$, $z$를 상수 $\beta$로 둔다. $y' = 0 \le g(\alpha)$이고 $z' = 0 \ge g(\beta)$이다.

**4의 증명.** $|y|, |z| \le R$이면 $|y^2 - z^2| \le 2R|y - z|$이므로 $g$는 국소 립시츠이다. $0 < S_1 \le T$이고 $mS_1 < 1$이라 하자. $y(t) = \frac{m}{1 - mt}$은 $[0, S_1]$에서 연속이고 $y' = \frac{m^2}{(1 - mt)^2} = y^2$이며 $y(0) = m$이다. $[0, S_1]$에서 (2)를 쓰면
$$
u(x, t) \ge \frac{m}{1 - mt} \quad (0 \le t \le S_1)
$$
이다. 만일 $mT \ge 1$이면 $S_1$은 $\frac{1}{m}$보다 작은 어떤 양수여도 되므로, $0 \le t < \frac{1}{m}$인 모든 $t$에서 위의 부등식이 성립한다. $t$가 $\frac{1}{m}$로 가면 오른쪽이 한없이 커지므로 $u$가 유계라는 가정에 어긋난다. 따라서 $mT < 1$이고, $S_1 = T$로 둘 수 있다.
:::

## 예시와 반례

:::example[g(y) = y(1 − y): 퍼지면서 자라는 개체군]
$u$가 자리마다의 개체의 밀도이고 $1$이 그 자리의 한계라고 합시다. $g(0) = g(1) = 0$이므로 (3)에 의해 $0 \le u(x, 0) \le 1$이면 계속 그렇습니다. 전체 공간에서 모든 $x$에 대해 $u(x, 0) \ge m$이고 $0 < m \le 1$이면
$$
y(t) = \frac{me^t}{1 - m + me^t}
$$
가 $y' = y(1 - y)$, $y(0) = m$을 만족하므로 $y(t) \le u(x, t) \le 1$입니다. $t$가 커지면 $y(t)$는 $1$로 갑니다. 처음에 조금이라도 고르게 퍼져 있었다면 어디에서나 한계까지 찹니다. 유계 영역에서 겉면의 밀도를 $0$으로 두면 아래쪽 장벽 $y$는 겉면에서 $u$보다 커서 쓸 수 없습니다.
:::

:::example[g(y) = −y³: 처음 크기를 잊는 식음]
$S$에서 $|u(x, t)| \le M(1 + 2M^2t)^{-1/2}$이라 합시다. 전체 공간이면 $|u(x, 0)| \le M$이라는 말이고, 유계 영역에서 겉면의 온도를 $0$으로 두었을 때도 처음에 $|u| \le M$이면 됩니다. $z(t) = M(1 + 2M^2t)^{-1/2}$은
$$
\begin{aligned}
z'(t) &= -M^3(1 + 2M^2t)^{-3/2} \\
&= -z(t)^3
\end{aligned}
$$
을 만족하고 $-z$도 같은 방정식을 만족하므로, (2)에 의해 $\mathsf{N}u = 0$인 $u$는 끝까지 $|u| \le z$입니다. $t > 0$이면 $z(t) \le (2t)^{-1/2}$입니다. 오른쪽에는 $M$이 없습니다. 처음에 아무리 뜨거웠어도 시각 $t$에는 $(2t)^{-1/2}$ 이하입니다.
:::

:::counterexample[국소 립시츠를 뺄 수 없다]
$g(y) = 2\sqrt{|y|}$는 $0$의 둘레에서 립시츠가 아닙니다. $u(x, t) = t^2$은 $t \ge 0$에서 $\partial_tu = 2t = g(u)$이고 $\operatorname{lap} u = 0$이므로 $\mathsf{N}u = 0$입니다. 영함수도 $\mathsf{N}v = 0$이고 전체 공간에서 둘의 처음 값은 모두 $0$입니다. 둘 다 $[0, T]$에서 유계이지만 $u \le v$가 아닙니다.
:::

:::counterexample[찬 겉면은 폭발을 막을 수 있다]
$g(y) = y^2$이어도 (4)를 유계 영역에 옮길 수는 없습니다. $\Omega = (0, \pi)$에서 $v(x, t) = \frac{1}{2}e^{-t/2}\sin x$라 하면 $0 \le v \le \frac{1}{2}$이므로
$$
\begin{aligned}
\partial_tv - \operatorname{lap} v &= -\tfrac{1}{2}v + v \\
&= \tfrac{1}{2}v \ge v^2
\end{aligned}
$$
입니다. 곧 $\mathsf{N}v \ge 0$입니다. $\mathsf{N}u = 0$이고 겉면에서 $0$이며 처음에 $0 \le u(x, 0) \le \frac{1}{2}\sin x$인 $u$는 (1)에 의해 그것이 정해져 있는 동안 $0 \le u \le v$입니다. 커지기는커녕 $0$으로 줄어듭니다. 겉면으로 나가는 열이 안에서 생기는 열을 이깁니다.
:::

## 확인 질문

:::check[증명의 계수 c 가 연속이 아닐 수 있는 까닭은 무엇이고, 왜 그래도 괜찮은가?]
$w = 0$인 점에서는 몫이 정해지지 않아 $0$으로 두었습니다. $w \ne 0$인 점에서 그곳으로 다가갈 때 몫은 $g$의 기울기에 가까워질 수 있으므로 $0$으로 간다는 보장이 없고, $g$가 미분가능하지 않으면 극한도 없을 수 있습니다. 그러나 쓴 것은 $c$가 위로 유계라는 것뿐이고, 약한 최대 원리의 (3)이 요구하는 것도 그것뿐입니다.
:::

:::check[g(y) = y(1 − y) 이고 전체 공간에서 처음에 0 ≤ u ≤ 2 이면 그 뒤에는 무엇을 말할 수 있는가?]
$g(0) = 0$이고 $g(2) = -2 \le 0$이므로 (3)에 의해 $0 \le u \le 2$가 지켜집니다. 더 좋은 상한은 $z' = z(1 - z)$, $z(0) = 2$의 해 $z(t) = \dfrac{2e^t}{2e^t - 1}$입니다. $t$가 커지면 $1$로 내려가므로, 한계를 넘긴 밀도는 한계 쪽으로 줄어듭니다.
:::
