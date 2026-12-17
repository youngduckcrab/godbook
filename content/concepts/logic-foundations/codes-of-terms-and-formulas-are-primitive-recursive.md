---
title: 항과 논리식의 괴델 수는 원시 재귀로 판정된다
title_en: Codes of Terms and Formulas Are Primitive Recursive
aliases: [항의 판정, 논리식의 판정, 문장의 판정, 자유변수의 판정, Term, Frm, Sent, FreeOcc, primitive recursiveness of syntax]
kind: theorem
field: logic-foundations
msc: ["03F40", "03D20"]
level: undergrad
summary: 기호의 부호 전체가 원시 재귀인 어휘 M 에서, 수가 M-항, 닫힌 M-항, 원자 M-논리식, M-논리식, M-문장의 괴델 수인지는 원시 재귀 관계로 판정되고, 기호의 부호 c 가 괴델 수 n 인 논리식의 자유변수의 부호인지도 원시 재귀이다. 판정은 첫째 기호를 읽고 나머지를 더 작은 괴델 수의 항이나 논리식으로 나누는 값의 경로 재귀로 정의한다. 논리식의 괴델 수에서 부정·두 자리 연결사·양화사의 부분 논리식의 괴델 수를 읽어 내는 방법도 진술한다.
requires: [godel-numbering-of-strings, code-of-finite-sequence, course-of-values-recursion, primitive-recursive-relation, term-and-first-order-formula, unique-readability-of-first-order-formulas, free-variables-and-sentences, first-order-language, string-of-symbols, strong-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Arithmetization of Syntax 장, Coding Terms 절, Proposition term-primrec 과 그 증명, content/incompleteness/arithmetization-syntax/coding-terms.tex:36–93"
    checked: original
    note: "(1), (2)는 출처의 Proposition term-primrec(36–41행)의 Term 과 ClTerm 이다. 출처의 증명(43–93행)은 항이 만들어진 과정을 적은 형성열(formation sequence)을 부호화하고, 형성열의 부호에 상한을 주어 유계 존재 한정으로 Term 을 쓴다. 이 항목은 형성열을 쓰지 않고, 첫째 기호를 읽고 나머지를 더 작은 괴델 수의 항들로 나누는 값의 경로 재귀로 정의한다. 출처는 ClTerm 을 '변수의 경우를 빼면 된다'고 하고(92행), 이 항목은 '변수의 부호가 성분으로 나오지 않는 항'으로 판정한다."
  - ref: open-logic-project-text
    loc: "Arithmetization of Syntax 장, Coding Formulas 절, Proposition(Atom, Frm, FreeOcc, Sent)과 그 증명, 문제, content/incompleteness/arithmetization-syntax/coding-formulas.tex:16–90"
    checked: original
    note: "(3), (4), (7)은 출처의 Atom(16–38행), Frm(40–53행), Sent(78–90행)이다. 출처의 Atom 의 증명은 ⊤ 의 경우를 따로 두는데(36행), 이 사이트에서 ⊤ 는 ¬⊥ 의 줄임말이라 원자 논리식이 아니다. 출처의 Frm 의 증명(46–53행)은 형성열을 쓰고 '각 s_i 의 부호와 형성열 ⟨s_0, …, s_{k−1}⟩ 의 부호가 x 보다 작다'고 하는데(50–52행), 출처의 소수 거듭제곱 부호에서 형성열 ⟨s⟩ 하나의 부호는 2^{x+1} 이어서 x 보다 크다. 출처는 자세한 증명을 문제로 남긴다(55–59행). 출처의 FreeOcc(x, z, i)(61–70행)는 'i번째 기호가 괴델 수 z 인 변수의 자유로운 나옴이다'라는 세 자리 관계이고 증명은 'Exercise' 이며 72–76행의 문제가 그 증명을 요구한다. 이 항목의 (6)의 FVC 는 나오는 자리를 말하지 않고 '자유변수의 기호의 부호인가'를 판정하며, free-variables-and-sentences 의 FV 의 재귀를 그대로 옮긴 값의 경로 재귀이다. 출처의 Sent 는 모든 자리 i < len(x) 와 모든 z < x 에서 FreeOcc 가 아니라는 것으로 쓰고(86–89행), 이 항목의 (7)은 c < n 인 모든 c 에서 FVC 가 아니라는 것으로 쓴다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 기호의 부호 값, OL Frm 증명의 부호 크기 주장을 원문으로 확인"
updated: 2026-12-17
---

:::statement
괴델 수 $\ulcorner s \urcorner$, $\ulcorner Y \urcorner$, 기호의 부호 $\operatorname{sc}$, $\operatorname{sc}[M]$, $\operatorname{VarC}$, $\operatorname{PrmC}$, $\operatorname{FnC}$, $\operatorname{RelC}$, $\operatorname{arC}$, $M_{\max}$, $\operatorname{cut}$, $\operatorname{Occ}$, $\operatorname{Spl}_T$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이다. 길이 $\operatorname{lh}$, 성분 $(m)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이고, $\mathbin{\dot{-}}$와 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. $M$-항, 닫힌 $M$-항, 원자 $M$-논리식, $M$-논리식과 $\mathrm{Trm}_M$, $\mathrm{CTrm}_M$, $\mathrm{At}_M$, $\mathrm{Frm}_M$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\operatorname{FV}$, $M$-문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 아래에서 $M$은 $\operatorname{sc}[M]$이 원시 재귀 관계인 어휘이고, $\ast$는 두 자리 연결사, $Q$는 $\forall$이나 $\exists$이며, $n, c, j \in \mathbb{Z}_{\ge 0}$이다.

**자유변수의 부호.** 괴델 수가 $n$인 $M_{\max}$-논리식 $A$가 있고 $c$가 $\operatorname{FV}(A)$의 어떤 변수의 기호의 부호인 $\langle c, n \rangle$ 전체인 $2$자리 관계를 $\operatorname{FVC}$로 쓴다. 괴델 수는 단사이므로 그런 $A$는 $n$마다 많아야 하나이다.

다음이 성립한다.

1. (항) $\ulcorner \mathrm{Trm}_M \urcorner$은 원시 재귀 관계이다. $n \in \ulcorner \mathrm{Trm}_M \urcorner$인 것은 정확히 다음 둘 가운데 하나일 때이다.
   - (i) $\operatorname{lh}(n) = 1$이고 $\operatorname{VarC}((n)_1)$이다.
   - (ii) $\operatorname{lh}(n) \ge 1$이고, $c = (n)_1$이 $c \in \operatorname{sc}[M]$이며 $\operatorname{FnC}(c)$이거나 $\operatorname{PrmC}(c)$이고, $\operatorname{Spl}_T(\operatorname{cut}(n, 1, \operatorname{lh}(n) \mathbin{\dot{-}} 1), \operatorname{arC}(c))$이다. 여기서 $T = \ulcorner \mathrm{Trm}_M \urcorner$이다.
2. (닫힌 항) $\ulcorner \mathrm{CTrm}_M \urcorner$은 원시 재귀 관계이다. $n \in \ulcorner \mathrm{CTrm}_M \urcorner$인 것은 정확히 $n \in \ulcorner \mathrm{Trm}_M \urcorner$이고 $1 \le i \le \operatorname{lh}(n)$인 어떤 $i$에서도 $\operatorname{VarC}((n)_i)$가 아닐 때이다.
3. (원자 논리식) $\ulcorner \mathrm{At}_M \urcorner$은 원시 재귀 관계이다. $T = \ulcorner \mathrm{Trm}_M \urcorner$, $r = \operatorname{cut}(n, 1, \operatorname{lh}(n) \mathbin{\dot{-}} 1)$로 두면, $n \in \ulcorner \mathrm{At}_M \urcorner$인 것은 정확히 다음 셋 가운데 하나일 때이다.
   - (i) $n = 3$, 곧 $n = \ulcorner \langle \bot \rangle \urcorner$이다.
   - (ii) $\operatorname{lh}(n) \ge 1$이고, $c = (n)_1$이 $c \in \operatorname{sc}[M]$, $\operatorname{RelC}(c)$이며, $\operatorname{Spl}_T(r, \operatorname{arC}(c))$이다.
   - (iii) $\operatorname{lh}(n) \ge 1$, $(n)_1 = 15$이고 $\operatorname{Spl}_T(r, 2)$이다.
4. (논리식) $\ulcorner \mathrm{Frm}_M \urcorner$은 원시 재귀 관계이다. $F = \ulcorner \mathrm{Frm}_M \urcorner$로 두면, $n \in F$인 것은 정확히 다음 넷 가운데 하나일 때이다.
   - (i) $n \in \ulcorner \mathrm{At}_M \urcorner$이다.
   - (ii) $\operatorname{lh}(n) \ge 1$, $(n)_1 = 3$이고 $\operatorname{cut}(n, 1, \operatorname{lh}(n) \mathbin{\dot{-}} 1) \in F$이다.
   - (iii) $\operatorname{lh}(n) \ge 1$이고 $(n)_1$이 $5$, $7$, $9$ 가운데 하나이며 $\operatorname{Spl}_F(\operatorname{cut}(n, 1, \operatorname{lh}(n) \mathbin{\dot{-}} 1), 2)$이다.
   - (iv) $\operatorname{lh}(n) \ge 2$이고 $(n)_1$이 $11$이나 $13$이며, $\operatorname{VarC}((n)_2)$이고 $\operatorname{cut}(n, 2, \operatorname{lh}(n) \mathbin{\dot{-}} 2) \in F$이다.
5. (부분 논리식 읽기) $A$가 $M$-논리식이고 $n = \ulcorner A \urcorner$이며 $F = \ulcorner \mathrm{Frm}_M \urcorner$이라 하자.
   - (i) $A$가 원자 논리식인 것은 정확히 $(n)_1$이 $3$, $5$, $7$, $9$, $11$, $13$ 가운데 어느 것도 아닐 때이다.
   - (ii) $A = \neg B$이면 $(n)_1 = 3$이고 $\operatorname{cut}(n, 1, \operatorname{lh}(n) \mathbin{\dot{-}} 1) = \ulcorner B \urcorner$이다.
   - (iii) $A = (B \ast C)$이면 $(n)_1 = \operatorname{sc}(\ast)$이고, $\operatorname{cut}(n, 1, j) \in F$와 $\operatorname{cut}(n, 1 + j, \operatorname{lh}(n) \mathbin{\dot{-}} (1 + j)) \in F$가 둘 다 참인 $j < \operatorname{lh}(n)$은 $j = \operatorname{len}(B)$ 하나뿐이며, 그때 두 값은 $\ulcorner B \urcorner$, $\ulcorner C \urcorner$이다.
   - (iv) $A = Q x B$이면 $(n)_1 = \operatorname{sc}(Q)$, $(n)_2 = \operatorname{sc}(x)$이고 $\operatorname{cut}(n, 2, \operatorname{lh}(n) \mathbin{\dot{-}} 2) = \ulcorner B \urcorner$이다.

   (ii)–(iv)의 $\ulcorner B \urcorner$, $\ulcorner C \urcorner$는 $n$보다 작다.
6. (자유변수) $\operatorname{FVC}$는 원시 재귀 관계이다. 어휘 $M$, $M$-논리식 $A$, 변수 $x$에서 $\operatorname{FVC}(\operatorname{sc}(x), \ulcorner A \urcorner)$인 것은 정확히 $x \in \operatorname{FV}(A)$일 때이다. $\operatorname{FVC}(c, n)$이면 $\operatorname{VarC}(c)$이고 $c < n$이다.
7. (문장) $\ulcorner \mathrm{Sent}_M \urcorner$은 원시 재귀 관계이고, $n \in \ulcorner \mathrm{Sent}_M \urcorner$인 것은 정확히 $n \in \ulcorner \mathrm{Frm}_M \urcorner$이고 $c < n$인 모든 $c$에서 $\operatorname{FVC}(c, n)$이 아닐 때이다.
8. (산술의 언어) $M$이 $L_A$, $L_A(\mathfrak{a})$, $M_{\max}$이면 $\operatorname{sc}[M]$이 원시 재귀이므로 (1)–(7)이 성립한다. 특히 $\ulcorner \mathrm{Trm}_{L_A} \urcorner$, $\ulcorner \mathrm{CTrm}_{L_A} \urcorner$, $\ulcorner \mathrm{Frm}_{L_A} \urcorner$, $\ulcorner \mathrm{Sent}_{L_A} \urcorner$, $\ulcorner \mathrm{Frm}_{L_A(\mathfrak{a})} \urcorner$, $\ulcorner \mathrm{Sent}_{L_A(\mathfrak{a})} \urcorner$은 원시 재귀 관계이다.
:::

:::english
Gödel numbers, symbol codes, $\operatorname{VarC}$, $\operatorname{PrmC}$, $\operatorname{FnC}$, $\operatorname{RelC}$, $\operatorname{arC}$, $M_{\max}$, $\operatorname{cut}$, $\operatorname{Occ}$ and $\operatorname{Spl}_T$ are as in "Gödel numbering of strings". Let $M$ be a vocabulary with $\operatorname{sc}[M]$ primitive recursive. $\operatorname{FVC}$ is the relation "$c$ is the symbol code of a free variable of the $M_{\max}$-formula with Gödel number $n$". Then:

1. $\ulcorner \mathrm{Trm}_M \urcorner$ is primitive recursive; $n$ codes an $M$-term iff either $n$ has length $1$ and its component is a variable code, or its first component is the code $c$ of a term symbol of $M$ and the rest splits into $\operatorname{arC}(c)$ codes of $M$-terms.
2. $\ulcorner \mathrm{CTrm}_M \urcorner$ is primitive recursive: the term codes with no variable code as a component.
3. $\ulcorner \mathrm{At}_M \urcorner$ is primitive recursive: $n = 3$, or a relation symbol code of $M$ followed by $\operatorname{arC}$ term codes, or $15$ followed by two term codes.
4. $\ulcorner \mathrm{Frm}_M \urcorner$ is primitive recursive: atomic, or $3$ followed by a formula code, or $5$, $7$, $9$ followed by two formula codes, or $11$, $13$ followed by a variable code and a formula code.
5. For an $M$-formula $A$ with $n = \ulcorner A \urcorner$: $A$ is atomic iff $(n)_1 \notin \{3, 5, \dots, 13\}$; if $A = \neg B$, $(B \ast C)$ or $Q x B$, the first symbol codes and the Gödel numbers of $B$, $C$ (smaller than $n$) are read off with $\operatorname{cut}$, and for $(B \ast C)$ the split point $j = \operatorname{len}(B)$ is the only $j < \operatorname{lh}(n)$ for which both pieces code $M$-formulas.
6. $\operatorname{FVC}$ is primitive recursive, $\operatorname{FVC}(\operatorname{sc}(x), \ulcorner A \urcorner)$ iff $x \in \operatorname{FV}(A)$, and $\operatorname{FVC}(c, n)$ implies $\operatorname{VarC}(c)$ and $c < n$.
7. $\ulcorner \mathrm{Sent}_M \urcorner$ is primitive recursive: $n \in \ulcorner \mathrm{Frm}_M \urcorner$ and no $c < n$ has $\operatorname{FVC}(c, n)$.
8. All this applies to $L_A$, $L_A(\mathfrak{a})$ and $M_{\max}$.
:::

:::idea
항인지 판정하는 일을 기호열로 생각하면 이렇습니다. 첫째 기호를 봅니다. 변수이고 길이가 $1$이면 항입니다. 자리수 $k$인 항 기호이면 나머지를 $k$개의 토막으로 나눌 수 있고 토막마다 항이어야 합니다. 토막의 괴델 수는 전체의 괴델 수보다 작으므로, "토막이 항인가"는 이미 판정한 더 작은 수에 대한 물음입니다. 그래서 이 판정은 앞의 값 전체를 보고 다음 값을 정하는 값의 경로 재귀이고, 나누는 방법을 찾는 일은 앞 항목의 나누기 관계 $\operatorname{Spl}_T$가 유계 한정으로 해 줍니다. 논리식도 같고, 자유변수는 FV 를 정의한 재귀를 그대로 옮기면 됩니다. 문장은 "자유변수가 없다"인데, 자유변수의 부호는 그 변수가 나오는 논리식의 괴델 수보다 작으므로 $n$ 아래에서만 찾으면 됩니다.
:::

:::hint
값의 경로 재귀의 (4)에서 앞의 값 $\chi_R(v)$를 부르는 관계 $E(w, v)$: "$v < \operatorname{lh}(w)$이고 $(w)_{v+1} = 1$"을 쓰면, (1)–(4)의 조건이 그대로 원시 재귀인 $S(n, w)$가 된다. 그렇게 정한 관계가 괴델 수의 집합과 같다는 것은 $n$에 대한 강한 귀납법이다. 토막이 $n$보다 작다는 것은 기호열의 괴델 수의 (3)이다.
:::

:::proof
아래에서 [[godel-numbering-of-strings|기호열의 괴델 수]]를 "괴델 수"로, [[code-of-finite-sequence|유한열의 부호]]를 "부호"로, [[term-and-first-order-formula|항과 1차 논리식]]을 "항과 논리식"으로, [[course-of-values-recursion|값의 경로 재귀와 동시 재귀]]를 "값의 경로 재귀"로 줄여 쓰고 그 번호를 그대로 쓴다. $2$자리 관계 $E$를 "$v < \operatorname{lh}(w)$이고 $(w)_{v+1} = 1$인 $\langle w, v \rangle$ 전체"로 둔다. 원시 재귀 관계의 (1)–(3)과 부호의 (4)에 의해 $E$는 원시 재귀이다. 또 $1$자리 관계
$$
\begin{aligned}
\mathrm{TS}_M(c):\ &c \in \operatorname{sc}[M] \text{이고} \\
&\operatorname{FnC}(c) \text{이거나 } \operatorname{PrmC}(c)
\end{aligned}
$$
는 $\operatorname{sc}[M]$이 원시 재귀라는 가정, 괴델 수의 (4), 원시 재귀 관계의 (2)에 의해 원시 재귀이고, 괴델 수의 (4)(i)과 $\operatorname{sc}$가 단사라는 것에 의해 $\mathrm{TS}_M(c)$인 것은 정확히 $c$가 $M$의 항 기호의 부호일 때이다. 마찬가지로 $c \in \operatorname{sc}[M]$이고 $\operatorname{RelC}(c)$인 것은 정확히 $c$가 $M$의 관계 기호의 부호일 때이다.

먼저 거듭 쓸 사실 하나를 둔다.

(가) $n = \operatorname{code}(p)$이고 $\operatorname{lh}(n) \ge 1$이면 $p = \langle (n)_1 \rangle \frown p'$이고 $\operatorname{code}(p') = \operatorname{cut}(n, 1, \operatorname{lh}(n) \mathbin{\dot{-}} 1)$이다. 또 $\operatorname{code}(p') = \ulcorner u \urcorner$인 $u \in (\Sigma_{\ge 0})^*$가 있고 $(n)_1 = \operatorname{sc}(\sigma)$이면 $n = \ulcorner \langle \sigma \rangle \frown u \urcorner$이다.

증명: 부호의 (3)에 의해 $\operatorname{len}(p) = \operatorname{lh}(n)$이고 $p(1) = (n)_1$이므로 기호열의 (4)(ii)에 의해 $p = \langle (n)_1 \rangle \frown p'$이고, 괴델 수의 (5)를 앞부분 $\langle (n)_1 \rangle$, 뒷부분 $\varepsilon$에 쓰면 둘째 등식이다. $\operatorname{code}(p') = \operatorname{code}(\operatorname{sc} \circ u)$이면 부호의 (1)에 의해 $p' = \operatorname{sc} \circ u$이고, $p = \langle \operatorname{sc}(\sigma) \rangle \frown (\operatorname{sc} \circ u) = \operatorname{sc} \circ (\langle \sigma \rangle \frown u)$이므로 $n = \ulcorner \langle \sigma \rangle \frown u \urcorner$이다. 두 토막으로 자르는 경우와 앞의 두 기호를 떼는 경우도 같은 방법으로 된다.

**(1)** $2$자리 관계 $S_1(n, w)$를 "(i)이거나, $\operatorname{lh}(n) \ge 1$, $\mathrm{TS}_M((n)_1)$이고 $\operatorname{Spl}_E(w, \operatorname{cut}(n, 1, \operatorname{lh}(n) \mathbin{\dot{-}} 1), \operatorname{arC}((n)_1))$"로 둔다. 괴델 수의 (4), (5), (7)과 원시 재귀 관계의 (2), (3)에 의해 $S_1$은 원시 재귀이다. 값의 경로 재귀의 (4)를 $k = 0$으로 쓰면 모든 $n$에서 "$R(n)$인 것은 정확히 $S_1(n, w_n)$일 때"인 원시 재귀인 $1$자리 관계 $R$가 있다. 여기서 $w_n = \operatorname{cv}_{\chi_R}(n)$이고, 값의 경로 재귀의 (1)(ii)에 의해 $E(w_n, v)$인 것은 정확히 $v < n$이고 $R(v)$일 때이다. 모든 $n$에서 $R(n)$인 것이 정확히 $n \in \ulcorner \mathrm{Trm}_M \urcorner$일 때라는 것을 $n$에 대한 강한 귀납법으로 보인다. 그러면 $\ulcorner \mathrm{Trm}_M \urcorner = R$은 원시 재귀이고, $v < n$에서 $E(w_n, v)$가 $v \in \ulcorner \mathrm{Trm}_M \urcorner$과 같으므로 (1)의 판정도 성립한다($\operatorname{Spl}$에 넣는 토막은 아래에서 보듯 $n$보다 작다).

$n$보다 작은 수에서 성립한다고 하자.

($\Leftarrow$) $S_1(n, w_n)$이라 하자. (i)이면 부호의 (1), (3)에 의해 $n = \operatorname{code}(\langle (n)_1 \rangle)$이고, 괴델 수의 (4)(i)에 의해 $(n)_1 = \operatorname{sc}(x)$인 변수 $x$가 있으므로 $n = \ulcorner \langle x \rangle \urcorner$이고, $\langle x \rangle$은 $M$-항이다. 둘째 경우이면 $(n)_1 = \operatorname{sc}(f)$인 $M$의 항 기호 $f$가 있고, 괴델 수의 (4)(ii)에 의해 $k = \operatorname{arC}((n)_1) = \operatorname{ar}(f)$이다. $n = \operatorname{code}(p)$로 두면 (가)의 $p'$에서 괴델 수의 (7)에 의해 $p' = q_1 \frown \cdots \frown q_k$이고 $E(w_n, \operatorname{code}(q_j))$인 비어 있지 않은 $q_j$가 있다($k = 0$이면 $p' = \varepsilon$). $E(w_n, \operatorname{code}(q_j))$이므로 $\operatorname{code}(q_j) < n$이고 $R(\operatorname{code}(q_j))$이며, 귀납 가정에 의해 $\operatorname{code}(q_j) = \ulcorner t_j \urcorner$인 $M$-항 $t_j$가 있고, 부호의 (1)에 의해 $q_j = \operatorname{sc} \circ t_j$이다. 그러면 $p' = \operatorname{sc} \circ (t_1 \frown \cdots \frown t_k)$이고 (가)에 의해 $n = \ulcorner f t_1 \dots t_k \urcorner$이며, 항과 논리식의 (2)에 의해 $f t_1 \dots t_k$는 $M$-항이다.

($\Rightarrow$) $n = \ulcorner t \urcorner$인 $M$-항 $t$가 있다고 하자. 항과 논리식의 (3)에 의해 $t = \langle x \rangle$이면 괴델 수의 (2)(iii), (4)(i)에 의해 (i)이다. 아니면 $t = f t_1 \dots t_k$, $f$는 $M$의 항 기호, $k = \operatorname{ar}(f)$이다. 괴델 수의 (2)(iii)에 의해 $(n)_1 = \operatorname{sc}(f)$이므로 $\mathrm{TS}_M((n)_1)$이고 $\operatorname{arC}((n)_1) = k$이다. 괴델 수의 (5)에 의해 $\operatorname{cut}(n, 1, \operatorname{lh}(n) \mathbin{\dot{-}} 1) = \ulcorner t_1 \frown \cdots \frown t_k \urcorner = \operatorname{code}(q_1 \frown \cdots \frown q_k)$, $q_j = \operatorname{sc} \circ t_j$이다. 항은 길이가 $1$ 이상이므로 $q_j \ne \varepsilon$이고, 괴델 수의 (3)에 의해 $\operatorname{code}(q_j) = \ulcorner t_j \urcorner < \ulcorner t \urcorner = n$($t_j$ 앞에 $\langle f \rangle$이 있다)이며, 귀납 가정에 의해 $R(\ulcorner t_j \urcorner)$이다. 그래서 $E(w_n, \operatorname{code}(q_j))$이고 괴델 수의 (7)에 의해 $\operatorname{Spl}_E$가 참이다. 곧 $S_1(n, w_n)$이고 $R(n)$이다.

**(2)** 원시 재귀성은 (1)과, 부호의 (5)(ii)를 $S(n, i)$: $\operatorname{VarC}((n)_i)$(원시 재귀 관계의 (3))에 쓴 것과, 원시 재귀 관계의 (2)이다. 괴델 수의 (2)(iii)에 의해 $(n)_i$는 $t$의 $i$번째 기호의 부호이므로, 판정은 "$t$에 변수가 나오지 않는다"(괴델 수의 (4)(i))와 같고, 그것이 닫힌 항의 정의이다.

**(3)** 조건은 (1), 괴델 수의 (4), (5), (7)과 원시 재귀 관계의 (1)–(3)에 의해 원시 재귀이다. 옳다는 것은 (1)의 ($\Leftarrow$), ($\Rightarrow$)와 같은 논법이고 귀납이 필요 없다. 원자 $M$-논리식은 정의에 의해 $\langle \bot \rangle$, $R t_1 \dots t_k$, ${\doteq}\, t_1 t_2$이고, 괴델 수의 (1)과 (2)(ii)에 의해 $\ulcorner \langle \bot \rangle \urcorner = 2 \cdot 1 + 1 = 3$, $\operatorname{sc}(\doteq) = 15$이다. 나머지를 항의 괴델 수로 나누는 것은 $\operatorname{Spl}_T$, $T = \ulcorner \mathrm{Trm}_M \urcorner$이 (1)에 의해 원시 재귀이므로 그대로 쓴다. 거꾸로 $n = 3$이면 부호의 (1)에 의해 $n = \operatorname{code}(\langle 1 \rangle) = \ulcorner \langle \bot \rangle \urcorner$이다.

**(4)** $2$자리 관계 $S_4(n, w)$를 "$n \in \ulcorner \mathrm{At}_M \urcorner$이거나, (ii)–(iv)에서 $\cdot \in F$를 $E(w, \cdot)$로, $\operatorname{Spl}_F$를 $\operatorname{Spl}_E(w, \dots)$로 바꾼 것 가운데 하나"로 둔다. (3)과 괴델 수의 (4), (5), (7)에 의해 원시 재귀이다. 값의 경로 재귀의 (4)로 "$R(n)$인 것은 정확히 $S_4(n, \operatorname{cv}_{\chi_R}(n))$일 때"인 원시 재귀 관계 $R$을 얻고, $R = \ulcorner \mathrm{Frm}_M \urcorner$을 (1)과 같이 $n$에 대한 강한 귀납법으로 보인다.

($\Leftarrow$) 원자 논리식의 경우는 (3)이다. (ii)이면 (가)와 귀납 가정에 의해 $\operatorname{cut}(n, 1, \operatorname{lh}(n) \mathbin{\dot{-}} 1) = \ulcorner B \urcorner$인 $M$-논리식 $B$가 있고 $n = \ulcorner \neg B \urcorner$이다. (iii)이면 $(n)_1 = \operatorname{sc}(\ast)$인 두 자리 연결사 $\ast$가 있고(괴델 수의 (1)(i)), 괴델 수의 (7)과 귀납 가정에 의해 나머지가 $(\operatorname{sc} \circ B) \frown (\operatorname{sc} \circ C)$인 $M$-논리식 $B$, $C$가 있어 $n = \ulcorner \ast B C \urcorner$이다. (iv)이면 $(n)_1 = \operatorname{sc}(Q)$, $(n)_2 = \operatorname{sc}(x)$이고 세 번째 기호부터가 괴델 수 $\operatorname{cut}(n, 2, \operatorname{lh}(n) \mathbin{\dot{-}} 2) < n$의 $M$-논리식 $B$이므로 (가)와 같은 방법으로 $n = \ulcorner \langle Q, x \rangle \frown B \urcorner = \ulcorner Q x B \urcorner$이다. 각 경우 항과 논리식의 (2)에 의해 $M$-논리식이다.

($\Rightarrow$) $n = \ulcorner A \urcorner$이면 항과 논리식의 (3)의 여섯 경우를 나눈다. 원자 논리식이면 (3)이다. $A = \neg B$, $(B \ast C)$, $Q x B$이면 (5)의 (ii)–(iv)(아래에서 귀납 없이 보인다)에 의해 첫째 기호의 부호가 맞고, 잘라 낸 토막이 $n$보다 작은 $M$-논리식의 괴델 수이며, 귀납 가정에 의해 $R$을 만족한다. (iii)의 경우는 괴델 수의 (7)에서 $q_1 = \operatorname{sc} \circ B$, $q_2 = \operatorname{sc} \circ C$로 둔다(논리식은 길이가 $1$ 이상이다).

**(5)** (i) 항과 논리식의 (3)에 의해 원자 논리식의 첫째 기호는 $\bot$, 관계 기호, $\doteq$이고 그 부호는 괴델 수의 (1)에 의해 $1$, $32$의 배수, $15$이다. 원자 논리식이 아닌 논리식의 첫째 기호는 $\neg$, $\land$, $\lor$, $\to$, $\forall$, $\exists$이고 그 부호는 $3$, $5$, $7$, $9$, $11$, $13$이다. 괴델 수의 (2)(iii)에 의해 $(n)_1$은 첫째 기호의 부호이다.

(ii), (iv) $A = \langle \neg \rangle \frown B$, $A = \langle Q, x \rangle \frown B$이므로 괴델 수의 (2)(iii)과 (5)(앞부분의 길이 $1$이나 $2$, 뒷부분 $\varepsilon$)에 의해 성립하고, 괴델 수의 (3)에 의해 $\ulcorner B \urcorner < n$이다.

(iii) $A = \langle \ast \rangle \frown B \frown C$이고 $\operatorname{lh}(n) = 1 + \operatorname{len}(B) + \operatorname{len}(C)$이므로, 괴델 수의 (5)에 의해 $j = \operatorname{len}(B)$에서 두 값은 $\ulcorner B \urcorner$, $\ulcorner C \urcorner$이고 $F$에 든다. 거꾸로 $j < \operatorname{lh}(n)$에서 두 값이 $F$에 든다고 하자. $\operatorname{sc} \circ A = \langle \operatorname{sc}(\ast) \rangle \frown q_1 \frown q_2$, $\operatorname{len}(q_1) = j$로 쪼개면 괴델 수의 (5)에 의해 두 값은 $\operatorname{code}(q_1)$, $\operatorname{code}(q_2)$이고, 이것이 $M$-논리식 $B'$, $C'$의 괴델 수이므로 부호의 (1)에 의해 $q_1 = \operatorname{sc} \circ B'$, $q_2 = \operatorname{sc} \circ C'$이다. 그러면 $\operatorname{sc} \circ A = \operatorname{sc} \circ (\ast B' C')$이고 괴델 수의 (2)(i)에 의해 $A = \ast B' C'$이다. [[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (5)(iii)에 의해 $B' = B$이므로 $j = \operatorname{len}(B)$이다. 괴델 수의 (3)에 의해 $\ulcorner B \urcorner, \ulcorner C \urcorner < n$이다.

**(6)** $F_{\max} = \ulcorner \mathrm{Frm}_{M_{\max}} \urcorner$, $A_{\max} = \ulcorner \mathrm{At}_{M_{\max}} \urcorner$로 둔다. 괴델 수의 (4)(iii)에 의해 $\operatorname{sc}[M_{\max}]$이 원시 재귀이므로 (3), (4)에 의해 둘 다 원시 재귀이다. $n$과 $j$에서 $\operatorname{cut}(n, 1, j) \in F_{\max}$이고 $\operatorname{cut}(n, 1 + j, \operatorname{lh}(n) \mathbin{\dot{-}} (1 + j)) \in F_{\max}$인 것을 $D(n, j)$로 쓴다. $3$자리 관계 $S_6(c, n, w)$를 "$\operatorname{VarC}(c)$이고 $n \in F_{\max}$이며, 다음 넷 가운데 하나가 참"으로 둔다.
- $n \in A_{\max}$이고 $\operatorname{Occ}(c, n)$이다.
- $(n)_1 = 3$이고 $E(w, \operatorname{cut}(n, 1, \operatorname{lh}(n) \mathbin{\dot{-}} 1))$이다.
- $(n)_1$이 $5$, $7$, $9$ 가운데 하나이고, $j < \operatorname{lh}(n)$인 어떤 $j$에서 $D(n, j)$이며 $E(w, \operatorname{cut}(n, 1, j))$이거나 $E(w, \operatorname{cut}(n, 1 + j, \operatorname{lh}(n) \mathbin{\dot{-}} (1 + j)))$이다.
- $(n)_1$이 $11$이나 $13$이고, $(n)_2 \ne c$이며 $E(w, \operatorname{cut}(n, 2, \operatorname{lh}(n) \mathbin{\dot{-}} 2))$이다.

이것은 원시 재귀이다(원시 재귀 관계의 (1)–(4), 괴델 수의 (5), (6)). 값의 경로 재귀의 (4)를 $k = 1$로 쓰면 "$R(c, n)$인 것은 정확히 $S_6(c, n, \operatorname{cv}_{\chi_R}(c, n))$일 때"인 원시 재귀인 $2$자리 관계 $R$이 있고, $w = \operatorname{cv}_{\chi_R}(c, n)$에서 $E(w, v)$는 "$v < n$이고 $R(c, v)$"이다. $R = \operatorname{FVC}$를 보인다. $n \notin F_{\max}$이면 둘 다 거짓이다. $M_{\max}$-논리식 $A$에서, 모든 $c$에 대하여 "$R(c, \ulcorner A \urcorner)$인 것은 정확히 $c$가 $\operatorname{FV}(A)$의 변수의 부호일 때"를 논리식에 대한 귀납법(항과 논리식의 (2))으로 보인다. $n = \ulcorner A \urcorner$이고, $c$가 변수의 부호가 아니면 양쪽 모두 거짓이므로 $c = \operatorname{sc}(y)$, $y$는 변수라 하자. (5)(i)에 의해 $A$의 꼴과 $(n)_1$로 고른 경우가 맞는다.
- $A$가 원자 논리식: 괴델 수의 (6)에 의해 $\operatorname{Occ}(\operatorname{sc}(y), n)$은 $y$가 $A$에 나온다는 것이고, 자유변수의 정의에 의해 그것이 $y \in \operatorname{FV}(A)$이다.
- $A = \neg B$: (5)(ii)와 귀납 가정에 의해 $R(c, n)$은 $y \in \operatorname{FV}(B) = \operatorname{FV}(A)$이다.
- $A = (B \ast C)$: (5)(iii)에 의해 $D(n, j)$인 $j$는 $\operatorname{len}(B)$뿐이고 두 토막은 $\ulcorner B \urcorner$, $\ulcorner C \urcorner$이므로, 귀납 가정에 의해 $R(c, n)$은 $y \in \operatorname{FV}(B) \cup \operatorname{FV}(C) = \operatorname{FV}(A)$이다.
- $A = Q x B$: (5)(iv)에 의해 $(n)_2 = \operatorname{sc}(x)$이고, $\operatorname{sc}$가 단사이므로 $(n)_2 \ne c$는 $y \ne x$이다. 귀납 가정에 의해 $R(c, n)$은 $y \in \operatorname{FV}(B) - \{x\} = \operatorname{FV}(A)$이다.

$M$-논리식은 $M_{\max}$-논리식이고 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (1)에 의해 $\operatorname{FV}$는 어휘에 기대지 않으므로 둘째 문장이 성립한다. 끝으로 $\operatorname{FVC}(c, n)$이면 $c = \operatorname{sc}(x)$, $x \in \operatorname{FV}(A)$이고, 자유변수와 문장의 (3)에 의해 $x$는 $A$에 나오므로 괴델 수의 (3)에 의해 $c < \ulcorner A \urcorner = n$이다.

**(7)** 조건은 (4), (6)과 원시 재귀 관계의 (2), (4)(변수 $n$을 상한으로 쓴다)에 의해 원시 재귀이다. $n = \ulcorner A \urcorner$, $A$는 $M$-논리식이라 하자. $\operatorname{FV}(A) = \emptyset$이면 (6)에 의해 $\operatorname{FVC}(c, n)$인 $c$가 없다. $x \in \operatorname{FV}(A)$이면 (6)에 의해 $c = \operatorname{sc}(x) < n$에서 $\operatorname{FVC}(c, n)$이다. 그래서 조건은 정확히 $A$가 $M$-문장이라는 것이다.

**(8)** 괴델 수의 (4)(iii)이다.
:::

:::example[변수 하나의 등식]
$A = {\doteq}\, x_1 x_1$, 곧 $x_1 \doteq x_1$의 괴델 수를 $n$이라 하면 $\operatorname{lh}(n) = 3$이고 성분은 $15, 12, 12$이다. (4)에서 $(n)_1 = 15$는 $3, 5, \dots, 13$이 아니므로 (5)(i)에 의해 원자 논리식의 경우이고, (3)(iii)에서 나머지 $r = \operatorname{cut}(n, 1, 2) = \ulcorner \langle x_1, x_1 \rangle \urcorner$을 두 토막으로 나눈다. 나누는 자리의 열은 $\langle 0, 1, 2 \rangle$뿐이고(토막이 비어 있지 않아야 한다), 두 토막은 모두 $\ulcorner \langle x_1 \rangle \urcorner = 25$이며 (1)(i)에 의해 항의 괴델 수이다. (6)에서 $\operatorname{Occ}(12, n)$이므로 $\operatorname{FVC}(12, n)$이고, (7)에 의해 $A$는 문장이 아니다.
:::

:::example[양화사가 변수를 묶는 경우]
$A = \forall x_1\, (x_1 \doteq x_1)$이면 괴델 수 $n$의 성분은 $11, 12, 15, 12, 12$이다. (4)(iv)의 경우이고, $\operatorname{cut}(n, 2, 3)$은 앞 예의 괴델 수이다. (6)의 넷째 경우에서 $c = 12$이면 $(n)_2 = 12 = c$이므로 거짓이고, $c$가 다른 변수의 부호 $\operatorname{sc}(x_m)$ ($m \ne 1$)이면 앞 예의 논리식에 $x_m$이 나오지 않으므로 거짓이다. 그래서 $\operatorname{FVC}(c, n)$인 $c$가 없고 $A$는 문장이다. $B = \forall x_2\, (x_1 \doteq x_1)$이면 $(\ulcorner B \urcorner)_2 = 20 \ne 12$이므로 $\operatorname{FVC}(12, \ulcorner B \urcorner)$이고 $B$는 문장이 아니다.
:::

:::counterexample[양화사의 경우에서 $(n)_2 \ne c$를 빼면]
(6)의 증명의 $S_6$ 넷째 경우에서 "$(n)_2 \ne c$"를 빼면, 위 예의 $\forall x_1\, (x_1 \doteq x_1)$에서 $c = 12$일 때 넷째 경우가 참이 된다(뒤의 논리식 $x_1 \doteq x_1$에서 $12$가 자유변수의 부호이다). 그러면 $\operatorname{FV}(\forall x_1\, (x_1 \doteq x_1)) = \emptyset$인데 $R(12, n)$이 참이어서 $R$은 $\operatorname{FVC}$가 아니고, (7)의 판정은 이 문장을 문장이 아니라고 한다. 이 조건이 자유변수의 정의의 $\operatorname{FV}(Q x A) = \operatorname{FV}(A) - \{x\}$에서 $\{x\}$를 빼는 일을 한다.
:::

:::check[(7)에서 "$c < n$인 모든 $c$" 대신 "$c < \operatorname{lh}(n)$인 모든 $c$"로 찾으면 판정이 맞는가?]
맞지 않는다. 변수의 부호는 $\operatorname{sc}(x_m) = 4(2m + 1) \ge 12$인데, 첫 예의 $x_1 \doteq x_1$은 길이가 $3$이므로 $c < 3$에서는 $\operatorname{FVC}(c, n)$인 $c$가 없고, 문장이 아닌 이 논리식을 문장이라고 판정한다. $c < n$으로 찾아도 되는 까닭은 (6)의 마지막 문장, 곧 자유변수의 부호가 괴델 수보다 작다는 것이다.
:::

:::check[(5)(iii)에서 조건 "$j < \operatorname{lh}(n)$"을 "$j \le \operatorname{lh}(n)$"으로 바꾸면 $j$가 더 생기는가?]
생기지 않는다. $j = \operatorname{lh}(n)$이면 둘째 토막은 길이 $\operatorname{lh}(n) \mathbin{\dot{-}} (1 + j) = 0$이고 그 부호 $0$은 빈 기호열의 괴델 수인데, 논리식은 길이가 $1$ 이상이므로 $0 \notin F$이다. 같은 까닭으로 $j = \operatorname{lh}(n) - 1$도 조건을 만족하지 않는다.
:::
