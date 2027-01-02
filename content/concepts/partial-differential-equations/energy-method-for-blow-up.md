---
title: 에너지로 보이는 폭발
title_en: Blow-up by the Energy Method
aliases: [음의 에너지와 폭발, 에너지 방법과 폭발 시각, 부호가 바뀌는 해의 폭발, blow-up for negative energy, energy method for blow-up, nonpositive initial energy]
kind: theorem
field: partial-differential-equations
msc: ["35B44", "35K58", "35K57"]
level: grad
summary: 거듭제곱 반응항을 갖는 방정식에서 처음 값의 에너지가 0 이하이면 해가 유한한 시각에 폭발한다. 해의 제곱의 적분이 만족하는 미분부등식에서 나오고 폭발 시각의 상계도 식으로 적힌다. 처음 값의 부호가 바뀌어도 되고 단열된 상자에서도 통한다.
requires: [energy-functional-for-reaction-diffusion, reflection-method-for-reaction-diffusion, reaction-diffusion-equation, slope-inequalities-for-convex-functions, parameter-integrals-over-open-sets, maximal-solutions-of-reaction-diffusion-equations, kaplan-eigenfunction-method]
proof: full
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "2절 식 (2.1) (p.4), 식 (2.4) (p.5)"
    checked: original
    note: "출처에서 본 것은 직선 전체에서의 에너지의 정의 (2.1)과 에너지가 줄어드는 식 (2.4)이다. 이 둘은 이 항목이 쓰는 에너지와 그 단조성에 해당한다. 폭발에 대한 (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathsf{B} = \{x \in \mathbb{R}^n : 0 < x_j < \ell_j\}$는 열린 상자이고($n = 1$이면 구간) $|\mathsf{B}|$는 그 부피이다. 모든 면이 디리클레 면이거나 모든 면이 노이만 면이다. $p > 1$이 실수이고 $f(s) = |s|^{p-1}s$(단 $f(0) = 0$)이며, $\partial_tu = \operatorname{lap} u + f(u)$의 [[reflection-method-for-reaction-diffusion|상자의 문제의 해]]를 본다. 처음 값 $u_0$은 $C^1(\overline{\mathsf{B}})$에 들고, 디리클레 면이면 그 위에서 $u_0 = 0$, 노이만 면이면 그 위에서 $\partial_\nu u_0 = 0$이라 하자. 부호는 바뀌어도 된다. $T^*$는 최대 존재 시각이다. [[energy-functional-for-reaction-diffusion|에너지]]는
$$
\begin{aligned}
&E(v) = \int_{\mathsf{B}} \Bigl(\tfrac{1}{2}\lVert \operatorname{grad} v \rVert^2 \\
&\qquad\qquad - \tfrac{1}{p + 1}|v|^{p+1}\Bigr)\,dx
\end{aligned}
$$
이고($C^1(\overline{\mathsf{B}})$의 뜻도 그 항목의 것이다), $0 \le t < T^*$에서 $y(t) = \int_{\mathsf{B}} u(x, t)^2\,dx$라 하자. 다음이 성립한다.

1. (**제곱의 적분의 부등식**) $y$는 $[0, T^*)$에서 연속이고, $0 < t < T^*$에서 연속미분가능하며
   $$
   \begin{aligned}
   &y'(t) = -4E(u(t)) \\
   &\ + \frac{2(p - 1)}{p + 1}\int_{\mathsf{B}} |u(x, t)|^{p+1}\,dx
   \end{aligned}
   $$
   이다. 또
   $$
   \int_{\mathsf{B}} |u|^{p+1}\,dx \ge |\mathsf{B}|^{-\frac{p-1}{2}}\,y(t)^{\frac{p+1}{2}}
   $$
   이다.
2. (**폭발**) $E(u_0) \le 0$이고 $u_0$이 영함수가 아니면 $T^* < \infty$이고
   $$
   T^* \le \frac{p + 1}{(p - 1)^2}\Bigl(\frac{|\mathsf{B}|}{y(0)}\Bigr)^{\frac{p-1}{2}}
   $$
   이다. $0 < \tau < T^*$인 시각 $\tau$에서 $E(u(\tau)) \le 0$이고 $u(\cdot, \tau)$가 영함수가 아니면, $T^* < \infty$이고 $T^* - \tau$는 위 식의 오른쪽에서 $y(0)$을 $y(\tau)$로 바꾼 값 이하이다.
3. (**큰 상수배**) $\varphi \in C^1(\overline{\mathsf{B}})$가 영함수가 아니고 위의 경계조건을 만족하면
   $$
   c^{p-1} \ge \frac{(p + 1)\int_{\mathsf{B}} \lVert \operatorname{grad}\varphi \rVert^2\,dx}{2\int_{\mathsf{B}} |\varphi|^{p+1}\,dx}
   $$
   인 모든 $c > 0$에서 처음 값이 $c\varphi$인 해는 폭발한다.
4. (**영원히 사는 해의 에너지**) $T^* = \infty$이면 모든 $t \ge 0$에서 $E(u(t)) \ge 0$이다($u(0) = u_0$으로 쓴다).
:::

:::english
Let $\mathsf{B} = \{x \in \mathbb{R}^n : 0 < x_j < \ell_j\}$ be an open box (an interval if $n = 1$) of volume $|\mathsf{B}|$, with all faces Dirichlet faces or all faces Neumann faces. Let $p > 1$ be real and $f(s) = |s|^{p-1}s$ ($f(0) = 0$), and consider solutions of the box problem for $\partial_tu = \operatorname{lap} u + f(u)$. Let the initial value $u_0$ be in $C^1(\overline{\mathsf{B}})$, with $u_0 = 0$ on the faces in the Dirichlet case and $\partial_\nu u_0 = 0$ on the faces in the Neumann case. It may change sign. $T^*$ is the maximal existence time. The energy is $E(v) = \int_{\mathsf{B}} (\frac{1}{2}\lVert \operatorname{grad} v \rVert^2 - \frac{1}{p + 1}|v|^{p+1})\,dx$ (with $C^1(\overline{\mathsf{B}})$ as in the item on the energy), and for $0 \le t < T^*$ let $y(t) = \int_{\mathsf{B}} u(x, t)^2\,dx$. Then:

1. (**An inequality for the integral of the square**) $y$ is continuous on $[0, T^*)$ and continuously differentiable for $0 < t < T^*$, with $y'(t) = -4E(u(t)) + \frac{2(p - 1)}{p + 1}\int_{\mathsf{B}} |u(x, t)|^{p+1}\,dx$. Moreover $\int_{\mathsf{B}} |u|^{p+1}\,dx \ge |\mathsf{B}|^{-(p-1)/2}\,y(t)^{(p+1)/2}$.
2. (**Blow-up**) If $E(u_0) \le 0$ and $u_0$ is not the zero function, then $T^* < \infty$ and $T^* \le \frac{p + 1}{(p - 1)^2}(|\mathsf{B}|/y(0))^{(p-1)/2}$. If $E(u(\tau)) \le 0$ and $u(\cdot, \tau)$ is not the zero function at some time $0 < \tau < T^*$, then $T^* < \infty$ and $T^* - \tau$ is at most the right side with $y(0)$ replaced by $y(\tau)$.
3. (**Large multiples**) If $\varphi \in C^1(\overline{\mathsf{B}})$ is not the zero function and satisfies the above boundary condition, then the solution with initial value $c\varphi$ blows up for every $c > 0$ with $c^{p-1} \ge (p + 1)\int_{\mathsf{B}} \lVert \operatorname{grad}\varphi \rVert^2\,dx \,/\, (2\int_{\mathsf{B}} |\varphi|^{p+1}\,dx)$.
4. (**The energy of solutions that live forever**) If $T^* = \infty$, then $E(u(t)) \ge 0$ for all $t \ge 0$ (with $u(0) = u_0$).
:::

## 직관

에너지는 확산의 몫에서 반응의 몫을 뺀 것입니다. 에너지가 $0$ 이하라는 말은 지금 이 모양에서 반응이 확산을 이미 이기고 있다는 뜻입니다. 에너지는 줄기만 하므로 한 번 이긴 반응은 계속 이깁니다.

이긴 반응은 해를 얼마나 키울까요? 해의 크기를 제곱의 적분 $y$로 재면, $y$가 자라는 빠르기는 $y$의 $1$보다 큰 거듭제곱 이상입니다. 그런 양은 유한한 시각에 끝없이 커집니다. 해가 모든 시각에 있다면 이 일이 일어날 수 없으므로, 해는 그 전에 폭발합니다.

[[kaplan-eigenfunction-method|캐플런의 고유함수 방법]]은 음이 아닌 해의 평균을 봅니다. 부호가 바뀌면 평균은 서로 지워질 수 있습니다. 제곱은 지워지지 않습니다. 그 대신 이 방법은 기울기까지 계산해야 하고, 음이 아닌 처음 값에서는 더 큰 값을 요구하기도 합니다.

## 증명

:::idea
$y$를 미분하면 기울기의 제곱과 $|u|^{p+1}$의 적분이 나온다. 기울기의 제곱을 에너지로 바꾸어 적으면 에너지의 부호만으로 그 항을 버릴 수 있다. 남은 항은 볼록성으로 $y$의 거듭제곱과 견준다.
:::

:::hint
$\int_{\mathsf{B}} u\operatorname{lap} u = -\int_{\mathsf{B}} \lVert \operatorname{grad} u \rVert^2$이고, $\int_{\mathsf{B}} \lVert \operatorname{grad} u \rVert^2 = 2E(u) + \frac{2}{p + 1}\int_{\mathsf{B}} |u|^{p+1}$이다.
:::

:::hint
$y^{-(p-1)/2}$은 일정한 빠르기 이상으로 줄어든다. 그런데 이것은 양수여야 한다.
:::

:::proof
$f$는 연속미분가능하므로 국소 립시츠이고 $f(0) = 0$이며 $F(s) = \frac{1}{p + 1}|s|^{p+1}$이다.

**1의 증명.** $u$는 $\overline{\mathsf{B}} \times [0, T]$에서, $\partial_tu$는 $\overline{\mathsf{B}} \times (0, T]$에서 연속이므로($0 < T < T^*$) [[parameter-integrals-over-open-sets|매개변수 적분]]의 (1)과 (4)에 의해 $y$는 $[0, T^*)$에서 연속이고 $(0, T^*)$에서 연속미분가능하며
$$
\begin{aligned}
y' &= 2\int_{\mathsf{B}} u\,\partial_tu\,dx \\
&= 2\int_{\mathsf{B}} u\operatorname{lap} u\,dx + 2\int_{\mathsf{B}} |u|^{p+1}\,dx
\end{aligned}
$$
이다. 모든 면에서 $u\,\partial_\nu u = 0$이므로 [[energy-functional-for-reaction-diffusion|반응확산 방정식의 에너지]]의 (7)에 의해 첫 항은 $-2\int_{\mathsf{B}} \lVert \operatorname{grad} u \rVert^2$이다. 첫 힌트의 둘째 식을 넣으면 $|u|^{p+1}$의 적분의 계수가 $2 - \frac{4}{p + 1} = \frac{2(p - 1)}{p + 1}$이 되어 등식을 얻는다.

부등식은 $y = 0$이면 분명하다. $y > 0$이면 $r = \frac{p + 1}{2} > 1$, $b = \frac{y}{|\mathsf{B}|}$라 하자. $[0, \infty)$에서 $s^r$은 볼록이므로 [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식]]의 (3)에 의해 실수 $m$이 있어 모든 $s \ge 0$에서 $s^r \ge b^r + m(s - b)$이다. $s = u(x, t)^2$을 넣어 적분하면 둘째 항은 $m(y - b|\mathsf{B}|) = 0$이므로
$$
\int_{\mathsf{B}} |u|^{p+1}\,dx \ge |\mathsf{B}|\,b^r = |\mathsf{B}|^{1-r}y^r
$$
이다.

**2의 증명.** $\tau = 0$이면 $u(\tau) = u_0$으로 읽는다. 에너지의 (1)과 (2)에 의해 $\tau \le t < T^*$에서 $E(u(t)) \le E(u(\tau)) \le 0$이다. $c_0 = \frac{2(p - 1)}{p + 1}|\mathsf{B}|^{-(p-1)/2}$이라 하면 (1)에 의해 $\tau < t < T^*$에서
$$
y'(t) \ge c_0\,y(t)^{\frac{p+1}{2}} \ge 0
$$
이다. $y(\tau) > 0$이고 $y$는 단조증가이므로 $y(t) \ge y(\tau) > 0$이다. $z = y^{-(p-1)/2}$이라 하면
$$
z' = -\frac{p - 1}{2}\,y^{-\frac{p+1}{2}}y' \le -\frac{(p - 1)c_0}{2}
$$
이다. $z > 0$이므로 $\tau \le t < T^*$에서 $\frac{(p - 1)c_0}{2}(t - \tau) < z(\tau)$이고, $t$를 $T^*$로 보내면
$$
\begin{aligned}
T^* - \tau &\le \frac{2}{(p - 1)c_0}\,y(\tau)^{-\frac{p-1}{2}} \\
&= \frac{p + 1}{(p - 1)^2}\Bigl(\frac{|\mathsf{B}|}{y(\tau)}\Bigr)^{\frac{p-1}{2}}
\end{aligned}
$$
이다.

**3의 증명.** $E(c\varphi) = \frac{c^2}{2}\int_{\mathsf{B}} \lVert \operatorname{grad}\varphi \rVert^2 - \frac{c^{p+1}}{p + 1}\int_{\mathsf{B}} |\varphi|^{p+1}$이 $0$ 이하인 것이 적힌 조건이다. (2)를 쓴다.

**4의 증명.** 어느 $t \ge 0$에서 $E(u(t)) < 0$이면 $E(0) = 0$이므로 $u(\cdot, t)$는 영함수가 아니고, (2)에 의해 $T^* < \infty$이다.
:::

## 예시와 반례

:::example[부호가 바뀌는 처음 값]
$\mathsf{B} = (0, \pi)$, 디리클레 조건, $p = 3$, 곧 $f(s) = s^3$이고 $u_0(x) = A\sin 2x$($A > 0$)라 합시다. $\int_0^\pi u_0\sin x\,dx = 0$이어서 첫째 고유함수로 낸 평균은 아무것도 알려 주지 않습니다. 에너지는 $\int_0^\pi 4\cos^2 2x\,dx = 2\pi$, $\int_0^\pi \sin^4 2x\,dx = \frac{3\pi}{8}$에서
$$
E(u_0) = \pi A^2 - \frac{3\pi}{32}A^4
$$
이고, $A^2 \ge \frac{32}{3}$, 곧 $A \ge 3.266$이면 $0$ 이하입니다. $y(0) = \frac{\pi A^2}{2}$이므로 (2)의 상계는
$$
T^* \le \frac{4}{4} \cdot \frac{\pi}{y(0)} = \frac{2}{A^2}
$$
입니다. $A = 4$이면 상계는 $0.125$입니다. [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]의 (5)에서 오는 하계는 $\frac{1}{2A^2} = 0.03125$이고, 수치로 풀면 폭발 시각은 약 $0.0403$입니다.
:::

:::example[두 방법을 견주기]
$\mathsf{B} = (0, \pi)$, 디리클레 조건, $p = 2$, $u_0(x) = A\sin x$($A > 0$)라 합시다. $\int_0^\pi \sin^3 x\,dx = \frac{4}{3}$이므로
$$
E(u_0) = \frac{\pi A^2}{4} - \frac{4A^3}{9}
$$
이고, $E(u_0) \le 0$인 것은 정확히 $A \ge \frac{9\pi}{16} \approx 1.767$일 때입니다. 상계는 $y(0) = \frac{\pi A^2}{2}$에서 $T^* \le \frac{3\sqrt{2}}{A}$입니다. 고유함수 방법은 $A > \frac{4}{\pi} \approx 1.273$이면 되고, $A = 2$에서 상계가 $1.012$로 에너지 방법의 $2.121$보다 좋습니다. 수치로 푼 폭발 시각은 $0.831$입니다. 음이 아닌 처음 값이라면 고유함수 방법을 먼저 써 볼 만합니다.
:::

:::counterexample[에너지가 양수여도 폭발할 수 있다]
위의 예시에서 $A = 1.5$이면 $E(u_0) = \frac{9\pi}{16} - \frac{3}{2} \approx 0.267 > 0$입니다. (2)는 처음 시각에서 쓸 수 없습니다. 그러나 $y$ 대신 고유함수로 낸 평균이 $\frac{3\pi}{8} > 1$이므로 캐플런의 고유함수 방법의 (3)에 의해 해는 폭발합니다. $E(u_0) \le 0$은 폭발의 충분조건일 뿐입니다.
:::

## 확인 질문

:::check[노이만 조건에서 처음 값이 상수 $c > 0$일 때 (2)의 상계는 실제 폭발 시각의 몇 배입니까?]
실제 폭발 시각은 $\frac{c^{1-p}}{p - 1}$입니다. $y(0) = c^2|\mathsf{B}|$이므로 상계는 $\frac{p + 1}{(p - 1)^2}c^{1-p}$이고 비는 $\frac{p + 1}{p - 1}$입니다. 이 해에서는 둘째 부등식이 등식이고 $E(u(t)) < 0$입니다. $y'$에서 버린 $-4E(u(t))$가 이 비만큼의 차이를 만듭니다.
:::

:::check[반응항을 $f(s) = -|s|^{p-1}s$로 바꾸면 증명의 어디가 무너집니까?]
에너지가 $\int_{\mathsf{B}} \bigl(\frac{1}{2}\lVert \operatorname{grad} v \rVert^2 + \frac{1}{p + 1}|v|^{p+1}\bigr)$이 되어 $0$ 이하인 것은 영함수뿐입니다. 가정을 만족하는 처음 값이 없습니다. 이 반응항은 해를 늘 $0$ 쪽으로 당기므로 폭발도 없습니다.
:::
