---
title: 논리곱 표준형과 그 부호
title_en: Conjunctive Normal Forms and Their Codes
aliases: [논리곱 표준형, CNF 논리식, 리터럴, 논리식의 절, SAT, 3SAT, 만족가능성 문제, conjunctive normal form, literal, clause, satisfiability problem]
kind: definition
field: computer-science
msc: ["68Q15", "03B05"]
level: undergrad
summary: 변수나 그 부정을 '또는'으로 묶은 것을 절, 절을 '그리고'로 묶은 것을 논리곱 표준형이라 한다. 이것을 단어로 적는 법을 정하고, 단어에서 절과 리터럴을 뽑는 일과 할당이 만족하는지 보는 일이 다항 시간에 된다는 것을 확인한다. 만족가능한 논리곱 표준형의 언어 SAT 는 NP 에 속하고, 유한 개의 비트에 대한 조건은 모두 논리곱 표준형으로 적을 수 있다.
requires: [polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, class-np, turing-machine, time-and-space-of-a-turing-machine, formal-language, string-of-symbols, propositional-formula, truth-assignment, tautology-and-satisfiable-formula, well-ordering-principle, mathematical-induction]
sources:
  - ref: afp-cook-levin
    loc: "Satisfiability.thy:35–76 (literal, clause, formula, satisfies), 78–87 (빈 절과 빈 식), 125 (satisfiable), 256 (depon_ex_formula), 435 (relabel), 459 (satisfies_sigma), 559–575 (단어로 적는 법), 809 (SAT), 813 (SAT 는 NP 에 속한다)"
    checked: original
    note: "절을 리터럴의 목록, 식을 절의 목록으로 두고 빈 절과 빈 식을 허락하는 것이 이 항목과 같다. 출처는 리터럴을 짝수와 홀수로 적고 SAT 에 식의 부호가 아닌 단어를 모두 넣지만, 이 항목은 리터럴을 글자 하나와 1 의 줄로 적고 부호가 아닌 단어는 넣지 않는다. 출처의 증명서는 참인 변수의 목록이고 이 항목의 증명서는 변수마다 한 글자씩 적은 단어이다. (6)은 depon_ex_formula 와 같은 식이다."
  - ref: complexitylib-lean
    loc: "Complexity/Logics/Propositional/CNF.lean:61–81 (Literal, Clause, CNF, eval, Satisfiable), 172 (CNF.eval_congr), 243 (CNF.relabel), 276 (CNF.satisfiable_relabel)"
    checked: original
    note: "식이 나오는 변수의 값에만 달려 있다는 것이 (3)의 (i)이다. 출처의 번호 바꾸기는 단사일 때 만족가능성이 같다는 것이고, (3)의 (iv)는 단사가 아니어도 되는 대신 할당을 함께 바꾼다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Komplexität, 02_komplexitaet.tex:930–965 (Literal, Klausel, KNF, k-KNF, k-SAT), 969–989 (진리표에서 KNF 를 얻는 증명)"
    checked: original
    note: "출처의 k-KNF 도 절마다 리터럴이 정확히 k 개이다. 값이 거짓인 줄마다 절을 하나씩 두는 방법이 (6)의 방법이다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:26719 (def:sat), 26744 (prop:satinnp)"
    checked: original
    note: "출처의 SAT 는 논리식 전체에 대한 언어이고, 변수마다 한 비트를 적은 할당을 증명서로 쓴다. 이 항목의 SAT 는 논리곱 표준형에 대한 언어이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{FP}$, $\mathsf{P}$, 다항 시간 관계는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], 끝맺은 목록 $[x_1, \dots, x_m]_c$와 그 항은 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 것이다. 글자 $\mathtt{,}$, $\mathtt{;}$, $\mathtt{+}$, $\mathtt{-}$는 [[turing-machine|튜링 기계]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 언어와 단어, 길이 $|x|$는 [[formal-language|언어와 언어의 연산]], 유한한 열과 그 이어 붙이기는 [[string-of-symbols|기호열]]의 것이다. 명제 변수 $p_i$($i \ge 1$)와 논리식은 [[propositional-formula|명제 논리식]], 할당 $v$와 $\models$, 정수로서 $T = 1$, $F = 0$은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다.

**리터럴, 절, 논리곱 표준형.** $s$가 글자 $\mathtt{+}$ 또는 $\mathtt{-}$이고 $i \ge 1$이 정수일 때 순서쌍 $(s, i)$를 **리터럴**(literal)이라 하고 $i$를 그 **번호**라 한다. $(\mathtt{+}, i)$는 **양의 리터럴**, $(\mathtt{-}, i)$는 **음의 리터럴**이다. 리터럴의 유한한 열을 **절**(clause), 절의 유한한 열을 **논리곱 표준형**(conjunctive normal form) 또는 줄여서 **CNF**라 한다. 빈 열도 되고, 같은 것이 겹쳐 나와도 된다. 문맥자유문법의 촘스키 표준형도 CNF로 줄여 쓰지만 다른 말이다.

CNF $C$의 어느 절에 번호가 $i$인 리터럴이 있으면 $i$가 $C$에 **나온다**고 한다. $C$에 나오는 번호 가운데 가장 큰 것을 $m(C)$로 쓰고, 나오는 번호가 없으면 $m(C) = 0$으로 정한다.

**만족.** 할당 $v$가 $(\mathtt{+}, i)$를 만족한다는 것은 $v(p_i) = T$라는 것이고, $(\mathtt{-}, i)$를 만족한다는 것은 $v(p_i) = F$라는 것이다. $v$가 절을 만족한다는 것은 $v$가 만족하는 리터럴이 그 절에 있다는 것이다. $v$가 CNF를 **만족한다**(satisfies)는 것은 그 CNF의 모든 절을 만족한다는 것이다. 만족하는 할당이 있는 CNF를 **만족가능하다**(satisfiable)고 한다. 빈 절은 어느 할당도 만족하지 않고, 빈 CNF는 모든 할당이 만족한다.

**부호.** $U = \{1, \mathtt{,}, \mathtt{;}, \mathtt{+}, \mathtt{-}\}$로 둔다. 이 글자들은 정수 $1$, $3$, $4$, $5$, $6$이고 $U$는 입력 알파벳이다. 리터럴 $(s, i)$의 **부호**(code)는 단어 $s1^i$이다. 절의 부호는 리터럴의 부호를 차례로 항으로 하고 $\mathtt{,}$로 끝맺은 목록이다. CNF $C$의 부호 $\langle C \rangle$는 절의 부호를 차례로 항으로 하고 $\mathtt{;}$로 끝맺은 목록이다. 모두 $U$ 위의 단어이다.

**SAT와 3SAT.** 만족가능한 CNF의 부호 전체의 언어를 $\mathrm{SAT} \subseteq U^*$로 쓴다. 모든 절의 길이가 정확히 $3$이고 만족가능한 CNF의 부호 전체의 언어를 $\mathrm{3SAT} \subseteq U^*$로 쓴다. 절의 길이는 겹친 리터럴도 따로 센 것이다.

다음이 성립한다. $C$, $C'$은 CNF, $v$는 할당이고 $z \in U^*$, $u, w \in \{1\}^*$, $g \in \{0, 1\}^*$이다.

1. (부호의 문법)
   - (i) $C$는 $\langle C \rangle$에서 하나로 정해진다. $C$ 뒤에 $C'$을 이어 붙인 CNF $CC'$의 부호는 $\langle C \rangle \langle C' \rangle$이다.
   - (ii) $\langle C \rangle$의 길이는, 절마다 $1$을 세고 절에 적힌 리터럴 $(s, i)$마다 $i + 2$를 세어 모두 더한 수이다. 따라서 $C$의 절의 개수, 모든 절의 길이를 더한 수, $m(C)$는 모두 $|\langle C \rangle|$ 이하이다.
   - (iii) CNF의 부호 전체의 언어는 $\mathsf{P}$에 속한다. 수 $k$를 정하면 "$z$는 모든 절의 길이가 $k$인 CNF의 부호이다"와 "$z$는 모든 절의 길이가 $k$ 이하인 CNF의 부호이다"도 $\mathsf{P}$에 속한다.
2. (뽑기) $z = \langle C \rangle$이고 $C$의 절이 차례로 $K_1, \dots, K_J$라 하자. 다음 값을 갖고, $z$가 CNF의 부호가 아니면 $\varepsilon$을 값으로 갖는 함수들은 $\mathsf{FP}$의 원소이다. (ii)와 (iii)의 값은 $1 \le |u| \le J$이고, (iii)에서는 $1 \le |w|$이고 $|w|$가 $K_{|u|}$의 길이 이하일 때의 것이며, 다른 $u$, $w$에서는 $\varepsilon$이다.
   - (i) $1^J$과 $1^{m(C)}$.
   - (ii) $(z, u)$에서 $K_{|u|}$의 부호, 그리고 $k$가 $K_{|u|}$의 길이일 때 $1^k$.
   - (iii) $K_{|u|}$의 $|w|$번째 리터럴이 $(s, i)$일 때, $(z, u, w)$에서 그 부호 $s1^i$, 글자 $s$, 단어 $1^i$.
3. (만족은 무엇으로 정해지는가)
   - (i) $C$에 나오는 모든 번호 $i$에서 $v(p_i) = v'(p_i)$이면, $v$가 $C$를 만족하는 것과 할당 $v'$이 $C$를 만족하는 것은 같다.
   - (ii) 두 절에 나오는 리터럴 전체의 집합이 같으면 같은 할당이 두 절을 만족한다. 두 CNF에 나오는 절 전체의 집합이 같으면 같은 할당이 두 CNF를 만족한다.
   - (iii) $v$가 $CC'$을 만족하는 것은 정확히 $v$가 $C$와 $C'$을 모두 만족할 때이다.
   - (iv) (번호 바꾸기) $\alpha$가 $C$에 나오는 번호마다 양의 정수를 하나씩 주는 함수이고, $C^\alpha$가 $C$의 리터럴 $(s, i)$를 모두 $(s, \alpha(i))$로 바꾼 CNF라 하자. $v'$이 $C$에 나오는 모든 $i$에서 $v'(p_i) = v(p_{\alpha(i)})$인 할당이면, $v$가 $C^\alpha$를 만족하는 것과 $v'$이 $C$를 만족하는 것은 같다. $\alpha$는 단사가 아니어도 된다.
4. (만족의 판정) $1 \le i \le |g|$이면 $v_g(p_i) = g(i)$이고 $i > |g|$이면 $v_g(p_i) = F$인 할당을 $v_g$라 하자.
   - (i) $N \ge m(C)$이면, $C$가 만족가능한 것은 정확히 $v_g$가 $C$를 만족하는 길이 $N$인 $g$가 있을 때이다.
   - (ii) "$z$는 어떤 CNF의 부호이고 $v_g$가 그 CNF를 만족한다"는 $(z, g)$에 대한 다항 시간 관계이다. 리터럴의 부호 하나와 절의 부호 하나에 대한 같은 관계도 그렇다.
   - (iii) $\mathrm{SAT}$와 $\mathrm{3SAT}$는 $\mathsf{NP}$에 속한다.
5. (논리식으로 읽기) $\lambda(\mathtt{+}, i) = p_i$, $\lambda(\mathtt{-}, i) = \neg p_i$로 둔다. 리터럴이 차례로 $l_1, \dots, l_k$인 절 $K$에 대하여, $\bot$에서 시작해 $r = 1, \dots, k$의 차례로 앞의 논리식 $A$를 $(A \lor \lambda(l_r))$로 바꾸어 얻는 논리식을 $\varphi_K$라 하자. 절이 차례로 $K_1, \dots, K_J$인 $C$에 대하여, $\top$에서 시작해 $j = 1, \dots, J$의 차례로 앞의 논리식 $A$를 $(A \land \varphi_{K_j})$로 바꾸어 얻는 논리식을 $\varphi_C$라 하자. 그러면 $v$가 $C$를 만족하는 것은 정확히 $v \models \varphi_C$일 때이다. 따라서 $C$가 만족가능한 것은 정확히 $\varphi_C$가 [[tautology-and-satisfiable-formula|만족가능한 논리식]]일 때이다.
6. (유한 개의 비트에 대한 조건) $r \ge 0$이고 $W_r$가 $\{0, 1\}$ 위의 길이 $r$인 단어 전체의 집합, $b : W_r \to \{0, 1\}$이 함수라 하자. $h \in W_r$마다 절 $K_h$를, 길이가 $r$이고 $i$번째 리터럴이 $h(i) = 1$이면 $(\mathtt{-}, i)$, $h(i) = 0$이면 $(\mathtt{+}, i)$인 절로 정한다. $b(h) = 0$인 $h$를 한 번씩 늘어놓고 그 차례로 $K_h$를 적은 CNF를 $C_b$라 하자. $C_b$의 절은 $2^r$개 이하이고 절의 길이는 모두 $r$이며, 나오는 번호는 $r$ 이하이다. 모든 $v$에서 다음이 성립한다.
   $$
   \begin{aligned}
   &v \text{가 } C_b \text{를 만족하는 것은 정확히} \\
   &b\bigl(v(p_1) \cdots v(p_r)\bigr) = 1 \text{일 때이다.}
   \end{aligned}
   $$
   $\alpha : \{1, \dots, r\} \to \{1, 2, \dots\}$가 함수이면, $v$가 $(C_b)^\alpha$를 만족하는 것은 정확히 $b\bigl(v(p_{\alpha(1)}) \cdots v(p_{\alpha(r)})\bigr) = 1$일 때이다.
:::

:::english
$\mathsf{FP}$, $\mathsf{P}$ and polynomial-time relations are as in "Polynomial-Time Functions and the Class P", $\mathsf{NP}$ is as in "Certificates and the Class NP", and the terminated list $[x_1, \dots, x_m]_c$ and its terms are as in "Polynomial-Time Operations on Lists". The letters $\mathtt{,}$, $\mathtt{;}$, $\mathtt{+}$, $\mathtt{-}$ are those of "Turing Machine", numbers and input alphabets are as in "Time and Space of a Turing Machine", languages, words and the length $|x|$ are as in "Languages and Operations on Languages", and finite sequences and their concatenation are as in "String of Symbols". The propositional variables $p_i$ ($i \ge 1$) and formulas are as in "Propositional Formula"; assignments $v$, the symbol $\models$, and the convention that $T = 1$ and $F = 0$ as integers are as in "Truth Assignment and the Truth Value of a Formula".

**Literals, clauses, conjunctive normal forms.** If $s$ is the letter $\mathtt{+}$ or $\mathtt{-}$ and $i \ge 1$ is an integer, the ordered pair $(s, i)$ is called a **literal**, and $i$ is its **index**. $(\mathtt{+}, i)$ is a **positive literal** and $(\mathtt{-}, i)$ is a **negative literal**. A finite sequence of literals is called a **clause**, and a finite sequence of clauses is called a **conjunctive normal form**, abbreviated **CNF**. Empty sequences are allowed, and so are repetitions. The Chomsky normal form of a context-free grammar is also abbreviated CNF, but it is a different notion.

If some clause of a CNF $C$ contains a literal with index $i$, we say that $i$ **occurs** in $C$. The largest index occurring in $C$ is written $m(C)$, and $m(C) = 0$ if no index occurs.

**Satisfaction.** An assignment $v$ satisfies $(\mathtt{+}, i)$ if $v(p_i) = T$, and satisfies $(\mathtt{-}, i)$ if $v(p_i) = F$. It satisfies a clause if the clause contains a literal satisfied by $v$. It **satisfies** a CNF if it satisfies every clause of the CNF. A CNF satisfied by some assignment is called **satisfiable**. The empty clause is satisfied by no assignment, and the empty CNF is satisfied by every assignment.

**Codes.** Put $U = \{1, \mathtt{,}, \mathtt{;}, \mathtt{+}, \mathtt{-}\}$. These letters are the integers $1$, $3$, $4$, $5$, $6$, and $U$ is an input alphabet. The **code** of a literal $(s, i)$ is the word $s1^i$. The code of a clause is the list terminated by $\mathtt{,}$ whose terms are the codes of its literals in order. The code $\langle C \rangle$ of a CNF $C$ is the list terminated by $\mathtt{;}$ whose terms are the codes of its clauses in order. All of these are words over $U$.

**SAT and 3SAT.** The language of the codes of all satisfiable CNFs is written $\mathrm{SAT} \subseteq U^*$. The language of the codes of all satisfiable CNFs in which every clause has length exactly $3$ is written $\mathrm{3SAT} \subseteq U^*$. The length of a clause counts repeated literals separately.

The following hold. Here $C$, $C'$ are CNFs, $v$ is an assignment, $z \in U^*$, $u, w \in \{1\}^*$ and $g \in \{0, 1\}^*$.

1. (Grammar of codes)
   - (i) $C$ is uniquely determined by $\langle C \rangle$. The code of the CNF $CC'$ obtained by appending $C'$ to $C$ is $\langle C \rangle \langle C' \rangle$.
   - (ii) The length of $\langle C \rangle$ is the total obtained by counting $1$ for each clause and $i + 2$ for each literal $(s, i)$ written in a clause. Hence the number of clauses of $C$, the sum of the lengths of all clauses, and $m(C)$ are all at most $|\langle C \rangle|$.
   - (iii) The language of all codes of CNFs belongs to $\mathsf{P}$. For a fixed number $k$, "$z$ is the code of a CNF all of whose clauses have length $k$" and "$z$ is the code of a CNF all of whose clauses have length at most $k$" also belong to $\mathsf{P}$.
2. (Extraction) Let $z = \langle C \rangle$ and let $K_1, \dots, K_J$ be the clauses of $C$ in order. The functions with the following values, and with the value $\varepsilon$ if $z$ is not the code of a CNF, are elements of $\mathsf{FP}$. The values in (ii) and (iii) are for $1 \le |u| \le J$ and, in (iii), for $1 \le |w|$ with $|w|$ at most the length of $K_{|u|}$; for other $u$, $w$ the value is $\varepsilon$.
   - (i) $1^J$ and $1^{m(C)}$.
   - (ii) From $(z, u)$, the code of $K_{|u|}$, and $1^k$ where $k$ is the length of $K_{|u|}$.
   - (iii) From $(z, u, w)$, where the $|w|$-th literal of $K_{|u|}$ is $(s, i)$, its code $s1^i$, the letter $s$, and the word $1^i$.
3. (What determines satisfaction)
   - (i) If $v(p_i) = v'(p_i)$ for every index $i$ occurring in $C$, then $v$ satisfies $C$ if and only if the assignment $v'$ satisfies $C$.
   - (ii) If the sets of all literals occurring in two clauses are equal, the same assignments satisfy the two clauses. If the sets of all clauses occurring in two CNFs are equal, the same assignments satisfy the two CNFs.
   - (iii) $v$ satisfies $CC'$ if and only if $v$ satisfies both $C$ and $C'$.
   - (iv) (Renumbering) Let $\alpha$ be a function assigning a positive integer to each index occurring in $C$, and let $C^\alpha$ be the CNF obtained from $C$ by replacing every literal $(s, i)$ by $(s, \alpha(i))$. If $v'$ is an assignment with $v'(p_i) = v(p_{\alpha(i)})$ for every $i$ occurring in $C$, then $v$ satisfies $C^\alpha$ if and only if $v'$ satisfies $C$. The function $\alpha$ need not be injective.
4. (Deciding satisfaction) Let $v_g$ be the assignment with $v_g(p_i) = g(i)$ for $1 \le i \le |g|$ and $v_g(p_i) = F$ for $i > |g|$.
   - (i) If $N \ge m(C)$, then $C$ is satisfiable if and only if there is a $g$ of length $N$ such that $v_g$ satisfies $C$.
   - (ii) "$z$ is the code of some CNF and $v_g$ satisfies that CNF" is a polynomial-time relation in $(z, g)$. So are the same relations for the code of a single literal and for the code of a single clause.
   - (iii) $\mathrm{SAT}$ and $\mathrm{3SAT}$ belong to $\mathsf{NP}$.
5. (Reading as formulas) Put $\lambda(\mathtt{+}, i) = p_i$ and $\lambda(\mathtt{-}, i) = \neg p_i$. For a clause $K$ with literals $l_1, \dots, l_k$ in order, let $\varphi_K$ be the formula obtained by starting from $\bot$ and, for $r = 1, \dots, k$ in turn, replacing the previous formula $A$ by $(A \lor \lambda(l_r))$. For $C$ with clauses $K_1, \dots, K_J$ in order, let $\varphi_C$ be the formula obtained by starting from $\top$ and, for $j = 1, \dots, J$ in turn, replacing the previous formula $A$ by $(A \land \varphi_{K_j})$. Then $v$ satisfies $C$ if and only if $v \models \varphi_C$. Hence $C$ is satisfiable if and only if $\varphi_C$ is a satisfiable formula.
6. (Conditions on finitely many bits) Let $r \ge 0$, let $W_r$ be the set of all words of length $r$ over $\{0, 1\}$, and let $b : W_r \to \{0, 1\}$ be a function. For each $h \in W_r$ let $K_h$ be the clause of length $r$ whose $i$-th literal is $(\mathtt{-}, i)$ if $h(i) = 1$ and $(\mathtt{+}, i)$ if $h(i) = 0$. List the words $h$ with $b(h) = 0$ once each, and let $C_b$ be the CNF consisting of the clauses $K_h$ in that order. $C_b$ has at most $2^r$ clauses, all clauses have length $r$, and the indices that occur are at most $r$. For every $v$ the following holds.
   $$
   \begin{aligned}
   &v \text{ satisfies } C_b \text{ if and only if} \\
   &b\bigl(v(p_1) \cdots v(p_r)\bigr) = 1.
   \end{aligned}
   $$
   If $\alpha : \{1, \dots, r\} \to \{1, 2, \dots\}$ is a function, then $v$ satisfies $(C_b)^\alpha$ if and only if $b\bigl(v(p_{\alpha(1)}) \cdots v(p_{\alpha(r)})\bigr) = 1$.
:::

## 직관

여러 사람이 모임 날짜를 정하면서 저마다 조건을 하나씩 낸다고 합시다. 한 사람은 "월요일에 하거나 온라인으로 하자"고 하고, 다른 사람은 "온라인이 아니거나 저녁에 하자"고 합니다. 조건 하나하나는 '또는'으로 이어진 말이고, 모임은 모든 조건을 다 지켜야 합니다. 조건 하나가 절이고, 조건을 모두 모은 것이 논리곱 표준형입니다.

이 꼴이 편한 까닭은 두 가지입니다. 첫째, 만족하는지 보기가 쉽습니다. 절마다 맞는 리터럴이 하나라도 있는지만 보면 됩니다. 둘째, 조건을 더하는 일이 단어를 뒤에 이어 붙이는 일입니다. (1)의 (i)과 (3)의 (iii)이 그 말입니다. 그래서 작은 조건을 많이 만들어 줄줄이 이어 붙이면 큰 조건이 됩니다.

빈 절과 빈 CNF는 헷갈리기 쉽습니다. 절은 "이 가운데 하나는 맞아야 한다"는 요구이므로, 고를 것이 없는 빈 절은 지킬 수 없는 요구입니다. CNF는 "이 요구를 다 지켜야 한다"는 말이므로, 요구가 없는 빈 CNF는 저절로 지켜집니다. (5)에서 절은 $\bot$에서, CNF는 $\top$에서 시작하는 것도 같은 까닭입니다.

(6)은 비트 몇 개에 대한 조건이라면 무엇이든 CNF로 적을 수 있다고 말합니다. 방법은 금지 목록입니다. 조건에 어긋나는 값의 줄 $h$마다 "정확히 $h$는 아니다"라는 절을 하나씩 적습니다. $h$와 다르다는 것은 어느 한 자리에서 다르다는 것이므로 '또는' 하나로 적힙니다. 절의 개수가 $2^r$까지 커질 수 있어서, 이 방법은 $r$를 정해 두고 쓸 때 쓸모가 있습니다.

번호 $i$를 $1^i$으로 적으면 단어가 길어지지만, 그 대신 나오는 가장 큰 번호가 단어의 길이를 넘지 못합니다. 그래서 할당을 비트의 줄로 적은 증명서도 입력보다 길 필요가 없습니다. 책에 따라 절의 길이가 $3$ 이하인 것까지 3SAT에 넣거나, SAT를 모든 논리식에 대한 언어로 정합니다. 여기서는 위의 정의대로만 씁니다.

## 성질의 증명

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[class-np|증명서와 NP]]의 번호는 "NP"를 붙여 인용한다. 상수, 합성, 경우 나누기, 논리 연산은 PF (6)의 (i), (ii)와 CL (1)–(4)에 의하며 다시 적지 않는다. $A = \{1, \mathtt{+}, \mathtt{-}\}$, $A' = A \cup \{\mathtt{,}\}$로 둔다. $U = A' \cup \{\mathtt{;}\}$이다. 리터럴의 부호는 $A^*$의, 절의 부호는 $A'^*$의 원소이다.

나오는 번호의 집합은 유한하므로, 공집합이 아니면 [[well-ordering-principle|정렬 원리]]의 (4)에 의해 가장 큰 원소가 있다. 따라서 $m(C)$가 정해진다.

**(1)** (i) $\langle C \rangle$는 $\mathtt{;}$로 끝맺은 목록이므로 LO (1)의 (i)에 의해 그 항, 곧 절의 부호들이 차례대로 하나로 정해진다. 절의 부호는 $\mathtt{,}$로 끝맺은 목록이므로 같은 까닭으로 리터럴의 부호들이 정해진다. 단어 $s1^i$에서 $s$는 첫 글자이고 $i$는 길이에서 $1$을 뺀 수이므로 리터럴이 정해진다. 둘째 문장은 LO (1)의 (iv)이다.

(ii) 리터럴 $(s, i)$의 부호의 길이는 $i + 1$이고 목록에서 뒤에 $\mathtt{,}$가 하나 붙으므로 $i + 2$이다. 절의 부호 뒤에는 $\mathtt{;}$가 하나 붙는다. LO (1)의 (ii)를 두 번 쓰면 길이에 대한 말을 얻는다. 리터럴마다 세는 수 $i + 2$는 $1$보다 크고 $i$보다도 크므로 나머지 말이 나온다.

(iii) $x \in A^*$가 리터럴의 부호인 것은 정확히, $x$의 첫 글자가 $\mathtt{+}$이거나 $\mathtt{-}$이고, 첫 글자를 지운 단어 $x'$이 $x' \ne \varepsilon$과 $x' = 1^{|x'|}$을 만족할 때이다. BF (1)의 (i), (ii)와 BF (2)의 (i), CL (4)에 의해 이 조건은 $\mathsf{P}$에 속한다. "$y \in A'^*$의 항이 모두 리터럴의 부호이다"는 LO (4)의 (ii)에 의해 $\mathsf{P}$에 속한다. $z$가 CNF의 부호인 것은 정확히 $z$가 $\mathtt{;}$로 끝맺은 목록이고, 항이 모두 $\mathtt{,}$로 끝맺은 목록이며, 그 항 $y$가 모두 앞의 조건을 만족할 때이다. 앞의 두 조건은 LO (8), 마지막 조건은 다시 LO (4)의 (ii)에 의해 $\mathsf{P}$에 속한다.

$y \in A'^*$의 항의 개수가 $k$라는 것은 LO (1)의 (ii)의 함수의 값이 $1^k$이라는 것이고, $k$ 이하라는 것은 BF (4)의 (i)으로 $1^k$과 길이를 견주는 것이다. 둘 다 $\mathsf{P}$에 속하므로, $z$의 모든 항에 대하여 LO (4)의 (ii)를 쓰면 나머지 두 관계를 얻는다.

**(2)** (1)의 (iii)에 의해 $z$가 CNF의 부호인지에 따라 경우를 나눌 수 있으므로, $z = \langle C \rangle$일 때의 값만 만들면 된다. $1^J$은 $z$의 항의 개수로 LO (1)의 (ii)에 의한다. $K_{|u|}$의 부호는 $\operatorname{item}_{\mathtt{;}}(z, u)$이고 LO (1)의 (iii)에 의한다. $|u| = 0$이거나 $|u| > J$이면 이 값은 $\varepsilon$이다. $1^k$은 이 단어의 항의 개수이고, 단어가 $\varepsilon$이면 $\varepsilon$이다.

$|w|$번째 리터럴의 부호는 $K_{|u|}$의 부호에서 LO (1)의 (iii)으로 얻고, 범위 밖의 $u$, $w$에서는 $\varepsilon$이다. $s$는 그 첫 글자이고 $1^i$은 첫 글자를 지운 단어이므로 BF (1)의 (i), (ii)에 의한다. 두 함수는 $\varepsilon$을 $\varepsilon$으로 보낸다.

$z$에서 $\mathtt{;}$를 모두 지운 단어는 LO (8)에 의해 $C$의 모든 리터럴의 부호를 항으로 하는 $\mathtt{,}$로 끝맺은 목록이고, 지우는 함수는 $\mathsf{FP}$의 원소이다. 그 항의 길이 가운데 가장 큰 수를 $L$이라 하면 LO (5)의 (iii)이 $1^L$을 준다. 리터럴이 있으면 $L = m(C) + 1$이고 없으면 $L = 0 = m(C)$이다. 어느 쪽이든 $1^L$에서 첫 글자를 지운 단어가 $1^{m(C)}$이고, 이것은 BF (1)의 (ii)에 의한다.

**(3)** (i) 리터럴의 만족은 그 번호에서의 값으로만 정해지므로, $C$의 모든 리터럴에서 $v$와 $v'$의 만족이 같다. 따라서 절과 $C$에서도 같다.

(ii) 절의 만족은 "만족하는 리터럴이 절에 나온다"이고 CNF의 만족은 "나오는 절을 모두 만족한다"이다. 두 조건은 나오는 것 전체의 집합에만 달려 있다.

(iii) $CC'$에 나오는 절은 $C$에 나오는 절과 $C'$에 나오는 절이다.

(iv) $C$의 리터럴 $(s, i)$에 대하여, $v$가 $(s, \alpha(i))$를 만족한다는 것은 $v(p_{\alpha(i)})$가 $s = \mathtt{+}$이면 $T$, $s = \mathtt{-}$이면 $F$라는 것이다. $v(p_{\alpha(i)}) = v'(p_i)$이므로 이것은 $v'$이 $(s, i)$를 만족한다는 것과 같다. 절과 CNF로 옮기면 결론을 얻는다.

**(4)** (i) $v_g$가 $C$를 만족하면 $C$는 만족가능하다. 거꾸로 $v$가 $C$를 만족한다고 하자. 길이 $N$인 단어 $g$를 $g(i) = v(p_i)$로 정한다. $C$에 나오는 번호는 $1$ 이상 $m(C) \le N$ 이하이므로 그 번호에서 $v_g$와 $v$의 값이 같고, (3)의 (i)에 의해 $v_g$가 $C$를 만족한다.

(ii) $i \ge 1$일 때 $v_g(p_i) = T$인 것은 정확히 $\operatorname{at}(g, 1^i) = 1$일 때이다. $i > |g|$이면 $\operatorname{at}(g, 1^i) = \varepsilon$이고 $v_g(p_i) = F$이므로 이 경우에도 맞다. 따라서 $x \in A^*$가 리터럴의 부호이고 $v_g$가 그 리터럴을 만족한다는 것은 다음과 같다. $x$가 리터럴의 부호이고, 첫 글자를 지운 단어를 $x'$이라 할 때, 첫 글자가 $\mathtt{+}$이고 $\operatorname{at}(g, x') = 1$이거나, 첫 글자가 $\mathtt{-}$이고 $\operatorname{at}(g, x') \ne 1$이다. BF (3)의 (ii)에 의해 이 관계는 $\mathsf{P}$에 속한다.

$y \in A'^*$가 절의 부호이고 $v_g$가 그 절을 만족한다는 것은, $y$가 $\mathtt{,}$로 끝맺은 목록이고 항이 모두 리터럴의 부호이며 $v_g$가 만족하는 리터럴의 부호인 항이 있다는 것이다. LO (1)의 (i)과 LO (4)의 (ii)에 의해 이 관계는 $\mathsf{P}$에 속한다. $z$에 대한 관계는 $z$가 CNF의 부호이고 모든 항이 이 관계를 만족한다는 것이므로 다시 LO (4)의 (ii)에 의해 $\mathsf{P}$에 속한다. 항이 없을 때는 LO (4)의 (iii)에 의해 빈 절은 거짓, 빈 CNF는 참이 되어 정의와 맞는다.

(iii) $R(z, g)$를 "$|g| \le |z|$이고, $z$는 어떤 CNF의 부호이며, $v_g$가 그 CNF를 만족한다"로 두면 (ii)와 BF (4)의 (i)에 의해 $R \in \mathsf{P}$이다. $R(z, g)$인 $g$가 있으면 $z \in \mathrm{SAT}$이다. 거꾸로 $z = \langle C \rangle \in \mathrm{SAT}$이면 (1)의 (ii)에 의해 $m(C) \le |z|$이므로, (i)을 $N = m(C)$로 쓰면 $R(z, g)$인 $g$가 있다. NP (2)의 (iii)에 의해 $\mathrm{SAT} \in \mathsf{NP}$이다. $\mathrm{3SAT}$는 $\mathrm{SAT}$와, 모든 절의 길이가 $3$인 CNF의 부호 전체의 교집합이다. 뒤의 언어는 (1)의 (iii)에 의해 $\mathsf{P}$에 속하므로 NP (4)와 (5)에 의해 $\mathrm{3SAT} \in \mathsf{NP}$이다.

**(5)** [[propositional-formula|명제 논리식]]의 (1)에 의해 $\varphi_K$와 $\varphi_C$는 논리식이다. 아래의 번호는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. (2)의 (ii), (iii)에 의해 $v \models \lambda(l)$인 것은 정확히 $v$가 $l$을 만족할 때이다. $r$에 대한 [[mathematical-induction|귀납법]]으로, $r$번 바꾼 논리식을 $v$가 만족하는 것은 정확히 $l_1, \dots, l_r$ 가운데 $v$가 만족하는 것이 있을 때이다. $r = 0$이면 (2)의 (i)에 의해 $v \not\models \bot$이고, 다음 단계는 (2)의 (v)이다. 따라서 $v \models \varphi_K$인 것은 정확히 $v$가 $K$를 만족할 때이다. 같은 방법으로 $j$에 대한 귀납법을 쓰되 (2)의 (i)의 $v \models \top$과 (2)의 (iv)를 쓰면 $\varphi_C$에 대한 말을 얻는다.

**(6)** $W_r$의 원소는 [[formal-language|언어와 언어의 연산]]의 (2)의 (ii)에 의해 $2^r$개이므로 절은 $2^r$개 이하이다. 절의 길이와 번호는 정의에서 보인다. $h' = v(p_1) \cdots v(p_r) \in W_r$로 두자. $v$가 $K_h$의 $i$번째 리터럴을 만족한다는 것은, $h(i) = 1$이면 $v(p_i) = 0$이고 $h(i) = 0$이면 $v(p_i) = 1$이라는 것이다. 곧 $h'(i) \ne h(i)$이다. 따라서 $v$가 $K_h$를 만족하는 것은 정확히 $h'(i) \ne h(i)$인 $i$가 있을 때이고, 길이가 같으므로 이것은 $h' \ne h$와 같다. $v$가 $C_b$를 만족하는 것은 정확히 $b(h) = 0$인 모든 $h$에서 $h' \ne h$일 때, 곧 $b(h') = 1$일 때이다. $r = 0$이어도 이 논증은 그대로이다. 그때 $W_0 = \{\varepsilon\}$이고 $K_\varepsilon$은 빈 절이다.

마지막 말은 $1 \le i \le r$에서 $v'(p_i) = v(p_{\alpha(i)})$이고 $i > r$에서 $v'(p_i) = F$인 할당 $v'$에 (3)의 (iv)와 앞의 결과를 쓴 것이다.
:::

## 예시와 반례

:::example[세 절로 된 CNF 의 부호]
$C$의 절이 차례로 다음과 같다고 합시다.
$$
\begin{aligned}
K_1 &: (\mathtt{+}, 1), (\mathtt{-}, 3) \\
K_2 &: (\mathtt{-}, 1) \\
K_3 &: (\mathtt{+}, 2), (\mathtt{+}, 2), (\mathtt{+}, 3)
\end{aligned}
$$
절의 부호는 $\mathtt{+}1\mathtt{,}\mathtt{-}111\mathtt{,}$과 $\mathtt{-}1\mathtt{,}$과 $\mathtt{+}11\mathtt{,}\mathtt{+}11\mathtt{,}\mathtt{+}111\mathtt{,}$입니다. 각각의 뒤에 $\mathtt{;}$를 붙여 이으면 $\langle C \rangle$입니다. 길이는 절마다 $1$씩 $3$에, 리터럴에서 $3 + 5 + 3 + 4 + 4 + 5 = 24$를 더한 $27$입니다. $m(C) = 3$입니다.

$K_2$ 때문에 $v(p_1) = F$여야 하고, 그러면 $K_1$ 때문에 $v(p_3) = F$여야 하며, 그러면 $K_3$ 때문에 $v(p_2) = T$여야 합니다. 그래서 길이 $3$인 $g$ 가운데 $v_g$가 $C$를 만족하는 것은 $010$ 하나입니다. $\langle C \rangle \in \mathrm{SAT}$이지만 $K_1$의 길이가 $2$이므로 $\langle C \rangle \notin \mathrm{3SAT}$입니다.
:::

:::example[두 비트가 다르다는 조건]
$r = 2$이고 $b(01) = b(10) = 1$, $b(00) = b(11) = 0$이라 합시다. $b(h) = 0$인 $h$는 $00$과 $11$이므로 $C_b$의 절은 $(\mathtt{+}, 1), (\mathtt{+}, 2)$와 $(\mathtt{-}, 1), (\mathtt{-}, 2)$입니다. 앞의 절은 "둘 다 $0$은 아니다", 뒤의 절은 "둘 다 $1$은 아니다"입니다.

$\alpha(1) = \alpha(2) = 5$로 번호를 바꾸면 절은 $(\mathtt{+}, 5), (\mathtt{+}, 5)$와 $(\mathtt{-}, 5), (\mathtt{-}, 5)$가 됩니다. $p_5$의 값이 자기 자신과 다르다는 조건이므로 만족하는 할당이 없습니다. (6)에서 $b(v(p_5) v(p_5))$는 늘 $0$입니다.
:::

:::counterexample[빈 CNF 와 빈 절 하나로 된 CNF]
빈 CNF의 부호는 $\varepsilon$이고, 빈 절 하나로 된 CNF의 부호는 길이 $1$인 단어 $\mathtt{;}$입니다. 앞의 것은 모든 할당이 만족하므로 $\varepsilon \in \mathrm{SAT}$이고, 뒤의 것은 어느 할당도 만족하지 않으므로 $\mathtt{;} \notin \mathrm{SAT}$입니다. 두 CNF에서 모두 나오는 번호가 하나도 없습니다. 나오는 번호가 없다고 해서 만족가능하다거나 만족가능하지 않다고 말할 수 없습니다. $r = 0$일 때의 (6)이 바로 이 둘입니다. $b(\varepsilon) = 1$이면 빈 CNF이고 $b(\varepsilon) = 0$이면 빈 절 하나입니다.
:::

:::counterexample[CNF 의 부호가 아닌 단어]
$\mathtt{+}1$은 끝에 $\mathtt{;}$가 없고, $\mathtt{+}1\mathtt{;}$는 절의 부호가 되어야 할 $\mathtt{+}1$의 끝에 $\mathtt{,}$가 없습니다. $\mathtt{+}\mathtt{,}\mathtt{;}$는 리터럴의 번호가 $0$이 되어 부호가 아니고, $1\mathtt{,}\mathtt{;}$는 리터럴의 첫 글자가 $\mathtt{+}$도 $\mathtt{-}$도 아닙니다. 이런 단어는 만족가능한지 물을 CNF가 없으므로 $\mathrm{SAT}$에 속하지 않습니다.
:::

## 확인 질문

:::check[한 절에 양의 리터럴과 음의 리터럴이 같은 번호로 함께 있으면 그 절을 만족하지 않는 할당이 있을까요?]
없습니다. 번호가 $i$라 하면 $v(p_i) = T$일 때는 $(\mathtt{+}, i)$를, $v(p_i) = F$일 때는 $(\mathtt{-}, i)$를 만족합니다. 그래서 이런 절을 CNF에서 빼도 만족하는 할당은 그대로입니다.
:::

:::check[SAT 에 속하지 않는 U 위의 단어는 모두 만족가능하지 않은 CNF 의 부호일까요?]
아닙니다. $\mathtt{+}1$처럼 CNF의 부호가 아닌 단어도 $\mathrm{SAT}$에 속하지 않습니다. 다만 부호인지는 (1)의 (iii)에 의해 다항 시간에 가려낼 수 있습니다.
:::

:::check[r = 3 이고 b 의 값이 111 에서만 1 이면 만드는 CNF 의 절은 몇 개일까요? 더 짧은 CNF 로 적을 수 있을까요?]
$b(h) = 0$인 $h$가 $7$개이므로 $C_b$의 절은 $7$개입니다. 같은 조건을 길이 $1$인 절 $(\mathtt{+}, 1)$, $(\mathtt{+}, 2)$, $(\mathtt{+}, 3)$의 세 개로도 적을 수 있습니다. (6)은 언제나 통하는 방법이지 가장 짧은 방법은 아닙니다.
:::
