---
title: 닮음해의 방법
title_en: The Similarity Method for the Heat Equation
aliases: [닮음해, 자기닮음해, 닮음 변수, 크기 바꾸기로 푸는 방법, similarity solution, self-similar solution, similarity variable, scaling method]
kind: method
field: partial-differential-equations
msc: ["35K05", "35C06"]
level: grad
summary: 문제가 공간을 λ 배 시간을 λ² 배 하는 변환에서 그대로이면 해를 u(x, t) = t^(−α)φ(x/√t) 꼴로 찾아 편미분방정식을 상미분방정식으로 바꾼다. 쓸 수 있는 때, 절차, 안 되는 때를 적고, α 의 값마다 상미분방정식의 해를 모두 구한다. 점 열원에서는 열핵이 나온다.
requires: [heat-equation-in-n-variables, harmonic-function-in-rn, partial-differential-equation, chain-rule, derivative-rules, first-order-linear-equation, linear-equation-of-order-n, solution-space-of-order-n-equation, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, heat-kernel, gaussian-integral, properties-of-improper-integrals, improper-integral, tychonoff-uniqueness-theorem, initial-value-problem-for-the-heat-equation, higher-derivative, real-power, absolute-value]
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.3.1절 Properties of the solution, 식 (3.42)–(3.44) (p.275), 식 (3.48) (p.276)"
    checked: original
    note: "출처는 확산방정식 u_t = αu_xx 가 닮음 변수 η = (x − c)/√(4αt) 만의 함수인 해를 가지고 그것이 a·erf(η) + b 꼴이라고 계산 없이 적는다. 이 항목의 (3)에 해당한다(이 항목의 η 는 2 배이다). 식 (3.48)의 가우스 함수는 (2)의 n = 1 인 경우와 같은 대상이다. 절차의 정리, 지수 α 가 있는 꼴, (4), (5)와 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, One Dimensional Heat (Diffusion) Equation 소절, heat.tex:74–78 (크기 바꾸기), 80–130 (계단 자료의 해)"
    checked: original
    note: "출처는 방정식이 (x, t) ↦ (√a x, at) 에서 그대로라는 것을 까닭으로 Q(x, t) = q(x/(2c√t)) 꼴의 해를 찾고, 상미분방정식 q'' + 2sq' = 0 의 일반해를 적은 뒤 계단 모양의 처음 자료로 두 상수를 정한다. 이 항목의 단계 1–3 을 α = 0 인 경우에 한 것이고 (3)과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\alpha$는 실수이다. $\mathbb{R}^{n+1}$의 점 $(x, t)$와 열방정식 $\partial_tu = \operatorname{lap} u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 것이다. 실수 지수의 거듭제곱 $t^{-\alpha}$은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

**쓸 수 있는 때.** 다음 세 조건이 모두 성립할 때이다.

- 영역이 모든 $\lambda > 0$에서 $x$를 $\lambda x$로 보내는 변환으로 자기 자신에 옮겨진다. 직선, 반직선, 반공간, $\mathbb{R}^n$이 그렇다.
- 처음 자료와 경계 자료가 그 변환으로 상수배만 된다. $c|x|^p$ 꼴의 자료, 계단 모양의 자료, 원점에 모인 열이 그렇다.
- 문제에 길이나 시간의 잣대가 되는 상수가 없다.

**절차.**

- (단계 1) $u$가 해이면 $u_\lambda(x, t) = \lambda^{2\alpha}u(\lambda x, \lambda^2t)$도 방정식의 해이다. $u$의 자료와 $u_\lambda$의 자료가 모든 $\lambda > 0$에서 같아지는 $\alpha$를 찾는다.
- (단계 2) $u(x, t) = t^{-\alpha}\varphi(x/\sqrt{t})$로 둔다. 함수 $\varphi$를 **모양 함수**(profile), $\eta = x/\sqrt{t}$를 **닮음 변수**(similarity variable)라 한다.
- (단계 3) 방정식에 넣어 $\varphi$의 상미분방정식을 얻고((1)), 풀고((2)–(4)), 자료로 상수를 정한다.
- (단계 4) 얻은 $u$가 방정식과 자료를 만족하는지 직접 확인한다. 해가 하나뿐인지는 유일성 정리로 따로 따진다. 이 방법 자체는 유일성을 주지 않는다.

**안 되는 때.** 영역이 유한한 구간이거나 유계일 때, 로뱅 조건 $\partial_1u = hu$처럼 길이 $1/h$가 들어 있을 때, 처음 자료가 크기 바꾸기로 모양이 달라지는 일반의 함수일 때이다. 이때에는 단계 1에서 $\alpha$가 나오지 않는다.

이 방법은 다음 사실에 기댄다. 아래에서 $'$은 $\eta$에 대한 도함수이다.

1. (**상미분방정식**)
   - (i) $n = 1$이고 $J$가 열린구간, $\varphi : J \to \mathbb{R}$가 두 번 미분가능하며 $\varphi''$이 연속이라 하자. $u(x, t) = t^{-\alpha}\varphi(x/\sqrt{t})$가 $t > 0$, $x/\sqrt{t} \in J$인 점 전체에서 열방정식의 해인 것은 정확히 $J$에서
     $$
     \varphi'' + \frac{\eta}{2}\varphi' + \alpha\varphi = 0
     $$
     일 때이다.
   - (ii) $\varphi : (0, \infty) \to \mathbb{R}$가 두 번 미분가능하고 $\varphi''$이 연속이라 하자. $u(x, t) = t^{-\alpha}\varphi(\lVert x \rVert/\sqrt{t})$가 $t > 0$, $x \ne 0$인 점 $(x, t) \in \mathbb{R}^{n+1}$ 전체에서 열방정식의 해인 것은 정확히 $\eta > 0$에서
     $$
     \begin{aligned}
     &\varphi'' + \Bigl(\frac{n - 1}{\eta} + \frac{\eta}{2}\Bigr)\varphi' \\
     &\quad + \alpha\varphi = 0
     \end{aligned}
     $$
     일 때이다.
2. ($\alpha = n/2$: **점 열원**) (1)의 (ii)의 방정식은 $\alpha = n/2$일 때 정확히
   $$
   \Bigl(\eta^{n-1}\bigl(\varphi' + \tfrac{1}{2}\eta\varphi\bigr)\Bigr)' = 0
   $$
   이다.
   - (i) $n \ge 2$이면, $(0, \infty)$에서의 해 가운데 $(0, 1)$에서 유계인 것은 정확히 $\varphi(\eta) = Ce^{-\eta^2/4}$($C \in \mathbb{R}$)이다.
   - (ii) $n = 1$이면 이 방정식은 (1)의 (i)의 것이므로 $\mathbb{R}$ 전체에서 생각할 수 있다. $\mathbb{R}$에서의 해는 모두 $0$ 가까이에서 유계이다. $\mathbb{R}$에서의 해 가운데 짝함수인 것은 정확히 $Ce^{-\eta^2/4}$이다.
   - (iii) $C = (4\pi)^{-n/2}$이면 $t > 0$에서 $u(x, t) = \mathsf{K}_{4\pi t}(x_1) \cdots \mathsf{K}_{4\pi t}(x_n)$이고, $u$는 $\mathbb{R}^n \times (0, \infty)$에서 열방정식의 해이다. $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]]의 것이다.
3. ($n = 1$, $\alpha = 0$: **계단**) $\mathbb{R}$에서 $\varphi'' + \frac{1}{2}\eta\varphi' = 0$의 해는 정확히 $\varphi(\eta) = a + b\int_0^\eta e^{-s^2/4}\,ds$($a, b \in \mathbb{R}$)이다.
4. ($n = 1$, $\alpha = -\frac{1}{2}$: **꺾인 자료와 정해진 열류**)
   $$
   \begin{aligned}
   E(\eta) &= \frac{1}{\sqrt{\pi}}\int_\eta^\infty e^{-s^2/4}\,ds, \\
   \psi(\eta) &= \frac{2}{\sqrt{\pi}}e^{-\eta^2/4} - \eta E(\eta)
   \end{aligned}
   $$
   라 하자. $\mathbb{R}$에서 $\varphi'' + \frac{1}{2}\eta\varphi' - \frac{1}{2}\varphi = 0$의 해는 정확히 $a\eta + b\psi(\eta)$($a, b \in \mathbb{R}$)이다. $\psi' = -E$이고, $\eta \ge 0$에서 $0 \le \psi(\eta) \le \frac{2}{\sqrt{\pi}}e^{-\eta^2/4}$이며, 모든 $\eta$에서 $\psi(-\eta) = \psi(\eta) + 2\eta$이다.
5. (**닮음해와 크기 바꾸기**) 함수 $u : \mathbb{R}^n \times (0, \infty) \to \mathbb{R}$가 모든 $\lambda > 0$과 모든 $(x, t)$에서 $\lambda^{2\alpha}u(\lambda x, \lambda^2t) = u(x, t)$를 만족하는 것은 정확히 $u(x, t) = t^{-\alpha}\varphi(x/\sqrt{t})$인 함수 $\varphi : \mathbb{R}^n \to \mathbb{R}$가 있을 때이다. 그런 $\varphi$는 $\varphi(y) = u(y, 1)$ 하나뿐이다.

$E$와 $\psi$는 이 항목에서만 쓰는 이름이다.
:::

:::english
Let $n$ be a natural number and $\alpha$ a real number. Points $(x, t)$ of $\mathbb{R}^{n+1}$ and solutions of the heat equation $\partial_tu = \operatorname{lap} u$ are those of the entry on the heat equation in $n$ space variables. The power $t^{-\alpha}$ is the power with real exponent.

**When it applies.** When all three of the following hold.

- For every $\lambda > 0$ the map sending $x$ to $\lambda x$ carries the domain onto itself. The line, the half-line, the half-space and $\mathbb{R}^n$ have this property.
- The initial and boundary data are only multiplied by constants under these maps. This is so for data of the form $c|x|^p$, for step data and for heat concentrated at the origin.
- No constant in the problem serves as a unit of length or time.

**Procedure.**

- (Step 1) If $u$ is a solution, then $u_\lambda(x, t) = \lambda^{2\alpha}u(\lambda x, \lambda^2t)$ also solves the equation. Find the $\alpha$ for which the data of $u$ and of $u_\lambda$ agree for all $\lambda > 0$.
- (Step 2) Put $u(x, t) = t^{-\alpha}\varphi(x/\sqrt{t})$. The function $\varphi$ is called the **profile** and $\eta = x/\sqrt{t}$ the **similarity variable**.
- (Step 3) Insert this into the equation to get an ordinary differential equation for $\varphi$ (see (1)), solve it (see (2)–(4)) and fix the constants from the data.
- (Step 4) Check directly that the resulting $u$ satisfies the equation and the data. Whether it is the only solution is a separate question for a uniqueness theorem. The method itself gives no uniqueness.

**When it fails.** When the domain is a finite interval or bounded, when a length $1/h$ enters as in the Robin condition $\partial_1u = hu$, and when the initial datum is a general function whose shape changes under scaling. Then step 1 yields no $\alpha$.

The method rests on the following facts, where $'$ is the derivative in $\eta$.

1. (The ordinary differential equation)
   - (i) Let $n = 1$, let $J$ be an open interval and let $\varphi : J \to \mathbb{R}$ be twice differentiable with $\varphi''$ continuous. Then $u(x, t) = t^{-\alpha}\varphi(x/\sqrt{t})$ solves the heat equation on the set of points with $t > 0$ and $x/\sqrt{t} \in J$ exactly when $\varphi'' + \frac{\eta}{2}\varphi' + \alpha\varphi = 0$ on $J$.
   - (ii) Let $\varphi : (0, \infty) \to \mathbb{R}$ be twice differentiable with $\varphi''$ continuous. Then $u(x, t) = t^{-\alpha}\varphi(\lVert x \rVert/\sqrt{t})$ solves the heat equation on the set of points $(x, t) \in \mathbb{R}^{n+1}$ with $t > 0$ and $x \ne 0$ exactly when $\varphi'' + \bigl(\frac{n - 1}{\eta} + \frac{\eta}{2}\bigr)\varphi' + \alpha\varphi = 0$ for $\eta > 0$.
2. ($\alpha = n/2$: a point source) For $\alpha = n/2$ the equation in (1)(ii) is exactly $\bigl(\eta^{n-1}(\varphi' + \frac{1}{2}\eta\varphi)\bigr)' = 0$.
   - (i) If $n \ge 2$, the solutions on $(0, \infty)$ that are bounded on $(0, 1)$ are exactly $\varphi(\eta) = Ce^{-\eta^2/4}$ with $C \in \mathbb{R}$.
   - (ii) If $n = 1$, the equation is that of (1)(i), so it can be considered on all of $\mathbb{R}$. All solutions on $\mathbb{R}$ are bounded near $0$. The even solutions on $\mathbb{R}$ are exactly $Ce^{-\eta^2/4}$.
   - (iii) If $C = (4\pi)^{-n/2}$, then $u(x, t) = \mathsf{K}_{4\pi t}(x_1) \cdots \mathsf{K}_{4\pi t}(x_n)$ for $t > 0$, and $u$ solves the heat equation on $\mathbb{R}^n \times (0, \infty)$. Here $\mathsf{K}_{4\pi t}$ is the heat kernel.
3. ($n = 1$, $\alpha = 0$: a step) The solutions of $\varphi'' + \frac{1}{2}\eta\varphi' = 0$ on $\mathbb{R}$ are exactly $\varphi(\eta) = a + b\int_0^\eta e^{-s^2/4}\,ds$ with $a, b \in \mathbb{R}$.
4. ($n = 1$, $\alpha = -\frac{1}{2}$: data with a corner and prescribed flux) Let $E(\eta) = \frac{1}{\sqrt{\pi}}\int_\eta^\infty e^{-s^2/4}\,ds$ and $\psi(\eta) = \frac{2}{\sqrt{\pi}}e^{-\eta^2/4} - \eta E(\eta)$. The solutions of $\varphi'' + \frac{1}{2}\eta\varphi' - \frac{1}{2}\varphi = 0$ on $\mathbb{R}$ are exactly $a\eta + b\psi(\eta)$ with $a, b \in \mathbb{R}$. Moreover $\psi' = -E$, $0 \le \psi(\eta) \le \frac{2}{\sqrt{\pi}}e^{-\eta^2/4}$ for $\eta \ge 0$, and $\psi(-\eta) = \psi(\eta) + 2\eta$ for all $\eta$.
5. (Similarity solutions and scaling) A function $u : \mathbb{R}^n \times (0, \infty) \to \mathbb{R}$ satisfies $\lambda^{2\alpha}u(\lambda x, \lambda^2t) = u(x, t)$ for all $\lambda > 0$ and all $(x, t)$ exactly when there is a function $\varphi : \mathbb{R}^n \to \mathbb{R}$ with $u(x, t) = t^{-\alpha}\varphi(x/\sqrt{t})$. Such $\varphi$ is unique and is given by $\varphi(y) = u(y, 1)$.

The names $E$ and $\psi$ are used only in this entry.
:::

## 직관

문제에 길이의 잣대가 없으면 서로 다른 시각의 온도 분포는 크기만 다른 같은 그림일 수밖에 없다고 짐작할 수 있습니다. 시각 $t$에 쓸 수 있는 길이는 $\sqrt{t}$ 하나뿐이므로 그림은 $x/\sqrt{t}$의 함수이고, 높이는 $t$의 거듭제곱만큼 달라집니다. 이 짐작을 식으로 쓴 것이 $t^{-\alpha}\varphi(x/\sqrt{t})$입니다.

짐작이 맞는 까닭은 유일성입니다. 해가 하나뿐인 부류에서 $u$와 $u_\lambda$가 같은 자료를 가진 해라면 둘은 같아야 하고, 그러면 (5)에 의해 $u$는 닮음해입니다. 그래서 유일성 정리가 있는 문제에서는 단계 1만으로 해의 꼴이 정해집니다.

$\alpha$는 자료에서 읽습니다. 자료의 높이가 길이의 $p$제곱으로 자라면 $\alpha = -p/2$이고, 열의 전체 양이 일정하면 너비가 $\sqrt{t}$로 늘어나는 만큼 높이가 낮아져야 하므로 $\alpha = n/2$입니다.

## 왜 올바른가

**단계 1과 (5).** $u$가 열방정식의 해이면 ℝⁿ 의 열방정식의 (2)의 (ii)에 의해 $u(\lambda x, \lambda^2t)$도 해이고, 상수 $\lambda^{2\alpha}$을 곱해도 해입니다. $u$가 (5)의 등식을 만족하면 $\lambda = 1/\sqrt{t}$로 두어 $u(x, t) = t^{-\alpha}u(x/\sqrt{t}, 1)$을 얻습니다. 거꾸로 $u(x, t) = t^{-\alpha}\varphi(x/\sqrt{t})$이면
$$
\begin{aligned}
&\lambda^{2\alpha}u(\lambda x, \lambda^2t) \\
&\ = \lambda^{2\alpha}(\lambda^2t)^{-\alpha}\varphi\Bigl(\frac{\lambda x}{\lambda\sqrt{t}}\Bigr) \\
&\ = u(x, t)
\end{aligned}
$$
입니다. $t = 1$을 넣으면 $\varphi(y) = u(y, 1)$입니다.

**(1) 상미분방정식.** (i) $\eta = x/\sqrt{t}$라 하면 $\partial_1\eta = t^{-1/2}$, $\partial_t\eta = -\eta/(2t)$입니다. 연쇄법칙에 의해
$$
\begin{aligned}
\partial_tu &= -t^{-\alpha-1}\Bigl(\alpha\varphi(\eta) + \frac{\eta}{2}\varphi'(\eta)\Bigr), \\
\partial_1\partial_1u &= t^{-\alpha-1}\varphi''(\eta)
\end{aligned}
$$
이고, $u$, $\partial_1u$와 이 편도함수들은 연속입니다. 그래서 $\partial_tu = \partial_1\partial_1u$는 정확히 $\eta = x/\sqrt{t}$에서 상미분방정식이 성립한다는 말입니다. $t = 1$이면 $\eta = x$이므로 $J$의 모든 점이 $\eta$로 나옵니다.

(ii) $t$를 고정하면 $u(\cdot, t)$는 $\varrho = \lVert x \rVert$의 함수 $t^{-\alpha}\varphi(\varrho/\sqrt{t})$입니다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해
$$
\begin{aligned}
\operatorname{lap} u &= t^{-\alpha-1}\varphi''(\eta) \\
&\quad + \frac{n - 1}{\varrho}\,t^{-\alpha-1/2}\varphi'(\eta) \\
&= t^{-\alpha-1}\Bigl(\varphi''(\eta) + \frac{n - 1}{\eta}\varphi'(\eta)\Bigr)
\end{aligned}
$$
이고($\varrho = \eta\sqrt{t}$), $\partial_tu$의 식은 (i)과 같습니다. 필요한 편도함수는 $x \ne 0$에서 있고 연속입니다.

**(2) 점 열원.** 곱을 미분하면
$$
\begin{aligned}
&\Bigl(\eta^{n-1}\bigl(\varphi' + \tfrac{1}{2}\eta\varphi\bigr)\Bigr)' \\
&\ = \eta^{n-1}\Bigl(\varphi'' + \frac{n - 1}{\eta}\varphi' \\
&\qquad + \frac{\eta}{2}\varphi' + \frac{n}{2}\varphi\Bigr)
\end{aligned}
$$
입니다. $\eta^{n-1} > 0$이므로 이것이 $0$이라는 것은 $\alpha = n/2$인 (1)의 (ii)의 방정식과 같습니다. 따라서 상수 $B$가 있어 $\varphi' + \frac{1}{2}\eta\varphi = B\eta^{1-n}$이고, $e^{\eta^2/4}$을 곱하면 $(e^{\eta^2/4}\varphi)' = B\eta^{1-n}e^{\eta^2/4}$이므로 해는 모두
$$
\begin{aligned}
&\varphi(\eta) = e^{-\eta^2/4}\Bigl(C \\
&\quad + B\int_1^\eta s^{1-n}e^{s^2/4}\,ds\Bigr)
\end{aligned}
$$
입니다. $n \ge 2$이고 $0 < \eta < 1$이면 $s^{1-n}e^{s^2/4} \ge 1/s$이므로 적분의 크기는 $\int_\eta^1 s^{-1}\,ds$ 이상이고, 이것은 $\eta \to 0+$일 때 한없이 커집니다. 그래서 $(0, 1)$에서 유계이면 $B = 0$입니다. 거꾸로 $Ce^{-\eta^2/4}$은 유계입니다.

$n = 1$이면 방정식 $(\varphi' + \frac{1}{2}\eta\varphi)' = 0$은 $\mathbb{R}$ 전체에서 뜻을 가지고, 같은 계산으로 해는 모두 $e^{-\eta^2/4}\bigl(C + B\int_0^\eta e^{s^2/4}\,ds\bigr)$입니다. 이 함수는 연속이므로 $0$ 가까이에서 유계입니다. $B$가 붙은 항은 홀함수이고 $\eta > 0$에서 $0$이 아니므로 짝함수인 것은 $B = 0$일 때뿐입니다.

(iii) $\mathsf{K}_{4\pi t}(x_j) = (4\pi t)^{-1/2}e^{-x_j^2/(4t)}$을 모두 곱하면 $(4\pi t)^{-n/2}e^{-\lVert x \rVert^2/(4t)}$입니다. 인수마다 한 변수 열방정식의 해이므로([[heat-kernel|열핵]]의 (1)) ℝⁿ 의 열방정식의 (4)에 의해 곱은 $x = 0$까지 넣은 $\mathbb{R}^n \times (0, \infty)$에서 해입니다.

**(3) 계단.** 방정식은 $\varphi'$에 대한 1계 동차 방정식 $(\varphi')' = -\frac{1}{2}\eta\varphi'$입니다. [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (4)에 의해 이것은 정확히 $\varphi'(\eta) = be^{-\eta^2/4}$인 실수 $b$가 있다는 말이고, $0$에서 $\eta$까지 적분하면 됩니다.

**(4) 꺾인 자료.** 이상적분 $E(\eta)$는 수렴하고 $E'(\eta) = -\frac{1}{\sqrt{\pi}}e^{-\eta^2/4}$입니다. 따라서
$$
\begin{aligned}
\psi'(\eta) &= -\frac{\eta}{\sqrt{\pi}}e^{-\eta^2/4} - E(\eta) \\
&\quad + \frac{\eta}{\sqrt{\pi}}e^{-\eta^2/4} \\
&= -E(\eta), \\
\psi''(\eta) &= \frac{1}{\sqrt{\pi}}e^{-\eta^2/4}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\psi'' + \frac{\eta}{2}\psi' - \frac{1}{2}\psi \\
&\ = \frac{1}{\sqrt{\pi}}e^{-\eta^2/4} - \frac{\eta}{2}E(\eta) \\
&\quad - \frac{1}{\sqrt{\pi}}e^{-\eta^2/4} + \frac{\eta}{2}E(\eta) = 0
\end{aligned}
$$
입니다. 함수 $\eta$도 해입니다. $0$에서 두 해의 값과 미분계수는 $(0, 1)$과 $(2/\sqrt{\pi}, -1)$이고 이 두 벡터는 일차독립이므로, [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (4)의 (iii)에 의해 해는 모두 둘의 일차결합입니다($E(0) = 1$은 [[gaussian-integral|가우스 적분]]의 (5)를 $\lambda = \frac{1}{4}$로 쓴 것입니다).

$\eta \ge 0$이면
$$
\begin{aligned}
0 \le \eta E(\eta) &\le \frac{1}{\sqrt{\pi}}\int_\eta^\infty s\,e^{-s^2/4}\,ds \\
&= \frac{2}{\sqrt{\pi}}e^{-\eta^2/4}
\end{aligned}
$$
이므로 $\psi$의 어림이 나옵니다. $e^{-s^2/4}$이 짝함수이고 $E(0) = 1$이므로 $E(-\eta) = 2 - E(\eta)$이고
$$
\begin{aligned}
\psi(-\eta) &= \frac{2}{\sqrt{\pi}}e^{-\eta^2/4} \\
&\quad + \eta\bigl(2 - E(\eta)\bigr) \\
&= \psi(\eta) + 2\eta
\end{aligned}
$$
입니다.

## 예시와 반례

:::example[처음 온도가 |x| 인 직선]
$\mathbb{R} \times [0, \infty)$에서 연속이고 $t > 0$에서 열방정식의 해이며 $u(x, 0) = |x|$인 $u$를 구합니다.

*단계 1.* $|\lambda x| = \lambda|x|$이므로 $\lambda^{2\alpha}\cdot\lambda = 1$, 곧 $\alpha = -\frac{1}{2}$입니다.

*단계 2와 3.* $u = \sqrt{t}\,\varphi(x/\sqrt{t})$로 두면 (4)에 의해 $\varphi = a\eta + b\psi$입니다. $x > 0$을 고정하고 $t \to 0+$이면 $\eta \to \infty$이고 $\sqrt{t}\,\psi(\eta) \to 0$이므로 $u \to ax$입니다. 따라서 $a = 1$입니다. $x < 0$이면 $\psi(\eta) = \psi(-\eta) - 2\eta$이므로 $u \to x - 2bx$이고, 이것이 $-x$이려면 $b = 1$입니다.

*단계 4.* 두 경우를 한 식으로 쓰면
$$
u(x, t) = |x| + \sqrt{t}\,\psi\Bigl(\frac{|x|}{\sqrt{t}}\Bigr)
$$
이고 (4)에 의해 $0 \le u(x, t) - |x| \le 2\sqrt{t/\pi}$입니다. 그래서 $u(x, 0) = |x|$로 정하면 $t = 0$까지 연속입니다. $0 \le t \le T$에서 $|u(x, t)| \le |x| + 2\sqrt{T/\pi}$이므로 [[tychonoff-uniqueness-theorem|티호노프의 유일성 정리]]의 (3)의 (i)에 의해 $u$는 $|x|$의 열핵 적분이고, 그 정리의 크기 조건을 만족하는 해는 이것뿐입니다.

꺾인 점의 온도는 $u(0, t) = 2\sqrt{t/\pi}$로 올라갑니다. 처음에는 한없이 빠르게, 나중에는 천천히 오릅니다.
:::

:::example[지수를 열의 양에서 읽기]
원점에 열 $1$이 모여 있다가 $\mathbb{R}^n$으로 퍼지는 문제를 봅시다. 처음 자료는 함수가 아니지만 "모든 시각에 $u$의 적분이 $1$"이라는 조건으로 바꿀 수 있습니다. $n = 1$이면 $\int_{-\infty}^{\infty} \lambda^{2\alpha}u(\lambda x, \lambda^2t)\,dx = \lambda^{2\alpha - 1}$이므로 $\alpha = \frac{1}{2}$입니다. (2)의 (ii)에서 좌우 대칭인 모양 함수는 $Ce^{-\eta^2/4}$이고, 적분이 $1$이라는 조건이 $C = (4\pi)^{-1/2}$을 정합니다. 이렇게 얻은 것이 열핵입니다.
:::

:::counterexample[1차원에서는 0 가까이에서 유계라는 조건이 열핵을 고르지 못한다]
$n = 1$, $\alpha = \frac{1}{2}$에서 $\varphi(\eta) = e^{-\eta^2/4}\int_0^\eta e^{s^2/4}\,ds$도 상미분방정식의 해이고 매끄럽습니다. $u(x, t) = t^{-1/2}\varphi(x/\sqrt{t})$는 $t > 0$에서 열방정식의 해이지만 $x$에 대한 홀함수이므로 열핵의 상수배가 아닙니다. $n \ge 2$에서는 둘째 해가 $0$에서 한없이 커져 저절로 버려지지만, $n = 1$에서는 대칭이라는 조건을 따로 써야 합니다.
:::

:::counterexample[두 가지 거듭제곱이 섞인 처음 온도]
처음 온도가 $1 + |x|$이면 단계 1에서 $1$은 $\alpha = 0$을, $|x|$는 $\alpha = -\frac{1}{2}$을 요구하므로 맞는 $\alpha$가 없습니다. 방정식이 선형이므로 이 문제는 두 문제로 나누어 풀 수 있고 해는 $1$과 위 예의 해의 합입니다. 그러나 합 자체는 닮음해가 아닙니다.
:::

## 확인 질문

:::check[처음 온도가 x² 이면 α 는 얼마이고 모양 함수는 무엇인가?]
$\lambda^{2\alpha}\lambda^2 = 1$에서 $\alpha = -1$입니다. 방정식 $\varphi'' + \frac{1}{2}\eta\varphi' - \varphi = 0$은 $\varphi = \eta^2 + 2$를 해로 가지고, $u = t\bigl((x/\sqrt{t})^2 + 2\bigr) = x^2 + 2t$입니다.
:::

:::check[구간 (0, 1) 에서 양 끝의 온도가 0 인 문제에는 왜 이 방법을 쓸 수 없는가?]
$u$가 $(0, 1)$에서 정해지면 $u(\lambda x, \lambda^2t)$는 $(0, 1/\lambda)$에서 정해집니다. 영역이 달라져 $u$와 $u_\lambda$를 같은 문제의 해로 견줄 수 없습니다. 길이 $1$이 문제의 잣대입니다.
:::
