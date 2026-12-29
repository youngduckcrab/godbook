---
title: TQBF 의 PSPACE 완전성
title_en: PSPACE-Completeness of TQBF
aliases: [TQBF 는 PSPACE 완전, PSPACE 완전, PSPACE 어려움, 다항 공간 완전 문제, PSPACE-complete problem, TQBF is PSPACE-complete]
kind: theorem
field: computer-science
msc: ["68Q15", "03B05"]
level: undergrad
summary: 한정 기호가 붙은 명제 논리식이 참인지 묻는 문제가 다항 공간의 문제 가운데 가장 어렵다. 풀 때는 변수의 값을 하나씩 정하며 재귀로 값을 구한다. 환원할 때는 긴 계산을 한가운데에서 둘로 나누고, 두 절반을 "모든" 하나로 묶어 식이 두 배로 늘지 않게 한다.
requires: [quantified-boolean-formula, space-complexity-classes, iteration-in-bounded-space, computation-tableau, single-tape-simulation, time-and-space-of-a-turing-machine, turing-machine, np-complete-language, polynomial-time-reduction, class-np, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, satisfiability-of-propositional-formulas, propositional-formula, truth-assignment, cnf-formula, formal-language, prime-power-divisors, mathematical-induction]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Space/TQBF.lean:70 (TQBF_pspaceHard), 87 (TQBF_pspaceComplete); Complexity/Computability/Complexity/Classes/Space/TQBF/Formula.lean:241 (halves), 248 (midpoint), 256 (eval_midpoint), 339 (savitchFormula); Complexity/Computability/Complexity/Classes/Space/TQBF/Membership.lean:421 (TQBF_mem_PSPACE)"
    checked: original
    note: "형식적 증명. 가운데 점의 식은 두 절반 가운데 하나이면 아래층의 식이 성립한다는 꼴로 이 항목과 같다. 출처의 식은 한정 기호가 안쪽에 나오고, 맨 아래층은 한 걸음을 검사하는 기계의 계산표에서 만든다. 이 항목은 한정 기호를 모두 앞에 두고, 맨 아래층을 국소 규칙에서 바로 적는다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:1840–1842 (PSPACE 어려움의 진술)"
    checked: original
    note: "출처는 어려움을 증명 없이 진술한다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:29448–29450 (thm:tqbf@c14), 29457–29496 (다항 공간에 속함), 29498–29586 (어려움), 29588–29627, 29629–29664 (풀이 예), 29744–29747, 29766–29770, 29772–29776, 29778–29782, 29799–29803 (연습문제)"
    checked: original
    note: "출처도 변수의 값을 하나씩 정하는 재귀로 속함을 보이고, 가운데 배치를 두고 두 절반을 모든 하나로 묶는 식으로 어려움을 보인다. 출처의 블록은 배치를 적고 수용하는 배치를 하나로 만든다. 이 항목은 배치가 아닌 0 과 1 의 단어까지 포함해 모든 단어에서 한 걸음의 함수를 정하고, 수용은 줄에 수용 상태의 칸이 있는지로 본다. 식의 부호를 만드는 번호는 이 항목에서 적었다. 예시 '재귀로 값을 구하기'는 재귀를 따라가는 출처의 풀이 예, 연습문제와 같은 발상이고 식이 다르다. 반례 '두 절반을 따로 적으면 식이 너무 길다'는 출처의 증명 가운데의 설명과 연습문제와 같은 내용이고, 예시 '층을 하나 더할 때 늘어나는 것'은 두 식의 길이를 견주는 출처의 풀이 예와 같은 발상이다. 확인 질문 'SAT 처럼 있다만 쓰는 식으로는 왜 안 됩니까?'의 물음은 출처의 연습문제에도 있는데, 출처는 식의 길이를 묻고 이 항목은 NP 와의 관계로 답한다. (7)의 앞쪽은 출처의 참·거짓 연습문제 (b)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
QBF, 앞머리와 본체, $\Psi(g)$, 참, 부호, 알파벳 $G_{\mathrm{Q}}$, $\mathrm{TQBF} \subseteq G_{\mathrm{Q}}^*$는 [[quantified-boolean-formula|한정 기호가 붙은 명제 논리식]]의 것이고, $\mathsf{PSPACE}$는 [[space-complexity-classes|공간 복잡도 모임]], $\mathcal{C}$ 어려움과 $\mathcal{C}$ 완전은 [[np-complete-language|NP 완전 언어]], 환원과 $\{0, 1\}$로 옮기는 준동형은 [[polynomial-time-reduction|다항 시간 환원]]의 것이다. $\mathcal{C} = \mathsf{PSPACE}$일 때 **PSPACE 어려움**(PSPACE-hard), **PSPACE 완전**(PSPACE-complete)이라 한다. $\Delta$, $\nu$, $e = (\nu, \square)$, 국소 규칙 $F$, 폭 $W$인 줄, $F_W$, $\operatorname{line}_W$는 [[computation-tableau|계산표와 국소 규칙]]의 것이다. 논리식, $\top$, $\leftrightarrow$는 [[propositional-formula|명제 논리식]], $v \models A$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]], $v_g$는 [[cnf-formula|논리곱 표준형과 그 부호]], 논리식의 부호는 [[satisfiability-of-propositional-formulas|명제 논리식의 만족가능성]]의 것이다. 처음 배치 $I_M$과 자료 글자는 [[turing-machine|튜링 기계]], 수, 수용, 쓴 칸의 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$와 $\mathsf{coNP}$는 [[class-np|증명서와 NP]], 단어는 [[formal-language|언어와 언어의 연산]]의 것이다.

**정리.** $G_{\mathrm{Q}}$ 위의 언어 $\mathrm{TQBF}$는 PSPACE 완전이다.

환원하는 식은 다음과 같이 만든다. $M = (1, \Gamma, Q, q_0, \{q_+, q_-\}, \delta)$는 $q_+$를 수용 상태, $q_-$를 거부 상태로 하는, 테이프가 하나인 튜링 기계이다. $x$는 $M$의 자료 글자의 단어, $n = |x|$이고, $W > n$과 $r \ge 0$은 수이다. $D = |\Delta|$, $N = DW$로 두고 전단사 $\iota : \Delta \to \{0, 1, \dots, D - 1\}$을 하나 정한다.

**칸을 적는 비트.** 길이가 $N$인 $\{0, 1\}$ 위의 단어 $h$와 $0 \le j < W$, $a \in \Delta$에 대하여 $h$의 $Dj + \iota(a) + 1$번째 글자를 $h[j, a]$로 쓴다. $j = -1$과 $j = W$에서는 $a = e$이면 $h[j, a] = 1$, 아니면 $0$으로 정한다. 폭 $W$인 줄 $\rho$를 적은 단어 $[\rho] \in \{0, 1\}^N$은 $\rho(j) = a$이면 $[\rho][j, a] = 1$, 아니면 $0$인 단어이다.

**블록.** 변수를 번호 순서대로 $N$개씩 끊는다. **블록** $\beta \ge 0$은 $p_{\beta N + 1}, \dots, p_{\beta N + N}$이다. 이름과 한정 기호는 다음과 같다.

| 블록 | 번호 $\beta$ | 범위 | 한정 기호 |
|---|---|---|---|
| $X_i$ | $3(r - i)$ | $0 \le i \le r$ | $i = r$이면 $\exists$, 아니면 $\forall$ |
| $Y_i$ | $3(r - i) + 1$ | $0 \le i \le r$ | $i = r$이면 $\exists$, 아니면 $\forall$ |
| $U_i$ | $3(r - i) + 2$ | $1 \le i \le r$ | $\exists$ |

블록은 모두 $3r + 2$개이고 변수는 $m = (3r + 2)N$개이다. 앞머리 $\mathbf{Q}$의 부호는 $\dot{\exists}^{2N} (\dot{\exists}^{N} \dot{\forall}^{2N})^r$이다.

**식의 부품.** 논리식의 열 $A_1, \dots, A_k$($k \ge 0$)에 대하여 $\bigwedge(A_1, \dots, A_k)$는 $(A_1 \land (A_2 \land \cdots (A_k \land \top) \cdots))$, $\bigvee(A_1, \dots, A_k)$는 $(A_1 \lor (A_2 \lor \cdots (A_k \lor \bot) \cdots))$이다. $k = 0$이면 $\top$과 $\bot$이다. 아래 첨자로 적은 범위는 $j$, $\iota(a)$의 순서로 작은 것부터 늘어놓고, 다른 유한한 범위는 순서를 하나 정해 둔다. 블록 $\beta$, $\beta'$과 $a \in \Delta$에 대하여
$$
\begin{aligned}
&[\beta; j, a] = p_{\beta N + Dj + \iota(a) + 1} \\
&\qquad (0 \le j < W), \\
&\operatorname{Eq}(\beta, \beta') = \\
&\quad \bigwedge_{1 \le u \le N} (p_{\beta N + u} \leftrightarrow p_{\beta' N + u})
\end{aligned}
$$
로 두고, $j = -1$과 $j = W$에서 $[\beta; j, a]$는 $a = e$이면 $\top$, 아니면 $\bot$으로 정한다. $a \in \Delta$마다 $R_a = \{(b_1, b_2, b_3) \in \Delta^3 : F(b_1, b_2, b_3) = a\}$이고
$$
\begin{aligned}
T_{j,a} = \bigvee_{(b_1, b_2, b_3) \in R_a} \bigl(&([X_0; j-1, b_1] \\
&\land [X_0; j, b_2]) \\
&\land [X_0; j+1, b_3]\bigr)
\end{aligned}
$$
이다. 층의 식 $G_0, \dots, G_r$를 다음으로 정한다.
$$
\begin{aligned}
G_0 &= \Bigl(\operatorname{Eq}(X_0, Y_0) \\
&\quad \lor \bigwedge_{j < W,\, a \in \Delta} \bigl([Y_0; j, a] \leftrightarrow T_{j,a}\bigr)\Bigr), \\
E_i &= \bigl((\operatorname{Eq}(X_{i-1}, X_i) \land \operatorname{Eq}(Y_{i-1}, U_i)) \\
&\quad \lor (\operatorname{Eq}(X_{i-1}, U_i) \land \operatorname{Eq}(Y_{i-1}, Y_i))\bigr), \\
G_i &= (E_i \to G_{i-1}) \quad (1 \le i \le r)
\end{aligned}
$$

**전체의 식.** $\rho_x$를 $M$의 처음 배치의 줄 $\operatorname{line}_W(I_M(x))$라 하자. $\lambda_{j,a}$는 $\rho_x(j) = a$이면 $[X_r; j, a]$, 아니면 $\neg [X_r; j, a]$이고
$$
\begin{aligned}
I_x &= \bigwedge_{j < W,\, a \in \Delta} \lambda_{j,a}, \\
J &= \bigvee_{j < W,\, g \in \Gamma} [Y_r; j, (q_+, g)], \\
\Psi_x &= \bigl(\mathbf{Q},\ (I_x \land (J \land G_r))\bigr)
\end{aligned}
$$
로 둔다. $\Psi_x$는 $M$, $W$, $r$에도 달려 있다.

다음이 성립한다.

1. (다항 공간에 속한다) $\mathrm{TQBF} \in \mathsf{PSPACE}$이다.
2. (한 걸음의 함수) $h \in \{0, 1\}^N$에 대하여, $0 \le j < W$, $a \in \Delta$에서
   $$
   \begin{gathered}
   h[j-1, b_1] = h[j, b_2] \\
   = h[j+1, b_3] = 1
   \end{gathered}
   $$
   인 $(b_1, b_2, b_3) \in R_a$가 있으면 $h'[j, a] = 1$, 없으면 $0$인 단어 $h' \in \{0, 1\}^N$을 $\widehat{F}(h)$로 쓴다. 폭 $W$인 모든 줄 $\rho$에서 $\widehat{F}([\rho]) = [F_W(\rho)]$이다.
3. (층의 뜻) $0 \le i \le r$이고 $g \in \{0, 1\}^*$의 길이가 $(3(r - i) + 2)N$이라 하자. 곧 $g$는 블록 $Y_i$까지의 값을 정한다. $g$의 끝의 $2N$글자를 $h h'$($|h| = |h'| = N$)으로 쓰면, QBF $(\mathbf{Q}, G_i)$의 $g$에서의 값이 $1$인 것은 정확히
   $$
   \widehat{F}^t(h) = h',\quad 0 \le t \le 2^i
   $$
   인 수 $t$가 있을 때이다. 여기서 $\widehat{F}^t$는 $\widehat{F}$를 $t$번 되풀이한 함수이고 $\widehat{F}^0(h) = h$이다. $h$와 $h'$은 줄을 적은 단어가 아니어도 된다.
4. (전체의 뜻) $M$이 $x$에서 멈추고, 멈출 때까지 쓴 칸의 수가 $W$ 이하이며, 멈춘 시각이 $2^r$ 이하라 하자. 그러면 $\Psi_x$가 참인 것은 정확히 $M$이 $x$를 수용할 때이다.
5. (환원) $L \in \mathsf{PSPACE}$이고 $L \subseteq A^*$이면, 테이프가 하나인 기계 $M$과 수 $C, d \ge 1$이 있어, $P(n) = Cn^d + C$, $W = r = P(|x|)$로 둘 때 $x \in A^*$에서 값이 $\langle \Psi_x \rangle$인 함수는 $\mathsf{FP}$의 원소이고 $A$ 위의 언어 $L$을 $\mathrm{TQBF}$로 다항 시간에 환원한다.
6. (완전성) $\mathrm{TQBF}$와 그 여집합 $G_{\mathrm{Q}}^* - \mathrm{TQBF}$는 $G_{\mathrm{Q}}$ 위의 언어로서 PSPACE 완전이다. $\varphi : G_{\mathrm{Q}}^* \to \{0, 1\}^*$가 [[polynomial-time-reduction|다항 시간 환원]]의 (6)의 준동형이면 $\varphi(\mathrm{TQBF}) \subseteq \{0, 1\}^*$도 PSPACE 완전이다. 또 $\mathrm{TQBF}$는 NP 어려움이고 coNP 어려움이다.
7. (큰 물음과의 관계) $\mathrm{TQBF} \in \mathsf{P}$인 것은 정확히 $\mathsf{P} = \mathsf{PSPACE}$일 때이고, $\mathrm{TQBF} \in \mathsf{NP}$인 것은 정확히 $\mathsf{NP} = \mathsf{PSPACE}$일 때이다.
:::

:::english
QBFs, prefixes and matrices, $\Psi(g)$, truth, codes, the alphabet $G_{\mathrm{Q}}$ and $\mathrm{TQBF} \subseteq G_{\mathrm{Q}}^*$ are as in "Quantified Boolean Formulas"; $\mathsf{PSPACE}$ is as in "Space Complexity Classes"; $\mathcal{C}$-hardness and $\mathcal{C}$-completeness are as in "NP-Complete Languages"; reductions and the homomorphisms to $\{0, 1\}$ are as in "Polynomial-Time Reduction". For $\mathcal{C} = \mathsf{PSPACE}$ we say **PSPACE-hard** and **PSPACE-complete**. $\Delta$, $\nu$, $e = (\nu, \square)$, the local rule $F$, rows of width $W$, $F_W$ and $\operatorname{line}_W$ are as in "Computation Tableaux and the Local Rule". Formulas, $\top$ and $\leftrightarrow$ are as in "Propositional Formula", $v \models A$ is as in "Truth Assignment and the Truth Value of a Formula", $v_g$ is as in "Conjunctive Normal Forms and Their Codes", and codes of formulas are as in "The Satisfiability Problem for Propositional Formulas". The initial configuration $I_M$ and data letters are as in "Turing Machine"; numbers, acceptance and the number of cells used are as in "Time and Space of a Turing Machine"; $\mathsf{FP}$ and $\mathsf{P}$ are as in "Polynomial-Time Functions and the Class P"; $\mathsf{NP}$ and $\mathsf{coNP}$ are as in "Certificates and the Class NP"; words are as in "Languages and Operations on Languages".

**Theorem.** The language $\mathrm{TQBF}$ over $G_{\mathrm{Q}}$ is PSPACE-complete.

The formula used in the reduction is built as follows. Let $M = (1, \Gamma, Q, q_0, \{q_+, q_-\}, \delta)$ be a Turing machine with one tape, with accepting state $q_+$ and rejecting state $q_-$. Let $x$ be a word of data letters of $M$, let $n = |x|$, and let $W > n$ and $r \ge 0$ be numbers. Put $D = |\Delta|$ and $N = DW$, and fix a bijection $\iota : \Delta \to \{0, 1, \dots, D - 1\}$.

**Bits describing cells.** For a word $h$ of length $N$ over $\{0, 1\}$, $0 \le j < W$ and $a \in \Delta$, write $h[j, a]$ for the letter of $h$ at position $Dj + \iota(a) + 1$. For $j = -1$ and $j = W$ put $h[j, a] = 1$ if $a = e$ and $0$ otherwise. For a row $\rho$ of width $W$, the word $[\rho] \in \{0, 1\}^N$ describing it has $[\rho][j, a] = 1$ if $\rho(j) = a$ and $0$ otherwise.

**Blocks.** We cut the variables, in the order of their indices, into pieces of $N$. **Block** $\beta \ge 0$ is $p_{\beta N + 1}, \dots, p_{\beta N + N}$. The names and quantifiers are as follows.

| Block | Number $\beta$ | Range | Quantifier |
|---|---|---|---|
| $X_i$ | $3(r - i)$ | $0 \le i \le r$ | $\exists$ if $i = r$, otherwise $\forall$ |
| $Y_i$ | $3(r - i) + 1$ | $0 \le i \le r$ | $\exists$ if $i = r$, otherwise $\forall$ |
| $U_i$ | $3(r - i) + 2$ | $1 \le i \le r$ | $\exists$ |

There are $3r + 2$ blocks and $m = (3r + 2)N$ variables. The code of the prefix $\mathbf{Q}$ is $\dot{\exists}^{2N} (\dot{\exists}^{N} \dot{\forall}^{2N})^r$.

**Parts of the formula.** For a sequence of formulas $A_1, \dots, A_k$ ($k \ge 0$), $\bigwedge(A_1, \dots, A_k)$ is $(A_1 \land (A_2 \land \cdots (A_k \land \top) \cdots))$ and $\bigvee(A_1, \dots, A_k)$ is $(A_1 \lor (A_2 \lor \cdots (A_k \lor \bot) \cdots))$. For $k = 0$ they are $\top$ and $\bot$. Ranges written as subscripts are listed in increasing order, first by $j$ and then by $\iota(a)$; for other finite ranges we fix some order. For blocks $\beta$, $\beta'$ and $a \in \Delta$ put
$$
\begin{aligned}
&[\beta; j, a] = p_{\beta N + Dj + \iota(a) + 1} \\
&\qquad (0 \le j < W), \\
&\operatorname{Eq}(\beta, \beta') = \\
&\quad \bigwedge_{1 \le u \le N} (p_{\beta N + u} \leftrightarrow p_{\beta' N + u}) ,
\end{aligned}
$$
and for $j = -1$ and $j = W$ let $[\beta; j, a]$ be $\top$ if $a = e$ and $\bot$ otherwise. For each $a \in \Delta$ let $R_a = \{(b_1, b_2, b_3) \in \Delta^3 : F(b_1, b_2, b_3) = a\}$ and
$$
\begin{aligned}
T_{j,a} = \bigvee_{(b_1, b_2, b_3) \in R_a} \bigl(&([X_0; j-1, b_1] \\
&\land [X_0; j, b_2]) \\
&\land [X_0; j+1, b_3]\bigr) .
\end{aligned}
$$
The formulas $G_0, \dots, G_r$ of the levels are defined by
$$
\begin{aligned}
G_0 &= \Bigl(\operatorname{Eq}(X_0, Y_0) \\
&\quad \lor \bigwedge_{j < W,\, a \in \Delta} \bigl([Y_0; j, a] \leftrightarrow T_{j,a}\bigr)\Bigr), \\
E_i &= \bigl((\operatorname{Eq}(X_{i-1}, X_i) \land \operatorname{Eq}(Y_{i-1}, U_i)) \\
&\quad \lor (\operatorname{Eq}(X_{i-1}, U_i) \land \operatorname{Eq}(Y_{i-1}, Y_i))\bigr), \\
G_i &= (E_i \to G_{i-1}) \quad (1 \le i \le r) .
\end{aligned}
$$

**The whole formula.** Let $\rho_x$ be the row $\operatorname{line}_W(I_M(x))$ of the initial configuration of $M$. Let $\lambda_{j,a}$ be $[X_r; j, a]$ if $\rho_x(j) = a$ and $\neg [X_r; j, a]$ otherwise, and put
$$
\begin{aligned}
I_x &= \bigwedge_{j < W,\, a \in \Delta} \lambda_{j,a}, \\
J &= \bigvee_{j < W,\, g \in \Gamma} [Y_r; j, (q_+, g)], \\
\Psi_x &= \bigl(\mathbf{Q},\ (I_x \land (J \land G_r))\bigr) .
\end{aligned}
$$
$\Psi_x$ also depends on $M$, $W$ and $r$.

The following hold.

1. (Membership in polynomial space) $\mathrm{TQBF} \in \mathsf{PSPACE}$.
2. (The function of one step) For $h \in \{0, 1\}^N$, write $\widehat{F}(h)$ for the word $h' \in \{0, 1\}^N$ such that, for $0 \le j < W$ and $a \in \Delta$, $h'[j, a] = 1$ if there is $(b_1, b_2, b_3) \in R_a$ with
   $$
   \begin{gathered}
   h[j-1, b_1] = h[j, b_2] \\
   = h[j+1, b_3] = 1 ,
   \end{gathered}
   $$
   and $h'[j, a] = 0$ otherwise. For every row $\rho$ of width $W$ we have $\widehat{F}([\rho]) = [F_W(\rho)]$.
3. (Meaning of the levels) Let $0 \le i \le r$ and let $g \in \{0, 1\}^*$ have length $(3(r - i) + 2)N$; that is, $g$ fixes the values up to the block $Y_i$. Write the last $2N$ letters of $g$ as $h h'$ with $|h| = |h'| = N$. Then the value of the QBF $(\mathbf{Q}, G_i)$ at $g$ is $1$ if and only if there is a number $t$ with
   $$
   \widehat{F}^t(h) = h',\quad 0 \le t \le 2^i .
   $$
   Here $\widehat{F}^t$ is the $t$-fold iterate of $\widehat{F}$ and $\widehat{F}^0(h) = h$. The words $h$ and $h'$ need not describe rows.
4. (Meaning of the whole) Suppose that $M$ halts on $x$, that the number of cells used until it halts is at most $W$, and that the halting time is at most $2^r$. Then $\Psi_x$ is true if and only if $M$ accepts $x$.
5. (Reduction) If $L \in \mathsf{PSPACE}$ and $L \subseteq A^*$, then there are a machine $M$ with one tape and numbers $C, d \ge 1$ such that, with $P(n) = Cn^d + C$ and $W = r = P(|x|)$, the function whose value at $x \in A^*$ is $\langle \Psi_x \rangle$ is an element of $\mathsf{FP}$ and reduces the language $L$ over $A$ to $\mathrm{TQBF}$ in polynomial time.
6. (Completeness) $\mathrm{TQBF}$ and its complement $G_{\mathrm{Q}}^* - \mathrm{TQBF}$, as languages over $G_{\mathrm{Q}}$, are PSPACE-complete. If $\varphi : G_{\mathrm{Q}}^* \to \{0, 1\}^*$ is a homomorphism as in (6) of "Polynomial-Time Reduction", then $\varphi(\mathrm{TQBF}) \subseteq \{0, 1\}^*$ is also PSPACE-complete. Moreover $\mathrm{TQBF}$ is NP-hard and coNP-hard.
7. (Relation to the big questions) $\mathrm{TQBF} \in \mathsf{P}$ if and only if $\mathsf{P} = \mathsf{PSPACE}$, and $\mathrm{TQBF} \in \mathsf{NP}$ if and only if $\mathsf{NP} = \mathsf{PSPACE}$.
:::

## 직관

아주 긴 여행을 했다는 주장을 짧은 글로 적어야 한다고 합시다. 걸음이 $2^r$개라 하루하루를 모두 적을 수는 없습니다. 대신 이렇게 적습니다. "중간 지점 하나를 대겠다. 앞 절반이든 뒤 절반이든 당신이 하나를 고르면, 그 절반에 대해 같은 방식으로 답하겠다." 의심하는 사람이 절반을 고르기를 $r$번 하면 한 걸음이 남고, 한 걸음은 바로 확인할 수 있습니다.

이 문답이 그대로 한정 기호가 됩니다. 중간 지점을 대는 것이 $\exists$이고, 절반을 고르는 것이 $\forall$입니다. 식에서는 고르는 일을 두 블록 $X_{i-1}$, $Y_{i-1}$로 합니다. "두 블록이 앞 절반의 두 끝이거나 뒤 절반의 두 끝이면, 그 사이를 $2^{i-1}$걸음 안에 갈 수 있다"고 적으면, 아래층의 식은 한 번만 나옵니다. $E_i$가 "앞 절반이거나 뒤 절반이다"이고 $G_i$가 그 "이면"입니다.

두 절반을 각각 적었다면 어땠을까요? 층마다 식이 두 배가 되어 $2^r$배로 늘어납니다. "모든" 하나로 묶으면 층마다 일정한 길이만 더해집니다. 걸음의 수는 $2$의 거듭제곱으로 커지는데 식은 층의 수 $r$에 비례해 길어집니다.

블록에는 어떤 $0$과 $1$이든 들어올 수 있습니다. 한 칸에 표시가 둘 있거나 하나도 없어서 어느 줄도 적지 않은 단어도 들어옵니다. 그런 단어를 따로 막는 대신, 한 걸음을 모든 단어에서 정해진 함수 $\widehat{F}$로 넓혔습니다. 그러면 층의 뜻 (3)은 줄인지 아닌지를 묻지 않고 성립합니다. 진짜 줄에서 출발하면 (2)에 의해 줄만 나옵니다. 출발점은 $I_x$가 처음 배치의 줄로 못박습니다.

푸는 쪽은 간단합니다. 변수의 값을 $0$과 $1$로 하나씩 넣어 보며 재귀로 값을 구합니다. 기억할 것은 지금까지 정한 값뿐이고, 시간은 많이 들지만 메모지는 적게 듭니다.

## 증명

:::idea
속함은 변수의 값을 하나씩 정하는 재귀이다. 어려움은 다항 공간의 계산이 $2^r$걸음 안에 끝난다는 것에서 시작한다. "$2^i$걸음 안에 간다"를 가운데 단어 하나와, 두 절반을 묶는 "모든"으로 "$2^{i-1}$걸음 안에 간다"로 바꾼다.
:::

:::hint
$i$에 대한 귀납법으로 층의 뜻을 보인다. $E_i$에는 이미 값이 정해진 변수만 나오므로 앞에 걸린 식의 성질을 쓸 수 있다.
:::

:::hint
블록 $X_{i-1}$, $Y_{i-1}$의 값 가운데 $E_i$를 참으로 하는 것은 두 쌍뿐이다.
:::

:::hint
한 걸음의 식에서 "$\leftrightarrow$"를 쓰면, $X_0$의 값이 무엇이든 $Y_0$의 값이 하나로 정해진다.
:::

:::proof
[[quantified-boolean-formula|한정 기호가 붙은 명제 논리식]]의 번호는 "QB", [[space-complexity-classes|공간 복잡도 모임]]의 번호는 "SC", [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 번호는 "IT", [[computation-tableau|계산표와 국소 규칙]]의 번호는 "CT", [[single-tape-simulation|테이프 하나로 흉내 내기]]의 번호는 "ST", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[np-complete-language|NP 완전 언어]]의 번호는 "NC", [[satisfiability-of-propositional-formulas|명제 논리식의 만족가능성]]의 번호는 "FS", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록의 다항 시간 연산]]의 번호는 "LO"를 붙여 인용한다. $\mathsf{FP}$에서 합성, 경우 나누기, 논리 연산과 대입은 CL (1)–(4), 정해 둔 단어와 이어 붙이기는 PF (6)에 의한다. 다시 적지 않는다.

**(1)** IT (6)을 $A = G_{\mathrm{Q}}$, $B = \{0, 1\}$, $q = 2$로 쓴다. $x \in G_{\mathrm{Q}}^*$가 QBF $\Psi = (Q, A_0)$의 부호일 때 $m(x) = |\operatorname{quant}(x)|$로 쓴다. 이것은 $\Psi$의 한정 기호의 개수이다. $Z$를, $x$가 QBF의 부호이고 $|g| \le m(x)$, $c \in \{\varepsilon, 0, 1\}$인 $(x, (g, c))$ 전체의 집합이라 하자. $c$는 이미 정해진 답을 적는 자리이고, $\varepsilon$이면 아직 답이 없다. 다음으로 정한다.

- $c \ne \varepsilon$이면 $\kappa = c$이다. $c = \varepsilon$이고 $|g| = m(x)$이면 $\kappa = \operatorname{tv}(\operatorname{mat}(x), g)$이고, 이것은 $\overline{v_g}(A_0)$이다. $c = \varepsilon$이고 $|g| < m(x)$이면 $\kappa = \varepsilon$이다.
- $\kappa = \varepsilon$일 때 $\operatorname{ch} = (g0, \varepsilon)$이다. $Q_{|g|+1} = \exists$이면 $\operatorname{nx}_1 = (g, 1)$, $\operatorname{nx}_0 = (g1, \varepsilon)$이고, $Q_{|g|+1} = \forall$이면 $\operatorname{nx}_1 = (g1, \varepsilon)$, $\operatorname{nx}_0 = (g, 0)$이다.
- $\delta = m(x) - |g|$이다. $\mu$는 $c = \varepsilon$이면 $m(x) - |g| + 1$, 아니면 $0$이다.

$\kappa = \varepsilon$이면 $|g| < m(x)$이므로 $\operatorname{ch}$, $\operatorname{nx}_0$, $\operatorname{nx}_1$의 값은 $Z$에 속한다. $\operatorname{ch}$에서 $\delta$는 $1$ 줄고, $\operatorname{nx}_v$에서 $\delta$는 늘지 않는다. $\operatorname{nx}_v$에서 $\mu$는 $(g1, \varepsilon)$이면 $1$ 줄고, 답이 적힌 줄이면 $m(x) - |g| + 1 \ge 2$에서 $0$이 된다. 따라서 IT (6)의 (i)의 함수 $\Phi$가 있다. $|g| \le m(x)$이면 $\Phi(x, (g, \varepsilon)) = \Psi(g)$임을 $m(x) - |g|$에 대한 [[mathematical-induction|귀납법]]으로 보이자. $|g| = m(x)$이면 $\kappa$의 정의이다. $|g| < m(x)$이면 $v = \Phi(x, (g0, \varepsilon)) = \Psi(g0)$이다. 한정 기호가 $\exists$이면 $v = 1$일 때 값은 $1$이고 $v = 0$일 때 값은 $\Psi(g1)$이므로 $\max(\Psi(g0), \Psi(g1))$이다. $\forall$이면 $v = 0$일 때 값은 $0$이고 $v = 1$일 때 값은 $\Psi(g1)$이므로 $\min(\Psi(g0), \Psi(g1))$이다.

공간을 보자. QB (1)의 (ii), FS (2), CL (6)에 의해 $\operatorname{tv}(\operatorname{mat}(x), g)$는, $\operatorname{mat}(x) \notin G^*$일 때의 값을 $\varepsilon$으로 하여, $(x, g)$의 함수로서 $\mathsf{FP}$의 원소이다. $Q_{|g|+1}$의 글자는 $\operatorname{at}(\operatorname{quant}(x), 1^{|g|+1})$이고 BF (2)의 (i)과 (3)의 (ii)로 얻으며, 길이는 BF (4)의 (i)로 견준다. 따라서 $\kappa$와, $\operatorname{ch}$, $\operatorname{nx}_0$, $\operatorname{nx}_1$의 두 단어는 모두 $\mathsf{FP}$의 원소를 제한한 것이고, IT (3)의 (iv), (1)의 (i), (v), (4)의 (i)에 의해 다항 공간 걸음이다. $Z$에서 줄의 길이는 $|g| + |c| \le |x| + 1$이고 $\delta \le |x|$이다. IT (6)의 (iii)에 의해 $\Phi$는 $Z$ 위에서 다항 공간 걸음으로 얻어진다. QB (1)의 (iii)과 IT (3)의 (iv)에 의해 "$x$는 QBF의 부호이다"는 다항 공간 걸음으로 판정된다. 부호가 아니면 $0$, 부호이면 $\Phi(x, (\varepsilon, \varepsilon)) = \Psi(\varepsilon)$을 값으로 하는 함수는 IT (1)의 (iv), (v)와 (4)의 (i)에 의해 $G_{\mathrm{Q}}^*$ 위에서 다항 공간 걸음으로 얻어지고, 이것은 $\mathrm{TQBF}$의 판정이다. IT (4)의 (iii)에 의해 $\mathrm{TQBF} \in \mathsf{PSPACE}$이다.

**(2)** $\rho(-1) = \rho(W) = e$로 정하면 $-1 \le j \le W$인 모든 $j$에서 $[\rho][j, b] = 1$인 것은 정확히 $b = \rho(j)$일 때이다. 그러므로 $0 \le j < W$에서 조건을 만족하는 세 칸은 $(\rho(j-1), \rho(j), \rho(j+1))$ 하나뿐이고, $\widehat{F}([\rho])[j, a] = 1$인 것은 정확히 $F(\rho(j-1), \rho(j), \rho(j+1)) = a$, 곧 $F_W(\rho)(j) = a$일 때이다.

**(3)** *부품의 뜻.* [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)에 의해, 할당 $v$가 $\bigwedge(A_1, \dots, A_k)$를 만족하는 것은 정확히 모든 $A_u$를 만족할 때이고, $\bigvee(A_1, \dots, A_k)$를 만족하는 것은 정확히 어떤 $A_u$를 만족할 때이다($k$에 대한 귀납법). $v$가 $\operatorname{Eq}(\beta, \beta')$을 만족하는 것은 정확히 두 블록의 값인 단어가 같을 때이다. 블록 $\beta$의 값이 $h$이면 $-1 \le j \le W$인 모든 $j$에서 $[\beta; j, a]$의 진릿값은 $h[j, a]$이다. 따라서 블록 $X_0$과 $Y_0$의 값이 $h$와 $h'$이면 $T_{j,a}$의 진릿값은 $\widehat{F}(h)[j, a]$이고, $G_0$을 만족하는 것은 정확히 $h' = h$이거나 $h' = \widehat{F}(h)$일 때이다.

$\Psi_i = (\mathbf{Q}, G_i)$로 쓴다. $G_i$에 나오는 변수는 $m$개의 변수 가운데 있으므로 $\Psi_i$는 QBF이다. $i$에 대한 귀납법으로 보인다.

$i = 0$이면 $|g| = (3r + 2)N = m$이므로 $\Psi_0(g)$는 $v_g$에서 $G_0$의 진릿값이다. $X_0$과 $Y_0$은 마지막 두 블록이고 그 값은 $h$와 $h'$이다. 방금 본 것에 의해 $\Psi_0(g) = 1$인 것은 정확히 $t = 0$ 또는 $t = 1 = 2^0$에서 $\widehat{F}^t(h) = h'$일 때이다.

$1 \le i \le r$이고 $i - 1$에서 성립한다고 하자. $g$ 다음의 세 블록은 차례로 $U_i$, $X_{i-1}$, $Y_{i-1}$이고, 번호는 $3(r - i) + 2$, $3(r - i) + 3$, $3(r - i) + 4$이다. 한정 기호는 $U_i$에서 $\exists$이고, $i - 1 < r$이므로 $X_{i-1}$과 $Y_{i-1}$에서 $\forall$이다. QB (2)의 (i)을 두 번 쓰면, $\Psi_i(g) = 1$인 것은 정확히 다음이 성립하는 $u \in \{0, 1\}^N$이 있을 때이다.
$$
\begin{gathered}
\text{모든 } w, w' \in \{0, 1\}^N \text{에서} \\
\Psi_i(guww') = 1
\end{gathered}
\qquad (*)
$$
$E_i$에 나오는 변수는 블록 $X_i$, $Y_i$, $U_i$, $X_{i-1}$, $Y_{i-1}$에 있으므로 번호가 $(3(r - i) + 5)N = |guww'|$ 이하이다. $G_i = (E_i \to G_{i-1})$이므로 QB (2)의 (ii)에 의해, $\Psi_i(guww') = 1$인 것은 정확히 $v_{guww'} \not\models E_i$이거나 $\Psi_{i-1}(guww') = 1$일 때이다. $v_{guww'}$에서 $X_i$, $Y_i$, $U_i$, $X_{i-1}$, $Y_{i-1}$의 값은 차례로 $h$, $h'$, $u$, $w$, $w'$이다. 그러므로 $v_{guww'} \models E_i$인 것은 정확히 $(w, w') = (h, u)$이거나 $(w, w') = (u, h')$일 때이다. 따라서 $(*)$는
$$
\begin{gathered}
\Psi_{i-1}(guhu) = 1, \\
\Psi_{i-1}(guuh') = 1
\end{gathered}
$$
이라는 것과 같다. $|guww'| = (3(r - (i - 1)) + 2)N$이므로 귀납 가정을 쓸 수 있고, 이것은 $\widehat{F}^{s}(h) = u$이고 $\widehat{F}^{s'}(u) = h'$인 $0 \le s, s' \le 2^{i-1}$이 있다는 것이다.

이런 $u$, $s$, $s'$이 있으면 $t = s + s' \le 2^i$에서 $\widehat{F}^t(h) = h'$이다. 거꾸로 $0 \le t \le 2^i$이고 $\widehat{F}^t(h) = h'$이면, $s$를 $t$와 $2^{i-1}$ 가운데 크지 않은 쪽, $s' = t - s$, $u = \widehat{F}^s(h)$로 둔다. $s' \le 2^{i-1}$이고 $\widehat{F}^{s'}(u) = h'$이다. 이로써 $i$에서도 성립한다.

**(4)** *식의 뜻.* 블록 $X_r$와 $Y_r$는 앞의 두 블록이고 한정 기호가 $\exists$이다. $I_x$에는 블록 $X_r$의 변수만, $J$에는 블록 $Y_r$의 변수만 나온다. QB (2)의 (i)과, (ii)를 $\land$에 두 번 쓴 것에 의해, $\Psi_x$가 참인 것은 정확히 $v_{hh'} \models I_x$, $v_{hh'} \models J$, $\Psi_r(hh') = 1$인 $h, h' \in \{0, 1\}^N$이 있을 때이다. $v_{hh'} \models I_x$인 것은 정확히 $h = [\rho_x]$일 때이다. (3)을 $i = r$로 쓰고 (2)를 되풀이하면, 셋째 조건은 $h' = [F_W^t(\rho_x)]$인 $0 \le t \le 2^r$이 있다는 것이다. 이때 둘째 조건은 줄 $F_W^t(\rho_x)$에 첫째 성분이 $q_+$인 칸이 있다는 것이다. 따라서 $\Psi_x$가 참인 것은 정확히, 어떤 $0 \le t \le 2^r$에서 줄 $F_W^t(\rho_x)$에 첫째 성분이 $q_+$인 칸이 있을 때이다.

*기계의 계산.* $c_t = M^t(I_M(x))$라 하자. 쓴 칸의 수가 $W$ 이하이므로, TS (4)의 (i)에 의해 모든 $t$에서 $u_1(t) \le W$이다. 그러므로 $c_t$에서 머리의 자리는 $W$보다 작고, TS (4)의 (ii)에 의해 칸 $j \ge W$의 글자는 처음과 같다. $W > n$이므로 그 글자는 $\square$이다. CT (2)에 의해 모든 $t$에서 $\operatorname{line}_W(c_{t+1}) = F_W(\operatorname{line}_W(c_t))$이고, 따라서 $F_W^t(\rho_x) = \operatorname{line}_W(c_t)$이다. 이 줄에서 머리의 자리의 칸은 첫째 성분이 $c_t$의 상태이고, 다른 칸은 첫째 성분이 $\nu \notin Q$이다. 그러므로 $\Psi_x$가 참인 것은 정확히 $c_t$의 상태가 $q_+$인 $0 \le t \le 2^r$이 있을 때이다. 이런 $t$가 있으면 $M$은 $x$를 수용한다. 거꾸로 $M$이 $x$를 수용하면 멈춘 시각을 $t$로 두면 된다.

**(5)** *기계와 다항식.* $L \in \mathsf{PSPACE}$, $L \subseteq A^*$라 하자. SC (3)의 (v)에 의해 다항식으로 유계인 $s$와, $A$ 위의 언어 $L$을 $s$칸 안에 결정하는 기계 $M'$이 있다. $M'$의 테이프는 $k$개라 하자. $x \in A^*$, $n = |x|$라 하자. SC (4)의 (ii), (iii)과 $\ell(n) \le n$(SC (1)의 (i))에 의해, $M'$만으로 정해지는 수 $C_0$이 있어 $M'$이 멈추는 시각 $h$는
$$
\begin{gathered}
h < 2^{a(n)}, \\
a(n) = C_0 (s(n) + n) + C_0
\end{gathered}
$$
을 만족한다. ST의 $M_1$을 $M$으로 둔다. $M$은 테이프가 하나이고, ST (1)에 의해 $x$에서 멈추며 $M'$과 같은 상태로 멈춘다. 곧 $x \in L$인 것은 정확히 $M$이 $x$를 수용할 때이다. ST (4)에 의해 $M$이 쓰는 칸의 수는 $n + s(n) + 3$ 이하이다. ST (3)에 의해 $M$이 멈추는 시각은 $(2k + 5)(n + h + 1)^2$ 이하이다. $n + 1 \le 2^n$이므로 $n + h + 1 \le 2^n + 2^{a(n)} \le 2^{n + a(n) + 1}$이고, $2k + 5 \le 2^{2k+5}$이다. [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 지수법칙에 의해 멈추는 시각은
$$
\begin{gathered}
2^{b(n)}, \\
b(n) = 2k + 5 + 2(n + a(n) + 1)
\end{gathered}
$$
이하이다. TS (2)의 (i), (ii)에 의해 $n + s(n) + 3 + b(n)$은 다항식으로 유계이므로, TS (2)의 (iv)에 의해 모든 $n$에서 이것보다 크거나 같은 $P(n) = Cn^d + C$($C, d \ge 1$)가 있다. $W = r = P(n)$으로 두면 $W \ge n + 3 > n$이고, $M$이 쓰는 칸의 수는 $W$ 이하이며 멈추는 시각은 $2^r$ 이하이다. (4)에 의해 $x \in L$인 것은 정확히 $\langle \Psi_x \rangle \in \mathrm{TQBF}$일 때이다.

*식을 적는 함수.* $M$, $D$, $\iota$, $R_a$는 $x$에 상관없이 정해져 있다. $f(x) = \langle \Psi_x \rangle$가 $\mathsf{FP}$의 원소임을 보이자. 부호의 정의에서 $\langle (E_i \to G_{i-1}) \rangle = {\dot{\to}} \langle E_i \rangle \langle G_{i-1} \rangle$이므로, $f(x)$는 다음 단어를 차례로 이은 것이다.

| 차례 | 단어 |
|:---:|---|
| 1 | $\dot{\exists}^{2N}$ |
| 2 | $\dot{\exists}^{N} \dot{\forall}^{2N}$을 $r$번 |
| 3 | $\dot{\land} \langle I_x \rangle \dot{\land} \langle J \rangle$ |
| 4 | $k = 0, 1, \dots, r - 1$에서 ${\dot{\to}} \langle E_{r-k} \rangle$ |
| 5 | $\langle G_0 \rangle$ |

부품의 부호와 변수의 번호는 다음과 같다. "차례로"는 범위의 작은 것부터 잇는다는 뜻이다.

| 식 | 부호 |
|---|---|
| $p_c$ | $\dot{p} 1^c$ |
| $[\beta; j, a]$, $0 \le j < W$ | $\dot{p} 1^c$, $c = \beta N + Dj + \iota(a) + 1$ |
| $[\beta; j, a]$, $j \in \{-1, W\}$ | $a = e$이면 $\dot{\neg} \dot{\bot}$, 아니면 $\dot{\bot}$ |
| $(p_c \leftrightarrow p_{c'})$ | $\dot{\land}\, {\dot{\to}}\, \dot{p} 1^c \dot{p} 1^{c'}\, {\dot{\to}}\, \dot{p} 1^{c'} \dot{p} 1^c$ |
| $\bigwedge(A_1, \dots, A_k)$ | $\dot{\land} \langle A_1 \rangle \cdots \dot{\land} \langle A_k \rangle\, \dot{\neg} \dot{\bot}$ |
| $\bigvee(A_1, \dots, A_k)$ | $\dot{\lor} \langle A_1 \rangle \cdots \dot{\lor} \langle A_k \rangle\, \dot{\bot}$ |
| $\operatorname{Eq}(\beta, \beta')$ | $u = 1, \dots, N$에서 차례로 $\dot{\land} \langle (p_{\beta N + u} \leftrightarrow p_{\beta' N + u}) \rangle$, 끝에 $\dot{\neg} \dot{\bot}$ |

$E_{r-k}$에 나오는 블록의 번호는 $X_{r-k}$, $Y_{r-k}$, $U_{r-k}$, $X_{r-k-1}$, $Y_{r-k-1}$의 차례로 $3k$, $3k + 1$, $3k + 2$, $3k + 3$, $3k + 4$이다. $X_0$과 $Y_0$의 번호는 $3r$와 $3r + 1$이고 $X_r$와 $Y_r$의 번호는 $0$과 $1$이다.

단어 $1^W = 1^r = 1^{P(|x|)}$은 BF (2)의 (iv)로 얻는다. $1^N$과, $1^\beta$, $1^j$, $1^W$에서 표의 번호 $c$를 적은 $1^c$은 덧셈과 곱셈을 정해진 번수만큼 한 것이므로 BF (2)의 (i), (ii)로 얻는다. $j = 0$인지와 $j + 1 = W$인지는 BF (4)의 (i)로 판정하므로, $b \in \Delta$를 정했을 때 $\langle [\beta; j-1, b] \rangle$, $\langle [\beta; j, b] \rangle$, $\langle [\beta; j+1, b] \rangle$는 $(1^\beta, 1^j, 1^W)$의 함수로서 $\mathsf{FP}$의 원소이다. $T_{j,a}$의 부호는 이런 단어 유한 개를 정해진 차례로 이은 것이고, 그 개수는 $x$에 상관없다. $\operatorname{Eq}(\beta, \beta')$의 부호는 $u - 1 < N$에 대하여 LO (2)의 (i)로 모아 얻으므로 $(1^\beta, 1^{\beta'}, 1^W)$의 함수로서 $\mathsf{FP}$의 원소이다. $E_{r-k}$의 부호는 $\operatorname{Eq}$ 넷의 부호를 이은 것이므로 $(1^k, 1^W)$의 함수로서 $\mathsf{FP}$의 원소이다. $G_0$의 부호는 $\operatorname{Eq}(X_0, Y_0)$의 부호와, $j < W$마다 $a \in \Delta$ 유한 개에 대한 $\dot{\land} \langle ([Y_0; j, a] \leftrightarrow T_{j,a}) \rangle$를 LO (2)의 (i)로 모은 것으로 얻는다.

$\rho_x(j)$는 CT (4)에 의해 $j = 0$이면 $(q_0, {\blacktriangleright})$, $1 \le j \le n$이면 $(\nu, x(j))$, $n < j < W$이면 $(\nu, \square)$이다. $x(j) = \operatorname{at}(x, 1^j)$이므로 BF (3)의 (ii)에 의해, $a \in \Delta$를 정했을 때 "$\rho_x(j) = a$"는 $(1^j, x)$에 대하여 $\mathsf{P}$에 속하고, $\lambda_{j,a}$의 부호는 경우 나누기로 얻는다. $I_x$와 $J$의 부호는 $j < W$에 대하여 모아 얻는다. 표의 1은 $1^{2N}$의 글자를 바꾼 것으로 BF (1)의 (iii)에 의하고, 2와 4는 $k < r$에 대하여 LO (2)의 (i)로 모은 것이다. 그러므로 $f \in \mathsf{FP}$이다. 부호의 길이가 $|x|$의 다항식 이하라는 것은 PF (1)에서 따라 나온다.

**(6)** (5)는 $\mathsf{PSPACE}$에 속하는 모든 $L$과 $L \subseteq A^*$인 모든 $A$에 대한 것이므로 $\mathrm{TQBF}$는 PSPACE 어려움이고, (1)에 의해 PSPACE 완전이다. 이로써 정리가 증명되었다.

SC (3)의 (iv)를 $s(n) = n^{d'}$에 쓰면, $L \subseteq A^*$일 때 $L \in \mathsf{PSPACE}$인 것은 정확히 $A^* - L \in \mathsf{PSPACE}$일 때이다. NC (4)를 $\mathcal{C} = \mathcal{C}' = \mathsf{PSPACE}$로 쓰면 여집합도 PSPACE 완전이다.

$\mathsf{PSPACE}$는 아래로 닫혀 있다. $f$가 $L \subseteq A^*$를 $K \subseteq B^*$로 다항 시간에 환원하고 $K \in \mathsf{PSPACE}$이면, PF (4)에 의해 $f$를 $(B \cup \{0, 1\})^*$로 가는 함수로 보아도 $\mathsf{FP}$의 원소이고, IT (8)의 (i)에 의해 $L = \{x \in A^* : f(x) \in K\} \in \mathsf{PSPACE}$이다. $\mathsf{PSPACE} \ne \emptyset$이므로 NC (6)에 의해 $\varphi(\mathrm{TQBF})$는 PSPACE 완전이다.

IT (8)의 (iii)에 의해 $\mathsf{NP}$와 $\mathsf{coNP}$는 $\mathsf{PSPACE}$에 포함되므로 NC (2)의 (ii)에 의해 $\mathrm{TQBF}$는 NP 어려움이고 coNP 어려움이다.

**(7)** [[polynomial-time-reduction|다항 시간 환원]]의 (4)에 의해 $\mathsf{P}$와 $\mathsf{NP}$는 아래로 닫혀 있다. NC (3)의 (i)에 의해 $\mathrm{TQBF} \in \mathsf{P}$인 것은 정확히 $\mathsf{PSPACE} \subseteq \mathsf{P}$일 때이고, $\mathrm{TQBF} \in \mathsf{NP}$인 것은 정확히 $\mathsf{PSPACE} \subseteq \mathsf{NP}$일 때이다. SC (6)에 의해 $\mathsf{P} \subseteq \mathsf{PSPACE}$이고 IT (8)의 (iii)에 의해 $\mathsf{NP} \subseteq \mathsf{PSPACE}$이므로, 두 포함은 각각 등식과 같다.
:::

## 예시와 반례

:::example[재귀로 값을 구하기]
$\exists p_1 \forall p_2\ (p_2 \to p_1)$의 값을 (1)의 재귀로 구해 보겠습니다. $p_1 = 0$을 먼저 넣습니다. 안쪽에서 $p_2 = 0$이면 본체는 $1$이고 $p_2 = 1$이면 $0$이므로 $\Psi(0) = 0$입니다. $\exists$이고 답이 $0$이므로 $p_1 = 1$로 넘어갑니다. $p_2 = 0$에서 $1$, $p_2 = 1$에서 $1$이므로 $\Psi(1) = 1$이고, 전체의 값은 $1$입니다.

메모지에 한꺼번에 적힌 것은 $g$가 $\varepsilon$, $0$, $00$인 줄 세 개를 넘지 않습니다. 변수가 $m$개이면 볼 값은 많게는 $2^m$개이지만 쌓이는 줄은 $m + 1$개 이하입니다.
:::

:::example[가장 작은 기계]
$\Gamma = \{\square, {\blacktriangleright}\}$, $Q = \{q_0, q_+, q_-\}$이고 처음 상태에서 ${\blacktriangleright}$를 읽으면 그 자리에서 $q_+$로 바꾸는 기계를 생각합니다. $D = (3 + 1) \cdot 2 = 8$입니다. $x = \varepsilon$, $W = 1$, $r = 0$으로 두면 $N = 8$이고 블록은 $X_0$과 $Y_0$ 둘, 변수는 $16$개이며 한정 기호는 모두 $\exists$입니다.

$I_x$는 $X_0$이 칸 $(q_0, {\blacktriangleright})$를 적은 단어라고 합니다. $G_0$에 의해 $Y_0$은 같은 단어이거나 칸 $(q_+, {\blacktriangleright})$를 적은 단어이고, $J$는 뒤의 것에서만 참입니다. 기계는 $1 = 2^0$걸음 만에 수용하고, $\Psi_x$는 참입니다. $q_+$ 대신 $q_-$로 멈추게 하면 $J$를 참으로 하는 $Y_0$이 없어서 $\Psi_x$는 거짓입니다.
:::

:::example[층을 하나 더할 때 늘어나는 것]
$W$를 그대로 두고 $r$를 $1$ 늘리면 살펴보는 걸음의 수는 두 배가 됩니다. 그때 한정 기호는 $3N$개 늘고, 본체에는 $E_i$ 꼴의 식 하나와 $\to$ 하나가 더해집니다. 뒤쪽 블록의 번호는 $3$씩 밀립니다. $r = 20$이면 $2^{20} = 1048576$걸음까지 보는데 블록은 $62$개이고 $G_0$은 한 번 나옵니다.
:::

:::counterexample[두 절반을 따로 적으면 식이 너무 길다]
가운데 단어 $u$를 두고 "$h$에서 $u$까지 $2^{i-1}$걸음 안에 가고, $u$에서 $h'$까지 $2^{i-1}$걸음 안에 간다"를 그대로 논리곱으로 적어도 뜻은 맞습니다. 그러나 층마다 아래층의 식이 두 번 나오므로 한 걸음의 식은 $2^r$번 나옵니다. $r = 20$이면 $1048576$번입니다. (5)에서는 $r = P(n) \ge n$이므로 이렇게 적은 식의 길이는 $2^n$ 이상입니다. $n$이 커지면 어느 다항식보다도 커지므로 다항 시간 안에 다 적을 수 없습니다.
:::

:::counterexample[모든을 있다로 바꾸면]
$1 \le i \le r$일 때 블록 $X_{i-1}$과 $Y_{i-1}$의 한정 기호를 $\exists$로 바꾸면 층의 뜻이 무너집니다. $(w, w')$이 $(h, u)$도 $(u, h')$도 아니면 $E_i$가 거짓이라 $G_i$는 참이 됩니다. $N \ge 1$이므로 단어의 쌍은 $4$개 이상이고 그런 쌍이 언제나 있습니다. 그래서 $h'$에 갈 수 없어도 값이 $1$입니다.
:::

:::counterexample[걸음을 볼 폭이 모자라면]
(4)에서 쓴 칸의 수가 $W$ 이하라는 가정을 빼면 안 됩니다. $x = \varepsilon$에서 머리를 오른쪽으로 한 번 옮긴 다음 걸음에서 수용하는 기계는 칸을 $2$개 씁니다. $W = 1$로 두면 머리가 줄의 바깥으로 나가고, 그 뒤의 줄에는 머리 칸이 없습니다. 그래서 $r$를 아무리 크게 해도 $q_+$인 칸이 나오지 않아 $\Psi_x$는 거짓입니다. $W = 2$, $r = 1$이면 참입니다.
:::

## 확인 질문

:::check[SAT 처럼 있다만 쓰는 식으로는 왜 안 됩니까?]
그런 식이 참인지는 $\mathrm{FSAT}$의 물음과 같아서 $\mathsf{NP}$에 속합니다. 있다만 쓰는 식으로 $\mathsf{PSPACE}$의 언어를 모두 환원할 수 있다면 $\mathsf{NP} = \mathsf{PSPACE}$가 됩니다. 이 증명은 그렇게 하지 않고, 두 절반을 묶는 데 "모든"을 씁니다.
:::

:::check[층의 뜻에서 $t$는 왜 $2^i$ 이하이고, 정확히 $2^i$가 아닙니까?]
$G_0$에 $\operatorname{Eq}(X_0, Y_0)$이 있어서 제자리에 머무는 것도 허용하기 때문입니다. 이것을 빼면 $G_0$은 $h' = \widehat{F}(h)$라는 뜻이 되고, 같은 귀납법으로 $i$층은 $h' = \widehat{F}^{2^i}(h)$라는 뜻이 됩니다. 멈춘 뒤의 배치는 변하지 않으므로 (4)는 그렇게 해도 성립합니다.
:::

:::check[$\mathrm{TQBF}$의 입력을 $0$과 $1$만으로 적으려면 어떻게 합니까?]
$G_{\mathrm{Q}}$의 글자는 $9$개이고 $9 \le 2^4$이므로, 글자마다 길이 $4$인 서로 다른 단어를 정해 바꾸어 적습니다. (6)에 의해 이렇게 얻은 언어 $\varphi(\mathrm{TQBF}) \subseteq \{0, 1\}^*$도 PSPACE 완전입니다.
:::
