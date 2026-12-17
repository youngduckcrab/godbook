---
title: 아커만 함수는 재귀 함수이다
title_en: The Ackermann Function Is Recursive
aliases: [아커만 함수의 계산표, 아커만 계산표, Ackermann function is recursive, Ackermann function is computable, computation table for the Ackermann function]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: 각 항이 셋쌍 (a, b, v) 의 부호이고, 그 셋쌍이 아커만 함수의 세 정의 등식 가운데 하나를 앞의 항들로 정당화하는 유한열을 계산표라 한다. 계산표의 부호 전체는 원시 재귀 관계이고, 계산표의 항은 모두 아커만 함수의 그래프 위에 있으며, 모든 (m, n) 에 마지막 항이 (m, n, ack(m, n)) 인 계산표가 있다. 그래서 ack(m, n) 은 그런 계산표의 부호 가운데 가장 작은 것을 최소화로 찾아 읽을 수 있고, 아커만 함수는 원시 재귀 함수가 아닌 재귀 함수이다.
requires: [ackermann-function, ackermann-function-is-not-primitive-recursive, partial-recursive-function, unbounded-minimization, code-of-finite-sequence, primitive-recursive-relation, primitive-recursive-function, basic-primitive-recursive-functions, bounded-minimization, string-of-symbols, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: mathlib4-computability
    loc: "Mathlib/Computability/Ackermann.lean, Main results 와 pappAck, eval_pappAck, computable₂_ack, Ackermann.lean:27, 349–395"
    checked: original
    note: "(5)의 '아커만 함수는 재귀 함수이다'는 출처의 computable₂_ack(27행의 요약 'the two-argument Ackermann function is computable', 389–395행의 정리)와 같은 내용이다. 출처의 Computable₂ 는 부분 재귀 함수의 코드(Nat.Partrec.Code)로 정의한 계산 가능성이다. 출처의 증명은 ack m 을 계산하는 코드 pappAck m 을 m 에 대한 재귀로 만들고(349–357행. 설명 'This is used to prove that the Ackermann function is computable'), 그 코드의 평가가 ack m n 이라는 것(eval_pappAck, 380–386행)과 코드의 평가 함수가 부분 재귀라는 것으로 두 인자 함수의 계산 가능성을 얻는다(389–395행). 이 항목의 증명은 계산표의 부호를 최소화로 찾는 길로, 코드와 평가 함수를 쓰지 않는다. (6)의 '원시 재귀 함수가 아니다' 쪽은 같은 파일의 not_primrec₂_ack(344–345행)이다."
  - ref: open-logic-project-text
    loc: "Non-Primitive Recursive Functions 절, content/computability/recursive-functions/non-pr-functions.tex:30–43"
    checked: original
    note: "출처는 원시 재귀가 아닌 계산 가능한 함수의 더 구체적인 예로 함수열 g_n(g_0(x) = x+1, g_{n+1}(x) = g_n^x(x))을 들고, Ackermann–Péter 함수는 본질적으로 G(x) = g_x(x) 이며 그것이 어떤 원시 재귀 함수보다 빨리 자란다는 것을 보일 수 있다고 적는다(30–43행). 이 항목의 (6)은 이 사이트의 ack 에 대해 '재귀 함수이고 원시 재귀 함수가 아니다'를 이 사이트의 정의로 진술한 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 계산표 증명을 지휘자가 통독했고 계산표 판정을 프로그램으로 대조"
updated: 2026-12-17
---

:::statement
$\operatorname{code}$, $\operatorname{code}(x_1, \dots, x_k)$, 길이 $\operatorname{lh}$, $i$번째 성분 $(t)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이고, $\operatorname{ack}$는 [[ackermann-function|아커만 함수]]의 것이다. $k$자리 관계, 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, $\mu y\, [R(\vec{x}, y)]$는 [[unbounded-minimization|최소화]]의 것이며, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. 기호열, $\operatorname{len}$, $\frown$은 [[string-of-symbols|기호열]]의 것이다. 아래에서 기호열은 $\mathbb{Z}_{\ge 0}$ 위의 기호열이다.

**계산표.** 기호열 $s$가 **아커만 계산표**(줄여서 **계산표**)라는 것은 $\operatorname{len}(s) \ge 1$이고, $1 \le i \le \operatorname{len}(s)$인 모든 $i$에서 $s(i) = \operatorname{code}(a, b, v)$인 수 $a$, $b$, $v$가 있어 다음 셋 가운데 하나가 성립한다는 것이다.
- (T1) $a = 0$이고 $v = b + 1$이다.
- (T2) $a \ge 1$, $b = 0$이고, $1 \le j < i$인 어떤 $j$에서 $s(j) = \operatorname{code}(a - 1, 1, v)$이다.
- (T3) $a \ge 1$, $b \ge 1$이고, 수 $w$와 $1 \le j < i$, $1 \le j' < i$인 어떤 $j$, $j'$에서
  $$
  \begin{aligned}
  s(j) &= \operatorname{code}(a, b - 1, w), \\
  s(j') &= \operatorname{code}(a - 1, w, v)
  \end{aligned}
  $$
  이다.

어떤 계산표 $s$에 대해 $t = \operatorname{code}(s)$인 수 $t$ 전체의 $1$자리 관계를 $\operatorname{Tab}$으로 쓴다. 또 $\operatorname{Tab}(t)$이고 $d = (t)_{\operatorname{lh}(t)}$가 $(d)_1 = m$, $(d)_2 = n$을 만족하는 $\langle m, n, t \rangle$ 전체의 $3$자리 관계를 $\operatorname{Tab}_{\mathrm{ack}}$로 쓴다.

다음이 성립한다.

1. (원시 재귀성) $\operatorname{Tab}$과 $\operatorname{Tab}_{\mathrm{ack}}$는 원시 재귀 관계이다.
2. (표의 항은 맞다) $s$가 계산표이고 $1 \le i \le \operatorname{len}(s)$이면 $s(i) = \operatorname{code}(a, b, \operatorname{ack}(a, b))$인 수 $a$, $b$가 있다.
3. (이어 붙이기) $s$, $s'$이 계산표이면 $s \frown s'$은 계산표이다. 또 $s$가 계산표이고 수 $a$, $b$, $v$가 $i = \operatorname{len}(s) + 1$로 읽은 (T1), (T2), (T3) 가운데 하나를 $s$의 항으로 만족하면 $s \frown \langle \operatorname{code}(a, b, v) \rangle$은 계산표이다.
4. (표가 있다) 모든 수 $m$, $n$에 대하여 마지막 항이 $\operatorname{code}(m, n, \operatorname{ack}(m, n))$인 계산표가 있다.
5. (재귀 함수) 모든 $m$, $n$에서 $\operatorname{Tab}_{\mathrm{ack}}(m, n, t)$인 $t$가 있고, $t_0 = \mu t\, [\operatorname{Tab}_{\mathrm{ack}}(m, n, t)]$, $d_0 = (t_0)_{\operatorname{lh}(t_0)}$로 두면 $\operatorname{ack}(m, n) = (d_0)_3$이다. 따라서 $\operatorname{ack}$는 재귀 함수이다.
6. (원시 재귀가 아닌 재귀 함수) $\operatorname{ack}$와, $n$에서의 값이 $\operatorname{ack}(n, n)$인 $1$자리 함수는 재귀 함수이고 원시 재귀 함수가 아니다. 따라서 원시 재귀 함수 전체는 재귀 함수 전체의 진부분집합이다.
:::

:::english
$\operatorname{code}$, $\operatorname{code}(x_1, \dots, x_k)$, the length $\operatorname{lh}$ and the $i$-th component $(t)_i$ are as in "code of a finite sequence", and $\operatorname{ack}$ is as in "Ackermann function". $k$-place relations and primitive recursive relations are as in "primitive recursive relation", $\mu y\, [R(\vec{x}, y)]$ is as in "unbounded minimization", and partial recursive and recursive functions are as in "partial recursive functions and recursive functions". Strings, $\operatorname{len}$ and $\frown$ are as in "string of symbols". Below, strings are strings over $\mathbb{Z}_{\ge 0}$.

**Computation tables.** A string $s$ is an **Ackermann computation table** (for short, a **table**) if $\operatorname{len}(s) \ge 1$ and for every $1 \le i \le \operatorname{len}(s)$ there are numbers $a$, $b$, $v$ with $s(i) = \operatorname{code}(a, b, v)$ such that one of the following holds: (T1) $a = 0$ and $v = b + 1$; (T2) $a \ge 1$, $b = 0$ and $s(j) = \operatorname{code}(a - 1, 1, v)$ for some $1 \le j < i$; (T3) $a \ge 1$, $b \ge 1$ and there are a number $w$ and $1 \le j, j' < i$ with $s(j) = \operatorname{code}(a, b - 1, w)$ and $s(j') = \operatorname{code}(a - 1, w, v)$.

Let $\operatorname{Tab}$ be the $1$-place relation consisting of the numbers $t = \operatorname{code}(s)$ for tables $s$, and let $\operatorname{Tab}_{\mathrm{ack}}$ be the $3$-place relation consisting of the $\langle m, n, t \rangle$ with $\operatorname{Tab}(t)$ such that $d = (t)_{\operatorname{lh}(t)}$ satisfies $(d)_1 = m$ and $(d)_2 = n$.

The following hold.

1. (Primitive recursiveness) $\operatorname{Tab}$ and $\operatorname{Tab}_{\mathrm{ack}}$ are primitive recursive relations.
2. (Entries are correct) If $s$ is a table and $1 \le i \le \operatorname{len}(s)$, then $s(i) = \operatorname{code}(a, b, \operatorname{ack}(a, b))$ for some numbers $a$, $b$.
3. (Concatenation) If $s$ and $s'$ are tables then so is $s \frown s'$. If $s$ is a table and numbers $a$, $b$, $v$ satisfy one of (T1), (T2), (T3) read with $i = \operatorname{len}(s) + 1$ and the entries of $s$, then $s \frown \langle \operatorname{code}(a, b, v) \rangle$ is a table.
4. (Tables exist) For all numbers $m$, $n$ there is a table whose last entry is $\operatorname{code}(m, n, \operatorname{ack}(m, n))$.
5. (Recursive function) For all $m$, $n$ there is $t$ with $\operatorname{Tab}_{\mathrm{ack}}(m, n, t)$, and with $t_0 = \mu t\, [\operatorname{Tab}_{\mathrm{ack}}(m, n, t)]$ and $d_0 = (t_0)_{\operatorname{lh}(t_0)}$ we have $\operatorname{ack}(m, n) = (d_0)_3$. Hence $\operatorname{ack}$ is a recursive function.
6. (A recursive function that is not primitive recursive) $\operatorname{ack}$ and the $1$-place function with value $\operatorname{ack}(n, n)$ at $n$ are recursive functions and are not primitive recursive. Hence the set of primitive recursive functions is a proper subset of the set of recursive functions.
:::

## 직관

$\operatorname{ack}(m, n)$을 손으로 계산하면, 정의의 세 등식을 써서 필요한 값을 하나씩 적어 나가게 됩니다. 계산표는 그 적어 나간 기록입니다. 기록의 각 줄 $(a, b, v)$는 "$\operatorname{ack}(a, b) = v$"라는 주장이고, 그 주장이 정의의 어느 등식과 앞서 적힌 어느 줄로 정당화되는지가 (T1)–(T3)입니다. 기록이 올바른지는 각 줄마다 앞의 줄들을 훑어보면 되므로 정해진 횟수 안에 확인할 수 있습니다. 그래서 $\operatorname{Tab}$은 원시 재귀 관계입니다((1)).

어려운 것은 기록이 얼마나 길어지는지 미리 알 수 없다는 것입니다. 그래서 "$(m, n, \cdot)$로 끝나는 올바른 기록"을 상한 없이 찾는 최소화가 필요하고, 찾은 기록의 마지막 줄에서 값을 읽습니다((5)). 기록이 늘 있다는 것((4))이 찾기가 끝난다는 보장이고, 기록의 줄이 모두 맞다는 것((2))이 읽은 값이 옳다는 보장입니다.

## 증명

:::proof
[[code-of-finite-sequence|유한열의 부호]]를 "부호", [[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec", [[string-of-symbols|기호열]]을 "기호열"로 줄여 번호를 인용한다. 정수의 순서와 덧셈은 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z7)로 다룬다. 부호의 (1)에 의해 $\operatorname{code}$는 전단사이므로, $\operatorname{code}(a, b, v) = \operatorname{code}(a', b', v')$이면 $a = a'$, $b = b'$, $v = v'$이다(기호열 (2)). 또 $\operatorname{code}(a, b, v) \ne 0$이다.

**(1)** $c$가 수일 때, $\operatorname{lh}(c) = 3$인 것은 정확히 어떤 $a$, $b$, $v$에서 $c = \operatorname{code}(a, b, v)$일 때이고, 그때 $a = (c)_1$, $b = (c)_2$, $v = (c)_3$이다(부호의 (1), (3)(ii), (iii)). 수 $t$, $i$에서 $c = (t)_i$, $a = (c)_1$, $b = (c)_2$, $v = (c)_3$으로 두고, $2$자리 관계 $E(t, i)$를 다음이 참이라는 것으로 정한다: $\operatorname{lh}(c) = 3$이고 다음 셋 가운데 하나가 참이다.
- (E1) $a = 0 \wedge v = b + 1$.
- (E2) $a \ge 1 \wedge b = 0 \wedge \exists j < i\, \bigl((t)_j = \operatorname{code}(a \mathbin{\dot{-}} 1, 1, v)\bigr)$.
- (E3) $a \ge 1 \wedge b \ge 1 \wedge \exists j < i\, \exists j' < i\, \bigl((t)_j = \operatorname{code}(a, b \mathbin{\dot{-}} 1, w_j) \wedge (t)_{j'} = \operatorname{code}(a \mathbin{\dot{-}} 1, w_j, v)\bigr)$, 여기서 $w_j = ((t)_j)_3$.

$\langle t, i \rangle$에서 $(t)_i$, 그 성분, $\operatorname{code}(\cdot, \cdot, \cdot)$, 상수, $+$, $\mathbin{\dot{-}}$은 모두 원시 재귀 함수이다(부호의 (4), [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1), (2), (5), [[primitive-recursive-function|원시 재귀 함수]]의 (4), (7)). 그러므로 괄호 안의 관계는 PRR의 (1), (3)에 의해 원시 재귀이고, $\exists j < i$, $\exists j' < i$는 PRR의 (4)(ii)와 (3)으로 원시 재귀이고(괄호 안의 관계를 $\langle t, i, j \rangle$의 관계로 보아 $\langle t, i, y \rangle$에서 $\exists j < y$인 관계를 만든 뒤, PRR의 (3)으로 $y$ 자리에 $i$를 넣는다. $j'$도 같다), $\wedge$, $\vee$는 PRR의 (2)로 원시 재귀이다. 따라서 $E$는 원시 재귀 관계이다.

$t = \operatorname{code}(s)$이고 $1 \le i \le \operatorname{len}(s)$이면 $E(t, i)$인 것은 정확히 $s(i)$가 계산표의 조건을 만족할 때이다. 부호의 (3)(iii)에 의해 $1 \le j \le \operatorname{len}(s)$에서 $(t)_j = s(j)$이고 $(t)_0 = 0$이다. $0 \ne \operatorname{code}(\cdot, \cdot, \cdot)$이므로 $j = 0$은 (E2), (E3)의 등식을 만족하지 않고, 그래서 "$\exists j < i$"는 "$1 \le j < i$인 어떤 $j$"와 같다. (E3)에서 $s(j) = \operatorname{code}(a, b - 1, w)$이면 $w = (s(j))_3 = w_j$이므로 (T3)의 "어떤 $w$"는 $w_j$로 바꿀 수 있다. $a \ge 1$이면 $a \mathbin{\dot{-}} 1 = a - 1$이고 $b \ge 1$이면 $b \mathbin{\dot{-}} 1 = b - 1$이다.

이제 $\operatorname{Tab}(t)$인 것은 정확히 $\operatorname{lh}(t) \ge 1$이고 $1 \le i \le \operatorname{lh}(t)$인 모든 $i$에서 $E(t, i)$일 때이다. 부호의 (1)에 의해 $t = \operatorname{code}(s)$인 $s$가 하나 있고 (3)(ii)에 의해 $\operatorname{lh}(t) = \operatorname{len}(s)$이기 때문이다. 부호의 (5)(i)과 PRR의 (1), (2)에 의해 $\operatorname{Tab}$은 원시 재귀 관계이다. $\operatorname{Tab}_{\mathrm{ack}}$는 $\operatorname{Tab}(t)$와 두 등식 $((t)_{\operatorname{lh}(t)})_1 = m$, $((t)_{\operatorname{lh}(t)})_2 = n$의 교집합이므로 PRR의 (1)–(3)에 의해 원시 재귀이다.

**(2)** 그렇지 않은 $i$가 있다고 하고 [[well-ordering-principle|정렬 원리]]로 가장 작은 것을 $i$라 하자. $s(i) = \operatorname{code}(a, b, v)$이고 (T1)–(T3) 가운데 하나가 성립한다. (T1)이면 $v = b + 1 = \operatorname{ack}(0, b)$이다. (T2)이면 $j < i$이므로 $s(j) = \operatorname{code}(a', b', \operatorname{ack}(a', b'))$인 $a'$, $b'$이 있고, $s(j) = \operatorname{code}(a - 1, 1, v)$와 비교하면 $v = \operatorname{ack}(a - 1, 1) = \operatorname{ack}(a, 0)$이다. (T3)이면 같은 방법으로 $w = \operatorname{ack}(a, b - 1)$이고 $v = \operatorname{ack}(a - 1, w)$이므로, [[ackermann-function|아커만 함수]]의 셋째 등식에 의해 $v = \operatorname{ack}(a, b)$이다. 어느 경우든 $i$는 그렇지 않은 수가 아니므로 모순이다.

**(3)** $u = s \frown s'$, $\ell = \operatorname{len}(s)$라 하자. 이어 붙이기의 정의에 의해 $i \le \ell$이면 $u(i) = s(i)$이고 $1 \le i' \le \operatorname{len}(s')$이면 $u(\ell + i') = s'(i')$이며, 기호열 (3)(i)에 의해 $\operatorname{len}(u) = \ell + \operatorname{len}(s') \ge 1$이다. $i \le \ell$이면 $s(i)$의 조건에 쓰인 $j, j' < i$는 $u$에서도 같은 항이다. $i = \ell + i'$이면 $s'(i')$의 조건에 쓰인 $1 \le j, j' < i'$를 $\ell + j$, $\ell + j'$로 옮기면 $1 \le \ell + j < i$이고 $u(\ell + j) = s'(j)$이므로 $u(i)$가 같은 조건을 만족한다. 둘째 문장: $u = s \frown \langle \operatorname{code}(a, b, v) \rangle$이면 앞의 항은 첫 문장과 같고, 마지막 항 $i = \ell + 1$의 조건은 가정이다.

**(4)** $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "모든 $n$에서 마지막 항이 $\operatorname{code}(m, n, \operatorname{ack}(m, n))$인 계산표가 있다"를 보인다.

$m = 0$: $\langle \operatorname{code}(0, n, n + 1) \rangle$은 (T1)에 의해 계산표이고 $n + 1 = \operatorname{ack}(0, n)$이다.

$m$에서 성립한다고 하고 $m + 1$에서 $n$에 대한 귀납법을 쓴다. $n = 0$: 귀납 가정에 의해 마지막 항이 $\operatorname{code}(m, 1, \operatorname{ack}(m, 1))$인 계산표 $s$가 있다. (T2)를 $j = \operatorname{len}(s)$로 만족하므로 (3)에 의해 $s \frown \langle \operatorname{code}(m + 1, 0, \operatorname{ack}(m, 1)) \rangle$은 계산표이고, $\operatorname{ack}(m, 1) = \operatorname{ack}(m + 1, 0)$이다. $n$에서 $n + 1$로: $n$에 대한 가정에 의해 마지막 항이 $\operatorname{code}(m + 1, n, w)$인 계산표 $s_1$이 있고($w = \operatorname{ack}(m + 1, n)$), $m$에 대한 가정을 $w$에 쓰면 마지막 항이 $\operatorname{code}(m, w, v)$인 계산표 $s_2$가 있다($v = \operatorname{ack}(m, w)$). (3)에 의해 $s_1 \frown s_2$는 계산표이고, 그 $\operatorname{len}(s_1)$번째 항과 $\operatorname{len}(s_1) + \operatorname{len}(s_2)$번째 항이 (T3)의 $j$, $j'$이 되므로 다시 (3)에 의해
$$
\begin{aligned}
&s_1 \frown s_2 \\
&\quad \frown \langle \operatorname{code}(m + 1, n + 1, v) \rangle
\end{aligned}
$$
은 계산표이다. 아커만 함수의 셋째 등식에 의해 $v = \operatorname{ack}(m + 1, n + 1)$이다.

**(5)** (4)의 계산표를 $s$, $t = \operatorname{code}(s)$라 하면 $\operatorname{Tab}(t)$이고, 부호의 (3)(ii), (iii)에 의해 $(t)_{\operatorname{lh}(t)} = s(\operatorname{len}(s)) = \operatorname{code}(m, n, \operatorname{ack}(m, n))$이므로 그 첫째·둘째 성분은 $m$, $n$이다. 곧 $\operatorname{Tab}_{\mathrm{ack}}(m, n, t)$이다. 모든 $\langle m, n \rangle$에 이런 $t$가 있고 (1)에 의해 $\operatorname{Tab}_{\mathrm{ack}}$는 원시 재귀이므로, PRec의 (6)에 의해 $\langle m, n \rangle$에서 값이 $t_0$인 $2$자리 함수 $M$은 재귀 함수이고 $\operatorname{Tab}_{\mathrm{ack}}(m, n, t_0)$이다. 그러면 $t_0 = \operatorname{code}(s_0)$인 계산표 $s_0$이 있고, (2)에 의해 $d_0 = s_0(\operatorname{len}(s_0)) = \operatorname{code}(a, b, \operatorname{ack}(a, b))$인 $a$, $b$가 있다. $(d_0)_1 = m$, $(d_0)_2 = n$이므로 $a = m$, $b = n$이고 $(d_0)_3 = \operatorname{ack}(m, n)$이다.

$t$에서 값이 $((t)_{\operatorname{lh}(t)})_3$인 $1$자리 함수 $V$는 원시 재귀 함수이므로 PRec의 (4)에 의해 재귀 함수이다. 방금 보인 것은 모든 $\langle m, n \rangle$에서 $\operatorname{ack}(m, n) = V(M(m, n))$이라는 것이므로 $\operatorname{ack} = \operatorname{Comp}_2(V, M)$이고, PRec의 (5)에 의해 재귀 함수이다.

**(6)** PRec의 (5)를 $n = 1$, $a(1) = a(2) = 1$로 쓰면 $n$에서 값이 $\operatorname{ack}(n, n)$인 $1$자리 함수는 부분 재귀 함수이고, 전역이므로 재귀 함수이다. 둘이 원시 재귀가 아니라는 것은 [[ackermann-function-is-not-primitive-recursive|아커만 함수는 원시 재귀 함수가 아니다]]의 (2), (3)이다. PRec의 (4)에 의해 원시 재귀 함수는 모두 재귀 함수이므로 포함은 진부분집합이다.
:::

## 예시와 반례

:::example[$\operatorname{ack}(1, 1)$의 계산표]
셋쌍 $(a, b, v)$를 그 부호 $\operatorname{code}(a, b, v)$ 대신 적으면, 다음 네 항의 열은 계산표입니다.
$$
\begin{aligned}
&(0, 1, 2),\ (1, 0, 2), \\
&(0, 2, 3),\ (1, 1, 3)
\end{aligned}
$$
첫째 항과 셋째 항은 (T1), 둘째 항은 첫째 항으로 (T2), 넷째 항은 둘째 항($w = 2$)과 셋째 항으로 (T3)입니다. 마지막 항에서 $\operatorname{ack}(1, 1) = 3$을 읽습니다. 이것은 (4)의 증명이 만드는 계산표와 같습니다.
:::

:::counterexample[근거가 뒤에 오는 열]
두 항의 열 $(1, 0, 2),\ (0, 1, 2)$은 계산표가 아닙니다. 첫째 항 $(1, 0, 2)$는 (T2)의 꼴인데 그 근거 $(0, 1, 2)$가 앞이 아니라 뒤에 있기 때문입니다. 순서를 바꾼 $(0, 1, 2),\ (1, 0, 2)$는 계산표입니다. 근거를 앞에서만 찾게 하는 것이 (2)의 귀납을 가능하게 합니다.
:::

## 확인 질문

:::check[최소화 대신 유계 최소화로 $t_0$을 찾을 수는 없는가?]
그럴 수 없습니다. 어떤 $2$자리 원시 재귀 함수 $B$가 있어 모든 $m$, $n$에서 $\operatorname{Tab}_{\mathrm{ack}}(m, n, t)$인 $t \le B(m, n)$이 있었다면, [[bounded-minimization|유계 최소화]]의 (5)에 의해 $\langle m, n \rangle$에서 $t_0$을 값으로 갖는 함수가 원시 재귀 함수이고, (5)의 증명처럼 $\operatorname{ack}$도 원시 재귀 함수가 되어 (6)과 어긋납니다. 곧 가장 작은 계산표의 부호는 어떤 원시 재귀 함수로도 위에서 누를 수 없습니다.
:::

:::check[$\operatorname{Tab}(t)$이고 $(t)_{\operatorname{lh}(t)} = \operatorname{code}(2, 0, 4)$일 수 있는가?]
없습니다. (2)에 의해 계산표의 항은 $\operatorname{code}(a, b, \operatorname{ack}(a, b))$ 꼴인데 $\operatorname{ack}(2, 0) = 3 \ne 4$입니다.
:::
