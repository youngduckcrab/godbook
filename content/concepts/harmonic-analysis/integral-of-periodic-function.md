---
title: 주기함수의 적분
title_en: Integral of a Periodic Function
aliases: [한 주기 위의 적분, 주기 구간 위의 적분, integral over a period]
kind: theorem
field: harmonic-analysis
msc: ["26A42", "42A99"]
level: undergrad
summary: "p-주기함수가 한 주기 구간에서 적분가능하면 모든 닫힌구간에서 적분가능하고, 길이 p 인 어느 구간 위의 적분도 같으며, ℝ 에서 유계이다. f(x − t) 와 f(t − x) 를 t 의 함수로 본 것도 같은 주기 적분을 갖는다. 닫힌 주기 구간 위의 적분가능한 함수의 주기적 연장도 적분가능하고 적분이 같다."
requires: [interval, prime-number, real-number-arithmetic, order-properties-of-reals, well-ordering-principle, real-valued-function, bounded-function, partition-of-an-interval, riemann-integral, additivity-of-the-integral, changing-finitely-many-values, complex-number, complex-field, modulus-of-complex-number, continuity-of-complex-operations, integral-of-complex-valued-function, periodic-function, integral-of-translated-and-reflected-function]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8.4소절 The Dirichlet kernel and approximate delta functions (pp.200–201)"
    checked: original
    note: "출처는 이 소절부터 '2π-periodic and integrable on [−π, π]' 인 f : ℝ → ℂ 를 다루고(p.200), 디리클레 핵의 적분 꼴에서 'As D_N and f are 2π-periodic, we may also change variables' 라고만 하며 ∫_{x−π}^{x+π} 를 ∫_{−π}^{π} 로 바꾼다(p.201). 이 항목은 다른 구간에서의 적분가능성과 길이가 한 주기인 구간 위의 적분이 같다는 것을 일반 주기 p 로 (1)과 (3)에서 증명한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
$p$-주기, 주기함수, $p$-주기적 연장은 [[periodic-function]]의 것이고, 복소수값 함수의 적분가능, $\int_a^b g$, 정의역이 더 큰 함수가 "$[a, b]$에서 적분가능"하다는 것과 적분 변수의 약속은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. 실함수의 적분은 [[riemann-integral]]의 것이다. $\operatorname{Re} f$, $\operatorname{Im} f$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말의 것이고, 절댓값은 [[modulus-of-complex-number]]의 것이다. 아래에서 $p$는 양의 실수이고 $f : \mathbb{R} \to \mathbb{C}$는 $p$-주기함수이며, 어떤 실수 $a_0$에 대하여 $f$가 $[a_0, a_0 + p]$에서 적분가능하다고 하자.

1. (모든 구간에서 적분가능, 주기 적분) $\alpha < \beta$인 모든 실수 $\alpha$, $\beta$에 대하여 $f$는 $[\alpha, \beta]$에서 적분가능하다. 또 모든 실수 $a$에서
   $$
   \int_a^{a + p} f = \int_{a_0}^{a_0 + p} f
   $$
   이다. 특히 $f$가 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능하면 모든 실수 $a$에서 $\int_a^{a + 2\pi} f = \int_{-\pi}^{\pi} f$이다.
2. (유계) 모든 실수 $x$에서 $|f(x)| \le B$인 실수 $B$가 있다.
3. (옮기고 뒤집은 함수) $x$를 실수라 하자. $t$에서의 값이 $f(x - t)$인 함수와 $f(t - x)$인 함수 $\mathbb{R} \to \mathbb{C}$는 $p$-주기이고, (1)의 가정을 만족하며, 모든 실수 $a$에서
   $$
   \begin{aligned}
   \int_a^{a + p} f(x - t)\,dt &= \int_a^{a + p} f, \\
   \int_a^{a + p} f(t - x)\,dt &= \int_a^{a + p} f
   \end{aligned}
   $$
   이다. 특히 $p = 2\pi$이면 $\int_{-\pi}^{\pi} f(x - t)\,dt = \int_{-\pi}^{\pi} f(t)\,dt$이다.
4. (닫힌 주기 구간 위의 함수) $a$가 실수이고 $g_0 : [a, a + p] \to \mathbb{C}$가 적분가능하면, $g_0$의 $p$-주기적 연장 $F$는 $[a, a + p]$에서 적분가능하고 $\int_a^{a + p} F = \int_a^{a + p} g_0$이다. 따라서 $F$에 대해 (1)–(3)이 성립한다. $F$와 $g_0$는 $[a, a + p]$에서 많아야 한 점 $a + p$에서만 값이 다르다.
5. (실함수) $u : \mathbb{R} \to \mathbb{R}$가 $p$-주기이고 어떤 실수 $a_0$에 대하여 $[a_0, a_0 + p]$에서 적분가능하면, (1)–(3)이 $u$에 대해 [[riemann-integral]]의 (4)의 뜻으로 성립한다. $g_0 : [a, a + p] \to \mathbb{R}$가 적분가능하면 그 실함수인 $p$-주기적 연장에 대해 (4)가 성립한다.
:::

:::english
$p$-periodicity, periodic functions, and the $p$-periodic extension are those of the entry on periodic functions; integrability of complex-valued functions, $\int_a^b g$, "integrable on $[a, b]$" for functions with larger domains, and the convention on the variable of integration are those of the entry on the integral of a complex-valued function. Integrals of real-valued functions are those of the entry on the Riemann integral. $\operatorname{Re} f$, $\operatorname{Im} f$ are those of the preamble of the entry on continuity of complex operations, and the modulus is that of the entry on the modulus of a complex number. Below, $p$ is a positive real number, $f : \mathbb{R} \to \mathbb{C}$ is a $p$-periodic function, and $f$ is integrable on $[a_0, a_0 + p]$ for some real number $a_0$.

1. (Integrable on every interval; integral over a period) For all real numbers $\alpha$, $\beta$ with $\alpha < \beta$, $f$ is integrable on $[\alpha, \beta]$. Moreover, for every real number $a$,
   $$
   \int_a^{a + p} f = \int_{a_0}^{a_0 + p} f.
   $$
   In particular, if $f$ is $2\pi$-periodic and integrable on $[-\pi, \pi]$, then $\int_a^{a + 2\pi} f = \int_{-\pi}^{\pi} f$ for every real number $a$.
2. (Boundedness) There is a real number $B$ with $|f(x)| \le B$ for every real number $x$.
3. (Translated and reflected functions) Let $x$ be a real number. The functions $\mathbb{R} \to \mathbb{C}$ whose values at $t$ are $f(x - t)$ and $f(t - x)$ are $p$-periodic, satisfy the hypothesis of (1), and for every real number $a$,
   $$
   \begin{aligned}
   \int_a^{a + p} f(x - t)\,dt &= \int_a^{a + p} f, \\
   \int_a^{a + p} f(t - x)\,dt &= \int_a^{a + p} f.
   \end{aligned}
   $$
   In particular, if $p = 2\pi$, then $\int_{-\pi}^{\pi} f(x - t)\,dt = \int_{-\pi}^{\pi} f(t)\,dt$.
4. (Functions on a closed period interval) If $a$ is a real number and $g_0 : [a, a + p] \to \mathbb{C}$ is integrable, then the $p$-periodic extension $F$ of $g_0$ is integrable on $[a, a + p]$ and $\int_a^{a + p} F = \int_a^{a + p} g_0$. Hence (1)–(3) hold for $F$. On $[a, a + p]$, $F$ and $g_0$ differ at most at the single point $a + p$.
5. (Real-valued functions) If $u : \mathbb{R} \to \mathbb{R}$ is $p$-periodic and integrable on $[a_0, a_0 + p]$ for some real number $a_0$, then (1)–(3) hold for $u$ in the sense of item (4) of the entry on the Riemann integral. If $g_0 : [a, a + p] \to \mathbb{R}$ is integrable, then (4) holds for its real-valued $p$-periodic extension.
:::

## 직관

주기함수의 그래프는 한 주기 동안의 모양이 끝없이 되풀이된 것입니다. 길이가 $p$인 창을 그래프 위에 아무 데나 대면, 창 안에 보이는 것은 한 주기 모양을 어딘가에서 잘라 앞뒤를 바꿔 붙인 것입니다. 잘린 두 조각을 제자리로 돌려 놓으면 원래의 한 주기가 되므로 넓이가 같습니다. 증명은 이 그림 그대로, 창을 정수배 자리 $c = a_0 + (k + 1)p$에서 두 조각으로 자르고 오른쪽 조각을 $p$만큼 왼쪽으로 옮깁니다. 창이 정수배 자리에서 시작하면 자를 것 없이 창이 곧 한 주기입니다.

푸리에 급수에서는 적분 구간을 $[-\pi, \pi]$로 고정해 두고도 $[x - \pi, x + \pi]$나 $[0, 2\pi]$ 위의 적분을 자유롭게 바꿔 씁니다. (1)과 (3)이 그 근거입니다. (3)에서 $x$를 고정하고 $t$를 움직이는 함수 $f(x - t)$는 $f$를 뒤집은 다음 옮긴 것이므로 주기와 주기 적분이 그대로입니다. $x = 0$이면 (3)의 첫 등식은 뒤집기만 한 것입니다.

(4)는 한 주기 구간 $[a, a + p]$ 위의 함수로 시작할 때의 이음매 문제를 덜어 줍니다. 끝값이 달라 연장이 $a + p$에서 원래 함수와 다르더라도, 한 점의 값은 적분을 바꾸지 않습니다.

## 증명

:::idea
실수부와 허수부로 나누어 실함수에 대해 보인다. 정수배 구간 $[a_0 + kp, a_0 + (k + 1)p]$ 위의 적분은 옮기기로 첫 구간의 것과 같고, 아무 구간은 이 정수배 구간 몇 개 안에 들어간다. 길이가 $p$인 아무 구간은 정수배 자리에서 둘로 잘라 한 조각을 $p$만큼 옮긴다.
:::

:::hint
$f(x + p) = f(x)$이므로 $t$에서의 값이 $f(t - p)$인 함수는 $f$ 자신입니다. 그래서 [[integral-of-translated-and-reflected-function|옮긴 함수와 뒤집은 함수의 적분]]의 (4)를 $s = p$로 쓰면 $\int_{c}^{d} f = \int_{c - p}^{d - p} f$입니다.
:::

:::proof
"주기 (n)"은 [[periodic-function]], "옮기기 (n)"은 [[integral-of-translated-and-reflected-function]], "덧셈 (n)"은 [[additivity-of-the-integral]], "복소 적분 (n)"은 [[integral-of-complex-valued-function]]의 번호이다.

**실함수에 대한 (1).** $v : \mathbb{R} \to \mathbb{R}$가 $p$-주기이고 $[a_0, a_0 + p]$에서 적분가능하다고 하자.

(가) 모든 정수 $k$에서 $v$는 $J_k = [a_0 + kp, a_0 + (k + 1)p]$에서 적분가능하고 $\int_{J_k} v = \int_{a_0}^{a_0 + p} v$이다. 여기서 $\int_{J_k} v$는 $\int_{a_0 + kp}^{a_0 + (k + 1)p} v$를 뜻한다. 옮기기 (4)를 $s = kp$로 쓰면 $t$에서의 값이 $v(t - kp)$인 함수는 $J_k$에서 적분가능하고 그 적분이 $\int_{a_0}^{a_0 + p} v$이다. 주기 (2)에 의해 모든 $t$에서 $v(t - kp) = v(t)$이므로 이 함수는 $v$이다.

(나) $\alpha < \beta$라 하자. 주기 (4)의 (i)를 $a = a_0$으로 써서 $a_0 + kp \le \alpha < a_0 + (k + 1)p$인 정수 $k$와 $a_0 + mp \le \beta < a_0 + (m + 1)p$인 정수 $m$을 잡는다. $a_0 + kp \le \alpha < \beta < a_0 + (m + 1)p$이므로 $k < m + 1$이고, [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z7)에 의해 $k + 1 \le m + 1$, 곧 $k \le m$이다. $n = m + 1 - k \ge 1$로 두고 $0 \le i \le n$에서 $t_i = a_0 + (k + i)p$로 두면, [[partition-of-an-interval]]의 (5)에 의해 이 점들은 $[a_0 + kp, a_0 + (m + 1)p]$의 분할의 점이고 그 $i$번째 작은 구간은 $J_{k + i - 1}$이다. (가)와 덧셈 (5)로 쓴 덧셈 (3)에 의해 $v$는 $[a_0 + kp, a_0 + (m + 1)p]$에서 적분가능하고, $a_0 + kp \le \alpha < \beta \le a_0 + (m + 1)p$이므로 덧셈 (5)로 쓴 덧셈 (2)에 의해 $[\alpha, \beta]$에서 적분가능하다.

(다) 실수 $a$에 대하여 주기 (4)의 (i)로 $a_0 + kp \le a < a_0 + (k + 1)p$인 정수 $k$를 잡고 $c = a_0 + (k + 1)p$로 두면 $a < c \le a + p$이다. $c = a + p$이면 $a = a_0 + kp$이고 (가)가 결론이다. $c < a + p$이면 $a_0 + kp < a < c < a + p$이다. (나)에 의해 $v$는 필요한 모든 닫힌구간에서 적분가능하고, 덧셈 (5)로 쓴 덧셈 (1)에 의해
$$
\int_a^{a + p} v = \int_a^{c} v + \int_c^{a + p} v
$$
이다. 옮기기 (4)를 구간 $[c - p, a]$와 $s = p$에 쓰면, 주기의 정의에 의해 모든 $t$에서 $v(t - p) = v(t)$이므로 $\int_c^{a + p} v = \int_{c - p}^{a} v$이고 $c - p = a_0 + kp$이다. 다시 덧셈 (1)에 의해
$$
\begin{aligned}
\int_a^{a + p} v &= \int_{a_0 + kp}^{a} v + \int_a^{c} v \\
&= \int_{J_k} v = \int_{a_0}^{a_0 + p} v
\end{aligned}
$$
이고, 마지막 등식은 (가)이다.

**1의 증명.** 주기 (1)에 의해 $\operatorname{Re} f$와 $\operatorname{Im} f$는 $p$-주기이고, 복소 적분의 "더 큰 정의역"에 의해 $[a_0, a_0 + p]$에서 적분가능하다. 앞의 실함수의 경우를 둘에 쓰면 $\operatorname{Re} f$와 $\operatorname{Im} f$가 모든 $[\alpha, \beta]$에서 적분가능하므로 $f$도 그렇고, 주기 적분의 등식이 실수부와 허수부에서 성립하므로 $\int_a^{a + p} f = \int_a^{a + p} \operatorname{Re} f + \bigl(\int_a^{a + p} \operatorname{Im} f\bigr) i = \int_{a_0}^{a_0 + p} f$이다. $2\pi$의 경우는 $p = 2\pi$, $a_0 = -\pi$로 둔 것이다.

**2의 증명.** $\operatorname{Re} f$와 $\operatorname{Im} f$를 $[a_0, a_0 + p]$로 제한한 것은 적분가능하므로 [[riemann-integral]]의 (6)에 의해 유계이다. 곧 $[a_0, a_0 + p]$의 모든 $y$에서 $|\operatorname{Re} f(y)| \le B_1$이고 $|\operatorname{Im} f(y)| \le B_2$인 실수 $B_1$, $B_2$가 있다([[bounded-function]]). 실수 $x$에 대하여 주기 (4)의 (i)로 $a_0 + kp \le x < a_0 + (k + 1)p$인 정수 $k$를 잡으면 $y = x - kp \in [a_0, a_0 + p]$이고 주기 (2)에 의해 $f(x) = f(y)$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해 $|f(x)| = |f(y)| \le |\operatorname{Re} f(y)| + |\operatorname{Im} f(y)| \le B_1 + B_2$이다. $B = B_1 + B_2$로 두면 된다.

**3의 증명.** 주기 (3)에 의해 $t$에서의 값이 $f(-t)$인 함수 $w$는 $p$-주기이고, 다시 주기 (3)에 의해 $t$에서의 값이 $w(t - x) = f(x - t)$인 함수와 $f(t - x)$인 함수는 $p$-주기이다. 실수 $a$를 잡자. (1)에 의해 $f$는 모든 닫힌구간에서 적분가능하다. 옮기기 (4)의 셋째 등식을 구간 $[x - a - p, x - a]$와 $c = x$에 쓰면 $c - (x - a) = a$, $c - (x - a - p) = a + p$이므로
$$
\int_a^{a + p} f(x - t)\,dt = \int_{x - a - p}^{x - a} f
$$
이고, 오른쪽은 (1)에 의해 $\int_a^{a + p} f$이다. 옮기기 (4)의 첫째 등식을 구간 $[a - x, a - x + p]$와 $s = x$에 쓰면 $\int_a^{a + p} f(t - x)\,dt = \int_{a - x}^{a - x + p} f$이고, 이것도 (1)에 의해 $\int_a^{a + p} f$이다. 특히 두 함수는 $[a, a + p]$에서 적분가능하므로 (1)의 가정을 만족한다.

**4의 증명.** [[periodic-function]]의 (4)의 (iii)에 의해 $[a, a + p)$의 모든 $y$에서 $F(y) = g_0(y)$이다. 따라서 $\operatorname{Re} F$와 $\operatorname{Re} g_0$는 $[a, a + p]$에서 $a + p$가 아닌 모든 점에서 같고, [[changing-finitely-many-values|유한 개의 값 바꾸기]]의 (4)를 한 점의 유한집합 $\{a + p\}$로 쓰면 $\operatorname{Re} F$는 $[a, a + p]$에서 적분가능하고 적분이 $\int_a^{a + p} \operatorname{Re} g_0$와 같다. 허수부도 같으므로 $F$는 $[a, a + p]$에서 적분가능하고 적분이 같다. $F$는 $p$-주기이므로 (1)–(3)의 가정을 $a_0 = a$로 만족한다.

**5의 증명.** 실함수의 (1)은 앞에서 보였다. (2)와 (3), (4)는 위의 증명에서 허수부를 빼고 [[riemann-integral]]의 (4)의 뜻의 적분으로 읽으면 된다. (3)에는 옮기기 (4)의 실함수판을 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[주기 적분이 같은 계단 모양 함수]
$0 \le y < 1$이면 $g_0(y) = 2$, $1 \le y < 3$이면 $g_0(y) = -1$로 정한 $g_0 : [0, 3) \to \mathbb{R}$의 실함수인 $3$-주기적 연장을 $f : \mathbb{R} \to \mathbb{R}$라 합시다. [[changing-finitely-many-values|유한 개의 값 바꾸기]]와 [[additivity-of-the-integral|적분의 구간 덧셈]]으로 $\int_0^3 f = 2 \cdot 1 + (-1) \cdot 2 = 0$입니다. 구간 $[2, 5]$에서는 $2 \le y < 3$에서 $f(y) = -1$, $3 \le y < 4$에서 $f(y) = g_0(y - 3) = 2$, $4 \le y \le 5$에서 $f(y) = -1$이므로 $\int_2^5 f = -1 + 2 - 1 = 0$이고, (1)과 맞습니다. 구간 $[0.5, 3.5]$에서도 $2 \cdot 0.5 + (-1) \cdot 2 + 2 \cdot 0.5 = 0$입니다.
:::

:::counterexample[길이가 주기가 아닌 구간]
(1)의 등식은 길이가 $p$인 구간에 대한 것입니다. 앞 예시의 $f$에서 길이가 $1$인 두 구간 $[0, 1]$과 $[1, 2]$를 보면 $\int_0^1 f = 2$이고 $\int_1^2 f = -1$이므로 같지 않습니다.
:::

## 확인 질문

:::check[$f$가 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능할 때 $\int_0^{4\pi} f$를 $\int_{-\pi}^{\pi} f$로 나타내면?]
$2\int_{-\pi}^{\pi} f$입니다. (1)에 의해 $f$는 $[0, 4\pi]$에서 적분가능하고, [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)과 (5)로 $\int_0^{4\pi} f = \int_0^{2\pi} f + \int_{2\pi}^{4\pi} f$이며, (1)을 $a = 0$과 $a = 2\pi$로 쓰면 두 적분이 모두 $\int_{-\pi}^{\pi} f$입니다.
:::

:::check[$f$가 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능할 때 $\int_{-\pi}^{\pi} f(t + 1)\,dt$는?]
$\int_{-\pi}^{\pi} f$입니다. (3)의 둘째 등식을 $x = -1$, $a = -\pi$로 쓰면 됩니다.
:::
