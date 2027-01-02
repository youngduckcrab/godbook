---
title: 도약법의 수치 분산
title_en: Numerical Dispersion of the Leapfrog Scheme
aliases: [수치 분산, 수치 분산 관계, 수치 위상속도, 수치 군속도, numerical dispersion, numerical dispersion relation, numerical phase velocity, numerical group velocity]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M12"]
level: grad
summary: "도약법을 만족하는 사인파의 진동수와 파수의 관계를 구한다. 쿠란트 수가 1 보다 작으면 격자 위의 파동은 참된 속력보다 느리고 파장이 짧을수록 더 느리다. r = 1 이면 모든 파장이 정확한 속력으로 간다. 위상속도와 군속도의 비를 식으로 적고 표로 비교한다."
requires: [leapfrog-scheme, absolute-value, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, inverse-cosine, derivative, derivative-and-monotonicity, derivative-rules, mean-value-theorem, taylor-theorem, limit-of-a-function, trigonometric-values-and-pi-estimates]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.10.3–2.10.4절, 식 (2.83)–(2.92), p.189–194"
    checked: original
    note: "사인파를 넣어 진동수를 구하고, 수치 속력과 참된 속력의 비 r(C, p) = sin⁻¹(C sin p)/(Cp) 를 적어 그래프로 비교한다. 이 항목은 출처의 C 를 r 로, 비를 q(r, p) 로 쓴다. p 는 출처와 같이 파수와 간격의 곱의 절반이다. 출처의 본문 식은 이 항목의 식과 같고, 이어지는 코드에는 인수 2 가 더 곱해져 있다. 작은 p 에서의 전개의 첫 항도 (2)의 극한과 맞는다. 단조성 (2), (4)와 군속도 (3)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c, h, k$는 양의 실수이고 $r = ck/h$이다. 외력이 없는 [[leapfrog-scheme|도약법]]의 식을 실수 전체의 격자에서 생각한다. 곧 모든 정수 $i$와 $j \ge 1$에서
$$
\begin{aligned}
&U^{j+1}_i - 2U^j_i + U^{j-1}_i \\
&\ = r^2\bigl( U^j_{i+1} - 2U^j_i + U^j_{i-1} \bigr)
\end{aligned}
$$
이다. $-1 \le y \le 1$에서 $\arcsin y = \tfrac{\pi}{2} - \arccos y$로 둔다([[inverse-cosine|아크코사인]]). $\arcsin y$는 $\bigl[ -\tfrac{\pi}{2}, \tfrac{\pi}{2} \bigr]$에서 사인 값이 $y$인 하나뿐인 수이다.

$\xi > 0$, $\omega > 0$이고 $u(x, t) = \cos(\xi x - \omega t)$이면 격자점에서의 값은 $\varphi = \xi h$, $\vartheta = \omega k$로 $\cos(i\varphi - j\vartheta)$이다. $\varphi$는 한 칸 사이의 위상의 차이다. $0 < \varphi \le \pi$인 것만 본다. 이런 $u$가 파동방정식의 해인 것은 정확히 $\omega = c\xi$일 때이다.

1. (**수치 분산 관계**) $0 < \varphi \le \pi$이고 $0 \le \vartheta \le \pi$라 하자. $U^j_i = \cos(i\varphi - j\vartheta)$가 도약법의 식을 만족하는 것은 정확히
   $$
   \Bigl( \sin\frac{\vartheta}{2} \Bigr)^2 = r^2\Bigl( \sin\frac{\varphi}{2} \Bigr)^2
   $$
   일 때이다. $r\sin\tfrac{\varphi}{2} \le 1$이면 이런 $\vartheta$는 $\vartheta = 2\arcsin\bigl( r\sin\tfrac{\varphi}{2} \bigr)$ 하나이고, $r\sin\tfrac{\varphi}{2} > 1$이면 없다. $r \le 1$이면 모든 $\varphi$에서 하나 있다.

이제 $0 < r \le 1$이라 하고 $0 < p \le \tfrac{\pi}{2}$에서
$$
\begin{aligned}
A_r(p) &= \arcsin(r\sin p), \\
q(r, p) &= \frac{A_r(p)}{rp}
\end{aligned}
$$
로 둔다. $p = \tfrac{\varphi}{2}$이면 (1)의 $\vartheta$는 $2A_r(p)$이고, 격자 위의 사인파의 속력 $\tfrac{\vartheta/k}{\varphi/h}$와 $c$의 비가 $q(r, p)$이다. 이것을 **수치 위상속도의 비**라 한다.

2. (**짧은 파동일수록 느리다**) 모든 $p$에서 $q(1, p) = 1$이다. $r < 1$이면 $q(r, p) < 1$이고 $q(r, p)$는 $p$에 대하여 순감소이며
   $$
   \lim_{p \to 0^+}\frac{1 - q(r, p)}{p^2} = \frac{1 - r^2}{6}
   $$
   이다.
3. (군속도) $r < 1$이라 하자. $\vartheta = 2A_r\bigl( \tfrac{\varphi}{2} \bigr)$를 $\varphi$로 미분한 값으로 $\gamma(r, p) = \tfrac{1}{r}A_r'(p)$라 두고($p = \tfrac{\varphi}{2}$) **수치 군속도의 비**라 한다. 그러면
   $$
   \gamma(r, p) = \frac{\cos p}{\sqrt{1 - r^2(\sin p)^2}}
   $$
   이고, $p$에 대하여 순감소이며 $\gamma(r, p) < q(r, p)$이다. $\gamma\bigl( r, \tfrac{\pi}{2} \bigr) = 0$이다.
4. ($r$이 클수록 정확하다) $0 < r < r' \le 1$이면 모든 $p$에서
   $$
   \frac{\sin p}{p} < q(r, p) < q(r', p)
   $$
   이고 $\lim_{r \to 0^+}q(r, p) = \tfrac{\sin p}{p}$이다.
5. ($\sin y/y$) $0 < y < \pi$에서 $\tfrac{\sin y}{y}$는 순감소이고 $0$보다 크고 $1$보다 작다.
:::

:::english
Let $c, h, k > 0$ and $r = ck/h$. We consider the leapfrog equation without external force on the grid of the whole line, that is, $U^{j+1}_i - 2U^j_i + U^{j-1}_i = r^2\bigl( U^j_{i+1} - 2U^j_i + U^j_{i-1} \bigr)$ for all integers $i$ and all $j \ge 1$. For $-1 \le y \le 1$ put $\arcsin y = \tfrac{\pi}{2} - \arccos y$; it is the only number in $\bigl[ -\tfrac{\pi}{2}, \tfrac{\pi}{2} \bigr]$ with sine $y$.

If $\xi, \omega > 0$ and $u(x, t) = \cos(\xi x - \omega t)$, its values at the grid points are $\cos(i\varphi - j\vartheta)$ with $\varphi = \xi h$, $\vartheta = \omega k$. Here $\varphi$ is the phase difference over one cell. We only consider $0 < \varphi \le \pi$. Such a $u$ solves the wave equation exactly when $\omega = c\xi$.

1. (**Numerical dispersion relation**) Let $0 < \varphi \le \pi$ and $0 \le \vartheta \le \pi$. Then $U^j_i = \cos(i\varphi - j\vartheta)$ satisfies the leapfrog equation exactly when $\bigl( \sin\tfrac{\vartheta}{2} \bigr)^2 = r^2\bigl( \sin\tfrac{\varphi}{2} \bigr)^2$. If $r\sin\tfrac{\varphi}{2} \le 1$, the only such $\vartheta$ is $2\arcsin\bigl( r\sin\tfrac{\varphi}{2} \bigr)$; if $r\sin\tfrac{\varphi}{2} > 1$, there is none. If $r \le 1$, there is exactly one for every $\varphi$.

Now let $0 < r \le 1$ and for $0 < p \le \tfrac{\pi}{2}$ put $A_r(p) = \arcsin(r\sin p)$ and $q(r, p) = \tfrac{A_r(p)}{rp}$. For $p = \tfrac{\varphi}{2}$ the $\vartheta$ of (1) is $2A_r(p)$, and $q(r, p)$ is the ratio of the speed $\tfrac{\vartheta/k}{\varphi/h}$ of the sine wave on the grid to $c$. It is called the **ratio of the numerical phase velocity**.

2. (**Shorter waves are slower**) $q(1, p) = 1$ for all $p$. If $r < 1$, then $q(r, p) < 1$, $q(r, p)$ is strictly decreasing in $p$, and $\lim_{p \to 0^+}\tfrac{1 - q(r, p)}{p^2} = \tfrac{1 - r^2}{6}$.
3. (Group velocity) Let $r < 1$. Differentiating $\vartheta = 2A_r\bigl( \tfrac{\varphi}{2} \bigr)$ with respect to $\varphi$, put $\gamma(r, p) = \tfrac{1}{r}A_r'(p)$ (with $p = \tfrac{\varphi}{2}$), the **ratio of the numerical group velocity**. Then
   $$
   \gamma(r, p) = \frac{\cos p}{\sqrt{1 - r^2(\sin p)^2}},
   $$
   it is strictly decreasing in $p$, and $\gamma(r, p) < q(r, p)$. Moreover $\gamma\bigl( r, \tfrac{\pi}{2} \bigr) = 0$.
4. (Larger $r$ is more accurate) If $0 < r < r' \le 1$, then $\tfrac{\sin p}{p} < q(r, p) < q(r', p)$ for all $p$, and $\lim_{r \to 0^+}q(r, p) = \tfrac{\sin p}{p}$.
5. (The function $\sin y/y$) On $0 < y < \pi$ the function $\tfrac{\sin y}{y}$ is strictly decreasing, greater than $0$ and less than $1$.
:::

## 직관

파동방정식에서는 사인파가 파장과 관계없이 속력 $c$로 갑니다. 그래서 여러 파장을 섞은 모양도 흐트러지지 않습니다. 격자에서는 파장마다 속력이 다릅니다. 이것을 수치 분산이라 합니다.

격자는 미분을 차분으로 바꿉니다. 사인파에서 자리의 둘째 차분은 $-(\xi h)^2$ 대신 $-4\bigl( \sin\tfrac{\xi h}{2} \bigr)^2$을 곱하므로 되돌리는 힘을 작게 봅니다. 그것만으로는 파동이 느려집니다. 시각의 둘째 차분도 같은 방식으로 가속도를 작게 보고, 이것은 파동을 빠르게 하는 쪽으로 일합니다. $r = 1$이면 두 잘못이 정확히 상쇄됩니다. $r$이 작으면 시각 쪽의 잘못만 작아지므로 상쇄가 덜 됩니다. 시각의 간격만 줄이면 오히려 부정확해지는 까닭이 (4)입니다.

한 파장에 드는 칸의 수는 $2\pi/\varphi$입니다. $\varphi = \pi$는 이웃한 값의 부호가 번갈아 바뀌는, 격자가 나타낼 수 있는 가장 짧은 파동입니다. $r < 1$이면 이 파동의 군속도의 비는 $0$입니다. 모난 처음 모양에서 시작한 계산에 잔물결이 뒤에 남는 모습은 이것으로 설명합니다.

## 증명

:::idea
사인파를 도약법에 넣으면 시각의 차분과 자리의 차분이 각각 수를 곱하는 일이 됩니다. 나머지는 함수 $A_r$의 이계도함수의 부호를 보는 일입니다.
:::

:::hint
$\cos(a + \varphi) + \cos(a - \varphi) = 2\cos a\cos\varphi$이고 $2\cos\varphi - 2 = -4\bigl( \sin\tfrac{\varphi}{2} \bigr)^2$입니다.
:::

:::hint
$r < 1$이면 $A_r''(p) < 0$입니다. $pA_r'(p) - A_r(p)$의 부호를 봅니다.
:::

:::proof
**arcsin.** 아크코사인 항목의 (2)에 의해 $\sin(\arcsin y) = \cos(\arccos y) = y$이고, $\arcsin$의 값은 $\bigl[ -\tfrac{\pi}{2}, \tfrac{\pi}{2} \bigr]$에 있다. 이 구간의 $\theta$에서 $\sin\theta = \cos\bigl( \tfrac{\pi}{2} - \theta \bigr) = y$이면 $\tfrac{\pi}{2} - \theta \in [0, \pi]$이므로 $\theta = \arcsin y$이다. 그 항목의 (5)와 (6)에 의해 $\arcsin$은 연속이고 순증가이며 $|y| < 1$에서 도함수가 $\tfrac{1}{\sqrt{1 - y^2}}$이다.

**(1).** [[trigonometric-addition-formulas|덧셈정리]]의 (1)–(3)에 의해 $U^{j+1}_i + U^{j-1}_i = 2(\cos\vartheta)U^j_i$이고 $U^j_{i+1} + U^j_{i-1} = 2(\cos\varphi)U^j_i$이므로 도약법의 식은
$$
\begin{aligned}
&-4\Bigl( \sin\frac{\vartheta}{2} \Bigr)^2U^j_i \\
&\quad = -4r^2\Bigl( \sin\frac{\varphi}{2} \Bigr)^2U^j_i
\end{aligned}
$$
이다. $U^1_0 = \cos\vartheta$와 $U^2_0 = \cos(2\vartheta) = 2(\cos\vartheta)^2 - 1$은 동시에 $0$일 수 없으므로, 모든 $i$와 $j \ge 1$에서 성립하는 것은 정확히 적은 등식이 성립할 때이다. $\tfrac{\vartheta}{2}, \tfrac{\varphi}{2} \in \bigl[ 0, \tfrac{\pi}{2} \bigr]$에서 사인 값은 $0$ 이상이므로 등식은 $\sin\tfrac{\vartheta}{2} = r\sin\tfrac{\varphi}{2}$와 같다. 나머지는 $\arcsin$의 성질과 $\sin\tfrac{\vartheta}{2} \le 1$에서 나온다.

**(5).** $y\cos y - \sin y$는 $[0, \pi)$에서 연속이고 $0$에서 $0$이며 $0 < y < \pi$에서 도함수가 $-y\sin y < 0$이다. 따라서 [[mean-value-theorem|평균값 정리]]에 의해 $0 < y < \pi$에서 음수이다. $\tfrac{\sin y}{y}$의 도함수는 $\tfrac{y\cos y - \sin y}{y^2} < 0$이므로 순감소이다. $\sin y > 0$이므로 $0$보다 크다. $y \to 0$일 때 $1$로 수렴하고([[trigonometric-values-and-pi-estimates|삼각함수의 값]]의 (4)) 순감소이므로 $1$보다 작다.

**(2).** $A_1(p) = p$이므로 $q(1, p) = 1$이다. $r < 1$이라 하자. $A_r$은 $\bigl[ 0, \tfrac{\pi}{2} \bigr]$에서 정해지고 $A_r(0) = 0$이며
$$
\begin{aligned}
A_r'(p) &= \frac{r\cos p}{\sqrt{1 - r^2(\sin p)^2}}, \\
A_r''(p) &= -\frac{r(1 - r^2)\sin p}{\bigl( 1 - r^2(\sin p)^2 \bigr)^{3/2}}
\end{aligned}
$$
이다. 둘째 식은 $-\sin p\,\bigl( 1 - r^2(\sin p)^2 \bigr) + r^2(\cos p)^2\sin p = -(1 - r^2)\sin p$에서 나온다. $0 < p \le \tfrac{\pi}{2}$에서 $A_r''(p) < 0$이므로 $B(p) = pA_r'(p) - A_r(p)$는 $B(0) = 0$, $B'(p) = pA_r''(p) < 0$을 만족하고, 평균값 정리에 의해 $B(p) < 0$이다. 따라서 $\tfrac{A_r(p)}{p}$의 도함수 $\tfrac{B(p)}{p^2}$은 음수이고 $q(r, p)$는 순감소이다. $p \to 0^+$일 때 $\tfrac{A_r(p)}{p} \to A_r'(0) = r$이므로 $q(r, p) \to 1$이고, 순감소이므로 $q(r, p) < 1$이다.

극한을 구하자. $\theta = A_r(p)$로 두면 $\sin\theta = r\sin p$이므로
$$
\begin{aligned}
&1 - q(r, p) = \frac{rp - \theta}{rp} \\
&\ = \frac{r(p - \sin p) - (\theta - \sin\theta)}{rp}
\end{aligned}
$$
이다. [[taylor-theorem|테일러 정리]]의 (4)를 $n = 4$로 쓰면 $\bigl| y - \sin y - \tfrac{1}{6}y^3 \bigr| \le \tfrac{1}{120}|y|^5$이므로 $y \to 0$일 때 $\tfrac{y - \sin y}{y^3} \to \tfrac{1}{6}$이다. $p \to 0^+$일 때 $\theta \to 0$이고 $\tfrac{\theta}{p} \to r$이므로
$$
\begin{aligned}
\frac{1 - q(r, p)}{p^2} &\to \frac{1}{6} - \frac{1}{r} \cdot \frac{r^3}{6} \\
&= \frac{1 - r^2}{6}
\end{aligned}
$$
이다.

**(3).** $\vartheta = 2A_r\bigl( \tfrac{\varphi}{2} \bigr)$의 도함수는 $A_r'\bigl( \tfrac{\varphi}{2} \bigr)$이고, $\tfrac{\vartheta}{k}$를 $\tfrac{\varphi}{h}$로 미분한 값과 $c$의 비는 $\tfrac{h}{ck}A_r'(p) = \tfrac{1}{r}A_r'(p)$이다. 식은 위에서 구한 $A_r'$이다. $A_r'' < 0$이므로 순감소이고, $B(p) < 0$에서 $A_r'(p) < \tfrac{A_r(p)}{p}$이므로 $\gamma(r, p) < q(r, p)$이다. $\cos\tfrac{\pi}{2} = 0$이다.

**(4).** $\theta = A_r(p)$로 두면 $0 < \theta \le \tfrac{\pi}{2}$이고 $r = \tfrac{\sin\theta}{\sin p}$이므로
$$
q(r, p) = \frac{\theta}{\sin\theta} \cdot \frac{\sin p}{p}
$$
이다. $r$이 커지면 $\theta$가 순증가하고, (5)에 의해 $\tfrac{\theta}{\sin\theta}$는 $1$보다 크고 순증가한다. 이것이 부등식이다. $r \to 0^+$이면 $\theta \to 0$이고 $\tfrac{\theta}{\sin\theta} \to 1$이다.
:::

## 예시와 반례

:::example[한 파장에 드는 칸의 수와 속력의 비]
$\varphi = \tfrac{\pi}{8}, \tfrac{\pi}{4}, \tfrac{\pi}{2}, \pi$는 한 파장에 $16$, $8$, $4$, $2$칸이 드는 파동입니다. 수치 위상속도의 비 $q\bigl( r, \tfrac{\varphi}{2} \bigr)$는 다음과 같습니다.

| $\varphi$ | $r = 0.5$ | $r = 0.8$ | $r = 1$ |
|---|---|---|---|
| $\pi/8$ | $0.9952$ | $0.9977$ | $1$ |
| $\pi/4$ | $0.9805$ | $0.9904$ | $1$ |
| $\pi/2$ | $0.9202$ | $0.9569$ | $1$ |
| $\pi$ | $0.6667$ | $0.7379$ | $1$ |

$r = 0.5$, $\varphi = \pi$에서는 $\arcsin\tfrac{1}{2} = \tfrac{\pi}{6}$이므로 비가 정확히 $\tfrac{2}{3}$입니다. 한 파장에 $8$칸을 두고 $r = 0.5$로 계산하면 파동이 열 파장을 갈 시간에 격자 위의 파동은 약 $0.2$파장 뒤처집니다.
:::

:::example[군속도의 비]
$r = 0.5$일 때 $\varphi = \tfrac{\pi}{4}, \tfrac{\pi}{2}, \tfrac{3\pi}{4}$에서 군속도의 비는 $0.9413$, $0.7559$, $0.4315$이고 같은 곳의 위상속도의 비는 $0.9805$, $0.9202$, $0.8152$입니다. $\varphi = \pi$이면 $U^j_i = (-1)^i\cos(j\vartheta)$입니다. 마디가 움직이지 않고 제자리에서 떨리는 모양이고, 이때 군속도의 비는 $0$입니다.
:::

:::counterexample[시각의 간격만 줄여서는 정확해지지 않는다]
$h$를 그대로 두고 $k$만 줄이면 $r$이 $0$으로 갑니다. 한 파장에 $8$칸이면 (4)에 의해 비는 $0.9745$에 가까워집니다. $r = 0.5$일 때의 $0.9805$나 $r = 0.8$일 때의 $0.9904$보다 나쁩니다. 걸음 수는 늘고 정확도는 떨어집니다.
:::

## 확인 질문

:::check[$r > 1$이면 (1)에서 어떤 파동이 문제가 되는가?]
$\sin\tfrac{\varphi}{2} > \tfrac{1}{r}$인 짧은 파동입니다. 이런 $\varphi$에서는 도약법을 만족하는 $\cos(i\varphi - j\vartheta)$ 꼴의 파동이 없습니다. 예를 들어 $r = 1.25$이면 $\sin\tfrac{\varphi}{2} > 0.8$인 파동이고, $\varphi = \pi$가 여기에 듭니다.
:::

:::check[$r = 1$이면 (1)의 $\vartheta$는 무엇이고, 이것은 도약법이 정확하다는 것과 어떻게 맞는가?]
$\vartheta = 2\arcsin\bigl( \sin\tfrac{\varphi}{2} \bigr) = \varphi$입니다. $\omega k = \xi h$이고 $ck = h$이므로 $\omega = c\xi$입니다. 격자 위의 사인파가 파동방정식의 해 $\cos(\xi x - c\xi t)$의 값과 같습니다.
:::
