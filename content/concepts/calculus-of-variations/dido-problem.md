---
title: 디도 문제
title_en: Dido's Problem
aliases: [디도 문제, 디도의 문제, 길이가 정해진 그래프의 넓이, Dido's problem, Dido problem]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 양 끝점과 길이의 한도가 정해진 그래프 가운데 아래의 넓이가 가장 큰 것이 원호임을 승수로 증명한다. 줄이 너무 길어 반원에 이르면 그래프 가운데에는 최대가 없다는 것도 보인다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, first-variation, euler-lagrange-equation, convex-lagrangian-sufficiency, euler-lagrange-examples, lagrange-multiplier-rule, convexity-by-derivatives, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, inverse-cosine, derivative-and-monotonicity, intermediate-value-theorem, isoperimetric-inequality]
proof: full
sources:
  - ref: chua-variational-principles
    loc: "Isoperimetric problem (원고 863–924행)"
    checked: original
    note: "닫힌 곡선이 둘러싸는 넓이의 문제를 승수로 풀어 원을 얻는 자리이다. 이 항목은 선분 위의 그래프로 문제를 바꾸고, 방정식의 해가 실제로 최대라는 것과 길이가 길 때 최대가 없다는 것을 증명한다."
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§2.3, Theorem 2.15 (p.8)"
    checked: original
    note: "적분 제약이 있는 문제의 필요조건이다. (3)의 증명이 그 한 제약의 경우인 승수 정리를 쓴다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Pappus and Isoperimetric Problems 절 (p.5)"
    checked: original
    note: "쟁기 고랑으로 둘러싼 땅에서 등주 문제가 나왔다는 이야기와, 파푸스가 모은 결과를 적은 자리이다. 둘레가 같은 활꼴 가운데 반원의 넓이가 가장 크다는 것이 그 가운데 있다. 증명은 없다. 이 항목은 활꼴의 현에 해당하는 선분의 길이를 고정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1_0[0, d]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. $d$와 $\ell$은 양의 실수이고, $y \in \mathsf{PC}^1_0[0, d]$의 그래프의 길이를
$$
\operatorname{len}(y) = \int_0^d \sqrt{1 + y'(x)^2}\,dx
$$
로 쓴다([[variational-functional|변분 문제와 범함수]]의 (6)). $\mathscr{D}_\ell$은 $\operatorname{len}(y) \le \ell$인 $y \in \mathsf{PC}^1_0[0, d]$ 전체의 집합이다. $\int_0^d y$는 모든 $x$에서 $y(x) \ge 0$일 때 그래프와 $x$축의 선분 사이의 넓이이다. $\mathscr{D}_\ell$에서 $\int_0^d y$를 가장 크게 하는 함수를 찾는 문제를 **디도 문제**(Dido's problem)라 한다. $\sin$, $\cos$, $\pi$는 [[cosine-and-sine|코사인과 사인]]과 [[definition-of-pi|원주율]]의 것이다.

1. (원호) $d < \ell < \tfrac{\pi}{2}d$이면 $\dfrac{\sin t}{t} = \dfrac{d}{\ell}$인 실수 $t$가 $0 < t < \tfrac{\pi}{2}$에 정확히 하나 있다. 이 $t$에 대하여
   $$
   \lambda = \frac{d}{2\sin t} = \frac{\ell}{2t}
   $$
   로 두면 $\lambda > \tfrac{d}{2}$이고,
   $$
   \begin{aligned}
   y_0(x) = {} &\sqrt{\lambda^2 - \bigl(x - \tfrac{d}{2}\bigr)^2} \\
   &- \sqrt{\lambda^2 - \tfrac{d^2}{4}}
   \end{aligned}
   $$
   로 정한 $y_0$은 $\mathsf{PC}^1_0[0, d]$의 함수이며 $\operatorname{len}(y_0) = \ell$이다. $y_0$의 그래프는 반지름이 $\lambda$이고 중심이 $\bigl(\tfrac{d}{2}, -\lambda\cos t\bigr)$인 원의 호이다.
2. (최대) $d < \ell < \tfrac{\pi}{2}d$이면 모든 $y \in \mathscr{D}_\ell$에서
   $$
   \begin{aligned}
   \int_0^d y &\le \int_0^d y_0 \\
   &= \frac{\lambda}{2}(\ell - d\cos t)
   \end{aligned}
   $$
   이고, 등호가 성립하는 것은 정확히 $y = y_0$일 때이다.
3. (나머지 길이)
   - (i) $\ell < d$이면 $\mathscr{D}_\ell$은 공집합이고, $\ell = d$이면 $\mathscr{D}_\ell$의 원소는 상수함수 $0$뿐이다.
   - (ii) $\ell \ge \tfrac{\pi}{2}d$이면 $\mathscr{D}_\ell$에서 $\int_0^d y$를 가장 크게 하는 함수가 없다.
:::

:::english
Let $d,\ell>0$ and let $\mathscr{D}_\ell$ be the set of $y\in\mathsf{PC}^1_0[0,d]$ whose graph has length at most $\ell$. **Dido's problem** asks for the maximum of $\int_0^dy$ over $\mathscr{D}_\ell$. (1) If $d<\ell<\frac{\pi}{2}d$, there is exactly one $t\in(0,\frac{\pi}{2})$ with $\frac{\sin t}{t}=\frac{d}{\ell}$. With $\lambda=\frac{d}{2\sin t}=\frac{\ell}{2t}>\frac d2$, the function $y_0(x)=\sqrt{\lambda^2-(x-\frac d2)^2}-\sqrt{\lambda^2-\frac{d^2}{4}}$ lies in $\mathsf{PC}^1_0[0,d]$ and has length exactly $\ell$; its graph is an arc of a circle of radius $\lambda$. (2) In that case $\int_0^dy\le\int_0^dy_0=\frac\lambda2(\ell-d\cos t)$ for all $y\in\mathscr{D}_\ell$, with equality only for $y=y_0$. (3) If $\ell<d$ then $\mathscr{D}_\ell$ is empty, and if $\ell=d$ it contains only $0$. If $\ell\ge\frac{\pi}{2}d$, no function in $\mathscr{D}_\ell$ maximizes $\int_0^dy$.
:::

## 직관

바닷가의 두 말뚝에 끈을 묶고 끈과 해안선 사이의 땅을 갖는다고 합시다. 끈의 길이가 정해져 있을 때 가장 넓은 땅은 끈이 원호일 때 나옵니다. 전설 속의 디도가 소가죽을 가늘게 잘라 땅을 둘러쌌다는 이야기에서 문제의 이름이 왔습니다.

넓이를 $-1$배 한 것에 길이의 $\lambda$배를 더해 봅시다. $\lambda$는 끈을 한 단위 더 쓰는 데 매기는 값입니다. 값을 매기고 나면 길이의 제약을 잊고 합을 가장 작게 하면 됩니다. 이 합의 라그랑지언은 볼록하므로 방정식의 해가 곧 최소입니다. 방정식은 그래프의 휜 정도가 어디서나 $1/\lambda$이라는 것이고, 그런 그래프가 반지름이 $\lambda$인 원호입니다. 남은 일은 길이가 $\ell$이 되도록 $\lambda$를 맞추는 것입니다.

끈이 길어질수록 원호는 반원에 가까워지고, $\ell = \tfrac{\pi}{2}d$이면 반원이 됩니다. 반원은 양 끝에서 세로로 서므로 $\mathsf{PC}^1$의 함수의 그래프가 아닙니다. 끈이 더 길면 원호는 선분 바깥으로 부풀어 아예 그래프가 되지 못합니다. (3)의 (ii)는 이 경우를 그래프 안에서만 견주면 최대가 없다고 말합니다. 곡선까지 넓혀 견주는 문제는 이 항목에서 다루지 않습니다.

[[isoperimetric-inequality|등주 부등식]]은 길이가 같은 닫힌 정칙 곡선끼리 넓이를 견주고 원을 얻습니다. 디도 문제에서는 경계의 한쪽이 길이를 세지 않는 고정된 선분입니다.

## 증명

:::idea
넓이의 $-1$배와 길이를 $\lambda$로 묶은 볼록 라그랑지언에 승수 정리의 충분조건을 쓴다. 최대가 없다는 것은, 최대가 있으면 승수 정리의 필요조건 때문에 원호여야 하는데 그래프인 원호는 길이가 $\tfrac{\pi}{2}d$보다 짧다는 데서 나온다.
:::

:::hint
$L = -y$, $M = \sqrt{1 + p^2}$으로 두면 $L + \lambda M$의 적분 꼴은 무엇인가?
:::

:::hint
$y_0$의 기울기를 셈해 $\dfrac{\lambda y_0'}{\sqrt{1 + (y_0')^2}}$를 구하라.
:::

:::hint
(3)의 (ii)에서 최대인 $y$가 있다고 하고 $\operatorname{len}(y) < \ell$인 경우와 $\operatorname{len}(y) = \ell$인 경우를 나누어라.
:::

:::proof
"E–L (n)"은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 번호이고 "승수 (n)"은 [[lagrange-multiplier-rule|적분 제약이 있는 변분 문제의 승수 정리]]의 번호이다. $\Omega = \mathbb{R}^3$, $L(x, y, p) = -y$, $M(x, y, p) = \sqrt{1 + p^2}$으로 두면 $\operatorname{len} = \mathfrak{J}_M$이고 $\int_0^d y = -\mathfrak{J}_L(y)$이다.

**단조성.** $(0, \tfrac{\pi}{2}]$에서 $\kappa(t) = \dfrac{\sin t}{t}$로 두고 $\kappa(0) = 1$로 둔다. $t\cos t - \sin t$는 $0$에서 $0$이고 도함수가 $-t\sin t$로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]) $(0, \tfrac{\pi}{2}]$에서 음수이므로([[definition-of-pi|원주율]]의 (3)), 이 구간에서 음수이다. 따라서 $\kappa'(t) = \dfrac{t\cos t - \sin t}{t^2} < 0$이고 $\kappa$는 $(0, \tfrac{\pi}{2}]$에서 순감소이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)). [[trigonometric-values-and-pi-estimates|삼각함수의 값과 원주율의 어림]]의 (4)에 의해 $\kappa$는 $0$에서도 연속이고, $\kappa(\tfrac{\pi}{2}) = \tfrac{2}{\pi}$이다.

**호의 길이.** $\lambda > \tfrac{d}{2}$라 하고 $R(x) = \sqrt{\lambda^2 - (x - \tfrac{d}{2})^2}$으로 두자. $[0, d]$에서 $|x - \tfrac{d}{2}| \le \tfrac{d}{2} < \lambda$이므로 $R$은 양수이고 연속미분가능하며
$$
\begin{gathered}
R'(x) = -\frac{x - d/2}{R(x)}, \\
\sqrt{1 + R'(x)^2} = \frac{\lambda}{R(x)}
\end{gathered}
$$
이다. $0 < \tfrac{d}{2\lambda} < 1$이므로 $\sin\tau = \dfrac{d}{2\lambda}$인 $\tau \in (0, \tfrac{\pi}{2})$가 있다([[intermediate-value-theorem|사잇값 정리]]의 (1)). 하나를 잡자. [[inverse-cosine|아크코사인]]의 (6)에 의해 $-\lambda\arccos\bigl((x - \tfrac{d}{2})/\lambda\bigr)$의 도함수는 $\lambda/R(x)$이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해 $\cos(\tfrac{\pi}{2} - \tau) = \sin\tau$이므로 $\arccos\bigl(\tfrac{d}{2\lambda}\bigr) = \tfrac{\pi}{2} - \tau$이고, 아크코사인의 (3)에 의해 $\arccos\bigl(-\tfrac{d}{2\lambda}\bigr) = \tfrac{\pi}{2} + \tau$이다. 따라서
$$
\int_0^d \frac{\lambda}{R(x)}\,dx = 2\lambda\tau = \frac{d}{\kappa(\tau)}
$$
이고, 이것을 (H)라 하자. $\kappa(\tau) > \tfrac{2}{\pi}$이므로 이 값은 $\tfrac{\pi}{2}d$보다 작다.

**(1).** $\tfrac{2}{\pi} < \tfrac{d}{\ell} < 1$이므로 사잇값 정리의 (1)과 단조성에 의해 $t$가 정확히 하나 있다. $\sin t = \tfrac{dt}{\ell}$이므로 $\lambda$의 두 식은 같고, $0 < \sin t < 1$이므로 $\lambda > \tfrac{d}{2}$이다. $y_0(x) = R(x) - R(0)$이고 $R(d) = R(0) = \sqrt{\lambda^2 - \lambda^2(\sin t)^2} = \lambda\cos t$이므로 $y_0(0) = y_0(d) = 0$이다. $\sin t = \tfrac{d}{2\lambda}$이므로 (H)에서 $\tau = t$이고 $\operatorname{len}(y_0) = 2\lambda t = \ell$이다. $(x - \tfrac{d}{2})^2 + (y_0(x) + \lambda\cos t)^2 = \lambda^2$이므로 그래프는 말한 원의 호이다.

**(2).** $L + \lambda M = \lambda\sqrt{1 + p^2} - y$이다. $q$의 함수 $\lambda\sqrt{1 + q^2}$의 이계도함수는 $\lambda(1 + q^2)^{-3/2} > 0$이므로 순볼록이고([[convexity-by-derivatives|도함수와 볼록함수]]) $-u$는 볼록이다. [[convex-lagrangian-sufficiency|볼록 라그랑지언과 최소]]의 (4)의 (i)에 의해 $L + \lambda M$은 $(y, p)$에 대해 볼록하고 그 항목 (3)의 가정을 만족한다. 또
$$
\begin{aligned}
&\frac{\lambda\,y_0'(x)}{\sqrt{1 + y_0'(x)^2}} \\
&\quad = \lambda R'(x) \cdot \frac{R(x)}{\lambda} \\
&\quad = \frac{d}{2} - x
\end{aligned}
$$
이고 $(L + \lambda M)_y = -1$이므로 $y_0$은 $L + \lambda M$의 적분 꼴을 만족한다. 볼록 라그랑지언과 최소의 (3)에 의해 $y_0$은 $L + \lambda M$의 엄격한 전역 최소이고, $\mathfrak{J}_M(y_0) = \ell$이며 $\lambda > 0$이므로 승수 (3)에 의해 $\mathscr{D}_\ell$에서 $\mathfrak{J}_L$의 엄격한 전역 최소이다. 이것이 부등식과 등호의 조건이다.

값을 셈한다. 부분적분하면 $y_0(0) = y_0(d) = 0$이므로
$$
\begin{aligned}
\int_0^d y_0 &= -\int_0^d \bigl(x - \tfrac{d}{2}\bigr)y_0'(x)\,dx \\
&= \int_0^d \frac{\lambda^2 - R(x)^2}{R(x)}\,dx \\
&= \lambda\ell - \int_0^d R
\end{aligned}
$$
이다. $\int_0^d R = \int_0^d y_0 + d\lambda\cos t$이므로 $2\int_0^d y_0 = \lambda\ell - d\lambda\cos t$이다.

**(3).** (i). [[euler-lagrange-examples|오일러–라그랑주 방정식의 예]]의 (1)에 의해 $\mathsf{PC}^1_0[0, d]$에서 길이가 가장 작은 함수는 상수함수 $0$뿐이고 그 길이는 $d$이다.

(ii). $\ell \ge \tfrac{\pi}{2}d$이고 $y \in \mathscr{D}_\ell$이 $\int_0^d y$를 가장 크게 한다고 하자. $\tfrac{\pi}{2} > 1$이므로 $\ell > d$이다.

*$\operatorname{len}(y) < \ell$인 경우.* $\eta \in \mathsf{PC}^1_0[0, d]$이면 [[first-variation|일차 변분]]의 (3)에 의해 $\operatorname{len}(y + s\eta)$는 $s = 0$에서 연속이므로 $|s|$가 작으면 $y + s\eta \in \mathscr{D}_\ell$이다. 일차 변분의 (5)의 (ii)에 의해 $\delta\mathfrak{J}_L(y; \eta) = -\int_0^d \eta = 0$이다. $\eta(x) = x(d - x)$이면 이 적분은 양수이므로 모순이다.

*$\operatorname{len}(y) = \ell$인 경우.* $y$는 $\operatorname{len} = \ell$이라는 제약에서 $\mathfrak{J}_L$의 전역 최소이다. $y$가 $M$의 적분 꼴을 만족하면 오일러–라그랑주 방정식의 예의 (1)에 의해 일차함수이고, 끝값이 $0$이므로 $y = 0$, $\operatorname{len}(y) = d < \ell$이 되어 모순이다. 따라서 $y$는 정상이고, 승수 (1)과 E–L (3)에 의해 실수 $\mu$, $C$가 있어 모든 한쪽 값에서
$$
\frac{\mu\,y'(x\pm)}{\sqrt{1 + y'(x\pm)^2}} = C - x
$$
이다. 오른쪽이 상수가 아니므로 $\mu \ne 0$이다. 왼쪽의 절댓값은 $|\mu|$보다 작으므로 $[0, d]$의 모든 $x$에서 $|C - x| < |\mu|$이다. $\sigma$를 $\mu$의 부호($1$ 또는 $-1$)라 하고 $S(x) = \sqrt{\mu^2 - (x - C)^2}$으로 두면, 양변을 제곱해 풀어
$$
\begin{gathered}
y'(x\pm) = \sigma\,\frac{C - x}{S(x)} = \sigma S'(x), \\
\sqrt{1 + y'(x\pm)^2} = \frac{|\mu|}{S(x)}
\end{gathered}
$$
를 얻는다. $\int_0^d y' = 0$이므로 $S(d) = S(0)$, 곧 $(d - C)^2 = C^2$이고 $C = \tfrac{d}{2}$이다. $|C - 0| < |\mu|$이므로 $|\mu| > \tfrac{d}{2}$이고, $\lambda = |\mu|$로 (H)를 쓰면 $\operatorname{len}(y) < \tfrac{\pi}{2}d \le \ell$이다. $\operatorname{len}(y) = \ell$에 모순이다.
:::

## 예시와 반례

:::example[각이 $\pi/6$인 원호]
$d = 1$이고 $\ell = \tfrac{\pi}{3}$이라 합시다. $\tfrac{\pi}{3}$은 $1$과 $\tfrac{\pi}{2}$ 사이에 있습니다. $t = \tfrac{\pi}{6}$이면 $\dfrac{\sin t}{t} = \dfrac{1/2}{\pi/6} = \dfrac{3}{\pi} = \dfrac{d}{\ell}$이므로 이것이 (1)의 $t$이고 $\lambda = 1$입니다. 최대인 그래프는 반지름이 $1$인 원의 호이고, 넓이는
$$
\begin{aligned}
&\tfrac{1}{2}\Bigl(\tfrac{\pi}{3} - \cos\tfrac{\pi}{6}\Bigr) \\
&\quad = \tfrac{\pi}{6} - \tfrac{\sqrt{3}}{4}
\end{aligned}
$$
입니다. 중심각이 $\tfrac{\pi}{3}$인 부채꼴의 넓이에서 정삼각형의 넓이를 뺀 것과 같습니다.
:::

:::example[삼각형 모양과 견주기]
$d = 1$, $\ell = \tfrac{\pi}{3}$일 때 가운데가 꺾인 삼각형 모양의 그래프를 봅시다. 높이가 $h$이면 길이는 $2\sqrt{\tfrac{1}{4} + h^2}$이고 넓이는 $\tfrac{h}{2}$입니다. 길이를 $\tfrac{\pi}{3}$로 맞추면 $h = \tfrac{1}{2}\sqrt{\tfrac{\pi^2}{9} - 1}$이고 약 $0.155$이므로 넓이는 약 $0.078$입니다. 원호의 넓이는 약 $0.091$로 더 큽니다.
:::

:::counterexample[그래프로 한정하면 반원을 넘을 수 없다]
$d = 1$, $\ell = 2$이면 $\ell > \tfrac{\pi}{2}$이므로 (3)의 (ii)에 의해 최대인 그래프가 없습니다. 끈 전체를 쓴 원호는 중심각이 $\pi$보다 크고, 선분의 양 끝 바깥으로 나갔다가 돌아옵니다. 이 곡선은 한 $x$에서 두 높이를 갖는 부분이 있어 $\mathsf{PC}^1[0, 1]$의 함수의 그래프가 아닙니다.
:::

:::counterexample[길이의 한도가 없으면 최대가 없다]
$n \cdot x(d - x)$의 적분은 $\tfrac{n d^3}{6}$이고 $n$이 커지면 끝없이 커집니다. 넓이가 유계인 것은 길이의 한도 때문입니다. $\operatorname{len}(y) \le \ell$이면 $|y(x)| \le \int_0^x |y'| \le \ell$이므로 $\int_0^d y \le \ell d$입니다.
:::

## 확인 질문

:::check[(2)에서 길이가 정확히 $\ell$이라고 하지 않고 $\ell$ 이하라고 해도 되는 까닭은 무엇인가?]
승수 $\lambda$가 양수이기 때문입니다. 승수 정리의 (3)에 따르면 $\lambda \ge 0$일 때 $\mathfrak{J}_M(y) \le k$인 함수까지 견줄 수 있습니다. 끈이 남으면 더 써서 넓이를 늘릴 수 있으므로 최대에서는 끈을 모두 씁니다.
:::

:::check[$d$를 고정하고 $\ell$을 $d$에 가깝게 하면 원호는 어떻게 되는가?]
$\tfrac{d}{\ell}$이 $1$에 가까우므로 $t$는 $0$에 가깝고 $\lambda = \tfrac{d}{2\sin t}$는 끝없이 커집니다. 반지름이 아주 큰 원의 호이므로 선분에 가까워집니다.
:::
