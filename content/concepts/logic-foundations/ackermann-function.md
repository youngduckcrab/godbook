---
title: 아커만 함수
title_en: Ackermann Function
aliases: [아커만–페테르 함수, 아커만-페테르 함수, Ackermann function, Ackermann–Péter function, ack]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: ack(0, n) = n + 1, ack(m + 1, 0) = ack(m, 1), ack(m + 1, n + 1) = ack(m, ack(m + 1, n)) 을 만족하는 2자리 함수가 정확히 하나 있다. 이것을 아커만 함수라 한다. 두 인자 모두에 대해 엄밀히 증가하고, m + n < ack(m, n), ack(m, n + 1) ≤ ack(m + 1, n), ack(m, ack(n, k)) < ack(max(m, n) + 2, k) 이며, m 을 고정한 1자리 함수 ack(m, ·) 는 모두 원시 재귀 함수이다.
requires: [primitive-recursive-function, basic-primitive-recursive-functions, number-of-functions, power-of-a-real-number, function, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: mathlib4-computability
    loc: "Mathlib/Computability/Ackermann.lean, 정의 ack 와 ack_zero, ack_succ_zero, ack_succ_succ, ack_one, ack_two, ack_three, ack_pos, ack_strictMono_right, add_lt_ack, lt_ack_left, lt_ack_right, ack_strictMono_left, ack_le_ack, ack_succ_right_le_ack_succ_left, ack_ack_lt_ack_max_add_two, pappAck, eval_pappAck, computable₂_ack, Ackermann.lean:60–254, 349–395"
    checked: original
    note: "정의의 세 등식은 출처의 ack(60–72행)와 같다. 출처는 Lean 의 정의 방정식으로 ack 를 정하므로 그런 함수가 있고 하나뿐이라는 것은 언어가 맡는다. 이 항목은 그것을 (1)에서 primitive-recursive-function 의 (2)(0 에서 시작하는 재귀)를 함수의 집합에 한 번, 수에 한 번 써서 증명했다. (2)의 네 값은 ack_one(83행), ack_two(89행), ack_three(95행)이다. (3)은 add_lt_ack(158–168행), (4)는 ack_strictMono_right(127–135행), (5)는 ack_succ_right_le_ack_succ_left(225–230행), (6)은 ack_strictMono_left(180–198행)와 ack_le_ack(222행), (7)은 ack_ack_lt_ack_max_add_two(248–254행)의 진술이다. (3)의 증명은 출처 158–168행과 같은 귀납이다. 출처는 (4)와 (6)을 경우를 나눈 귀납으로 증명하고, 이 항목은 (4)를 (3)에서, (6)을 (4)와 (5)에서 바로 얻었다. (7)의 증명은 출처 248–254행의 부등식의 사슬과 같다. (8)의 구성은 출처의 pappAck(349–357행)와 같은 꼴이다: 출처는 pappAck 0 = succ 로 두고 pappAck (m + 1) 을 pappAck m 의 코드 c 로부터 처음 값 c(1), 한 단계에서 c 를 앞 값에 적용하는 prec 로 만들며, eval_pappAck(381–386행)에서 그 값이 ack m n 임을 보이고 이것을 계산 가능성(computable₂_ack, 389행)의 증명에 쓴다."
  - ref: open-logic-project-text
    loc: "Non-Primitive Recursive Functions 절, content/computability/recursive-functions/non-pr-functions.tex:30–43; Rózsa Péter 절, content/history/biographies/rozsa-peter.tex:44–48"
    checked: original
    note: "출처는 g_0(x) = x + 1, g_{n+1}(x) = g_n^x(x) 로 함수열을 정하고, 각 g_n 이 원시 재귀라는 것을 '확인할 수 있다'고 하며(38행) g_1(x) = 2x, g_2(x) = 2^x·x 를 적는다(39–40행). 그리고 Ackermann–Péter 함수는 '본질적으로' G(x) = g_x(x) 라고 한다(41–42행). 출처의 g_n 은 이 항목의 ack(n, ·) 와 다른 함수이다(예: g_1(x) = 2x, ack(1, x) = x + 2). (8)은 출처 38행이 g_n 에 대해 말하는 것과 같은 꼴의 진술을 ack(m, ·) 에 대해 증명한 것이다. 이름 '아커만–페테르 함수'를 별칭에 둔 것은 출처 41행의 이름을 따른 것이다. 출처의 Rózsa Péter 절은 페테르가 아커만의 앞선 결과를 단순하게 한 함수가 지금 흔히 아커만 함수, 더 바르게는 아커만–페테르 함수라 불린다고 적는다(rozsa-peter.tex:44–48)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. mathlib 의 근거 줄과 (5)의 등호 경우를 확인"
updated: 2026-12-17
---

:::statement
$k$자리 함수, 원시 재귀 함수, $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Proj}^k_i$, $\operatorname{Succ}$는 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $\operatorname{Const}^n_c$, $\max$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 아래에서 $m, n, k, n', m' \in \mathbb{Z}_{\ge 0}$이다.

**아커만 함수.** 모든 $m$, $n$에서
$$
\begin{aligned}
&\operatorname{ack}(0, n) = n + 1, \\
&\operatorname{ack}(m + 1, 0) = \operatorname{ack}(m, 1), \\
&\operatorname{ack}(m + 1, n + 1) \\
&\quad = \operatorname{ack}(m, \operatorname{ack}(m + 1, n))
\end{aligned}
$$
인 $2$자리 함수 $\operatorname{ack}$는 아래 (1)에 의해 정확히 하나 있다. 이것을 **아커만 함수**(Ackermann function)라 한다. $m$마다 $n$에서의 값이 $\operatorname{ack}(m, n)$인 $1$자리 함수를 $\operatorname{ack}_m$으로 쓴다.

다음이 성립한다.

1. (정의) 위의 세 등식을 만족하는 $2$자리 함수가 있고, 그런 $2$자리 함수는 모두 같다.
2. (처음 몇 줄) 모든 $n$에서
   $$
   \begin{aligned}
   \operatorname{ack}(1, n) &= n + 2, \\
   \operatorname{ack}(2, n) &= 2n + 3, \\
   \operatorname{ack}(3, n) &= 2^{n+3} - 3
   \end{aligned}
   $$
   이다.
3. (인자보다 크다) $m + n < \operatorname{ack}(m, n)$이다. 특히 $m < \operatorname{ack}(m, n)$이고 $n < \operatorname{ack}(m, n)$이다.
4. (둘째 인자에 대해 증가) $n < n'$이면 $\operatorname{ack}(m, n) < \operatorname{ack}(m, n')$이고, $n \le n'$이면 $\operatorname{ack}(m, n) \le \operatorname{ack}(m, n')$이다.
5. (한 칸 옮기기) $\operatorname{ack}(m, n + 1) \le \operatorname{ack}(m + 1, n)$이다.
6. (첫째 인자에 대해 증가) $m < m'$이면 $\operatorname{ack}(m, n) < \operatorname{ack}(m', n)$이다. 따라서 $m \le m'$이고 $n \le n'$이면 $\operatorname{ack}(m, n) \le \operatorname{ack}(m', n')$이다.
7. (거듭 쓰기) $\operatorname{ack}(m, \operatorname{ack}(n, k)) < \operatorname{ack}(\max(m, n) + 2, k)$이다.
8. (한 줄씩은 원시 재귀) 모든 $m$에서 $\operatorname{ack}_m$은 원시 재귀 함수이다. $\operatorname{ack}_0 = \operatorname{Succ}$이고
   $$
   \begin{aligned}
   &\operatorname{ack}_{m+1} \\
   &\quad = \operatorname{Rec}\bigl(\operatorname{Const}^0_{c}, \\
   &\qquad \operatorname{Comp}_2(\operatorname{ack}_m, \operatorname{Proj}^2_2)\bigr), \\
   &c = \operatorname{ack}(m, 1)
   \end{aligned}
   $$
   이다.
:::

:::english
$k$-place functions, primitive recursive functions, $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Proj}^k_i$ and $\operatorname{Succ}$ are as in "primitive recursive function", and $\operatorname{Const}^n_c$ and $\max$ are as in "addition, multiplication, powers and truncated subtraction are primitive recursive". $B^A$ is as in "number of functions and of subsets". Below, $m, n, k, n', m' \in \mathbb{Z}_{\ge 0}$.

**Ackermann function.** By (1) below there is exactly one $2$-place function $\operatorname{ack}$ with $\operatorname{ack}(0, n) = n + 1$, $\operatorname{ack}(m + 1, 0) = \operatorname{ack}(m, 1)$ and $\operatorname{ack}(m + 1, n + 1) = \operatorname{ack}(m, \operatorname{ack}(m + 1, n))$ for all $m$, $n$. It is called the **Ackermann function**. For each $m$ we write $\operatorname{ack}_m$ for the $1$-place function whose value at $n$ is $\operatorname{ack}(m, n)$.

The following hold.

1. (Definition) There is a $2$-place function satisfying the three equations, and any two such $2$-place functions are equal.
2. (First rows) For all $n$, $\operatorname{ack}(1, n) = n + 2$, $\operatorname{ack}(2, n) = 2n + 3$ and $\operatorname{ack}(3, n) = 2^{n+3} - 3$.
3. (Larger than the arguments) $m + n < \operatorname{ack}(m, n)$. In particular $m < \operatorname{ack}(m, n)$ and $n < \operatorname{ack}(m, n)$.
4. (Increasing in the second argument) If $n < n'$ then $\operatorname{ack}(m, n) < \operatorname{ack}(m, n')$, and if $n \le n'$ then $\operatorname{ack}(m, n) \le \operatorname{ack}(m, n')$.
5. (Shifting one step) $\operatorname{ack}(m, n + 1) \le \operatorname{ack}(m + 1, n)$.
6. (Increasing in the first argument) If $m < m'$ then $\operatorname{ack}(m, n) < \operatorname{ack}(m', n)$. Hence if $m \le m'$ and $n \le n'$ then $\operatorname{ack}(m, n) \le \operatorname{ack}(m', n')$.
7. (Nesting) $\operatorname{ack}(m, \operatorname{ack}(n, k)) < \operatorname{ack}(\max(m, n) + 2, k)$.
8. (Each row is primitive recursive) For every $m$, $\operatorname{ack}_m$ is primitive recursive. We have $\operatorname{ack}_0 = \operatorname{Succ}$ and $\operatorname{ack}_{m+1} = \operatorname{Rec}(\operatorname{Const}^0_{c}, \operatorname{Comp}_2(\operatorname{ack}_m, \operatorname{Proj}^2_2))$ with $c = \operatorname{ack}(m, 1)$.
:::

## 직관

$\operatorname{ack}(m, \cdot)$를 $m$번째 줄이라 부르면, 각 줄은 바로 앞 줄을 거듭 적용해 만들어집니다. 셋째 등식을 펼치면 $\operatorname{ack}(m + 1, n)$은 $\operatorname{ack}(m, 1)$에 $\operatorname{ack}_m$을 $n$번 더 적용한 값입니다. 그래서 $0$번째 줄은 $1$ 더하기, $1$번째 줄은 $2$ 더하기, $2$번째 줄은 대략 두 배, $3$번째 줄은 대략 $2$의 거듭제곱이고, $4$번째 줄은 $2$의 거듭제곱을 거듭 쌓습니다((2)와 예시).

한 줄 한 줄은 원시 재귀 함수입니다((8)). 앞 줄이 원시 재귀이면 그것을 거듭 적용하는 것은 원시 재귀 한 번이기 때문입니다. 그러나 줄 번호 $m$까지 인자로 받는 두 자리 함수 $\operatorname{ack}$는 원시 재귀가 아닙니다. 원시 재귀 함수 하나는 정해진 수의 재귀만 쓰므로 어느 한 줄보다 느리게 자라는데, $\operatorname{ack}$는 모든 줄을 넘어서기 때문입니다([[ackermann-function-is-not-primitive-recursive|아커만 함수는 원시 재귀 함수가 아니다]]). (3)–(7)의 부등식은 그 증명에 쓰는 도구입니다.

## 성질의 증명

:::proof
[[primitive-recursive-function|원시 재귀 함수]]를 "PRF", [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]를 "BPR"로 줄여 번호를 인용한다. 정수의 순서와 덧셈은 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z7)로 다룬다. $\mathbb{Z}_{\ge 0}$에서 $\mathbb{Z}_{\ge 0}$으로의 함수 전체의 집합 $(\mathbb{Z}_{\ge 0})^{\mathbb{Z}_{\ge 0}}$를 $Y$로 쓴다.

**(1)** 존재: $\varphi \in Y$마다 PRF의 (2)를 집합 $\mathbb{Z}_{\ge 0}$, 처음 값 $\varphi(1)$, $(n, t)$에서 값이 $\varphi(t)$인 함수에 쓰면, $\psi(0) = \varphi(1)$이고 모든 $n$에서 $\psi(n + 1) = \varphi(\psi(n))$인 $\psi \in Y$가 정확히 하나 있다. 이 $\psi$를 $T(\varphi)$로 쓰면 $T : Y \to Y$는 함수이다. PRF의 (2)를 집합 $Y$, 처음 값 $\sigma$($\sigma(n) = n + 1$), $(m, \varphi)$에서 값이 $T(\varphi)$인 함수에 쓰면 $u(0) = \sigma$이고 모든 $m$에서 $u(m + 1) = T(u(m))$인 함수 $u : \mathbb{Z}_{\ge 0} \to Y$가 있다. $\langle m, n \rangle$에서의 값이 $u(m)(n)$인 $2$자리 함수를 $\operatorname{ack}$로 두면 $\operatorname{ack}(0, n) = \sigma(n) = n + 1$이고, $u(m + 1) = T(u(m))$에서
$$
\begin{aligned}
&\operatorname{ack}(m + 1, 0) \\
&\quad = u(m)(1) = \operatorname{ack}(m, 1), \\
&\operatorname{ack}(m + 1, n + 1) \\
&\quad = u(m)(u(m + 1)(n)) \\
&\quad = \operatorname{ack}(m, \operatorname{ack}(m + 1, n))
\end{aligned}
$$
이다.

유일성: $a$, $a'$이 둘 다 세 등식을 만족한다고 하자. $m$에 대한 귀납법으로 "모든 $n$에서 $a(m, n) = a'(m, n)$"을 보인다. $m = 0$이면 둘 다 $n + 1$이다. $m$에서 성립하면 $n$에 대한 귀납법으로 $a(m + 1, n) = a'(m + 1, n)$이다. $n = 0$이면 둘 다 $m$에서의 값 $a(m, 1) = a'(m, 1)$이고, $n$에서 같으면 $a(m + 1, n + 1) = a(m, a(m + 1, n)) = a'(m, a'(m + 1, n)) = a'(m + 1, n + 1)$이다. PRF의 (1)에 의해 $a = a'$이다.

**(2)** 모두 $n$에 대한 귀납법이다. $\operatorname{ack}(1, 0) = \operatorname{ack}(0, 1) = 2$이고 $\operatorname{ack}(1, n + 1) = \operatorname{ack}(0, n + 2) = n + 3$이다. $\operatorname{ack}(2, 0) = \operatorname{ack}(1, 1) = 3$이고 $\operatorname{ack}(2, n + 1) = \operatorname{ack}(1, 2n + 3) = 2n + 5$이다. $\operatorname{ack}(3, 0) = \operatorname{ack}(2, 1) = 5 = 2^3 - 3$이고
$$
\begin{aligned}
&\operatorname{ack}(3, n + 1) \\
&\quad = \operatorname{ack}(2, 2^{n+3} - 3) \\
&\quad = 2 \cdot 2^{n+3} - 6 + 3 \\
&\quad = 2^{n+4} - 3
\end{aligned}
$$
이다([[power-of-a-real-number|실수의 거듭제곱]]의 정의 $a^{n+1} = a^n a$).

**(3)** $m$에 대한 귀납법으로 "모든 $n$에서 $m + n < \operatorname{ack}(m, n)$"을 보인다. $m = 0$이면 $n < n + 1$이다. $m$에서 성립한다고 하고 $n$에 대한 귀납법을 쓴다. $n = 0$이면 $m + 1 < \operatorname{ack}(m, 1) = \operatorname{ack}(m + 1, 0)$이다. $(m + 1) + n < \operatorname{ack}(m + 1, n)$이면 $w = \operatorname{ack}(m + 1, n) \ge m + n + 2$이고
$$
\begin{aligned}
&\operatorname{ack}(m + 1, n + 1) \\
&\quad = \operatorname{ack}(m, w) > m + w \\
&\quad \ge 2m + n + 2 \\
&\quad \ge (m + 1) + (n + 1)
\end{aligned}
$$
이다. 나머지 두 부등식은 $0 \le m$, $0 \le n$에서 나온다.

**(4)** 먼저 $\operatorname{ack}(m, n) < \operatorname{ack}(m, n + 1)$을 보인다. $m = 0$이면 $n + 1 < n + 2$이다. $m \ge 1$이면 $m = m_0 + 1$로 쓰고 (3)을 $w = \operatorname{ack}(m, n)$에 쓰면 $\operatorname{ack}(m, n + 1) = \operatorname{ack}(m_0, w) > w$이다. 그러면 $n' - n$에 대한 귀납법으로 $n < n'$에서 $\operatorname{ack}(m, n) < \operatorname{ack}(m, n')$이고, $n = n'$이면 등식이므로 둘째 문장이 나온다.

**(5)** $n = 0$이면 $\operatorname{ack}(m + 1, 0) = \operatorname{ack}(m, 1)$이므로 등식이다. $n = n_0 + 1$이면 (3)에 의해 $\operatorname{ack}(m + 1, n_0) > m + 1 + n_0 \ge n_0 + 1$이므로 $\operatorname{ack}(m + 1, n_0) \ge n_0 + 2 = n + 1$이고, (4)에 의해
$$
\begin{aligned}
&\operatorname{ack}(m, n + 1) \\
&\quad \le \operatorname{ack}(m, \operatorname{ack}(m + 1, n_0)) \\
&\quad = \operatorname{ack}(m + 1, n)
\end{aligned}
$$
이다.

**(6)** (4)와 (5)에 의해 $\operatorname{ack}(m, n) < \operatorname{ack}(m, n + 1) \le \operatorname{ack}(m + 1, n)$이다. $m' - m$에 대한 귀납법으로 첫 문장이 나온다. 둘째 문장은 $\operatorname{ack}(m, n) \le \operatorname{ack}(m', n) \le \operatorname{ack}(m', n')$이다(첫 문장과 $m = m'$의 등식, (4)).

**(7)** $M = \max(m, n)$이라 하자. $n < M + 1$이므로 (6)에 의해 $\operatorname{ack}(n, k) < \operatorname{ack}(M + 1, k)$이다. (6), (4), 정의, (5)를 차례로 쓰면
$$
\begin{aligned}
&\operatorname{ack}(m, \operatorname{ack}(n, k)) \\
&\quad \le \operatorname{ack}(M, \operatorname{ack}(n, k)) \\
&\quad < \operatorname{ack}(M, \operatorname{ack}(M + 1, k)) \\
&\quad = \operatorname{ack}(M + 1, k + 1) \\
&\quad \le \operatorname{ack}(M + 2, k)
\end{aligned}
$$
이다.

**(8)** $\operatorname{ack}_0(n) = n + 1 = \operatorname{Succ}(n)$이다. $h = \operatorname{Rec}(\operatorname{Const}^0_c, \operatorname{Comp}_2(\operatorname{ack}_m, \operatorname{Proj}^2_2))$는 PRF의 (3)($k = 0$)에 의해 $h(0) = c = \operatorname{ack}(m, 1)$, $h(n + 1) = \operatorname{ack}_m(h(n))$인 $1$자리 함수이다. 정의의 둘째·셋째 등식에 의해 $\operatorname{ack}_{m+1}$도 같은 두 등식을 만족하므로 PRF의 (3)에 의해 $h = \operatorname{ack}_{m+1}$이다. $m$에 대한 귀납법: $\operatorname{Succ}$는 기본 함수이고, $\operatorname{ack}_m$이 원시 재귀이면 BPR의 (1)과 PRF의 (4)에 의해 $\operatorname{ack}_{m+1}$도 그렇다.
:::

## 예시와 반례

:::example[작은 값의 표]
(2)와 정의로 계산하면 다음과 같습니다.
$$
\begin{array}{c|cccc}
 & n = 0 & 1 & 2 & 3 \\ \hline
m = 0 & 1 & 2 & 3 & 4 \\
1 & 2 & 3 & 4 & 5 \\
2 & 3 & 5 & 7 & 9 \\
3 & 5 & 13 & 29 & 61
\end{array}
$$
$m = 4$인 줄은 $\operatorname{ack}(4, 0) = \operatorname{ack}(3, 1) = 13$이고 $\operatorname{ack}(4, 1) = \operatorname{ack}(3, 13) = 2^{16} - 3 = 65533$입니다. $\operatorname{ack}(4, 2) = \operatorname{ack}(3, 65533) = 2^{65536} - 3$은 십진법으로 $19729$자리의 수입니다.
:::

:::counterexample[셋째 등식은 $m + n$에 대한 재귀가 아니다]
셋째 등식 $\operatorname{ack}(m + 1, n + 1) = \operatorname{ack}(m, \operatorname{ack}(m + 1, n))$은 $\operatorname{ack}(m + 1, n + 1)$을 더 큰 둘째 인자 $\operatorname{ack}(m + 1, n)$에서의 $m$번째 줄의 값으로 부릅니다. 그래서 "$\operatorname{ack}(m, n)$을 $m + n$이 더 작은 값들로 정한다"는 꼴이 아니고, 둘째 인자에 대한 값의 경로 재귀로도 바로 쓸 수 없습니다. 예를 들어 $\operatorname{ack}(2, 1) = \operatorname{ack}(1, \operatorname{ack}(2, 0)) = \operatorname{ack}(1, 3)$에서 $1 + 3 > 2 + 1$입니다. (1)의 증명은 이 점을 줄 하나를 통째로 함수 $u(m) \in Y$로 보아 피합니다.
:::

## 확인 질문

:::check[$\operatorname{ack}(2, 2)$를 정의의 등식만으로 계산하면?]
$\operatorname{ack}(2, 0) = \operatorname{ack}(1, 1) = \operatorname{ack}(0, \operatorname{ack}(1, 0)) = \operatorname{ack}(0, \operatorname{ack}(0, 1)) = 3$이고, $\operatorname{ack}(2, 1) = \operatorname{ack}(1, 3) = 5$, $\operatorname{ack}(2, 2) = \operatorname{ack}(1, 5) = 7$입니다($\operatorname{ack}(1, n) = n + 2$를 같은 방법으로 셉니다). (2)의 $2 \cdot 2 + 3 = 7$과 같습니다.
:::

:::check[(5)에서 등호가 성립하는 것은 언제인가?]
$n = 0$이면 정의의 둘째 등식이므로 등호입니다. $m = 0$이면 (2)에 의해 $\operatorname{ack}(0, n + 1) = n + 2 = \operatorname{ack}(1, n)$이므로 역시 등호입니다. $m \ge 1$이고 $n \ge 1$이면 (3)에 의해 $\operatorname{ack}(m + 1, n - 1) \ge m + n + 1 > n + 1$이므로, (4)와 정의의 셋째 등식에 의해 $\operatorname{ack}(m, n + 1) < \operatorname{ack}(m, \operatorname{ack}(m + 1, n - 1)) = \operatorname{ack}(m + 1, n)$입니다. 곧 등호는 정확히 $m = 0$이거나 $n = 0$일 때입니다.
:::
