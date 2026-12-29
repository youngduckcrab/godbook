---
title: 3SAT 의 NP 완전성
title_en: NP-Completeness of 3SAT
aliases: [3SAT 은 NP 완전, 절을 셋씩 자르기, 절의 길이를 3 으로 맞추기, 3SAT is NP-complete, clause splitting, 3-satisfiability]
kind: theorem
field: computer-science
msc: ["68Q17", "03B05"]
level: undergrad
summary: 절마다 리터럴이 정확히 세 개인 논리곱 표준형으로 좁혀도 만족가능한지를 묻는 언어는 여전히 NP 완전이다. 짧은 절은 리터럴을 겹쳐 적고 긴 절은 새 변수로 이어진 짧은 절들로 자른다. 원래 식을 만족하는 할당은 새 변수의 값을 정해 새 식을 만족하는 할당으로 늘어나고, 거꾸로 새 식을 만족하는 할당은 그대로 원래 식을 만족한다.
requires: [cnf-formula, cook-levin-theorem, np-complete-language, polynomial-time-reduction, class-np, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, truth-assignment, mathematical-induction]
proof: full
sources:
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Komplexität, 02_komplexitaet.tex:1358–1422 (Satz: 3-SAT 의 NP 완전성과 증명)"
    checked: original
    note: "긴 절을 새 변수 k − 3 개로 자르는 방법이 이 항목과 같다. 출처는 리터럴이 하나나 둘인 절에 새 변수를 더해 절을 두 배로 늘리고, 이 항목은 리터럴을 겹쳐 적는다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:27326 (def:3sat), 27336 (thm:3satnpc)"
    checked: original
    note: "리터럴을 겹쳐 적는 것과 긴 절을 자르는 것이 이 항목과 같다. 이 항목은 빈 절도 다루고 새 변수의 번호를 식으로 적는다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/ThreeSAT.lean:61 (ThreeSAT), 79 (toThreeSAT), 83 (mem_ThreeSAT_toThreeSAT_iff), 143 (computableInPolyTime_toThreeSAT), 187 (ThreeSAT_npComplete)"
    checked: original
    note: "출처의 3SAT 는 절의 길이가 3 이하인 것이고, 이 항목은 정확히 3 인 것이다. 새 변수의 번호를 짝에서 수로 가는 단사로 주는 대신, 이 항목은 앞 절들의 길이의 합으로 준다."
  - ref: barak-introduction-tcs
    loc: "lec_13_Cook_Levin.md:241 (#cook-levin-thm), 307–325 (세 단계), 472 (#threenand-sat-thm)"
    checked: original
    note: "출처의 쿡–레빈 정리는 처음부터 3SAT 에 대한 진술이고, 회로와 NAND 의 식을 거쳐 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
리터럴, 절, CNF, 만족, $m(C)$, 부호 $\langle C \rangle \in U^*$, $\mathrm{SAT}$, $\mathrm{3SAT}$, 할당 $v_g$는 [[cnf-formula|논리곱 표준형과 그 부호]]의 것이다. 절의 길이는 겹친 리터럴도 따로 센 것이고, $\mathrm{3SAT}$는 모든 절의 길이가 정확히 $3$이고 만족가능한 CNF의 부호 전체의 언어이다. NP 완전은 [[np-complete-language|NP 완전 언어]], 다항 시간에 환원한다는 것은 [[polynomial-time-reduction|다항 시간 환원]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 할당은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. 할당의 값은 $1$과 $0$으로 적는다.

**정리.** $\mathrm{3SAT}$는 NP 완전이다.

**절을 셋씩 자르기.** $C$가 절이 차례로 $K_1, \dots, K_J$인 CNF이고 $K_j$의 길이가 $k_j$라 하자. $1 \le j \le J$이고 $i \ge 1$일 때
$$
\begin{aligned}
\beta(j, i) = {}&m(C) + (k_1 + \cdots + k_{j-1}) \\
&+ (j - 1) + i
\end{aligned}
$$
로 둔다. $j = 1$이면 괄호 안의 합은 $0$이다. $j$를 정하고 $k = k_j$, $K_j$의 리터럴을 차례로 $l_1, \dots, l_k$라 하자. $\mathtt{+}z_i$는 리터럴 $(\mathtt{+}, \beta(j, i))$를, $\mathtt{-}z_i$는 $(\mathtt{-}, \beta(j, i))$를 줄여 쓴 것이다. CNF $E_j$를 다음 표로 정한다. 표에서는 절을 괄호로 묶었다.

| $k$ | $E_j$의 절 |
|---|---|
| $0$ | $(\mathtt{+}z_1, \mathtt{+}z_1, \mathtt{+}z_1)$, $(\mathtt{-}z_1, \mathtt{-}z_1, \mathtt{-}z_1)$ |
| $1$ | $(l_1, l_1, l_1)$ |
| $2$ | $(l_1, l_2, l_2)$ |
| $3$ | $(l_1, l_2, l_3)$ |

$k \ge 4$이면 $E_j$는 다음 $k - 2$개의 절을 차례로 적은 것이다.
$$
\begin{aligned}
&(l_1, l_2, \mathtt{+}z_1), \\
&(\mathtt{-}z_{i-1}, l_{i+1}, \mathtt{+}z_i) \quad (2 \le i \le k - 3), \\
&(\mathtt{-}z_{k-3}, l_{k-1}, l_k)
\end{aligned}
$$
$k = 4$이면 가운데 줄의 절은 없다. $E_1, \dots, E_J$를 차례로 이은 CNF를 $\widehat{C}$로 쓴다. $C$가 빈 CNF이면 $\widehat{C}$도 빈 CNF이다.

다음이 성립한다. $C$는 CNF이고 $v$는 할당이다.

1. (크기) $\widehat{C}$의 절의 길이는 모두 $3$이다. 새 변수의 번호, 곧 $\widehat{C}$에 나오는 $\beta(j, i)$는 모두 $m(C)$보다 크고, $(j, i)$가 다르면 서로 다르다. $\widehat{C}$의 절의 개수는 $k_1 + \cdots + k_J + 2J$ 이하이고 $m(\widehat{C}) \le m(C) + k_1 + \cdots + k_J + J$이다. $C$의 모든 절의 길이가 $3$이면 $\widehat{C} = C$이다.
2. (제한) $v$가 $\widehat{C}$를 만족하면 $v$는 $C$를 만족한다. 특히 $v_g$가 $\widehat{C}$를 만족하면, $g$의 처음 $m(C)$글자까지만 남긴 단어 $g'$에서도 $v_{g'}$이 $C$를 만족한다($|g| < m(C)$이면 $g' = g$이다).
3. (확장) $v$가 $C$를 만족한다고 하자. 할당 $\widehat{v}$를 다음으로 정하면 $\widehat{v}$는 $\widehat{C}$를 만족한다.
   - $k_j \ge 4$이고 $1 \le i \le k_j - 3$일 때, $K_j$의 처음 $i + 1$개의 리터럴 가운데 $v$가 만족하는 것이 하나도 없으면 $\widehat{v}(p_{\beta(j, i)}) = 1$이고, 있으면 $0$이다.
   - 다른 번호 $i$에서는 $\widehat{v}(p_i) = v(p_i)$이다. 특히 $i \le m(C)$이면 그렇다.
4. (만족가능성) $C$가 만족가능한 것은 정확히 $\widehat{C}$가 만족가능할 때이다.
5. (환원) $z = \langle C \rangle$이면 $\langle \widehat{C} \rangle$이고, $z \in U^*$가 CNF의 부호가 아니면 $\mathtt{;}$인 함수 $h : U^* \to U^*$는 $\mathsf{FP}$의 원소이고, $\mathrm{SAT}$를 $\mathrm{3SAT}$로 다항 시간에 환원한다.
6. (큰 물음과의 관계) $\mathrm{3SAT} \in \mathsf{P}$인 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
:::

:::english
Literals, clauses, CNFs, satisfaction, $m(C)$, codes $\langle C \rangle \in U^*$, $\mathrm{SAT}$, $\mathrm{3SAT}$ and the assignments $v_g$ are as in "Conjunctive Normal Forms and Their Codes". The length of a clause counts repeated literals separately, and $\mathrm{3SAT}$ is the language of the codes of all satisfiable CNFs in which every clause has length exactly $3$. NP-completeness is as in "NP-Complete Languages", polynomial-time reductions are as in "Polynomial-Time Reduction", $\mathsf{NP}$ is as in "Certificates and the Class NP", $\mathsf{FP}$ and $\mathsf{P}$ are as in "Polynomial-Time Functions and the Class P", and assignments are as in "Truth Assignment and the Truth Value of a Formula". The values of assignments are written $1$ and $0$.

**Theorem.** $\mathrm{3SAT}$ is NP-complete.

**Cutting clauses into threes.** Let $C$ be a CNF with clauses $K_1, \dots, K_J$ in order, and let $k_j$ be the length of $K_j$. For $1 \le j \le J$ and $i \ge 1$ put
$$
\begin{aligned}
\beta(j, i) = {}&m(C) + (k_1 + \cdots + k_{j-1}) \\
&+ (j - 1) + i.
\end{aligned}
$$
If $j = 1$, the sum in parentheses is $0$. Fix $j$, put $k = k_j$, and let $l_1, \dots, l_k$ be the literals of $K_j$ in order. We abbreviate the literal $(\mathtt{+}, \beta(j, i))$ as $\mathtt{+}z_i$ and $(\mathtt{-}, \beta(j, i))$ as $\mathtt{-}z_i$. Define a CNF $E_j$ by the following table, where clauses are enclosed in parentheses.

| $k$ | Clauses of $E_j$ |
|---|---|
| $0$ | $(\mathtt{+}z_1, \mathtt{+}z_1, \mathtt{+}z_1)$, $(\mathtt{-}z_1, \mathtt{-}z_1, \mathtt{-}z_1)$ |
| $1$ | $(l_1, l_1, l_1)$ |
| $2$ | $(l_1, l_2, l_2)$ |
| $3$ | $(l_1, l_2, l_3)$ |

If $k \ge 4$, $E_j$ consists of the following $k - 2$ clauses in order.
$$
\begin{aligned}
&(l_1, l_2, \mathtt{+}z_1), \\
&(\mathtt{-}z_{i-1}, l_{i+1}, \mathtt{+}z_i) \quad (2 \le i \le k - 3), \\
&(\mathtt{-}z_{k-3}, l_{k-1}, l_k)
\end{aligned}
$$
If $k = 4$, there are no clauses in the middle line. The CNF obtained by concatenating $E_1, \dots, E_J$ in order is written $\widehat{C}$. If $C$ is the empty CNF, so is $\widehat{C}$.

The following hold. Here $C$ is a CNF and $v$ is an assignment.

1. (Size) All clauses of $\widehat{C}$ have length $3$. The indices of the new variables, that is, the $\beta(j, i)$ occurring in $\widehat{C}$, are all greater than $m(C)$, and they are distinct for distinct $(j, i)$. The number of clauses of $\widehat{C}$ is at most $k_1 + \cdots + k_J + 2J$, and $m(\widehat{C}) \le m(C) + k_1 + \cdots + k_J + J$. If all clauses of $C$ have length $3$, then $\widehat{C} = C$.
2. (Restriction) If $v$ satisfies $\widehat{C}$, then $v$ satisfies $C$. In particular, if $v_g$ satisfies $\widehat{C}$, then for the word $g'$ obtained by keeping only the first $m(C)$ letters of $g$, $v_{g'}$ also satisfies $C$ (if $|g| < m(C)$, then $g' = g$).
3. (Extension) Suppose that $v$ satisfies $C$. If the assignment $\widehat{v}$ is defined as follows, then $\widehat{v}$ satisfies $\widehat{C}$.
   - For $k_j \ge 4$ and $1 \le i \le k_j - 3$, $\widehat{v}(p_{\beta(j, i)}) = 1$ if none of the first $i + 1$ literals of $K_j$ is satisfied by $v$, and $0$ if one of them is.
   - For the other indices $i$, $\widehat{v}(p_i) = v(p_i)$. In particular this is so if $i \le m(C)$.
4. (Satisfiability) $C$ is satisfiable if and only if $\widehat{C}$ is satisfiable.
5. (The reduction) The function $h : U^* \to U^*$ with value $\langle \widehat{C} \rangle$ if $z = \langle C \rangle$, and $\mathtt{;}$ if $z \in U^*$ is not the code of a CNF, is an element of $\mathsf{FP}$ and reduces $\mathrm{SAT}$ to $\mathrm{3SAT}$ in polynomial time.
6. (Relation to the big question) $\mathrm{3SAT} \in \mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$.
:::

## 직관

여섯 사람에게 "여러분 가운데 한 명은 열쇠를 가지고 있어야 합니다"라고 요구한다고 합시다. 그런데 한 번에 세 사람하고만 이야기할 수 있습니다. 그러면 쪽지를 돌리면 됩니다. 첫 방의 두 사람은 자기들에게 열쇠가 없으면 "아직 없음"이라는 쪽지를 다음 방에 보냅니다. 쪽지를 받은 방의 한 사람은 열쇠를 내놓거나 쪽지를 다시 다음 방에 보냅니다. 마지막 방의 두 사람은 쪽지를 받으면 열쇠를 내놓아야 합니다.

새 변수 $z_i$가 이 쪽지입니다. $z_i$가 참이라는 것은 "처음 $i + 1$개의 리터럴 가운데 맞는 것이 아직 없다"는 뜻입니다. 절 $(\mathtt{-}z_{i-1}, l_{i+1}, \mathtt{+}z_i)$는 "쪽지를 받았으면 $l_{i+1}$이 맞거나 쪽지를 넘긴다"입니다. 모든 리터럴이 틀리면 쪽지가 마지막 절까지 가서 그 절이 깨집니다. 맞는 것이 하나라도 있으면 쪽지는 거기서 멈춥니다.

짧은 절은 같은 리터럴을 겹쳐 적으면 됩니다. "또는"에서 같은 말을 두 번 해도 뜻은 같습니다. 빈 절만은 겹칠 리터럴이 없으므로, 만족할 수 없는 절 두 개를 새 변수로 만듭니다.

$C$와 $\widehat{C}$는 같은 할당이 만족하는 식이 아닙니다. $\widehat{C}$에는 새 변수가 있기 때문입니다. 두 식이 나누어 갖는 것은 **만족가능하다는 성질**입니다. (2)와 (3)은 조금 더 말합니다. $\widehat{C}$의 답은 그대로 $C$의 답이고, $C$의 답은 새 변수의 값만 알맞게 정하면 $\widehat{C}$의 답이 됩니다.

이 정리의 쓸모는 출발점이 단순해진다는 데 있습니다. 다른 문제가 어렵다는 것을 보이려면 이미 NP 완전인 언어에서 그 문제로 환원해야 합니다. 절의 길이가 늘 $3$이면 절마다 똑같은 모양의 작은 부품을 하나씩 만들면 됩니다.

## 증명

:::idea
절 하나를 자른 $E_j$만 따로 본다. $E_j$를 만족하는 할당은 $K_j$의 리터럴 가운데 하나를 만족하고, 거꾸로 그런 할당은 새 변수의 값을 정해 $E_j$를 만족하게 할 수 있다. 절마다 다른 새 변수를 쓰므로 절들을 모아도 서로 부딪치지 않는다. 새 변수의 번호는 앞 절들의 길이로 정해지는 식이어서 다항 시간에 적을 수 있다.
:::

:::hint[1. 쪽지가 끝까지 간다]
$k \ge 4$이고 어떤 할당이 $E_j$를 만족하는데 $l_1, \dots, l_k$는 하나도 만족하지 않는다고 하자. 첫 절에서 $z_1$의 값은 무엇인가? 다음 절에서 $z_2$의 값은 무엇인가?
:::

:::hint[2. 새 변수의 값]
$l_1, \dots, l_{i+1}$이 모두 틀렸을 때만 $z_i$를 참으로 두자. 가운데 절에서 $z_{i-1}$이 참이고 $z_i$가 거짓이면 $l_{i+1}$은 어떤가?
:::

:::hint[3. 새 변수의 번호를 적기]
$k_1 + \cdots + k_{j-1}$은 처음 $j - 1$개의 절에 적힌 리터럴의 개수이다. 부호에서 이 개수를 세려면 어떤 목록의 항을 세면 되는가?
:::

:::proof
[[cnf-formula|논리곱 표준형과 그 부호]]의 번호는 "CF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[np-complete-language|NP 완전 언어]]의 번호는 "NC"를 붙여 인용한다.

**(1)** 절의 길이는 정의에서 모두 $3$이다. $E_j$에 나오는 $\beta(j, i)$에서 $i$는 $1$ 이상 $k_j + 1$ 이하이다. $k_j = 0$이면 $i = 1$뿐이고, $k_j \ge 4$이면 $i \le k_j - 3$이며, 다른 경우에는 새 변수가 없기 때문이다. $1 \le i \le k_j + 1$이면 $j < J$일 때
$$
\beta(j, i) \le \beta(j, k_j + 1) < \beta(j + 1, 1)
$$
이다. $\beta(j + 1, 1) = \beta(j, k_j + 1) + 1$이기 때문이다. 그러므로 $\widehat{C}$에 나오는 새 번호는 $(j, i)$가 다르면 서로 다르고, 모두 $\beta(1, 1) = m(C) + 1$ 이상이며 $\beta(J, k_J + 1) = m(C) + k_1 + \cdots + k_J + J$ 이하이다. 새 번호가 아닌 번호는 $C$에 나오는 것이므로 $m(C)$ 이하이다. $E_j$의 절의 개수는 $k_j = 0$이면 $2$, $1 \le k_j \le 3$이면 $1$, $k_j \ge 4$이면 $k_j - 2$이므로 늘 $k_j + 2$ 이하이다. 마지막 말은 $k_j = 3$의 줄에서 나온다.

**(2)** $v$가 $\widehat{C}$를 만족한다고 하자. $j$를 정하고 $v$가 $K_j$를 만족한다는 것을 보인다. $v$는 $E_j$를 만족한다. $k_j = 0$이면 $v(p_{\beta(j, 1)})$이 $1$이면서 $0$이어야 하므로 이 경우는 일어나지 않는다. $1 \le k_j \le 3$이면 $E_j$의 절 하나와 $K_j$에 나오는 리터럴의 집합이 같으므로 CF (3)의 (ii)에 의한다.

$k = k_j \ge 4$이고 $v$가 $l_1, \dots, l_k$를 하나도 만족하지 않는다고 하자. $1 \le i \le k - 3$에서 $v$가 $\mathtt{+}z_i$를 만족한다는 것을 $i$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $i = 1$이면 첫 절에서 나온다. $2 \le i \le k - 3$이고 $v$가 $\mathtt{+}z_{i-1}$을 만족하면, 절 $(\mathtt{-}z_{i-1}, l_{i+1}, \mathtt{+}z_i)$에서 앞의 두 리터럴이 만족되지 않으므로 $\mathtt{+}z_i$가 만족된다. 그러면 $i = k - 3$에서 마지막 절 $(\mathtt{-}z_{k-3}, l_{k-1}, l_k)$의 세 리터럴이 모두 만족되지 않아 모순이다. 그러므로 $v$는 $K_j$를 만족한다.

$v_g$가 $\widehat{C}$를 만족하면 $C$를 만족한다. $i \le m(C)$에서 $v_{g'}(p_i) = v_g(p_i)$이므로 CF (3)의 (i)에 의해 $v_{g'}$도 $C$를 만족한다.

**(3)** (1)에 의해 새 번호는 서로 다르고 $m(C)$보다 크므로 $\widehat{v}$가 정해지고, $\widehat{v}$와 $v$는 $m(C)$ 이하의 번호에서 같다. 따라서 $C$의 리터럴을 만족하는지는 두 할당에서 같다. $v$가 $C$를 만족하므로 길이가 $0$인 절은 없다. $1 \le k_j \le 3$이면 (2)에서와 같이 $\widehat{v}$가 $E_j$를 만족한다.

$k = k_j \ge 4$라 하자. 첫 절에서 $l_1$과 $l_2$가 만족되지 않으면 정의에 의해 $\widehat{v}$는 $\mathtt{+}z_1$을 만족한다. $2 \le i \le k - 3$인 가운데 절에서 $\mathtt{-}z_{i-1}$과 $l_{i+1}$이 만족되지 않는다고 하자. $\widehat{v}(p_{\beta(j, i-1)}) = 1$이므로 $l_1, \dots, l_i$가 모두 만족되지 않고, $l_{i+1}$도 그러하므로 $\widehat{v}$는 $\mathtt{+}z_i$를 만족한다. 마지막 절에서 $\mathtt{-}z_{k-3}$이 만족되지 않으면 $l_1, \dots, l_{k-2}$가 모두 만족되지 않는다. $v$가 $K_j$를 만족하므로 $l_{k-1}$이나 $l_k$가 만족된다. 그러므로 $\widehat{v}$는 $E_j$의 모든 절을 만족한다.

**(4)** (2)와 (3)이다.

**(5)** 상수, 합성, 경우 나누기, 논리 연산과 이어 붙이기는 [[polynomial-time-function|다항 시간 함수]]의 (6)의 (i)–(iii)과 CL (1)–(4)에 의하며 다시 적지 않는다. CF (1)의 (iii)에 의해 $z$가 CNF의 부호인지에 따라 경우를 나눌 수 있으므로 $z = \langle C \rangle$라 하자.

*번호.* 처음 $j - 1$개의 절의 부호로 된 목록은 LO (1)의 (v)의 $\operatorname{takeL}_{\mathtt{;}}(z, 1^{j-1})$이다. 여기에서 $\mathtt{;}$를 모두 지우면 LO (8)에 의해 그 절들의 리터럴의 부호를 항으로 하는 목록이 되고, 그 항의 개수가 $k_1 + \cdots + k_{j-1}$이다. LO (1)의 (ii)에 의해 $(1^{j-1}, z)$에서 이 수만큼의 $1$을 값으로 하는 함수는 $\mathsf{FP}$의 원소이다. CF (2)의 (i)이 $1^{m(C)}$을 주므로, BF (2)의 (i)에 의해 $(1^{i-1}, 1^{j-1}, z)$에서 $1^{\beta(j, i)}$을 값으로 하는 함수도 $\mathsf{FP}$의 원소이다.

*절 하나.* $(1^{j-1}, z)$에서 $1^{k_j}$과 리터럴 $l_r$의 부호는 CF (2)의 (ii), (iii)으로 얻는다. $E_j$의 부호를 만들 때는 $k_j$가 $0$, $1$, $2$, $3$인 경우와 $4$ 이상인 경우로 나눈다. 앞의 네 경우와, $4$ 이상일 때의 첫 절과 마지막 절은 정해진 개수의 리터럴의 부호를 이은 것이다. $1^{k-3}$, $1^{k-1}$은 $1^k$에서 BF (1)의 (ii)로 얻는다. 가운데 절은 $2 \le i \le k - 3$인 $k - 4$개이다. $i = i' + 2$로 두면 $(1^{i'}, 1^{j-1}, z)$에서 그 절의 부호를 값으로 하는 함수가 $\mathsf{FP}$의 원소이고, LO (2)의 (i)을 $w$에 $1^{k-4}$을 넣어 쓰면 $0 \le i' < k - 4$에 대하여 이은 단어를 얻는다.

*모으기.* CF (2)의 (i)이 $1^J$을 주므로 LO (2)의 (i)으로 $E_1, \dots, E_J$의 부호를 이으면 CF (1)의 (i)에 의해 $\langle \widehat{C} \rangle$이다. 그러므로 $h \in \mathsf{FP}$이다.

*환원.* $z = \langle C \rangle$이면 (1)에 의해 $\widehat{C}$의 절의 길이가 모두 $3$이므로, $h(z) \in \mathrm{3SAT}$인 것은 정확히 $\widehat{C}$가 만족가능할 때이다. (4)에 의해 이것은 $z \in \mathrm{SAT}$와 같다. $z$가 CNF의 부호가 아니면 $z \notin \mathrm{SAT}$이다. $h(z) = \mathtt{;}$은 빈 절 하나로 된 CNF의 부호이고 이 CNF는 만족가능하지 않으므로 $h(z) \notin \mathrm{3SAT}$이다.

**정리의 증명.** CF (4)의 (iii)에 의해 $\mathrm{3SAT} \in \mathsf{NP}$이다. [[cook-levin-theorem|쿡–레빈 정리]]에 의해 $\mathrm{SAT}$는 NP 완전이고 (5)에 의해 $\mathrm{SAT} \le_{\mathrm{p}} \mathrm{3SAT}$이므로, NC (2)의 (i)에 의해 $\mathrm{3SAT}$는 NP 완전이다.

**(6)** $\mathrm{3SAT}$가 NP 완전이므로 NC (3)의 (ii)이다.
:::

## 예시와 반례

:::example[길이가 2, 5, 0 인 절]
$C$의 절이 차례로 다음과 같다고 합시다.
$$
\begin{aligned}
K_1 &: (\mathtt{+}, 1), (\mathtt{-}, 2) \\
K_2 &: (\mathtt{+}, 2), (\mathtt{+}, 3), (\mathtt{-}, 1), \\
&\quad\ (\mathtt{+}, 4), (\mathtt{-}, 3) \\
K_3 &: \text{빈 절}
\end{aligned}
$$
$m(C) = 4$이고 $k_1 = 2$, $k_2 = 5$, $k_3 = 0$입니다. $\beta(2, 1) = 4 + 2 + 1 + 1 = 8$, $\beta(2, 2) = 9$, $\beta(3, 1) = 4 + 7 + 2 + 1 = 14$입니다. $\widehat{C}$의 절은 다음과 같습니다.
$$
\begin{aligned}
E_1 &: (\mathtt{+}, 1), (\mathtt{-}, 2), (\mathtt{-}, 2) \\
E_2 &: (\mathtt{+}, 2), (\mathtt{+}, 3), (\mathtt{+}, 8) \\
&\phantom{:}\ (\mathtt{-}, 8), (\mathtt{-}, 1), (\mathtt{+}, 9) \\
&\phantom{:}\ (\mathtt{-}, 9), (\mathtt{+}, 4), (\mathtt{-}, 3) \\
E_3 &: (\mathtt{+}, 14), (\mathtt{+}, 14), (\mathtt{+}, 14) \\
&\phantom{:}\ (\mathtt{-}, 14), (\mathtt{-}, 14), (\mathtt{-}, 14)
\end{aligned}
$$
번호 $5$, $6$, $7$과 $10$부터 $13$까지는 쓰이지 않습니다. 번호를 빈틈없이 쓰는 것보다 식이 간단한 것이 낫습니다. $K_3$이 빈 절이므로 $C$도 $\widehat{C}$도 만족가능하지 않습니다.
:::

:::example[할당을 늘리기]
$C$의 절이 $(\mathtt{+}, 1), (\mathtt{+}, 2), (\mathtt{+}, 3), (\mathtt{+}, 4), (\mathtt{+}, 5)$ 하나이면 $m(C) = 5$이고 새 번호는 $6$과 $7$입니다. $\widehat{C}$의 절은 $(\mathtt{+}, 1), (\mathtt{+}, 2), (\mathtt{+}, 6)$과 $(\mathtt{-}, 6), (\mathtt{+}, 3), (\mathtt{+}, 7)$과 $(\mathtt{-}, 7), (\mathtt{+}, 4), (\mathtt{+}, 5)$입니다. $v$가 $p_4$만 참으로 둔다면 처음 두 리터럴이 틀렸으므로 $\widehat{v}(p_6) = 1$이고, 처음 세 리터럴이 틀렸으므로 $\widehat{v}(p_7) = 1$입니다. 세 절이 차례로 $p_6$, $p_7$, $p_4$로 만족됩니다.
:::

:::counterexample[늘린 할당은 하나가 아닐 수 있다]
$C$의 절이 $(\mathtt{+}, 1), (\mathtt{+}, 2), (\mathtt{+}, 3), (\mathtt{+}, 4)$ 하나이고 $v$가 $p_1$과 $p_3$만 참으로 둔다고 합시다. $\widehat{C}$의 절은 $(\mathtt{+}, 1), (\mathtt{+}, 2), (\mathtt{+}, 5)$와 $(\mathtt{-}, 5), (\mathtt{+}, 3), (\mathtt{+}, 4)$이고, $p_5$의 값은 $0$이어도 $1$이어도 됩니다. (3)의 $\widehat{v}$는 그 가운데 $0$을 고른 것입니다. 그래서 $C$와 $\widehat{C}$를 만족하는 할당의 개수는 나오는 번호에서만 세어도 다를 수 있습니다.
:::

:::counterexample[절들이 새 변수를 함께 쓰면]
절 $(\mathtt{+}, 1), (\mathtt{+}, 1), (\mathtt{+}, 2), (\mathtt{+}, 2)$와 절 $(\mathtt{+}, 2), (\mathtt{+}, 2), (\mathtt{+}, 1), (\mathtt{+}, 1)$과 절 $(\mathtt{-}, 1)$로 된 $C$는 $p_1$이 거짓, $p_2$가 참이면 만족됩니다. 앞의 두 절을 같은 새 변수 $p_3$으로 자르면 첫째 절에서 $(\mathtt{+}, 1), (\mathtt{+}, 1), (\mathtt{+}, 3)$이, 둘째 절에서 $(\mathtt{-}, 3), (\mathtt{+}, 1), (\mathtt{+}, 1)$이 나옵니다. $p_1$이 거짓이어야 하므로 $p_3$은 참이면서 거짓이어야 합니다. 그래서 만족가능하지 않은 식이 됩니다. $\beta(j, i)$가 $j$에 따라 달라야 하는 까닭입니다.
:::

## 확인 질문

:::check[길이가 10 인 절 하나를 자르면 절과 새 변수는 몇 개일까요?]
절은 $k - 2 = 8$개, 새 변수는 $k - 3 = 7$개입니다. 새 절의 리터럴 $24$개 가운데 $10$개가 원래의 리터럴이고, 나머지 $14$개는 새 변수마다 양과 음으로 한 번씩 나온 것입니다.
:::

:::check[같은 방법으로 절의 길이를 2 로 맞출 수 있을까요?]
이 방법으로는 되지 않습니다. 가운데 절에는 받은 쪽지, 원래의 리터럴, 넘기는 쪽지의 세 자리가 필요합니다. 두 자리뿐이면 쪽지를 받고 넘기는 것만으로 자리가 다 차서 원래의 리터럴을 볼 수 없습니다. 다른 방법이 있는지는 이 증명이 말해 주지 않습니다.
:::

:::check[부호가 아닌 단어를 빈 단어 ε 으로 보내면 왜 안 될까요?]
$\varepsilon$은 빈 CNF의 부호이고, 빈 CNF에는 길이가 $3$이 아닌 절이 없으며 모든 할당이 만족합니다. 그래서 $\varepsilon \in \mathrm{3SAT}$이고, $\mathrm{SAT}$에 속하지 않는 단어가 $\mathrm{3SAT}$에 속하는 단어로 가게 됩니다.
:::
