---
title: 양 끝을 붙잡은 줄
title_en: The String with Fixed Ends
aliases: [줄의 진동, 진동하는 줄, 구간 위의 파동방정식, 줄의 초기–경계값 문제, 홀인 주기적 연장과 파동방정식, 양립 조건, 한끝을 붙잡은 반직선의 파동방정식, vibrating string, wave equation on an interval, compatibility conditions, method of odd extension]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L20"]
level: undergrad
summary: "길이가 ℓ 이고 양 끝이 늘 0 인 줄의 해는 x 에 대하여 홀이고 2ℓ-주기인 ℝ² 전체의 해 하나로 넓혀진다. 이로부터 처음 모양 f 와 처음 속도 g 를 갖는 줄의 해가 있는 것은 정확히 f 가 두 번, g 가 한 번 연속미분가능하고 양 끝에서 f, g, f″ 이 모두 0 일 때라는 것과, 그때 해가 홀인 주기적 연장의 달랑베르 식이라는 것을 얻는다. 시간의 주기, 에너지 보존, 한끝만 붙잡은 반직선의 경우도 증명한다."
requires: [interval, limit-of-a-function, one-sided-limit, continuous-function, derivative, derivative-rules, chain-rule, higher-derivative, continuously-differentiable, periodic-function, even-and-odd-functions, oriented-integral, euclidean-metric-on-rn, partial-derivative, partial-differential-equation, general-solution-of-the-wave-equation, dalembert-formula, energy-of-the-wave-equation]
proof: full
sources:
  - ref: trench-differential-equations-bvp
    loc: "The Wave Equation 절, Theorem 12.2.3, Theorem 12.2.4, 이 판의 book/chapters/12/12.2.tex:283–426, 475–496; 620–626; Exercise 12.2.16, 12.2.tex:691–717; Exercise 12.2.61, 12.2.tex:922–927"
    checked: original
    note: "Theorem 12.2.3 은 [0, L] 에서 미분가능한 h 의 홀인 주기적 연장이 미분가능한 것은 정확히 h(0) = h(L) = 0 일 때이고, 짝인 주기적 연장이 미분가능한 것은 정확히 양 끝의 한쪽 미분계수가 0 일 때라는 것이다. Theorem 12.2.4 는 g(0) = g(L) = 0, f(0) = f(L) = 0, 양 끝에서 f'' = 0 이면 급수로 쓴 형식해가 실제 해라는 것이고, 홀인 주기적 연장의 달랑베르 식을 두 번 미분해 확인한다. (3)의 충분 쪽 증명이 이 길이다. 이 조건이 깨지면 실제 해가 없다는 것은 뒤의 The Plucked String 소절이 'it can be shown that' 으로 적는다. 출처의 정리는 f'' 과 g' 의 연속을 가정하지 않는다. 이 항목의 해는 두 번 연속미분가능한 함수이므로 그 연속이 필요하다. 620–626행은 형식해가 t 에 대하여 2L/a 를 주기로 갖는다는 것을 적으며 (4)의 첫 식이다. Exercise 12.2.16 의 (b)는 가운데를 당겼다 놓은 줄에서 시각이 L/a 만큼 지날 때마다 모양의 부호가 바뀐다는 것을 보이게 하고, 확인 질문 'g = 0 이고 f(ℓ − x) = f(x) 이면 시각 ℓ/c 와 ℓ/(2c) 에 줄은 어떤 모양인가?'가 같은 사실을 묻는다. Exercise 12.2.61 은 두 끝의 기울기가 0 인 줄에서 형식해가 실제 해이기 위한 조건으로 f 와 g 의 양 끝의 미분계수가 0 이라는 것을 든다. 확인 질문 '반직선의 끝에서 값 대신 기울기가 0 이라고 하면 처음 값의 조건은 어떻게 바뀌는가?'의 조건과 같은 꼴이다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, D'Alembert Method 절, Over a Semi-Finite Interval 소절과 Over a Finite Interval 소절, wave_equ.tex:223–388"
    checked: original
    note: "Over a Semi-Finite Interval 은 u(0, t) = 0 에서 F(w) = −G(−w) (w < 0) 를 얻어 x < ct 에서의 식을 쓴다. 이 항목의 (6)의 식과 같고, (1)의 증명은 같은 관계를 두 끝에서 얻어 잇는다. 284–301행의 예는 반직선에서 계단 모양의 처음 모양이 끝에서 뒤집혀 돌아오는 것을 다루며, 예시 '반직선에서 뒤집혀 돌아오는 파동'과 같은 현상이다. Over a Finite Interval 은 끝의 값이 A(t), B(t) 인 문제에서 해가 C² 이 되도록 A''(0) = c² f''(0), A'(0) = g(0) 과 다른 끝의 같은 조건을 두고 'consistency conditions' 라 부른다. A = B = 0 으로 두면 (3)의 조건이 된다."
  - ref: lebl-diffyqs
    loc: "4.7절 Exercise 4.7.6 (p.250), 4.8절 D'Alembert solution of the wave equation, 4.8.2 소절 (p.253–254)"
    checked: original
    note: "출처는 길이가 L 인 줄에서 f 와 g 의 홀 주기 연장을 달랑베르 식에 넣고, 그 식이 양 끝에서 0 이라는 것을 홀함수와 주기함수의 성질로 확인한다. Exercise 4.7.6 은 길이가 1 이고 처음 모양이 0, 처음 속도가 −1 인 줄의 해를 구하게 한다. 처음 속도가 끝에서 0 이 아니라는 점이 반례 '끝까지 똑같이 1 인 처음 속도' 와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$c$와 $\ell$은 양의 실수이다. 파동방정식 $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (ii)의 것이고, 구간 위의 실함수가 두 번 연속미분가능하다는 말은 [[general-solution-of-the-wave-equation|파동방정식의 일반해]], 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다. 닫힌구간의 끝점에서 미분계수는 구간 안의 점만으로 만든 차분몫의 극한, 곧 한쪽 미분계수이다([[derivative|미분계수와 도함수]]).
$$
\begin{aligned}
E &= \{(x, t) : 0 \le x \le \ell,\ t \ge 0\}, \\
G &= \{(x, t) : 0 < x < \ell,\ t > 0\}
\end{aligned}
$$
로 둔다.

**줄의 해.** 함수 $u : E \to \mathbb{R}$가 **양 끝을 붙잡은 줄의 해**, 줄여서 **줄의 해**라는 것은 정확히 $u$가 $E$에서 연속이고 $G$에서 파동방정식의 해이며 모든 $t \ge 0$에서 $u(0, t) = u(\ell, t) = 0$일 때이다. $f, g : [0, \ell] \to \mathbb{R}$가 연속함수일 때, 줄의 해 $u$의 **처음 모양**이 $f$이고 **처음 속도**가 $g$라는 것은 정확히 $0 \le x \le \ell$인 모든 $x$에서 $u(x, 0) = f(x)$이고 $0 < x < \ell$인 모든 $x$에서
$$
\lim_{t \to 0^+}\partial_2 u(x, t) = g(x)
$$
일 때이다.

**홀인 주기적 연장.** $\varphi : [0, \ell] \to \mathbb{R}$가 $\varphi(0) = \varphi(\ell) = 0$을 만족하면, $[0, \ell]$에서 $\varphi$와 같고 모든 실수 $x$에서
$$
\begin{aligned}
\widetilde{\varphi}(-x) &= -\widetilde{\varphi}(x), \\
\widetilde{\varphi}(x + 2\ell) &= \widetilde{\varphi}(x)
\end{aligned}
$$
인 함수 $\widetilde{\varphi} : \mathbb{R} \to \mathbb{R}$가 정확히 하나 있다. 이것을 $\varphi$의 **홀인 $2\ell$-주기 연장**이라 한다. $\ell = \pi$이면 [[even-and-odd-functions|짝함수와 홀함수]]의 (6)의 홀인 주기적 연장과 같다(값을 실수로 본 것이다).

다음이 성립한다.

1. (**해를 평면 전체로 넓히기**) $u$가 줄의 해이면, $E$에서 $u$와 같고 모든 실수 $t$에서 $\widehat{u}(0, t) = \widehat{u}(\ell, t) = 0$인 $\mathbb{R}^2$에서의 파동방정식의 해 $\widehat{u}$가 정확히 하나 있다. 이 $\widehat{u}$는 모든 $(x, t)$에서
   $$
   \begin{aligned}
   \widehat{u}(-x, t) &= -\widehat{u}(x, t), \\
   \widehat{u}(x + 2\ell, t) &= \widehat{u}(x, t)
   \end{aligned}
   $$
   를 만족한다. 거꾸로 $\mathbb{R}^2$에서 파동방정식의 해이고 모든 $t \ge 0$에서 $x = 0$과 $x = \ell$의 값이 $0$인 함수를 $E$로 제한하면 줄의 해이다.
2. (연장의 매끄러움) $\varphi : [0, \ell] \to \mathbb{R}$이고 $\varphi(0) = \varphi(\ell) = 0$이라 하자.
   - (i) $\varphi$가 연속이면 $\widetilde{\varphi}$도 연속이다. $\varphi$가 연속미분가능하면 $\widetilde{\varphi}$도 연속미분가능하고, $\widetilde{\varphi}'$은 $-\ell \le x \le \ell$에서 값이 $\varphi'(|x|)$이다.
   - (ii) $\varphi$가 두 번 연속미분가능할 때, $\widetilde{\varphi}$가 두 번 연속미분가능한 것은 정확히 $\varphi''(0) = \varphi''(\ell) = 0$일 때이다. 이때 $\widetilde{\varphi}''$은 $\varphi''$의 홀인 $2\ell$-주기 연장이다.
3. (**처음 값이 만족해야 하는 조건**) $f, g : [0, \ell] \to \mathbb{R}$가 연속함수라 하자. 처음 모양이 $f$이고 처음 속도가 $g$인 줄의 해가 있는 것은 정확히 다음이 모두 성립할 때이다.
   - (가) $f$는 두 번 연속미분가능하고 $g$는 연속미분가능하다.
   - (나) $f(0) = f(\ell) = 0$이고 $g(0) = g(\ell) = 0$이다.
   - (다) $f''(0) = f''(\ell) = 0$이다.

   이때 그런 줄의 해 $u$는 하나뿐이고, (1)의 $\widehat{u}$는 $\widetilde{f}$, $\widetilde{g}$의 [[dalembert-formula|달랑베르 식]]이다. 곧 $\mathbb{R}^2$에서
   $$
   \begin{aligned}
   &\widehat{u}(x, t) \\
   &= \frac{\widetilde{f}(x + ct) + \widetilde{f}(x - ct)}{2} \\
   &\quad + \frac{1}{2c}\int_{x - ct}^{x + ct} \widetilde{g}(y)\,dy
   \end{aligned}
   $$
   이다.
4. (시간의 주기) (1)의 $\widehat{u}$는 모든 $(x, t)$에서
   $$
   \begin{aligned}
   \widehat{u}\bigl(x, t + \tfrac{2\ell}{c}\bigr) &= \widehat{u}(x, t), \\
   \widehat{u}\bigl(x, t + \tfrac{\ell}{c}\bigr) &= -\widehat{u}(\ell - x, t)
   \end{aligned}
   $$
   를 만족한다.
5. (에너지) 줄의 해 $u$는 [[energy-of-the-wave-equation|파동방정식의 에너지와 해의 유일성]]의 뜻으로 $E$까지 연속미분가능한 해($\kappa = 0$, $h = 0$, $T = \{t : t \ge 0\}$)이다. 처음 모양이 $f$이고 처음 속도가 $g$이면 그 에너지는 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   \mathfrak{E}(t) &= \frac{1}{2}\int_0^\ell \bigl(g(x)^2 \\
   &\qquad + c^2f'(x)^2\bigr)\,dx
   \end{aligned}
   $$
   이다.
6. (한끝만 붙잡은 반직선) $J = \{x : x \ge 0\}$이고 $f, g : J \to \mathbb{R}$가 연속함수라 하자. $x \ge 0$, $t \ge 0$인 곳에서 연속이고 $x > 0$, $t > 0$인 곳에서 파동방정식의 해이며, 모든 $t \ge 0$에서 $u(0, t) = 0$, 모든 $x \ge 0$에서 $u(x, 0) = f(x)$, 모든 $x > 0$에서 $\lim_{t \to 0^+}\partial_2 u(x, t) = g(x)$인 함수 $u$가 있는 것은 정확히 $f$가 두 번, $g$가 한 번 연속미분가능하고 $f(0) = g(0) = f''(0) = 0$일 때이다. 이때 $u$는 하나뿐이고, $f$와 $g$를 $\mathbb{R}$ 위의 홀함수로 넓힌 것의 달랑베르 식의 제한이다. $0 \le x < ct$이면
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \frac{f(ct + x) - f(ct - x)}{2} \\
   &\quad + \frac{1}{2c}\int_{ct - x}^{ct + x} g(y)\,dy
   \end{aligned}
   $$
   이고, $ct \le x$이면 $u(x, t)$는 $f$와 $g$의 달랑베르 식의 값이다.
:::

:::english
$c$ and $\ell$ are positive real numbers, $E = \{(x, t) : 0 \le x \le \ell,\ t \ge 0\}$ and $G = \{(x, t) : 0 < x < \ell,\ t > 0\}$. At the end points of a closed interval derivatives are one-sided.

**Solutions for the string.** A function $u : E \to \mathbb{R}$ is a **solution for the string with fixed ends** if $u$ is continuous on $E$, a solution of the wave equation $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$ on $G$, and $u(0, t) = u(\ell, t) = 0$ for all $t \ge 0$. For continuous $f, g : [0, \ell] \to \mathbb{R}$, it has **initial shape** $f$ and **initial velocity** $g$ if $u(x, 0) = f(x)$ for $0 \le x \le \ell$ and $\lim_{t \to 0^+}\partial_2 u(x, t) = g(x)$ for $0 < x < \ell$.

**Odd periodic extension.** If $\varphi : [0, \ell] \to \mathbb{R}$ and $\varphi(0) = \varphi(\ell) = 0$, there is exactly one function $\widetilde{\varphi} : \mathbb{R} \to \mathbb{R}$ equal to $\varphi$ on $[0, \ell]$ with $\widetilde{\varphi}(-x) = -\widetilde{\varphi}(x)$ and $\widetilde{\varphi}(x + 2\ell) = \widetilde{\varphi}(x)$ for all real $x$. It is called the **odd $2\ell$-periodic extension** of $\varphi$. For $\ell = \pi$ it is the odd periodic extension used for Fourier series, with values regarded as real numbers.

1. (**Extending to the whole plane**) If $u$ is a solution for the string, there is exactly one solution $\widehat{u}$ of the wave equation on $\mathbb{R}^2$ that equals $u$ on $E$ and satisfies $\widehat{u}(0, t) = \widehat{u}(\ell, t) = 0$ for all real $t$. It satisfies $\widehat{u}(-x, t) = -\widehat{u}(x, t)$ and $\widehat{u}(x + 2\ell, t) = \widehat{u}(x, t)$ for all $(x, t)$. Conversely, a solution on $\mathbb{R}^2$ whose values at $x = 0$ and $x = \ell$ are $0$ for all $t \ge 0$ restricts to a solution for the string on $E$.
2. (Smoothness of the extension) Let $\varphi : [0, \ell] \to \mathbb{R}$ with $\varphi(0) = \varphi(\ell) = 0$. (i) If $\varphi$ is continuous, so is $\widetilde{\varphi}$. If $\varphi$ is continuously differentiable, so is $\widetilde{\varphi}$, and $\widetilde{\varphi}'(x) = \varphi'(|x|)$ for $-\ell \le x \le \ell$. (ii) If $\varphi$ is twice continuously differentiable, then $\widetilde{\varphi}$ is twice continuously differentiable if and only if $\varphi''(0) = \varphi''(\ell) = 0$. In that case $\widetilde{\varphi}''$ is the odd $2\ell$-periodic extension of $\varphi''$.
3. (**Conditions on the initial data**) Let $f, g : [0, \ell] \to \mathbb{R}$ be continuous. A solution for the string with initial shape $f$ and initial velocity $g$ exists if and only if all of the following hold: (a) $f$ is twice continuously differentiable and $g$ is continuously differentiable; (b) $f(0) = f(\ell) = 0$ and $g(0) = g(\ell) = 0$; (c) $f''(0) = f''(\ell) = 0$. In that case the solution $u$ is unique, and the $\widehat{u}$ of (1) is the d'Alembert expression of $\widetilde{f}$ and $\widetilde{g}$: $\widehat{u}(x, t) = \frac{1}{2}\bigl(\widetilde{f}(x + ct) + \widetilde{f}(x - ct)\bigr) + \frac{1}{2c}\int_{x - ct}^{x + ct} \widetilde{g}(y)\,dy$.
4. (Period in time) The $\widehat{u}$ of (1) satisfies $\widehat{u}(x, t + 2\ell/c) = \widehat{u}(x, t)$ and $\widehat{u}(x, t + \ell/c) = -\widehat{u}(\ell - x, t)$ for all $(x, t)$.
5. (Energy) A solution for the string is a solution that is continuously differentiable up to $E$ in the sense of the item on the energy (with $\kappa = 0$, $h = 0$, $T = \{t : t \ge 0\}$). If its initial shape is $f$ and its initial velocity is $g$, its energy is $\frac{1}{2}\int_0^\ell \bigl(g(x)^2 + c^2f'(x)^2\bigr)\,dx$ for every $t \ge 0$.
6. (A half-line with its end fixed) Let $J = \{x : x \ge 0\}$ and let $f, g : J \to \mathbb{R}$ be continuous. A function $u$ that is continuous where $x \ge 0$, $t \ge 0$, solves the wave equation where $x > 0$, $t > 0$, and satisfies $u(0, t) = 0$ for $t \ge 0$, $u(x, 0) = f(x)$ for $x \ge 0$, $\lim_{t \to 0^+}\partial_2 u(x, t) = g(x)$ for $x > 0$, exists if and only if $f$ is twice and $g$ is once continuously differentiable and $f(0) = g(0) = f''(0) = 0$. It is then unique, and it is the restriction of the d'Alembert expression of the odd extensions of $f$ and $g$ to $\mathbb{R}$. If $0 \le x < ct$, then $u(x, t) = \frac{1}{2}\bigl(f(ct + x) - f(ct - x)\bigr) + \frac{1}{2c}\int_{ct - x}^{ct + x} g(y)\,dy$; if $ct \le x$, then $u(x, t)$ is the value of the d'Alembert expression of $f$ and $g$.
:::

## 직관

줄의 끝을 붙잡고 있으면 끝으로 온 파동은 뒤집혀 돌아옵니다. 이것을 끝이 없는 줄로 흉내 낼 수 있습니다. 끝 너머에 거꾸로 뒤집은 거울상을 그려 두면, 이쪽의 파동이 끝에 닿는 순간 저쪽의 뒤집힌 파동도 닿아 둘이 지워집니다. 두 끝에서 이렇게 하면 거울상의 거울상까지 필요하고, 모두 그리면 $2\ell$마다 되풀이되는 홀함수가 됩니다.

(3)의 조건은 끝점이 두 가지 일을 함께 겪기 때문에 나옵니다. 끝점은 처음부터 움직이지 않으므로 속도도 가속도도 $0$입니다. 그런데 처음 순간의 속도는 $g$이고, 방정식에 따르면 가속도는 $c^2f''$입니다. 그래서 끝에서 $g = 0$이고 $f'' = 0$이어야 합니다. $f(0) = f(\ell) = 0$만 맞추고 $f''$을 잊으면, 어긋난 자리에서 생긴 흠이 속도 $c$로 줄 안으로 들어옵니다.

(4)는 파동이 줄을 한 번 가로지르는 데 걸리는 시간 $\ell/c$마다 줄의 모양이 좌우와 위아래가 함께 뒤집히고, 왕복하면 처음으로 돌아온다는 말입니다. (6)에서 $x < ct$인 식의 $-f(ct - x)$가 끝에서 뒤집혀 돌아온 파동입니다.

## 증명

:::idea
$G$에서 해는 $F(x + ct) + H(x - ct)$ 꼴입니다. 두 끝의 조건은 $H$를 $F$로 적는 식 두 개를 줍니다. 둘을 합치면 $F$가 $2\ell$-주기가 되어 실수 전체로 넓혀지고, $\widehat{u}(x, t) = F(ct + x) - F(ct - x)$ 꼴이 나옵니다.
:::

:::hint
$x \to 0^+$으로 보내면 $s > 0$에서 $H(-s) = -F(s)$이고, $x \to \ell^-$로 보내면 $s > 0$에서 $F(\ell + s) = -H(\ell - s)$입니다.
:::

:::hint
$\widehat{u}(0, t) = 0$이 모든 $t$에서 성립하면 $t$로 두 번 편미분한 것도 $0$입니다. 방정식으로 그것을 $x$의 편미분으로 바꿉니다.
:::

:::proof
**홀인 $2\ell$-주기 연장.** $-\ell \le x < \ell$에서 $0 \le x$이면 $\psi(x) = \varphi(x)$, $x < 0$이면 $\psi(x) = -\varphi(-x)$로 둔다. 이 $\psi$의 $2\ell$-주기적 연장([[periodic-function|주기함수]]의 (4)의 (ii))을 $\widetilde{\varphi}$라 하자. $\widetilde{\varphi}(\ell) = \psi(-\ell) = -\varphi(\ell) = 0 = \varphi(\ell)$이므로 $[0, \ell]$에서 $\varphi$와 같다. $-\ell < x < \ell$이면 $\widetilde{\varphi}(-x) = -\widetilde{\varphi}(x)$이고($x = 0$이면 $\varphi(0) = 0$이다), $x = -\ell$이면 양쪽이 $0$이다. 주기로 옮기면 모든 $x$에서 성립한다. 조건을 만족하는 함수의 값은 $[-\ell, \ell)$에서 정해지고, 주기로 모든 곳에서 정해지므로 하나뿐이다. $\widetilde{\varphi}$가 홀이고 $2\ell$-주기이므로
$$
\widetilde{\varphi}(2\ell - x) = -\widetilde{\varphi}(x) \qquad (\ast)
$$
이다. $\ell = \pi$이면 같은 두 조건으로 정해진 함수이므로 뒷문장이 성립한다.

**1의 증명.** $G$는 공집합이 아닌 볼록인 열린집합이고 $\{x + ct : (x, t) \in G\} = \{r : 0 < r\}$, $\{x - ct : (x, t) \in G\} = \{r : r < \ell\}$이다. [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (2)에 의해, 이 두 구간 위의 두 번 연속미분가능한 $F$와 $H$가 있어 $G$에서 $u(x, t) = F(x + ct) + H(x - ct)$이다. $t > 0$을 고정하고 $x \to 0^+$, $x \to \ell^-$로 보내면, $u$는 $E$에서 연속이고 $F$, $H$도 연속이므로
$$
\begin{aligned}
0 &= F(ct) + H(-ct), \\
0 &= F(\ell + ct) + H(\ell - ct)
\end{aligned}
$$
이다. $ct$는 모든 양수가 되므로 모든 $s > 0$에서
$$
\begin{aligned}
H(-s) &= -F(s), \\
F(\ell + s) &= -H(\ell - s)
\end{aligned} \qquad (\dagger)
$$
이다. $s > \ell$이면 $H(\ell - s) = H(-(s - \ell)) = -F(s - \ell)$이므로 $F(s + \ell) = F(s - \ell)$이다. 곧 모든 $r > 0$에서 $F(r + 2\ell) = F(r)$이다.

실수 $r$에 대하여 $r + 2\ell k > 0$인 자연수 $k$를 잡아 $\widehat{F}(r) = F(r + 2\ell k)$로 둔다. 방금 본 것에 의해 이 값은 $k$를 어떻게 잡든 같다. $\widehat{F} : \mathbb{R} \to \mathbb{R}$는 $2\ell$-주기이고 $r > 0$에서 $F$와 같다. 실수 $r_0$ 가까이에서는 하나의 $k$를 쓸 수 있으므로 $\widehat{F}$는 두 번 연속미분가능하다. 또 $r < \ell$인 모든 $r$에서
$$
H(r) = -\widehat{F}(-r)
$$
이다. $r < 0$이면 $(\dagger)$의 첫 식이다. $0 \le r < \ell$이면 $s = \ell - r > 0$으로 둔 둘째 식에서 $H(r) = -F(2\ell - r) = -\widehat{F}(-r)$이다. 이제 $\mathbb{R}^2$에서
$$
\begin{aligned}
\widehat{u}(x, t) &= \widehat{F}(ct + x) \\
&\quad - \widehat{F}(ct - x)
\end{aligned} \qquad (\ddagger)
$$
로 둔다. $r$에서의 값이 $-\widehat{F}(-r)$인 함수도 두 번 연속미분가능하므로 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (1)에 의해 $\widehat{u}$는 해이다. $G$에서 $\widehat{u} = u$이고, $E$의 점마다 $G$의 점이 얼마든지 가까이 있으며 두 함수가 $E$에서 연속이므로 $E$에서 $\widehat{u} = u$이다. $(\ddagger)$에서 $\widehat{u}(-x, t) = -\widehat{u}(x, t)$, $\widehat{u}(0, t) = 0$이고, $\widehat{F}$가 $2\ell$-주기이므로 $\widehat{u}(x + 2\ell, t) = \widehat{u}(x, t)$, $\widehat{u}(\ell, t) = \widehat{F}(ct + \ell) - \widehat{F}(ct - \ell) = 0$이다.

그런 $\widehat{u}$가 둘 있다고 하고 그 차를 $w$라 하자. $w$는 $\mathbb{R}^2$의 해이고([[partial-differential-equation|편미분방정식과 고전적 해]]의 (3)) $E$에서 $0$이며 모든 실수 $t$에서 $w(0, t) = w(\ell, t) = 0$이다. [[dalembert-formula|달랑베르 공식]]의 (1)의 (iii)에 의해 $w$는 자기 처음 값의 달랑베르 식이므로 같은 항목의 (4)의 (i)을 $a = 0$과 $a = \ell$에 쓸 수 있고, $w(-x, t) = -w(x, t)$와 $w(2\ell - x, t) = -w(x, t)$를 얻는다. 첫 식에 의해 $t \ge 0$, $-\ell \le x \le \ell$에서 $w = 0$이고, 두 식을 이으면 $w(x + 2\ell, t) = w(x, t)$이므로 $t \ge 0$인 모든 곳에서 $w = 0$이다. 따라서 모든 $x$에서 $w(x, 0) = 0$이고 $\partial_2 w(x, 0) = 0$이므로 $w = 0$이다. 거꾸로인 쪽은 정의에서 곧바로 나온다.

**2의 증명.** (i) $\varphi$가 연속이면 $\psi$는 $[-\ell, \ell)$에서 연속이고($0$에서는 $\varphi(0) = 0$이기 때문이다) $x \to \ell^-$일 때 $\psi(x) \to \varphi(\ell) = 0 = \psi(-\ell)$이므로 $\widetilde{\varphi}$는 연속이다. $\varphi$가 연속미분가능하다고 하자. $0 < x < \ell$에서 $\widetilde{\varphi}'(x) = \varphi'(x)$이고 $-\ell < x < 0$에서 $\widetilde{\varphi}'(x) = \varphi'(-x)$이다. $0 < s < \ell$이면
$$
\begin{aligned}
\frac{\widetilde{\varphi}(s) - \widetilde{\varphi}(0)}{s} &= \frac{\varphi(s)}{s}, \\
\frac{\widetilde{\varphi}(-s) - \widetilde{\varphi}(0)}{-s} &= \frac{\varphi(s)}{s}
\end{aligned}
$$
이고 $s \to 0^+$일 때 $\varphi'(0)$으로 간다. 그러므로 $\widetilde{\varphi}'(0) = \varphi'(0)$이다. $(\ast)$에 의해 $\widetilde{\varphi}(\ell + s) = -\varphi(\ell - s)$이므로
$$
\begin{aligned}
\frac{\widetilde{\varphi}(\ell + s) - \widetilde{\varphi}(\ell)}{s} &= \frac{\varphi(\ell - s)}{-s}, \\
\frac{\widetilde{\varphi}(\ell - s) - \widetilde{\varphi}(\ell)}{-s} &= \frac{\varphi(\ell - s)}{-s}
\end{aligned}
$$
이고, 둘 다 $\varphi'(\ell)$로 간다. 주기에 의해 $\widetilde{\varphi}$는 모든 점에서 미분가능하고 $-\ell \le x \le \ell$에서 $\widetilde{\varphi}'(x) = \varphi'(|x|)$이다. $\varphi'(|x|)$는 $[-\ell, \ell]$에서 연속이고 양 끝의 값이 같으므로, $2\ell$-주기인 $\widetilde{\varphi}'$은 연속이다.

(ii) $\widetilde{\varphi}'$은 $0 < x < \ell$에서 도함수가 $\varphi''(x)$, $-\ell < x < 0$에서 $-\varphi''(-x)$이다. $0$에서 $\widetilde{\varphi}'$의 차분몫은 오른쪽에서 $\frac{\varphi'(s) - \varphi'(0)}{s} \to \varphi''(0)$, 왼쪽에서 $\frac{\varphi'(s) - \varphi'(0)}{-s} \to -\varphi''(0)$이다. 따라서 $\widetilde{\varphi}'$이 $0$에서 미분가능한 것은 정확히 $\varphi''(0) = 0$일 때이고 그때 미분계수는 $0$이다. $\ell$에서는 $\widetilde{\varphi}'(\ell + s) = \widetilde{\varphi}'(s - \ell) = \varphi'(\ell - s)$이므로 오른쪽 차분몫의 극한이 $-\varphi''(\ell)$, 왼쪽이 $\varphi''(\ell)$이고, 같은 결론을 얻는다. 두 조건이 성립하면 $\widetilde{\varphi}''$은 $[0, \ell]$에서 $\varphi''$과 같고 홀이며 $2\ell$-주기이므로 $\varphi''$의 홀인 $2\ell$-주기 연장이고, (i)에 의해 연속이다.

**3의 증명.** (필요) $u$가 그런 줄의 해이고 $\widehat{u}$가 (1)의 것이라 하자. $f_0(x) = \widehat{u}(x, 0)$, $g_0(x) = \partial_2\widehat{u}(x, 0)$으로 두면 [[dalembert-formula|달랑베르 공식]]의 (1)의 (iii)에 의해 $f_0$은 두 번, $g_0$은 한 번 연속미분가능하고 $\widehat{u}$는 $f_0$, $g_0$의 달랑베르 식이다. $[0, \ell]$에서 $f = f_0$이다. $0 < x < \ell$이면 $\partial_2\widehat{u}$가 연속이므로 $g(x) = \lim_{t \to 0^+}\partial_2\widehat{u}(x, t) = g_0(x)$이고, $g$와 $g_0$이 $[0, \ell]$에서 연속이므로 $x = 0$, $\ell$에서도 $g = g_0$이다. 이것이 (가)이다.

$e$를 $0$이나 $\ell$이라 하자. 모든 실수 $t$에서 $\widehat{u}(e, t) = 0$이다. $t = 0$으로 두면 $f(e) = 0$이다. $t$로 한 번 편미분하면 모든 $t$에서 $\partial_2\widehat{u}(e, t) = 0$이고, $t = 0$으로 두면 $g(e) = 0$이다. 한 번 더 편미분하면 $\partial_2\partial_2\widehat{u}(e, t) = 0$이고 $\widehat{u}$는 $(e, 0)$에서도 방정식을 만족하므로
$$
\begin{aligned}
0 &= \partial_2\partial_2\widehat{u}(e, 0) \\
&= c^2\,\partial_1\partial_1\widehat{u}(e, 0) \\
&= c^2f_0''(e) = c^2f''(e)
\end{aligned}
$$
이다. $c > 0$이므로 $f''(e) = 0$이다. 이것이 (나)와 (다)이다. (1)에 의해 $f_0$은 홀이고 $2\ell$-주기이며, $\widehat{u}(-x, t) = -\widehat{u}(x, t)$와 $\widehat{u}(x + 2\ell, t) = \widehat{u}(x, t)$를 $t$로 편미분하면 $g_0$도 그렇다. 따라서 $f_0 = \widetilde{f}$, $g_0 = \widetilde{g}$이고 $\widehat{u}$는 $\widetilde{f}$, $\widetilde{g}$의 달랑베르 식이다. 이로써 $u$는 $f$와 $g$로 정해지므로 하나뿐이다.

(충분) (가)–(다)가 성립하면 (2)에 의해 $\widetilde{f}$는 두 번, $\widetilde{g}$는 한 번 연속미분가능하다. 그 달랑베르 식 $U$는 $\mathbb{R}^2$의 해이고 $U(x, 0) = \widetilde{f}(x)$, $\partial_2 U(x, 0) = \widetilde{g}(x)$이다. $\widetilde{f}$와 $\widetilde{g}$는 홀이고 $(\ast)$를 만족하므로 [[dalembert-formula|달랑베르 공식]]의 (4)의 (i)을 $a = 0$과 $a = \ell$에 쓰면 모든 $t$에서 $U(0, t) = U(\ell, t) = 0$이다. $U$를 $E$로 제한하면 처음 모양이 $f$이고 처음 속도가 $g$인 줄의 해이다.

**4의 증명.** $(\ddagger)$에서 $\widehat{F}$가 $2\ell$-주기이므로 첫 식이 나온다. 또
$$
\begin{aligned}
&\widehat{u}\bigl(x, t + \tfrac{\ell}{c}\bigr) \\
&= \widehat{F}(ct + \ell + x) \\
&\quad - \widehat{F}(ct + \ell - x) \\
&= \widehat{F}(ct - (\ell - x)) \\
&\quad - \widehat{F}(ct + (\ell - x)) \\
&= -\widehat{u}(\ell - x, t)
\end{aligned}
$$
이다.

**5의 증명.** $\widehat{u}$는 $\mathbb{R}^2$에서 연속미분가능하고 $G$에서 해이므로 [[energy-of-the-wave-equation|파동방정식의 에너지와 해의 유일성]]의 (1)의 (ii)에 의해 $u$는 $E$까지 연속미분가능한 해이고, 그 기울기와 속도는 $\partial_1\widehat{u}$와 $\partial_2\widehat{u}$의 제한이다. 양 끝에서 값이 늘 $0$이므로 같은 항목의 (3)에 의해 에너지는 상수이다. $t = 0$에서 기울기는 $f'(x)$이고, 속도는 (3)의 증명에서 본 대로 $g(x)$이다.

**6의 증명.** $u$가 그런 함수라 하자. $x > 0$, $t > 0$인 곳은 볼록인 열린집합이고 $x + ct$는 모든 양수, $x - ct$는 모든 실수가 된다. 두 번 연속미분가능한 $F : \{r : 0 < r\} \to \mathbb{R}$와 $H : \mathbb{R} \to \mathbb{R}$로 $u(x, t) = F(x + ct) + H(x - ct)$이고, $x \to 0^+$으로 보내면 모든 $s > 0$에서 $F(s) = -H(-s)$이다. 실수 $r$에서 $\widehat{F}(r) = -H(-r)$로 두면 $\widehat{F}$는 $\mathbb{R}$에서 두 번 연속미분가능하고 $r > 0$에서 $F$와 같다. $(\ddagger)$로 정한 $\widehat{u}$는 $\mathbb{R}^2$의 해이고, $x > 0$, $t > 0$인 곳에서, 따라서 연속에 의해 $x \ge 0$, $t \ge 0$인 곳에서 $u$와 같으며, $\widehat{u}(-x, t) = -\widehat{u}(x, t)$이다. (3)의 필요 쪽 증명을 $e = 0$에 쓰면 $f$와 $g$의 매끄러움과 $f(0) = g(0) = f''(0) = 0$을 얻고, $\widehat{u}$는 $f$와 $g$를 홀함수로 넓힌 것의 달랑베르 식이다. 그러므로 $u$는 하나뿐이다.

거꾸로 $f$와 $g$가 조건을 만족하면 홀함수로 넓힌 $f_1$과 $g_1$은 각각 두 번, 한 번 연속미분가능하다. (2)의 증명에서 $0$에 관한 부분이 그 까닭이다. 그 달랑베르 식은 [[dalembert-formula|달랑베르 공식]]의 (4)의 (i)($a = 0$)에 의해 $x = 0$에서 $0$이므로, 제한하면 조건을 만족한다.

$0 \le x < ct$이면 $f_1(x - ct) = -f(ct - x)$이다. $g_1$은 홀함수이므로 $\int_{-(ct - x)}^{ct - x} g_1 = 0$이고([[even-and-odd-functions|짝함수와 홀함수]]의 (3)), $x - ct = -(ct - x)$이므로 $\int_{x - ct}^{x + ct} g_1 = \int_{ct - x}^{ct + x} g$이다. 이것을 달랑베르 식에 넣는다. $ct \le x$이면 $x - ct$와 $x + ct$ 사이가 모두 $J$에 들므로 $f_1$, $g_1$을 $f$, $g$로 바꿔 쓸 수 있다.
:::

## 예시와 반례

:::example[반직선에서 뒤집혀 돌아오는 파동]
$1 \le x \le 2$에서 $f(x) = (x - 1)^3(2 - x)^3$이고 다른 $x \ge 0$에서 $f(x) = 0$이라 합시다. $f$는 두 번 연속미분가능하고 $0$ 가까이에서 $0$이므로 $g = 0$과 함께 (6)의 조건을 만족합니다. $ct > 2$이면 $f(x + ct) = 0$이고, $0 \le x < ct$에서
$$
u(x, t) = -\tfrac{1}{2}f(ct - x)
$$
입니다. 이 값이 $0$이 아닌 곳은 $ct - 2 < x < ct - 1$이고 거기서 음수입니다. 처음에 위로 솟아 있던 모양이 절반 높이로 아래를 향한 채 오른쪽으로 갑니다. $x \ge ct$에서는 $\frac{1}{2}f(x - ct)$이므로, 처음에 오른쪽으로 떠난 절반은 뒤집히지 않고 그 앞에서 가고 있습니다.
:::

:::example[길이가 ℓ 인 줄의 물결 하나]
$k$가 자연수이고 $f(x) = \sin\frac{k\pi x}{\ell}$, $g = 0$이라 합시다. $f$와 $f''$은 양 끝에서 $0$입니다. $\widetilde{f}$는 같은 식 $\sin\frac{k\pi x}{\ell}$로 주어진 함수이므로 줄의 해는
$$
\begin{aligned}
u(x, t) &= \tfrac{1}{2}\sin\tfrac{k\pi(x + ct)}{\ell} \\
&\quad + \tfrac{1}{2}\sin\tfrac{k\pi(x - ct)}{\ell} \\
&= \cos\tfrac{k\pi ct}{\ell}\,\sin\tfrac{k\pi x}{\ell}
\end{aligned}
$$
입니다. 양쪽으로 가는 두 물결을 더하니 제자리에서 위아래로 움직이는 물결이 되었습니다. 이 해는 시간 $\frac{2\ell}{kc}$마다 되풀이되고, 그 $k$배가 (4)의 $\frac{2\ell}{c}$입니다.
:::

:::counterexample[끝까지 똑같이 1 인 처음 속도]
반직선에서 $f = 0$, $g = 1$로 두면 $g(0) = 0$이 깨집니다. (6)의 식을 그대로 써 보면
$$
\begin{aligned}
u(x, t) &= \tfrac{x}{c} \qquad (0 \le x < ct), \\
u(x, t) &= t \qquad (ct \le x)
\end{aligned}
$$
가 나옵니다. 이 함수는 연속이고 $u(0, t) = 0$이며, $x < ct$인 곳과 $x > ct$인 곳에서 각각 파동방정식을 만족합니다. 그러나 $t > 0$을 고정하면 $x = ct$의 왼쪽에서 기울기가 $\frac{1}{c}$, 오른쪽에서 $0$이므로 $\partial_1 u(ct, t)$가 없습니다. 움직이지 않는 끝과 움직이는 줄 사이의 어긋남이 꺾인 자리로 남아 속도 $c$로 퍼져 갑니다. (6)에 의하면 조건을 모두 만족하는 다른 함수도 없습니다.
:::

## 확인 질문

:::check[g = 0 이고 f(ℓ − x) = f(x) 이면 시각 ℓ/c 와 ℓ/(2c) 에 줄은 어떤 모양인가?]
(4)에서 $t = 0$으로 두면 $u(x, \frac{\ell}{c}) = -f(\ell - x) = -f(x)$입니다. 처음 모양을 위아래로 뒤집은 것입니다.

$g = 0$이면 달랑베르 식에서 $\widehat{u}(x, -t) = \widehat{u}(x, t)$입니다. $f$가 좌우 대칭이면 $u(\ell - x, t)$도 처음 모양이 $f$이고 처음 속도가 $0$인 줄의 해이므로, 해가 하나뿐이라는 것에서 $u(\ell - x, t) = u(x, t)$입니다. (4)에서 $t = -\frac{\ell}{2c}$로 두면
$$
\begin{aligned}
u\bigl(x, \tfrac{\ell}{2c}\bigr) &= -\widehat{u}\bigl(\ell - x, -\tfrac{\ell}{2c}\bigr) \\
&= -u\bigl(x, \tfrac{\ell}{2c}\bigr)
\end{aligned}
$$
이므로 값이 모두 $0$입니다. 그 순간 줄은 편평하지만 멈춘 것은 아닙니다. $f$가 영함수가 아니면 (5)의 에너지가 양수로 남아 있고, 그것은 모두 속도에서 나옵니다.
:::

:::check[반직선의 끝에서 값 대신 기울기가 0 이라고 하면 처음 값의 조건은 어떻게 바뀌는가?]
$\mathbb{R}^2$의 해 $\widehat{u}$가 모든 $t$에서 $\partial_1\widehat{u}(0, t) = 0$을 만족하면 [[dalembert-formula|달랑베르 공식]]의 (4)의 (ii)에 의해 처음 값은 짝함수입니다. 두 번 연속미분가능한 짝함수의 도함수는 $0$에서 $0$이므로 $f'(0) = 0$이고, 같은 까닭으로 $g'(0) = 0$입니다. 거꾸로 이 두 조건이 있으면 짝함수로 넓힌 $f$는 두 번, $g$는 한 번 연속미분가능합니다. $f(0)$, $g(0)$, $f''(0)$에는 조건이 없습니다.
:::
