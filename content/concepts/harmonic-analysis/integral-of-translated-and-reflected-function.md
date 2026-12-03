---
title: 옮긴 함수와 뒤집은 함수의 적분
title_en: Integral of Translated and Reflected Functions
aliases: [적분의 평행이동 불변성, 적분의 반사, 평행이동한 함수의 적분, translation invariance of the integral, reflection of the integral]
kind: theorem
field: harmonic-analysis
msc: ["26A42", "42A99"]
level: undergrad
summary: "적분가능한 함수를 실수 s 만큼 옮긴 함수(x 에서의 값이 f(x − s))는 옮긴 구간에서 적분가능하고 적분이 같으며, 뒤집은 함수(x 에서의 값이 f(−x))도 뒤집은 구간에서 적분가능하고 적분이 같다. 실함수에서 다르부 합으로 증명하고, 복소수값 함수와 정의역이 ℝ 인 함수로 옮기며, 둘을 합친 ∫ h(c − t) dt 의 꼴을 진술한다. 함수의 연속을 가정하지 않는다."
requires: [function-composition, additivity-of-the-integral, changing-finitely-many-values, antiderivative-and-integral-of-power, linearity-of-the-integral, recursion-theorem, interval, real-number-arithmetic, order-properties-of-reals, real-valued-function, image-and-preimage, bounded-function, upper-bound-and-supremum, finite-sum-of-reals, rearranging-a-finite-sum, partition-of-an-interval, darboux-sums, riemann-integral, integrability-criterion, complex-number, complex-field, continuity-of-complex-operations, integral-of-complex-valued-function]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8.4소절 The Dirichlet kernel and approximate delta functions (p.201)"
    checked: original
    note: "출처는 디리클레 핵의 적분 꼴을 쓰면서 'As D_N and f are 2π-periodic, we may also change variables' 라고만 하고 s_N(f; x) = (1/2π)∫_{x−π}^{x+π} f(x − t)D_N(t)dt = (1/2π)∫_{−π}^{π} f(x − t)D_N(t)dt 를 적는다(p.201). 여기서 f 는 적분가능하기만 하므로 연속함수에 대한 변수 바꾸기는 그대로 쓸 수 없다. 이 항목은 옮기기와 뒤집기를 적분가능한 함수에 대해 다르부 합으로 증명한다."
  - ref: lebl-basic-analysis
    loc: "5.3.3소절 Change of variables, Theorem 5.3.5 (p.204); 5.3.4소절 Exercises, Exercise 5.3.10 (p.206)"
    checked: original
    note: "Theorem 5.3.5 는 연속미분가능한 g 와 연속인 f 에 대한 변수 바꾸기이다. g(x) = x − s 나 g(x) = −x 로 두면 연속인 f 에 대해 (1)과 (2)가 나오지만, 이 항목은 f 의 연속을 가정하지 않는다. Exercise 5.3.10 은 a > 0 과 연속인 f 에 대하여, f 가 홀함수(f(x) = −f(−x))이면 ∫_{−a}^{a} f = 0, 짝함수(f(x) = f(−x))이면 ∫_{−a}^{a} f = 2∫_0^a f 임을 보이게 한다. (2)의 뒤집기가 이 계산에 쓰이는 사실이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
닫힌구간은 [[interval]]의 것이고, 실함수와 그 값으로 함수를 정하는 것은 [[real-valued-function]]의 (1)의 것이다. 분할과 그 점은 [[partition-of-an-interval]], 다르부 합 $L(P, f)$, $U(P, f)$는 [[darboux-sums]], 실함수의 리만 적분가능과 $\int_a^b f$, "$[a, b]$에서 적분가능"은 [[riemann-integral]]의 것이다. 복소수값 함수의 적분가능, $\int_a^b g$, 정의역이 더 큰 함수의 적분과 적분 변수의 약속은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이고, $\operatorname{Re} g$, $\operatorname{Im} g$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말의 것이다. 아래에서 $a$, $b$는 $a < b$인 실수이고 $s$, $c$는 실수이다.

**옮긴 함수와 뒤집은 함수.** $f : [a, b] \to \mathbb{R}$를 함수라 하자. $x \in [a + s, b + s]$이면 $x - s \in [a, b]$이고, $x \in [-b, -a]$이면 $-x \in [a, b]$이다. 그래서 $f_s(x) = f(x - s)$로 정한 함수 $f_s : [a + s, b + s] \to \mathbb{R}$와 $f^{\vee}(x) = f(-x)$로 정한 함수 $f^{\vee} : [-b, -a] \to \mathbb{R}$가 있다. $f_s$를 $f$를 $s$만큼 **옮긴 함수**, $f^{\vee}$를 $f$를 **뒤집은 함수**라 한다. 함수 $g : [a, b] \to \mathbb{C}$에 대해서도 같은 식으로 $g_s : [a + s, b + s] \to \mathbb{C}$와 $g^{\vee} : [-b, -a] \to \mathbb{C}$를 정한다. 기호 $f_s$, $f^{\vee}$, $g_s$, $g^{\vee}$는 이 항목 안에서만 쓴다.

다음이 성립한다.

1. (옮기기) $f : [a, b] \to \mathbb{R}$가 적분가능하면 $f_s$는 적분가능하고
   $$
   \int_{a + s}^{b + s} f_s = \int_a^b f
   $$
   이다.
2. (뒤집기) $f : [a, b] \to \mathbb{R}$가 적분가능하면 $f^{\vee}$는 적분가능하고
   $$
   \int_{-b}^{-a} f^{\vee} = \int_a^b f
   $$
   이다.
3. (복소수값 함수) $g : [a, b] \to \mathbb{C}$가 적분가능하면 $g_s$와 $g^{\vee}$는 적분가능하고 $\int_{a + s}^{b + s} g_s = \int_a^b g$, $\int_{-b}^{-a} g^{\vee} = \int_a^b g$이다.
4. (정의역이 $\mathbb{R}$인 함수) $h : \mathbb{R} \to \mathbb{C}$가 $[a, b]$에서 적분가능하면, 다음 세 적분에서 피적분함수는 각각 적힌 구간에서 적분가능하고 등식이 성립한다.
   $$
   \begin{aligned}
   \int_{a + s}^{b + s} h(t - s)\,dt &= \int_a^b h, \\
   \int_{-b}^{-a} h(-t)\,dt &= \int_a^b h, \\
   \int_{c - b}^{c - a} h(c - t)\,dt &= \int_a^b h.
   \end{aligned}
   $$
   여기서 $\int_{a + s}^{b + s} h(t - s)\,dt$는 $t$에서의 값이 $h(t - s)$인 함수 $\mathbb{R} \to \mathbb{C}$의 $[a + s, b + s]$ 위의 적분이고, 나머지 둘도 같다. 실함수 $h : \mathbb{R} \to \mathbb{R}$가 $[a, b]$에서 적분가능하면 같은 세 등식이 [[riemann-integral]]의 (4)의 뜻으로 성립한다.
:::

:::english
Closed intervals are those of the entry on intervals, and real-valued functions and defining a function by its values are those of item (1) of the entry on real-valued functions. Partitions and their points are those of the entry on partitions of an interval, the Darboux sums $L(P, f)$, $U(P, f)$ are those of the entry on Darboux sums, and Riemann integrability of real-valued functions, $\int_a^b f$, and "integrable on $[a, b]$" are those of the entry on the Riemann integral. Integrability of complex-valued functions, $\int_a^b g$, integrals of functions with larger domains, and the convention on the variable of integration are those of the entry on the integral of a complex-valued function, and $\operatorname{Re} g$, $\operatorname{Im} g$ are those of the preamble of the entry on continuity of complex operations. Below, $a$, $b$ are real numbers with $a < b$, and $s$, $c$ are real numbers.

**Translated and reflected functions.** Let $f : [a, b] \to \mathbb{R}$ be a function. If $x \in [a + s, b + s]$ then $x - s \in [a, b]$, and if $x \in [-b, -a]$ then $-x \in [a, b]$. Hence there are the function $f_s : [a + s, b + s] \to \mathbb{R}$ defined by $f_s(x) = f(x - s)$ and the function $f^{\vee} : [-b, -a] \to \mathbb{R}$ defined by $f^{\vee}(x) = f(-x)$. We call $f_s$ the function obtained by **translating** $f$ by $s$, and $f^{\vee}$ the function obtained by **reflecting** $f$. For a function $g : [a, b] \to \mathbb{C}$ we define $g_s : [a + s, b + s] \to \mathbb{C}$ and $g^{\vee} : [-b, -a] \to \mathbb{C}$ by the same formulas. The symbols $f_s$, $f^{\vee}$, $g_s$, $g^{\vee}$ are used only within this entry.

The following hold.

1. (Translation) If $f : [a, b] \to \mathbb{R}$ is integrable, then $f_s$ is integrable and
   $$
   \int_{a + s}^{b + s} f_s = \int_a^b f.
   $$
2. (Reflection) If $f : [a, b] \to \mathbb{R}$ is integrable, then $f^{\vee}$ is integrable and
   $$
   \int_{-b}^{-a} f^{\vee} = \int_a^b f.
   $$
3. (Complex-valued functions) If $g : [a, b] \to \mathbb{C}$ is integrable, then $g_s$ and $g^{\vee}$ are integrable, and $\int_{a + s}^{b + s} g_s = \int_a^b g$, $\int_{-b}^{-a} g^{\vee} = \int_a^b g$.
4. (Functions with domain $\mathbb{R}$) If $h : \mathbb{R} \to \mathbb{C}$ is integrable on $[a, b]$, then in each of the following three integrals the integrand is integrable on the indicated interval and the equality holds.
   $$
   \begin{aligned}
   \int_{a + s}^{b + s} h(t - s)\,dt &= \int_a^b h, \\
   \int_{-b}^{-a} h(-t)\,dt &= \int_a^b h, \\
   \int_{c - b}^{c - a} h(c - t)\,dt &= \int_a^b h.
   \end{aligned}
   $$
   Here $\int_{a + s}^{b + s} h(t - s)\,dt$ is the integral over $[a + s, b + s]$ of the function $\mathbb{R} \to \mathbb{C}$ whose value at $t$ is $h(t - s)$, and likewise for the other two. If a real-valued function $h : \mathbb{R} \to \mathbb{R}$ is integrable on $[a, b]$, the same three equalities hold in the sense of item (4) of the entry on the Riemann integral.
:::

## 직관

넓이로 보면 당연한 이야기입니다. 그래프를 오른쪽으로 $s$만큼 밀면 그래프 아래의 넓이는 그대로이고, 좌우로 뒤집어도 그대로입니다. 증명에서는 이것을 다르부 합으로 옮깁니다. $[a, b]$의 분할을 통째로 $s$만큼 밀면 옮긴 구간의 분할이 되고, 작은 구간마다 옮긴 함수가 취하는 값의 집합이 원래 함수가 대응하는 작은 구간에서 취하는 값의 집합과 똑같습니다. 그래서 다르부 합이 항마다 같습니다. 뒤집기에서는 작은 구간의 순서가 거꾸로 되므로 합의 항을 거꾸로 늘어놓게 됩니다.

미적분에서는 이것을 치환 $u = t - s$로 얻지만, 이 사이트의 변수 바꾸기는 연속인 함수에 대한 것입니다. 푸리에 계수는 연속이 아닌 함수에도 쓰므로, 여기서는 적분가능하기만 하면 되는 꼴로 따로 증명합니다. $s = 0$이면 (1)은 $f_0 = f$라는 것일 뿐입니다.

## 증명

:::idea
$[a, b]$의 분할을 밀거나 뒤집어 새 구간의 분할을 만들고, 두 함수의 다르부 합이 같음을 보인 뒤 [[integrability-criterion|적분가능성 판정]]의 (4)를 쓴다.
:::

:::hint
작은 구간 $[x_{i-1} + s, x_i + s]$에서 $f_s$가 취하는 값의 집합은 $f([x_{i-1}, x_i])$와 같은 집합입니다.
:::

:::hint
(4)의 셋째 등식은 뒤집은 다음 $c$만큼 옮긴 것입니다.
:::

:::proof
"분할 (n)", "판정 (n)", "적분 (n)"은 [[partition-of-an-interval]], [[integrability-criterion]], [[riemann-integral]]의 번호이다.

**집합이 같다는 것.** $c' < d'$이고 $[c', d'] \subseteq [a, b]$이면 $f_s([c' + s, d' + s]) = f([c', d'])$이고 $f^{\vee}([-d', -c']) = f([c', d'])$이다. 실수 $y$에 대하여 $y \in [c' + s, d' + s]$인 것은 정확히 $y - s \in [c', d']$일 때이고, 그때 $f_s(y) = f(y - s)$이다. 따라서 왼쪽 집합의 원소 $f_s(y)$는 오른쪽 집합의 원소이고, 거꾸로 $x \in [c', d']$이면 $f(x) = f_s(x + s)$이며 $x + s \in [c' + s, d' + s]$이다. 뒤집기도 $y \in [-d', -c']$인 것이 정확히 $-y \in [c', d']$일 때라는 것에서 같다([[order-properties-of-reals|실수의 순서의 성질]]). 특히 $c' = a$, $d' = b$로 두면 $f_s([a + s, b + s]) = f([a, b]) = f^{\vee}([-b, -a])$이므로, $f$가 유계이면 $f_s$와 $f^{\vee}$도 유계이다.

**1의 증명.** $f$는 적분가능하므로 적분 (6)에 의해 유계이고, 따라서 $f_s$도 유계이다. $P$를 점이 $x_0, \dots, x_n$인 $[a, b]$의 분할이라 하자. $t_i = x_i + s$로 두면 $t_0 = a + s$, $t_n = b + s$이고, 분할 (1)에 의해 $i < j$이면 $t_i < t_j$이다. 분할 (5)에 의해 $P_s = \{x_i + s : 0 \le i \le n\}$은 $[a + s, b + s]$의 분할이고 그 점은 $x_i + s$이다. 그 $i$번째 작은 구간의 길이는 $(x_i + s) - (x_{i-1} + s) = \Delta x_i$이고, 앞 문단에 의해 $f_s([x_{i-1} + s, x_i + s]) = f([x_{i-1}, x_i])$이므로 $m_i(f_s) = m_i(f)$, $M_i(f_s) = M_i(f)$이다. [[finite-sum-of-reals|실수의 유한 합]]의 (4)에 의해
$$
\begin{gathered}
L(P_s, f_s) = L(P, f), \\
U(P_s, f_s) = U(P, f)
\end{gathered}
$$
이다. 양수 $\varepsilon$을 잡자. 판정 (1)에 의해 $U(P, f) - L(P, f) < \varepsilon$인 $[a, b]$의 분할 $P$가 있고, 적분 (1)에 의해 $L(P, f) \le \int_a^b f \le U(P, f)$이다. 따라서 $[a + s, b + s]$의 분할 $P_s$는 $L(P_s, f_s) \le \int_a^b f \le U(P_s, f_s)$이고 $U(P_s, f_s) - L(P_s, f_s) < \varepsilon$이다. 판정 (4)를 $f_s$와 $I = \int_a^b f$에 쓰면 $f_s$는 적분가능하고 $\int_{a + s}^{b + s} f_s = \int_a^b f$이다.

**2의 증명.** 앞과 같이 $f^{\vee}$는 유계이다. $P$를 점이 $x_0, \dots, x_n$인 $[a, b]$의 분할이라 하고 $0 \le j \le n$에서 $y_j = -x_{n-j}$로 두자. $y_0 = -b$, $y_n = -a$이고, $j < k$이면 $n - k < n - j$이므로 분할 (1)에 의해 $x_{n-k} < x_{n-j}$, 곧 $y_j < y_k$이다. 분할 (5)에 의해 $P^{-} = \{y_j : 0 \le j \le n\}$은 $[-b, -a]$의 분할이고 그 점은 $y_j$이다. $1 \le j \le n$이고 $i = n + 1 - j$이면 $1 \le i \le n$이고, $j$번째 작은 구간은 $[y_{j-1}, y_j] = [-x_i, -x_{i-1}]$이며 그 길이는 $x_i - x_{i-1} = \Delta x_i$이다. 첫 문단에 의해 $f^{\vee}([-x_i, -x_{i-1}]) = f([x_{i-1}, x_i])$이므로 $m_j(f^{\vee}) = m_{n+1-j}(f)$이다. [[rearranging-a-finite-sum|유한 합의 재배열]]의 (4)의 (i)를 $m = 1$로 쓰면
$$
\begin{aligned}
&L(P^{-}, f^{\vee}) \\
&\quad = \sum_{j=1}^{n} m_{n+1-j}(f)\,\Delta x_{n+1-j} \\
&\quad = \sum_{i=1}^{n} m_i(f)\,\Delta x_i = L(P, f)
\end{aligned}
$$
이고, 같은 계산으로 $U(P^{-}, f^{\vee}) = U(P, f)$이다. 나머지는 1의 증명의 마지막 문단에서 $P_s$를 $P^{-}$로 바꾼 것이다.

**3의 증명.** 모든 $x \in [a + s, b + s]$에서 $\operatorname{Re} g_s(x) = \operatorname{Re} g(x - s)$이므로 $\operatorname{Re}(g_s) = (\operatorname{Re} g)_s$이고, 같은 방식으로 $\operatorname{Im}(g_s) = (\operatorname{Im} g)_s$, $\operatorname{Re}(g^{\vee}) = (\operatorname{Re} g)^{-}$, $\operatorname{Im}(g^{\vee}) = (\operatorname{Im} g)^{-}$이다. $g$가 적분가능하면 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 정의에 의해 $\operatorname{Re} g$와 $\operatorname{Im} g$가 적분가능하므로, (1)과 (2)에 의해 위의 네 실함수가 적분가능하고 적분이 각각 $\int_a^b \operatorname{Re} g$, $\int_a^b \operatorname{Im} g$와 같다. 복소수값 함수의 적분의 정의에 의해 $g_s$와 $g^{\vee}$는 적분가능하고
$$
\begin{aligned}
\int_{a + s}^{b + s} g_s &= \int_a^b \operatorname{Re} g + \Bigl(\int_a^b \operatorname{Im} g\Bigr) i \\
&= \int_a^b g
\end{aligned}
$$
이며, $g^{\vee}$도 같다.

**4의 증명.** $g = h|_{[a, b]}$로 두면 $g$는 적분가능하다. $t$에서의 값이 $h(t - s)$인 함수 $\mathbb{R} \to \mathbb{C}$를 $[a + s, b + s]$로 제한한 것은, 모든 $t \in [a + s, b + s]$에서 값이 $h(t - s) = g(t - s) = g_s(t)$이므로 $g_s$이다. 같은 방식으로 $h(-t)$의 함수를 $[-b, -a]$로 제한한 것은 $g^{\vee}$이다. 따라서 첫째와 둘째 등식은 (3)이다. 셋째 등식은, 둘째 등식에 의해 $k(t) = h(-t)$로 정한 함수 $k : \mathbb{R} \to \mathbb{C}$가 $[-b, -a]$에서 적분가능하고 $\int_{-b}^{-a} k = \int_a^b h$이므로, 첫째 등식을 $k$와 구간 $[-b, -a]$와 옮기는 수 $c$에 쓰면 된다. $t$에서 $k(t - c) = h(c - t)$이고 옮긴 구간은 $[c - b, c - a]$이다. 실함수 $h$에 대해서는 (1), (2)를 같은 방식으로 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[계단 모양 함수를 옮기고 뒤집기]
$f : [0, 2] \to \mathbb{R}$를 $0 \le x < 1$이면 $f(x) = 1$, $1 \le x \le 2$이면 $f(x) = 3$으로 정합니다. $f$는 $x = 1$에서 연속이 아닙니다. $[0, 1]$에서 $f$는 값이 $1$인 상수함수와 $x = 1$ 한 점에서만 다르고 $[1, 2]$에서는 값이 $3$인 상수함수와 같으므로, [[changing-finitely-many-values]]의 (2)와 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (4)에 의해 $f$는 적분가능하고 $\int_0^2 f = 1 \cdot 1 + 3 \cdot 1 = 4$입니다. $s = 5$만큼 옮긴 함수 $f_5 : [5, 7] \to \mathbb{R}$는 $5 \le x < 6$에서 $1$, $6 \le x \le 7$에서 $3$이고, (1)에 의해 $\int_5^7 f_5 = 4$입니다. 뒤집은 함수 $f^{\vee} : [-2, 0] \to \mathbb{R}$는 $-2 \le x \le -1$에서 $3$, $-1 < x \le 0$에서 $1$이고, (2)에 의해 $\int_{-2}^{0} f^{\vee} = 4$입니다. 뒤집으면 값이 $3$인 조각이 왼쪽으로 가고, 끝점 $-1$에서의 값이 $3$이 됩니다.
:::

:::example[c − t 꼴로 옮긴 적분]
$h(t) = t^2$으로 정한 실함수 $h : \mathbb{R} \to \mathbb{R}$와 $[a, b] = [0, 1]$, $c = 3$을 생각합니다. [[antiderivative-and-integral-of-power|거듭제곱의 원시함수와 적분]]의 (3)에 의해 $\int_0^1 t^2\,dt = 1/3$이므로, (4)의 셋째 등식은 $\int_2^3 (3 - t)^2\,dt = 1/3$입니다. 전개해서 확인할 수도 있습니다. $(3 - t)^2 = 9 - 6t + t^2$이고, [[linearity-of-the-integral|적분의 선형성]]과 같은 항목의 (3)에 의해 $\int_2^3 (9 - 6t + t^2)\,dt = 9 - 6 \cdot \tfrac{9 - 4}{2} + \tfrac{27 - 8}{3} = 9 - 15 + \tfrac{19}{3} = \tfrac{1}{3}$입니다.
:::

## 확인 질문

:::check[$\int_{-3}^{-1} f(-t)\,dt$를 $f$의 적분으로 나타내면?]
$f : \mathbb{R} \to \mathbb{R}$가 $[1, 3]$에서 적분가능하면, (4)의 둘째 등식을 $a = 1$, $b = 3$으로 쓴 것이므로 $\int_1^3 f$입니다.
:::

:::check[$f$가 $[0, 1]$에서 적분가능할 때 $\int_{x - 1}^{x} f(x - t)\,dt$는 $x$에 따라 달라지는가?]
달라지지 않습니다. (4)의 셋째 등식을 $a = 0$, $b = 1$, $c = x$로 쓰면 이 적분은 $\int_0^1 f$입니다.
:::
