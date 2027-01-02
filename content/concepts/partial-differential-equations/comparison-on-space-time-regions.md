---
title: 아랫해와 윗해, 시공간 영역 위의 비교 원리
title_en: "Sub- and Supersolutions and Comparison on Space–Time Regions"
aliases: [아랫해, 윗해, 반응확산 방정식의 아랫해, 반응확산 방정식의 윗해, 정상 아랫해, 정상 윗해, 시공간 영역의 비교 원리, subsolution, supersolution, sub- and supersolution, lower solution, upper solution, comparison principle on space-time regions]
kind: theorem
field: partial-differential-equations
msc: ["35B51", "35K58", "35B50", "35D40"]
level: grad
summary: 매끄러운 함수를 위에서 대어 보는 방법으로 꺾인 점이 있는 아랫해와 윗해를 정하고, 둘 가운데 하나가 고전적이면 경계에서의 순서가 안에서도 지켜진다는 것을 보인다. 영역은 시각마다 모양이 바뀌어도 되고, 함수가 유계이면 유계가 아니어도 된다.
requires: [regularity-and-limits-of-reaction-diffusion-solutions, reaction-diffusion-equation, comparison-for-semilinear-heat-equations, viscosity-solution, open-set-in-metric-space, interior-and-closure, euclidean-metric-on-rn, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, interior-extremum, second-derivative-test, connected-space, dirichlet-heat-problem-on-a-domain, strong-maximum-principle-for-the-heat-equation, heat-equation-in-n-variables, boundary-continuity-by-barriers]
proof: full
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "3절 식 (3.41) 앞뒤의 구성과 (3.42) (pp.14–15), 4절 식 (4.59) 뒤의 구성 (p.21)"
    checked: original
    note: "출처는 벽이 속력 c 로 움직이는 영역 x ≤ A + ct 와 그 일부에서 윗해와 아랫해를 만들고 선형 방정식 (1.5)의 최대 원리로 견준다. 시각마다 모양이 바뀌는 영역에서 견주는 쓰임을 이 자리들에서 볼 수 있다. 꺾인 아랫해의 정의와 (1)–(6)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $0 < T < \infty$이다. $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓰고 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $C^{2,1}$, 마지막 시각에서의 한쪽 미분계수 $\partial_t$, 과거 쪽 원기둥 $Z_r(P)$는 [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 것이다. $\operatorname{grad}$와 $\operatorname{lap}$은 $x$에 대한 것이다.

$G \subseteq \mathbb{R}^n \times (0, T]$는 $\mathbb{R}^n \times (0, T]$에서 [[open-set-in-metric-space|열린집합]]이고, $\overline{G}$는 $\mathbb{R}^{n+1}$에서의 [[interior-and-closure|폐포]]이며
$$
\Gamma_G = \overline{G} - G
$$
로 쓴다. $t = T$인 $G$의 점은 $\Gamma_G$에 들지 않는다. $G = \Omega \times (0, T]$이고 $\Omega$가 유계 열린집합이면 $\Gamma_G$는 포물 경계이다. $\kappa > 0$이고 $b : G \to \mathbb{R}^n$은 함수이며, $g : G \times \mathbb{R} \to \mathbb{R}$는 모든 $R > 0$에 대하여 실수 $\mathcal{L}_R \ge 0$이 있어 $P \in G$이고 $|s|, |s'| \le R$이면
$$
|g(P, s) - g(P, s')| \le \mathcal{L}_R|s - s'|
$$
인 함수이다. $b$와 $g$가 $P$에 대하여 연속이라고는 가정하지 않는다. 방정식
$$
\begin{aligned}
\partial_tw &= \kappa\operatorname{lap} w + \langle b, \operatorname{grad} w \rangle \\
&\quad + g(x, t, w)
\end{aligned} \quad (\ast)
$$
를 생각한다. $b = 0$이고 $g(P, s) = f(s)$이면 [[reaction-diffusion-equation|반응확산 방정식]]이다.

**아랫해와 윗해.** $v : G \to \mathbb{R}$가 연속이라 하자. $P \in G$, $r > 0$, $Z_r(P) \subseteq G$이고 $\psi \in C^{2,1}(Z_r(P))$가
$$
\begin{gathered}
Z_r(P)\text{에서 } v \le \psi, \\
v(P) = \psi(P)
\end{gathered}
$$
를 만족할 때 $\psi$가 $P$에서 **과거 쪽으로 $v$에 위에서 닿는다**고 한다. 그런 $P$, $r$, $\psi$마다 $P$에서
$$
\begin{aligned}
\partial_t\psi &\le \kappa\operatorname{lap}\psi + \langle b, \operatorname{grad}\psi \rangle \\
&\quad + g(P, v(P))
\end{aligned}
$$
이면 $v$를 $G$에서 $(\ast)$의 **아랫해**(subsolution)라 한다. 닿는 $\psi$가 없는 점에는 조건이 없다. $w : G \to \mathbb{R}$가 $(\ast)$의 **윗해**(supersolution)라는 것은 $-w$가 $g(P, s)$를 $-g(P, -s)$로 바꾼 방정식의 아랫해라는 뜻이다. 곧 아래에서 닿는 $\psi$마다 반대쪽 부등식이 성립한다는 뜻이다. $C^{2,1}(G)$에 드는 아랫해와 윗해를 고전적인 아랫해, 고전적인 윗해라 한다. $\Omega \subseteq \mathbb{R}^n$이 열린집합이고 $b$와 $g$가 $t$에 따르지 않을 때, 연속함수 $\Phi : \Omega \to \mathbb{R}$를 $t$에 따르지 않는 함수로 본 것이 $\Omega \times (0, T]$에서 아랫해(윗해)이면 $\Phi$를 **정상 아랫해**(정상 윗해)라 한다. 이것은 $T$에 따르지 않는다.

1. (**고전적인 경우**) $v \in C^{2,1}(G)$이면, $v$가 아랫해인 것은 정확히 $G$의 모든 점에서
   $$
   \begin{aligned}
   \partial_tv &\le \kappa\operatorname{lap} v + \langle b, \operatorname{grad} v \rangle \\
   &\quad + g(x, t, v)
   \end{aligned}
   $$
   일 때이다. $v$가 윗해인 것은 정확히 반대쪽 부등식이 성립할 때이다. 또 $n = 1$이고 $b$와 $g$가 $t$에 따르지 않으면, $\Omega$에서 두 번 미분가능한 $\Phi$가 정상 아랫해인 것은 정확히 $\Omega$의 모든 점에서
   $$
   0 \le \kappa\Phi'' + b\,\Phi' + g(x, \Phi)
   $$
   일 때이다. 여기서 $\Phi''$의 연속은 가정하지 않는다. 정상 윗해에서는 부등호가 반대이다.
2. (**둘 가운데 큰 것**) $v_1$, $v_2$가 아랫해이면 $\max(v_1, v_2)$도 아랫해이다. $w_1$, $w_2$가 윗해이면 $\min(w_1, w_2)$도 윗해이다.
3. (**상수와 잇기**) $c \in \mathbb{R}$이고 $G' \subseteq G$는 $G$에서 열린집합이며, $\phi : G' \to \mathbb{R}$는 $G'$에서 아랫해이고 $\phi \ge c$라 하자. $G - G'$의 모든 점 $P$에서 $g(P, c) \ge 0$이고, $P$가 $\overline{G'}$의 점이기도 하면 $P' \in G'$이 $P$로 갈 때 $\phi(P') \to c$라 하자. 그러면 $G'$에서 $\phi$, $G - G'$에서 $c$인 함수는 $G$에서 아랫해이다. 윗해이면 $\phi \le c$와 $g(P, c) \le 0$으로 바꾼다.
4. (**비교 원리**) $G$가 유계이고, $v, w : \overline{G} \to \mathbb{R}$가 연속이며 $v$는 $G$에서 아랫해, $w$는 $G$에서 윗해이고, 둘 가운데 적어도 하나는 고전적이라 하자. $\Gamma_G$에서 $v \le w$이면 $\overline{G}$에서 $v \le w$이다.
5. (**유계가 아닌 영역**) $G$가 유계가 아니어도, $v$와 $w$가 $\overline{G}$에서 유계이고 $|b|$가 $G$에서 유계이면 (4)가 그대로 성립한다.
6. (**엄격한 비교**) $\Omega \subseteq \mathbb{R}^n$이 [[connected-space|연결]]인 열린집합이고 $G = \Omega \times (0, T]$, $b = 0$이라 하자. $v, w : \Omega \times [0, T] \to \mathbb{R}$가 연속이고 $G$에서 $v$는 고전적인 아랫해, $w$는 고전적인 윗해이며 $v \le w$라 하자. $v(x_1, 0) < w(x_1, 0)$인 $x_1 \in \Omega$가 있으면 $\Omega \times (0, T]$의 모든 점에서 $v < w$이다.
:::

:::english
Let $n$ be a natural number and $0 < T < \infty$. The class $C^{2,1}$, the one-sided $\partial_t$ at a last time and the past cylinders $Z_r(P)$ are those of the item on regularity and limits. Let $G \subseteq \mathbb{R}^n \times (0, T]$ be open in $\mathbb{R}^n \times (0, T]$, $\overline{G}$ its closure in $\mathbb{R}^{n+1}$ and $\Gamma_G = \overline{G} - G$. Points of $G$ with $t = T$ are not in $\Gamma_G$; for $G = \Omega \times (0, T]$ with $\Omega$ bounded open, $\Gamma_G$ is the parabolic boundary. Let $\kappa > 0$, $b : G \to \mathbb{R}^n$ a function, and $g : G \times \mathbb{R} \to \mathbb{R}$ a function such that for every $R > 0$ there is a real $\mathcal{L}_R \ge 0$ with $|g(P, s) - g(P, s')| \le \mathcal{L}_R|s - s'|$ for $P \in G$, $|s|, |s'| \le R$. No continuity in $P$ is assumed. Consider $\partial_tw = \kappa\operatorname{lap} w + \langle b, \operatorname{grad} w \rangle + g(x, t, w)$ $(\ast)$.

**Sub- and supersolutions.** Let $v : G \to \mathbb{R}$ be continuous. If $P \in G$, $Z_r(P) \subseteq G$ and $\psi \in C^{2,1}(Z_r(P))$ satisfies $v \le \psi$ on $Z_r(P)$ and $v(P) = \psi(P)$, we say that $\psi$ **touches $v$ from above at $P$ in the past**. If for all such $P, r, \psi$ we have $\partial_t\psi \le \kappa\operatorname{lap}\psi + \langle b, \operatorname{grad}\psi \rangle + g(P, v(P))$ at $P$, then $v$ is a **subsolution** of $(\ast)$ on $G$. There is no condition at points where nothing touches. A function $w$ is a **supersolution** if $-w$ is a subsolution of the equation with $g(P, s)$ replaced by $-g(P, -s)$, that is, the opposite inequality holds for every $\psi$ touching from below. Sub- and supersolutions in $C^{2,1}(G)$ are called classical. If $\Omega \subseteq \mathbb{R}^n$ is open and $b$, $g$ do not depend on $t$, a continuous $\Phi : \Omega \to \mathbb{R}$ is a **steady subsolution** (**steady supersolution**) if, viewed as a function independent of $t$, it is a subsolution (supersolution) on $\Omega \times (0, T]$; this does not depend on $T$.

1. (**The classical case**) For $v \in C^{2,1}(G)$, $v$ is a subsolution if and only if $\partial_tv \le \kappa\operatorname{lap} v + \langle b, \operatorname{grad} v \rangle + g(x, t, v)$ at every point of $G$, and a supersolution if and only if the opposite inequality holds. If moreover $n = 1$ and $b$, $g$ do not depend on $t$, then a twice differentiable $\Phi$ on $\Omega$ is a steady subsolution if and only if $0 \le \kappa\Phi'' + b\,\Phi' + g(x, \Phi)$ at every point of $\Omega$; continuity of $\Phi''$ is not assumed. For steady supersolutions the inequality is reversed.
2. (**The larger of two**) If $v_1, v_2$ are subsolutions, so is $\max(v_1, v_2)$. If $w_1, w_2$ are supersolutions, so is $\min(w_1, w_2)$.
3. (**Gluing with a constant**) Let $c \in \mathbb{R}$, $G' \subseteq G$ open in $G$, and $\phi : G' \to \mathbb{R}$ a subsolution on $G'$ with $\phi \ge c$. Suppose $g(P, c) \ge 0$ for all $P \in G - G'$, and $\phi(P') \to c$ as $P' \in G'$ tends to $P$ whenever $P \in (G - G') \cap \overline{G'}$. Then the function equal to $\phi$ on $G'$ and to $c$ on $G - G'$ is a subsolution on $G$. For supersolutions use $\phi \le c$ and $g(P, c) \le 0$.
4. (**Comparison principle**) Let $G$ be bounded, let $v, w : \overline{G} \to \mathbb{R}$ be continuous, $v$ a subsolution and $w$ a supersolution on $G$, at least one of them classical. If $v \le w$ on $\Gamma_G$, then $v \le w$ on $\overline{G}$.
5. (**Unbounded regions**) If $G$ is unbounded, (4) remains true provided $v$ and $w$ are bounded on $\overline{G}$ and $|b|$ is bounded on $G$.
6. (**Strict comparison**) Let $\Omega \subseteq \mathbb{R}^n$ be open and connected, $G = \Omega \times (0, T]$, $b = 0$. Let $v, w : \Omega \times [0, T] \to \mathbb{R}$ be continuous, $v$ a classical subsolution and $w$ a classical supersolution on $G$, and $v \le w$. If $v(x_1, 0) < w(x_1, 0)$ for some $x_1 \in \Omega$, then $v < w$ at every point of $\Omega \times (0, T]$.
:::

## 직관

해를 직접 풀지 못해도 해보다 작다고 말할 수 있는 함수와 크다고 말할 수 있는 함수는 만들 수 있습니다. 방정식이 정하는 것보다 느리게 자라는 함수가 처음에 해보다 아래에 있으면 나중에도 해보다 아래에 있습니다. 이런 함수가 아랫해이고, 반대쪽이 윗해입니다.

[[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]에서 이미 이런 비교를 했습니다. 거기서는 두 함수가 모두 매끄럽고 영역이 원기둥이거나 전체 공간이었습니다. 이 항목은 세 가지를 넓힙니다. 영역은 시각마다 모양이 달라져도 됩니다. 흐름의 항 $\langle b, \operatorname{grad} w \rangle$가 있어도 됩니다. 그리고 견주는 함수 하나는 꺾인 점을 가져도 됩니다.

꺾인 함수가 필요한 까닭은 이것이 가장 만들기 쉽기 때문입니다. 좁은 곳에서만 양수인 작은 언덕을 만들고 밖에서는 $0$으로 두면 경계에서 꺾입니다. 꺾인 점에서는 도함수가 없으므로 부등식을 그대로 쓸 수 없습니다. 대신 그 점에서 위에서 닿는 매끄러운 함수를 대어 보고, 그 함수의 도함수로 부등식을 묻습니다. 골짜기처럼 아래로 꺾인 점에는 위에서 닿는 매끄러운 함수가 아예 없으므로 물을 것이 없습니다. 산등성이처럼 위로 꺾인 점에는 아주 뾰족한 함수까지 닿으므로 조건이 깨집니다. 그래서 큰 쪽을 고르는 일은 아랫해에서 되고 작은 쪽을 고르는 일은 윗해에서 됩니다.

매끄러운 함수를 대어 보는 것은 [[viscosity-solution|점성해]]의 생각입니다. 거기서는 일계 방정식을 다루었고 두 함수가 모두 매끄럽지 않을 수 있었습니다. 여기서는 견주는 두 함수 가운데 하나가 늘 고전적이므로, 그 함수를 조금 들어 올린 것을 바로 대어 볼 수 있고 증명이 짧습니다. 매끄러운 함수에는 새로운 것이 없습니다. (1)에 의해, 점마다 부등식을 만족하는 고전적인 함수는 이 항목의 뜻으로도 아랫해이고 그 거꾸로도 맞습니다. 구간의 경계값 문제 $-u'' = f(x, u)$에서는 두 번 미분가능한 함수에 점마다의 부등식 $-V'' \le f(x, V)$와 끝점에서의 부호 조건을 함께 요구하여 아랫해라 부르기도 합니다. 안쪽의 부등식은 (1)에 의해 정상 아랫해라는 말과 같습니다. 이 항목의 아랫해에는 경계의 조건이 들어 있지 않고, 경계에서의 순서는 비교 원리의 가정으로 따로 적습니다.

시각 쪽에서는 과거만 봅니다. 그래서 마지막 시각 $T$의 점에서도 같은 조건을 물을 수 있습니다.

## 증명

:::idea
$v - w$에 $e^{-\lambda t}$를 곱한 함수가 양의 최댓값을 가진다고 하자. 그 점은 $G$ 안에 있고, 고전적인 $w$를 최댓값만큼 들어 올린 함수가 그 점에서 $v$에 위에서 닿는다. 아랫해의 조건과 윗해의 부등식을 견주면 $\lambda$가 작아야 한다는 결론이 나온다.
:::

:::hint
(1)의 한쪽은 $\psi = v$로 둔다. 다른 쪽에서는 $\psi - v$가 과거 쪽에서 $P$에서 최소라는 것으로 세 가지 도함수의 부호를 읽는다.
:::

:::hint
(5)에서는 $q(x) = \sqrt{1 + \lVert x \rVert^2}$의 작은 배수를 빼어 최댓값이 있게 한다. $\lVert\operatorname{grad} q\rVert \le 1$이고 $0 \le \operatorname{lap} q \le n$이다.
:::

:::hint
(6)에서는 $e^{\mathcal{L}t}(w - v)$가 열방정식의 윗해라는 것을 확인하고, 작은 공 안의 열흐름과 견준다.
:::

:::proof
**닿는 점의 도함수.** $\chi \in C^{2,1}(Z_r(P))$, $P = (x_0, t_0)$이고 $Z_r(P)$에서 $\chi \ge \chi(P)$라 하자. 그러면 $P$에서
$$
\begin{gathered}
\partial_t\chi \le 0, \qquad \operatorname{grad}\chi = 0, \\
\operatorname{lap}\chi \ge 0
\end{gathered} \quad (\mathrm{A})
$$
이다. $t < t_0$이면 $\frac{\chi(x_0, t) - \chi(P)}{t - t_0} \le 0$이므로 왼쪽 미분계수는 $0$ 이하이다. $s$에서의 값이 $\chi(x_0 + se_j, t_0)$인 함수는 $s = 0$에서 극소이므로 [[interior-extremum|극값에서 미분계수는 0 이라는 정리]]와 [[second-derivative-test|이계도함수 판정법]]의 (3)에 의해 일계 미분계수는 $0$이고 이계 미분계수는 $0$ 이상이다.

*정상 아랫해가 $T$에 따르지 않는다는 것.* $b$, $g$, $v$가 $t$에 따르지 않으면 닿는다는 조건을 시각 쪽으로 평행이동해도 바뀌지 않고, 모든 $T > 0$에서 $(0, T]$의 점은 작은 $r$에서 같은 꼴의 과거 쪽 원기둥을 갖는다. 그래서 어느 $T$에서 확인해도 같다.

**1의 증명.** $v \in C^{2,1}(G)$가 아랫해라 하자. $P \in G$이면 $Z_r(P) \subseteq G$인 $r > 0$이 있고 $\psi = v$는 $P$에서 $v$에 닿으므로 부등식이 나온다. 거꾸로 부등식이 성립하고 $\psi$가 $P$에서 위에서 닿는다고 하자. $\chi = \psi - v$에 $(\mathrm{A})$을 쓰면 $P$에서
$$
\begin{aligned}
\partial_t\psi &\le \partial_tv \\
&\le \kappa\operatorname{lap} v + \langle b, \operatorname{grad} v \rangle \\
&\quad + g(P, v(P)) \\
&\le \kappa\operatorname{lap}\psi + \langle b, \operatorname{grad}\psi \rangle \\
&\quad + g(P, v(P))
\end{aligned}
$$
이다. 윗해의 주장은 $-v$에 이것을 쓴 것이다.

$n = 1$이고 $\Phi$가 두 번 미분가능하다고 하자. 부등식이 성립하고 $\psi$가 $P = (x_0, t_0)$에서 $\Phi$에 위에서 닿으면, $(\mathrm{A})$의 증명은 $\psi - \Phi$에도 그대로 통한다. 이계 미분계수가 있다는 것만 썼기 때문이다. 그래서 위와 같은 계산으로 $\Phi$는 정상 아랫해이다. 거꾸로 $\Phi$가 정상 아랫해이고 $x_0 \in \Omega$, $\eta > 0$이라 하자.
$$
\begin{aligned}
\psi(x, t) &= \Phi(x_0) + \Phi'(x_0)(x - x_0) \\
&\quad + \frac{\Phi''(x_0) + \eta}{2}(x - x_0)^2
\end{aligned}
$$
로 두면 $\psi - \Phi$는 $x_0$에서 값과 일계 미분계수가 $0$이고 이계 미분계수가 $\eta > 0$이므로 [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $x_0$에서 극소이다. 곧 $\psi$는 작은 과거 쪽 원기둥에서 $\Phi$에 위에서 닿고, $0 \le \kappa(\Phi''(x_0) + \eta) + b\,\Phi'(x_0) + g(x_0, \Phi(x_0))$이다. $\eta \to 0$으로 보낸다.

**2의 증명.** $v = \max(v_1, v_2)$는 연속이다. $\psi$가 $P$에서 $v$에 위에서 닿는다고 하자. $v(P) = v_k(P)$인 $k$를 잡으면 $v_k \le v \le \psi$이고 $v_k(P) = \psi(P)$이므로 $\psi$는 $v_k$에도 위에서 닿는다. $v_k$의 부등식이 곧 $v$의 부등식이다. 윗해는 부호를 바꾸어 얻는다.

**3의 증명.** 이은 함수를 $v$라 하자. $G'$의 점의 둘레에서는 $v = \phi$이므로 연속이다. $P \in G - G'$이 $\overline{G'}$의 점이 아니면 $P$의 둘레에서 $v = c$이고, $\overline{G'}$의 점이면 가정에 의해 $v$는 $P$에서 연속이다. $\psi$가 $P$에서 $v$에 위에서 닿는다고 하자. $P \in G'$이면 $r$를 줄여 $Z_r(P) \subseteq G'$으로 하고 $\phi$의 조건을 쓴다. $P \in G - G'$이면 $v(P) = c$이고 $\psi \ge v \ge c = \psi(P)$이므로 $(\mathrm{A})$에 의해 $P$에서
$$
\begin{aligned}
\partial_t\psi &\le 0 \le g(P, c) \\
&\le \kappa\operatorname{lap}\psi + \langle b, \operatorname{grad}\psi \rangle \\
&\quad + g(P, v(P))
\end{aligned}
$$
이다. 윗해는 부호를 바꾸어 얻는다.

**4와 5의 증명.** $w$가 고전적인 경우만 보이면 된다. $v$가 고전적이면 $-w$와 $-v$가 $-g(P, -s)$인 방정식의 아랫해와 고전적인 윗해이고, $-w \le -v$가 $\Gamma_G$에서 성립하기 때문이다. $G$가 공집합이면 보일 것이 없다.

$q(x) = \sqrt{1 + \lVert x \rVert^2}$이라 하자. $\operatorname{grad} q = \frac{x}{q}$, $\operatorname{lap} q = \frac{n}{q} - \frac{\lVert x \rVert^2}{q^3}$이므로 $\lVert\operatorname{grad} q\rVert \le 1$, $0 \le \operatorname{lap} q \le n$이고 $q \ge 1$이다. 두 경우를 함께 다룬다. $G$가 유계이면 $\varepsilon = 0$, $\beta = 0$으로 두고, (5)의 경우에는 $\varepsilon > 0$이 임의이고 모든 $P \in G$에서 $\lVert b(P) \rVert \le \beta$라 하자. 어느 경우에나 $\overline{G}$에서 $|v|, |w| \le R$인 $R > 0$이 있다(유계이면 [[extreme-value-theorem-for-compact-spaces|최댓값이 있기 때문]]이다). $\lambda > \mathcal{L}_R + \kappa n + \beta$로 두고 $\overline{G}$에서
$$
\Theta(x, t) = e^{-\lambda t}(v - w)(x, t) - \varepsilon q(x)
$$
라 하자. $\overline{G}$에서 $\Theta \le 0$임을 보인다.

$\Theta$가 어느 점에서 양수라 하자. $\overline{G}$가 유계이면 콤팩트이고, 아니면 $\Theta \le 2R - \varepsilon q$이므로 $\Theta \ge 0$인 점 전체는 유계인 닫힌집합, 곧 [[heine-borel-in-rn|콤팩트 집합]]이다. 그래서 $\Theta$는 어떤 점 $P = (x_0, t_0)$에서 최댓값 $\mu > 0$을 갖는다. $\Gamma_G$에서 $\Theta \le 0$이므로 $P \in G$이다.
$$
\psi(x, t) = w(x, t) + e^{\lambda t}\bigl(\mu + \varepsilon q(x)\bigr)
$$
로 두면 $\psi \in C^{2,1}(G)$이고, $\overline{G}$에서 $v \le \psi$, $v(P) = \psi(P)$이다. 곧 $\psi$는 $P$에서 과거 쪽으로 $v$에 위에서 닿는다. $E = e^{\lambda t_0}$, $\mu' = \mu + \varepsilon q(x_0)$로 쓰자. $v$가 아랫해이므로 $P$에서
$$
\begin{aligned}
&\partial_tw + \lambda E\mu' \\
&\quad \le \kappa\operatorname{lap} w + \kappa E\varepsilon n + \langle b, \operatorname{grad} w \rangle \\
&\qquad + E\varepsilon\beta + g(P, v(P))
\end{aligned}
$$
이다. $b$의 항에는 $\varepsilon\langle b, \operatorname{grad} q \rangle \le \varepsilon\beta$를 썼다($\varepsilon = 0$이면 이 항이 없다). $v(P) - w(P) = E\mu' > 0$이고 $|v(P)|, |w(P)| \le R$이므로 $g(P, v(P)) \le g(P, w(P)) + \mathcal{L}_RE\mu'$이다. $w$의 부등식을 쓰면 오른쪽은
$$
\partial_tw + E\varepsilon(\kappa n + \beta) + \mathcal{L}_RE\mu'
$$
이하이다. $\varepsilon \le \varepsilon q(x_0) \le \mu'$이므로 $\lambda\mu' \le (\kappa n + \beta + \mathcal{L}_R)\mu'$이고, $\mu' > 0$이므로 $\lambda$를 잡은 데 어긋난다.

따라서 $v - w \le \varepsilon e^{\lambda t}q$이다. $G$가 유계이면 $\varepsilon = 0$이므로 끝났다. (5)의 경우에는 점을 정하고 $\varepsilon \to 0$으로 보낸다($\lambda$는 $\varepsilon$에 따르지 않는다).

**6의 증명.** *한 공에서.* $0 \le s < T$이고 $x_* \in \Omega$, $\rho > 0$, $C(x_*, \rho) \subseteq \Omega$이며 $v(x_*, s) < w(x_*, s)$라 하자. $B = B(x_*, \rho)$라 하면 $B \times (s, T]$에서 $v < w$임을 보인다. $C(x_*, \rho) \times [s, T]$에서 $|v|, |w| \le R$인 $R > 0$을 잡고 $\mathcal{L} = \mathcal{L}_R$라 하자.
$$
z(x, t) = e^{\mathcal{L}(t - s)}(w - v)(x, t)
$$
는 $C(x_*, \rho) \times [s, T]$에서 연속이고 $0$ 이상이며, $B \times (s, T]$에서
$$
\begin{aligned}
&\partial_tz - \kappa\operatorname{lap} z \\
&\ \ge \mathcal{L}z + e^{\mathcal{L}(t - s)}\bigl(g(P, w) - g(P, v)\bigr) \\
&\ \ge 0
\end{aligned}
$$
이다. 공은 모든 경계점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족하고, $C(x_*, \rho)$에서의 값이
$$
h(x) = \min\bigl(z(x, s),\ \rho - \lVert x - x_* \rVert\bigr)
$$
인 $h$는 연속이고 $0$ 이상이며 $\partial B$에서 $0$이고 $h(x_*) > 0$이다. $h$의 [[dirichlet-heat-problem-on-a-domain|열흐름]]을 $p$라 하자. [[strong-maximum-principle-for-the-heat-equation|열방정식의 강한 최대 원리]]의 (5)를 어떤 길이의 시간에도 쓸 수 있으므로 $B \times (0, \infty)$에서 $p > 0$이다. $p(x, \kappa(t - s))$는 $B \times (s, T]$에서 $\partial_tw = \kappa\operatorname{lap} w$의 고전적인 해이고([[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 (3)) $z$는 같은 방정식의 고전적인 윗해이며, 포물 경계에서 $p \le z$이다. 시각을 $s$만큼 옮겨 (4)를 쓰면 $B \times (s, T]$에서 $z(x, t) \ge p(x, \kappa(t - s)) > 0$이다.

*$\Omega$ 전체로.* $\Omega_+$를 모든 $t \in (0, T]$에서 $v(x, t) < w(x, t)$인 $x \in \Omega$ 전체의 집합이라 하자. 위의 것을 $x_* = x_1$, $s = 0$으로 쓰면 $\Omega_+ \ne \emptyset$이다. $x \in \Omega_+$이고 $C(x, \rho) \subseteq \Omega$이면 $B(x, \rho) \subseteq \Omega_+$이다. $0 < s < T$인 모든 $s$에서 $v(x, s) < w(x, s)$이므로 $B(x, \rho) \times (s, T]$에서 $v < w$이고, $s$는 얼마든지 작게 잡을 수 있기 때문이다. 그래서 $\Omega_+$는 열린집합이다. $x \in \Omega$가 $\overline{\Omega_+}$의 점이라 하자. $C(x, 2\rho) \subseteq \Omega$인 $\rho > 0$과 $\lVert y - x \rVert < \rho$인 $y \in \Omega_+$를 잡으면 $C(y, \rho) \subseteq \Omega$이므로 $x \in B(y, \rho) \subseteq \Omega_+$이다. 곧 $\Omega_+$는 $\Omega$에서 닫힌집합이기도 하다. $\Omega$가 연결이므로 $\Omega_+ = \Omega$이다.
:::

## 예시와 반례

:::example[큰 쪽은 되고 작은 쪽은 안 된다]
$n = 1$, $\kappa = 1$, $b = 0$, $g = 0$이라 합시다. $x$와 $-x$는 정상해이므로 (2)에 의해 $|x| = \max(x, -x)$는 정상 아랫해입니다. $x = 0$에서 위에서 닿는 매끄러운 함수는 없습니다. 오른쪽에서는 기울기가 $1$ 이상, 왼쪽에서는 $-1$ 이하여야 하기 때문입니다.

$-|x| = \min(x, -x)$는 아랫해가 아닙니다. $|x| \le 1$에서 $-|x| \le -x^2$이므로 $\psi(x, t) = -x^2$은 $x = 0$에서 위에서 닿습니다. 그런데 $\partial_t\psi = 0$이고 $\operatorname{lap}\psi = -2$이므로 $0 \le -2$라는 거짓 부등식이 됩니다. 그러나 (2)에 의해 $-|x|$는 윗해입니다.
:::

:::example[작은 언덕을 0 과 잇기]
$n = 1$, $\kappa = 1$, $b = 0$, $g(P, s) = s(1 - s)$라 합시다. $0 < a \le \frac{3}{4}$이고 $0 < x < 2\pi$에서 $\phi(x) = a\sin\frac{x}{2}$라 하면
$$
\phi'' + \phi(1 - \phi) = \phi\Bigl(\frac{3}{4} - \phi\Bigr) \ge 0
$$
입니다. $\phi > 0$이고 구간의 끝에서 $\phi \to 0$이며 $g(P, 0) = 0$입니다. (3)에 의해 $0 < x < 2\pi$에서 $\phi$, 그 밖에서 $0$인 함수 $\Phi$는 $\mathbb{R}$에서 정상 아랫해입니다.

$u$가 $\mathbb{R} \times [0, T]$에서 연속이고 유계이며 $\mathbb{R} \times (0, T]$에서 $\partial_tu = \operatorname{lap} u + u(1 - u)$의 고전적 해이고 $u(\cdot, 0) \ge \Phi$라 합시다. (5)에 의해 모든 시각에 $u \ge \Phi$입니다. $a = \frac{3}{4}$이면 $u(\pi, t) \ge \frac{3}{4}$입니다.
:::

:::example[움직이는 벽 너머의 온도]
$n = 1$, $c > 0$이고 $G = \{(x, t) : x > ct,\ 0 < t \le T\}$라 합시다. $G$는 유계가 아니고 왼쪽 벽이 속력 $c$로 움직입니다. $\Gamma_G$는 $t = 0$, $x \ge 0$인 점들과 $x = ct$, $0 < t \le T$인 점들입니다. 곧장 계산하면
$$
w(x, t) = e^{-c(x - ct)}
$$
은 $\partial_tw = c^2w = \partial_1\partial_1w$를 만족하고 $G$에서 $0 < w \le 1$입니다. 그래서 $\overline{G}$에서 연속이고 유계인 열방정식의 해 $u$가 벽에서 $1$ 이하이고 처음에 $e^{-cx}$ 이하이면, (5)에 의해 $G$에서 $u \le e^{-c(x - ct)}$입니다. 벽을 쫓아가며 보면 온도는 벽에서 멀어질수록 지수적으로 작습니다.
:::

:::counterexample[연결이 아니면 엄격한 비교가 깨진다]
$n = 1$, $\Omega = (0, 1) \cup (2, 3)$, $g = 0$이라 합시다. $v = 0$이고 $w$는 $(0, 1)$에서 $1$, $(2, 3)$에서 $0$인 함수라 하면 둘 다 고전적인 해이고 $v \le w$이며 $v(\frac{1}{2}, 0) < w(\frac{1}{2}, 0)$입니다. 그러나 $(2, 3)$에서는 모든 시각에 $v = w$입니다. 한 조각의 열은 다른 조각으로 건너가지 못합니다.
:::

## 확인 질문

:::check[영역 $G = \{(x, t) : |x| < 1 - t,\ 0 < t \le 1\}$은 시각 $1$로 가면서 한 점으로 줄어듭니다. 점 $(0, 1)$에서 $v \le w$라고 따로 가정해야 합니까?]
$(0, 1)$은 $\overline{G}$의 점이지만 $G$의 점이 아니므로 $\Gamma_G$에 들고, (4)의 가정은 이 점도 포함합니다. 그러나 따로 확인할 일은 없습니다. 이 점은 옆면 $|x| = 1 - t$, $0 < t < 1$의 점들의 극한이고 $v$와 $w$가 $\overline{G}$에서 연속이므로, 옆면에서 $v \le w$이면 이 점에서도 그렇습니다.
:::

:::check[과거 쪽에서만 닿게 한 것이 왜 필요합니까? 시각의 양쪽에서 닿는 $\psi$만 시험하면 어디가 막힙니까?]
(4)의 증명에서 최댓값이 나오는 점 $P$의 시각이 마지막 시각 $T$일 수 있습니다. 그 점의 뒤에는 $v$도 $w$도 없으므로 양쪽에서 닿는지를 물을 수 없습니다. 과거 쪽만 보면 $T$의 점도 다른 점과 똑같이 다룰 수 있습니다. 부호도 맞습니다. 과거 쪽에서 최소인 $\chi$는 $P$에서 $\partial_t\chi \le 0$이고, 증명에는 이 부등식만 쓰입니다.
:::
