---
title: 명제 논리식의 만족가능 문제
title_en: The Satisfiability Problem for Propositional Formulas
aliases: [명제 논리식의 부호, 체이틴 변환, FSAT, TAUT, 항진식 문제, 논리식의 값 계산, Tseitin transformation, formula satisfiability, tautology problem, formula evaluation]
kind: theorem
field: computer-science
msc: ["68Q17", "03B05"]
level: undergrad
summary: 명제 논리식을 단어로 적고, 부호와 할당에서 논리식의 값을 다항 시간에 계산한다. 부분식이 시작하는 자리마다 새 변수를 하나씩 두면, 논리식을 만족가능성이 같고 절의 길이가 3 이하인 논리곱 표준형으로 다항 시간에 옮길 수 있다. 따라서 만족가능한 논리식의 언어는 NP 완전이고, 항진식의 언어는 coNP 완전이다.
requires: [cnf-formula, three-sat-is-np-complete, cook-levin-theorem, np-complete-language, polynomial-time-reduction, class-np, polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, basic-polynomial-time-functions, polynomial-time-list-operations, turing-machine, time-and-space-of-a-turing-machine, formal-language, propositional-formula, recursion-on-propositional-formulas, subformula-and-occurring-variables, truth-assignment, truth-value-depends-only-on-occurring-variables, tautology-and-satisfiable-formula, mathematical-induction]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Circuit/Boolean/Tseitin.lean:88 (tseitinClause), 106 (forall_eval_tseitinClause_iff), 131 (tseitinCNF), 143 (eval_tseitinCNF_eq_true_iff), 214 (tseitinSatCNF), 241 (satisfiable_tseitinSatCNF_iff)"
    checked: original
    note: "출처는 논리식이 아니라 불 회로를 옮긴다. 게이트마다 변수를 하나씩 두고 그 값이 게이트의 값과 같다는 절을 적는 것이 이 항목의 (4)와 같은 방법이다. 출처는 짧은 절에 리터럴을 겹쳐 적어 절의 길이를 모두 3 으로 맞추고, 이 항목은 길이 3 이하로 두었다가 (5)의 (ii)에서 맞춘다. 출처의 게이트에는 조건문이 없다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:26719 (def:sat), 26744–26758 (prop:satinnp 와 증명), 26760–26798 (풀이 예), 27225–27229 (연습문제)"
    checked: original
    note: "출처의 SAT 는 논리식 전체에 대한 언어이고, 이 항목의 FSAT 에 해당한다. 할당을 대입해 논리식을 아래에서 위로 계산한다는 것이 (2)의 값 계산이다. 이 항목은 그 계산을 단어를 끝에서부터 읽는 재귀로 적는다. 예시 '끝에서부터 값을 쌓기'는 논리식의 나무에서 아래부터 값을 구하는 출처의 풀이 예, 연습문제와 같은 발상이다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Komplexität, 02_komplexitaet.tex:923–926 (SAT 의 정의), 969–989 (진리표에서 KNF 를 얻는 정리와 증명), 1199–1332 (Satz von Cook und Levin); Berechenbarkeit, 01_berechenbarkeit.tex:1601–1607 (항진식의 집합에 대한 참고)"
    checked: original
    note: "출처의 SAT 는 논리식 전체에 대한 언어여서 이 항목의 FSAT 에 해당하고, 출처는 그 NP 완전성을 기계의 계산에서 바로 증명한다. KNF 를 얻는 정리는 값이 거짓인 줄마다 절을 하나씩 두어 동치인 KNF 를 만든다. 직관에서 견주는 방법이 이것이다. 뒤의 참고는 명제 논리의 항진식 전체를 NP 완전이라고 적는데, 이 항목이 증명하는 것은 coNP 완전이다."
  - ref: barak-introduction-tcs
    loc: "lec_13_Cook_Levin.md:472–502 (#threenand-sat-thm 과 증명)"
    checked: original
    note: "출처는 NAND 의 식에서 줄마다 값이 앞의 두 값의 NAND 와 같다는 것을 절 셋으로 적는다. 부분식마다 새 변수를 두고 그 값을 절로 적는 (4)와 같은 방법이다. 출처는 나무가 아니라 앞의 값을 여러 번 쓸 수 있는 식의 열을 옮긴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
명제 논리의 기호 $\bot$, $\neg$, $\land$, $\lor$, $\to$, 명제 변수 $p_n$($n \ge 1$), 논리식, 두 자리 연결사 $\ast$는 [[propositional-formula|명제 논리식]], 할당 $v$와 $\overline{v}(A)$, $v \models A$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]], 만족가능한 논리식과 항진식은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]], 논리식에 나오는 변수는 [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 것이다. 할당의 값은 $1$과 $0$으로 적는다. 리터럴 $(s, i)$, 절, CNF $C$, $m(C)$, 부호 $\langle C \rangle \in U^*$, 할당 $v_g$, 논리식 $\varphi_C$, $\mathrm{SAT}$는 [[cnf-formula|논리곱 표준형과 그 부호]], $\widehat{C}$와 함수 $h$는 [[three-sat-is-np-complete|3SAT 의 NP 완전성]]의 것이다. $\mathsf{FP}$, $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$, $\mathsf{coNP}$는 [[class-np|증명서와 NP]], 환원은 [[polynomial-time-reduction|다항 시간 환원]], NP 완전과 coNP 완전은 [[np-complete-language|NP 완전 언어]]의 것이다. 글자 $1$과 $\mathtt{;}$는 [[turing-machine|튜링 기계]], 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어는 [[formal-language|언어와 언어의 연산]]의 것이다.

**논리식의 부호.** 다음 정수에 이름을 붙이고, 이것들과 $1$로 된 입력 알파벳을 $G$로 쓴다.

| 글자 | $\dot{p}$ | $\dot{\bot}$ | $\dot{\neg}$ | $\dot{\land}$ | $\dot{\lor}$ | ${\dot{\to}}$ |
|---|---|---|---|---|---|---|
| 정수 | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |

$\ast$가 $\land$, $\lor$, $\to$이면 $\dot{\ast}$는 차례로 $\dot{\land}$, $\dot{\lor}$, ${\dot{\to}}$이다. 논리식 $A$의 **부호**(code) $\langle A \rangle \in G^*$를 [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (3)에 의해 다음으로 정한다.
$$
\begin{gathered}
\langle \bot \rangle = \dot{\bot}, \quad \langle p_n \rangle = \dot{p} 1^n, \\
\langle \neg A \rangle = \dot{\neg} \langle A \rangle, \\
\langle (A \ast B) \rangle = \dot{\ast} \langle A \rangle \langle B \rangle
\end{gathered}
$$
이 항목에서 꺾쇠는 늘 부호를 뜻하고, 기호를 늘어놓은 기호열을 뜻하지 않는다. $A$를 폴란드 표기로 적은 기호열에서 기호를 하나씩 글자로 바꾸고 $p_n$만 $\dot{p}1^n$으로 바꾼 단어가 $\langle A \rangle$이다.

**FSAT와 TAUT.** 만족가능한 논리식의 부호 전체의 언어를 $\mathrm{FSAT} \subseteq G^*$, 항진식의 부호 전체의 언어를 $\mathrm{TAUT} \subseteq G^*$로 쓴다.

다음이 성립한다. $A$는 논리식, $v$는 할당이고 $z \in G^*$, $g \in \{0, 1\}^*$이다.

1. (부호의 문법)
   - (i) 논리식의 유한한 열 $A_1, \dots, A_k$($k \ge 0$)는 단어 $\langle A_1 \rangle \cdots \langle A_k \rangle$에서 하나로 정해진다. 특히 $A$는 $\langle A \rangle$에서 하나로 정해진다.
   - (ii) $p_n$이 $A$에 나오면 $n < |\langle A \rangle|$이다.
   - (iii) 논리식의 부호 전체의 언어는 $\mathsf{P}$에 속한다.
2. (값 계산) $z = \langle A \rangle$이면 $\overline{v_g}(A)$를 글자 $1$ 또는 $0$으로 적은 것이고, $z$가 논리식의 부호가 아니면 $\varepsilon$인 함수 $\operatorname{tv} : G^* \times \{0, 1\}^* \to \{0, 1\}^*$는 $\mathsf{FP}$의 원소이다. 따라서 "$z$는 어떤 논리식의 부호이고 $v_g$가 그 논리식을 만족한다"는 $\mathsf{P}$에 속한다.
3. (자리의 부분식) $z = \langle A \rangle$, $N = |z|$이고 $I = \{i : 1 \le i \le N,\ z(i) \ne 1\}$이라 하자.
   - (i) $i \in I$이면 단어 $z(i) z(i+1) \cdots z(N)$은 하나 이상의 논리식의 부호를 차례로 이은 것이다. 그 첫째 논리식을 $B_i$로 쓰고 **자리 $i$의 부분식**이라 한다. $B_1 = A$이다.
   - (ii) $z(i) = \dot{p}$이면 $B_i = p_n$이고, $n$은 자리 $i$ 바로 뒤에 이어진 $1$의 개수이다. $z(i) = \dot{\bot}$이면 $B_i = \bot$이다. $z(i) = \dot{\neg}$이면 $i + 1 \in I$이고 $B_i = \neg B_{i+1}$이다. $z(i) = \dot{\ast}$이면 $i + 1 \in I$이고, $r(i) = i + 1 + |\langle B_{i+1} \rangle|$로 둘 때 $r(i) \in I$이고 $B_i = (B_{i+1} \ast B_{r(i)})$이다.
   - (iii) $z(i) = \dot{\ast}$이면 $1^{r(i)}$이고 아니면 $\varepsilon$인, $(z, 1^i)$의 함수가 $\mathsf{FP}$에 있다.
4. (부분식마다 변수 하나) (3)의 $z$, $N$, $I$에서 $i \in I$마다 리터럴 $(\mathtt{+}, N + i)$를 $\mathtt{+}y_i$로, $(\mathtt{-}, N + i)$를 $\mathtt{-}y_i$로 줄여 쓴다. $i \in I$를 작은 것부터 늘어놓아 다음 표의 절을 차례로 적고, 끝에 절 $(\mathtt{+}y_1)$을 적은 CNF를 $C_A$라 하자. 표에서 $r = r(i)$이고, $\pm p_n$은 리터럴 $(\pm, n)$이며, 절은 괄호로 묶었다.

   | $z(i)$ | 절 |
   |---|---|
   | $\dot{p}$, $B_i = p_n$ | $(\mathtt{-}y_i, \mathtt{+}p_n)$, $(\mathtt{+}y_i, \mathtt{-}p_n)$ |
   | $\dot{\bot}$ | $(\mathtt{-}y_i)$ |
   | $\dot{\neg}$ | $(\mathtt{-}y_i, \mathtt{-}y_{i+1})$, $(\mathtt{+}y_i, \mathtt{+}y_{i+1})$ |
   | $\dot{\land}$ | $(\mathtt{-}y_i, \mathtt{+}y_{i+1})$, $(\mathtt{-}y_i, \mathtt{+}y_r)$, $(\mathtt{+}y_i, \mathtt{-}y_{i+1}, \mathtt{-}y_r)$ |
   | $\dot{\lor}$ | $(\mathtt{+}y_i, \mathtt{-}y_{i+1})$, $(\mathtt{+}y_i, \mathtt{-}y_r)$, $(\mathtt{-}y_i, \mathtt{+}y_{i+1}, \mathtt{+}y_r)$ |
   | ${\dot{\to}}$ | $(\mathtt{+}y_i, \mathtt{+}y_{i+1})$, $(\mathtt{+}y_i, \mathtt{-}y_r)$, $(\mathtt{-}y_i, \mathtt{-}y_{i+1}, \mathtt{+}y_r)$ |

   - (i) $C_A$의 절의 길이는 $1$ 이상 $3$ 이하이고, 절은 $3N + 1$개 이하이며, $m(C_A) \le 2N$이다.
   - (ii) $v$가 $C_A$를 만족하는 것은 정확히, $v \models A$이고 모든 $i \in I$에서 $v(p_{N+i}) = \overline{v}(B_i)$일 때이다.
   - (iii) $v$와 값이 다른 변수가 모두 $p_{N+i}$($i \in I$) 가운데 있는 할당 $v'$을 생각하자($v' = v$도 된다). 그 가운데 $C_A$를 만족하는 것은 $v \models A$이면 정확히 하나이고, $v \not\models A$이면 없다.
   - (iv) $A$가 만족가능한 것은 정확히 $C_A$가 만족가능할 때이다.
5. (환원)
   - (i) $z = \langle A \rangle$이면 $\langle C_A \rangle$이고 $z$가 논리식의 부호가 아니면 $\mathtt{;}$인 함수 $t : G^* \to U^*$는 $\mathsf{FP}$의 원소이고, $\mathrm{FSAT}$를 $\mathrm{SAT}$로 다항 시간에 환원한다.
   - (ii) $\widehat{C_A}$는 $C_A$의 절에 리터럴을 겹쳐 적어 길이를 모두 $3$으로 맞춘 것이고, 두 CNF를 같은 할당이 만족한다. $z$에서 값이 $h(t(z))$인 함수는 $\mathrm{FSAT}$를 $\mathrm{3SAT}$로 다항 시간에 환원한다.
   - (iii) $x = \langle C \rangle$이면 $\langle \varphi_C \rangle$이고 $x \in U^*$가 CNF의 부호가 아니면 $\dot{\bot}$인 함수는 $\mathsf{FP}$의 원소이고, $\mathrm{SAT}$를 $\mathrm{FSAT}$로 다항 시간에 환원한다.
6. (완전성) $\mathrm{FSAT}$는 NP 완전이고 $\mathrm{TAUT}$는 coNP 완전이다.
7. (큰 물음과의 관계) $\mathrm{FSAT} \in \mathsf{P}$, $\mathrm{TAUT} \in \mathsf{P}$, $\mathsf{P} = \mathsf{NP}$는 서로 같은 말이다. $\mathrm{TAUT} \in \mathsf{NP}$인 것은 정확히 $\mathsf{NP} = \mathsf{coNP}$일 때이다.
:::

:::english
The symbols $\bot$, $\neg$, $\land$, $\lor$, $\to$ of propositional logic, the propositional variables $p_n$ ($n \ge 1$), formulas and binary connectives $\ast$ are as in "Propositional Formula"; assignments $v$, $\overline{v}(A)$ and $v \models A$ are as in "Truth Assignment and the Truth Value of a Formula"; satisfiable formulas and tautologies are as in "Tautologies and Satisfiable Formulas"; the variables occurring in a formula are as in "Subformulas and Occurring Variables". The values of assignments are written $1$ and $0$. Literals $(s, i)$, clauses, CNFs $C$, $m(C)$, codes $\langle C \rangle \in U^*$, the assignments $v_g$, the formula $\varphi_C$ and $\mathrm{SAT}$ are as in "Conjunctive Normal Forms and Their Codes", and $\widehat{C}$ and the function $h$ are as in "NP-Completeness of 3SAT". $\mathsf{FP}$ and $\mathsf{P}$ are as in "Polynomial-Time Functions and the Class P", $\mathsf{NP}$ and $\mathsf{coNP}$ are as in "Certificates and the Class NP", reductions are as in "Polynomial-Time Reduction", and NP-completeness and coNP-completeness are as in "NP-Complete Languages". The letters $1$ and $\mathtt{;}$ are those of "Turing Machine", input alphabets are as in "Time and Space of a Turing Machine", and words are as in "Languages and Operations on Languages".

**Codes of formulas.** We name the following integers, and write $G$ for the input alphabet consisting of them and $1$.

| Letter | $\dot{p}$ | $\dot{\bot}$ | $\dot{\neg}$ | $\dot{\land}$ | $\dot{\lor}$ | ${\dot{\to}}$ |
|---|---|---|---|---|---|---|
| Integer | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |

If $\ast$ is $\land$, $\lor$, $\to$, then $\dot{\ast}$ is $\dot{\land}$, $\dot{\lor}$, ${\dot{\to}}$ respectively. The **code** $\langle A \rangle \in G^*$ of a formula $A$ is defined by recursion on formulas as follows.
$$
\begin{gathered}
\langle \bot \rangle = \dot{\bot}, \quad \langle p_n \rangle = \dot{p} 1^n, \\
\langle \neg A \rangle = \dot{\neg} \langle A \rangle, \\
\langle (A \ast B) \rangle = \dot{\ast} \langle A \rangle \langle B \rangle
\end{gathered}
$$
In this article angle brackets always denote codes and never the string listing given symbols. The word $\langle A \rangle$ is obtained from the string of $A$ in Polish notation by replacing each symbol by its letter, except that $p_n$ is replaced by $\dot{p}1^n$.

**FSAT and TAUT.** The language of the codes of all satisfiable formulas is written $\mathrm{FSAT} \subseteq G^*$, and the language of the codes of all tautologies is written $\mathrm{TAUT} \subseteq G^*$.

The following hold. Here $A$ is a formula, $v$ is an assignment, $z \in G^*$ and $g \in \{0, 1\}^*$.

1. (Grammar of codes)
   - (i) A finite sequence of formulas $A_1, \dots, A_k$ ($k \ge 0$) is uniquely determined by the word $\langle A_1 \rangle \cdots \langle A_k \rangle$. In particular $A$ is uniquely determined by $\langle A \rangle$.
   - (ii) If $p_n$ occurs in $A$, then $n < |\langle A \rangle|$.
   - (iii) The language of all codes of formulas belongs to $\mathsf{P}$.
2. (Evaluation) The function $\operatorname{tv} : G^* \times \{0, 1\}^* \to \{0, 1\}^*$ whose value is $\overline{v_g}(A)$, written as the letter $1$ or $0$, if $z = \langle A \rangle$, and $\varepsilon$ if $z$ is not the code of a formula, is an element of $\mathsf{FP}$. Hence "$z$ is the code of some formula and $v_g$ satisfies that formula" belongs to $\mathsf{P}$.
3. (The subformula at a position) Let $z = \langle A \rangle$, $N = |z|$ and $I = \{i : 1 \le i \le N,\ z(i) \ne 1\}$.
   - (i) If $i \in I$, the word $z(i) z(i+1) \cdots z(N)$ is the concatenation of the codes of one or more formulas in order. The first of these formulas is written $B_i$ and called the **subformula at position $i$**. $B_1 = A$.
   - (ii) If $z(i) = \dot{p}$, then $B_i = p_n$, where $n$ is the number of consecutive letters $1$ immediately after position $i$. If $z(i) = \dot{\bot}$, then $B_i = \bot$. If $z(i) = \dot{\neg}$, then $i + 1 \in I$ and $B_i = \neg B_{i+1}$. If $z(i) = \dot{\ast}$, then $i + 1 \in I$, and with $r(i) = i + 1 + |\langle B_{i+1} \rangle|$ we have $r(i) \in I$ and $B_i = (B_{i+1} \ast B_{r(i)})$.
   - (iii) $\mathsf{FP}$ contains a function of $(z, 1^i)$ whose value is $1^{r(i)}$ if $z(i) = \dot{\ast}$ and $\varepsilon$ otherwise.
4. (One variable for each subformula) For $z$, $N$, $I$ as in (3) and $i \in I$, abbreviate the literal $(\mathtt{+}, N + i)$ as $\mathtt{+}y_i$ and $(\mathtt{-}, N + i)$ as $\mathtt{-}y_i$. Let $C_A$ be the CNF obtained by listing $i \in I$ in increasing order, writing the clauses of the following table in turn, and writing the clause $(\mathtt{+}y_1)$ at the end. In the table $r = r(i)$, $\pm p_n$ is the literal $(\pm, n)$, and clauses are enclosed in parentheses.

   | $z(i)$ | Clauses |
   |---|---|
   | $\dot{p}$, $B_i = p_n$ | $(\mathtt{-}y_i, \mathtt{+}p_n)$, $(\mathtt{+}y_i, \mathtt{-}p_n)$ |
   | $\dot{\bot}$ | $(\mathtt{-}y_i)$ |
   | $\dot{\neg}$ | $(\mathtt{-}y_i, \mathtt{-}y_{i+1})$, $(\mathtt{+}y_i, \mathtt{+}y_{i+1})$ |
   | $\dot{\land}$ | $(\mathtt{-}y_i, \mathtt{+}y_{i+1})$, $(\mathtt{-}y_i, \mathtt{+}y_r)$, $(\mathtt{+}y_i, \mathtt{-}y_{i+1}, \mathtt{-}y_r)$ |
   | $\dot{\lor}$ | $(\mathtt{+}y_i, \mathtt{-}y_{i+1})$, $(\mathtt{+}y_i, \mathtt{-}y_r)$, $(\mathtt{-}y_i, \mathtt{+}y_{i+1}, \mathtt{+}y_r)$ |
   | ${\dot{\to}}$ | $(\mathtt{+}y_i, \mathtt{+}y_{i+1})$, $(\mathtt{+}y_i, \mathtt{-}y_r)$, $(\mathtt{-}y_i, \mathtt{-}y_{i+1}, \mathtt{+}y_r)$ |

   - (i) The clauses of $C_A$ have length at least $1$ and at most $3$, there are at most $3N + 1$ of them, and $m(C_A) \le 2N$.
   - (ii) $v$ satisfies $C_A$ if and only if $v \models A$ and $v(p_{N+i}) = \overline{v}(B_i)$ for every $i \in I$.
   - (iii) Consider the assignments $v'$ such that every variable at which $v'$ and $v$ differ is one of the $p_{N+i}$ ($i \in I$); $v' = v$ is allowed. Exactly one of them satisfies $C_A$ if $v \models A$, and none does if $v \not\models A$.
   - (iv) $A$ is satisfiable if and only if $C_A$ is satisfiable.
5. (Reductions)
   - (i) The function $t : G^* \to U^*$ with value $\langle C_A \rangle$ if $z = \langle A \rangle$, and $\mathtt{;}$ if $z$ is not the code of a formula, is an element of $\mathsf{FP}$ and reduces $\mathrm{FSAT}$ to $\mathrm{SAT}$ in polynomial time.
   - (ii) $\widehat{C_A}$ is obtained from $C_A$ by repeating literals in its clauses so that all lengths become $3$, and the same assignments satisfy the two CNFs. The function with value $h(t(z))$ at $z$ reduces $\mathrm{FSAT}$ to $\mathrm{3SAT}$ in polynomial time.
   - (iii) The function with value $\langle \varphi_C \rangle$ if $x = \langle C \rangle$, and $\dot{\bot}$ if $x \in U^*$ is not the code of a CNF, is an element of $\mathsf{FP}$ and reduces $\mathrm{SAT}$ to $\mathrm{FSAT}$ in polynomial time.
6. (Completeness) $\mathrm{FSAT}$ is NP-complete and $\mathrm{TAUT}$ is coNP-complete.
7. (Relation to the big questions) $\mathrm{FSAT} \in \mathsf{P}$, $\mathrm{TAUT} \in \mathsf{P}$ and $\mathsf{P} = \mathsf{NP}$ are equivalent. $\mathrm{TAUT} \in \mathsf{NP}$ if and only if $\mathsf{NP} = \mathsf{coNP}$.
:::

## 직관

긴 계산식의 답을 맞게 구했는지 선생님이 확인한다고 합시다. 답만 적혀 있으면 처음부터 다시 계산해야 합니다. 중간 결과를 줄마다 적어 두었다면 확인할 것은 "이 줄은 위의 두 줄에서 바르게 나왔는가" 하나뿐이고, 줄마다 따로 볼 수 있습니다. (4)의 새 변수가 이 중간 결과입니다. 변수 $y_i$는 "자리 $i$에서 시작하는 부분식의 값"이고, 표의 절들은 그 값이 바로 아래의 부분식들의 값에서 바르게 나왔다는 말입니다. 끝의 절 $(\mathtt{+}y_1)$은 전체의 값이 참이라는 요구입니다.

새 변수 없이 같은 뜻의 논리곱 표준형을 만드는 방법도 있습니다. [[cnf-formula|논리곱 표준형과 그 부호]]의 (6)처럼 값이 거짓이 되는 줄마다 절을 하나씩 적으면 됩니다. 그런데 $(p_1 \land p_2) \lor (p_3 \land p_4) \lor \cdots$처럼 짝 $n$개를 이은 논리식은 값이 거짓인 줄이 $3^n$개입니다. 짝마다 둘 다 참인 경우만 빼면 되기 때문입니다. $n = 10$이면 이 방법의 절은 $59049$개이고, (4)의 $C_A$의 절은 $98$개입니다. 대신 $C_A$는 $A$와 뜻이 같은 식이 아닙니다. 둘이 나누어 갖는 것은 만족가능하다는 성질이고, (4)의 (iii)이 말하듯 $A$의 답 하나마다 새 변수의 값이 꼭 한 가지씩 따라옵니다.

부호는 괄호가 없어서 처음 보면 어디서 끊어 읽을지 막막합니다. 끝에서부터 읽으면 쉽습니다. 변수를 만나면 그 값을 쌓아 두고, 연결사를 만나면 맨 위의 하나나 둘을 꺼내 계산한 값을 다시 쌓습니다. 연결사가 앞에 있으므로, 연결사를 만날 때는 그 뒤의 부분식들의 값이 이미 준비되어 있습니다. (2)의 증명은 이 절차를 그대로 적은 것입니다.

(6)의 두 언어는 물음의 모양이 다릅니다. 만족가능하다는 것은 "맞는 할당이 있다"이고, 그 할당이 증명서가 됩니다. 항진식이라는 것은 "모든 할당이 맞다"이고, 틀린 할당 하나가 항진식이 아니라는 증명서가 됩니다. 항진식이라는 것 자체에도 늘 짧은 증명서가 있는지는 (7)에 의해 $\mathsf{NP} = \mathsf{coNP}$인지를 묻는 것과 같고, 답은 알려져 있지 않습니다.

## 증명

:::idea
단어를 끝에서부터 읽으며 값을 쌓는 재귀 하나로 부호인지의 판정, 유일한 읽기, 값 계산을 함께 얻는다. 쌓인 값의 개수는 남은 단어에 들어 있는 논리식의 개수이므로, 이 개수가 처음으로 줄어드는 자리가 둘째 부분식이 시작하는 자리이다. 부분식마다 변수를 두고 값이 바르다는 것을 절로 적으면 환원이 된다.
:::

:::hint[1. 글자 하나를 앞에 붙이면]
단어 $z'$이 논리식 $k$개의 부호를 이은 것이라 하자. $\dot{\bot}z'$, $\dot{\neg}z'$, $\dot{\land}z'$은 각각 몇 개의 논리식의 부호를 이은 것인가? 언제 그런 단어가 되지 않는가?
:::

:::hint[2. 둘째 부분식이 시작하는 자리]
자리 $i$에 두 자리 연결사가 있다. 자리 $i + 1$부터의 단어에 들어 있는 논리식의 개수를 세고, 자리를 하나씩 뒤로 옮기며 다시 세어 보자. 첫째 부분식의 안에 있을 때와 막 지났을 때의 개수는 어떻게 다른가?
:::

:::hint[3. 절이 하는 말]
표의 한 줄에 있는 절을 모두 만족하는 것은 $y_i$의 값이 무엇이라는 말인가? 자리 $i$가 큰 것부터 차례로 따져 보자.
:::

:::proof
[[cnf-formula|논리곱 표준형과 그 부호]]의 번호는 "CF", [[three-sat-is-np-complete|3SAT 의 NP 완전성]]의 번호는 "TS", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[class-np|증명서와 NP]]의 번호는 "NP", [[np-complete-language|NP 완전 언어]]의 번호는 "NC"를 붙여 인용한다. 상수, 합성, 경우 나누기, 논리 연산, 이어 붙이기는 PF (6)의 (i)–(iii)과 CL (1)–(4)에 의하며 다시 적지 않는다.

**끝에서부터 읽기.** 수 $c$와 논리식의 열 $A_1, \dots, A_k$($k \ge 0$)에 대하여 $z = 1^c \langle A_1 \rangle \cdots \langle A_k \rangle$이면 $z$가 $(c; A_1, \dots, A_k)$ **꼴**이라 하자. 부호의 첫 글자는 $1$이 아니다. 첫 글자는 논리식이 $p_n$, $\bot$, $\neg B$, $(B \ast C)$ 가운데 어느 것인지에 따라 $\dot{p}$, $\dot{\bot}$, $\dot{\neg}$, $\dot{\ast}$이고, [[propositional-formula|명제 논리식]]의 (3)에 의해 이 넷 가운데 정확히 하나이다. 따라서 $c$는 $z$의 앞에 이어진 $1$의 개수이다.

$a \in G$이고 $z' \in G^*$일 때 $az'$과 $z'$의 꼴은 다음과 같이 대응한다. 왼쪽 꼴이면 오른쪽 꼴이고, 거꾸로도 그렇다.

| $a$ | $az'$의 꼴 | $z'$의 꼴 |
|---|---|---|
| $1$ | $(c + 1; A_1, \dots, A_k)$ | $(c; A_1, \dots, A_k)$ |
| $\dot{p}$ | $(0; p_n, A_2, \dots, A_k)$ | $(n; A_2, \dots, A_k)$, $n \ge 1$ |
| $\dot{\bot}$ | $(0; \bot, A_2, \dots, A_k)$ | $(0; A_2, \dots, A_k)$ |
| $\dot{\neg}$ | $(0; \neg B, A_2, \dots, A_k)$ | $(0; B, A_2, \dots, A_k)$ |
| $\dot{\ast}$ | $(0; (B \ast C), A_2, \dots, A_k)$ | $(0; B, C, A_2, \dots, A_k)$ |

부호의 정의에서 바로 나온다. $a \ne 1$이고 $az'$이 어떤 꼴이면 $c = 0$이고 $k \ge 1$이며, $a$가 $A_1$의 종류를 정하므로 표의 왼쪽 꼴뿐이다.

함수 $f : G^* \times \{0, 1\}^* \to \{0, 1, \#\}^*$를 $f(\varepsilon, g) = \#$과 $f(az', g) = h_a(g, f(z', g))$로 정한다. $h_a(g, w)$는 다음과 같다. $w = \varepsilon$이면 $\varepsilon$이다. $w \ne \varepsilon$이면 $c = |\operatorname{before}_{\#}(w)|$, $\sigma = \operatorname{after}_{\#}(w)$로 두고 다음 표를 따르며, 표의 조건이 맞지 않으면 $\varepsilon$이다. $b_1$, $b_2$는 $\sigma$의 처음 두 글자이고 모두 $0$ 또는 $1$이어야 한다. $M_\ast$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 표의 함수이다. $\#$은 튜링 기계의 글자이다.

| $a$ | 조건 | $h_a(g, w)$ |
|---|---|---|
| $1$ | | $1w$ |
| $\dot{p}$ | $c \ge 1$ | $\# v_g(p_c) \sigma$ |
| $\dot{\bot}$ | $c = 0$ | $\# 0 \sigma$ |
| $\dot{\neg}$ | $c = 0$, $\sigma = b_1 \sigma'$ | $\# (1 - b_1) \sigma'$ |
| $\dot{\ast}$ | $c = 0$, $\sigma = b_1 b_2 \sigma'$ | $\# M_\ast(b_1, b_2) \sigma'$ |

$\operatorname{before}$와 $\operatorname{after}$는 CL (7), 첫 글자를 읽고 지우는 것은 BF (1)의 (i), (ii)에 의한다. $c \ge 1$일 때 $v_g(p_c) = 1$인 것은 정확히 $\operatorname{at}(g, 1^c) = 1$일 때이고, 이것은 BF (3)의 (ii)에 의한다. 그러므로 $h_a$는 $\mathsf{FP}$의 원소이고, 모든 $g$, $w$에서 $|h_a(g, w)| \le |w| + 1$이다. $a = \dot{p}$일 때 $w$에 $\#$이 나오면 $|\sigma| + 2 \le |w|$이고, 나오지 않으면 $\sigma = \varepsilon$이고 $|w| \ge 1$이기 때문이다. BR (6)에 의해 $f \in \mathsf{FP}$이다.

*주장.* $z$가 어떤 꼴이면 그 꼴은 하나뿐이고, $z$가 $(c; A_1, \dots, A_k)$ 꼴이면
$$
f(z, g) = 1^c \# \, \overline{v_g}(A_1) \cdots \overline{v_g}(A_k)
$$
이다. $z$가 어느 꼴도 아니면 $f(z, g) = \varepsilon$이다.

$|z|$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $\varepsilon$은 $c = k = 0$인 꼴뿐이고 $f(\varepsilon, g) = \#$이다. $z = az'$이고 $z'$에서 주장이 성립한다고 하자. $z$가 어떤 꼴이면 $z'$은 앞의 표의 오른쪽 꼴이고, 그 꼴은 하나뿐이므로 $z$의 꼴도 하나뿐이다. 이때 $f(z', g)$는 주장의 단어이고, 진릿값 할당과 논리식의 진릿값의 (1)에 의해 $h_a$가 주는 값이 $z$에 대한 주장의 단어이다. $z$가 어느 꼴도 아니라 하자. $z'$도 어느 꼴이 아니면 $f(z', g) = \varepsilon$이고 $f(z, g) = \varepsilon$이다. $z'$이 $(c; D_1, \dots, D_l)$ 꼴이면 앞의 표에 의해 $a \ne 1$이고, $a = \dot{p}$이며 $c = 0$이거나, $a = \dot{\bot}$이며 $c \ge 1$이거나, $a = \dot{\neg}$이며 $c \ge 1$ 또는 $l = 0$이거나, $a = \dot{\ast}$이며 $c \ge 1$ 또는 $l \le 1$이다. 어느 경우에나 $h_a$의 조건이 맞지 않아 $f(z, g) = \varepsilon$이다.

**(1)** (i) 주장의 유일성에서 나온다. (ii) 나오는 변수의 정의를 따라 논리식에 대한 귀납을 쓴다. $|\langle p_n \rangle| = n + 1$이고, $\neg A$나 $(A \ast B)$의 부호는 $A$, $B$의 부호보다 길다. (iii) $z$가 논리식의 부호인 것은 정확히 $z$가 $(0; A)$ 꼴일 때이고, 주장에 의해 이것은 $f(z, \varepsilon) \in \{\#0, \#1\}$과 같다.

**(2)** $f(z, g) = \#1$이면 $1$, $f(z, g) = \#0$이면 $0$, 다른 경우에는 $\varepsilon$인 함수가 $\operatorname{tv}$이다. 둘째 말은 $\operatorname{tv}(z, g) = 1$이라는 관계이다.

**(3)** (i) $z = \langle A \rangle$는 $(0; A)$ 꼴이다. 꼴의 표에 의해 어떤 꼴인 단어에서 첫 글자를 지운 것도 어떤 꼴이다. 따라서 $z_i = z(i) \cdots z(N)$은 어떤 꼴이다. $z(i) \ne 1$이므로 $c = 0$이고, $z_i \ne \varepsilon$이므로 $k \ge 1$이다. $z_1 = z$이므로 $B_1 = A$이다.

(ii) $z_i$가 $(0; B_i, A_2, \dots, A_k)$ 꼴이라 하자. $z(i) = \dot{p}$, $\dot{\bot}$인 경우는 꼴의 표에서 바로 나온다. $z(i) = \dot{\neg}$이면 $B_i = \neg B$이고 $z_{i+1}$은 $(0; B, A_2, \dots)$ 꼴이다. 특히 $z(i+1) \ne 1$이고 $B = B_{i+1}$이다. $z(i) = \dot{\ast}$이면 $B_i = (B \ast C)$이고 $z_{i+1}$은 $(0; B, C, A_2, \dots)$ 꼴이므로 $B = B_{i+1}$이다. $z_{i+1}$에서 처음의 $\langle B_{i+1} \rangle$를 지운 것이 $z_{r(i)}$이고, 이것은 $(0; C, A_2, \dots)$ 꼴이므로 $r(i) \in I$이고 $C = B_{r(i)}$이다.

(iii) $j \in I$에 대하여 $z_j$의 꼴에 있는 논리식의 개수를 $H(j)$라 하자. 주장에 의해 $H(j)$는 $f(z_j, \varepsilon)$에서 $\#$ 뒤에 있는 단어의 길이이다. $z(i) = \dot{\ast}$이고 $r = r(i)$라 하자. (ii)의 증명에서 $H(i + 1) = H(r) + 1$이다. $i + 1 < j < r$이고 $j \in I$라 하자. $\langle B_{i+1} \rangle$의 $j - i$번째 글자부터 끝까지의 단어를 $u$라 하면 (i)을 $B_{i+1}$에 써서 $u$는 논리식 하나 이상의 부호를 이은 것이고, $z_j = u z_r$이다. 따라서 $H(j) \ge 1 + H(r) = H(i + 1)$이다. 그러므로 $r(i)$는 $i + 1 < j \le N$, $z(j) \ne 1$, $H(j) < H(i + 1)$인 가장 작은 $j$이다. $z_j = \operatorname{drop}(z, 1^{j-1})$이고 $z(j) = \operatorname{at}(z, 1^j)$이므로 BF (3)의 (i), (ii)와 CL (7), BF (4)의 (i)에 의해 이 조건은 $(1^{j-1}, z, 1^i)$에 대한 다항 시간 관계이다. LO (5)의 (i)을 $w$에 $z$를 넣어 쓰면 $1^{r(i)-1}$을 얻는다.

**(4)** (i) 절의 길이와 개수는 표에서 보인다. 나오는 번호는 $N + i \le 2N$이거나 (1)의 (ii)에 의해 $N$보다 작다.

(ii) $i \in I$에 대한 줄의 절들을 모두 만족하는 것은 $v(p_{N+i})$가 다음 값과 같다는 것이다.

| $z(i)$ | 값 |
|---|---|
| $\dot{p}$, $B_i = p_n$ | $v(p_n)$ |
| $\dot{\bot}$ | $0$ |
| $\dot{\neg}$ | $1 - v(p_{N+i+1})$ |
| $\dot{\ast}$ | $M_\ast(v(p_{N+i+1}), v(p_{N+r(i)}))$ |

처음 세 줄은 바로 보인다. $\dot{\land}$의 앞의 두 절은 $y_i$가 참이면 $y_{i+1}$과 $y_r$가 참이라는 것이고, 셋째 절은 $y_{i+1}$과 $y_r$가 참이면 $y_i$가 참이라는 것이다. $\dot{\lor}$의 앞의 두 절은 $y_{i+1}$이나 $y_r$가 참이면 $y_i$가 참이라는 것이고, 셋째 절은 $y_i$가 참이면 둘 가운데 하나가 참이라는 것이다. ${\dot{\to}}$의 앞의 두 절은 $y_{i+1}$이 거짓이거나 $y_r$가 참이면 $y_i$가 참이라는 것이고, 셋째 절은 $y_i$가 참이면 $y_{i+1}$이 거짓이거나 $y_r$가 참이라는 것이다.

(3)의 (ii)와 진릿값 할당과 논리식의 진릿값의 (1)에 의해, 모든 $i \in I$에서 $v(p_{N+i}) = \overline{v}(B_i)$이면 모든 줄의 절이 만족된다. 거꾸로 모든 줄의 절이 만족된다고 하자. $i \in I$, $i \ge N - k$인 모든 $i$에서 $v(p_{N+i}) = \overline{v}(B_i)$라는 것을 $k$에 대한 귀납법으로 보인다. $i + 1$과 $r(i)$는 $i$보다 크고 $N$ 이하이므로 앞 단계의 값을 넣으면 된다. $k = 0$이면 $i = N$이고, 그 뒤에 글자가 없으므로 (3)의 (ii)에 의해 $z(N) = \dot{\bot}$이다. 이때 $v(p_{2N}) = 0 = \overline{v}(\bot)$이다. 끝으로 절 $(\mathtt{+}y_1)$은 $v(p_{N+1}) = 1$이라는 것이고, $v(p_{N+1}) = \overline{v}(B_1) = \overline{v}(A)$이므로 $v \models A$와 같다.

(iii) $B_i$에 나오는 변수의 번호는 (1)의 (ii)에 의해 $|\langle B_i \rangle| \le N$보다 작다. 따라서 [[truth-value-depends-only-on-occurring-variables|진릿값은 나오는 변수에만 달려 있다]]의 (1)에 의해 $\overline{v'}(B_i) = \overline{v}(B_i)$이다. (ii)에 의해 $v'$이 $C_A$를 만족하는 것은 정확히 $v \models A$이고 모든 $i \in I$에서 $v'(p_{N+i}) = \overline{v}(B_i)$일 때이고, 이런 $v'$은 하나이다. (iv)는 (ii)와 (iii)에서 나온다.

**(5)** (i) (1)의 (iii)에 의해 $z$가 부호인지에 따라 경우를 나눌 수 있으므로 $z = \langle A \rangle$라 하자. $1^N$은 BF (2)의 (i)이고, 번호 $N + i$, $N + i + 1$, $N + r(i)$를 적은 $1$의 줄은 $(1^{i-1}, z)$에서 BF (2)의 (i)과 (3)의 (iii)으로 얻는다. $z(i) = \dot{p}$일 때의 $1^n$은 $z_{i+1}$의 앞에 이어진 $1$의 줄이다. 그 길이는 $|z_{i+1}|$에서, 앞에 이어진 $1$을 모두 지운 단어의 길이를 뺀 것이므로 BF (3)의 (iv)와 BF (2)의 (iii)으로 얻는다. 그러므로 $z(i)$에 따라 경우를 나누면, $i \in I$에 대한 줄의 절들의 부호를 이은 단어이고 $i \notin I$이면 $\varepsilon$인 함수가 $(1^{i-1}, z)$에서 $\mathsf{FP}$의 원소이다. LO (2)의 (i)을 $w$에 $1^N$을 넣어 쓰고 끝에 $(\mathtt{+}y_1)$의 부호와 $\mathtt{;}$를 붙이면 CF (1)의 (i)에 의해 $\langle C_A \rangle$이다.

$z = \langle A \rangle$이면 (4)의 (iv)에 의해 $z \in \mathrm{FSAT}$인 것과 $t(z) \in \mathrm{SAT}$인 것은 같다. $z$가 부호가 아니면 $z \notin \mathrm{FSAT}$이고, $\mathtt{;}$는 빈 절 하나로 된 CNF의 부호이므로 $t(z) \notin \mathrm{SAT}$이다.

(ii) $C_A$의 절의 길이는 $1$, $2$, $3$이므로 $\widehat{C}$를 정하는 표에서 새 변수가 생기지 않고, 절마다 나오는 리터럴의 집합이 그대로이다. 따라서 CF (3)의 (ii)에 의해 같은 할당이 만족한다. 나머지는 TS (5)와 [[polynomial-time-reduction|다항 시간 환원]]의 (2)이다.

(iii) $C$의 절이 $K_1, \dots, K_J$이고 $K$가 리터럴 $l_1, \dots, l_k$로 된 절이라 하자. CF (5)의 $\varphi_K$, $\varphi_C$의 정의에서 $k$와 $J$에 대한 귀납법으로 다음을 얻는다.
$$
\begin{aligned}
\langle \varphi_K \rangle &= \dot{\lor}^k \, \dot{\bot} \, \langle \lambda(l_1) \rangle \cdots \langle \lambda(l_k) \rangle, \\
\langle \varphi_C \rangle &= \dot{\land}^J \, \dot{\neg} \dot{\bot} \, \langle \varphi_{K_1} \rangle \cdots \langle \varphi_{K_J} \rangle
\end{aligned}
$$
$\langle \lambda(\mathtt{+}, i) \rangle = \dot{p}1^i$이고 $\langle \lambda(\mathtt{-}, i) \rangle = \dot{\neg}\dot{p}1^i$이므로, $\mathtt{+}$를 $\dot{p}$로, $\mathtt{-}$를 $\dot{\neg}\dot{p}$로, $1$을 $1$로, $\mathtt{,}$를 $\varepsilon$으로 보내는 준동형은 $K$의 부호를 $\langle \lambda(l_1) \rangle \cdots \langle \lambda(l_k) \rangle$로 보낸다. BF (1)의 (iii)에 의해 이 준동형과, $1^k$을 $\dot{\lor}^k$으로 보내는 것은 $\mathsf{FP}$의 원소이고, $1^k$은 LO (1)의 (ii)로 얻는다. 그러므로 $K$의 부호에서 $\langle \varphi_K \rangle$를 얻는 함수는 $\mathsf{FP}$의 원소이다. LO (3)으로 절마다 이 함수를 써서 잇고, CF (2)의 (i)의 $1^J$로 얻은 $\dot{\land}^J \dot{\neg} \dot{\bot}$을 앞에 붙인다. $x$가 CNF의 부호인지는 CF (1)의 (iii)으로 가린다. CF (5)에 의해 $C$가 만족가능한 것과 $\varphi_C$가 만족가능한 것은 같고, 부호가 아닌 $x$는 $\mathrm{SAT}$에, $\dot{\bot}$은 $\mathrm{FSAT}$에 속하지 않는다.

**(6)** *$\mathrm{FSAT}$.* $R(z, g)$를 "$|g| \le |z|$이고 $\operatorname{tv}(z, g) = 1$"로 두면 (2)와 BF (4)의 (i)에 의해 $R \in \mathsf{P}$이다. $R(z, g)$인 $g$가 있으면 $z \in \mathrm{FSAT}$이다. 거꾸로 $z = \langle A \rangle$이고 $v \models A$이면 길이 $|z|$인 단어 $g$를 $g(i) = v(p_i)$로 정한다. (1)의 (ii)에 의해 $A$에 나오는 변수에서 $v_g$와 $v$의 값이 같으므로 $v_g \models A$이고 $R(z, g)$이다. NP (2)의 (iii)에 의해 $\mathrm{FSAT} \in \mathsf{NP}$이다. [[cook-levin-theorem|쿡–레빈 정리]]에 의해 $\mathrm{SAT}$가 NP 완전이므로, (5)의 (iii)과 NC (2)의 (i)에 의해 $\mathrm{FSAT}$는 NP 완전이다.

*$\mathrm{TAUT}$.* $z = \langle A \rangle$가 $\mathrm{TAUT}$에 속하는 것은 정확히 $|g| \le |z| + 1$인 모든 $g$에서 $\operatorname{tv}(z, g) = 1$일 때이다. 앞에서처럼 모든 할당 $v$에 대하여 $A$에 나오는 변수에서 $v$와 같은 $v_g$, $|g| = |z|$가 있기 때문이다. $z$가 부호가 아니면 $\operatorname{tv}(z, \varepsilon) = \varepsilon$이므로 오른쪽도 거짓이다. NP (6)의 (ii)에 의해 $\mathrm{TAUT} \in \mathsf{coNP}$이다.

NC (4)에 의해 $G^* - \mathrm{FSAT}$는 coNP 완전이다. $z = \langle A \rangle$이면 $\dot{\neg}z = \langle \neg A \rangle$이고, $z$가 부호가 아니면 $\dot{\neg}\dot{\bot} = \langle \top \rangle$인 함수는 $\mathsf{FP}$의 원소이다. [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 (1)에 의해 $A$가 만족 불가능한 것은 정확히 $\neg A$가 항진식일 때이고, (3)에 의해 $\top$은 항진식이다. 그러므로 이 함수는 $G^* - \mathrm{FSAT}$를 $\mathrm{TAUT}$로 환원하고, NC (2)의 (i)에 의해 $\mathrm{TAUT}$는 coNP 완전이다.

**(7)** $\mathrm{FSAT}$에 대한 말은 NC (3)의 (ii)이다. $\mathsf{P}$와 $\mathsf{NP}$는 다항 시간 환원의 (4)에 의해 아래로 닫혀 있으므로, NC (3)의 (i)에 의해 $\mathrm{TAUT} \in \mathsf{P}$인 것은 $\mathsf{coNP} \subseteq \mathsf{P}$인 것과 같고, $\mathrm{TAUT} \in \mathsf{NP}$인 것은 $\mathsf{coNP} \subseteq \mathsf{NP}$인 것과 같다. 뒤의 것은 NP (6)의 (iv)에 의해 $\mathsf{NP} = \mathsf{coNP}$와 같다. $\mathsf{coNP} \subseteq \mathsf{P}$라 하자. $L \subseteq A^*$이고 $L \in \mathsf{NP}$이면 $A^* - L \in \mathsf{coNP} \subseteq \mathsf{P}$이므로 CL (4)에 의해 $L \in \mathsf{P}$이고, NP (4)와 함께 $\mathsf{P} = \mathsf{NP}$이다. 거꾸로 $\mathsf{P} = \mathsf{NP}$이면 NP (6)의 (iv)에 의해 $\mathsf{coNP} = \mathsf{NP} = \mathsf{P}$이다.
:::

## 예시와 반례

:::example[끝에서부터 값을 쌓기]
$A = (\neg p_1 \lor p_2)$의 부호는 $\dot{\lor}\dot{\neg}\dot{p}1\dot{p}11$이고 길이는 $7$입니다. $g = 01$, 곧 $p_1$은 거짓이고 $p_2$는 참이라 합시다. 끝에서부터 한 글자씩 읽으면 증명의 단어 $f$가 다음과 같이 바뀝니다. $\#$ 앞은 지금까지 센 $1$이고 뒤는 쌓인 값입니다.

| 읽은 글자 | $f$ |
|---|---|
| (시작) | $\#$ |
| $1$ | $1\#$ |
| $1$ | $11\#$ |
| $\dot{p}$ | $\#1$ |
| $1$ | $1\#1$ |
| $\dot{p}$ | $\#01$ |
| $\dot{\neg}$ | $\#11$ |
| $\dot{\lor}$ | $\#1$ |

마지막 줄이 $\#1$이므로 $\operatorname{tv}(\langle A \rangle, 01) = 1$입니다. $\dot{\neg}$를 읽을 때 뒤집히는 것은 맨 앞의 값, 곧 $p_1$의 값입니다.
:::

:::example[논리식 하나를 절로 옮기기]
같은 $A$에서 $N = 7$이고 $I = \{1, 2, 3, 5\}$입니다. 자리 $4$, $6$, $7$에는 $1$이 있습니다. $B_1 = A$, $B_2 = \neg p_1$, $B_3 = p_1$, $B_5 = p_2$이고 $r(1) = 2 + |\dot{\neg}\dot{p}1| = 5$입니다. 새 변수의 번호는 $8$, $9$, $10$, $12$이고 $C_A$의 절은 다음과 같습니다.
$$
\begin{aligned}
i = 1 &: (\mathtt{+}, 8), (\mathtt{-}, 9) \\
&\phantom{:}\ (\mathtt{+}, 8), (\mathtt{-}, 12) \\
&\phantom{:}\ (\mathtt{-}, 8), (\mathtt{+}, 9), (\mathtt{+}, 12) \\
i = 2 &: (\mathtt{-}, 9), (\mathtt{-}, 10) \\
&\phantom{:}\ (\mathtt{+}, 9), (\mathtt{+}, 10) \\
i = 3 &: (\mathtt{-}, 10), (\mathtt{+}, 1) \\
&\phantom{:}\ (\mathtt{+}, 10), (\mathtt{-}, 1) \\
i = 5 &: (\mathtt{-}, 12), (\mathtt{+}, 2) \\
&\phantom{:}\ (\mathtt{+}, 12), (\mathtt{-}, 2) \\
\text{끝} &: (\mathtt{+}, 8)
\end{aligned}
$$
$p_1$이 거짓이고 $p_2$가 참이면 $p_{10}$은 거짓, $p_{12}$는 참, $p_9$는 참, $p_8$은 참으로 하나씩 정해집니다.
:::

:::counterexample[A 를 만족하지만 새 식을 만족하지 않는 할당]
앞의 예에서 $p_2$만 참이고 다른 변수는 모두 거짓인 할당은 $A$를 만족합니다. 그러나 $p_8$이 거짓이므로 $C_A$의 마지막 절을 만족하지 않습니다. $A$와 $\varphi_{C_A}$는 모든 할당에서 값이 같은 논리식이 아닙니다. 새 변수의 값을 (4)의 (ii)대로 다시 정해 주어야 합니다.
:::

:::counterexample[항진식인지는 이 변환으로 물을 수 없다]
$\top = \neg\bot$은 항진식입니다. 부호는 $\dot{\neg}\dot{\bot}$이고 $N = 2$, 새 번호는 $3$과 $4$입니다. $C_\top$의 절은 $(\mathtt{-}, 3), (\mathtt{-}, 4)$와 $(\mathtt{+}, 3), (\mathtt{+}, 4)$와 $(\mathtt{-}, 4)$와 $(\mathtt{+}, 3)$입니다. $p_4$를 참으로 두면 셋째 절이 깨지므로 $\varphi_{C_\top}$은 항진식이 아닙니다. 변환은 만족가능한지를 지킬 뿐입니다. 그래서 $\mathrm{TAUT}$를 다룰 때는 (6)의 증명처럼 부정을 거칩니다.
:::

:::counterexample[부호가 아닌 단어]
$\dot{p}$는 뒤에 $1$이 없어서, $\dot{\land}\dot{p}1$은 연결사 뒤에 논리식이 하나뿐이어서, $\dot{p}1\dot{p}1$은 논리식 두 개를 이은 것이어서 부호가 아닙니다. 끝에서부터 읽으면 앞의 둘은 값이 $\varepsilon$이 되고, 셋째는 $\#$ 뒤에 값이 두 개 쌓입니다.
:::

## 확인 질문

:::check[어떤 단어가 FSAT 에 속하지 않으면 그 앞에 부정의 글자를 붙인 단어는 늘 TAUT 에 속할까요?]
아닙니다. 논리식의 부호이면 그렇습니다. 부호가 아닌 단어, 이를테면 $\varepsilon$에 $\dot{\neg}$를 붙인 $\dot{\neg}$는 부호가 아니어서 $\mathrm{TAUT}$에 속하지 않습니다. (6)의 증명에서 부호가 아닌 단어를 $\langle \top \rangle$로 따로 보내는 까닭입니다.
:::

:::check[같은 부분식이 두 번 나오면 새 변수도 두 개일까요?]
그렇습니다. 변수는 부분식마다가 아니라 자리마다 하나씩입니다. $(p_1 \land p_1)$의 부호 $\dot{\land}\dot{p}1\dot{p}1$에서는 자리 $2$와 자리 $4$의 부분식이 모두 $p_1$이고, 번호 $7$과 $9$의 변수가 따로 있습니다. 만족하는 할당에서는 두 변수의 값이 늘 같으므로 하나로 합쳐도 되지만, 자리로 번호를 매기는 것이 간단합니다.
:::

:::check[끝의 절을 뺀 식을 만족하는 할당은 무엇을 말할까요?]
새 변수의 값이 부분식의 값과 맞다는 것만 말합니다. $A$가 참일 필요는 없습니다. 그래서 끝의 절 $(\mathtt{+}y_1)$을 빼면 $A$가 만족 불가능해도 만족가능한 식이 됩니다. 아무 $v$에서나 새 변수의 값을 부분식의 값으로 정하면 되기 때문입니다.
:::
