---
title: 정해진 열류와 접촉 온도
title_en: Prescribed Flux and Contact Temperature
aliases: [일정한 열류로 데우는 반직선, 맞닿은 두 물체의 온도, 접촉면의 온도, 열침투율, constant heat flux, contact temperature, interface temperature, thermal effusivity]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K20", "80A19"]
level: grad
summary: 닮음해의 방법으로 푸는 두 문제이다. 끝에 일정한 열류를 넣는 반직선의 끝 온도는 2√(t/π) 로 오르고, 온도가 다른 두 반직선을 맞대면 접촉면의 온도는 곧바로 두 온도의 가중평균이 되어 변하지 않는다. 유한한 막대에는 닮음해가 없지만 짧은 시간에는 반직선의 답이 거의 맞는다.
requires: [similarity-method-for-the-heat-equation, error-function-and-step-data, heat-equation-in-n-variables, heat-conduction-model, heat-equation-on-a-half-line, maximum-principle-for-the-heat-equation, partial-differential-equation, derivative, derivative-rules, real-power, continuous-map]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.3.1절 Properties of the solution, 식 (3.42)–(3.47) (pp.275–276)"
    checked: original
    note: "출처는 확산방정식의 닮음 변수와 오차함수로 쓴 해를 적는다. 이 항목은 그 방법을 쓰고, 정해진 열류와 접촉 온도와 막대의 진술과 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "3.3절 Heat conduction, 식 (32)–(34) (pp.14–15)"
    checked: original
    note: "출처는 에너지 밀도 CρT 와 푸리에 법칙 f = −qT_x 로 열방정식을 세운다. 이 항목의 열류와 전도율은 이 뜻이다."
  - ref: lebl-diffyqs
    loc: "6.5절 Solving PDEs with the Laplace transform, Example 6.5.3 (p.324)"
    checked: original
    note: "출처는 처음 온도가 0 인 반직선에서 끝의 기울기가 y_x(0, t) = f(t) 로 주어진 문제를 라플라스 변환으로 풀어 해를 적분으로 적는다. f 가 상수이면 이 항목의 정해진 열류의 문제와 같은 대상이다. 쪽수는 version 6.12 의 PDF 로 확인했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\operatorname{erf}$와 $\operatorname{erfc}$는 [[error-function-and-step-data|오차함수와 계단 자료]]의 것이고, 방정식 $\partial_tu = \kappa\,\partial_1\partial_1u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 $n = 1$인 경우의 것이며, 전도율과 열류는 [[heat-conduction-model|열전도의 모형]]의 것이다. 구간의 끝점에서의 미분계수는 한쪽 미분계수이다.

1. (**일정한 열류**) $x \ge 0$에서
   $$
   \begin{aligned}
   &w(x, t) = 2\sqrt{\frac{t}{\pi}}\,e^{-x^2/(4t)} \\
   &\qquad - x\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr) \quad (t > 0), \\
   &w(x, 0) = 0
   \end{aligned}
   $$
   으로 정한다.
   - (i) $w$는 $[0, \infty) \times [0, \infty)$에서 연속이고 $x > 0$, $t > 0$에서 열방정식의 해이다. $t > 0$이면 $\partial_1w(x, t) = -\operatorname{erfc}\bigl(x/(2\sqrt{t})\bigr)$이고, 특히 $-\partial_1w(0, t) = 1$이다. $0 \le w(x, t) \le 2\sqrt{t/\pi}\,e^{-x^2/(4t)}$이고 $w(0, t) = 2\sqrt{t/\pi}$이다.
   - (ii) (유일성) $T > 0$이고 $v$가 $[0, \infty) \times [0, T]$에서 연속, $x > 0$, $0 < t < T$에서 열방정식의 해이며 모든 $x \ge 0$에서 $v(x, 0) = 0$, $0 < t < T$인 모든 $t$에서 $-\partial_1v(0, t) = 1$이라 하자. $0$ 이상인 실수 $B$, $b$가 있어 $|v(x, t)| \le Be^{bx^2}$이면 $v = w$이다.
   - (iii) $A_0$, $\kappa$가 양수이고 $T_0$, $q_0$이 실수이면 $u(x, t) = T_0 + \frac{q_0}{A_0}w(x, \kappa t)$는 $x > 0$, $t > 0$에서 $\partial_tu = \kappa\,\partial_1\partial_1u$의 해이고 $u(x, 0) = T_0$, $-A_0\,\partial_1u(0, t) = q_0$이다. $e = A_0/\sqrt{\kappa}$로 쓰면 끝의 온도는
     $$
     u(0, t) = T_0 + \frac{2q_0}{e}\sqrt{\frac{t}{\pi}}
     $$
     이다.
2. (**접촉 온도**) $A_1$, $A_2$, $\kappa_1$, $\kappa_2$가 양수이고 $T_1$, $T_2$가 실수이며 $e_i = A_i/\sqrt{\kappa_i}$라 하자. $e_i$를 전도율이 $A_i$, 확산계수가 $\kappa_i$인 물질의 **열침투율**(effusivity)이라 한다. 실수 $c$에 대하여 $t > 0$에서
   $$
   \begin{aligned}
   &(x \le 0) \quad u(x, t) = c \\
   &\quad + (T_1 - c)\operatorname{erf}\Bigl(\frac{-x}{2\sqrt{\kappa_1t}}\Bigr), \\
   &(x \ge 0) \quad u(x, t) = c \\
   &\quad + (T_2 - c)\operatorname{erf}\Bigl(\frac{x}{2\sqrt{\kappa_2t}}\Bigr)
   \end{aligned}
   $$
   로 정한다.
   - (i) $u$는 $\mathbb{R} \times (0, \infty)$에서 연속이고 $u(0, t) = c$이며, $x < 0$에서 $\partial_tu = \kappa_1\partial_1\partial_1u$, $x > 0$에서 $\partial_tu = \kappa_2\partial_1\partial_1u$의 해이다. $t \to 0+$이면 $u(x, t)$는 $x < 0$에서 $T_1$로, $x > 0$에서 $T_2$로 수렴한다.
   - (ii) 접촉면 $x = 0$의 양쪽에서 열류가 같다는 조건, 곧 왼쪽 미분계수의 $A_1$배와 오른쪽 미분계수의 $A_2$배가 모든 $t > 0$에서 같다는 것이 성립하는 것은 정확히
     $$
     c = \frac{e_1T_1 + e_2T_2}{e_1 + e_2}
     $$
     일 때이다. 이 $c$는 $T_1$과 $T_2$ 사이에 있다.
3. (**유한한 막대**) $\ell > 0$이라 하자.
   - (i) $\alpha$가 실수, $\varphi : (0, \infty) \to \mathbb{R}$가 함수이고 모든 $t > 0$에서 $t^{-\alpha}\varphi(\ell/\sqrt{t}) = 0$이면 $\varphi = 0$이다. 곧 막대의 끝 $x = \ell$의 온도가 늘 $0$인 닮음해는 $0$뿐이다.
   - (ii) $T > 0$이고 $u$가 $[0, \ell] \times [0, T]$에서 연속, $0 < x < \ell$, $0 < t < T$에서 열방정식의 해이며 $u(x, 0) = 0$, $u(\ell, t) = 0$이고 $0 < t \le T$인 모든 $t$에서 $-\partial_1u(0, t) = 1$이면, $[0, \ell] \times [0, T]$에서
     $$
     \begin{aligned}
     0 &\le w(x, t) - u(x, t) \\
     &\le 2\sqrt{\frac{T}{\pi}}\,e^{-\ell^2/(4T)}
     \end{aligned}
     $$
     이다.
:::

:::english
The functions $\operatorname{erf}$ and $\operatorname{erfc}$ are those of the entry on the error function and step data, solutions of $\partial_tu = \kappa\,\partial_1\partial_1u$ are those of the case $n = 1$ of the entry on the heat equation in $n$ space variables, and conductivity and flux are those of the entry on the model of heat conduction. Derivatives at endpoints of intervals are one-sided.

1. (Constant flux) For $x \ge 0$ put $w(x, t) = 2\sqrt{\frac{t}{\pi}}\,e^{-x^2/(4t)} - x\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}}\bigr)$ for $t > 0$ and $w(x, 0) = 0$.
   - (i) $w$ is continuous on $[0, \infty) \times [0, \infty)$ and solves the heat equation for $x > 0$, $t > 0$. For $t > 0$ we have $\partial_1w(x, t) = -\operatorname{erfc}\bigl(x/(2\sqrt{t})\bigr)$, and in particular $-\partial_1w(0, t) = 1$. Moreover $0 \le w(x, t) \le 2\sqrt{t/\pi}\,e^{-x^2/(4t)}$ and $w(0, t) = 2\sqrt{t/\pi}$.
   - (ii) (Uniqueness) Let $T > 0$ and let $v$ be continuous on $[0, \infty) \times [0, T]$ and a solution of the heat equation for $x > 0$, $0 < t < T$, with $v(x, 0) = 0$ for all $x \ge 0$ and $-\partial_1v(0, t) = 1$ for all $t$ with $0 < t < T$. If there are real $B, b \ge 0$ with $|v(x, t)| \le Be^{bx^2}$, then $v = w$.
   - (iii) Let $A_0$, $\kappa$ be positive and $T_0$, $q_0$ real. Then $u(x, t) = T_0 + \frac{q_0}{A_0}w(x, \kappa t)$ solves $\partial_tu = \kappa\,\partial_1\partial_1u$ for $x > 0$, $t > 0$, with $u(x, 0) = T_0$ and $-A_0\,\partial_1u(0, t) = q_0$. With $e = A_0/\sqrt{\kappa}$, the temperature at the end is $u(0, t) = T_0 + \frac{2q_0}{e}\sqrt{\frac{t}{\pi}}$.
2. (Contact temperature) Let $A_1$, $A_2$, $\kappa_1$, $\kappa_2$ be positive, $T_1$, $T_2$ real and $e_i = A_i/\sqrt{\kappa_i}$. We call $e_i$ the **effusivity** of the material with conductivity $A_i$ and diffusivity $\kappa_i$. For a real $c$ and $t > 0$ put $u(x, t) = c + (T_1 - c)\operatorname{erf}\bigl(\frac{-x}{2\sqrt{\kappa_1t}}\bigr)$ for $x \le 0$ and $u(x, t) = c + (T_2 - c)\operatorname{erf}\bigl(\frac{x}{2\sqrt{\kappa_2t}}\bigr)$ for $x \ge 0$.
   - (i) $u$ is continuous on $\mathbb{R} \times (0, \infty)$, $u(0, t) = c$, and $u$ solves $\partial_tu = \kappa_1\partial_1\partial_1u$ for $x < 0$ and $\partial_tu = \kappa_2\partial_1\partial_1u$ for $x > 0$. As $t \to 0+$, $u(x, t)$ converges to $T_1$ for $x < 0$ and to $T_2$ for $x > 0$.
   - (ii) The condition that the fluxes on the two sides of the contact surface $x = 0$ agree, that is, that $A_1$ times the left derivative equals $A_2$ times the right derivative for all $t > 0$, holds exactly when $c = \frac{e_1T_1 + e_2T_2}{e_1 + e_2}$. This $c$ lies between $T_1$ and $T_2$.
3. (A finite rod) Let $\ell > 0$.
   - (i) Let $\alpha$ be real and $\varphi : (0, \infty) \to \mathbb{R}$ a function with $t^{-\alpha}\varphi(\ell/\sqrt{t}) = 0$ for all $t > 0$. Then $\varphi = 0$. That is, the only similarity solution whose temperature at the end $x = \ell$ of the rod is always $0$ is $0$.
   - (ii) Let $T > 0$ and let $u$ be continuous on $[0, \ell] \times [0, T]$ and a solution of the heat equation for $0 < x < \ell$, $0 < t < T$, with $u(x, 0) = 0$, $u(\ell, t) = 0$ and $-\partial_1u(0, t) = 1$ for all $t$ with $0 < t \le T$. Then $0 \le w(x, t) - u(x, t) \le 2\sqrt{\frac{T}{\pi}}\,e^{-\ell^2/(4T)}$ on $[0, \ell] \times [0, T]$.
:::

## 직관

일정한 빠르기로 열을 넣으면 시각 $t$까지 들어간 열은 $t$에 비례하고, 그 열은 너비가 $\sqrt{t}$인 층에 퍼져 있습니다. 그래서 끝의 온도는 $t/\sqrt{t} = \sqrt{t}$의 크기입니다. 네 배 기다려야 두 배 뜨거워집니다.

두 물체를 맞대면 접촉면의 온도는 기다리지 않고 바로 정해집니다. 문제에 길이의 잣대가 없으므로 접촉면의 온도가 시각에 따라 달라질 까닭이 없습니다. 정해지는 값은 단순한 평균이 아니라 열침투율로 무게를 준 평균입니다. $e = A_0/\sqrt{\kappa}$에 $\kappa = A_0/(c_0\rho)$($c_0$은 비열)를 넣으면 $e = \sqrt{A_0c_0\rho}$이므로, 열을 잘 통하고 많이 담는 물질일수록 접촉면의 온도를 자기 쪽으로 끌어당깁니다.

막대처럼 길이가 있는 물체에는 닮음해가 없습니다. 그래도 열이 반대쪽 끝에 닿기 전까지는 막대가 얼마나 긴지를 열이 알 수 없습니다. (3)의 (ii)가 이 말을 부등식으로 적은 것이고, 차는 $T$가 $\ell^2$보다 작을 때 아주 작습니다.

## 증명

:::idea
(1)은 닮음해의 방법의 $\alpha = -\frac{1}{2}$인 경우이고 유일성은 반직선의 최대 원리이다. (2)는 양쪽을 $\alpha = 0$인 꼴로 두고 접촉면의 온도 하나만 미지수로 남긴다. (3)의 비교에서는 끝의 도함수가 $0$인 함수에 작은 일차함수를 더해, 최댓값이 그 끝에 생기지 못하게 한다.
:::

:::hint
$x = 0$에서 오른쪽 미분계수가 양수인 함수는 $x = 0$에서 최댓값을 갖지 못한다.
:::

:::proof
**1의 증명.** (i) $\frac{1}{\sqrt{\pi}}\int_\eta^\infty e^{-s^2/4}\,ds = \operatorname{erfc}(\eta/2)$이므로([[error-function-and-step-data|오차함수와 계단 자료]]의 (1)) $t > 0$에서 $w(x, t) = \sqrt{t}\,\psi(x/\sqrt{t})$이고, $\psi$는 [[similarity-method-for-the-heat-equation|닮음해의 방법]]의 (4)의 것이다. 그 항목의 (1)의 (i)과 (4)에 의해 $w$는 해이고 $\partial_1w(x, t) = \psi'(x/\sqrt{t}) = -\operatorname{erfc}\bigl(x/(2\sqrt{t})\bigr)$이며 $0 \le w \le 2\sqrt{t/\pi}\,e^{-x^2/(4t)}$이다. 이 어림은 $w$가 $t = 0$인 점에서도 연속임을 보여 준다. $\operatorname{erfc} 0 = 1$이고 $\psi(0) = 2/\sqrt{\pi}$이다.

(ii) $z = v - w$는 $[0, \infty) \times [0, T]$에서 연속이고 안쪽에서 해이며 $z(x, 0) = 0$, $\partial_1z(0, t) = 0$이다. $|z| \le Be^{bx^2} + 2\sqrt{T/\pi}$이므로 [[heat-equation-on-a-half-line|반직선 위의 열방정식]]의 (1)의 (ii)를 $M = 0$으로 $z$와 $-z$에 쓰면 $z \le 0$이고 $-z \le 0$이다.

(iii) ℝⁿ 의 열방정식의 (3)에 의해 $w(x, \kappa t)$는 확산계수가 $\kappa$인 방정식의 해이고, 상수배와 상수를 더한 것도 그렇다. $-A_0\,\partial_1u(0, t) = -q_0\,\partial_1w(0, \kappa t) = q_0$이고
$$
\begin{aligned}
u(0, t) &= T_0 + \frac{q_0}{A_0}\cdot 2\sqrt{\frac{\kappa t}{\pi}} \\
&= T_0 + \frac{2q_0}{e}\sqrt{\frac{t}{\pi}}
\end{aligned}
$$
이다.

**2의 증명.** (i) $\operatorname{erf}\bigl(x/(2\sqrt{t})\bigr)$는 열방정식의 해이므로(오차함수와 계단 자료의 (3)의 (i)) $x$의 부호를 바꾸고 $t$를 $\kappa_it$로 바꾼 것은 확산계수가 $\kappa_i$인 방정식의 해이다(ℝⁿ 의 열방정식의 (2)의 (i)과 (3)). $x = 0$에서 두 식의 값은 모두 $c$이므로 $u$는 연속이다. $x \ne 0$을 고정하고 $t \to 0+$이면 $\operatorname{erf}$의 인수는 $\infty$로 가고 값은 $1$로 간다.

(ii) $\operatorname{erf}$의 $0$에서의 미분계수는 $2/\sqrt{\pi}$이므로 $x = 0$에서 왼쪽과 오른쪽 미분계수는 차례로
$$
-\frac{T_1 - c}{\sqrt{\pi\kappa_1t}}, \qquad \frac{T_2 - c}{\sqrt{\pi\kappa_2t}}
$$
이다. 차례로 $A_1$, $A_2$를 곱한 것이 같다는 조건에 $\sqrt{\pi t}$를 곱하면 $t$가 없어지고 $-e_1(T_1 - c) = e_2(T_2 - c)$, 곧 $(e_1 + e_2)c = e_1T_1 + e_2T_2$가 된다. $e_1, e_2 > 0$이므로 $c$는 $T_1$과 $T_2$의 가중평균이다.

**3의 증명.** (i) $\eta > 0$이면 $t = \ell^2/\eta^2$으로 두어 $\varphi(\eta) = \varphi(\ell/\sqrt{t}) = 0$을 얻는다.

(ii) $z = w - u$로 두자. $z$는 $[0, \ell] \times [0, T]$에서 연속이고 안쪽에서 해이며 $z(x, 0) = 0$, $0 < t \le T$에서 $\partial_1z(0, t) = 0$이고 $z(\ell, t) = w(\ell, t)$이다. (1)의 (i)에 의해
$$
\begin{aligned}
0 \le z(\ell, t) &\le 2\sqrt{\frac{t}{\pi}}\,e^{-\ell^2/(4t)} \\
&\le 2\sqrt{\frac{T}{\pi}}\,e^{-\ell^2/(4T)}
\end{aligned}
$$
이고($0 < t \le T$) 맨 오른쪽을 $m$이라 하자. $\mu > 0$일 때 $y = z + \mu x$도 해이므로 [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 (1)의 (iii)에 의해 $t = 0$이거나 $x = 0$이거나 $x = \ell$인 점 $p$에서 최댓값을 가진다. $p = (0, t_0)$, $t_0 > 0$일 수는 없다. $\partial_1y(0, t_0) = \mu > 0$이어서 $x > 0$이 작을 때 $y(x, t_0) > y(0, t_0)$이기 때문이다. 그래서 $p$에서 $t = 0$이거나 $x = \ell$이고 $y(p) \le m + \mu\ell$이다. 따라서 $z \le m + \mu\ell$이고, $\mu > 0$은 아무것이나 되므로 $z \le m$이다. $-z + \mu x$에 같은 논법을 쓰면 $t = 0$이나 $x = \ell$인 점에서 값이 $\mu\ell$ 이하이므로 $-z \le \mu\ell$이고, $z \ge 0$이다.
:::

## 예시와 반례

:::example[차가운 쇠와 나무에 손을 댈 때]
열침투율을 살갗 $1.1$, 쇠 $14$, 나무 $0.4$(단위는 $10^3\ \mathrm{W\,s^{1/2}/(m^2\,K)}$)라 가정합시다. 계산을 보이기 위해 정한 값입니다. 살갗이 $33$도이고 쇠와 나무가 모두 $10$도이면 (2)의 접촉 온도는 다음과 같습니다.
$$
\begin{aligned}
\text{쇠} &: \frac{1.1 \cdot 33 + 14 \cdot 10}{1.1 + 14} \approx 11.7, \\
\text{나무} &: \frac{1.1 \cdot 33 + 0.4 \cdot 10}{1.1 + 0.4} \approx 26.9
\end{aligned}
$$
온도가 같은 두 물체 가운데 쇠가 훨씬 차갑게 느껴지는 까닭을 이 모형은 접촉 온도의 차로 설명합니다. 살갗을 두께가 한없는 고른 물체로 보았으므로 잠깐 댄 동안에만 쓸 수 있는 계산입니다.
:::

:::example[막대를 반직선으로 보아도 되는 시간]
$\ell = 1$이고 끝의 온도가 $w(0, t) = 2\sqrt{t/\pi}$라고 답하면, (3)의 (ii)에 의해 $T = 0.05$까지의 오차는 $2\sqrt{0.05/\pi}\,e^{-5} \approx 0.0017$ 이하입니다. 그때의 온도는 약 $0.252$이므로 $1\%$가 되지 않습니다. $T = 1$이면 한계가 $0.88$이 되어 어림으로 쓸모가 없습니다. 막대의 두 끝 조건을 만족하는 해에는 시각에 따르지 않는 $1 - x$가 있지만, $w(0, t)$는 한없이 커집니다.
:::

:::counterexample[열류를 온도처럼 이어 붙이면 틀린다]
(2)에서 온도와 미분계수를 모두 이으면, 곧 $A_1$과 $A_2$를 곱하지 않고 양쪽 미분계수가 같다고 두면 $c = \bigl(T_1/\sqrt{\kappa_1} + T_2/\sqrt{\kappa_2}\bigr)/\bigl(1/\sqrt{\kappa_1} + 1/\sqrt{\kappa_2}\bigr)$을 얻습니다. $A_1 \ne A_2$이면 이 $u$에서는 접촉면으로 들어온 열과 나간 열이 같지 않습니다($T_1 \ne T_2$일 때). 이어야 하는 것은 기울기가 아니라 열류입니다.
:::

## 확인 질문

:::check[같은 물질로 된 두 물체를 맞대면 접촉 온도는 얼마인가?]
$e_1 = e_2$이므로 $(T_1 + T_2)/2$입니다. 이때 $u$는 계단 자료의 해이고 접촉면은 물질 안의 한 점과 다를 것이 없습니다.
:::

:::check[끝의 온도를 1 로 두는 문제와 끝의 열류를 1 로 두는 문제에서 시각 t 까지 들어간 열은 어떻게 다른가?]
전도율과 확산계수가 $1$이면, 온도를 $1$로 둔 $\operatorname{erfc}\bigl(x/(2\sqrt{t})\bigr)$의 열류는 $1/\sqrt{\pi t}$이고 시각 $t$까지 더하면 $2\sqrt{t/\pi}$입니다. 열류를 $1$로 두면 $t$입니다. 앞의 것은 처음에 많이 들어가다가 점점 줄어듭니다.
:::
