---
title: 코시의 평균값 정리
title_en: Cauchy's Mean Value Theorem
aliases: [코시 평균값 정리, 일반화된 평균값 정리, Cauchy's mean value theorem, generalized mean value theorem]
kind: theorem
field: real-analysis
msc: ["26A24"]
level: undergrad
summary: "a < b 이고 f, g : [a, b] → ℝ 가 연속이며 열린구간 (a, b) 에서 미분가능하면 (f(b) − f(a))g′(c) = (g(b) − g(a))f′(c) 인 c ∈ (a, b) 가 있다. g′ 가 0 이 되지 않으면 g 는 단사이고, 두 점 사이의 차의 비 (f(x) − f(t))/(g(x) − g(t)) 는 그 사이의 어떤 점에서의 f′/g′ 와 같으므로, f′/g′ 의 값이 모두 어떤 집합에 들면 차의 비도 그 집합에 든다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, derivative, differentiable-implies-continuous, derivative-rules, derivative-of-power, rolle-theorem, mean-value-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 4.2.3절 Mean value theorem, Theorem 4.2.5 와 그 앞 문단 (p.165); 4.2.6절 Exercises, Exercise 4.2.15 (p.170); 4.2.4절 Applications, Proposition 4.2.6 의 증명 (p.165)
    checked: original
    note: "출처의 Theorem 4.2.5(p.165)는 f, φ : [a, b] → ℝ 가 연속이고 (a, b) 에서 미분가능하면 (f(b) − f(a))φ′(c) = f′(c)(φ(b) − φ(a)) 인 c ∈ (a, b) 가 있다는 것이고, 이 항목의 (1)과 같다(출처의 φ 를 g 로 썼다). 출처는 정리 앞 문단에서 평균값 정리의 증명이 일반화된다며 보조함수 g(x) := (f(x) − f(b))(φ(b) − φ(a)) − (f(b) − f(a))(φ(x) − φ(b)) 를 들고 증명을 Exercise 4.2.15(p.170)로 둔다. 이 항목의 보조함수 h 는 출처의 것과 상수 f(b)(φ(b) − φ(a)) − (f(b) − f(a))φ(b) 만큼 다르고, 롤의 정리를 쓰는 것은 같다. (4)에서 두 점 x < t 사이의 닫힌구간으로 제한해 정리를 쓰는 것은 Proposition 4.2.6 의 증명(p.165)이 [x, y] ⊂ I 로 제한해 평균값 정리를 쓰는 것과 같은 방법이다."
  - ref: trench-real-analysis
    loc: "2.3절 Differentiable Functions of One Variable, 소절 Mean Value Theorems, Theorem 2.3.10 (Generalized Mean Value Theorem) 과 그 증명, Theorem 2.3.11 과 그 증명 (trench_real_analysis.tex:6404–6447); 2.4절 L'Hospital's Rule, Theorem 2.4.1 의 증명 (tex:6873–6902)"
    checked: original
    note: "출처의 Theorem 2.3.10(tex:6406)은 f, g 가 [a, b] 에서 연속이고 (a, b) 에서 미분가능하면 [g(b) − g(a)]f′(c) = [f(b) − f(a)]g′(c) 인 c ∈ (a, b) 가 있다는 것이고, (1)과 같다. 출처의 증명은 h(x) = [g(b) − g(a)]f(x) − [f(b) − f(a)]g(x) 가 h(a) = h(b) = g(b)f(a) − f(b)g(a) 를 만족한다는 것과 롤의 정리이고, 이 항목의 증명과 같은 보조함수이다. 이 항목은 h 의 연속과 미분가능을 derivative-rules 와 continuity-of-sum-and-product 의 번호로, h(a) = h(b) 를 전개해 보였다. 출처의 Theorem 2.3.11(평균값 정리, tex:6436)의 증명은 'Theorem 2.3.10 에 g(x) = x 를 쓴다'이고, 이 항목의 (2)이다. 이 사이트의 mean-value-theorem 은 롤의 정리로 따로 증명되어 있으므로 (2)는 두 진술이 맞는다는 것을 보이는 것이다. (3), (4), (5)는 출처 Theorem 2.4.1(로피탈의 법칙)의 증명(tex:6873–6902)이 x, t 마다 쓰는 것, 곧 g′ 가 (a, b) 에서 0 이 아니면 평균값 정리에 의해 g(x) − g(t) ≠ 0 이고 (f(x) − f(t))/(g(x) − g(t)) = f′(c)/g′(c) 인 c 가 x 와 t 사이에 있다는 것을 진술로 올린 것이다. 출처는 거기서 |f′(c)/g′(c) − L| < ε 인 점들에서 차의 비도 |… − L| < ε 를 만족한다고 적는데, (5)의 (iii)은 그 꼴을 '특히'의 첫 문장으로 적고, (3)–(5)의 '집합 E' 는 그 꼴을 E = {y : |y − L| < ε} 로 포함한다."
status: source-checked
added: 2026-11-29
---

:::statement
닫힌구간, 열린구간과 구간은 [[interval]]의 것이고, 실함수와 제한, 항등함수는 [[real-valued-function]]의 것이며, 연속과 연속함수는 [[continuous-function]]의 것이고, 미분가능, 미분계수와 "열린구간에서 미분가능하다"는 말은 [[derivative]]의 것이다. 나눗셈은 [[real-number-arithmetic]]의 것이다.

1. (**코시의 평균값 정리**, Cauchy's mean value theorem) $a < b$인 실수 $a$, $b$와 $f : [a, b] \to \mathbb{R}$, $g : [a, b] \to \mathbb{R}$에 대하여, $f$와 $g$가 연속함수이고 열린구간 $(a, b)$에서 미분가능하면
   $$
   \begin{aligned}
   &\bigl(f(b) - f(a)\bigr)\,g'(c) \\
   &\quad = \bigl(g(b) - g(a)\bigr)\,f'(c)
   \end{aligned}
   $$
   인 $c \in (a, b)$가 있다.
2. (평균값 정리와의 관계) (1)에서 $g$가 $[a, b]$ 위의 항등함수이면 모든 $c \in (a, b)$에서 $g'(c) = 1$이고 $g(b) - g(a) = b - a$이므로, (1)의 식은 $f(b) - f(a) = f'(c)\,(b - a)$가 된다. 곧 이때 (1)의 결론은 [[mean-value-theorem|평균값 정리]]의 결론과 같다.
3. (몫의 꼴) (1)의 가정에 더해 $(a, b)$의 모든 점 $x$에서 $g'(x) \ne 0$이라 하자. 그러면 $g(b) \ne g(a)$이고,
   $$
   \frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}
   $$
   인 $c \in (a, b)$가 있다. 따라서 $E$가 $\mathbb{R}$의 부분집합이고 $(a, b)$의 모든 점 $x$에서 $f'(x)/g'(x) \in E$이면 $\bigl(f(b) - f(a)\bigr)/\bigl(g(b) - g(a)\bigr) \in E$이다.
4. (구간의 두 점) $I$를 구간, $f : I \to \mathbb{R}$와 $g : I \to \mathbb{R}$를 연속함수라 하자. $x$, $t$가 $I$의 원소이고 $x < t$이며, $f$와 $g$가 열린구간 $(x, t)$에서 미분가능하고 $(x, t)$의 모든 점 $u$에서 $g'(u) \ne 0$이라 하자. 그러면 $g(x) \ne g(t)$이고,
   $$
   \begin{aligned}
   \frac{f(t) - f(x)}{g(t) - g(x)} &= \frac{f(x) - f(t)}{g(x) - g(t)} \\
   &= \frac{f'(c)}{g'(c)}
   \end{aligned}
   $$
   인 $c \in (x, t)$가 있다. 따라서 $E$가 $\mathbb{R}$의 부분집합이고 $(x, t)$의 모든 점 $u$에서 $f'(u)/g'(u) \in E$이면, 위의 차의 비는 $E$의 원소이다.
5. (두 점 꼴) $I$를 구간, $f : I \to \mathbb{R}$와 $g : I \to \mathbb{R}$를 미분가능한 함수라 하고, $I$의 모든 점 $u$에서 $g'(u) \ne 0$이라 하자.
   - (i) $g$는 단사이다. 곧 $x \ne t$인 $I$의 모든 원소 $x$, $t$에서 $g(x) \ne g(t)$이다.
   - (ii) $x \ne t$인 $I$의 원소 $x$, $t$마다, $x$와 $t$ 가운데 작은 것보다 크고 큰 것보다 작은 실수 $c$로서
     $$
     \frac{f(x) - f(t)}{g(x) - g(t)} = \frac{f'(c)}{g'(c)}
     $$
     인 것이 있다. 이 $c$는 $I$의 원소이다.
   - (iii) $K$가 $I$의 부분집합인 구간이고 $E$가 $\mathbb{R}$의 부분집합이며, $K$의 모든 점 $u$에서 $f'(u)/g'(u) \in E$라 하자. 그러면 $x \ne t$인 $K$의 모든 원소 $x$, $t$에서 $\bigl(f(x) - f(t)\bigr)/\bigl(g(x) - g(t)\bigr) \in E$이다. 특히 실수 $L$과 양의 실수 $\varepsilon$에 대하여 $K$의 모든 점 $u$에서 $|f'(u)/g'(u) - L| < \varepsilon$이면 $x \ne t$인 $K$의 모든 $x$, $t$에서 $\left|\bigl(f(x) - f(t)\bigr)/\bigl(g(x) - g(t)\bigr) - L\right| < \varepsilon$이고, 실수 $M$에 대하여 $K$의 모든 점 $u$에서 $M < f'(u)/g'(u)$이면 $x \ne t$인 $K$의 모든 $x$, $t$에서 $M < \bigl(f(x) - f(t)\bigr)/\bigl(g(x) - g(t)\bigr)$이다.
:::

:::english
Closed intervals, open intervals and intervals are as in the entry on intervals; real-valued functions, restrictions and identity functions as in the entry on real-valued functions; continuity and continuous functions as in the entry on continuous functions; differentiability, derivatives and the phrase "differentiable on an open interval" as in the entry on derivatives. Division is as in the entry on real-number arithmetic.

1. (**Cauchy's mean value theorem**) Let $a < b$ be real numbers and $f : [a, b] \to \mathbb{R}$, $g : [a, b] \to \mathbb{R}$. If $f$ and $g$ are continuous functions differentiable on the open interval $(a, b)$, then there is $c \in (a, b)$ such that
   $$
   \begin{aligned}
   &\bigl(f(b) - f(a)\bigr)\,g'(c) \\
   &\quad = \bigl(g(b) - g(a)\bigr)\,f'(c).
   \end{aligned}
   $$
2. (Relation to the mean value theorem) If in (1) $g$ is the identity function on $[a, b]$, then $g'(c) = 1$ for every $c \in (a, b)$ and $g(b) - g(a) = b - a$, so the equation in (1) becomes $f(b) - f(a) = f'(c)\,(b - a)$. That is, in this case the conclusion of (1) is the conclusion of the mean value theorem.
3. (Quotient form) In addition to the hypotheses of (1), suppose $g'(x) \ne 0$ for every point $x$ of $(a, b)$. Then $g(b) \ne g(a)$, and there is $c \in (a, b)$ such that
   $$
   \frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}.
   $$
   Hence, if $E$ is a subset of $\mathbb{R}$ and $f'(x)/g'(x) \in E$ for every point $x$ of $(a, b)$, then $\bigl(f(b) - f(a)\bigr)/\bigl(g(b) - g(a)\bigr) \in E$.
4. (Two points of an interval) Let $I$ be an interval and $f : I \to \mathbb{R}$, $g : I \to \mathbb{R}$ continuous functions. Suppose $x$ and $t$ are elements of $I$ with $x < t$, that $f$ and $g$ are differentiable on the open interval $(x, t)$, and that $g'(u) \ne 0$ for every point $u$ of $(x, t)$. Then $g(x) \ne g(t)$, and there is $c \in (x, t)$ such that
   $$
   \begin{aligned}
   \frac{f(t) - f(x)}{g(t) - g(x)} &= \frac{f(x) - f(t)}{g(x) - g(t)} \\
   &= \frac{f'(c)}{g'(c)}.
   \end{aligned}
   $$
   Hence, if $E$ is a subset of $\mathbb{R}$ and $f'(u)/g'(u) \in E$ for every point $u$ of $(x, t)$, then the above quotient of differences is an element of $E$.
5. (Two-point form) Let $I$ be an interval, $f : I \to \mathbb{R}$ and $g : I \to \mathbb{R}$ differentiable functions, and suppose $g'(u) \ne 0$ for every point $u$ of $I$.
   - (i) $g$ is injective; that is, $g(x) \ne g(t)$ for all elements $x \ne t$ of $I$.
   - (ii) For all elements $x \ne t$ of $I$ there is a real number $c$, larger than the smaller and smaller than the larger of $x$ and $t$, such that
     $$
     \frac{f(x) - f(t)}{g(x) - g(t)} = \frac{f'(c)}{g'(c)}.
     $$
     This $c$ is an element of $I$.
   - (iii) Let $K$ be an interval that is a subset of $I$, let $E$ be a subset of $\mathbb{R}$, and suppose $f'(u)/g'(u) \in E$ for every point $u$ of $K$. Then $\bigl(f(x) - f(t)\bigr)/\bigl(g(x) - g(t)\bigr) \in E$ for all elements $x \ne t$ of $K$. In particular, for a real number $L$ and a positive real number $\varepsilon$, if $|f'(u)/g'(u) - L| < \varepsilon$ for every point $u$ of $K$, then $\left|\bigl(f(x) - f(t)\bigr)/\bigl(g(x) - g(t)\bigr) - L\right| < \varepsilon$ for all $x \ne t$ in $K$; and for a real number $M$, if $M < f'(u)/g'(u)$ for every point $u$ of $K$, then $M < \bigl(f(x) - f(t)\bigr)/\bigl(g(x) - g(t)\bigr)$ for all $x \ne t$ in $K$.
:::

## 직관

평면 위를 움직이는 점이 시각 $s$에 $\bigl(g(s), f(s)\bigr)$에 있다고 생각해 봅시다. 시각 $a$에서 $b$까지 가로로는 $g(b) - g(a)$, 세로로는 $f(b) - f(a)$만큼 움직였습니다. (1)은 그 사이 어느 시각 $c$에서 점이 움직이는 방향이 처음 위치와 마지막 위치를 잇는 선분과 나란하다는 말입니다. 시각 $c$에서 가로 빠르기는 $g'(c)$, 세로 빠르기는 $f'(c)$이고, 두 방향 $\bigl(g(b) - g(a), f(b) - f(a)\bigr)$와 $\bigl(g'(c), f'(c)\bigr)$가 나란하다는 것을 나눗셈 없이 쓴 식이 (1)의 식입니다. 비유가 맞지 않는 곳은, 두 빠르기가 모두 $0$인 시각 $c$에서도, 처음 위치와 마지막 위치가 같을 때도 (1)의 식이 성립한다는 점입니다. 앞의 경우에는 "움직이는 방향"이, 뒤의 경우에는 "잇는 선분"의 방향이 정해지지 않습니다.

가로 위치가 시각 자신, 곧 $g(s) = s$이면 점의 자취는 $f$의 그래프이고 (1)은 [[mean-value-theorem|평균값 정리]]가 됩니다. 그것이 (2)입니다.

(1)은 $f$와 $g$에 평균값 정리를 따로 쓴 것과 다릅니다. 따로 쓰면 $f$에서 얻는 점과 $g$에서 얻는 점이 다를 수 있습니다(아래 첫째 예시). (1)은 두 함수에 **같은** 점 $c$를 줍니다. 그래서 $g'$가 $0$이 되지 않을 때 차의 비 $\bigl(f(b) - f(a)\bigr)/\bigl(g(b) - g(a)\bigr)$를 한 점에서의 도함수의 비로 바꿀 수 있고, (3), (4), (5)는 그것을 "도함수의 비가 모두 어떤 집합에 들면 차의 비도 그 집합에 든다"는 꼴로 적은 것입니다. 점 $c$가 무엇인지는 알 필요가 없고, 두 점 $x < t$마다 따로 쓸 수 있습니다.

## 증명

:::idea
$h(s) = \bigl(g(b) - g(a)\bigr) f(s) - \bigl(f(b) - f(a)\bigr) g(s)$로 두면 $h(a) = h(b)$이므로 [[rolle-theorem|롤의 정리]]를 쓸 수 있다. (3)의 $g(b) \ne g(a)$는 $g$에 평균값 정리를 쓴 것이다.
:::

:::hint
$h(a)$와 $h(b)$를 전개하면 둘 다 $g(b)f(a) - f(b)g(a)$가 된다.
:::

:::hint
(4)는 $f$와 $g$를 닫힌구간 $[x, t]$로 제한해 (3)을 쓰면 된다. 구간으로 제한해도 연속과 $(x, t)$의 점에서의 미분계수는 바뀌지 않는다.
:::

:::proof
(K…)는 [[real-number-arithmetic]]의 진술이고, "순서 성질 (3)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이다. $a < b$이면 순서 성질 (3)의 (i)과 (1)의 (i)에 의해 $b - a \ne 0$이다.

**1의 증명.** $k = g(b) - g(a)$, $m = f(b) - f(a)$로 두고, [[real-valued-function]]의 (4)로 $h = kf - mg$, 곧 $h(s) = k\,f(s) - m\,g(s)$로 정한 함수 $h : [a, b] \to \mathbb{R}$를 생각한다.

- **연속.** $f$, $g$가 연속함수이므로 [[continuity-of-sum-and-product|연속함수의 연산]]의 (3)에 의해 $kf$, $mg$가 연속함수이고, 다시 (3)에 의해 $h = kf - mg$가 연속함수이다.
- **미분가능.** $a < s < b$이면 가정에 의해 $f$와 $g$가 $s$에서 미분가능하다. [[derivative-rules|미분의 연산]]의 (1)에 의해 $kf$와 $mg$가 $s$에서 미분가능하고 $(kf)'(s) = k\,f'(s)$, $(mg)'(s) = m\,g'(s)$이며, 미분의 연산의 (3)에 의해 $h$는 $s$에서 미분가능하고 $h'(s) = k\,f'(s) - m\,g'(s)$이다. 따라서 $h$는 $(a, b)$에서 미분가능하다. 여기서 미분의 연산은 구간 위의 함수에 대한 것이고, $[a, b]$는 [[interval]]의 (1)에 의해 구간이다.
- **양 끝 값.** (K1)–(K3), (K12)에 의해
  $$
  \begin{aligned}
  h(a) &= \bigl(g(b) - g(a)\bigr) f(a) \\
  &\qquad - \bigl(f(b) - f(a)\bigr) g(a) \\
  &= g(b)f(a) - g(a)f(a) \\
  &\qquad - f(b)g(a) + f(a)g(a) \\
  &= g(b)f(a) - f(b)g(a), \\
  h(b) &= \bigl(g(b) - g(a)\bigr) f(b) \\
  &\qquad - \bigl(f(b) - f(a)\bigr) g(b) \\
  &= g(b)f(b) - g(a)f(b) \\
  &\qquad - f(b)g(b) + f(a)g(b) \\
  &= g(b)f(a) - f(b)g(a)
  \end{aligned}
  $$
  이다. 첫 식에서는 $-g(a)f(a) + f(a)g(a) = 0$을, 둘째 식에서는 $g(b)f(b) - f(b)g(b) = 0$을 (K1), (K5)로 지웠다. 따라서 $h(a) = h(b)$이다.

[[rolle-theorem|롤의 정리]]에 의해 $h'(c) = 0$인 $c \in (a, b)$가 있다. 곧 $k\,f'(c) - m\,g'(c) = 0$이고, (K12)의 (v)에 의해 $k\,f'(c) = m\,g'(c)$이다. (K1)에 의해 이것은 $\bigl(f(b) - f(a)\bigr) g'(c) = \bigl(g(b) - g(a)\bigr) f'(c)$이다.

**2의 증명.** $g = i_{[a,b]}$이면 [[real-valued-function]]의 (3)에 의해 모든 $s$에서 $g(s) = s$이므로 $g(b) - g(a) = b - a$이다. [[derivative]]의 (1)에 의해 $g$는 미분가능한 함수이고 모든 점에서 $g'(c) = 1$이다. 또 [[differentiable-implies-continuous|미분가능하면 연속]]의 (2)에 의해 $g$는 연속함수이므로 (1)의 가정이 $f$에 대한 가정만으로 성립한다. (1)의 식에 $g'(c) = 1$을 넣으면 (K4)와 (K1)에 의해 $f(b) - f(a) = f'(c)\,(b - a)$이다.

**3의 증명.** $g$에 [[mean-value-theorem|평균값 정리]]를 쓰면 $g(b) - g(a) = g'(c_0)(b - a)$인 $c_0 \in (a, b)$가 있다. 가정에 의해 $g'(c_0) \ne 0$이고 $b - a \ne 0$이므로 (K12)의 (vi)에 의해 $g(b) - g(a) \ne 0$이고, (K12)의 (v)에 의해 $g(b) \ne g(a)$이다.

(1)이 주는 $c \in (a, b)$를 잡는다. $k = g(b) - g(a) \ne 0$이고 가정에 의해 $g'(c) \ne 0$이다. (1)의 식 $m\,g'(c) = k\,f'(c)$의 양변에 $k^{-1} g'(c)^{-1}$을 곱하면 (K1), (K2), (K8)의 (iii), (K4)에 의해
$$
m\,k^{-1} = f'(c)\,g'(c)^{-1}
$$
이다. 나눗셈의 정의에 의해 이것이 $m/k = f'(c)/g'(c)$이다. 마지막 문장: $c \in (a, b)$이므로 가정에 의해 $f'(c)/g'(c) \in E$이고, 이것이 $m/k$와 같은 수이다.

**4의 증명.** [[interval]]의 (4)에 의해 $J = [x, t] \subseteq I$이고, [[interval]]의 (1)에 의해 $J$는 구간이며, [[interval]]의 (3)에 의해 $(x, t) \subseteq J$이다. $F = f|_J$, $G = g|_J$로 둔다([[real-valued-function]]의 (6)). [[continuous-function]]의 (5)에 의해 $F$와 $G$는 연속함수이다. $x < u < t$이면 가정에 의해 $f$와 $g$가 $u$에서 미분가능하므로, [[derivative]]의 (2)에 의해 $F$와 $G$도 $u$에서 미분가능하고 $F'(u) = f'(u)$, $G'(u) = g'(u)$이다. 따라서 $F$와 $G$는 $(x, t)$에서 미분가능하고, $(x, t)$의 모든 점 $u$에서 $G'(u) = g'(u) \ne 0$이다. 또 $F(x) = f(x)$, $F(t) = f(t)$, $G(x) = g(x)$, $G(t) = g(t)$이다.

(3)을 $a = x$, $b = t$와 $F$, $G$에 쓰면 $g(t) \ne g(x)$이고 $\bigl(f(t) - f(x)\bigr)/\bigl(g(t) - g(x)\bigr) = f'(c)/g'(c)$인 $c \in (x, t)$가 있다. 가운데 식이 같은 수라는 것은 다음과 같다. $v = g(t) - g(x)$, $w = f(t) - f(x)$로 두면 (K12)의 (iv)와 (K9)에 의해 $g(x) - g(t) = -v$, $f(x) - f(t) = -w$이다. $-v = 0$이면 (K9)에 의해 $v = -(-v) = -0 = 0$이 되므로($-0 = 0$은 (K4)의 $0 + 0 = 0$과 (K8)의 (ii)) $-v \ne 0$이다. (K12)의 (iii)에 의해 $(-v)\bigl(-(v^{-1})\bigr) = v\,v^{-1} = 1$이므로 (K8)의 (iii)에 의해 $(-v)^{-1} = -(v^{-1})$이고, 다시 (K12)의 (iii)에 의해 $(-w)(-v)^{-1} = (-w)\bigl(-(v^{-1})\bigr) = w\,v^{-1}$이다. 마지막 문장은 (3)의 마지막 문장을 $F$, $G$에 쓴 것이다. 그 가정 "$(x, t)$의 모든 점에서 $F'(u)/G'(u) \in E$"는 $F'(u) = f'(u)$, $G'(u) = g'(u)$이므로 주어진 가정과 같다.

**5의 증명.** [[differentiable-implies-continuous|미분가능하면 연속]]의 (2)에 의해 $f$와 $g$는 연속함수이다. $x \ne t$인 $I$의 원소 $x$, $t$를 잡는다. [[real-order-axioms]]의 (W1)에 의해 $x < t$이거나 $t < x$이다. 작은 쪽을 $x'$, 큰 쪽을 $x''$로 두면 $x' < x''$이고 $\{x', x''\} = \{x, t\}$이다. $f$와 $g$는 $I$의 모든 점에서 미분가능하므로 [[interval]]의 (4), (3)에 의해 $(x', x'') \subseteq I$의 모든 점에서 미분가능하고, 그 모든 점에서 $g' \ne 0$이다. (4)를 $x'$, $x''$에 쓰면 $g(x') \ne g(x'')$, 곧 $g(x) \ne g(t)$이고, $(f(x'') - f(x'))/(g(x'') - g(x')) = (f(x') - f(x''))/(g(x') - g(x'')) = f'(c)/g'(c)$인 $c \in (x', x'')$가 있다. 앞의 두 식 가운데 하나가 $(f(x) - f(t))/(g(x) - g(t))$이므로 (ii)가 성립하고, $x' < c < x''$이고 $x'$, $x''$가 $I$의 원소이므로 [[interval]]의 구간의 정의 (ii)에 의해 $c \in I$이다. 이것으로 (i)과 (ii)를 보였다.

(iii) $x \ne t$인 $K$의 원소 $x$, $t$를 잡고 (ii)의 $c$를 잡는다. $x$, $t$가 $K$의 원소이고 $c$가 둘 사이에 있으므로, 구간의 정의 (ii)를 $K$에 쓰면 $c \in K$이다. 가정에 의해 $f'(c)/g'(c) \in E$이고 이것이 차의 비와 같다. "특히"의 두 문장은 $E = \{y \in \mathbb{R} : |y - L| < \varepsilon\}$, $E = \{y \in \mathbb{R} : M < y\}$로 둔 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[세제곱과 제곱에 같은 점]
$f = p_3|_{[0,1]}$, $g = p_2|_{[0,1]}$, 곧 $f(s) = s^3$, $g(s) = s^2$로 정한 $[0, 1]$ 위의 함수를 생각합니다. [[derivative-of-power|거듭제곱의 미분]]의 (2)에 의해 둘 다 미분가능한 함수이고 $f'(s) = 3s^2$, $g'(s) = 2s$이며, [[differentiable-implies-continuous|미분가능하면 연속]]의 (2)에 의해 연속함수입니다. $f(1) - f(0) = 1$, $g(1) - g(0) = 1$이므로 (1)의 식은 $1 \cdot 2c = 1 \cdot 3c^2$, 곧 $c(3c - 2) = 0$입니다. $c \in (0, 1)$이면 $c \ne 0$이므로 [[real-number-arithmetic]]의 (K10)에 의해 $3c - 2 = 0$, 곧 $c = 2/3$이고, 실제로 $2/3 \in (0, 1)$이며 $2 \cdot (2/3) = 4/3 = 3 \cdot (2/3)^2$입니다.

$f$와 $g$에 [[mean-value-theorem|평균값 정리]]를 따로 쓰면, $g$에서는 $2c = 1$이므로 점이 $1/2$ 하나뿐이고, 그 점에서 $f'(1/2) = 3/4 \ne 1$이므로 $1/2$은 $f$의 평균값 정리의 점이 아닙니다. 따로 얻은 두 점의 비로는 (1)의 식을 얻을 수 없고, (1)은 두 함수에 같은 점 $2/3$을 줍니다.
:::

:::counterexample[도함수 $g'$가 $0$이 되는 점이 있으면 몫의 꼴이 깨질 수 있다]
$f(s) = s^2$, $g(s) = s^3$으로 정한 $[-1, 1]$ 위의 함수를 생각합니다(위 예시처럼 [[derivative-of-power|거듭제곱의 미분]]의 (2)로 연속이고 미분가능하며 $f'(s) = 2s$, $g'(s) = 3s^2$). $f(1) - f(-1) = 1 - 1 = 0$이고 $g(1) - g(-1) = 1 - (-1) = 2$이므로 (1)의 식은 $0 \cdot 3c^2 = 2 \cdot 2c$, 곧 $c = 0$이고, 실제로 $c = 0 \in (-1, 1)$에서 (1)이 성립합니다. 그러나 차의 비는 $0/2 = 0$인데, $g'(c) \ne 0$인 $c \in (-1, 1)$, 곧 $c \ne 0$에서는 $f'(c)/g'(c) = 2c/(3c^2) = 2/(3c) \ne 0$입니다. 그래서 차의 비가 $f'(c)/g'(c)$와 같은 $c$는 없습니다. (3)의 가정 "$(a, b)$의 모든 점에서 $g'(x) \ne 0$"이 $0$에서 깨졌습니다.
:::

## 역사와 맥락

Lebl은 이 정리를 Cauchy's mean value theorem 이라 부르고, Trench는 Generalized Mean Value Theorem 이라 부릅니다.

## 확인 질문

:::check[$f(b) = f(a)$이고 $g(b) = g(a)$이면 (1)의 $c$로 어떤 점을 잡을 수 있는가?]
$(a, b)$의 어느 점이든 됩니다. $f(b) - f(a) = 0$이고 $g(b) - g(a) = 0$이므로 [[real-number-arithmetic]]의 (K9)에 의해 (1)의 식의 양변이 모든 $c$에서 $0$입니다. 이때 (1)의 식은 모든 $c$에서 성립하므로 $c$가 어디인지에 대해 알려 주는 것이 없습니다.
:::

:::check[$f(s) = s^3$, $g(s) = s^2$으로 정한 $[1, 2]$ 위의 함수에 (3)을 쓰면 차의 비는 어느 범위에 드는가?]
$(1, 2)$의 점 $x$에서 $g'(x) = 2x \ne 0$이고 $f'(x)/g'(x) = 3x^2/(2x) = 3x/2$이며, $1 < x < 2$이므로 $3/2 < 3x/2 < 3$입니다. $E = \{y \in \mathbb{R} : 3/2 < y < 3\}$로 두면 (3)에 의해 차의 비 $(8 - 1)/(4 - 1) = 7/3$은 $E$에 듭니다. 실제로 $3/2 < 7/3 < 3$입니다($9/6 < 14/6 < 18/6$).
:::
