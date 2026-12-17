---
title: 아커만 함수는 원시 재귀 함수가 아니다
title_en: The Ackermann Function Is Not Primitive Recursive
aliases: [아커만 함수의 유계 정리, 원시 재귀 함수의 아커만 유계, Ackermann function is not primitive recursive, bounding theorem for primitive recursive functions]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: 기호열의 최댓값 max(인자가 없으면 0)를 두면, 모든 k자리 원시 재귀 함수 f 에는 수 a 가 있어 모든 인자에서 f 의 값이 ack(a, 인자의 최댓값) 보다 작다. 따라서 n 에서 값이 ack(n, n) 인 1자리 함수는 원시 재귀 함수가 아니고, 2자리 함수 ack 도 원시 재귀 함수가 아니다.
requires: [ackermann-function, primitive-recursive-function, basic-primitive-recursive-functions, string-of-symbols, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: mathlib4-computability
    loc: "Mathlib/Computability/Ackermann.lean, 머리말 Proof approach 와 exists_lt_ack_of_nat_primrec, not_nat_primrec_ack_self, not_primrec₂_ack, Ackermann.lean:28–53, 269–345"
    checked: original
    note: "(1)은 출처의 exists_lt_ack_of_nat_primrec(269–333행)에 해당한다. 출처의 원시 재귀 함수는 1자리 함수 ℕ → ℕ 이고 여러 인자는 짝짓기 함수 pair 로 하나로 묶으므로, 출처의 진술은 'f n < ack m n' 꼴이다. 이 항목은 이 사이트의 k자리 원시 재귀 함수를 그대로 다루려고 인자의 최댓값 max 를 두었다. 출처 머리말(28–36행)은 이 증명의 발상을 PlanetMath 의 증명에서 가져왔고, PlanetMath 는 여러 자리 함수로 하며 출처는 짝짓기 함수 때문에 같은 상수를 쓸 수 없다고 적는다. 출처의 상수는 합성에 max a b + 2, 짝짓기에 max a b + 3, 원시 재귀에 max a b + 9 이다(38–51행). 이 항목의 상수는 합성에 max(a, c) + 2 로 출처의 합성과 같은 부등식(ack_ack_lt_ack_max_add_two)을 쓰고, 원시 재귀에 max(a, b + 1, 2) + 2 이다. 원시 재귀의 귀납에서 m + n 꼴의 둘째 인자로 어림하는 것(출처 300–333행의 this 와 그 뒤의 unpair_add_le)은 같고, 이 항목은 짝짓기를 풀 필요가 없어 한 단계의 어림이 ack(b, ·) ≤ ack(d − 1, ·) 와 정의의 셋째 등식 하나로 끝난다. (2)는 not_nat_primrec_ack_self(335–337행), (3)은 not_primrec₂_ack(344–345행)와 같은 논법이다."
  - ref: open-logic-project-text
    loc: "Non-Primitive Recursive Functions 절, content/computability/recursive-functions/non-pr-functions.tex:12–43"
    checked: original
    note: "출처는 이 절에서 먼저 1자리 원시 재귀 함수를 늘어놓은 목록으로 대각선 논법을 써서 원시 재귀가 아닌 계산 가능한 함수가 있다고 설명하고(12–28행), 이어서 더 구체적인 예로 Ackermann–Péter 함수가 '어떤 원시 재귀 함수보다 빨리 자란다는 것을 보일 수 있다'고 적는다(41–43행). 증명은 그 자리에서 하지 않는다. (2)의 마지막 단계, 곧 f(a) < ack(a, a) = f(a) 로 모순을 얻는 것은 출처 26–27행의 '그 함수와 h 는 i 에서 값이 다르다'와 같은 꼴의 대각선 논법이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. mathlib 의 근거 줄과 (5)의 등호 경우를 확인"
updated: 2026-12-17
---

:::statement
$k$자리 함수, 원시 재귀 함수, $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Proj}^k_i$, 기호열 $\vec{x}$와 $f(\vec{x}, y)$의 뜻은 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, 두 수의 최댓값 $\max(x, y)$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. $\varepsilon$, $\langle \dots \rangle$, $\frown$, "나온다"는 [[string-of-symbols|기호열]]의 것이고, $\operatorname{ack}$는 [[ackermann-function|아커만 함수]]의 것이다.

**기호열의 최댓값.** [[string-of-symbols|기호열]]의 (7)에 의해 $\mathbb{Z}_{\ge 0}$ 위의 모든 기호열 $\vec{x}$와 수 $y$에서
$$
\begin{gathered}
\max \varepsilon = 0, \\
\max(\vec{x} \frown \langle y \rangle) = \max(\max \vec{x}, y)
\end{gathered}
$$
인 함수, 곧 기호열 $\vec{x}$마다 수 $\max \vec{x}$를 정하는 함수가 하나로 정해진다. $\max \vec{x}$를 $\vec{x}$의 **최댓값**이라 한다. 인자가 없으면 최댓값은 $0$이다. 다음이 성립한다.

- (i) $\max \langle x \rangle = x$이고 $\max \langle x, y \rangle = \max(x, y)$이다.
- (ii) $\vec{x}$에 나오는 모든 수 $x$에서 $x \le \max \vec{x}$이다.
- (iii) 수 $c$가 $\vec{x}$에 나오는 모든 수 이상이면 $\max \vec{x} \le c$이다.
- (iv) $\max(\vec{x} \frown \langle y, t \rangle) = \max(\max(\max \vec{x}, y), t)$이다.

다음이 성립한다.

1. (유계 정리) $f$가 $k$자리 원시 재귀 함수이면 수 $a$가 있어서, 길이 $k$인 모든 $\vec{x}$에서
   $$
   f(\vec{x}) < \operatorname{ack}(a, \max \vec{x})
   $$
   이다. 이런 $a$를 $f$의 **유계 상수**라 한다. $a$가 유계 상수이고 $a \le a'$이면 $a'$도 유계 상수이다. 특히 $1$자리 원시 재귀 함수 $f$에는 수 $a$가 있어 모든 $n$에서 $f(n) < \operatorname{ack}(a, n)$이다.
2. (대각선) $n$에서의 값이 $\operatorname{ack}(n, n)$인 $1$자리 함수는 원시 재귀 함수가 아니다.
3. $2$자리 함수 $\operatorname{ack}$는 원시 재귀 함수가 아니다.
:::

:::english
$k$-place functions, primitive recursive functions, $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Proj}^k_i$, strings $\vec{x}$ and the meaning of $f(\vec{x}, y)$ are as in "primitive recursive function", and the maximum $\max(x, y)$ of two numbers is as in "addition, multiplication, powers and truncated subtraction are primitive recursive". $\varepsilon$, $\langle \dots \rangle$, $\frown$ and "occurs" are as in "strings of symbols", and $\operatorname{ack}$ is as in "Ackermann function".

**Maximum of a string.** By (7) of "strings of symbols" there is exactly one function assigning to each string $\vec{x}$ of numbers a number $\max \vec{x}$, with $\max \varepsilon = 0$ and $\max(\vec{x} \frown \langle y \rangle) = \max(\max \vec{x}, y)$. We call $\max \vec{x}$ the **maximum** of $\vec{x}$; with no arguments the maximum is $0$. The following hold.

- (i) $\max \langle x \rangle = x$ and $\max \langle x, y \rangle = \max(x, y)$.
- (ii) Every number $x$ occurring in $\vec{x}$ satisfies $x \le \max \vec{x}$.
- (iii) If a number $c$ is at least every number occurring in $\vec{x}$, then $\max \vec{x} \le c$.
- (iv) $\max(\vec{x} \frown \langle y, t \rangle) = \max(\max(\max \vec{x}, y), t)$.

The following hold.

1. (Bounding theorem) If $f$ is a $k$-place primitive recursive function, there is a number $a$ such that $f(\vec{x}) < \operatorname{ack}(a, \max \vec{x})$ for every $\vec{x}$ of length $k$. Such an $a$ is called a **bounding constant** for $f$; if $a$ is one and $a \le a'$, so is $a'$. In particular, for a $1$-place primitive recursive function $f$ there is $a$ with $f(n) < \operatorname{ack}(a, n)$ for all $n$.
2. (Diagonal) The $1$-place function whose value at $n$ is $\operatorname{ack}(n, n)$ is not primitive recursive.
3. The $2$-place function $\operatorname{ack}$ is not primitive recursive.
:::

## 직관

원시 재귀 함수는 기본 함수에서 합성과 원시 재귀를 유한 번 써서 만듭니다. (1)은 그 만드는 과정의 한 걸음마다 아커만 함수의 줄 번호를 몇 칸만 올리면 값을 위에서 누를 수 있다는 것입니다. 합성은 두 칸((7)의 거듭 쓰기), 원시 재귀는 한 칸에 몇 칸을 더 올립니다. 원시 재귀가 한 칸으로 되는 까닭은 [[ackermann-function|아커만 함수]]의 셋째 등식에 있습니다: $\operatorname{ack}(d, n + 1)$은 $\operatorname{ack}(d - 1, \cdot)$을 앞 값에 한 번 더 쓴 것이므로, 앞 줄로 누를 수 있는 함수를 거듭 쓰는 것은 다음 줄로 누를 수 있습니다.

그래서 원시 재귀 함수 하나는 어느 한 줄 $\operatorname{ack}_a$ 아래에 있고, 대각선, 곧 $n$에서의 값이 $\operatorname{ack}(n, n)$인 함수는 $n = a$에서 그 줄에 닿으므로 원시 재귀일 수 없습니다((2)). 이것은 원시 재귀 함수가 계산할 수 있는 함수를 모두 담지는 못한다는 구체적인 예입니다. 각 줄 $\operatorname{ack}_m$은 원시 재귀인데([[ackermann-function|아커만 함수]]의 (8)), 줄 번호를 인자로 받는 순간 원시 재귀를 벗어납니다.

## 증명

:::proof
[[primitive-recursive-function|원시 재귀 함수]]를 "PRF", [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]를 "BPR", [[string-of-symbols|기호열]]을 "기호열", [[ackermann-function|아커만 함수]]를 "아커만"으로 줄여 번호를 인용한다. 정수의 순서와 덧셈은 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z7)로 다룬다. 두 수의 최댓값은 BPR의 (6)에 의해 $\max(x, y) = x + (y \mathbin{\dot{-}} x)$이므로, $x \le \max(x, y)$, $y \le \max(x, y)$이고 $\max(x, y)$는 $x$와 $y$ 가운데 하나이다.

**최댓값의 성질.** 기호열 (7)을 집합 $\mathbb{Z}_{\ge 0}$, 처음 값 $0$, $(t, y)$에서 값이 $\max(t, y)$인 함수에 쓰면 정의의 두 등식을 만족하는 함수가 하나로 정해진다. (i): $\langle x \rangle = \varepsilon \frown \langle x \rangle$이므로 $\max \langle x \rangle = \max(0, x) = x$이고, $\max \langle x, y \rangle = \max(\max \langle x \rangle, y) = \max(x, y)$이다. (iv): $\vec{x} \frown \langle y, t \rangle = (\vec{x} \frown \langle y \rangle) \frown \langle t \rangle$에 정의를 두 번 쓴다. (ii)와 (iii)은 $\operatorname{len}(\vec{x})$에 대한 [[mathematical-induction|수학적 귀납법]]이다. 길이가 $0$이면 $\vec{x} = \varepsilon$에는 아무 수도 나오지 않으므로 (ii)는 할 말이 없고, $\max \varepsilon = 0 \le c$이다. 길이가 $\ell + 1$이면 기호열 (4)의 (i)에 의해 $\vec{x} = \vec{z} \frown \langle y \rangle$이고 $\operatorname{len}(\vec{z}) = \ell$이다. 기호열 (6)에 의해 $\vec{x}$에 나오는 수는 $\vec{z}$에 나오거나 $y$이다. (ii): $\vec{z}$에 나오는 $x$는 귀납 가정에 의해 $x \le \max \vec{z} \le \max(\max \vec{z}, y)$이고, $y \le \max(\max \vec{z}, y)$이다. (iii): $c$는 $\vec{z}$에 나오는 수 이상이므로 귀납 가정에 의해 $\max \vec{z} \le c$이고, $y \le c$이다. $\max(\max \vec{z}, y)$는 $\max \vec{z}$와 $y$ 가운데 하나이므로 $c$ 이하이다.

**(1)** $\operatorname{Fun}$의 원소 가운데, 자리 수가 $k$이고 어떤 수 $a$에 대해 길이 $k$인 모든 $\vec{x}$에서 $f(\vec{x}) < \operatorname{ack}(a, \max \vec{x})$인 $f$ 전체의 집합을 $T$라 하자(이런 $a$를 $k$자리 함수 $f$의 유계 상수라 부르는 것은 진술과 같다). $f \in T$이면 유계 상수 전체는 $\mathbb{Z}_{\ge 0}$의 공집합이 아닌 부분집합이므로 [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 것이 있다. 아래에서 $T$의 원소의 유계 상수는 늘 그 가장 작은 것을 쓴다. 유계 상수 $a$가 있으면 $a \le a'$인 모든 $a'$도 유계 상수이다(아커만 (6)). PRF의 (5)의 세 조건을 확인하면 $\operatorname{PR} \subseteq T$이다. 아래에서 $N = \max \vec{x}$이다.

(a) $\operatorname{Zero}(\varepsilon) = 0 < 1 = \operatorname{ack}(0, 0)$이므로 $0$이 유계 상수이다. $\operatorname{Succ}(x) = x + 1 < x + 2 = \operatorname{ack}(1, x) = \operatorname{ack}(1, \max \langle x \rangle)$이므로(아커만 (2), (i)) $1$이 유계 상수이다. $\operatorname{Proj}^k_i(\vec{x}) = x_i \le N < N + 1 = \operatorname{ack}(0, N)$이므로((ii)) $0$이 유계 상수이다.

(b) $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리이고 모두 $\operatorname{PR} \cap T$의 원소라 하자. $f$의 유계 상수를 $a$, $g_i$의 유계 상수를 $b_i$라 하고 $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$, $\vec{x}$는 길이 $n$이라 하자. $k = 0$이면 $h(\vec{x}) = f(\varepsilon) < \operatorname{ack}(a, 0) \le \operatorname{ack}(a, N)$이므로(아커만 (4)) $a$가 유계 상수이다. $k \ge 1$이면 $c = \max \langle b_1, \dots, b_k \rangle$, $y_i = g_i(\vec{x})$, $w = \operatorname{ack}(c, N)$이라 하자. (ii)에 의해 $b_i \le c$이므로 아커만 (6)에 의해 $y_i < \operatorname{ack}(b_i, N) \le w$이고, (iii)에 의해 $\max \langle y_1, \dots, y_k \rangle \le w$이다. 아커만 (4)와 (7)에 의해
$$
\begin{aligned}
h(\vec{x}) &= f(y_1, \dots, y_k) \\
&< \operatorname{ack}(a, \max \langle y_1, \dots, y_k \rangle) \\
&\le \operatorname{ack}(a, \operatorname{ack}(c, N)) \\
&< \operatorname{ack}(\max(a, c) + 2, N)
\end{aligned}
$$
이므로 $\max(a, c) + 2$가 유계 상수이다.

(c) $f$가 $k$자리, $g$가 $(k+2)$자리이고 둘 다 $\operatorname{PR} \cap T$의 원소라 하자. 유계 상수를 각각 $a$, $b$라 하고 $h = \operatorname{Rec}(f, g)$, $d = \max(a, b + 1)$이라 하자. $d \ge b + 1 \ge 1$이다. 길이 $k$인 $\vec{x}$를 고정하고 $M = \max \vec{x}$라 하자. 먼저 $y$에 대한 귀납법으로 모든 $y$에서
$$
h(\vec{x}, y) < \operatorname{ack}(d, M + y)
$$
임을 보인다. $y = 0$이면 $h(\vec{x}, 0) = f(\vec{x}) < \operatorname{ack}(a, M) \le \operatorname{ack}(d, M)$이다(아커만 (6)). $y$에서 성립한다고 하고 $t = h(\vec{x}, y)$, $w = \operatorname{ack}(d, M + y)$라 하자. 아커만 (3)에 의해 $M \le M + y < w$이고 $y < w$이며, 귀납 가정에 의해 $t < w$이다. (iv)와 $\max$의 성질에 의해 $\max(\vec{x} \frown \langle y, t \rangle) \le w$이다. $b \le d - 1$이므로 아커만 (4), (6)과 정의의 셋째 등식에 의해
$$
\begin{aligned}
&h(\vec{x}, y + 1) = g(\vec{x}, y, t) \\
&\quad < \operatorname{ack}(b, \max(\vec{x} \frown \langle y, t \rangle)) \\
&\quad \le \operatorname{ack}(d - 1, w) \\
&\quad = \operatorname{ack}(d, M + y + 1)
\end{aligned}
$$
이다.

이제 $N = \max(\vec{x} \frown \langle y \rangle) = \max(M, y)$라 하자. $M \le N$, $y \le N$이므로 $M + y \le 2N < 2N + 3 = \operatorname{ack}(2, N)$이다(아커만 (2)). $e = \max(d, 2)$라 하면 아커만 (4), (6), (7)에 의해
$$
\begin{aligned}
h(\vec{x}, y) &< \operatorname{ack}(d, M + y) \\
&\le \operatorname{ack}(d, \operatorname{ack}(2, N)) \\
&< \operatorname{ack}(e + 2, N)
\end{aligned}
$$
이므로 $\max(a, b + 1, 2) + 2 = e + 2$가 $h$의 유계 상수이다.

PRF의 (5)에 의해 $\operatorname{PR} \subseteq T$이다. $1$자리 함수에서는 (i)에 의해 $\max \langle n \rangle = n$이다.

**(2)** 그 함수를 $D$라 하고 원시 재귀 함수라 하자. (1)에 의해 수 $a$가 있어 모든 $n$에서 $D(n) < \operatorname{ack}(a, n)$이다. $n = a$를 넣으면 $\operatorname{ack}(a, a) < \operatorname{ack}(a, a)$가 되어 모순이다.

**(3)** $\operatorname{ack}$가 원시 재귀 함수라 하자. $\operatorname{Proj}^1_1$은 기본 함수이므로 PRF의 (4)에 의해 $\operatorname{Comp}_1(\operatorname{ack}, \operatorname{Proj}^1_1, \operatorname{Proj}^1_1)$은 원시 재귀 함수이고, 그 값은 $n$에서 $\operatorname{ack}(n, n)$이다. PRF의 (1)에 의해 이것은 (2)의 $D$이므로 (2)와 어긋난다.
:::

## 예시와 반례

:::example[덧셈의 유계 상수]
$\operatorname{add}(x, y) = x + y$에 대해 증명의 (c)를 따라가 봅니다. $\operatorname{add} = \operatorname{Rec}(\operatorname{Proj}^1_1, g)$이고 $g = \operatorname{Comp}_3(\operatorname{Succ}, \operatorname{Proj}^3_3)$, 곧 $g(x, y, t) = t + 1$입니다. $\operatorname{Proj}^1_1$의 가장 작은 유계 상수는 $0$입니다. $g$에서는 $t = \max \langle x, y, t \rangle$일 때 $t + 1 < \operatorname{ack}(0, t) = t + 1$이 거짓이므로 $0$은 안 되고, $t + 1 < t + 2 \le \operatorname{ack}(1, \max \langle x, y, t \rangle)$이므로 $1$이 가장 작습니다. 그러면 $d = \max(0, 2) = 2$이고 (c)가 주는 수는 $\max(2, 2) + 2 = 4$입니다. 그런데 $x + y \le 2\max(x, y) < \operatorname{ack}(2, \max(x, y))$이므로 $2$로도 되고, $x = y = 5$에서 $10 \ge 7 = \operatorname{ack}(1, 5)$이므로 $\operatorname{add}$의 가장 작은 유계 상수는 $2$입니다. 증명이 주는 수는 가장 작은 것보다 클 수 있습니다.
:::

:::counterexample[줄 하나로 모든 원시 재귀 함수를 누를 수는 없다]
(1)의 $a$는 함수마다 다릅니다. 하나의 $a$로 모든 원시 재귀 함수를 누를 수는 없습니다: $1$자리 함수 $\operatorname{ack}_{a}$는 [[ackermann-function|아커만 함수]]의 (8)에 의해 원시 재귀 함수이고, 모든 $n$에서 $\operatorname{ack}_a(n) < \operatorname{ack}(a, n)$일 수는 없습니다(등호가 성립합니다). 곧 $\operatorname{ack}_a$의 유계 상수는 $a$보다 큽니다. 아커만 함수의 (6)에 의해 $a + 1$이 유계 상수입니다.
:::

## 확인 질문

:::check[$0$자리 함수에서 (1)은 무엇을 말하는가?]
길이 $0$인 기호열은 $\varepsilon$ 하나이고 $\max \varepsilon = 0$이므로, (1)은 $f(\varepsilon) < \operatorname{ack}(a, 0)$인 $a$가 있다는 것입니다. $\operatorname{ack}(a, 0) > a$이므로(아커만 함수의 (3)) $a = f(\varepsilon)$이면 됩니다.
:::

:::check[$\operatorname{fac}$의 유계 상수로 $3$은 되는가?]
되지 않습니다. [[ackermann-function|아커만 함수]]의 (2)에 의해 $\operatorname{ack}(3, 10) = 2^{13} - 3 = 8189$인데 $\operatorname{fac}(10) = 3628800$입니다. $\operatorname{fac}$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (7)에 의해 원시 재귀 함수이므로 (1)에 의해 유계 상수가 있기는 하지만, $3$보다 큽니다.
:::
