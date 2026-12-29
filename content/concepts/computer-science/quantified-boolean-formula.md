---
title: 한정 기호가 붙은 명제 논리식
title_en: Quantified Boolean Formulas
aliases: [QBF, TQBF, 양화 불 논리식, 한정된 불 논리식, 참인 한정 논리식, quantified Boolean formula, true quantified Boolean formulas]
kind: definition
field: computer-science
msc: ["68Q15", "03B05"]
level: undergrad
summary: 명제 변수마다 "있다" 또는 "모든"을 하나씩 앞에 붙인 명제 논리식과 그 참, 거짓을 정한다. 이런 식을 단어로 적고, 단어가 식의 부호인지는 다항 시간에 알 수 있음을 보인다. 참인 식의 부호 전체가 언어 TQBF 이다. 한정 기호가 모두 "있다"이면 만족가능한지를, 모두 "모든"이면 항진식인지를 묻는 것과 같다.
requires: [propositional-formula, truth-assignment, tautology-and-satisfiable-formula, subformula-and-occurring-variables, truth-value-depends-only-on-occurring-variables, cnf-formula, satisfiability-of-propositional-formulas, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-reduction, time-and-space-of-a-turing-machine, formal-language, string-of-symbols, term-and-first-order-formula, quantifiers, mathematical-induction]
sources:
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:1797–1818 (정의), 1820–1826 (한정 기호가 앞에 모인 꼴), 1828–1831 (그 꼴의 존재), 1835–1838 (문제 QBF)"
    checked: original
    note: "출처는 한정 기호가 식의 안쪽에도 나올 수 있게 정의하고, 한정 기호가 모두 앞에 모인 꼴로 다항 시간에 바꿀 수 있다고 증명 없이 적는다. 이 항목은 처음부터 앞에 모인 꼴만 다룬다. 출처는 참인 식의 문제를 QBF 라 부르고, 이 항목은 식을 QBF, 참인 식의 부호의 언어를 TQBF 라 부른다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:29347–29356 (앞에 모인 꼴), 29358–29362 (def:tqbf@c14), 29364–29367 (만족가능성과의 관계), 29409–29444 (한정 기호의 순서), 29744–29747, 29749–29752, 29754–29756, 29799–29803 (연습문제)"
    checked: original
    note: "출처도 한정 기호가 앞에 모인 꼴을 쓰고, 한정 기호의 순서를 두 사람의 놀이로 설명한다. 순서에 관한 출처의 본문의 예는 두 변수의 값이 다르다는 식이다. 반례 '순서가 바뀌면 값이 바뀐다'의 식은 두 한정 기호를 맞바꾸어 보는 출처의 연습문제 (b)의 식과 같다. 만족가능성을 있다만 쓰는 식으로 옮기는 연습문제는 (4)와 같은 내용이고, 한정 기호를 모두 뒤바꾸면 늘 거짓이 되는지를 묻는 연습문제는 본체도 부정하는 (2)의 (iii)과 견줄 수 있다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/TQBF.lean:18–37 (머리 설명), Complexity/Logics/Propositional/QBF.lean:104 (eval)"
    checked: original
    note: "형식적 정의. 한정 기호가 안쪽에도 나올 수 있고, 변수의 번호를 부호에 적으며, 묶이지 않은 변수가 있는 식은 TQBF 에 넣지 않는다. 이 항목의 부호는 한정 기호의 자리가 변수의 번호를 정하므로 번호를 적지 않는다."
  - ref: barak-introduction-tcs
    loc: "lec_14_PvsNP.md:292–330 (번갈아 나오는 한정 기호)"
    checked: original
    note: "한정 기호가 번갈아 나오는 조건을 두 사람이 번갈아 두는 놀이에서 이기는 수가 있는지로 설명하는 것이 이 항목의 직관과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
명제 논리의 기호, 명제 변수 $p_n$($n \ge 1$), 논리식, $\mathrm{Frm}$, 두 자리 연결사 $\ast$, $\top$은 [[propositional-formula|명제 논리식]], 할당, $\overline{v}(A)$, $N$, $M_\ast$, $v \models A$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]], 만족가능한 논리식과 항진식은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]], 나오는 변수의 집합 $\operatorname{PV}(A)$는 [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 것이다. $1 \le i \le |g|$이면 $v_g(p_i) = g(i)$이고 $i > |g|$이면 $v_g(p_i) = 0$인 할당 $v_g$는 [[cnf-formula|논리곱 표준형과 그 부호]]의 것이고, 알파벳 $G$, 부호 $\langle A \rangle \in G^*$, $\operatorname{tv}$, $\mathrm{FSAT}$, $\mathrm{TAUT}$는 [[satisfiability-of-propositional-formulas|명제 논리식의 만족가능성]]의 것이다. $\mathsf{FP}$, $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 환원은 [[polynomial-time-reduction|다항 시간 환원]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어는 [[formal-language|언어와 언어의 연산]], 단어의 앞부분은 [[string-of-symbols|기호열]]의 것이다. 할당의 값은 $1$과 $0$으로 적는다.

**식.** $m \ge 0$이고, $Q = Q_1 \cdots Q_m$은 기호 $\forall$, $\exists$를 늘어놓은 길이 $m$인 열, $A$는 $\operatorname{PV}(A) \subseteq \{p_1, \dots, p_m\}$인 논리식이라 하자. 순서쌍 $\Psi = (Q, A)$를 **한정 기호가 붙은 명제 논리식**(quantified Boolean formula), 줄여서 **QBF**라 하고
$$
Q_1 p_1\, Q_2 p_2 \cdots Q_m p_m\ A
$$
로 적는다. $Q$를 $\Psi$의 **앞머리**(prefix), $A$를 **본체**(matrix)라 한다. $i$번째 한정 기호는 언제나 $p_i$를 묶는다. $p_i$가 $A$에 나오지 않아도 된다. $m = 0$이면 $\Psi$는 변수가 나오지 않는 논리식 $A$ 하나이다.

**값.** $g \in \{0, 1\}^*$, $|g| \le m$일 때 $\Psi(g) \in \{0, 1\}$을 $|g|$가 큰 것부터 다음으로 정한다.
$$
\Psi(g) =
\begin{cases}
\overline{v_g}(A) & (|g| = m) \\
\max_b \Psi(gb) & (Q_{|g|+1} = \exists) \\
\min_b \Psi(gb) & (Q_{|g|+1} = \forall)
\end{cases}
$$
둘째와 셋째 줄은 $|g| < m$일 때이고, $\max_b$와 $\min_b$는 $b = 0$과 $b = 1$에서의 두 값 가운데 큰 것과 작은 것이다. $\Psi(g)$는 $p_1, \dots, p_{|g|}$의 값을 $g$로 정해 두었을 때의 값이다. $\Psi(\varepsilon) = 1$이면 $\Psi$가 **참**, $\Psi(\varepsilon) = 0$이면 **거짓**이라 한다.

**부호.** 정수 $13$과 $14$에 $\dot{\forall}$, $\dot{\exists}$라는 이름을 붙이고, 입력 알파벳 $G_{\mathrm{Q}} = G \cup \{\dot{\forall}, \dot{\exists}\}$를 둔다. $G_{\mathrm{Q}}$의 글자는 $1$과 $7$부터 $14$까지의 정수로 모두 $9$개이다. $\Psi$의 부호는
$$
\langle \Psi \rangle = \dot{Q}_1 \cdots \dot{Q}_m \langle A \rangle \in G_{\mathrm{Q}}^*
$$
이다. 참인 QBF의 부호 전체의 언어를 $\mathrm{TQBF} \subseteq G_{\mathrm{Q}}^*$로 쓴다.

다음이 성립한다. $\Psi = (Q, A)$는 위와 같은 QBF이고 $g \in \{0, 1\}^*$, $|g| \le m$이다.

1. (부호의 문법) $z \in G_{\mathrm{Q}}^*$에 대하여, $\dot{\forall}$와 $\dot{\exists}$만으로 된 $z$의 가장 긴 앞부분을 $\operatorname{quant}(z)$, 그 나머지를 $\operatorname{mat}(z)$로 쓴다. $z = \operatorname{quant}(z) \operatorname{mat}(z)$이다.
   - (i) $\Psi$는 $\langle \Psi \rangle$에서 하나로 정해진다. $z = \langle \Psi \rangle$이면 $\operatorname{quant}(z) = \dot{Q}_1 \cdots \dot{Q}_m$, $\operatorname{mat}(z) = \langle A \rangle$이고 $|z| = m + |\langle A \rangle|$이다.
   - (ii) 함수 $\operatorname{quant}$와 $\operatorname{mat}$은 $\mathsf{FP}$의 원소이다.
   - (iii) QBF의 부호 전체의 언어는 $\mathsf{P}$에 속한다.
2. (값의 성질)
   - (i) (블록) $k \ge 0$, $|g| + k \le m$이라 하자. $Q_{|g|+1}, \dots, Q_{|g|+k}$가 모두 $\exists$이면, $\Psi(g) = 1$인 것은 정확히 $\Psi(gw) = 1$인 $w \in \{0, 1\}^k$가 있을 때이다. 모두 $\forall$이면, $\Psi(g) = 1$인 것은 정확히 모든 $w \in \{0, 1\}^k$에서 $\Psi(gw) = 1$일 때이다.
   - (ii) (앞에 걸린 식) $E$가 논리식이고 $\operatorname{PV}(E) \subseteq \{p_1, \dots, p_{|g|}\}$이면, QBF $\Psi' = (Q, (E \ast A))$에 대하여
     $$
     \Psi'(g) = M_\ast\bigl(\overline{v_g}(E), \Psi(g)\bigr)
     $$
     이다.
   - (iii) (부정) $Q$의 $\forall$와 $\exists$를 서로 바꾼 열을 $Q'$이라 하면, QBF $\Psi'' = (Q', \neg A)$에 대하여 $\Psi''(g) = 1 - \Psi(g)$이다.
3. (한 가지 한정 기호) $Q$가 모두 $\exists$이면, $\Psi$가 참인 것은 정확히 $A$가 만족가능할 때이다. $Q$가 모두 $\forall$이면, $\Psi$가 참인 것은 정확히 $A$가 항진식일 때이다. $m = 0$이면 $\Psi$의 값은 모든 할당에서 같은 $A$의 진릿값이다.
4. (환원) $z \in G^*$에서 값이 $\dot{\exists}^{|z|} z$인 함수는 $\mathrm{FSAT}$를, 값이 $\dot{\forall}^{|z|} z$인 함수는 $\mathrm{TAUT}$를 $\mathrm{TQBF}$로 다항 시간에 환원한다.
:::

:::english
The symbols of propositional logic, the propositional variables $p_n$ ($n \ge 1$), formulas, $\mathrm{Frm}$, binary connectives $\ast$ and $\top$ are as in "Propositional Formula"; assignments, $\overline{v}(A)$, $N$, $M_\ast$ and $v \models A$ are as in "Truth Assignment and the Truth Value of a Formula"; satisfiable formulas and tautologies are as in "Tautologies and Satisfiable Formulas"; the set $\operatorname{PV}(A)$ of occurring variables is as in "Subformulas and Occurring Propositional Variables". The assignment $v_g$, with $v_g(p_i) = g(i)$ for $1 \le i \le |g|$ and $v_g(p_i) = 0$ for $i > |g|$, is as in "Conjunctive Normal Forms and Their Codes", and the alphabet $G$, the codes $\langle A \rangle \in G^*$, $\operatorname{tv}$, $\mathrm{FSAT}$ and $\mathrm{TAUT}$ are as in "The Satisfiability Problem for Propositional Formulas". $\mathsf{FP}$ and $\mathsf{P}$ are as in "Polynomial-Time Functions and the Class P", reductions are as in "Polynomial-Time Reduction", numbers and input alphabets are as in "Time and Space of a Turing Machine", words are as in "Languages and Operations on Languages", and prefixes of words are as in "Strings of Symbols". The values of assignments are written $1$ and $0$.

**Formulas.** Let $m \ge 0$, let $Q = Q_1 \cdots Q_m$ be a sequence of length $m$ of the symbols $\forall$, $\exists$, and let $A$ be a formula with $\operatorname{PV}(A) \subseteq \{p_1, \dots, p_m\}$. The pair $\Psi = (Q, A)$ is called a **quantified Boolean formula**, or **QBF**, and is written
$$
Q_1 p_1\, Q_2 p_2 \cdots Q_m p_m\ A .
$$
We call $Q$ the **prefix** and $A$ the **matrix** of $\Psi$. The $i$-th quantifier always binds $p_i$. It is allowed that $p_i$ does not occur in $A$. If $m = 0$, then $\Psi$ is just a formula $A$ in which no variable occurs.

**Values.** For $g \in \{0, 1\}^*$ with $|g| \le m$ we define $\Psi(g) \in \{0, 1\}$, starting from the largest $|g|$, by
$$
\Psi(g) =
\begin{cases}
\overline{v_g}(A) & (|g| = m) \\
\max_b \Psi(gb) & (Q_{|g|+1} = \exists) \\
\min_b \Psi(gb) & (Q_{|g|+1} = \forall)
\end{cases}
$$
where the second and third lines are for $|g| < m$, and $\max_b$ and $\min_b$ are the larger and the smaller of the two values for $b = 0$ and $b = 1$. Thus $\Psi(g)$ is the value when the values of $p_1, \dots, p_{|g|}$ have been fixed to $g$. We say that $\Psi$ is **true** if $\Psi(\varepsilon) = 1$ and **false** if $\Psi(\varepsilon) = 0$.

**Codes.** We name the integers $13$ and $14$ as $\dot{\forall}$ and $\dot{\exists}$, and let $G_{\mathrm{Q}}$ be the input alphabet $G \cup \{\dot{\forall}, \dot{\exists}\}$. The letters of $G_{\mathrm{Q}}$ are $1$ and the integers from $7$ to $14$, nine in all. The code of $\Psi$ is
$$
\langle \Psi \rangle = \dot{Q}_1 \cdots \dot{Q}_m \langle A \rangle \in G_{\mathrm{Q}}^* .
$$
The language of the codes of all true QBFs is written $\mathrm{TQBF} \subseteq G_{\mathrm{Q}}^*$.

The following hold. Here $\Psi = (Q, A)$ is a QBF as above, and $g \in \{0, 1\}^*$ with $|g| \le m$.

1. (Grammar of codes) For $z \in G_{\mathrm{Q}}^*$, write $\operatorname{quant}(z)$ for the longest prefix of $z$ consisting only of $\dot{\forall}$ and $\dot{\exists}$, and $\operatorname{mat}(z)$ for the rest, so that $z = \operatorname{quant}(z) \operatorname{mat}(z)$.
   - (i) $\Psi$ is uniquely determined by $\langle \Psi \rangle$. If $z = \langle \Psi \rangle$, then $\operatorname{quant}(z) = \dot{Q}_1 \cdots \dot{Q}_m$, $\operatorname{mat}(z) = \langle A \rangle$ and $|z| = m + |\langle A \rangle|$.
   - (ii) The functions $\operatorname{quant}$ and $\operatorname{mat}$ are elements of $\mathsf{FP}$.
   - (iii) The language of the codes of all QBFs belongs to $\mathsf{P}$.
2. (Properties of the values)
   - (i) (Blocks) Let $k \ge 0$ and $|g| + k \le m$. If $Q_{|g|+1}, \dots, Q_{|g|+k}$ are all $\exists$, then $\Psi(g) = 1$ if and only if there is $w \in \{0, 1\}^k$ with $\Psi(gw) = 1$. If they are all $\forall$, then $\Psi(g) = 1$ if and only if $\Psi(gw) = 1$ for all $w \in \{0, 1\}^k$.
   - (ii) (A formula in front) If $E$ is a formula with $\operatorname{PV}(E) \subseteq \{p_1, \dots, p_{|g|}\}$, then for the QBF $\Psi' = (Q, (E \ast A))$ we have
     $$
     \Psi'(g) = M_\ast\bigl(\overline{v_g}(E), \Psi(g)\bigr) .
     $$
   - (iii) (Negation) If $Q'$ is obtained from $Q$ by interchanging $\forall$ and $\exists$, then for the QBF $\Psi'' = (Q', \neg A)$ we have $\Psi''(g) = 1 - \Psi(g)$.
3. (One kind of quantifier) If $Q$ consists only of $\exists$, then $\Psi$ is true if and only if $A$ is satisfiable. If $Q$ consists only of $\forall$, then $\Psi$ is true if and only if $A$ is a tautology. If $m = 0$, the value of $\Psi$ is the truth value of $A$, which is the same under all assignments.
4. (Reductions) The function on $z \in G^*$ with value $\dot{\exists}^{|z|} z$ reduces $\mathrm{FSAT}$ to $\mathrm{TQBF}$ in polynomial time, and the function with value $\dot{\forall}^{|z|} z$ reduces $\mathrm{TAUT}$ to $\mathrm{TQBF}$ in polynomial time.
:::

## 직관

두 사람이 하는 놀이를 떠올려 봅시다. 놀이판에는 명제 논리식 $A$가 적혀 있고, $p_1$부터 차례로 변수의 값을 정합니다. 한정 기호가 $\exists$인 변수는 우리가, $\forall$인 변수는 상대가 정합니다. 값이 모두 정해졌을 때 $A$가 참이면 우리가 이기고, 거짓이면 상대가 이깁니다. $\Psi$가 참이라는 것은 상대가 어떻게 두든 우리가 이길 수 있다는 것입니다.

$\Psi(g)$는 놀이가 $g$까지 진행된 판에서 우리가 이길 수 있는지를 적은 값입니다. 우리 차례이면 두 수 가운데 하나만 이기는 수여도 되므로 $\max$이고, 상대 차례이면 두 수 모두에서 이겨야 하므로 $\min$입니다. 끝난 판부터 거꾸로 값을 채워 가면 처음 판의 값이 나옵니다.

변수의 값을 언제 정하느냐가 중요합니다. 나중에 정하는 사람은 앞에서 정해진 값을 모두 보고 고릅니다. 그래서 한정 기호의 순서를 바꾸면 이기는 사람이 바뀔 수 있습니다.

만족가능성은 우리 혼자 하는 놀이이고, 항진식인지 묻는 것은 상대 혼자 하는 놀이입니다. (3)이 이것을 말합니다. 두 사람이 번갈아 두면 이기는 방법을 증명서 한 장으로 적기가 어려워 보입니다. 상대가 두는 수마다 우리의 답이 달라질 수 있기 때문입니다.

(2)의 (ii)는 식을 만들 때 쓰는 도구입니다. 이미 정해진 변수에만 관한 조건 $E$는 남은 놀이의 앞에 두든 본체 안에 두든 같습니다. 남은 놀이가 어떻게 되든 $E$의 값은 변하지 않기 때문입니다.

여기의 $\forall$와 $\exists$는 [[term-and-first-order-formula|1차 논리의 항과 논리식]]의 한정 기호와 다릅니다. 그곳의 변수는 구조의 원소를 값으로 갖고, 원소는 무한히 많을 수 있습니다. 여기에서 묶이는 것은 명제 변수이고 값은 $0$과 $1$ 둘뿐입니다. 그래서 $\Psi$의 값은 유한 번의 계산으로 언제나 알 수 있습니다. 증명과 설명에서 쓰는 "있다"와 "모든"은 [[quantifiers|한정 기호]]의 일상적인 뜻이고, 여기의 $\forall$, $\exists$는 식을 이루는 기호입니다.

## 성질의 증명

:::proof
[[satisfiability-of-propositional-formulas|명제 논리식의 만족가능성]]의 번호는 "FS", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록의 다항 시간 연산]]의 번호는 "LO", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF"를 붙여 인용한다. 합성, 경우 나누기, 논리 연산과 대입은 CL (1)–(4), 정해 둔 단어와 이어 붙이기는 PF (6)에 의한다. 다시 적지 않는다.

**(1)** (i) $z = \langle \Psi \rangle$이라 하자. $\langle A \rangle$는 $G$ 위의 단어이므로 $\dot{\forall}$와 $\dot{\exists}$가 나오지 않는다. 따라서 $\operatorname{quant}(z) = \dot{Q}_1 \cdots \dot{Q}_m$이고 $\operatorname{mat}(z) = \langle A \rangle$이다. $Q$는 $\operatorname{quant}(z)$에서 정해지고, FS (1)의 (i)에 의해 $A$는 $\langle A \rangle$에서 정해진다. 길이는 두 부분의 길이의 합이다.

(ii) 관계 "$\operatorname{at}(z, 1^{i+1})$이 $\dot{\forall}$도 $\dot{\exists}$도 아니다"는 BF (3)의 (ii)에 의해 $(1^i, z)$에 대하여 $\mathsf{P}$에 속한다. LO (5)의 (i)에 의해, $i < |z|$ 가운데 이것을 만족하는 가장 작은 $i$의 $1^i$이고 없으면 $1^{|z|}$인 함수는 $\mathsf{FP}$의 원소이다. 그 값을 $1^k$이라 하면 처음 $k$글자가 한정 기호의 글자이고 그다음 글자는 있더라도 한정 기호의 글자가 아니다. 그러므로 $\operatorname{quant}(z) = \operatorname{take}(z, 1^k)$, $\operatorname{mat}(z) = \operatorname{drop}(z, 1^k)$이고 BF (3)의 (i)에 의해 $\mathsf{FP}$의 원소이다.

(iii) $z \in G_{\mathrm{Q}}^*$, $y = \operatorname{mat}(z)$, $m = |\operatorname{quant}(z)|$라 하자. (i)에 의해 $z$가 QBF의 부호인 것은 정확히, $y$가 어떤 논리식 $A$의 부호이고 $\operatorname{PV}(A) \subseteq \{p_1, \dots, p_m\}$일 때이다. 앞의 조건은 FS (1)의 (iii)과 CL (6)에 의해 $\mathsf{P}$에 속한다. $y = \langle A \rangle$라 하자. $\langle A \rangle$는 $A$의 기호열에서 기호를 하나씩 글자로 바꾸고 $p_n$만 $\dot{p} 1^n$으로 바꾼 단어이므로, $y$에 나오는 $\dot{p}$마다 그 바로 뒤에 이어진 $1$의 개수가 그 자리의 변수의 번호이다. 따라서 $n > m$인 $p_n$이 $A$에 나오는 것은 정확히 단어 $\dot{p} 1^{m+1}$이 $y$의 어느 자리에서 시작해 나올 때이다. 곧, 뒤의 조건은 "모든 $i < |y|$에서 $\dot{p} 1^{m+1}$은 $\operatorname{drop}(y, 1^i)$의 앞부분이 아니다"와 같다. $1^{m+1}$은 BF (2)의 (i)로 얻고, 이 관계는 BF (3)의 (i), (4)의 (ii)와 LO (4)의 (i)에 의해 $\mathsf{P}$에 속한다.

**(2)** (i) $\exists$의 경우를 $k$에 대한 [[mathematical-induction|귀납법]]으로 보이자. $k = 0$이면 $w = \varepsilon$뿐이다. $k \ge 1$이면 $\Psi(g) = \max(\Psi(g0), \Psi(g1))$이므로, $\Psi(g) = 1$인 것은 정확히 $\Psi(gb) = 1$인 $b \in \{0, 1\}$이 있을 때이다. 귀납 가정을 $gb$와 $k - 1$에 쓰면 이것은 $\Psi(gbw') = 1$인 $b$와 $w' \in \{0, 1\}^{k-1}$이 있다는 것이다. $\{0, 1\}^k$의 원소는 이런 $bw'$이다. $\forall$의 경우는 $\max$를 $\min$으로, "있다"를 "모든"으로 바꾸면 된다.

(ii) $\operatorname{PV}((E \ast A)) = \operatorname{PV}(E) \cup \operatorname{PV}(A)$이므로 $\Psi'$은 QBF이다. $\operatorname{PV}(E) \subseteq \{p_1, \dots, p_{|g|}\}$인 모든 $g$에서 등식이 성립함을 $m - |g|$에 대한 귀납법으로 보인다. $|g| = m$이면 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (1)에 의해
$$
\begin{aligned}
\Psi'(g) &= \overline{v_g}\bigl((E \ast A)\bigr) \\
&= M_\ast\bigl(\overline{v_g}(E), \overline{v_g}(A)\bigr)
\end{aligned}
$$
이고 $\overline{v_g}(A) = \Psi(g)$이다. $|g| < m$이라 하고 $a = \overline{v_g}(E)$로 두자. $b \in \{0, 1\}$이면 $v_{gb}$와 $v_g$는 $p_1, \dots, p_{|g|}$에서 같은 값을 가지므로 [[truth-value-depends-only-on-occurring-variables|진릿값은 나오는 변수로 정해진다]]의 (1)에 의해 $\overline{v_{gb}}(E) = a$이다. 귀납 가정에 의해 $\Psi'(gb) = \mu(\Psi(gb))$이다. 여기서 $\mu(t) = M_\ast(a, t)$이다. $M_\ast$의 표를 보면 $\mu$는 다음과 같다.

| $\ast$ | $a = 1$ | $a = 0$ |
|:---:|:---:|:---:|
| $\land$ | $\mu(t) = t$ | $\mu(t) = 0$ |
| $\lor$ | $\mu(t) = 1$ | $\mu(t) = t$ |
| $\to$ | $\mu(t) = t$ | $\mu(t) = 1$ |

$\mu$는 항등함수이거나 상수함수이다. 두 수 $t_0$, $t_1$에서 $\max(\mu(t_0), \mu(t_1)) = \mu(\max(t_0, t_1))$이고 $\min$에 대해서도 같다. 항등함수이면 두 쪽이 같은 식이고, 상수함수이면 같은 수 두 개의 $\max$와 $\min$이 그 수이기 때문이다. 따라서 $\Psi'(g) = \mu(\Psi(g))$이다.

(iii) $\operatorname{PV}(\neg A) = \operatorname{PV}(A)$이므로 $\Psi''$은 QBF이다. $m - |g|$에 대한 귀납법으로 보인다. $|g| = m$이면 $\overline{v_g}(\neg A) = N(\overline{v_g}(A)) = 1 - \Psi(g)$이다. $|g| < m$이면 두 수 $s$, $t$에서 $\max(1 - s, 1 - t) = 1 - \min(s, t)$이고 $\min(1 - s, 1 - t) = 1 - \max(s, t)$이므로 귀납 가정에서 나온다.

**(3)** $g = \varepsilon$, $k = m$으로 (2)의 (i)을 쓴다. $Q$가 모두 $\exists$이면, $\Psi$가 참인 것은 정확히 $v_w \models A$인 $w \in \{0, 1\}^m$이 있을 때이다. 그런 $w$가 있으면 $A$는 만족가능하다. 거꾸로 $v \models A$인 할당 $v$가 있으면 $w(i) = v(p_i)$($1 \le i \le m$)인 $w$에서 $v_w$와 $v$는 $\operatorname{PV}(A)$의 모든 변수에서 같으므로, 나오는 변수만 본다는 앞의 (1)에 의해 $v_w \models A$이다. $Q$가 모두 $\forall$이면, $\Psi$가 참인 것은 정확히 모든 $w \in \{0, 1\}^m$에서 $v_w \models A$일 때이고, 같은 까닭으로 이것은 모든 할당이 $A$를 만족한다는 것과 같다. $m = 0$이면 $\Psi(\varepsilon) = \overline{v_\varepsilon}(A)$이고, $\operatorname{PV}(A) = \emptyset$이므로 [[truth-value-depends-only-on-occurring-variables|진릿값은 나오는 변수로 정해진다]]의 (4)에 의해 모든 할당에서 같은 값이다.

**(4)** $G$의 글자를 모두 $\dot{\exists}$로 바꾸는 준동형은 BF (1)의 (iii)에 의해 $\mathsf{FP}$의 원소이고, $f(z) = \dot{\exists}^{|z|} z$는 그 값과 $z$를 이은 것이므로 $\mathsf{FP}$의 원소이다. $z \in G^*$에는 한정 기호의 글자가 나오지 않으므로 $\operatorname{quant}(f(z)) = \dot{\exists}^{|z|}$, $\operatorname{mat}(f(z)) = z$이다. $z$가 논리식의 부호가 아니면 $z \notin \mathrm{FSAT}$이고, (1)의 (i)에 의해 $f(z)$는 QBF의 부호가 아니어서 $f(z) \notin \mathrm{TQBF}$이다. $z = \langle A \rangle$이면 FS (1)의 (ii)에 의해 $A$에 나오는 변수의 번호는 $|z|$보다 작으므로 $f(z)$는 QBF $(\exists \cdots \exists, A)$의 부호이고, (3)에 의해 $f(z) \in \mathrm{TQBF}$인 것은 정확히 $z \in \mathrm{FSAT}$일 때이다. $\mathrm{TAUT}$는 $\dot{\exists}$를 $\dot{\forall}$로 바꾸면 된다.
:::

## 예시와 반례

:::example[식 하나를 끝까지]
$\Psi$를 $\forall p_1 \exists p_2\ (p_1 \to p_2)$라 하겠습니다. $m = 2$이고 부호는 $\dot{\forall}\, \dot{\exists}\, {\dot{\to}}\, \dot{p}\, 1\, \dot{p}\, 1\, 1$, 정수로는 $13, 14, 12, 7, 1, 7, 1, 1$입니다. 값은 뒤에서부터 채웁니다.
$$
\begin{gathered}
\Psi(00) = 1, \quad \Psi(01) = 1, \\
\Psi(10) = 0, \quad \Psi(11) = 1, \\
\Psi(0) = 1, \quad \Psi(1) = 1, \\
\Psi(\varepsilon) = \min(1, 1) = 1
\end{gathered}
$$
$\Psi$는 참입니다. 상대가 $p_1$을 무엇으로 정하든 우리는 $p_2 = 1$로 정하면 됩니다.
:::

:::example[변수가 없는 식]
$m = 0$이면 앞머리가 비어 있습니다. $\top = \neg \bot$의 부호 $\dot{\neg} \dot{\bot}$은 $\mathrm{TQBF}$의 원소이고, $\dot{\bot}$은 QBF의 부호이지만 $\mathrm{TQBF}$의 원소가 아닙니다. 빈 단어 $\varepsilon$은 본체가 될 논리식이 없으므로 QBF의 부호가 아닙니다.
:::

:::example[본체에 나오지 않는 변수]
$\exists p_1 \forall p_2\ p_1$에서 $p_2$는 본체에 나오지 않습니다. $\Psi(g0) = \Psi(g1)$이므로 둘째 한정 기호를 $\exists$로 바꾸어도 값이 같습니다. 이 식은 참입니다.

(4)의 환원은 이것을 이용합니다. $z = \dot{p}11 = \langle p_2 \rangle$이면 $\dot{\exists}^3 z$는 $\exists p_1 \exists p_2 \exists p_3\ p_2$의 부호입니다. 실제로 필요한 것보다 한정 기호가 많지만 값에는 영향이 없습니다.
:::

:::counterexample[순서가 바뀌면 값이 바뀐다]
$\forall p_1 \exists p_2\ (p_1 \leftrightarrow p_2)$는 참입니다. $p_1$의 값을 보고 $p_2$를 같은 값으로 정하면 됩니다. $\exists p_1 \forall p_2\ (p_1 \leftrightarrow p_2)$는 거짓입니다. $p_1$을 먼저 정하고 나면 상대가 $p_2$를 다른 값으로 정합니다. 본체가 같아도 한정 기호의 순서에 따라 값이 다릅니다.
:::

:::counterexample[묶이지 않은 변수]
$\dot{\exists}\, \dot{p}\, 1\, 1$은 QBF의 부호가 아닙니다. 본체 $p_2$에 나오는 변수의 번호 $2$가 한정 기호의 개수 $1$보다 큽니다. (1)의 (iii)의 판정에서는 $\dot{p} 1^{m+1} = \dot{p} 1 1$이 본체에 나오는 것으로 드러납니다. 한정 기호를 하나 더 붙인 $\dot{\exists}\, \dot{\exists}\, \dot{p}\, 1\, 1$은 QBF의 부호이고 $\mathrm{TQBF}$의 원소입니다.
:::

:::counterexample[앞에 걸린 식에 나중 변수가 나오면]
(2)의 (ii)에서 $E$의 변수가 이미 정해져 있어야 합니다. $m = 1$, $Q = \exists$, $A = p_1$, $E = p_1$이고 $g = \varepsilon$이라 하겠습니다. $\operatorname{PV}(E) = \{p_1\}$은 공집합의 부분집합이 아닙니다. $\exists p_1\ (p_1 \land p_1)$의 값은 $1$입니다. 그런데 $\overline{v_\varepsilon}(E) = 0$이므로 등식의 오른쪽은 $M_\land(0, 1) = 0$입니다.
:::

## 확인 질문

:::check[$\exists p_1 \forall p_2 \exists p_3\ ((p_1 \lor p_2) \land (p_2 \to p_3))$은 참입니까?]
참입니다. $p_1 = 1$로 정합니다. 상대가 $p_2$를 무엇으로 정하든 $p_1 \lor p_2$는 참이고, $p_3 = 1$로 정하면 $p_2 \to p_3$도 참입니다. $p_1 = 0$으로 정하면 상대가 $p_2 = 0$을 골라 이깁니다. 우리에게는 이기는 수가 하나만 있으면 됩니다.
:::

:::check[$\Psi$가 거짓이라는 것을 QBF 하나가 참이라는 말로 바꿀 수 있습니까?]
(2)의 (iii)에서 $g = \varepsilon$으로 두면 됩니다. $\Psi$가 거짓인 것은 정확히 $\forall$와 $\exists$를 서로 바꾸고 본체를 부정한 식이 참일 때입니다. 놀이로 말하면 두 사람의 자리를 바꾼 것입니다. $\forall p_1\ p_1$은 거짓이고 $\exists p_1\ \neg p_1$은 참입니다.
:::

:::check[부호에 변수의 번호를 적지 않아도 되는 까닭은 무엇입니까?]
$i$번째 한정 기호가 언제나 $p_i$를 묶는다고 정했기 때문입니다. 한정 기호의 자리가 번호를 알려 줍니다. 본체에 나오는 변수는 $\dot{p}$ 뒤의 $1$의 개수로 번호를 적습니다.
:::
