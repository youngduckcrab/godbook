---
title: 한 상(相) 스테판 문제의 닮음해
title_en: The Similarity Solution of the One-Phase Stefan Problem
aliases: [스테판 문제, 노이만 해, 자유경계 문제, 움직이는 경계, 스테판 조건, 스테판 수, Stefan problem, Neumann solution, free boundary problem, moving boundary problem, Stefan condition, Stefan number]
kind: theorem
field: partial-differential-equations
msc: ["35R35", "80A22", "35K05"]
level: grad
summary: 얼음이 어는 문제처럼 영역의 끝 s(t) 도 구해야 하는 열방정식의 문제이다. 경계가 나아가는 빠르기가 그곳의 열류에 비례한다는 조건 아래, √t 에 비례하는 경계를 가진 닮음해가 정확히 하나 있고 비례상수는 초월방정식의 하나뿐인 양의 해이다.
requires: [similarity-method-for-the-heat-equation, error-function-and-step-data, heat-equation-in-n-variables, heat-conduction-model, intermediate-value-theorem, derivative-and-monotonicity, derivative-rules, derivative, chain-rule, exponential-function, square-root-exists, limit-laws-at-infinity, continuous-map]
proof: full
sources:
  - ref: font-one-phase-stefan-problem
    loc: "2절, 식 (2)–(5) (p.3); 2.1절, 식 (6a)–(6e) (pp.3–4); 2.2절 Neumann solution, 식 (7), (8) (p.4); 3절, 식 (9), (10) (p.5)"
    checked: original
    note: "출처는 물질이 어는 문제를 세우고, 전도율이 상수인 경우의 닮음해 T = −1 + erf(x/(2√t))/erf(λ), s = 2λ√t 와 λ 의 방정식 β√π λ erf(λ)e^{λ²} = 1 을 적는다. 이 항목의 u 는 −T, ℓ₀ 는 λ, B 는 1/β 이다. 출처는 잠열을 현열로 나눈 β 를 스테판 수라 부르고, 이 항목의 B 는 그 역수이다. 3절의 β 가 클 때의 전개에서 첫 항 −1 + x/s 는 온도를 x 의 일차함수로 둔 것이고, 예시 '온도를 직선으로 어림하면 얻는 답'과 같은 발상이다. 해가 하나뿐이라는 (1)의 주장, 어림 (2)와 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\operatorname{erf}$는 [[error-function-and-step-data|오차함수와 계단 자료]]의 것이고, 열방정식의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 $n = 1$인 경우의 것이다. 양수 $B$를 정한다.

**한 상 스테판 문제.** 두 함수 $s$, $u$를 함께 찾는다. $s : (0, \infty) \to (0, \infty)$는 연속미분가능하고, $u$는 $t > 0$, $0 \le x \le s(t)$인 점 $(x, t)$ 전체에서 정해진 연속함수이며, 다음이 성립한다.

- (가) $t > 0$, $0 < x < s(t)$인 점 전체에서 $u$는 열방정식의 해이다.
- (나) 모든 $t > 0$에서 $u(0, t) = 1$이고 $u(s(t), t) = 0$이다.
- (다) (**스테판 조건**) 모든 $t > 0$에서, $x$의 함수 $u(x, t)$의 $x = s(t)$에서의 왼쪽 미분계수 $\partial_1u(s(t), t)$가 있고
  $$
  s'(t) = -B\,\partial_1u(s(t), t)
  $$
  이다.

$s(t)$를 **자유경계**(free boundary), $B$를 **스테판 수**(Stefan number)라 한다. $\ell_0 > 0$과 함수 $\varphi : [0, 2\ell_0] \to \mathbb{R}$가 있어 $s(t) = 2\ell_0\sqrt{t}$이고 $u(x, t) = \varphi(x/\sqrt{t})$인 해를 이 문제의 **닮음해**라 한다.

다음이 성립한다.

1. (**닮음해는 정확히 하나이다**) 방정식
   $$
   \sqrt{\pi}\,\ell_0\,e^{\ell_0^2}\operatorname{erf}\ell_0 = B
   $$
   를 만족하는 양수 $\ell_0$이 정확히 하나 있다. 이 $\ell_0$으로 정한
   $$
   \begin{aligned}
   s(t) &= 2\ell_0\sqrt{t}, \\
   u(x, t) &= 1 - \frac{\operatorname{erf}\bigl(x/(2\sqrt{t})\bigr)}{\operatorname{erf}\ell_0}
   \end{aligned}
   $$
   는 한 상 스테판 문제의 닮음해이고, 닮음해는 이것뿐이다.
2. (**작은 스테판 수**) (1)의 $\ell_0$은
   $$
   \sqrt{\frac{B}{2}}\,e^{-B/4} \le \ell_0 \le \sqrt{\frac{B}{2}}
   $$
   를 만족한다. 따라서 $B \to 0+$이면 $\ell_0/\sqrt{B/2} \to 1$이다. $\ell_0$은 $B$에 대해 순증가이고 $B \to \infty$이면 한없이 커진다.
:::

:::english
Here $\operatorname{erf}$ is the error function of its entry, and solutions of the heat equation are those of the case $n = 1$ of the entry on the heat equation in $n$ space variables. Fix a positive number $B$.

**The one-phase Stefan problem.** We look for two functions $s$ and $u$ together. The function $s : (0, \infty) \to (0, \infty)$ is continuously differentiable, $u$ is a continuous function defined at all points $(x, t)$ with $t > 0$ and $0 \le x \le s(t)$, and the following hold.

- (a) $u$ solves the heat equation on the set of points with $t > 0$ and $0 < x < s(t)$.
- (b) $u(0, t) = 1$ and $u(s(t), t) = 0$ for all $t > 0$.
- (c) (The Stefan condition) For all $t > 0$ the left derivative $\partial_1u(s(t), t)$ of $u(x, t)$ as a function of $x$ at $x = s(t)$ exists, and $s'(t) = -B\,\partial_1u(s(t), t)$.

We call $s(t)$ the **free boundary** and $B$ the **Stefan number**. A solution with $s(t) = 2\ell_0\sqrt{t}$ and $u(x, t) = \varphi(x/\sqrt{t})$ for some $\ell_0 > 0$ and some function $\varphi : [0, 2\ell_0] \to \mathbb{R}$ is called a **similarity solution** of this problem.

The following hold.

1. (There is exactly one similarity solution) There is exactly one positive $\ell_0$ with $\sqrt{\pi}\,\ell_0\,e^{\ell_0^2}\operatorname{erf}\ell_0 = B$. With this $\ell_0$, the functions $s(t) = 2\ell_0\sqrt{t}$ and $u(x, t) = 1 - \frac{\operatorname{erf}(x/(2\sqrt{t}))}{\operatorname{erf}\ell_0}$ form a similarity solution of the one-phase Stefan problem, and it is the only similarity solution.
2. (Small Stefan numbers) The number $\ell_0$ of (1) satisfies $\sqrt{\frac{B}{2}}\,e^{-B/4} \le \ell_0 \le \sqrt{\frac{B}{2}}$. Hence $\ell_0/\sqrt{B/2} \to 1$ as $B \to 0+$. Moreover $\ell_0$ is strictly increasing in $B$ and grows without bound as $B \to \infty$.
:::

## 직관

호수의 윗면이 얼어붙는 것을 생각합시다. 물은 어디나 $0$도이고 얼음의 윗면은 그보다 차갑습니다. 물이 얼면서 내놓는 열은 얼음을 지나 위로 빠져나가야 하므로, 얼음이 두꺼워지는 빠르기는 아랫면에서 빠져나가는 열류에 비례합니다. 이것이 스테판 조건입니다. 온도가 변하는 것은 얼음뿐이므로 한 상의 문제라 합니다.

숨은 어려움은 영역 $0 < x < s(t)$를 미리 알 수 없다는 데 있습니다. $u$를 알려면 $s$가, $s$를 알려면 $u$가 필요합니다. 그래서 방정식은 선형인데 문제는 선형이 아닙니다. 두 해를 더한 것은 해가 아닙니다.

그래도 이 문제에는 길이의 잣대가 없습니다. 공간을 $\lambda$배, 시간을 $\lambda^2$배 하면 경계 온도와 스테판 조건이 모두 그대로입니다. 그래서 경계는 $\sqrt{t}$에 비례하리라 짐작하고, 비례상수만 구하면 됩니다.

$B$는 물질의 온도를 바꾸는 데 드는 열과 얼거나 녹이는 데 드는 열의 비입니다. 확산계수를 $1$로 맞춘 단위에서, 온도 차가 $\Delta T$이고 비열이 $c_0$, 단위 질량을 얼리는 데 드는 열이 $L_0$이면 $B = c_0\,\Delta T/L_0$입니다. 겨울 호수의 얼음에서는 이 수가 작고, 그래서 경계는 온도가 퍼지는 것보다 훨씬 느리게 움직입니다.

:::figure{name="stefan-problem-with-one-phase" alt="위는 B가 1, t가 1일 때 x가 0에서 s(t)까지인 구간의 온도 곡선과 오른쪽 끝에서의 접선. 아래는 시각에 따른 경계 s(t)의 곡선이고, 그 오른쪽에 직선 온도로 어림한 경계가 점선으로 있다."}
(1)의 닮음해입니다. 경계의 빠르기 $s'(t)$는 경계에서의 접선의 기울기에 $-B$를 곱한 것입니다. 시각 $t$를 네 배로 하면 $s(t)$는 두 배가 됩니다. $B$를 줄이면 온도는 직선에, 경계는 어림 $\sqrt{2Bt}$에 가까워집니다. $\ell_0$은 방정식을 수치로 푼 어림값입니다.
:::

## 증명

:::idea
$\alpha = 0$인 모양 함수는 오차함수의 일차식이고 양 끝의 값으로 정해진다. 남은 스테판 조건은 $t$가 사라진 $\ell_0$의 방정식이 된다. 그 왼쪽은 $0$에서 $\infty$까지 순증가한다.
:::

:::hint
$s'(t)$와 $\partial_1u(s(t), t)$는 모두 $1/\sqrt{t}$의 상수배이다.
:::

:::proof
**1의 증명.** $\ell \ge 0$에서 $g(\ell) = \sqrt{\pi}\,\ell e^{\ell^2}\operatorname{erf}\ell$로 두자. $g$는 연속이고 $g(0) = 0$이다. $\ell > 0$에서 세 인수 $\ell$, $e^{\ell^2}$, $\operatorname{erf}\ell$은 모두 양수이고 순증가이므로 $g$는 $[0, \infty)$에서 순증가이다. $\ell \ge 1$이면 $g(\ell) \ge \sqrt{\pi}\,\ell\operatorname{erf} 1$이므로 $g$는 한없이 커진다. [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $g(\ell_0) = B$인 $\ell_0 > 0$이 있고, 순증가이므로 하나뿐이다.

*닮음해는 이 꼴이다.* $\ell_0 > 0$이고 $s(t) = 2\ell_0\sqrt{t}$, $u(x, t) = \varphi(x/\sqrt{t})$가 닮음해라 하자. $\varphi(\eta) = u(\eta, 1)$이므로 $\varphi$는 $[0, 2\ell_0]$에서 연속이고, (가)에 의해 $(0, 2\ell_0)$에서 두 번 미분가능하며 $\varphi''$은 연속이다. $0 < x < s(t)$는 $0 < x/\sqrt{t} < 2\ell_0$이므로 [[similarity-method-for-the-heat-equation|닮음해의 방법]]의 (1)의 (i)에 의해 $(0, 2\ell_0)$에서 $\varphi'' + \frac{1}{2}\eta\varphi' = 0$이다. 그래서 $(e^{\eta^2/4}\varphi')' = 0$이고 $\varphi'(\eta) = b_0e^{-\eta^2/4}$인 실수 $b_0$이 있다. $\operatorname{erf}(\eta/2)$의 도함수는 $\frac{1}{\sqrt{\pi}}e^{-\eta^2/4}$이므로 $(0, 2\ell_0)$에서, 그리고 연속이므로 $[0, 2\ell_0]$에서
$$
\varphi(\eta) = a + b\operatorname{erf}\Bigl(\frac{\eta}{2}\Bigr)
$$
인 실수 $a$, $b$가 있다. (나)는 $\varphi(0) = 1$, $\varphi(2\ell_0) = 0$이므로 $a = 1$, $b = -1/\operatorname{erf}\ell_0$이다.

*스테판 조건.* 이 $u$와 $s$에서
$$
\begin{aligned}
s'(t) &= \frac{\ell_0}{\sqrt{t}}, \\
\partial_1u(s(t), t) &= \frac{1}{\sqrt{t}}\,\varphi'(2\ell_0) \\
&= -\frac{e^{-\ell_0^2}}{\sqrt{\pi t}\,\operatorname{erf}\ell_0}
\end{aligned}
$$
이다($\varphi'(2\ell_0)$은 왼쪽 미분계수). 그래서 (다)는 정확히
$$
\ell_0 = \frac{B\,e^{-\ell_0^2}}{\sqrt{\pi}\,\operatorname{erf}\ell_0},
$$
곧 $g(\ell_0) = B$이다. 그러므로 닮음해의 $\ell_0$은 처음에 얻은 하나뿐인 수이고 $u$도 정해진다.

*거꾸로 이것은 해이다.* $g(\ell_0) = B$인 $\ell_0$으로 $s$와 $u$를 정하면 $s$는 연속미분가능하고 $u$는 연속이다. 닮음해의 방법의 (1)의 (i)과 (3)에 의해 (가)가, 위의 계산에 의해 (나)와 (다)가 성립한다.

**2의 증명.** $\ell > 0$이라 하자. [[error-function-and-step-data|오차함수와 계단 자료]]의 (2)에 의해 $\operatorname{erf}\ell \le 2\ell/\sqrt{\pi}$이고, $0 \le r \le \ell$에서 $e^{\ell^2 - r^2} \ge 1$이므로
$$
\begin{aligned}
e^{\ell^2}\operatorname{erf}\ell &= \frac{2}{\sqrt{\pi}}\int_0^\ell e^{\ell^2 - r^2}\,dr \\
&\ge \frac{2\ell}{\sqrt{\pi}}
\end{aligned}
$$
이다. 따라서 $2\ell^2 \le g(\ell) \le 2\ell^2e^{\ell^2}$이다. $\ell = \ell_0$을 넣으면 왼쪽에서 $\ell_0^2 \le B/2$이고, 오른쪽에서 $\ell_0^2 \ge \frac{B}{2}e^{-\ell_0^2} \ge \frac{B}{2}e^{-B/2}$이다. 제곱근을 취한다. $e^{-B/4} \to 1$이므로 극한이 나온다. $g$가 순증가이므로 $B$가 커지면 $\ell_0$도 커지고, $\ell > 0$이 무엇이든 $B > g(\ell)$이면 $\ell_0 > \ell$이므로 $\ell_0$은 한없이 커진다.
:::

## 예시와 반례

:::example[비례상수의 값]
방정식을 수치로 풀면 다음과 같습니다.

| $B$ | $\ell_0$ | $\sqrt{B/2}$ |
|---|---|---|
| $0.05$ | $0.156821$ | $0.158114$ |
| $0.1$ | $0.220016$ | $0.223607$ |
| $0.5$ | $0.464786$ | $0.5$ |
| $1$ | $0.620063$ | $0.707107$ |
| $2$ | $0.800601$ | $1$ |

$B = 0.1$이면 어림 $\sqrt{B/2}$의 오차는 $2\%$가 되지 않고, $B = 2$이면 $25\%$쯤입니다.
:::

:::example[호수의 얼음이 하룻밤에 두꺼워지는 정도]
얼음의 윗면이 $-10$도로 유지되고 물은 $0$도라 합시다. 얼음의 비열을 $2.1\ \mathrm{kJ/(kg\,K)}$, 얼리는 데 드는 열을 $334\ \mathrm{kJ/kg}$, 확산계수를 $\kappa = 1.2 \times 10^{-6}\ \mathrm{m^2/s}$라 가정하면 $B = 2.1 \times 10/334 \approx 0.063$이고 $\ell_0 \approx 0.175$입니다. $\kappa$를 되살린 두께는 $2\ell_0\sqrt{\kappa t}$이므로 하루 뒤에 약 $11\ \mathrm{cm}$, 열흘 뒤에 약 $36\ \mathrm{cm}$입니다. 두께가 열 배가 아니라 $\sqrt{10}$배인 것은 두꺼운 얼음이 스스로 열을 막기 때문입니다. 눈, 바람, 물의 흐름은 이 계산에 들어 있지 않습니다.
:::

:::example[온도를 직선으로 어림하면 얻는 답]
경계가 느리게 움직이면 얼음 안의 온도는 시각마다 정상 온도 $1 - x/s(t)$에 가까우리라 짐작할 수 있습니다. 이것을 스테판 조건에 넣으면 $s' = B/s$이고, $s(t) \to 0$($t \to 0+$)인 해는 $s(t) = \sqrt{2Bt} = 2\sqrt{B/2}\,\sqrt{t}$입니다. (2)는 이 어림이 참값보다 작지 않고, $B$가 작을 때 비가 $1$에 가깝다는 것을 말해 줍니다.
:::

:::counterexample[닮음해가 아닌 처음 상태]
시각 $0$에 이미 두께가 $1$인 얼음이 있으면 닮음해를 그대로 쓸 수 없습니다. 두께 $1$이 길이의 잣대가 되기 때문입니다. 시각을 옮긴 $2\ell_0\sqrt{t + t_0}$은 처음 얼음의 온도 분포가 마침 모양 함수의 꼴일 때에만 맞습니다. (1)은 닮음해 가운데에서 하나뿐이라는 말이고, 닮음해가 아닌 해가 있는지는 말하지 않습니다.
:::

## 확인 질문

:::check[얼음의 두께가 두 배가 되려면 시간이 몇 배 걸리는가?]
두께가 $\sqrt{t}$에 비례하므로 네 배 걸립니다.
:::

:::check[스테판 수가 아주 크면 경계는 얼마나 멀리 가는가?]
경계의 자리는 $2\ell_0\sqrt{t}$이고 온도가 퍼지는 거리는 $\sqrt{t}$의 크기입니다. $\ell_0$은 $B$와 함께 한없이 커지지만 방정식의 $e^{\ell_0^2}$ 때문에 아주 천천히 커집니다. 예를 들어 $\ell_0 = 2$가 되려면 $B = 2\sqrt{\pi}\,e^4\operatorname{erf} 2 \approx 193$이어야 합니다.
:::
