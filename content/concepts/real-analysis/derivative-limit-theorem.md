---
title: 도함수의 한쪽 극한과 미분계수
title_en: One-Sided Limits of the Derivative and the Derivative
aliases: [도함수의 극한 정리, 끝점에서의 미분가능성, 도함수는 뛰지 않는다, derivative limit theorem, limit of the derivative]
kind: theorem
field: real-analysis
msc: ["26A24"]
level: undergrad
summary: 구간 위의 함수 f 가 c 의 오른쪽 점들에서 미분가능하고 c 에서 오른쪽에서 f(c) 로 수렴하며, 그 점들에서의 미분계수가 c 에서 오른쪽에서 L 로 수렴하면, f 의 c 에서의 오른쪽 미분계수는 L 이다. 왼쪽도 같고, 그래서 f 가 c 에서 연속이고 c 밖에서의 미분계수가 c 에서 L 로 수렴하면 f′(c) = L 이다. 미분가능한 함수의 도함수의 한쪽 극한은 있으면 그 점의 미분계수와 같다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, real-valued-function, cluster-point, limit-of-a-function, continuous-function, derivative, differentiable-implies-continuous, mean-value-theorem, finite-sums-of-functions, one-sided-limit, limit-and-one-sided-limits, one-sided-derivative]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: "4.2.4절 Applications 의 Proposition 4.2.10 과 그 앞 문장 (p.166), 그 뒤 문단 (p.167); 4.2.5절의 Example 4.2.12 (p.168–169); 4.2.6절 Exercises 의 Exercise 4.2.13, 4.2.14 (p.170)"
    checked: original
    note: "출처 Proposition 4.2.10(p.167)은 (i) f : [a, b) → ℝ 가 연속이고 (a, b) 에서 미분가능하며 lim_{x→a} f′(x) = L 이면 f 는 a 에서 미분가능하고 f′(a) = L, (ii) (a, b] 와 b 에서 같은 것이라고 진술하고, 바로 앞 문장(p.166)이 증명을 Exercise 4.2.13 에 맡긴다. 이 항목의 (3)이 c 가 I 의 최솟값·최댓값인 경우에 그것과 같은 내용이다. Exercise 4.2.13(p.170)은 a) 이 명제의 증명, b) f : (a, b) → ℝ 가 연속이고 c ∈ (a, b) 밖의 모든 점에서 미분가능하며 lim_{x→c} f′(x) = L 이면 f′(c) = L 이라는 것을 요구한다. b) 는 이 항목의 (3)의 c 가 안쪽 점인 경우이다. 출처에 증명이 없으므로 이 항목의 증명은 직접 썼다: 한쪽마다 평균값 정리로 차분몫을 한 점의 미분계수로 바꾸고, 그 점이 c 와 x 사이에 있다는 것으로 ε–δ 를 넘긴다(x 마다 그런 점이 '있다'는 것만 쓴다). 출처는 연속을 가정하고 이 항목의 (1), (2)는 그쪽에서 f(c) 로 수렴한다는 것만 가정한다. Proposition 4.2.10 뒤 문단(p.167)은 끝점에서 정의되지 않은 함수로 넓히는 것을 Exercise 4.2.14 에 맡기고, Exercise 4.2.14 c)(p.170)가 그것이다. 이 항목은 그 넓힘을 싣지 않는다. 4.2.5절의 Example 4.2.12(p.168–169)는 x ≠ 0 에서 (x sin(1/x))², 곧 x² sin²(1/x), 0 에서 0 인 함수가 모든 점에서 미분가능하지만 f′ 이 0 에서 연속이 아님을 보인다. 이 항목의 정리의 역이 성립하지 않는 예이고, sin 을 쓰므로 이 항목은 싣지 않는다."
  - ref: trench-real-analysis
    loc: "2.3절 Differentiable Functions of One Variable 의 소절 One-Sided Derivatives (trench_real_analysis.tex:6152–6174), Example 2.3.4 (tex:6177–6201)와 그 뒤 문단 (tex:6205–6212); 2.3절 연습문제 Exercise 2.3.4 (tex:6533–6555), Exercise 2.3.15 (tex:6621–6633), Exercise 2.3.22 (tex:6721–6724); 2.4절 L'Hospital's Rule 의 연습문제 Exercise 2.4.41 (tex:7442–7451); 답 부록 Answers to Selected Exercises 의 2.3.15, 2.3.22, 2.4.41 (tex:39470–39477, 39559–39561)"
    checked: original
    note: "출처 Exercise 2.4.41(tex:7442–7451)은 (a) f 가 x₀ 에서 연속이고 lim_{x→x₀} f′(x) 가 있으면 f′(x₀) 가 있고 f′ 이 x₀ 에서 연속이라는 것, (b) 연속 가정이 필요하다는 예를 요구한다. (a)는 이 항목의 (3)과 (4)의 마지막 문장과 같은 내용이다. Exercise 2.3.15(tex:6621–6633)는 (a) f′₊(a) 와 f′(a+) 가 둘 다 있으면 같다는 것, (b) f′(a+) 가 있어도 f′₊(a) 가 없는 예, (c) 빈칸을 채워 'f′(a+) 가 있고 f 가 a 에서 ___ 이면 f′₊(a) = f′(a+)' 를 정리로 만들라는 것이다. (c)가 이 항목의 (1)에 해당한다. 출처의 답 부록(Answers to Selected Exercises, tex:39470–39473)은 (b)에 x ≤ 0 이면 −1, x > 0 이면 1 인 함수를, (c)의 빈칸에 'continuous from the right' 를 준다. 이 항목의 (1)의 가정 'c 에서 오른쪽에서 f(c) 로 수렴한다' 가 그 빈칸과 같은 내용이다. Example 2.3.4 뒤의 문단(tex:6205–6209)은 Example 2.3.4 로 한쪽 미분계수와 도함수의 한쪽 극한이 다르다(f′₊(0) = 0 이지만 f′(0+) 가 없다)고 적는다. 이 항목의 (1)의 역이 성립하지 않는다는 뜻이고, 그 예는 sin 을 쓰므로 이 항목은 싣지 않는다. Exercise 2.3.22(tex:6721–6724)는 f′ 이 (a, b) 에 있고 x₀ 에서 뛰는 불연속을 갖는 예를 들거나 그런 함수가 없음을 보이라고 한다. 답 부록(tex:39476–39477)은 그런 함수가 없다고 하며 Theorem 2.3.9(도함수의 사잇값 성질)를 가리킨다. 이 항목의 (4)는 두 한쪽 극한이 있는 경우에 그 사잇값 성질 없이 같은 결론을 준다. 예시 '세제곱과 제곱을 이은 함수'의 함수는 왼쪽 조각이 출처 Example 2.3.4(tex:6177–6201, x ≤ 0 에서 x³)와 같고, 조각마다 미분하고 이은 점에서 따로 보는 방법은 출처 Exercise 2.3.4(tex:6533–6555, 이어 붙인 함수의 미분)와 같은 발상이다. 반례 '0 에서만 값이 1 인 함수'는 출처 Exercise 2.3.15 (b)와 Exercise 2.4.41 (b)가 요구하는 예, 그리고 답 부록이 그 둘에 준 예(tex:39470–39472 의 계단 함수, tex:39559–39561 의 x₀ 오른쪽에서만 1 을 더한 함수)와 같은 발상이다. 확인 질문 '미분가능한 함수의 도함수가 $c$에서 왼쪽 극한 $1$과 오른쪽 극한 $2$를 가질 수 있는가?'는 출처 Exercise 2.3.22 와 같은 물음이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 코시의 평균값 정리의 두 점 꼴을 진술에 올려 로피탈의 법칙이 그것만 쓰게 했고, 아벨의 두 정리는 부분합으로 바꾸어 더하기와 메르텐스 정리로 증명했다"
added: 2026-11-29
---

:::statement
구간은 [[interval]]의 것이고, 차분몫 $q_c$, 미분가능, 미분계수 $f'(c)$, "$A$에서 미분가능하다", 미분가능한 함수와 도함수 $f'$은 [[derivative]]의 것이다. 집합 $A_{<c}$, $A_{>c}$, 왼쪽·오른쪽에서 수렴한다는 것과 기호 $\lim_{x \to c^-}$, $\lim_{x \to c^+}$는 [[one-sided-limit|한쪽 극한]]의 것이고, 오른쪽·왼쪽 미분가능과 한쪽 미분계수 $f'_+(c)$, $f'_-(c)$는 [[one-sided-derivative|한쪽 미분계수]]의 것이며, 최솟값과 최댓값은 [[upper-bound-and-supremum]]의 것이다. $I$를 구간, $f : I \to \mathbb{R}$를 $I$ 위의 실함수, $c$를 $I$의 원소, $L$을 실수라 하자. $A \subseteq I$이고 $f$가 $A$에서 미분가능할 때, $A$의 점 $x$에서의 값이 $f'(x)$인 함수 $A \to \mathbb{R}$를 이 항목에서 $\varphi_A$로 쓴다.

1. (오른쪽) $c$가 $I$의 최댓값이 아니라 하자. $f$가 $I_{>c}$에서 미분가능하고 $c$에서 오른쪽에서 $f(c)$로 수렴하며, $\varphi_{I_{>c}}$가 $c$에서 오른쪽에서 $L$로 수렴하면, $f$는 $c$에서 오른쪽 미분가능하고 $f'_+(c) = L$이다.
2. (왼쪽) $c$가 $I$의 최솟값이 아니라 하자. $f$가 $I_{<c}$에서 미분가능하고 $c$에서 왼쪽에서 $f(c)$로 수렴하며, $\varphi_{I_{<c}}$가 $c$에서 왼쪽에서 $L$로 수렴하면, $f$는 $c$에서 왼쪽 미분가능하고 $f'_-(c) = L$이다.
3. (미분계수) $f$가 $c$에서 연속이고 $I - \{c\}$에서 미분가능하며, $\varphi_{I - \{c\}}$가 $c$에서 $L$로 수렴하면, $f$는 $c$에서 미분가능하고 $f'(c) = L$이다. 여기서 $c$는 $I - \{c\}$의 집적점이다.
4. (도함수의 한쪽 극한) $f$가 미분가능한 함수라 하자. $c$가 $I$의 최댓값이 아니고 도함수 $f'$이 $c$에서 오른쪽에서 $L$로 수렴하면 $L = f'(c)$이다. $c$가 $I$의 최솟값이 아니고 $f'$이 $c$에서 왼쪽에서 $L$로 수렴하면 $L = f'(c)$이다. 따라서 $f'$이 $c$에서 수렴하면 $f'$은 $c$에서 연속이다.
:::

:::english
Intervals are as in the entry on intervals, and the difference quotient $q_c$, differentiability, the derivative $f'(c)$, "differentiable on $A$", differentiable functions and the derivative $f'$ are as in the entry on derivatives. The sets $A_{<c}$, $A_{>c}$, convergence from the left and from the right, and the notation $\lim_{x \to c^-}$, $\lim_{x \to c^+}$ are as in the entry on one-sided limits, differentiability from the right and from the left and the one-sided derivatives $f'_+(c)$, $f'_-(c)$ are as in the entry on one-sided derivatives, and minimum and maximum are as in the entry on upper bounds and suprema. Let $I$ be an interval, $f : I \to \mathbb{R}$ a real function on $I$, $c$ an element of $I$ and $L$ a real number. When $A \subseteq I$ and $f$ is differentiable on $A$, we write $\varphi_A$ in this entry for the function $A \to \mathbb{R}$ whose value at a point $x$ of $A$ is $f'(x)$.

1. (Right side) Suppose $c$ is not the maximum of $I$. If $f$ is differentiable on $I_{>c}$, converges to $f(c)$ from the right at $c$, and $\varphi_{I_{>c}}$ converges to $L$ from the right at $c$, then $f$ is differentiable from the right at $c$ and $f'_+(c) = L$.
2. (Left side) Suppose $c$ is not the minimum of $I$. If $f$ is differentiable on $I_{<c}$, converges to $f(c)$ from the left at $c$, and $\varphi_{I_{<c}}$ converges to $L$ from the left at $c$, then $f$ is differentiable from the left at $c$ and $f'_-(c) = L$.
3. (The derivative) If $f$ is continuous at $c$, differentiable on $I - \{c\}$, and $\varphi_{I - \{c\}}$ converges to $L$ at $c$, then $f$ is differentiable at $c$ and $f'(c) = L$. Here $c$ is a cluster point of $I - \{c\}$.
4. (One-sided limits of a derivative) Suppose $f$ is a differentiable function. If $c$ is not the maximum of $I$ and the derivative $f'$ converges to $L$ from the right at $c$, then $L = f'(c)$. If $c$ is not the minimum of $I$ and $f'$ converges to $L$ from the left at $c$, then $L = f'(c)$. Consequently, if $f'$ converges at $c$, then $f'$ is continuous at $c$.
:::

## 직관

미분계수 $f'(c)$는 $c$에서의 차분몫의 극한이고, $c$ 밖의 점들에서의 미분계수와는 정의가 따로 있습니다. 이 정리는 둘을 잇습니다. $c$ 근처의 미분계수가 한 수 $L$로 모이고 $f$가 $c$에서 끊어지지 않으면, $c$에서의 미분계수도 $L$입니다. 그래서 조각마다 식이 다른 함수의 이은 점에서 미분계수를 구할 때, 차분몫을 직접 계산하는 대신 양쪽 조각의 도함수의 극한을 보아도 됩니다.

까닭은 [[mean-value-theorem|평균값 정리]]입니다. $c < x$이면 $c$와 $x$ 사이의 평균 기울기, 곧 차분몫 $q_c(x)$는 그 사이의 어떤 점 $\xi$에서의 미분계수 $f'(\xi)$와 같습니다. $x$가 $c$에 가까우면 $\xi$도 $c$에 가깝고, 그래서 $f'(\xi)$가 $L$에 가깝습니다. 비유하자면 짧은 구간을 달린 평균 속력은 그 구간 안의 어느 순간의 속력과 같으므로, $c$ 직후의 순간 속력들이 모두 $L$에 가까우면 출발 순간 $c$의 속력도 $L$이어야 한다는 것입니다. 비유가 맞지 않는 곳은, 속력은 늘 있지만 미분계수는 $c$에서 처음부터 있는지가 문제라는 것이고, 정리는 그 존재까지 결론으로 줍니다.

$f$가 $c$에서 그쪽에서 $f(c)$로 수렴한다는 가정은 평균값 정리를 $[c, x]$에 쓸 때, 곧 $f$를 $[c, x]$로 제한한 함수가 $c$에서 연속이라는 데에 쓰입니다. 이 가정을 빼면 반례가 있습니다. $c$에서만 값이 다른 함수가 그렇습니다(아래 반례 '0 에서만 값이 1 인 함수'). 거꾸로 "$f$가 $c$에서 미분가능하면 $c$ 밖의 미분계수가 $c$에서 수렴한다"는 이 정리가 말하지 않습니다. Lebl 과 Trench 의 책은 $\sin$을 쓰는 예로 이것이 거짓임을 보입니다. (4)는 그 대신 도함수가 한쪽 극한을 **가지면** 그것이 $f'(c)$라고 말합니다. 미분가능한 함수의 도함수는 "뛰는" 불연속을 갖지 않습니다.

## 증명

:::idea
$c < x$이면 평균값 정리로 $q_c(x) = f'(\xi)$인 $\xi$가 $c$와 $x$ 사이에 있다. $|x - c| < \delta$이면 $|\xi - c| < \delta$이므로, 미분계수의 한쪽 극한에서 받은 $\delta$가 그대로 차분몫의 한쪽 극한에 쓰인다. 왼쪽도 같고, 두 쪽을 합치면 (3), 미분가능한 함수에 쓰면 (4)이다.
:::

:::hint
(1)에서 $x \in I$, $c < x$이면 $J = [c, x]$로 두고 $f|_J$에 평균값 정리를 씁니다. $f|_J$가 $c$에서 연속이라는 것은 "$f$가 $c$에서 오른쪽에서 $f(c)$로 수렴한다"에서 나옵니다.
:::

:::proof
"순서 성질 (1)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이고, (K…)는 [[real-number-arithmetic]]의 진술이다. 한쪽 극한의 진술은 왼쪽에 대하여 적힌 [[one-sided-limit|한쪽 극한]]의 (1)–(7)과, 그것을 오른쪽으로 바꾼 그 항목의 (8)을 쓴다.

**1의 증명.** $c$가 $I$의 최댓값이 아니므로 [[one-sided-derivative|한쪽 미분계수]]의 (1)에 의해 $(I - \{c\})_{>c} = I_{>c}$이고 $c$는 $I_{>c}$의 집적점이다. $\varepsilon$을 양의 실수라 하자.

- (가) $\varphi_{I_{>c}}$가 $c$에서 오른쪽에서 $L$로 수렴하므로, [[one-sided-limit]]의 (8)로 바꾼 (1)에 의해 양의 실수 $\delta$가 있어 $u \in I_{>c}$이고 $c < u < c + \delta$인 모든 $u$에서 $|f'(u) - L| < \varepsilon$이다.
- (나) $f$가 $c$에서 오른쪽에서 $f(c)$로 수렴하므로, 같은 (1)에 의해 모든 양의 실수 $\varepsilon'$에 대하여 양의 실수 $\delta'$이 있어 $x' \in I$이고 $c < x' < c + \delta'$인 모든 $x'$에서 $|f(x') - f(c)| < \varepsilon'$이다.

$x \in I - \{c\}$이고 $c < x < c + \delta$라 하자. [[interval]]의 (4)에 의해 $J = [c, x]$는 $I$의 부분집합이고, $g = f|_J$로 둔다.

- (다) ($g$는 연속함수) $u \in J$이고 $c < u$이면 $u \in I_{>c}$이므로 $f$는 $u$에서 미분가능하고, [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (1)에 의해 $u$에서 연속이며, [[continuous-function]]의 (5)에 의해 $g$도 $u$에서 연속이다. $u = c$에서는, 양의 실수 $\varepsilon'$에 (나)의 $\delta'$을 잡으면, $u \in J$이고 $|u - c| < \delta'$인 $u$는 $u = c$이거나 $c < u < c + \delta'$이므로([[absolute-value]]의 (8)과 순서 성질 (1)의 (iii)) 어느 경우에나 $|g(u) - g(c)| < \varepsilon'$이다. 따라서 $g$는 $c$에서 연속이다.
- (라) ($g$는 $(c, x)$에서 미분가능) $c < u < x$이면 $u \in I_{>c}$이므로 $f$는 $u$에서 미분가능하고, [[derivative]]의 (2)에 의해 $g$도 $u$에서 미분가능하며 $g'(u) = f'(u)$이다.

[[mean-value-theorem|평균값 정리]]를 $g$에 쓰면 $f(x) - f(c) = f'(\xi)(x - c)$인 $\xi \in (c, x)$가 있다. $x - c \ne 0$이므로 (K…)에 의해 $q_c(x) = \bigl(f(x) - f(c)\bigr)(x - c)^{-1} = f'(\xi)$이다. $c < \xi < x < c + \delta$이고 $\xi \in J \subseteq I$이므로 $\xi \in I_{>c}$이고, (가)에 의해 $|q_c(x) - L| = |f'(\xi) - L| < \varepsilon$이다.

$\varepsilon$은 임의의 양수이고, $x \in I - \{c\}$이며 $c < x < c + \delta$인 모든 $x$에서 위가 성립하므로, [[one-sided-limit]]의 (8)로 바꾼 (1)을 $S = I - \{c\}$ 위의 $q_c$에 쓰면 $q_c$는 $c$에서 오른쪽에서 $L$로 수렴한다. 곧 [[one-sided-derivative]]의 정의에 의해 $f$는 $c$에서 오른쪽 미분가능하고 $f'_+(c) = L$이다.

**2의 증명.** 바뀌는 곳만 적는다. [[one-sided-derivative]]의 (1)에 의해 $(I - \{c\})_{<c} = I_{<c}$이고 $c$는 $I_{<c}$의 집적점이다. [[one-sided-limit]]의 (1)에 의해 $\delta$가 있어 $u \in I_{<c}$이고 $c - \delta < u < c$인 모든 $u$에서 $|f'(u) - L| < \varepsilon$이고, $f$가 왼쪽에서 $f(c)$로 수렴하므로 $\varepsilon'$마다 $\delta'$이 있어 $x' \in I$, $c - \delta' < x' < c$에서 $|f(x') - f(c)| < \varepsilon'$이다. $x \in I - \{c\}$이고 $c - \delta < x < c$이면 $J = [x, c] \subseteq I$이고, (다), (라)와 같은 논법으로 $g = f|_J$는 연속함수이며 $(x, c)$에서 미분가능하고 그 점들에서 $g'(u) = f'(u)$이다(이번에는 $u < c$인 점이 $I_{<c}$에 들고, $u = c$에서는 $u = c$이거나 $c - \delta' < u < c$이다). 평균값 정리를 $g$에 쓰면 $f(c) - f(x) = f'(\xi)(c - x)$인 $\xi \in (x, c)$가 있고, (K…)에 의해
$$
\begin{aligned}
q_c(x) &= \bigl(f(x) - f(c)\bigr)(x - c)^{-1} \\
&= \bigl(f(c) - f(x)\bigr)(c - x)^{-1} \\
&= f'(\xi)
\end{aligned}
$$
이다. $c - \delta < x < \xi < c$이므로 $\xi \in I_{<c}$이고 $|q_c(x) - L| < \varepsilon$이다. [[one-sided-limit]]의 (1)에 의해 $q_c$는 $c$에서 왼쪽에서 $L$로 수렴하고, $f$는 $c$에서 왼쪽 미분가능하며 $f'_-(c) = L$이다.

**3의 증명.** [[derivative]]의 정의 문단에 의해 $c$는 $I - \{c\}$의 집적점이다. $I$는 서로 다른 두 원소를 가지므로 $c$는 $I$의 최솟값이면서 최댓값일 수 없다([[upper-bound-and-supremum]]의 최솟값·최댓값의 정의와 순서 성질 (1)의 (ii)). [[continuous-function]]의 (3)과 [[cluster-point]]의 (6)에 의해 $f$는 $c$에서 $f(c)$로 수렴한다.

- $c$가 $I$의 최댓값이 아니면: [[one-sided-limit]]의 (8)로 바꾼 (2)의 (iii)에 의해 $c$는 $I_{>c}$의 집적점이다. [[limit-and-one-sided-limits|극한과 두 한쪽 극한]]의 (2)에 의해 $f$는 $c$에서 오른쪽에서 $f(c)$로 수렴하고, $\varphi_{I - \{c\}}$는 $c$에서 오른쪽에서 $L$로 수렴한다(그 정의역의 오른쪽 집합은 $(I - \{c\})_{>c} = I_{>c}$이다, [[one-sided-derivative]]의 (1)). 이 오른쪽 수렴은 정의에 의해 $\varphi_{I - \{c\}}$의 $I_{>c}$로의 제한, 곧 $\varphi_{I_{>c}}$의 수렴이다. $f$는 $I_{>c} \subseteq I - \{c\}$에서 미분가능하므로 (1)에 의해 $f$는 $c$에서 오른쪽 미분가능하고 $f'_+(c) = L$이다.
- $c$가 $I$의 최솟값이 아니면: 같은 방법으로 [[one-sided-limit]]의 (2)의 (iii)과 [[limit-and-one-sided-limits]]의 (2)와 (1)에 의해 $f$는 $c$에서 왼쪽 미분가능하고 $f'_-(c) = L$이다.

$c$가 $I$의 최솟값도 최댓값도 아니면 $x < c < y$인 $I$의 원소 $x$, $y$가 있고, [[one-sided-derivative]]의 (2)에 의해 $f$는 $c$에서 미분가능하고 $f'(c) = L$이다. $c$가 $I$의 최솟값이면 같은 항목의 (3)에 의해 $f$는 $c$에서 미분가능하고 $f'(c) = f'_+(c) = L$이며, 최댓값이면 $f'(c) = f'_-(c) = L$이다.

**4의 증명.** $f$는 $I$에서 미분가능하므로 [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (1)에 의해 $c$에서 연속이고, [[cluster-point]]의 (6)과 [[continuous-function]]의 (3)에 의해 $c$에서 $f(c)$로 수렴한다. $c$가 $I$의 최댓값이 아니면 앞 증명처럼 $c$는 $I_{>c}$의 집적점이고, [[limit-and-one-sided-limits]]의 (2)에 의해 $f$는 $c$에서 오른쪽에서 $f(c)$로 수렴한다. "$f'$이 $c$에서 오른쪽에서 $L$로 수렴한다"는 정의에 의해 $f'|_{I_{>c}} = \varphi_{I_{>c}}$가 $c$에서 $L$로 수렴한다는 것이다. 따라서 (1)에 의해 $f'_+(c) = L$이고, [[one-sided-derivative]]의 (4)에 의해 $f'_+(c) = f'(c)$이므로 $L = f'(c)$이다. 왼쪽은 (2)와 같은 항목의 (4)의 왼쪽 문장으로 같다.

$f'$이 $c$에서 실수 $L'$으로 수렴한다고 하자. $c$는 [[cluster-point]]의 (6)에 의해 $I$의 집적점이므로 [[limit-and-one-sided-limits]]의 (1)에 의해 $I_{<c}$나 $I_{>c}$의 집적점이다. 그쪽에 대하여 같은 항목의 (2)에 의해 $f'$은 $c$에서 그쪽에서 $L'$으로 수렴하고, 앞 문단에 의해 $L' = f'(c)$이다. [[continuous-function]]의 (3)에 의해 $f'$은 $c$에서 연속이다. $\blacksquare$
:::

## 예시와 반례

:::example[세제곱과 제곱을 이은 함수]
$x \le 0$이면 $f(x) = x^3$, $0 < x$이면 $f(x) = x^2$으로 정한 $f : \mathbb{R} \to \mathbb{R}$를 봅시다.

- **$0$이 아닌 점.** [[finite-sums-of-functions|함수의 유한 합]]의 (7)의 (iv)에 의해 $p(x) = x^3$, $h(x) = x^2$으로 정한 함수 $\mathbb{R} \to \mathbb{R}$는 미분가능하고 $p'(c) = 3c^2$, $h'(c) = 2c$입니다. $0 < c$이면 $|x - c| < c$인 $x$는 양수이므로 그런 $x \ne c$에서 $f$의 차분몫과 $h$의 차분몫이 같고, [[limit-of-a-function]]의 (5)에 의해 $f$는 $c$에서 미분가능하고 $f'(c) = 2c$입니다. 같은 방법으로 $c < 0$이면 $f'(c) = 3c^2$입니다.
- **$0$에서.** $|x| < 1$이면 $|x^3| \le |x|$이고 $x^2 \le |x|$이므로 $|f(x) - f(0)| \le |x|$이어서 $f$는 $0$에서 연속입니다. 또 $0 < |x| < 1$이면 $|\varphi_{\mathbb{R} - \{0\}}(x)|$는 $3x^2$이나 $2|x|$이므로 $3|x|$ 이하이고, $\varphi_{\mathbb{R} - \{0\}}$은 $0$에서 $0$으로 수렴합니다. (3)에 의해 $f'(0) = 0$입니다.

이제 $f$는 미분가능한 함수이고, $f'(x)$는 $x < 0$에서 $3x^2$, $x = 0$에서 $0$, $0 < x$에서 $2x$입니다. 위와 같은 이유로($3x^2$과 $2x$에 [[finite-sums-of-functions]]의 (7)의 (iv)) $f'$은 $0$이 아닌 점에서 미분가능하고 그 미분계수는 $x < 0$에서 $6x$, $0 < x$에서 $2$입니다. $f'$의 $\mathbb{R} - \{0\}$으로의 제한은 위의 $\varphi_{\mathbb{R} - \{0\}}$이고 $0$에서 $0 = f'(0)$으로 수렴하므로, [[limit-of-a-function]]의 (6)과 [[continuous-function]]의 (3)에 의해 $f'$은 $0$에서 연속이고(이것이 (4)의 마지막 문장의 경우입니다), [[limit-and-one-sided-limits]]의 (2)에 의해 양쪽에서 $f'(0)$으로 수렴합니다. $0 < x$에서 $f'$의 미분계수는 상수 $2$이므로 오른쪽에서 $2$로 수렴하고([[one-sided-limit]]의 (5)의 (i)), $x < 0$에서는 $|6x| \le 6|x|$이므로 왼쪽에서 $0$으로 수렴합니다. $f'$에 (1)과 (2)를 쓰면 $(f')'_+(0) = 2$, $(f')'_-(0) = 0$입니다. 두 한쪽 미분계수가 다르므로 [[one-sided-derivative]]의 (2)에 의해 $f'$은 $0$에서 미분가능하지 않습니다. 이처럼 (1)과 (2)는 한쪽씩 따로 쓸 수 있습니다.
:::

:::counterexample[0 에서만 값이 1 인 함수]
$f(0) = 1$이고 $0 < x \le 1$이면 $f(x) = 0$으로 정한 $f : [0, 1] \to \mathbb{R}$를 봅시다. $0 < c \le 1$이면 $|x - c| < c$인 $x \ne c$에서 $f$의 차분몫이 $0$이므로 [[limit-of-a-function]]의 (5)와 (4)에 의해 $f'(c) = 0$입니다. 그래서 $\varphi_{(0, 1]}$은 값이 $0$인 상수함수이고 $0$에서 오른쪽에서 $0$으로 수렴합니다.

그러나 $f$는 $0$에서 오른쪽 미분가능하지 않습니다. 오른쪽 미분가능하다면 [[one-sided-derivative]]의 (6)에 의해 $f$가 $0$에서 오른쪽에서 $f(0) = 1$로 수렴해야 하는데, $f|_{(0, 1]}$은 값이 $0$인 상수함수여서 오른쪽에서 $0$으로 수렴하고, [[one-sided-limit]]의 (3)(유일성)에 의해 $1 = 0$이 되기 때문입니다. 그래서 (1)의 가정 "$c$에서 오른쪽에서 $f(c)$로 수렴한다"는 뺄 수 없습니다.
:::

## 확인 질문

:::check[미분가능한 함수의 도함수가 $c$에서 왼쪽 극한 $1$과 오른쪽 극한 $2$를 가질 수 있는가?]
없습니다. $c$가 $I$의 최솟값도 최댓값도 아니어야 두 한쪽 극한을 말할 수 있고, 그때 (4)에 의해 두 한쪽 극한은 모두 $f'(c)$와 같으므로 $1 = f'(c) = 2$가 되어 모순입니다.
:::

:::check[예시 '세제곱과 제곱을 이은 함수'의 $f'$을 $J = \{x \in \mathbb{R} : 0 \le x\}$로 제한한 함수는 $0$에서 미분가능한가?]
그렇습니다. $0$은 $J$의 최솟값이고, [[one-sided-derivative]]의 (5)에 의해 $f'|_J$가 $0$에서 미분가능한 것은 정확히 $f'$이 $0$에서 오른쪽 미분가능할 때이며, 그 예시에서 $(f')'_+(0) = 2$였으므로 $(f'|_J)'(0) = 2$입니다.
:::
