---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Sequences 절의 연습문제(부호에서 첫 성분을 뗀 열의 부호를 주는 tail 이 원시 재귀임을 보이기), content/computability/recursive-functions/sequences.tex:178–185 — 문제 '기호열을 뒤집는 함수'와 같은 발상(성분을 하나씩 읽어 새 열의 부호를 원시 재귀로 쌓는다. 출처는 첫 성분을 떼는 함수)"
added: 2026-12-17
---

:::exercise[짝과 부호를 계산하기]
1. $\operatorname{pair}(3, 2)$를 구하고, $\operatorname{left}(47)$, $\operatorname{right}(47)$을 구하라.
2. $\operatorname{code}(1)$, $\operatorname{code}(1, 0)$, $\operatorname{code}(1, 0, 2)$를 차례로 구하라.
3. 부호가 $100$인 기호열을 구하고, $\operatorname{lh}(100)$, $(100)_3$, $(100)_4$를 구하라.
:::

:::solution
**1.** [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (1)에 의해 $\operatorname{pair}(3, 2) = 2^3 \cdot 5 - 1 = 39$이다. $47 + 1 = 48 = 2^4 \cdot 3$이고 $3 = 2 \cdot 1 + 1$이므로 $\operatorname{pair}(4, 1) = 16 \cdot 3 - 1 = 47$이다. 같은 항목의 (2)에 의해 $\operatorname{left}(47) = 4$, $\operatorname{right}(47) = 1$이다.

**2.** [[code-of-finite-sequence|유한열의 부호]]의 정의 $\operatorname{code}(s \frown \langle a \rangle) = \operatorname{pair}(\operatorname{code}(s), a) + 1$로 차례로 계산한다.
$$
\begin{aligned}
\operatorname{code}(1) &= \operatorname{pair}(0, 1) + 1 = 3, \\
\operatorname{code}(1, 0) &= \operatorname{pair}(3, 0) + 1 = 8, \\
\operatorname{code}(1, 0, 2) &= \operatorname{pair}(8, 2) + 1 \\
&= 2^8 \cdot 5 = 1280
\end{aligned}
$$

**3.** 유한열의 부호의 (1)에 의해 $100 \ne 0$은 $\varepsilon$이 아닌 기호열 $s \frown \langle a \rangle$의 부호이고, $99 = \operatorname{pair}(\operatorname{code}(s), a)$이다. $100 = 2^2 \cdot 25$이고 $25 = 2 \cdot 12 + 1$이므로 $\operatorname{code}(s) = 2$, $a = 12$이다. 같은 방법으로 $2 - 1 = 1 = \operatorname{pair}(1, 0)$이므로 부호가 $2$인 기호열은 부호가 $1$인 기호열 끝에 $0$을 붙인 것이고, $1 - 1 = 0 = \operatorname{pair}(0, 0)$이므로 부호가 $1$인 기호열은 $\langle 0 \rangle$이다. 따라서 부호가 $100$인 기호열은 $\langle 0, 0, 12 \rangle$이다. 검산하면 $\operatorname{code}(0) = 1$, $\operatorname{code}(0, 0) = \operatorname{pair}(1, 0) + 1 = 2$, $\operatorname{code}(0, 0, 12) = \operatorname{pair}(2, 12) + 1 = 4 \cdot 25 = 100$이다. 같은 항목의 (3)의 (ii), (iii)에 의해 $\operatorname{lh}(100) = 3$, $(100)_3 = 12$, $(100)_4 = 0$이다.
:::

:::exercise[기호열을 뒤집는 함수]
기호열 $s$의 길이가 $n$일 때 $1 \le i \le n$에서 $i$번째 성분이 $s(n + 1 - i)$인 길이 $n$인 기호열을 $s$의 **뒤집기**라 하자. $(m)_i$, $\operatorname{lh}$, $\operatorname{app}$로
$$
\begin{aligned}
&g(m, j, t) = \operatorname{app}\bigl(t, (m)_{\operatorname{lh}(m) \mathbin{\dot{-}} j}\bigr), \\
&R = \operatorname{Rec}(\operatorname{Const}^1_0, g), \\
&\operatorname{rvs}(m) = R(m, \operatorname{lh}(m))
\end{aligned}
$$
로 정한다.

1. $\operatorname{rvs}$가 $1$자리 원시 재귀 함수임을 보여라.
2. 모든 기호열 $s$에서 $\operatorname{rvs}(\operatorname{code}(s))$가 $s$의 뒤집기의 부호임을 보이고, 모든 수 $m$에서 $\operatorname{rvs}(\operatorname{rvs}(m)) = m$임을 보여라.
3. $\operatorname{rvs}(0)$, $\operatorname{rvs}(8)$, $\operatorname{rvs}(40)$을 구하라.
:::

:::solution
**1.** [[code-of-finite-sequence|유한열의 부호]]의 (4)에 의해 $\operatorname{app}$, $\operatorname{lh}$와 $\langle m, i \rangle$에서 값이 $(m)_i$인 함수는 원시 재귀 함수이고, [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (5)에 의해 $\mathbin{\dot{-}}$도 그렇다. $g$는 이것들과 사영의 합성이므로 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 $3$자리 원시 재귀 함수이고, $R$은 $2$자리 원시 재귀 함수이며, $\operatorname{rvs} = \operatorname{Comp}_1(R, \operatorname{Proj}^1_1, \operatorname{lh})$도 원시 재귀 함수이다.

**2.** $m = \operatorname{code}(s)$, $n = \operatorname{len}(s)$로 두면 유한열의 부호의 (3)의 (ii)에 의해 $\operatorname{lh}(m) = n$이다. $0 \le j \le n$마다 $t_j$를 길이 $j$이고 $1 \le i \le j$에서 $i$번째 성분이 $s(n + 1 - i)$인 기호열이라 하자. $t_n$이 $s$의 뒤집기이다. "$j \le n$이면 $R(m, j) = \operatorname{code}(t_j)$"를 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$j = 0$이면 $R(m, 0) = \operatorname{Const}^1_0(m) = 0 = \operatorname{code}(\varepsilon)$이고 $t_0 = \varepsilon$이다. $j + 1 \le n$이고 $R(m, j) = \operatorname{code}(t_j)$라 하자. $1 \le n - j \le n$이므로 유한열의 부호의 (3)의 (iii)에 의해 $(m)_{n \mathbin{\dot{-}} j} = s(n - j)$이다. $t_{j+1} = t_j \frown \langle s(n - j) \rangle$이다($(j+1)$번째 성분이 $s(n + 1 - (j + 1)) = s(n - j)$이다). 따라서 같은 항목의 (1)에 의해
$$
\begin{aligned}
R(m, j + 1) &= \operatorname{app}(\operatorname{code}(t_j), \\
&\qquad s(n - j)) \\
&= \operatorname{code}(t_{j+1})
\end{aligned}
$$
이다. $j = n$으로 두면 $\operatorname{rvs}(m) = R(m, n) = \operatorname{code}(t_n)$이다.

뒤집기의 뒤집기는 자기 자신이다. 길이 $n$이 같고, $i$번째 성분이 $s(n + 1 - (n + 1 - i)) = s(i)$이기 때문이다. 수 $m$은 유한열의 부호의 (1)에 의해 어떤 $s$의 부호이므로, 방금 보인 것을 두 번 쓰면 $\operatorname{rvs}(\operatorname{rvs}(m))$은 $s$의 뒤집기의 뒤집기, 곧 $s$의 부호 $m$이다.

**3.** $0 = \operatorname{code}(\varepsilon)$이므로 $\operatorname{rvs}(0) = 0$이다. 앞 문제의 계산에서 $8 = \operatorname{code}(1, 0)$이고, $\operatorname{code}(0) = 1$, $\operatorname{code}(0, 1) = \operatorname{pair}(1, 1) + 1 = 6$이므로 $\operatorname{rvs}(8) = 6$이다. $40 - 1 = 39 = \operatorname{pair}(3, 2)$이고 $3 = \operatorname{code}(1)$이므로 $40 = \operatorname{code}(1, 2)$이다. $\operatorname{code}(2) = \operatorname{pair}(0, 2) + 1 = 5$, $\operatorname{code}(2, 1) = \operatorname{pair}(5, 1) + 1 = 2^5 \cdot 3 = 96$이므로 $\operatorname{rvs}(40) = 96$이다. 2에 의해 $\operatorname{rvs}(96) = 40$, $\operatorname{rvs}(6) = 8$이기도 하다.
:::

:::exercise[앞의 값을 모두 더하는 재귀]
$1$자리 함수 $h$로서 $h(0) = 1$이고 $y \ge 1$이면 $h(y) = h(0) + h(1) + \cdots + h(y - 1)$인 것을 생각한다.

1. 그런 $h$가 정확히 하나 있고 원시 재귀 함수임을 [[course-of-values-recursion|값의 경로 재귀와 동시 재귀]]의 (2)로 보여라.
2. $y \ge 1$이면 $h(y) = 2^{y-1}$임을 보여라.
3. $\operatorname{cv}_h(3)$을 구하라.
:::

:::solution
**1.** $f(c, i) = (c)_{i+1}$로 두면 [[code-of-finite-sequence|유한열의 부호]]의 (4)에 의해 $f$는 $2$자리 원시 재귀 함수이고, [[bounded-sum-and-product|유계 합과 유계 곱]]의 (1)에 의해 $\operatorname{Sum}_f$도 그렇다. $2$자리 함수 $g$를
$$
g(y, c) = \operatorname{Sum}_f(c, y) + (1 \mathbin{\dot{-}} y)
$$
로 두면 $g$는 원시 재귀 함수의 합성이므로 원시 재귀 함수이다. 값의 경로 재귀의 (2)를 $k = 0$으로 쓰면, $h(y) = g(y, \operatorname{cv}_h(y))$인 $1$자리 함수 $h$가 정확히 하나 있고 원시 재귀 함수이다.

이 등식이 문제의 조건과 같음을 보인다. 값의 경로 재귀의 (1)의 (ii)에 의해 $z < y$이면 $(\operatorname{cv}_h(y))_{z+1} = h(z)$이므로, 유계 합의 (4)에 의해 $\operatorname{Sum}_f(\operatorname{cv}_h(y), y) = h(0) + \cdots + h(y - 1)$이다($y = 0$이면 $0$). $1 \mathbin{\dot{-}} y$는 $y = 0$이면 $1$, $y \ge 1$이면 $0$이다. 따라서 $h(y) = g(y, \operatorname{cv}_h(y))$인 것은 정확히 $h(0) = 1$이고 $y \ge 1$에서 $h(y) = h(0) + \cdots + h(y - 1)$일 때이다.

**2.** $h(1) = h(0) = 1 = 2^0$이다. $y \ge 1$이면
$$
\begin{aligned}
h(y + 1) &= \bigl(h(0) + \cdots + h(y - 1)\bigr) \\
&\qquad + h(y) \\
&= h(y) + h(y) = 2h(y)
\end{aligned}
$$
이므로, $y \ge 1$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $h(y) = 2^{y-1}$이면 $h(y + 1) = 2^y$이다.

**3.** $\operatorname{cv}_h(3) = \operatorname{code}(h(0), h(1), h(2)) = \operatorname{code}(1, 1, 2)$이다.
$$
\begin{aligned}
\operatorname{code}(1) &= \operatorname{pair}(0, 1) + 1 = 3, \\
\operatorname{code}(1, 1) &= \operatorname{pair}(3, 1) + 1 = 24, \\
\operatorname{code}(1, 1, 2) &= \operatorname{pair}(24, 2) + 1 \\
&= 2^{24} \cdot 5 = 83886080
\end{aligned}
$$
이다.
:::

:::exercise[2의 거듭제곱의 유계 상수]
$n$에서 값이 $2^n$인 $1$자리 원시 재귀 함수를 $e$라 하자. [[ackermann-function-is-not-primitive-recursive|아커만 함수는 원시 재귀 함수가 아니다]]의 (1)에 의해 모든 $n$에서 $e(n) < \operatorname{ack}(a, n)$인 수 $a$가 있다. 그런 $a$ 가운데 가장 작은 것을 구하라.
:::

:::solution
답은 $3$이다. [[ackermann-function|아커만 함수]]의 (2)와 정의를 쓴다.

*$a = 3$은 된다.* $\operatorname{ack}(3, n) = 2^{n+3} - 3 = 8 \cdot 2^n - 3$이고 $2^n \ge 1$이므로
$$
\operatorname{ack}(3, n) - 2^n = 7 \cdot 2^n - 3 \ge 4 > 0
$$
이다.

*$a \le 2$는 안 된다.* $n = 4$에서 $\operatorname{ack}(2, 4) = 2 \cdot 4 + 3 = 11 < 16 = 2^4$이다. 아커만 함수의 (6)에 의해 $a < 2$이면 $\operatorname{ack}(a, 4) < \operatorname{ack}(2, 4) = 11 < 16$이므로 $a = 0, 1$도 안 된다.

$a = 2$가 실패하는 가장 작은 $n$이 $4$이다. $n = 0, 1, 2, 3$에서는 $\operatorname{ack}(2, n) = 3, 5, 7, 9$가 $2^n = 1, 2, 4, 8$보다 크다.
:::

:::exercise[아커만 함수의 첫 열]
$1$자리 함수 $u$를 $u(n) = \operatorname{ack}(n, 0)$으로 정한다.

1. $u(0), u(1), u(2), u(3), u(4)$를 구하라.
2. 모든 $m$, $k$에서 $\operatorname{ack}(m, k) \le \operatorname{ack}(m + k, 0)$임을 보여라.
3. $u$는 원시 재귀 함수가 아님을 보여라. [[ackermann-function|아커만 함수]]의 (8)에 의해 줄 $\operatorname{ack}_m$은 하나하나 원시 재귀 함수인데, 첫 열은 그렇지 않다.
:::

:::solution
**1.** 아커만 함수의 정의와 (2)에 의해
$$
\begin{aligned}
u(0) &= 0 + 1 = 1, \\
u(1) &= \operatorname{ack}(0, 1) = 2, \\
u(2) &= \operatorname{ack}(1, 1) = 3, \\
u(3) &= \operatorname{ack}(2, 1) = 5, \\
u(4) &= \operatorname{ack}(3, 1) = 2^4 - 3 = 13
\end{aligned}
$$
이다.

**2.** $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "모든 $m$에서 $\operatorname{ack}(m, k) \le \operatorname{ack}(m + k, 0)$"을 보인다. $k = 0$이면 양쪽이 같다. $k$에서 성립하면, 아커만 함수의 (5)와 귀납 가정($m + 1$에 쓴다)에 의해 모든 $m$에서
$$
\begin{aligned}
\operatorname{ack}(m, k + 1) &\le \operatorname{ack}(m + 1, k) \\
&\le \operatorname{ack}(m + 1 + k, 0)
\end{aligned}
$$
이다.

**3.** $u$가 원시 재귀 함수라 하자. $d = \operatorname{Comp}_1(\operatorname{add}, \operatorname{Proj}^1_1, \operatorname{Proj}^1_1)$, $v = \operatorname{Comp}_1(u, d)$로 두면 $v(n) = u(2n) = \operatorname{ack}(2n, 0)$이고, $v$는 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 원시 재귀 함수이다. [[ackermann-function-is-not-primitive-recursive|아커만 함수는 원시 재귀 함수가 아니다]]의 (1)에 의해 모든 $n$에서 $v(n) < \operatorname{ack}(a, n)$인 수 $a$가 있다. $n = a$로 두면 2에 의해
$$
\begin{aligned}
\operatorname{ack}(2a, 0) &= v(a) < \operatorname{ack}(a, a) \\
&\le \operatorname{ack}(2a, 0)
\end{aligned}
$$
이므로 모순이다. 따라서 $u$는 원시 재귀 함수가 아니다.
:::
