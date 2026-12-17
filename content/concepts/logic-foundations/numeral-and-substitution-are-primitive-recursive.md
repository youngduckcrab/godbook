---
title: 숫자항과 닫힌 항의 대입은 원시 재귀이다
title_en: Numerals and Substitution Are Primitive Recursive
aliases: [숫자항의 괴델 수, 대입의 괴델 수, 바꿔 넣기, num, Subst, substitution function, numeral function]
kind: theorem
field: logic-foundations
msc: ["03F40", "03D20"]
level: undergrad
summary: 수 n 에 숫자항 n̲ 의 괴델 수를 대응시키는 함수 num 과, 논리식 A 의 괴델 수, 변수 x 의 기호의 부호, 닫힌 항 t 의 괴델 수에서 A(t/x) 의 괴델 수를 내는 함수 Sb 는 원시 재귀이다. 부정, 두 자리 연결사, 양화사, 같음으로 논리식을 만드는 일도 괴델 수 위의 원시 재귀 함수이다. 항과 원자 논리식에서는 변수의 부호를 항의 괴델 수로 바꿔 넣으면 대입이 되고, 논리식에서는 대입의 정의의 각 절을 그대로 옮긴 값의 경로 재귀로 정한다.
requires: [godel-numbering-of-strings, codes-of-terms-and-formulas-are-primitive-recursive, code-of-finite-sequence, course-of-values-recursion, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, bounded-minimization, substitution-of-closed-terms, nonstandard-model-of-arithmetic, term-and-first-order-formula, string-of-symbols, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Arithmetization of Syntax 장, Coding Terms 절, Proposition num-primrec 과 그 증명, content/incompleteness/arithmetization-syntax/coding-terms.tex:101–111"
    checked: original
    note: "(2)는 출처의 Proposition num-primrec(101–103행)이다. 출처의 증명(105–111행)은 num(n + 1) 을 ⌜′(⌝, num(n), ⌜)⌝ 을 이어 붙인 것으로 정하는 원시 재귀이고, 이 항목의 증명도 같은 원시 재귀이다. 이 사이트의 항은 앞에 붙이는 표기라 괄호가 없으므로 num(n + 1) = conc(⌜⟨ṡ⟩⌝, num(n)) 이다."
  - ref: open-logic-project-text
    loc: "Arithmetization of Syntax 장, Substitution 절, Proposition subst-primrec 과 그 증명, Proposition free-for 와 문제, content/incompleteness/arithmetization-syntax/substitution.tex:12–54"
    checked: original
    note: "(4)는 출처의 Proposition subst-primrec(18–24행)에 해당한다. 출처의 Subst(x, y, z) 는 논리식, 항, 변수의 괴델 수를 이 차례로 받고, 이 항목의 Sb(a, c, b) 는 논리식의 괴델 수, 변수의 기호의 부호, 항의 괴델 수를 받는다. 출처의 증명(26–40행)은 자리를 하나씩 보며 그 자리가 변수의 자유로운 나옴(FreeOcc)이면 항의 괴델 수를 이어 붙이고 아니면 그 기호를 붙이는 원시 재귀 hSubst 이고, FreeOcc 는 앞 절에서 증명 없이(Exercise) 둔 것이다. 이 항목은 원자 논리식에서만 (3)의 바꿔 넣기를 쓰고, 논리식에서는 substitution-of-closed-terms 의 절을 옮긴 값의 경로 재귀로 정한다. 출처는 아무 항이나 대입하므로 항이 변수에 대해 자유로운지의 관계 FreeFor 를 둔다(42–50행, 증명은 'Exercise', 52–54행의 문제가 요구한다). 이 사이트는 닫힌 항만 대입하므로 그 관계가 필요 없다. 반례 '논리식 전체에 바꿔 넣기를 쓰면' 이 보이는 '묶인 자리는 바꾸지 않는다'는 점은 출처의 hSubst 가 FreeOcc 인 자리만 바꾸는 것과 같다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 기호의 부호 값, OL Frm 증명의 부호 크기 주장을 원문으로 확인"
updated: 2026-12-17
---

:::statement
괴델 수 $\ulcorner s \urcorner$, 기호의 부호 $\operatorname{sc}$, $M_{\max}$, $\operatorname{cut}$은 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\ulcorner \mathrm{Frm}_{M_{\max}} \urcorner$과 그 판정은 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 것이다. $\operatorname{code}$, $\operatorname{app}$, $\operatorname{conc}$, 길이 $\operatorname{lh}$, 성분 $(m)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이고, 원시 재귀 함수·관계, $\operatorname{Rec}$, $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$, $\mu z < y\, [\dots]$는 [[primitive-recursive-function|원시 재귀 함수]], [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]], [[primitive-recursive-relation|원시 재귀 관계]], [[bounded-minimization|유계 최소화]]의 것이다. 닫힌 항의 대입 $s(t/x)$, $A(t/x)$, $A(\mathfrak{a}/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. 아래에서 $a, b, c, j, m, n \in \mathbb{Z}_{\ge 0}$이고, $F = \ulcorner \mathrm{Frm}_{M_{\max}} \urcorner$이다.

**숫자항의 괴델 수.** $\operatorname{num}(0) = 97$, $\operatorname{num}(n + 1) = \operatorname{conc}(161, \operatorname{num}(n))$인 $1$자리 함수를 $\operatorname{num}$으로 쓴다.

**바꿔 넣기.** $4$자리 함수 $P$를 $P(m, c, b, 0) = 0$으로 두고, $P(m, c, b, j + 1)$은 $(m)_{j+1} = c$이면 $\operatorname{conc}(P(m, c, b, j), b)$, $(m)_{j+1} \ne c$이면 $\operatorname{app}(P(m, c, b, j), (m)_{j+1})$으로 정하고, $\operatorname{Rp}(m, c, b) = P(m, c, b, \operatorname{lh}(m))$으로 둔다.

**대입.** $D(a, j)$를 "$\operatorname{cut}(a, 1, j) \in F$이고 $\operatorname{cut}(a, 1 + j, \operatorname{lh}(a) \mathbin{\dot{-}} (1 + j)) \in F$"로 두고, $a_1 = \operatorname{cut}(a, 1, \operatorname{lh}(a) \mathbin{\dot{-}} 1)$, $a_2 = \operatorname{cut}(a, 2, \operatorname{lh}(a) \mathbin{\dot{-}} 2)$, $j_a = \mu j < \operatorname{lh}(a)\, [D(a, j)]$, $a' = \operatorname{cut}(a, 1, j_a)$, $a'' = \operatorname{cut}(a, 1 + j_a, \operatorname{lh}(a) \mathbin{\dot{-}} (1 + j_a))$로 쓴다. 아래 (4)에서 보듯, 모든 $a$, $c$, $b$에서 다음을 만족하는 $3$자리 함수 $\operatorname{Sb}$가 정확히 하나 있다. 다섯 경우는 위에서부터 처음 참인 것을 쓴다.
- $a \in F$이고 $(a)_1 = 3$이면 $\operatorname{Sb}(a, c, b) = \operatorname{conc}(7, \operatorname{Sb}(a_1, c, b))$이다.
- $a \in F$이고 $(a)_1$이 $5$, $7$, $9$ 가운데 하나이면
  $$
  \begin{aligned}
  &\operatorname{Sb}(a, c, b) \\
  &= \operatorname{conc}\bigl(\operatorname{conc}(\operatorname{app}(0, (a)_1), \\
  &\qquad \operatorname{Sb}(a', c, b)), \operatorname{Sb}(a'', c, b)\bigr)
  \end{aligned}
  $$
  이다.
- $a \in F$이고 $(a)_1$이 $11$이나 $13$이며 $(a)_2 = c$이면 $\operatorname{Sb}(a, c, b) = a$이다.
- $a \in F$이고 $(a)_1$이 $11$이나 $13$이며 $(a)_2 \ne c$이면
  $$
  \begin{aligned}
  &\operatorname{Sb}(a, c, b) \\
  &= \operatorname{conc}\bigl(\operatorname{code}((a)_1, (a)_2), \\
  &\qquad \operatorname{Sb}(a_2, c, b)\bigr)
  \end{aligned}
  $$
  이다.
- 그 밖에는 $\operatorname{Sb}(a, c, b) = \operatorname{Rp}(a, c, b)$이다.

다음이 성립한다. 아래에서 $M$은 어휘, $A$, $B$는 $M$-논리식, $t$는 닫힌 $M$-항, $x$는 변수이다.

1. (논리식을 만드는 함수) 길이 $1$인 기호열의 괴델 수는 $\ulcorner \langle \neg \rangle \urcorner = 7$, $\ulcorner \langle \land \rangle \urcorner = 11$, $\ulcorner \langle \lor \rangle \urcorner = 15$, $\ulcorner \langle \to \rangle \urcorner = 19$, $\ulcorner \langle \forall \rangle \urcorner = 23$, $\ulcorner \langle \exists \rangle \urcorner = 27$, $\ulcorner \langle \doteq \rangle \urcorner = 31$, $\ulcorner \langle \dot{0} \rangle \urcorner = 97$, $\ulcorner \langle \dot{s} \rangle \urcorner = 161$이다. $M$-항 $t_1$, $t_2$와 두 자리 연결사 $\ast$, $Q \in \{\forall, \exists\}$에서
   $$
   \begin{aligned}
   &\ulcorner \neg A \urcorner = \operatorname{conc}(7, \ulcorner A \urcorner), \\
   &\ulcorner (A \ast B) \urcorner \\
   &\quad = \operatorname{conc}(\operatorname{conc}(\ulcorner \langle \ast \rangle \urcorner, \ulcorner A \urcorner), \\
   &\qquad \ulcorner B \urcorner), \\
   &\ulcorner Q x A \urcorner \\
   &\quad = \operatorname{conc}(\operatorname{app}(\ulcorner \langle Q \rangle \urcorner, \operatorname{sc}(x)), \\
   &\qquad \ulcorner A \urcorner), \\
   &\ulcorner t_1 \doteq t_2 \urcorner \\
   &\quad = \operatorname{conc}(\operatorname{conc}(31, \ulcorner t_1 \urcorner), \\
   &\qquad \ulcorner t_2 \urcorner)
   \end{aligned}
   $$
   이다. 그래서 $a$에서의 값이 $\operatorname{conc}(7, a)$인 함수, $\langle a, b \rangle$에서의 값이 $\operatorname{conc}(\operatorname{conc}(e, a), b)$인 함수($e = 11, 15, 19, 31$), $\langle c, a \rangle$에서의 값이 $\operatorname{conc}(\operatorname{app}(e, c), a)$인 함수($e = 23, 27$)는 원시 재귀이고, 괴델 수에서 부정, 두 자리 연결사, 양화, 같음으로 만든 논리식의 괴델 수를 낸다.
2. (숫자항) $\operatorname{num}$은 $1$자리 원시 재귀 함수이고, 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $\operatorname{num}(n) = \ulcorner \underline{n} \urcorner$이며 $\operatorname{num}(n) < \operatorname{num}(n + 1)$이다.
3. (바꿔 넣기) $\operatorname{Rp}$는 $3$자리 원시 재귀 함수이고, 모든 $m$, $m'$, $e$, $c$, $b$에서 $\operatorname{Rp}(0, c, b) = 0$이며
   $$
   \begin{aligned}
   &\operatorname{Rp}(\operatorname{app}(m, e), c, b) \\
   &= \operatorname{conc}(\operatorname{Rp}(m, c, b), b) \ (e = c), \\
   &\operatorname{Rp}(\operatorname{app}(m, e), c, b) \\
   &= \operatorname{app}(\operatorname{Rp}(m, c, b), e) \ (e \ne c), \\
   &\operatorname{Rp}(\operatorname{conc}(m, m'), c, b) \\
   &= \operatorname{conc}(\operatorname{Rp}(m, c, b), \\
   &\qquad \operatorname{Rp}(m', c, b))
   \end{aligned}
   $$
   이다. $M$-항 $s$와 원자 $M$-논리식 $A_0$에서
   $$
   \begin{aligned}
   &\operatorname{Rp}(\ulcorner s \urcorner, \operatorname{sc}(x), \ulcorner t \urcorner) \\
   &\quad = \ulcorner s(t/x) \urcorner, \\
   &\operatorname{Rp}(\ulcorner A_0 \urcorner, \operatorname{sc}(x), \ulcorner t \urcorner) \\
   &\quad = \ulcorner A_0(t/x) \urcorner
   \end{aligned}
   $$
   이다.
4. (대입) 위의 $\operatorname{Sb}$는 정확히 하나 있고 $3$자리 원시 재귀 함수이며,
   $$
   \operatorname{Sb}(\ulcorner A \urcorner, \operatorname{sc}(x), \ulcorner t \urcorner) = \ulcorner A(t/x) \urcorner
   $$
   이다. 특히 언어 $L$과 $L(\mathfrak{a})$-논리식 $A$, 매개 상수 $\mathfrak{a}$에서 $\operatorname{Sb}(\ulcorner A \urcorner, \operatorname{sc}(x), 2\operatorname{sc}(\mathfrak{a}) + 1) = \ulcorner A(\mathfrak{a}/x) \urcorner$이고, $L_A$-논리식 $A$에서 $\operatorname{Sb}(\ulcorner A \urcorner, \operatorname{sc}(x), \operatorname{num}(n)) = \ulcorner A(\underline{n}/x) \urcorner$이다.
:::

:::english
Gödel numbers, symbol codes, $M_{\max}$ and $\operatorname{cut}$ are as in "Gödel numbering of strings", and $F = \ulcorner \mathrm{Frm}_{M_{\max}} \urcorner$ is as in "codes of terms and formulas are primitive recursive". Put $\operatorname{num}(0) = 97$ and $\operatorname{num}(n + 1) = \operatorname{conc}(161, \operatorname{num}(n))$. The replacement function $\operatorname{Rp}(m, c, b)$ runs through the components of $m$, appending $b$ (by $\operatorname{conc}$) in place of each component equal to $c$ and copying the other components. The substitution function $\operatorname{Sb}(a, c, b)$ is defined by course-of-values recursion following the clauses of substitution: for formula codes with first component $3$ it substitutes in the rest; for $5$, $7$, $9$ it splits the rest at the least $j$ where both pieces are formula codes and substitutes in both; for $11$, $13$ it returns $a$ if $(a)_2 = c$ and otherwise substitutes in the part after the first two components; in all other cases it is $\operatorname{Rp}(a, c, b)$. Let $M$ be a vocabulary, $A$, $B$ $M$-formulas, $t$ a closed $M$-term and $x$ a variable. Then:

1. $\ulcorner \langle \neg \rangle \urcorner = 7$, $\ulcorner \langle \land \rangle \urcorner = 11$, $\ulcorner \langle \lor \rangle \urcorner = 15$, $\ulcorner \langle \to \rangle \urcorner = 19$, $\ulcorner \langle \forall \rangle \urcorner = 23$, $\ulcorner \langle \exists \rangle \urcorner = 27$, $\ulcorner \langle \doteq \rangle \urcorner = 31$, $\ulcorner \langle \dot{0} \rangle \urcorner = 97$, $\ulcorner \langle \dot{s} \rangle \urcorner = 161$, and the Gödel numbers of $\neg A$, $(A \ast B)$, $Q x A$, $t_1 \doteq t_2$ are obtained from those of the parts by primitive recursive functions built from $\operatorname{conc}$ and $\operatorname{app}$.
2. $\operatorname{num}$ is primitive recursive, $\operatorname{num}(n) = \ulcorner \underline{n} \urcorner$, and $\operatorname{num}$ is strictly increasing.
3. $\operatorname{Rp}$ is primitive recursive, satisfies $\operatorname{Rp}(0, c, b) = 0$, the two clauses for $\operatorname{app}(m, e)$, and $\operatorname{Rp}(\operatorname{conc}(m, m'), c, b) = \operatorname{conc}(\operatorname{Rp}(m, c, b), \operatorname{Rp}(m', c, b))$; on terms and atomic formulas, $\operatorname{Rp}(\ulcorner s \urcorner, \operatorname{sc}(x), \ulcorner t \urcorner) = \ulcorner s(t/x) \urcorner$.
4. $\operatorname{Sb}$ exists uniquely, is primitive recursive, and $\operatorname{Sb}(\ulcorner A \urcorner, \operatorname{sc}(x), \ulcorner t \urcorner) = \ulcorner A(t/x) \urcorner$; in particular for parameters and for numerals.
:::

:::idea
항에서 변수 $x$에 닫힌 항 $t$를 대입하는 것은 기호열에서 기호 $x$가 나오는 자리마다 $t$를 끼워 넣는 것과 같습니다. 그래서 괴델 수의 성분을 앞에서부터 하나씩 보며, 그 성분이 $x$의 부호이면 $t$의 괴델 수를 이어 붙이고 아니면 그 성분을 끝에 붙이는 원시 재귀 $\operatorname{Rp}$가 항의 대입입니다. 원자 논리식도 그 안의 항마다 대입하므로 같습니다. 논리식은 다릅니다. $\forall x A$에 대입하면 $x$가 묶여 있으므로 아무것도 바꾸지 않아야 하는데, 기호마다 바꿔 넣으면 양화사 뒤의 $x$까지 바뀝니다. 그래서 논리식에서는 대입의 정의를 그대로 따라 첫째 기호를 보고 부분 논리식에 대입한 결과를 다시 붙이는데, 부분 논리식의 괴델 수는 더 작으므로 값의 경로 재귀가 됩니다.
:::

:::hint
(3)은 먼저 $j \le \operatorname{lh}(m)$에서 $P(\operatorname{app}(m, e), c, b, j) = P(m, c, b, j)$를 $j$에 대한 귀납법으로 보이고, $\operatorname{conc}$에 대한 등식은 $m'$의 길이에 대한 귀납법으로 보인다. (4)의 존재는 값의 경로 재귀의 (2)이고, 각 경우에 부르는 토막이 $a$보다 작다는 것은 항과 논리식의 괴델 수의 (5)이다.
:::

:::proof
아래에서 [[godel-numbering-of-strings|기호열의 괴델 수]]를 "괴델 수"로, [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]를 "판정"으로, [[code-of-finite-sequence|유한열의 부호]]를 "부호"로 줄여 쓰고 그 번호를 그대로 쓴다. 부호의 (1)에 의해 모든 수는 어떤 기호열의 부호이므로, 부호의 (3)(iv)과 기호열의 결합법칙에 의해 모든 $m$, $m'$, $m''$에서 $\operatorname{conc}(\operatorname{conc}(m, m'), m'') = \operatorname{conc}(m, \operatorname{conc}(m', m''))$, $\operatorname{conc}(m, 0) = \operatorname{conc}(0, m) = m$, $\operatorname{conc}(m, \operatorname{app}(m', e)) = \operatorname{app}(\operatorname{conc}(m, m'), e)$이다.

**(1)** 괴델 수의 (2)(ii)에 의해 $\ulcorner \langle \sigma \rangle \urcorner = 2\operatorname{sc}(\sigma) + 1$이고, 괴델 수의 (1)의 값 $3, 5, 7, 9, 11, 13, 15, 48, 80$을 넣으면 적은 값이다. $\neg A = \langle \neg \rangle \frown A$, $(A \ast B) = \langle \ast \rangle \frown A \frown B$, $Q x A = \langle Q \rangle \frown \langle x \rangle \frown A$, $t_1 \doteq t_2 = \langle \doteq \rangle \frown t_1 \frown t_2$이므로 괴델 수의 (2)(ii)에 의해 네 등식이 나온다. 함수들은 부호의 (4)에 의해 원시 재귀이다.

**(2)** $\operatorname{num} = \operatorname{Rec}(\operatorname{Const}^0_{97}, g)$, $g(n, v) = \operatorname{conc}(161, v)$이므로 원시 재귀이다. $\operatorname{num}(n) = \ulcorner \underline{n} \urcorner$은 $n$에 대한 귀납법이다. $\underline{0} = \langle \dot{0} \rangle$이므로 $\ulcorner \underline{0} \urcorner = 97$이고, $\underline{n + 1} = \dot{s}\, \underline{n} = \langle \dot{s} \rangle \frown \underline{n}$이므로 괴델 수의 (2)(ii)와 귀납 가정에 의해 $\ulcorner \underline{n + 1} \urcorner = \operatorname{conc}(161, \operatorname{num}(n))$이다. 괴델 수의 (3)에 의해 $\ulcorner \underline{n} \urcorner < \ulcorner \langle \dot{s} \rangle \frown \underline{n} \urcorner$이다.

**(3)** $P$는 원시 재귀 관계의 (5)(경우 나누기)로 만든 $5$자리 원시 재귀 함수 $g$를 쓴 $\operatorname{Rec}(\operatorname{Const}^3_0, g)$이고, $\operatorname{Rp}$는 $P$에 $\operatorname{lh}$를 넣은 합성이므로 원시 재귀이다.

$\operatorname{lh}(0) = 0$이므로 $\operatorname{Rp}(0, c, b) = P(0, c, b, 0) = 0$이다. $m^+ = \operatorname{app}(m, e)$, $\ell = \operatorname{lh}(m)$이라 하자. 부호의 (1), (3)에 의해 $\operatorname{lh}(m^+) = \ell + 1$이고, $1 \le i \le \ell$에서 $(m^+)_i = (m)_i$, $(m^+)_{\ell + 1} = e$이다. 그래서 $j \le \ell$에서 $P(m^+, c, b, j) = P(m, c, b, j)$이다($j$에 대한 귀납법. 단계 $j + 1 \le \ell$에서 두 쪽이 같은 성분 $(m)_{j+1}$을 쓴다). 따라서
$$
\begin{aligned}
\operatorname{Rp}(m^+, c, b) &= P(m^+, c, b, \ell + 1)
\end{aligned}
$$
은 $e = c$이면 $\operatorname{conc}(P(m, c, b, \ell), b) = \operatorname{conc}(\operatorname{Rp}(m, c, b), b)$, 아니면 $\operatorname{app}(\operatorname{Rp}(m, c, b), e)$이다.

$\operatorname{conc}$에 대한 등식은 $\operatorname{lh}(m')$에 대한 귀납법으로 보인다. $\operatorname{lh}(m') = 0$이면 $m' = 0$이고 양변이 $\operatorname{Rp}(m, c, b)$이다. $\operatorname{lh}(m') \ge 1$이면 부호의 (1)에 의해 $m' = \operatorname{app}(m'', e)$, $\operatorname{lh}(m'') = \operatorname{lh}(m') - 1$이다. $e = c$이면 위의 등식들과 귀납 가정에 의해
$$
\begin{aligned}
&\operatorname{Rp}(\operatorname{conc}(m, m'), c, b) \\
&= \operatorname{Rp}(\operatorname{app}(\operatorname{conc}(m, m''), c), c, b) \\
&= \operatorname{conc}(\operatorname{Rp}(\operatorname{conc}(m, m''), c, b), b) \\
&= \operatorname{conc}(\operatorname{conc}(\operatorname{Rp}(m, c, b), \\
&\qquad \operatorname{Rp}(m'', c, b)), b) \\
&= \operatorname{conc}(\operatorname{Rp}(m, c, b), \operatorname{Rp}(m', c, b))
\end{aligned}
$$
이다. $e \ne c$이면 $\operatorname{conc}(\cdot, b)$ 대신 $\operatorname{app}(\cdot, e)$로 같다.

항: 항에 대한 귀납법([[term-and-first-order-formula|항과 1차 논리식]]의 (2))으로 보인다. $c = \operatorname{sc}(x)$, $b = \ulcorner t \urcorner$으로 둔다. $s = \langle y \rangle$이면 $\ulcorner s \urcorner = \operatorname{app}(0, \operatorname{sc}(y))$이다. $y = x$이면 $\operatorname{Rp} = \operatorname{conc}(0, b) = \ulcorner t \urcorner = \ulcorner s(t/x) \urcorner$이고, $y \ne x$이면 $\operatorname{sc}$가 단사이므로 $\operatorname{Rp} = \operatorname{app}(0, \operatorname{sc}(y)) = \ulcorner \langle y \rangle \urcorner = \ulcorner s(t/x) \urcorner$이다. $s = f s_1 \dots s_k$이면 $\ulcorner s \urcorner$은 $\ulcorner \langle f \rangle \urcorner, \ulcorner s_1 \urcorner, \dots, \ulcorner s_k \urcorner$을 $\operatorname{conc}$로 차례로 이은 것이고(괴델 수의 (2)(ii)), $f$는 변수가 아니므로 $\operatorname{Rp}(\ulcorner \langle f \rangle \urcorner, c, b) = \ulcorner \langle f \rangle \urcorner$이다. $\operatorname{conc}$에 대한 등식과 귀납 가정에 의해 $\operatorname{Rp}(\ulcorner s \urcorner, c, b)$는 $\ulcorner \langle f \rangle \urcorner, \ulcorner s_1(t/x) \urcorner, \dots, \ulcorner s_k(t/x) \urcorner$을 이은 것, 곧 $\ulcorner f\, s_1(t/x) \dots s_k(t/x) \urcorner = \ulcorner s(t/x) \urcorner$이다.

원자 논리식: $\bot$, 관계 기호, $\doteq$는 변수가 아니므로 같은 계산으로 $\operatorname{Rp}(\ulcorner \langle \bot \rangle \urcorner, c, b) = \ulcorner \langle \bot \rangle \urcorner$, $\operatorname{Rp}(\ulcorner R s_1 \dots s_k \urcorner, c, b) = \ulcorner R\, s_1(t/x) \dots s_k(t/x) \urcorner$, $\operatorname{Rp}(\ulcorner {\doteq}\, s_1 s_2 \urcorner, c, b) = \ulcorner {\doteq}\, s_1(t/x)\, s_2(t/x) \urcorner$이고, 이것이 [[substitution-of-closed-terms|닫힌 항의 대입]]의 원자 논리식에서의 값이다.

**(4)** 존재와 원시 재귀성: $V(w, v) = (w)_{v+1}$로 두고, $4$자리 함수 $g(c, b, a, w)$를 원시 재귀 관계의 (5)(경우 나누기)로 다음과 같이 정한다. 조건 $R_1, \dots, R_4$는 정의의 처음 네 경우의 조건이고, $g_1, \dots, g_4$는 정의의 오른쪽에서 $\operatorname{Sb}(v, c, b)$를 $V(w, v)$로 바꾼 것이며, $g_0 = \operatorname{Rp}(a, c, b)$이다. 판정의 (4)에 의해 $F$가 원시 재귀이므로 $R_i$와 $D$는 원시 재귀이고, 유계 최소화에 의해 $j_a$는 $a$의 원시 재귀 함수이며, 부호의 (4), 괴델 수의 (5)와 (3)에 의해 $g_i$는 원시 재귀이다. 값의 경로 재귀의 (2)에 의해 $h(c, b, a) = g(c, b, a, \operatorname{cv}_h(c, b, a))$인 원시 재귀 함수 $h$가 정확히 하나 있다. $\operatorname{Sb}(a, c, b) = h(c, b, a)$로 두면 원시 재귀 함수의 (7)에 의해 원시 재귀이다.

이 $\operatorname{Sb}$가 정의를 만족한다는 것: $R_i$가 처음 참인 경우이면 $a \in F$이므로 $a$는 $M_{\max}$-논리식의 괴델 수이고, 판정의 (5)(ii)–(iv)에 의해 그 경우에 부르는 $a_1$, $a'$, $a''$, $a_2$는 $a$보다 작다. 둘째 경우의 $j_a$는 판정의 (5)(iii)의 하나뿐인 $j$이다. 값의 경로 재귀의 (1)(ii)에 의해 $v < a$이면 $V(\operatorname{cv}_h(c, b, a), v) = h(c, b, v) = \operatorname{Sb}(v, c, b)$이므로 정의의 등식이 나온다. 거꾸로 정의를 만족하는 함수 $\operatorname{Sb}'$가 있으면 $h'(c, b, a) = \operatorname{Sb}'(a, c, b)$는 같은 까닭으로 $h'(c, b, a) = g(c, b, a, \operatorname{cv}_{h'}(c, b, a))$를 만족하므로 유일성에 의해 $h' = h$이다.

값: $c = \operatorname{sc}(x)$, $b = \ulcorner t \urcorner$으로 두고, $M_{\max}$-논리식 $A$에 대한 귀납법으로 $\operatorname{Sb}(\ulcorner A \urcorner, c, b) = \ulcorner A(t/x) \urcorner$을 보인다. $a = \ulcorner A \urcorner \in F$이다.
- $A$가 원자 논리식이면 판정의 (5)(i)에 의해 처음 네 경우는 거짓이므로 $\operatorname{Sb}(a, c, b) = \operatorname{Rp}(a, c, b) = \ulcorner A(t/x) \urcorner$이다((3)).
- $A = \neg B$이면 판정의 (5)(ii)에 의해 $a_1 = \ulcorner B \urcorner$이고, 귀납 가정과 (1)에 의해 $\operatorname{Sb}(a, c, b) = \operatorname{conc}(7, \ulcorner B(t/x) \urcorner) = \ulcorner \neg\, B(t/x) \urcorner = \ulcorner (\neg B)(t/x) \urcorner$이다.
- $A = (B \ast C)$이면 판정의 (5)(iii)에 의해 $a' = \ulcorner B \urcorner$, $a'' = \ulcorner C \urcorner$이고 $\operatorname{app}(0, (a)_1) = \ulcorner \langle \ast \rangle \urcorner$이므로, 귀납 가정과 (1)에 의해 $\operatorname{Sb}(a, c, b) = \ulcorner (B(t/x) \ast C(t/x)) \urcorner = \ulcorner A(t/x) \urcorner$이다.
- $A = Q y B$이면 판정의 (5)(iv)에 의해 $(a)_2 = \operatorname{sc}(y)$이고 $a_2 = \ulcorner B \urcorner$이다. $\operatorname{sc}$가 단사이므로 $(a)_2 = c$인 것은 정확히 $y = x$일 때이다. $y = x$이면 $\operatorname{Sb}(a, c, b) = a = \ulcorner Q x B \urcorner = \ulcorner (Q x B)(t/x) \urcorner$이다. $y \ne x$이면 $\operatorname{code}((a)_1, (a)_2) = \ulcorner \langle Q, y \rangle \urcorner$이므로 괴델 수의 (2)(ii)와 귀납 가정에 의해 $\operatorname{Sb}(a, c, b) = \ulcorner \langle Q, y \rangle \frown B(t/x) \urcorner = \ulcorner Q y\, B(t/x) \urcorner = \ulcorner A(t/x) \urcorner$이다.

$M$-논리식은 $M_{\max}$-논리식이고 닫힌 $M$-항은 닫힌 $M_{\max}$-항이며, 닫힌 항의 대입의 (6)에 의해 $M_{\max}$-논리식으로 보아 정한 $A(t/x)$는 $M$-논리식으로 보아 정한 것과 같다. 매개 상수의 경우는 $\ulcorner \langle \mathfrak{a} \rangle \urcorner = 2\operatorname{sc}(\mathfrak{a}) + 1$(괴델 수의 (2)(ii))과 $A(\mathfrak{a}/x) = A(\langle \mathfrak{a} \rangle/x)$이고, 숫자항의 경우는 (2)이다.
:::

:::example[숫자항 몇 개의 괴델 수]
$\operatorname{num}(0) = 97 = \ulcorner \dot{0} \urcorner$이고, $\operatorname{num}(1) = \operatorname{conc}(161, 97) = \operatorname{app}(161, 48) = 2^{161} \cdot 97 = \ulcorner \dot{s}\, \dot{0} \urcorner$이다. 둘째 등식은 부호의 $\operatorname{conc}$의 정의에서 $\operatorname{lh}(97) = 1$, $(97)_1 = 48$이기 때문이다. $\operatorname{num}(2)$는 성분이 $80, 80, 48$인 부호이다.
:::

:::example[원자 논리식에 대입하기]
$A = x_1 \doteq x_2$이면 $\ulcorner A \urcorner$의 성분은 $15, 12, 20$이다. 판정의 (5)(i)에 의해 처음 네 경우는 거짓이므로 $\operatorname{Sb}(\ulcorner A \urcorner, 12, 97) = \operatorname{Rp}(\ulcorner A \urcorner, 12, 97)$이다. 성분을 하나씩 보면 $15$는 그대로 붙이고, $12 = c$의 자리에는 $97 = \ulcorner \dot{0} \urcorner$을 이어 붙이고(그 성분은 $48$ 하나), $20$은 그대로 붙인다. 결과는 성분이 $15, 48, 20$인 부호, 곧 $\ulcorner \dot{0} \doteq x_2 \urcorner = \ulcorner A(\dot{0}/x_1) \urcorner$이다.
:::

:::counterexample[논리식 전체에 바꿔 넣기를 쓰면]
$A = \forall x_1\, (x_1 \doteq x_1)$의 괴델 수의 성분은 $11, 12, 15, 12, 12$이다. $\operatorname{Rp}(\ulcorner A \urcorner, 12, 97)$은 $12$를 모두 $48$로 바꿔 성분이 $11, 48, 15, 48, 48$인 부호이고, 이것은 $\forall$ 뒤에 $\dot{0}$이 오는 기호열 $\langle \forall, \dot{0}, \doteq, \dot{0}, \dot{0} \rangle$의 괴델 수이다. $\operatorname{VarC}(48)$이 거짓이므로 판정의 (4)에 의해 이것은 논리식의 괴델 수가 아니다. 대입의 정의에서 $A(\dot{0}/x_1) = A$이고, $\operatorname{Sb}$는 셋째 경우에서 $a$를 그대로 낸다.
:::

:::check[$s$가 $M$-항이면 $\operatorname{Sb}(\ulcorner s \urcorner, \operatorname{sc}(x), \ulcorner t \urcorner)$은 무엇인가?]
[[term-and-first-order-formula|항과 1차 논리식]]의 (3)에 의해 항은 논리식이 아니므로 $\ulcorner s \urcorner \notin F$이고, 정의의 마지막 경우에 의해 $\operatorname{Rp}(\ulcorner s \urcorner, \operatorname{sc}(x), \ulcorner t \urcorner)$이다. (3)에 의해 이것은 $\ulcorner s(t/x) \urcorner$이다.
:::

:::check[(2)에서 $\operatorname{num}(n) \ge n$인가?]
그렇다. (2)에 의해 $\operatorname{num}$은 엄밀히 증가하므로 $n$에 대한 귀납법으로 $\operatorname{num}(n) \ge \operatorname{num}(0) + n = 97 + n$이다.
:::
