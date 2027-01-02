---
title: 매끄러운 해와 기울기의 폭발
title_en: Smooth Solutions and Gradient Blow-Up
aliases: [기울기의 폭발, 보존법칙의 매끄러운 해, 기울기의 폭발 시각, gradient blow-up, gradient catastrophe, breaking time]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35L67", "35B44"]
level: grad
summary: 스칼라 보존법칙의 매끄러운 해는 초깃값을 곧은 특성직선을 따라 나르고, 특성직선의 기울기가 초깃값을 따라 줄어드는 정도로 정해지는 시각까지만 있다. 그 시각이 유한하면 해의 기울기는 그 시각으로 갈 때 한없이 커진다.
requires: [conservation-law, burgers-equation, continuously-differentiable-map, continuously-differentiable-rules, continuously-differentiable, chain-rule-for-total-derivative, chain-rule-along-a-curve, derivative-and-monotonicity, infimum-exists, mean-value-theorem]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Definition 19.1 뒤의 문단, Proposition 19.1, Remark 19.1 (인쇄 p.125)"
    checked: original
    note: "Remark 19.1 은 고전적 해가 곧은 특성직선 위에서 일정하다는 것이고, Proposition 19.1 은 유량함수의 도함수가 상수가 아니면 모든 시각에서 정해진 고전적 해가 없는 매끄러운 초깃값이 있다는 것이다. 예시 '유량함수가 일차식이면 폭발하지 않는다'의 해 f(x − at) 는 그 앞의 문단이 일차식인 유량함수에서 적은 고전적 해와 같다. 존재 시각을 정확히 정하는 (1), (3), (4)와 증명은 편미분방정식 입문의 버거스 방정식의 정리에서 이 사이트가 이끌어 냈다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "2.2 Weak solutions, 첫 문단과 Figure 1 (p.3)"
    checked: original
    note: "초깃값이 C¹ 이어도 해의 기울기가 유한한 시각에 한없이 커질 수 있고 그 뒤에는 불연속인 해를 찾아야 한다는 설명을 확인한 곳이다."
  - ref: dionne-partial-differential-equations
    loc: "Discontinuous Solutions 절, shock_waves.tex:64–158; Existence, Uniqueness and Asymptotic Behaviour of Solutions 절의 첫 문단, shock_waves.tex:537–540"
    checked: original
    note: "출처는 직선 x = g(h(s))y + s 위에서 해가 일정하다는 것을 특성방정식으로 얻고, s₁ < s₂ 이고 g(h(s₁)) > g(h(s₂)) 이면 두 직선이 만나 초깃값이 매끄러워도 고전적 해가 없다고 적는다. g∘h 가 연속이고 증가하면 고전적 해가 있다고 적는다. 출처의 g∘h 는 이 항목의 c 이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{R}^2$의 점을 $(x, t)$로 쓴다. $T$는 양의 실수이거나 $\infty$이고, $E_T = \{(x, t) : 0 \le t < T\}$, $G_T = \{(x, t) : 0 < t < T\}$이며 $\frac{1}{\infty} = 0$으로 읽는다. $F : \mathbb{R} \to \mathbb{R}$는 두 번 연속미분가능하고 $f : \mathbb{R} \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능한 함수]]이다.

**매끄러운 해.** 함수 $u : E_T \to \mathbb{R}$가 $E_T$에서 연속이고, $G_T$에서 유량함수가 $F$인 [[conservation-law|보존법칙]] $\partial_2 u + \partial_1(F(u)) = 0$의 고전적 해이며, 모든 실수 $x$에서 $u(x, 0) = f(x)$이면, $u$를 초깃값이 $f$인 $E_T$ 위의 **매끄러운 해**라 한다.

$c = F' \circ f$로 두자. 곧 $c(\xi) = F'(f(\xi))$이고 $c'(\xi) = F''(f(\xi))f'(\xi)$이다. 실수 $\xi$, $t$에 대하여 $\sigma_t(\xi) = \xi + t\,c(\xi)$라 하고, $\{(\sigma_t(\xi), t) : t \in \mathbb{R}\}$를 $(\xi, 0)$에서 나온 **특성직선**이라 한다. $c'$의 값 전체의 [[infimum-exists|하한]]을 $m$이라 하고, $c'$이 아래로 유계가 아니면 $m = -\infty$로 둔다. $m > -\infty$일 때
$$
T^* = \begin{cases} \infty & (m \ge 0) \\ -\dfrac{1}{m} & (m < 0) \end{cases}
$$
로 둔다.

다음이 성립한다.

1. (**존재와 유일성**) 초깃값이 $f$인 $E_T$ 위의 매끄러운 해는 많아야 하나이고, 있는 것은 정확히 모든 실수 $\xi$에서 $-\frac{1}{T} \le c'(\xi)$일 때이다. 곧 $m > -\infty$이고 $T \le T^*$일 때이다. $u$가 그 해이면 $0 \le t < T$인 모든 $t$에서 $\sigma_t : \mathbb{R} \to \mathbb{R}$는 순증가인 전단사이고, 모든 $\xi$에서
   $$
   u(\xi + t\,c(\xi),\ t) = f(\xi)
   $$
   이다. 특히 $u$의 값은 모두 $f$의 값이다.
2. (기울기) $u$가 (1)의 해이면 $0 < t < T$인 모든 $t$와 모든 $\xi$에서 $0 < 1 + t\,c'(\xi)$이고
   $$
   \partial_1 u(\sigma_t(\xi), t) = \frac{f'(\xi)}{1 + t\,c'(\xi)}
   $$
   이다.
3. (**기울기의 폭발**) $-\infty < m < 0$이라 하자. $T > T^*$이면 초깃값이 $f$인 $E_T$ 위의 매끄러운 해는 없다. $u$가 $E_{T^*}$ 위의 매끄러운 해이고, 실수 $\beta$가 $f$의 모든 값 $s$에서 $|F''(s)| \le \beta$를 만족하면($f$가 유계이면 이런 $\beta$가 있다), $\beta > 0$이고 $0 < t < T^*$인 모든 $t$에서
   $$
   \sup_{x \in \mathbb{R}} |\partial_1 u(x, t)| \ge \frac{1}{\beta\,(T^* - t)}
   $$
   이다($x$의 함수 $\partial_1 u(x, t)$가 유계가 아니면 왼쪽은 $\infty$로 읽는다). 특히 $t$가 아래에서 $T^*$으로 가면 왼쪽은 한없이 커진다.
4. (곧바로 깨지는 경우) $m = -\infty$이면 어떤 $T > 0$에서도 초깃값이 $f$인 $E_T$ 위의 매끄러운 해는 없다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, t)$. Let $T$ be a positive real number or $\infty$, $E_T = \{(x, t) : 0 \le t < T\}$, $G_T = \{(x, t) : 0 < t < T\}$, and read $\frac{1}{\infty} = 0$. Let $F : \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable and $f : \mathbb{R} \to \mathbb{R}$ continuously differentiable.

**Smooth solution.** A function $u : E_T \to \mathbb{R}$ is called a **smooth solution** on $E_T$ with initial value $f$ if it is continuous on $E_T$, is a classical solution on $G_T$ of the conservation law $\partial_2 u + \partial_1(F(u)) = 0$ with flux function $F$, and satisfies $u(x, 0) = f(x)$ for all real $x$.

Put $c = F' \circ f$, that is, $c(\xi) = F'(f(\xi))$ and $c'(\xi) = F''(f(\xi))f'(\xi)$. For real $\xi$, $t$ let $\sigma_t(\xi) = \xi + t\,c(\xi)$, and call $\{(\sigma_t(\xi), t) : t \in \mathbb{R}\}$ the **characteristic line** from $(\xi, 0)$. Let $m$ be the infimum of the values of $c'$, with $m = -\infty$ if $c'$ is not bounded below. For $m > -\infty$ put
$$
T^* = \begin{cases} \infty & (m \ge 0) \\ -\dfrac{1}{m} & (m < 0). \end{cases}
$$

The following hold.

1. (**Existence and uniqueness**) There is at most one smooth solution on $E_T$ with initial value $f$, and there is one exactly when $-\frac{1}{T} \le c'(\xi)$ for all real $\xi$, that is, when $m > -\infty$ and $T \le T^*$. If $u$ is this solution, then for all $t$ with $0 \le t < T$ the map $\sigma_t : \mathbb{R} \to \mathbb{R}$ is a strictly increasing bijection, and for all $\xi$
   $$
   u(\xi + t\,c(\xi),\ t) = f(\xi).
   $$
   In particular all values of $u$ are values of $f$.
2. (Slope) If $u$ is the solution in (1), then for all $t$ with $0 < t < T$ and all $\xi$ we have $0 < 1 + t\,c'(\xi)$ and
   $$
   \partial_1 u(\sigma_t(\xi), t) = \frac{f'(\xi)}{1 + t\,c'(\xi)}.
   $$
3. (**Gradient blow-up**) Let $-\infty < m < 0$. If $T > T^*$, there is no smooth solution on $E_T$ with initial value $f$. If $u$ is the smooth solution on $E_{T^*}$ and a real number $\beta$ satisfies $|F''(s)| \le \beta$ for all values $s$ of $f$ (such $\beta$ exists if $f$ is bounded), then $\beta > 0$ and for all $t$ with $0 < t < T^*$
   $$
   \sup_{x \in \mathbb{R}} |\partial_1 u(x, t)| \ge \frac{1}{\beta\,(T^* - t)}
   $$
   (the left-hand side is read as $\infty$ if $\partial_1 u(x, t)$ is unbounded as a function of $x$). In particular the left-hand side grows without bound as $t$ tends to $T^*$ from below.
4. (Immediate breakdown) If $m = -\infty$, there is no smooth solution on $E_T$ with initial value $f$ for any $T > 0$.
:::

## 직관

값 $s$는 빠르기 $F'(s)$로 움직입니다. 그래서 초깃값의 그래프를 시각 $t$까지 나르면 점 $(\xi, f(\xi))$가 $(\xi + t\,c(\xi), f(\xi))$로 옮겨 갑니다. 높이는 그대로이고 옆으로만 움직입니다. 뒤에 있는 점이 앞에 있는 점보다 느리면 둘은 멀어지고 그래프는 눕습니다. 뒤에 있는 점이 더 빠르면 앞의 점을 따라잡으므로 그래프가 점점 가팔라집니다.

서로 가까운 두 점 $\xi$와 $\xi + h$ 사이의 거리는 시각 $t$에 거의 $h(1 + t\,c'(\xi))$가 됩니다. 이 수가 $0$이 되는 시각이 $-1/c'(\xi)$이고, 가장 빨리 따라잡는 곳에서의 시각이 $T^*$입니다. 그 시각이 되면 높이의 차이는 남아 있는데 옆의 거리는 $0$이므로 기울기가 무한히 커집니다. 해의 값은 커지지 않는다는 점이 중요합니다. 폭발하는 것은 값이 아니라 기울기이고, 그래서 그 뒤에는 값이 뛰는 해를 찾게 됩니다.

## 증명

:::idea
$v = F'(u)$는 버거스 방정식의 해이다. 그래서 편미분방정식 입문에서 증명한 버거스 방정식의 정리를 초깃값 $c$에 쓰면 특성직선과 존재 시각에 관한 사실을 모두 얻는다. $u$는 $v$가 정하는 특성직선을 따라 일정하므로 $v$로부터 되찾는다.
:::

:::hint
$v$가 초깃값이 $c$인 버거스 방정식의 해이면 $u(x, t) = f(x - t\,v(x, t))$로 두어 보라. $y = x - t\,v(x, t)$는 $\partial_2 y + v\,\partial_1 y = 0$을 만족한다.
:::

:::hint
(3)에서는 $\partial_1 u$ 대신 $\partial_1(F'(u)) = c'/(1 + t\,c')$을 본다. $s/(1 + ts)$는 $s > -1/t$에서 순증가이다.
:::

:::proof
"버거스 (1)"은 [[burgers-equation|버거스 방정식]]의 번호이다. 그 항목의 초깃값 $f$의 자리에 $c$를 넣는다. $F'$과 $f$가 연속미분가능하므로 $c$도 그렇다.

**매끄러운 해에서 버거스 방정식의 해로.** $T$가 실수이고 $u$가 초깃값이 $f$인 $E_T$ 위의 매끄러운 해라 하자. $v = F'(u)$는 $E_T$에서 연속이고 $G_T$에서 연속미분가능하며
$$
\begin{aligned}
&\partial_2 v + v\,\partial_1 v \\
&\quad = F''(u)\bigl(\partial_2 u + F'(u)\,\partial_1 u\bigr) = 0
\end{aligned}
$$
이고 $v(x, 0) = c(x)$이다. 곧 $v$는 초깃값이 $c$인 $E_T$ 위의 버거스 방정식의 해이다. 버거스 (4)에 의해 모든 $\xi$에서 $-\frac{1}{T} \le c'(\xi)$이고, 버거스 (3)의 (i)에 의해 $\sigma_t$는 순증가인 전단사이며, 버거스 (2)에 의해 $v(\sigma_t(\xi), t) = c(\xi)$이다.

$\xi$를 고정하고 $h(t) = u(\sigma_t(\xi), t)$라 하자. $h$는 $[0, T)$에서 연속이고, $0 < t < T$에서 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]에 의해
$$
h'(t) = \bigl(\partial_2 u + c(\xi)\,\partial_1 u\bigr)(\sigma_t(\xi), t) = 0
$$
이다. 이 점에서 $c(\xi) = v = F'(u)$이기 때문이다. 따라서 $h$는 상수 $h(0) = f(\xi)$이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)과 $0$에서의 연속). $\sigma_t$가 전사이므로 $u$의 모든 값이 정해지고, 해는 많아야 하나이다.

$T = \infty$일 때는 $u$를 모든 실수 $T_1 > 0$의 $E_{T_1}$로 제한해 위의 결과를 쓴다. $-\frac{1}{T_1} \le c'(\xi)$가 모든 $T_1$에서 성립하므로 $0 \le c'(\xi)$이다.

**존재.** $T$가 실수이고 모든 $\xi$에서 $-\frac{1}{T} \le c'(\xi)$라 하자. 버거스 (4)에 의해 초깃값이 $c$인 $E_T$ 위의 버거스 방정식의 해 $v$가 있다. $y(x, t) = x - t\,v(x, t)$, $u = f \circ y$로 둔다. $u$는 $E_T$에서 연속이고 $G_T$에서 연속미분가능하며 $u(x, 0) = f(x)$이다. 버거스 (1)에 의해 $0 < t$일 때 $c(y(x, t)) = v(x, t)$이고, 이 식은 $t = 0$에서도 맞으므로 $E_T$에서 $F'(u) = v$이다. $G_T$에서
$$
\begin{aligned}
&\partial_2 y + v\,\partial_1 y \\
&\quad = (-v - t\,\partial_2 v) + v(1 - t\,\partial_1 v) \\
&\quad = -t(\partial_2 v + v\,\partial_1 v) = 0
\end{aligned}
$$
이므로 $\partial_2 u + F'(u)\,\partial_1 u = f'(y)(\partial_2 y + v\,\partial_1 y) = 0$이다. 곧 $u$는 매끄러운 해이다.

$T = \infty$이고 $0 \le c'$이면 자연수 $k$마다 $E_k$ 위의 매끄러운 해가 하나 있고, 유일성에 의해 이것들은 겹치는 곳에서 같다. 이어 붙인 함수가 $E_\infty$ 위의 매끄러운 해이다.

모든 $\xi$에서 $-\frac{1}{T} \le c'(\xi)$인 것은 $m > -\infty$이고 $-\frac{1}{T} \le m$인 것과 같다. $m \ge 0$이면 모든 $T$에서 그렇고, $m < 0$이면 정확히 $T \le -\frac{1}{m}$일 때 그렇다. 이로써 (1)이 증명되었고, (3)의 첫 문장과 (4)도 나온다.

**(2).** 버거스 (3)의 (ii)에 의해 $0 < 1 + t\,c'(\xi)$이다($T = \infty$이면 $t$보다 큰 실수를 $T$로 쓴다). $u(\sigma_t(\xi), t) = f(\xi)$의 양쪽을 $\xi$로 미분하면 $\partial_1 u(\sigma_t(\xi), t)\,(1 + t\,c'(\xi)) = f'(\xi)$이다.

**(3)의 둘째 문장.** $m < 0$이므로 $c'(\xi) = F''(f(\xi))f'(\xi) < 0$인 $\xi$가 있고, 따라서 $\beta > 0$이다. $0 < t < T^*$라 하자. (2)와 $u(\sigma_t(\xi), t) = f(\xi)$에 의해
$$
\begin{aligned}
&F''(f(\xi))\,\partial_1 u(\sigma_t(\xi), t) \\
&\quad = \frac{c'(\xi)}{1 + t\,c'(\xi)}
\end{aligned}
$$
이므로 $|\partial_1 u(\sigma_t(\xi), t)| \ge \frac{1}{\beta}\bigl|\frac{c'(\xi)}{1 + t\,c'(\xi)}\bigr|$이다. $c'(\xi)$의 값을 $m$에 얼마든지 가깝게 할 수 있고, $m > -\frac{1}{t}$이므로 $s$에서의 값이 $\frac{s}{1 + ts}$인 함수는 $m$에서 연속이다. 그래서 왼쪽의 상한은
$$
\begin{aligned}
&\frac{1}{\beta}\Bigl|\frac{m}{1 + tm}\Bigr| = \frac{1}{\beta}\cdot\frac{1}{-1/m - t} \\
&\quad = \frac{1}{\beta\,(T^* - t)}
\end{aligned}
$$
이상이다.
:::

## 예시와 반례

:::example[사인 곡선이 가팔라진다]
$F(s) = \frac{1}{2}s^2$이고 $f(x) = -\sin x$라 합시다. $c = f$이고 $c'(\xi) = -\cos\xi$이므로 $m = -1$, $T^* = 1$입니다. $\xi = 0$에서 나온 특성직선은 $x = 0$이고, (2)에 의해 $\partial_1 u(0, t) = -\frac{1}{1 - t}$입니다. $F'' = 1$이므로 $\beta = 1$로 둘 수 있고, (3)의 하계가 바로 이 점에서 이루어집니다. 값은 $|u| \le 1$로 남습니다.
:::

:::example[앞이 막힌 길]
교통 흐름 $F(\rho) = \rho(1 - \rho)$에서 $c = 1 - 2f$이고 $c' = -2f'$입니다. 앞으로 갈수록 밀도가 커지는 곳($f' > 0$)에서 기울기가 가팔라지고, 앞으로 갈수록 길이 비면 눕습니다. $f(x) = \frac{1}{2} + \frac{x}{2\sqrt{1 + x^2}}$이면 $f'(x) = \frac{1}{2}(1 + x^2)^{-3/2}$이고 $c'$의 가장 작은 값은 $x = 0$에서의 $-1$이므로 $T^* = 1$입니다.
:::

:::example[유량함수가 일차식이면 폭발하지 않는다]
$F(s) = as + b$이면 $c$는 상수 $a$이고 $c' = 0$이므로 $T^* = \infty$입니다. 해는 $u(x, t) = f(x - at)$이고 그래프는 모양을 바꾸지 않고 움직입니다. $f$가 상수일 때도 $c' = 0$이어서 $T^* = \infty$입니다.
:::

:::counterexample[하한이 이루어지지 않는 경우]
$F(s) = \frac{1}{2}s^2$이고 $f(x) = -\sqrt{1 + x^2}$이면 $c'(x) = -\frac{x}{\sqrt{1 + x^2}}$이고 하한은 $m = -1$이지만 $-1$은 값이 아닙니다. 그래도 $T^* = 1$입니다. 시각 $1$에서 $\sigma_1(\xi) = \xi - \sqrt{1 + \xi^2}$은 순증가이지만 언제나 음수여서, $x \ge 0$인 점 $(x, 1)$에는 어떤 특성직선도 닿지 않습니다.
:::

:::counterexample[초깃값이 유계여도 곧바로 깨질 수 있다]
$F(s) = \frac{1}{2}s^2$이고 $f(x) = \sin(x^2)$이면 $|f| \le 1$이지만 $c'(x) = 2x\cos(x^2)$은 아래로 유계가 아닙니다. $m = -\infty$이므로 아무리 짧은 시각에서도 매끄러운 해가 없습니다. 먼 곳일수록 더 일찍 깨지고, 모든 곳에 통하는 시각이 없기 때문입니다.
:::

## 확인 질문

:::check[$f$가 유계이면 왜 $m \le 0$인가?]
$m > 0$이면 모든 $\xi$에서 $c'(\xi) \ge m$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $c(\xi) \ge c(0) + m\xi$가 모든 $\xi > 0$에서 성립하고, $c$는 위로 유계가 아닙니다. 그러나 $f$가 유계이면 $c = F' \circ f$도 유계입니다. 그래서 $T^* = \infty$인 것은 정확히 $m = 0$, 곧 $c$가 단조증가일 때입니다.
:::

:::check[$F$가 볼록이고 $f$가 단조증가이면 매끄러운 해는 언제까지 있는가?]
모든 시각에서 있습니다. $F'' \ge 0$이고 $f' \ge 0$이므로 $c' = F''(f)f' \ge 0$이고 $T^* = \infty$입니다. 앞에 있는 값일수록 더 빨라서 서로 따라잡지 않습니다.
:::
