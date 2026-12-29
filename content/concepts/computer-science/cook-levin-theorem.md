---
title: 쿡–레빈 정리
title_en: Cook–Levin Theorem
aliases: [쿡-레빈 정리, 쿡의 정리, SAT 의 NP 완전성, 만족가능성 문제의 NP 완전성, Cook-Levin theorem, Cook's theorem, NP-completeness of SAT]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q17", "03B05"]
level: undergrad
summary: 논리곱 표준형이 만족가능한지를 묻는 언어 SAT 는 NP 완전이다. 증명서를 확인하는 기계의 계산표를 칸마다 변수로 적고, 표가 바르게 적혔고 마지막 줄에서 수용한다는 조건을 짧은 절들로 적는다. 이 논리곱 표준형을 만족하는 할당은 증명서와 하나씩 짝을 이루고, 할당에서 증명서를 다항 시간에 읽을 수 있다.
requires: [cnf-formula, computation-tableau, np-complete-language, polynomial-time-reduction, class-np, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, time-and-space-of-a-turing-machine, turing-machine, formal-language, truth-assignment, well-ordering-principle]
proof: full
sources:
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Komplexität, 02_komplexitaet.tex:1199–1332 (Satz von Cook und Levin 과 증명), 1346–1353 (KNF ∩ SAT 의 NP 완전성)"
    checked: original
    note: "계산의 행렬에서 (글자, 자리, 시각)마다 변수를 두고, 한 칸에 글자 하나, 가장자리, 첫 줄, 수용, 걸음의 조건을 적는 길이 이 항목과 같다. 출처는 비결정 기계의 계산을 적고, 이 항목은 증명서를 입력 뒤에 붙인 결정 기계의 계산을 적어 증명서의 칸만 두 가지로 열어 둔다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/CookLevin/Completeness.lean:42 (SAT_npHard), 52 (SAT_npComplete); CookLevin/Tableau.lean:13–60, 93–154 (절들); CookLevin/Correctness.lean:54 (certWord), 349 (tableau_satisfiable_iff); CookLevin/Parsimonious.lean:343 (modelCount_tableau)"
    checked: original
    note: "증명서를 확인하는 결정 기계의 계산을 적는 것과, 만족하는 할당의 개수가 증명서의 개수와 같다는 것이 이 항목의 (3)과 같다. 출처는 테이프가 여럿인 기계를 그대로 쓰고 증명서의 비트를 따로 변수로 둔다. 이 항목은 테이프 하나로 옮긴 기계의 첫 줄에서 증명서를 읽는다."
  - ref: afp-cook-levin
    loc: "Reducing.thy:24 (Introduction); Reduction_TM.thy:5177 (x_in_L), 5254 (L_reducible_SAT), 5267 (NP_hard_SAT), 5297 (NP_complete_SAT)"
    checked: original
    note: "출처는 머리의 움직임이 입력의 길이로만 정해지는 테이프 두 개의 기계로 옮긴 뒤 시각마다의 상태와 읽은 글자를 적는다. 정리의 진술은 같고 식을 만드는 길이 다르다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:26734 (thm:cooklevin), 26744 (prop:satinnp), 26811 (def:tableau), 26870–26920 (변수와 네 묶음의 식), 26928 (def:window), 26937 (lem:windows), 26957–26967 (걸음의 식), 27176–27179 (걸음의 식을 뺀 때), 27235–27237, 27253–27257, 27278–27282 (연습문제)"
    checked: original
    note: "출처는 비결정 기계의 계산 가지를 격자로 적고 네 묶음(칸, 처음, 걸음, 수용)의 식을 쓴다. 걸음의 식은 두 줄 여섯 칸의 창에 대한 것이다. 이 항목은 세 칸이 다음 칸을 정하는 함수로 걸음을 적어 처음부터 논리곱 표준형을 얻는다. 반례 '(나)를 뺀 경우'는 한 칸에 글자가 많아야 하나라는 절을 뺀 식을 묻는 출처의 연습문제와 같은 발상이고, 반례 '(라)나 (마)를 뺀 경우'의 앞쪽은 걸음의 식을 빼면 줄 사이의 관계가 없어진다는 출처의 설명과 같은 발상이다. 확인 질문 'f 를 계산하는 기계는 M 을 돌려 볼까요?'와 (5)의 앞쪽은 출처의 참·거짓 연습문제 (b), (d)와 같은 물음이다. 예시 '작은 검증 자료 하나'처럼 표의 크기와 변수의 개수를 세는 연습문제도 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
CNF, 리터럴 $(s, i)$, 만족, $m(C)$, 부호 $\langle C \rangle \in U^*$, $\mathrm{SAT}$, 할당 $v_g$는 [[cnf-formula|논리곱 표준형과 그 부호]]의 것이다. $\Delta$, $\nu$, $e$, 국소 규칙 $F$, 계산표는 [[computation-tableau|계산표와 국소 규칙]]의 것이다. NP 완전은 [[np-complete-language|NP 완전 언어]], 다항 시간에 환원한다는 것은 [[polynomial-time-reduction|다항 시간 환원]], $\mathsf{NP}$와 $\mathsf{coNP}$는 [[class-np|증명서와 NP]], $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 입력 알파벳, 수용 상태와 수용한다는 것은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 단어와 언어는 [[formal-language|언어와 언어의 연산]], 할당과 $T$, $F$의 값은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. 할당의 값은 $1$과 $0$으로 적어, 아래의 $T$와 $F$는 늘 걸음 수와 국소 규칙이다.

**쿡–레빈 정리.** $\mathrm{SAT}$는 NP 완전이다.

환원하는 함수는 다음과 같이 만든다.

**검증 자료.** $A$가 입력 알파벳이고 $L \subseteq A^*$라 하자. 다음을 모두 모은 것을 $L$의 **검증 자료**라 하자.
- $\mathsf{P}$에 속하는 $R \subseteq A^* \times \{0, 1\}^*$과, 수 $C, d \ge 1$로 된 $p(n) = Cn^d + C$. 모든 $x \in A^*$에서 $x \in L$인 것은 정확히 $|y| = p(|x|)$이고 $R(x, y)$인 $y \in \{0, 1\}^*$가 있을 때이다.
- $A \cup \{0, 1\}$의 원소가 아닌 양의 정수 $c$. $B = A \cup \{0, 1, c\}$로 둔다.
- $B$의 원소를 모두 자료 글자로 갖고 테이프가 하나인 튜링 기계 $M = (1, \Gamma, Q, q_0, H, \delta)$와 그 수용 상태 $q_+$, 수 $C', d' \ge 1$로 된 $P(k) = C'k^{d'} + C'$. $x \in A^*$, $y \in \{0, 1\}^*$이고 $|y| = p(|x|)$이면, $M$이 $xcy$를 $P(|xcy|)$걸음 안에 수용하는 것은 정확히 $R(x, y)$일 때이다.

**변수의 번호.** $L$의 검증 자료를 하나 정한다. $x \in A^*$, $n = |x|$에 대하여
$$
\begin{aligned}
m &= n + 1 + p(n), \\
T &= P(m), \\
W &= m + T + 1
\end{aligned}
$$
로 둔다. $D = |\Delta|$이고 $\iota : \Delta \to \{0, 1, \dots, D - 1\}$은 정해 둔 전단사이다. $0 \le t \le T$, $0 \le j < W$, $a \in \Delta$일 때
$$
\operatorname{idx}(t, j, a) = 1 + \iota(a) + D(j + Wt)
$$
로 둔다. 이 번호의 변수가 참이라는 것을 "시각 $t$의 칸 $j$의 내용이 $a$이다"로 읽는다. 리터럴 $(\mathtt{+}, \operatorname{idx}(t, j, a))$를 $\mathtt{+}[t, j, a]$로, $(\mathtt{-}, \operatorname{idx}(t, j, a))$를 $\mathtt{-}[t, j, a]$로 줄여 쓴다.

**$C_x$의 절.** CNF $C_x$는 다음 다섯 묶음의 절을 차례로 이은 것이다. 한 묶음 안에서는 $t$가 작은 것부터, $t$가 같으면 $j$가 작은 것부터 적고, $t$와 $j$가 같은 절은 $\Delta$에서 정해 둔 차례로 적는다.

| 묶음 | 뜻 | 절의 개수 |
|---|---|---|
| (가) | 칸마다 내용이 있다 | $(T+1)W$ |
| (나) | 한 칸의 내용은 하나뿐이다 | $(T+1)W \cdot D(D-1)/2$ |
| (다) | 첫 줄은 $x$, $c$와 비트 $p(n)$개이다 | $W$ |
| (라) | 다음 칸은 $F$가 정한다 | $T((W-2)D^3 + 2D^2)$ |
| (마) | 마지막 줄에서 수용한다 | $1$ |

- (가) $0 \le t \le T$, $0 \le j < W$마다, 모든 $a \in \Delta$의 $\mathtt{+}[t, j, a]$를 적은 절 하나.
- (나) $0 \le t \le T$, $0 \le j < W$와 $\iota(a) < \iota(b)$인 $a, b \in \Delta$마다 절 $\mathtt{-}[t, j, a], \mathtt{-}[t, j, b]$.
- (다) $0 \le j < W$마다 절 하나.
  - $j = 0$이면 $\mathtt{+}[0, 0, (q_0, {\blacktriangleright})]$.
  - $1 \le j \le n$이면 $\mathtt{+}[0, j, (\nu, x(j))]$.
  - $j = n + 1$이면 $\mathtt{+}[0, j, (\nu, c)]$.
  - $n + 2 \le j \le m$이면 $\mathtt{+}[0, j, (\nu, 0)], \mathtt{+}[0, j, (\nu, 1)]$.
  - $m < j < W$이면 $\mathtt{+}[0, j, (\nu, \square)]$.
- (라) $0 \le t < T$, $0 \le j < W$와 $l, a, r \in \Delta$마다 다음 네 리터럴로 된 절. 다만 $j = 0$이면 $l = e$인 것만 두고 첫째 리터럴을 빼며, $j = W - 1$이면 $r = e$인 것만 두고 셋째 리터럴을 뺀다.
  $$
  \begin{aligned}
  &\mathtt{-}[t, j-1, l],\ \mathtt{-}[t, j, a], \\
  &\mathtt{-}[t, j+1, r],\ \mathtt{+}[t+1, j, F(l, a, r)]
  \end{aligned}
  $$
- (마) 모든 $0 \le j < W$와 $g \in \Gamma$의 $\mathtt{+}[T, j, (q_+, g)]$를 적은 절 하나.

다음이 성립한다.

1. (검증 자료) $L \subseteq A^*$이고 $L \in \mathsf{NP}$이면 $L$의 검증 자료가 있다.

아래에서는 $L \subseteq A^*$의 검증 자료를 하나 정한다.

2. (환원) $x \in A^*$에서 값이 $\langle C_x \rangle$인 함수 $f : A^* \to U^*$는 $\mathsf{FP}$의 원소이고 $L$을 $\mathrm{SAT}$로 다항 시간에 환원한다. $m(C_x) = D(T+1)W$이다.
3. (만족하는 할당은 계산표이다) $x \in A^*$이고 $v$가 할당이라 하자.
   - (i) $v$가 $C_x$를 만족하는 것은 정확히, $|y| = p(n)$이고 $R(x, y)$인 $y \in \{0, 1\}^*$가 있어 $0 \le t \le T$, $0 \le j < W$, $a \in \Delta$인 모든 $t$, $j$, $a$에서 "$v(p_{\operatorname{idx}(t, j, a)}) = 1$인 것은 정확히 $a$가 $xcy$에서 시작한 $M$의 계산표의 시각 $t$, 칸 $j$의 내용일 때이다"가 성립할 때이다.
   - (ii) 이때 $y$는 $v$에서 하나로 정해진다. $1 \le i \le p(n)$일 때 $y(i) = v(p_{\operatorname{idx}(0, n+1+i, (\nu, 1))})$이다.
   - (iii) $C_x$를 만족하는 할당을 $1$부터 $m(C_x)$까지의 번호에서만 본 것과, $|y| = p(n)$이고 $R(x, y)$인 $y$는 (ii)에 의해 하나씩 짝을 이룬다.
4. (할당에서 증명서 읽기) $x \in A^*$, $g \in \{0, 1\}^*$에서, 길이가 $p(|x|)$이고 $1 \le i \le p(|x|)$인 $i$번째 글자가 $v_g(p_{\operatorname{idx}(0, |x|+1+i, (\nu, 1))})$인 단어를 값으로 하는 함수 $\operatorname{cert} : A^* \times \{0, 1\}^* \to \{0, 1\}^*$는 $\mathsf{FP}$의 원소이다. $v_g$가 $C_x$를 만족하면 $R(x, \operatorname{cert}(x, g))$이다.
5. (큰 물음과의 관계) $\mathrm{SAT} \in \mathsf{P}$인 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이고, $\mathrm{SAT} \in \mathsf{coNP}$인 것은 정확히 $\mathsf{NP} = \mathsf{coNP}$일 때이다.
:::

:::english
CNFs, literals $(s, i)$, satisfaction, $m(C)$, codes $\langle C \rangle \in U^*$, $\mathrm{SAT}$ and the assignments $v_g$ are as in "Conjunctive Normal Forms and Their Codes". $\Delta$, $\nu$, $e$, the local rule $F$ and the computation tableau are as in "Computation Tableaux and the Local Rule". NP-completeness is as in "NP-Complete Languages", polynomial-time reductions are as in "Polynomial-Time Reduction", $\mathsf{NP}$ and $\mathsf{coNP}$ are as in "Certificates and the Class NP", $\mathsf{FP}$ and $\mathsf{P}$ are as in "Polynomial-Time Functions and the Class P", and input alphabets, accepting states and acceptance are as in "Time and Space of a Turing Machine". Words and languages are as in "Languages and Operations on Languages", and assignments and the values $T$, $F$ are as in "Truth Assignment and the Truth Value of a Formula". The values of assignments are written $1$ and $0$, so that below $T$ and $F$ always denote the number of steps and the local rule.

**Cook–Levin theorem.** $\mathrm{SAT}$ is NP-complete.

The reducing function is constructed as follows.

**Verification data.** Let $A$ be an input alphabet and $L \subseteq A^*$. The following, taken together, are called **verification data** for $L$.
- A relation $R \subseteq A^* \times \{0, 1\}^*$ in $\mathsf{P}$ and $p(n) = Cn^d + C$ with numbers $C, d \ge 1$, such that for all $x \in A^*$, $x \in L$ if and only if there is a $y \in \{0, 1\}^*$ with $|y| = p(|x|)$ and $R(x, y)$.
- A positive integer $c$ that is not an element of $A \cup \{0, 1\}$. Put $B = A \cup \{0, 1, c\}$.
- A Turing machine $M = (1, \Gamma, Q, q_0, H, \delta)$ with one tape, having all elements of $B$ as data letters, with its accepting state $q_+$, and $P(k) = C'k^{d'} + C'$ with numbers $C', d' \ge 1$, such that for $x \in A^*$ and $y \in \{0, 1\}^*$ with $|y| = p(|x|)$, $M$ accepts $xcy$ within $P(|xcy|)$ steps if and only if $R(x, y)$.

**Indices of variables.** Fix verification data for $L$. For $x \in A^*$ and $n = |x|$ put
$$
\begin{aligned}
m &= n + 1 + p(n), \\
T &= P(m), \\
W &= m + T + 1.
\end{aligned}
$$
Let $D = |\Delta|$ and let $\iota : \Delta \to \{0, 1, \dots, D - 1\}$ be a fixed bijection. For $0 \le t \le T$, $0 \le j < W$, $a \in \Delta$ put
$$
\operatorname{idx}(t, j, a) = 1 + \iota(a) + D(j + Wt).
$$
That the variable with this index is true is read as "the content of cell $j$ at time $t$ is $a$". The literal $(\mathtt{+}, \operatorname{idx}(t, j, a))$ is abbreviated $\mathtt{+}[t, j, a]$, and $(\mathtt{-}, \operatorname{idx}(t, j, a))$ is abbreviated $\mathtt{-}[t, j, a]$.

**The clauses of $C_x$.** The CNF $C_x$ is the concatenation, in order, of the following five groups of clauses. Within a group the clauses are written with smaller $t$ first and, for equal $t$, smaller $j$ first; clauses with the same $t$ and $j$ are written in an order fixed by $\Delta$.

| Group | Meaning | Number of clauses |
|---|---|---|
| (a) | every cell has a content | $(T+1)W$ |
| (b) | a cell has only one content | $(T+1)W \cdot D(D-1)/2$ |
| (c) | the first line is $x$, $c$ and $p(n)$ bits | $W$ |
| (d) | $F$ determines the next cell | $T((W-2)D^3 + 2D^2)$ |
| (e) | the last line accepts | $1$ |

- (a) For each $0 \le t \le T$, $0 \le j < W$, one clause consisting of $\mathtt{+}[t, j, a]$ for all $a \in \Delta$.
- (b) For each $0 \le t \le T$, $0 \le j < W$ and $a, b \in \Delta$ with $\iota(a) < \iota(b)$, the clause $\mathtt{-}[t, j, a], \mathtt{-}[t, j, b]$.
- (c) One clause for each $0 \le j < W$.
  - If $j = 0$: $\mathtt{+}[0, 0, (q_0, {\blacktriangleright})]$.
  - If $1 \le j \le n$: $\mathtt{+}[0, j, (\nu, x(j))]$.
  - If $j = n + 1$: $\mathtt{+}[0, j, (\nu, c)]$.
  - If $n + 2 \le j \le m$: $\mathtt{+}[0, j, (\nu, 0)], \mathtt{+}[0, j, (\nu, 1)]$.
  - If $m < j < W$: $\mathtt{+}[0, j, (\nu, \square)]$.
- (d) For each $0 \le t < T$, $0 \le j < W$ and $l, a, r \in \Delta$, the clause with the following four literals. However, if $j = 0$ only $l = e$ is taken and the first literal is omitted, and if $j = W - 1$ only $r = e$ is taken and the third literal is omitted.
  $$
  \begin{aligned}
  &\mathtt{-}[t, j-1, l],\ \mathtt{-}[t, j, a], \\
  &\mathtt{-}[t, j+1, r],\ \mathtt{+}[t+1, j, F(l, a, r)]
  \end{aligned}
  $$
- (e) One clause consisting of $\mathtt{+}[T, j, (q_+, g)]$ for all $0 \le j < W$ and $g \in \Gamma$.

The following hold.

1. (Verification data) If $L \subseteq A^*$ and $L \in \mathsf{NP}$, then $L$ has verification data.

Below, fix verification data for $L \subseteq A^*$.

2. (The reduction) The function $f : A^* \to U^*$ with value $\langle C_x \rangle$ at $x \in A^*$ is an element of $\mathsf{FP}$ and reduces $L$ to $\mathrm{SAT}$ in polynomial time. Moreover $m(C_x) = D(T+1)W$.
3. (Satisfying assignments are computation tableaux) Let $x \in A^*$ and let $v$ be an assignment.
   - (i) $v$ satisfies $C_x$ if and only if there is a $y \in \{0, 1\}^*$ with $|y| = p(n)$ and $R(x, y)$ such that, for all $t$, $j$, $a$ with $0 \le t \le T$, $0 \le j < W$, $a \in \Delta$, "$v(p_{\operatorname{idx}(t, j, a)}) = 1$ if and only if $a$ is the content of cell $j$ at time $t$ in the computation tableau of $M$ started on $xcy$".
   - (ii) In this case $y$ is uniquely determined by $v$: for $1 \le i \le p(n)$, $y(i) = v(p_{\operatorname{idx}(0, n+1+i, (\nu, 1))})$.
   - (iii) By (ii), the assignments satisfying $C_x$, looked at only on the indices from $1$ to $m(C_x)$, correspond one to one to the words $y$ with $|y| = p(n)$ and $R(x, y)$.
4. (Reading a certificate from an assignment) The function $\operatorname{cert} : A^* \times \{0, 1\}^* \to \{0, 1\}^*$ whose value at $x \in A^*$, $g \in \{0, 1\}^*$ is the word of length $p(|x|)$ with $i$-th letter $v_g(p_{\operatorname{idx}(0, |x|+1+i, (\nu, 1))})$ for $1 \le i \le p(|x|)$ is an element of $\mathsf{FP}$. If $v_g$ satisfies $C_x$, then $R(x, \operatorname{cert}(x, g))$.
5. (Relation to the big questions) $\mathrm{SAT} \in \mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$, and $\mathrm{SAT} \in \mathsf{coNP}$ if and only if $\mathsf{NP} = \mathsf{coNP}$.
:::

## 직관

스도쿠를 떠올려 봅시다. 다 채운 판이 맞는지는 칸 몇 개씩 묶어 보면 확인할 수 있습니다. 칸마다 수가 하나 있고, 미리 적힌 수와 맞고, 줄마다 규칙을 지키면 됩니다. 조건 하나하나는 작고, 모두 지키면 판 전체가 맞습니다. 쿡–레빈 정리는 튜링 기계의 계산도 이런 퍼즐로 만들 수 있다고 말합니다.

$L$이 $\mathsf{NP}$에 속하면 $x \in L$이라는 것은 "기계 $M$이 $xcy$를 수용하게 하는 $y$가 있다"는 것입니다. 이 계산을 계산표에 적습니다. 퍼즐의 칸은 표의 칸이고, 미리 적힌 수는 첫 줄의 $x$와 빈칸입니다. 첫 줄에서 $y$가 놓일 칸만 $0$이나 $1$로 비워 둡니다. 그 아래는 국소 규칙이 정하는 대로 채우고, 마지막 줄에 수용 상태가 나와야 합니다. 퍼즐을 풀 수 있는 것은 알맞은 $y$가 있을 때입니다.

칸의 내용은 $\Delta$의 원소이지 참과 거짓이 아닙니다. 그래서 칸마다 변수를 $D$개 두고 "내용이 $a$인가?"를 하나씩 묻습니다. (가)와 (나)는 이 $D$개 가운데 정확히 하나가 참이게 합니다. (라)의 절은 "$l$, $a$, $r$가 나란히 있으면 그 아래는 $F(l, a, r)$이다"를 '또는'으로 적은 것입니다. "이면"은 앞의 것이 하나라도 틀리거나 뒤의 것이 맞다는 말이기 때문입니다.

환원하는 함수가 $y$를 찾는 것이 아니라는 점이 중요합니다. $f$는 $x$만 보고 퍼즐의 문제지를 적습니다. $M$이 어떤 $y$를 수용하는지는 묻지 않습니다. 문제지의 칸은 $(T+1)W$개이고, 칸마다 적는 절의 개수는 기계에서만 정해집니다. 그래서 문제지는 길어도 다항 시간에 적을 수 있습니다. 답을 찾는 어려움은 그대로 $\mathrm{SAT}$로 옮겨 갑니다.

(3)과 (4)는 답이 있는지만이 아니라 답 자체도 옮겨진다고 말합니다. 퍼즐을 풀면 첫 줄에 증명서가 적혀 있습니다. 정리가 $\mathrm{SAT}$가 어렵다고 증명한 것은 아닙니다. $\mathrm{SAT}$가 $\mathsf{P}$에 속하는지는 $\mathsf{P} = \mathsf{NP}$인지와 같은 물음이고, 답은 알려지지 않았습니다.

## 증명

:::idea
$\mathsf{NP}$의 언어 $L$에서 증명서의 길이를 정확히 맞추고, 확인하는 기계를 테이프 하나로 옮긴다. 그 기계의 계산표는 첫 줄과 국소 규칙으로 정해진다. 칸과 내용마다 변수를 두어 "첫 줄이 맞다", "국소 규칙을 따른다", "마지막 줄이 수용이다"를 절로 적는다. 만족하는 할당이 계산표와 같다는 것을 양쪽으로 보이고, 절을 적는 일이 두 겹의 모으기로 된다는 것을 확인한다.
:::

:::hint[1. 국소 규칙을 절로]
"시각 $t$의 칸 $j-1$, $j$, $j+1$의 내용이 $l$, $a$, $r$이면 시각 $t+1$의 칸 $j$의 내용은 $F(l, a, r)$이다"를 리터럴 넷의 '또는'으로 적어 보라. 줄의 양 끝에서는 어느 리터럴이 필요 없는가?
:::

:::hint[2. 만족하는 할당에서 표로]
(가)와 (나)를 만족하는 할당은 칸마다 내용을 하나씩 정한다. 그 줄들이 [[computation-tableau|계산표와 국소 규칙]]의 (5)의 가정을 만족하는지 확인하라. 첫 줄에서 정해지지 않은 것은 무엇인가?
:::

:::hint[3. 절을 적는 함수]
수 $\operatorname{idx}(t, j, a)$만큼의 $1$을 $1^t$, $1^j$, $x$에서 만들려면 길이의 합과 곱이면 된다. $\Delta$는 $x$에 달려 있지 않은 유한집합이므로 $a$, $b$, $l$, $r$에 대한 되풀이는 정해진 횟수이다. $t$와 $j$에 대한 되풀이만 모으기로 다룬다.
:::

:::proof
[[cnf-formula|논리곱 표준형과 그 부호]]의 번호는 "CF", [[computation-tableau|계산표와 국소 규칙]]의 번호는 "CT", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[class-np|증명서와 NP]]의 번호는 "NP", [[np-complete-language|NP 완전 언어]]의 번호는 "NC"를 붙여 인용한다.

**(1)** NP (1)에 의해 $A$ 위의 언어 $L$의 검증기가 있고, NP (2)의 (i)에 의해 진술의 $R$, $C$, $d$가 있다. $A \cup \{0, 1\}$은 정수의 유한집합이므로 [[well-ordering-principle|정렬 원리]]의 (4)에 의해 가장 큰 원소가 있고, 그것은 $1$ 이상이다. 거기에 $1$을 더한 정수를 $c$로 둔다. $c$는 양수이므로 $\square$, ${\blacktriangleright}$와 다르고 $B$는 [[turing-machine|튜링 기계]]의 뜻에서 자료 글자가 될 수 있는 입력 알파벳이다.

$xcy$는 $(x, y)$를 $c$로 묶은 단어이므로 CL (8)의 (ii)에 의해 $B$ 위의 언어 $\{xcy : R(x, y)\}$는 $\mathsf{P}$에 속한다. PF (5)의 (ii)에 의해 다항식으로 유계인 어떤 $T_0$에 대하여 이 언어를 $T_0$ 시간 안에 결정하는, 테이프가 하나인 기계 $M$이 있다. [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 (2)의 (iv)에 의해 모든 $k$에서 $T_0(k) \le P(k)$인 $P$를 진술의 꼴로 잡을 수 있다. $M$은 $xcy$에서 $T_0(|xcy|)$걸음 안에 멈추고, $R(x, y)$이면 수용하고 아니면 거부한다. 그러므로 $xcy$를 $P(|xcy|)$걸음 안에 수용하는 것은 정확히 $R(x, y)$일 때이다.

이제 검증 자료를 정한다. $n \ge 0$이면 $p(n) \ge C \ge 1$이고 $P(m) \ge C' \ge 1$이다. 그래서 $m \ge 2$, $T \ge 1$, $W \ge 4$이다. 특히 $j = 0$과 $j = W - 1$은 서로 다르고, $|xcy| = m$인 $y$에서 $W > m$, $W > T$이다. $0 \le \iota(a) < D$이고 $0 \le j < W$이므로, 나눗셈의 몫과 나머지로 $\operatorname{idx}(t, j, a)$에서 $\iota(a)$와 $j + Wt$가, 다시 $j$와 $t$가 정해진다. 곧 $\operatorname{idx}$는 단사이고, 그 값은 $1$부터 $D(T+1)W$까지의 정수 전부이다.

**(3)** *만족하면 계산표이다.* $v$가 $C_x$를 만족한다고 하자. (가)와 (나)에 의해 $0 \le t \le T$, $0 \le j < W$마다 $v(p_{\operatorname{idx}(t, j, a)}) = 1$인 $a \in \Delta$가 정확히 하나 있다. 이것을 $b_t(j)$로 쓰고, $j < 0$과 $j \ge W$에서는 $b_t(j) = e$로 정한다. 그러면 $\mathtt{+}[t, j, a]$를 만족하는 것은 $b_t(j) = a$라는 것이고, $\mathtt{-}[t, j, a]$를 만족하는 것은 $b_t(j) \ne a$라는 것이다.

(다)에 의해 $n + 2 \le j \le m$이면 $b_0(j)$는 $(\nu, 0)$이거나 $(\nu, 1)$이다. $m = n + 1 + p(n)$이므로, $1 \le i \le p(n)$에서 $b_0(n + 1 + i) = (\nu, y(i))$인 길이 $p(n)$의 단어 $y \in \{0, 1\}^*$가 하나로 정해진다. (다)의 나머지 절에 의해 $b_0$은 길이 $m$인 단어 $xcy$에 대한 CT (4)의 첫 줄이다.

$0 \le t < T$이고 $0 \le j < W$라 하자. $l = b_t(j - 1)$, $a = b_t(j)$, $r = b_t(j + 1)$로 둔다. $j = 0$이면 $l = e$이고 $j = W - 1$이면 $r = e$이므로 이 $l$, $a$, $r$에 대한 (라)의 절이 있다. 그 절의 음의 리터럴은 어느 것도 만족되지 않으므로 $v$는 $\mathtt{+}[t + 1, j, F(l, a, r)]$를 만족하고, $b_{t+1}(j) = F(l, a, r)$이다. 곧 $b_{t+1} = F_W(b_t)$이다. CT (5)에 의해 $b_t(j)$는 $xcy$에서 시작한 $M$의 계산표의 시각 $t$, 칸 $j$의 내용이다.

(마)에 의해 시각 $T$의 줄에 첫째 성분이 $q_+$인 칸이 있다. CT (6)의 (iii)에 의해 $M$은 $xcy$를 $T = P(m)$걸음 안에 수용하고, $|y| = p(n)$이므로 $R(x, y)$이다. 이로써 (i)의 한 방향을 보였다.

*계산표이면 만족한다.* $|y| = p(n)$이고 $R(x, y)$이며 $v$가 $xcy$의 계산표와 (i)의 뜻으로 맞는다고 하자. 시각 $t$, 칸 $j$의 내용을 $b_t(j)$로 쓰고 바깥은 $e$로 둔다. 앞에서처럼 $\mathtt{+}[t, j, a]$를 만족하는 것은 $b_t(j) = a$라는 것이다. 내용은 칸마다 정확히 하나이므로 (가)와 (나)가 만족된다. CT (4)에 의해 (다)가 만족된다. (라)의 절에서 음의 리터럴이 모두 만족되지 않으면 $l$, $a$, $r$는 실제의 내용 $b_t(j-1)$, $b_t(j)$, $b_t(j+1)$이고, CT (5)에 의해 $b_{t+1}(j) = F(l, a, r)$이므로 마지막 리터럴이 만족된다. $M$은 길이 $m$인 $xcy$를 $P(m) = T$걸음 안에 수용하므로 CT (6)의 (iii)에 의해 (마)가 만족된다.

(ii) $y(i) = 1$인 것은 시각 $0$, 칸 $n + 1 + i$의 내용이 $(\nu, 1)$이라는 것이다. (i)에 의해 이것은 $v(p_{\operatorname{idx}(0, n+1+i, (\nu, 1))}) = 1$과 같다.

(iii) 번호 $1, \dots, D(T+1)W$는 모두 $\operatorname{idx}(t, j, a)$의 꼴이므로, (i)에 의해 그 번호에서의 $v$의 값은 $y$에서 정해진다. $y$는 (ii)에 의해 $v$에서 정해지고, $R(x, y)$인 길이 $p(n)$의 $y$마다 그런 $v$가 있다.

**(2)** (라)와 (마)를 포함해 모든 절의 번호는 $\operatorname{idx}$의 값이고, (가)에 그 값이 모두 나오므로 $m(C_x) = D(T+1)W$이다. (3)의 (i)에 의해 $C_x$가 만족가능한 것은 정확히 $|y| = p(n)$이고 $R(x, y)$인 $y$가 있을 때, 곧 $x \in L$일 때이다. 남은 것은 $f \in \mathsf{FP}$이다. 상수, 합성, 경우 나누기, 이어 붙이기는 PF (6)의 (i)–(iii)과 CL (1)–(4)에 의하며 다시 적지 않는다. 길이의 견주기는 BF (4)의 (i)이다.

*길이.* $x$에서 $1^{p(n)}$을 값으로 하는 함수는 BF (2)의 (iv)에 의해 $\mathsf{FP}$의 원소이다. BF (2)의 (i)과 (iv)를 다시 쓰면 $1^m$, $1^T$, $1^W$을 값으로 하는 함수도 그렇다.

*리터럴의 부호.* $a \in \Delta$를 정하자. $\iota(a)$와 $D$는 정해진 수이므로 $(1^t, 1^j, x)$에서 $1^{\operatorname{idx}(t, j, a)}$을 값으로 하는 함수는 BF (2)의 (i), (ii)에 의해 $\mathsf{FP}$의 원소이다. $1^{t+1}$, $1^{j+1}$과 $j \ge 1$일 때의 $1^{j-1}$은 BF (1)의 (ii)와 이어 붙이기로 얻으므로, $\mathtt{+}[t, j, a]$의 부호와 $\mathtt{-}$인 것, 그리고 $t$를 $t + 1$로, $j$를 $j \pm 1$로 바꾼 것의 부호도 $(1^t, 1^j, x)$에서 $\mathsf{FP}$의 원소인 함수로 얻는다.

*(가), (나), (라).* $t$와 $j$를 정했을 때의 절들은 개수가 $x$, $t$, $j$에 달려 있지 않은 유한 개의 리터럴의 부호와 글자 $\mathtt{,}$, $\mathtt{;}$를 정해진 차례로 이은 것이다. (라)에서는 $j = 0$, $j = W - 1$, 나머지의 세 경우로 나눈다. $F(l, a, r)$는 $l$, $a$, $r$마다 정해진 $\Delta$의 원소이다. 따라서 $t$와 $j$에 대한 절들의 부호를 이은 단어는 $(1^t, 1^j, x)$에서 $\mathsf{FP}$의 원소인 함수의 값이다. LO (2)의 (ii)를 $w$에 $1^{T+1}$((라)에서는 $1^T$)을, $e$에 값이 늘 $1^W$인 함수를 넣어 쓰면, 이 단어들을 $t$와 $j$의 차례로 이은 단어를 얻는다.

*(다).* $j$에 대한 절은 $j$를 $0$, $n$, $n + 1$, $m$과 견주어 다섯 경우로 나눈다. $1 \le j \le n$일 때는 $\operatorname{at}(x, 1^j)$가 $A$의 어느 글자 $b$인지에 따라 다시 유한 개의 경우로 나누면 $\mathtt{+}[0, j, (\nu, b)]$의 부호를 얻는다. $\operatorname{at}$은 BF (3)의 (ii)의 것이다. LO (2)의 (i)을 $w$에 $1^W$을 넣어 쓴다.

*(마).* $j$마다 $\Gamma$의 원소 $g$ 전부에 대한 리터럴의 부호를 $\mathtt{,}$로 끝맺어 잇고, LO (2)의 (i)으로 $j < W$에 대하여 모은 다음 $\mathtt{;}$를 붙인다.

다섯 단어를 이은 것이 $\langle C_x \rangle$이므로 $f \in \mathsf{FP}$이다.

**정리의 증명.** CF (4)의 (iii)에 의해 $\mathrm{SAT} \in \mathsf{NP}$이다. $L \in \mathsf{NP}$이고 $A$가 $L \subseteq A^*$인 입력 알파벳이라 하자. (1)에 의해 검증 자료가 있고, (2)에 의해 $A$ 위의 언어 $L$은 $U$ 위의 언어 $\mathrm{SAT}$로 다항 시간에 환원된다. 그러므로 $\mathrm{SAT}$는 NP 완전이다.

**(4)** $1 \le i \le p(n)$이고 $k = \operatorname{idx}(0, n + 1 + i, (\nu, 1))$이라 하자. $v_g(p_k) = 1$인 것은 정확히 $\operatorname{at}(g, 1^k) = 1$일 때이고, $k > |g|$이면 두 쪽이 모두 거짓이다. $1^k$은 앞에서처럼 $(1^{i-1}, x)$에서 $\mathsf{FP}$의 원소인 함수로 얻는다. 그러므로 $i$번째 글자는 BF (3)의 (ii)와 경우 나누기로 얻고, LO (2)의 (i)을 $w$에 $1^{p(n)}$을 넣어 쓰면 $\operatorname{cert} \in \mathsf{FP}$이다. $v_g$가 $C_x$를 만족하면 (3)의 (ii)에 의해 $\operatorname{cert}(x, g)$는 (3)의 (i)의 $y$이므로 $R(x, \operatorname{cert}(x, g))$이다.

**(5)** $\mathrm{SAT}$가 NP 완전이므로 NC (3)의 (ii)와 (iii)이다.
:::

## 예시와 반례

:::example[작은 검증 자료 하나]
$A = \{1\}$이고 $R(x, y)$가 "$y$의 마지막 글자가 $1$이다"라 합시다. $p(n) = n + 1$이면 늘 알맞은 $y$가 있으므로 $L = \{1\}^*$입니다. $c = 2$로 두고, 글자 $\#$은 정수 $2$입니다. $M$은 [[computation-tableau|계산표와 국소 규칙]]의 예의 기계에 자료 글자 $\#$을 더하고, $\#$을 $0$과 똑같이 다루게 한 것입니다. 이 기계는 길이 $k$인 입력을 $k + 3$걸음 안에 수용하거나 거부하므로 $P(k) = 3k + 3$으로 두면 됩니다. $|y| = p(|x|) \ge 1$이면 $xcy$의 마지막 글자가 $y$의 마지막 글자이므로, $M$이 $xcy$를 수용하는 것은 정확히 $R(x, y)$일 때입니다.

$x = \varepsilon$이면 $n = 0$, $p(0) = 1$, $m = 2$, $T = 9$, $W = 12$입니다. $\Gamma$의 원소가 $5$개, 상태가 $4$개이므로 $D = 25$이고 변수는 $25 \cdot 10 \cdot 12 = 3000$개입니다. 절의 개수는 차례로 $120$, $36000$, $12$, $1417500$, $1$입니다. 입력이 빈 단어인데도 절이 백만 개를 넘습니다. 개수는 크지만 $x$가 길어질 때 다항식으로만 늘어납니다.

첫 줄의 절은 칸 $0$이 $(1, {\blacktriangleright})$, 칸 $1$이 $(\nu, \#)$, 칸 $2$가 $(\nu, 0)$이거나 $(\nu, 1)$, 나머지가 $(\nu, \square)$라고 합니다. 만족하는 할당에서 칸 $2$는 $(\nu, 1)$이어야 하고, 이때 읽는 증명서는 $y = 1$입니다.
:::

:::example[걸음의 절 하나]
앞의 예에서 $t = 0$, $j = 1$이고 $l = (1, {\blacktriangleright})$, $a = (\nu, \#)$, $r = (\nu, 0)$인 절을 봅시다. $\delta(1, {\blacktriangleright}) = (1, {\blacktriangleright}, 1)$이므로 $F(l, a, r) = (1, \#)$이고, 절은 다음과 같습니다.
$$
\begin{aligned}
&\mathtt{-}[0, 0, (1, {\blacktriangleright})],\ \mathtt{-}[0, 1, (\nu, \#)], \\
&\mathtt{-}[0, 2, (\nu, 0)],\ \mathtt{+}[1, 1, (1, \#)]
\end{aligned}
$$
칸 $2$에 $1$을 적은 할당은 셋째 리터럴을 만족하므로 이 절은 저절로 지켜집니다. 그때 일하는 것은 $r = (\nu, 1)$인 절입니다. 이렇게 (라)의 절은 대부분 한가하고, 칸마다 하나씩만 다음 칸을 정합니다.
:::

:::counterexample[(나)를 뺀 경우]
"한 칸의 내용은 하나뿐이다"를 빼면 모든 변수를 참으로 둔 할당이 나머지 절을 모두 만족합니다. (가), (다), (라), (마)의 절에는 모두 양의 리터럴이 있기 때문입니다. 그러면 $x \notin L$이어도 만족가능해서 환원이 되지 않습니다.
:::

:::counterexample[(라)나 (마)를 뺀 경우]
(라)를 빼면 줄과 줄 사이에 아무 관계가 없습니다. $T \ge 1$이므로 첫 줄은 (다)대로, 마지막 줄은 아무 칸에나 $(q_+, \square)$를 적고 나머지 칸은 $e$로 채운 할당이 만족합니다. (마)를 빼면 아무 $y$나 적고 $M$을 돌린 계산표가 만족합니다. 두 경우 모두 $L$과 상관없이 늘 만족가능합니다.
:::

## 확인 질문

:::check[L 이 공집합이면 C_x 는 어떤 CNF 일까요?]
모든 $x$에서 만족가능하지 않은 CNF입니다. $R(x, y)$인 길이 $p(|x|)$의 $y$가 없으므로 (3)의 (i)에 의해 만족하는 할당이 없습니다. (라)와 (마)를 포함한 절은 그대로 적히고, $f$는 $L$이 공집합인지 알 필요가 없습니다.
:::

:::check[f 를 계산하는 기계는 M 을 돌려 볼까요?]
아닙니다. $f$는 전이함수 $\delta$에서 미리 만들어 둔 유한한 표 $F$를 절로 옮겨 적기만 합니다. $y$를 모르므로 돌려 볼 입력도 없습니다. $y$를 모두 대입해 보려면 $2^{p(n)}$가지를 해야 합니다.
:::

:::check[x 의 증명서 가운데 길이가 p(n)인 것이 3 개이면 C_x 를 만족하는 할당은 몇 개일까요?]
$1$부터 $m(C_x)$까지의 번호에서만 보면 (3)의 (iii)에 의해 $3$개입니다. 할당은 모든 $p_i$에 값을 주는 함수이므로, 나오지 않는 번호의 값까지 따지면 끝없이 많습니다.
:::
