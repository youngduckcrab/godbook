---
title: 부분집합의 합 문제
title_en: The Subset Sum Problem
aliases: [부분집합 합 문제, SUBSETSUM, 부분집합의 합은 NP 완전, 유사 다항 시간, 단항 표기, subset sum, SUBSET-SUM is NP-complete, pseudo-polynomial time]
kind: theorem
field: computer-science
msc: ["68Q17", "68Q15"]
level: undergrad
summary: 이진 표기로 적은 수의 목록에서 몇 개를 골라 더해 정해진 수를 만들 수 있는지 묻는 언어는 NP 완전이다. 3SAT 의 변수와 절마다 팔진 자리를 하나씩 두고, 어떻게 골라 더해도 올림이 생기지 않는 수를 만들어 환원한다. 목표로 하는 수가 입력의 길이의 다항식 이하이면 같은 물음에 다항 시간에 답할 수 있으므로, 수를 이진 표기로 적는지 1 의 줄로 적는지가 차이를 만든다.
requires: [cnf-formula, three-sat-is-np-complete, np-complete-language, polynomial-time-reduction, class-np, polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-binary-arithmetic, turing-machine, time-and-space-of-a-turing-machine, formal-language, truth-assignment, sum-over-a-finite-set, prime-power-divisors, division-theorem, mathematical-induction]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/SubsetSum.lean:84 (SubsetSum), 148 (mem_NP), 164–187 (literalDigits, octal, digitNumbers, digitTarget, toSubsetSum), 407 (digit_mem_SubsetSum_iff_counts), 455 (counts_iff_satisfiable), 548 (toSubsetSum_mem_iff), 648 (SubsetSum_npComplete)"
    checked: original
    note: "팔진 자리를 쓰는 환원이 이 항목과 같다. 출처는 절에 겹쳐 나온 리터럴을 한 번으로 세고 이 항목은 횟수로 센다. 출처는 식에 나오는 변수에만 자리를 두고 변수 자리를 낮은 쪽에 놓는다. 이 항목은 가장 큰 번호까지 모든 번호에 자리를 두고 높은 쪽에 놓는다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:28226 (정의), 28234 (NP 완전성과 증명), 28275 (변수 하나, 절 하나인 수의 표), 28337–28344 (올림에 대한 주의), 28369–28372 (연습문제), 28394 (이진 자리를 쓴 환원에 대한 연습문제)"
    checked: original
    note: "십진 자리로 같은 표를 만든다. 자리의 합이 5 이하여서 올림이 없다는 논증이 (3)과 같다. 예시 '절이 둘인 식의 표'는 출처가 수의 표를 만들어 보인 예, 절이 둘인 식의 표를 만드는 출처의 연습문제와 같은 발상이고 식이 다르다. 반례 '8 대신 3 의 거듭제곱을 쓰면'은 십진 대신 이진 자리를 쓴 환원의 틀린 곳을 찾는 출처의 연습문제, 밑이 작으면 올림이 생긴다는 출처의 주의와 같은 발상이다. 출처는 절에 겹쳐 나온 리터럴을 한 번으로 세고 이 항목은 횟수로 센다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Komplexität, 02_komplexitaet.tex:1737 (Def SubsetSum), 1624–1628 (환원의 출발 문제), 1743–1770 (NP 완전이라는 정리와 증명), 1774–1789 (Bem, pseudo-polynomiell lösbar)"
    checked: original
    note: "출처는 절마다 리터럴이 넷인 식에 대하여, 절마다 참인 리터럴과 거짓인 리터럴이 둘씩인 할당이 있는지를 묻는 문제에서 환원하고, 수를 이진 자리의 쌍으로 적는다. (6)의 방법은 출처의 Bem 에 있는, 처음 몇 개의 수로 만들 수 있는 합의 집합을 차례로 구하는 방법이다. 출처도 수를 1 의 줄로 적으면 P 에 속한다고 적는다."
  - ref: barak-introduction-tcs
    loc: "lec_12_NP.md:337–402 (The subset sum problem, #subsetsum-thm)"
    checked: original
    note: "출처는 0 과 1 의 값을 갖는 변수의 일차방정식을 거쳐 환원한다. 충분히 큰 밑을 써서 올림이 없게 하는 것이 같다. 출처도 이진 표기 그대로 더하면 올림이 생긴다는 것을 말하고 밑을 키운다. 반례 '8 대신 3 의 거듭제곱을 쓰면'과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{FP}$, $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], 다항 시간에 환원한다는 것은 [[polynomial-time-reduction|다항 시간 환원]], NP 완전은 [[np-complete-language|NP 완전 언어]]의 것이다. 글자 $\#$은 [[turing-machine|튜링 기계]], 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어의 길이는 [[formal-language|언어와 언어의 연산]], 끝맺은 목록 $[\dots]_{\#}$과 그 항은 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]], 이진 표기 $\operatorname{bin}$, 길이를 정한 표기 $\operatorname{bin}_3$, 값 $\operatorname{val}$은 [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 것이다. 리터럴, 절, CNF, $m(C)$, 부호 $\langle C \rangle \in U^*$, $\mathrm{3SAT}$는 [[cnf-formula|논리곱 표준형과 그 부호]], 할당과 그 값 $1$, $0$은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. $\sum_{i \in I}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 공집합 위의 합은 $0$이다. $8^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

**수의 목록.** $r \ge 0$이고 $a_1, \dots, a_r$가 수일 때 $\{0, 1, \#\}$ 위의 단어
$$
\begin{aligned}
&\operatorname{nums}(a_1, \dots, a_r) \\
&\quad = [\operatorname{bin}(a_1), \dots, \operatorname{bin}(a_r)]_{\#}
\end{aligned}
$$
를 $a_1, \dots, a_r$의 **부호**라 한다. $\operatorname{bin}(0) = \varepsilon$이므로 $0$은 빈 항으로 적힌다. $\operatorname{nums}(\,) = \varepsilon$이고 $\operatorname{nums}(0) = \#$이다. $0$으로 시작하는 항이 있는 목록은 부호가 아니다.

**부분집합의 합 문제.** 수 $r \ge 0$, $t$, $a_1, \dots, a_r$에 대하여
$$
\sum_{i \in I} a_i = t
$$
인 $I \subseteq \{1, \dots, r\}$가 있는 부호 $\operatorname{nums}(t, a_1, \dots, a_r)$ 전체의 언어를 $\mathrm{SUBSETSUM} \subseteq \{0, 1, \#\}^*$로 쓴다. 첫 항 $t$를 **목표**(target)라 한다. 같은 수가 여러 번 나와도 되고, 번호가 다르면 따로 고른다. $I = \emptyset$이어도 되므로 $t = 0$이면 늘 속하고, $r = 0$이면 $t = 0$일 때만 속한다.

**팔진 자리.** $D \ge 0$이고 $e_1, \dots, e_D$가 수일 때
$$
\operatorname{oct}(e_1, \dots, e_D) = \sum_{p \in \{1, \dots, D\}} e_p\, 8^{D - p}
$$
로 둔다. $e_p$는 $7$보다 커도 된다. $D = 0$이면 값은 $0$이다.

**CNF 에서 수로.** $C$가 절이 차례로 $K_1, \dots, K_J$이고 절의 길이가 모두 $3$인 CNF이고 $M = m(C)$라 하자. $1 \le i \le M$, $1 \le j \le J$일 때 절 $K_j$에 리터럴 $(\mathtt{+}, i)$가 나오는 횟수를 $\kappa_{+}(i, j)$, $(\mathtt{-}, i)$가 나오는 횟수를 $\kappa_{-}(i, j)$로 쓴다. 겹쳐 나오면 겹친 만큼 센다. 아래에서 $K_j$의 세 리터럴이라 할 때도 겹친 것을 따로 센다. 자리가 $D = M + J$개인 수 $2M + 2J$개 $a_1, \dots, a_{2M + 2J}$와 $t$를, 다음 표의 숫자를 차례로 적은 $\operatorname{oct}$의 값으로 정한다. $p$번째 자리($1 \le p \le M$)를 변수 $p$의 자리, $M + q$번째 자리($1 \le q \le J$)를 절 $q$의 자리라 한다. $1 \le i \le M$, $1 \le j \le J$이다.

| 수 | 변수 $p$의 자리 | 절 $q$의 자리 |
|---|---|---|
| $a_{2i-1}$ | $p = i$이면 $1$, 아니면 $0$ | $\kappa_{+}(i, q)$ |
| $a_{2i}$ | $p = i$이면 $1$, 아니면 $0$ | $\kappa_{-}(i, q)$ |
| $a_{2M+2j-1}$ | $0$ | $q = j$이면 $1$, 아니면 $0$ |
| $a_{2M+2j}$ | $0$ | $q = j$이면 $1$, 아니면 $0$ |
| $t$ | $1$ | $3$ |

이 $t$와 $a_1, \dots, a_{2M+2J}$를 $C$의 **수의 표**라 한다. $C$가 빈 CNF이면 $M = J = 0$이고 $t = 0$이며 다른 수는 없다.

다음이 성립한다.

1. (부호)
   - (i) $r$와 $a_1, \dots, a_r$는 $\operatorname{nums}(a_1, \dots, a_r)$에서 하나로 정해진다. 부호 전체의 언어는 $\mathsf{P}$에 속한다.
   - (ii) $y = \operatorname{nums}(a_1, \dots, a_r)$이고 $g \in \{0, 1\}^*$일 때, $I_g = \{i : 1 \le i \le r,\ i \le |g|,\ g(i) = 1\}$로 둔다. $(y, g)$에서 값이 $\operatorname{bin}\bigl(\sum_{i \in I_g} a_i\bigr)$이고, $y$가 부호가 아니면 $\varepsilon$인 함수는 $\mathsf{FP}$의 원소이다.
2. (팔진 자리와 올림) $D \ge 0$이다.
   - (i) $e_1, \dots, e_D$가 모두 $7$ 이하이면, 단어 $\operatorname{bin}_3(e_1) \cdots \operatorname{bin}_3(e_D)$의 값 $\operatorname{val}$은 $\operatorname{oct}(e_1, \dots, e_D)$이다.
   - (ii) $e_1, \dots, e_D$와 $f_1, \dots, f_D$가 모두 $7$ 이하이고 $\operatorname{oct}(e_1, \dots, e_D) = \operatorname{oct}(f_1, \dots, f_D)$이면, 모든 $p$에서 $e_p = f_p$이다.
   - (iii) (올림이 없으면 자리마다 따로) $r \ge 0$이고 $1 \le i \le r$마다 $b_i = \operatorname{oct}(e_{i,1}, \dots, e_{i,D})$라 하자. $I \subseteq \{1, \dots, r\}$이고 $s_p = \sum_{i \in I} e_{i,p}$이면 $\sum_{i \in I} b_i = \operatorname{oct}(s_1, \dots, s_D)$이다. 모든 $s_p$와 $f_p$가 $7$ 이하이면, $\sum_{i \in I} b_i = \operatorname{oct}(f_1, \dots, f_D)$인 것은 정확히 모든 $p$에서 $s_p = f_p$일 때이다.
3. (수의 표의 합) $C$의 수의 표에서 $I \subseteq \{1, \dots, 2M + 2J\}$를 고르자. $\nu_j(I)$를 $K_j$의 세 리터럴 가운데, $2i - 1 \in I$인 $(\mathtt{+}, i)$이거나 $2i \in I$인 $(\mathtt{-}, i)$인 것의 개수라 하고, $\eta_j(I)$를 $2M + 2j - 1$과 $2M + 2j$ 가운데 $I$에 속하는 것의 개수라 하자. $a_i$($i \in I$)의 숫자를 자리마다 더하면 변수 $i$의 자리에서는 $2i - 1$과 $2i$ 가운데 $I$에 속하는 것의 개수, 절 $j$의 자리에서는 $\nu_j(I) + \eta_j(I)$이다. 앞의 것은 $2$ 이하, 뒤의 것은 $5$ 이하이다. 따라서 $\sum_{i \in I} a_i = t$인 것은 정확히 다음 둘이 성립할 때이다.
   - (가) $1 \le i \le M$인 모든 $i$에서 $2i - 1$과 $2i$ 가운데 정확히 하나가 $I$에 속한다.
   - (나) $1 \le j \le J$인 모든 $j$에서 $\nu_j(I) + \eta_j(I) = 3$이다.
4. (부분집합과 할당) $C$와 그 수의 표에 대하여 다음이 성립한다.
   - (i) $\sum_{i \in I} a_i = t$이면, $i \le M$이고 $2i - 1 \in I$일 때 $v(p_i) = 1$이고 다른 번호에서 $v(p_i) = 0$인 할당 $v$가 $C$를 만족한다.
   - (ii) 할당 $v$가 $C$를 만족하고, $K_j$의 세 리터럴 가운데 $v$가 만족하는 것이 $\sigma_j$개라 하자. $I$를, $i \le M$이고 $v(p_i) = 1$인 $i$의 $2i - 1$, $i \le M$이고 $v(p_i) = 0$인 $i$의 $2i$, $\sigma_j \le 2$인 $j$의 $2M + 2j - 1$, $\sigma_j = 1$인 $j$의 $2M + 2j$로 된 집합으로 두면 $\sum_{i \in I} a_i = t$이다.
   - (iii) $C$가 만족가능한 것은 정확히 $\operatorname{nums}(t, a_1, \dots, a_{2M+2J}) \in \mathrm{SUBSETSUM}$일 때이다.
5. (NP 완전)
   - (i) $\mathrm{SUBSETSUM} \in \mathsf{NP}$이다.
   - (ii) $z \in U^*$가 모든 절의 길이가 $3$인 CNF $C$의 부호이면 $C$의 수의 표의 부호 $\operatorname{nums}(t, a_1, \dots, a_{2M+2J})$이고, 아니면 $\operatorname{nums}(1) = 1\#$인 함수 $f : U^* \to \{0, 1, \#\}^*$는 $\mathsf{FP}$의 원소이고 $\mathrm{3SAT}$를 $\mathrm{SUBSETSUM}$으로 다항 시간에 환원한다.
   - (iii) $\mathrm{SUBSETSUM}$은 NP 완전이다. 따라서 $\mathrm{SUBSETSUM} \in \mathsf{P}$인 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
6. (목표가 작을 때)
   - (i) $E$가 입력 알파벳이라 하자. "$y = \operatorname{nums}(t, a_1, \dots, a_r)$인 $r \ge 0$과 수 $t$, $a_1, \dots, a_r$가 있고, $t \le |w|$이며 $y \in \mathrm{SUBSETSUM}$이다"는 $(y, w) \in \{0, 1, \#\}^* \times E^*$에 대한 다항 시간 관계이다.
   - (ii) 수 $c$, $d$를 정하면, $\operatorname{nums}(t, a_1, \dots, a_r) \in \mathrm{SUBSETSUM}$이고 $t$가 이 부호의 길이 $n$에 대한 $c n^d + c$ 이하인 부호 전체의 언어는 $\mathsf{P}$에 속한다.
   - (iii) (수를 $1$의 줄로 적으면) $\sum_{i \in I} a_i = t$인 $I \subseteq \{1, \dots, r\}$가 있는 목록 $[1^t, 1^{a_1}, \dots, 1^{a_r}]_{\#}$ 전체의 언어는 $\mathsf{P}$에 속한다.
:::

:::english
$\mathsf{FP}$ and $\mathsf{P}$ are as in "Polynomial-Time Functions and the Class P", $\mathsf{NP}$ is as in "Certificates and the Class NP", polynomial-time reductions are as in "Polynomial-Time Reduction", and NP-completeness is as in "NP-Complete Languages". The letter $\#$ is as in the item on Turing machines, numbers are as in the item on time and space of a Turing machine, the length of a word is as in the item on languages and their operations, terminated lists $[\dots]_{\#}$ and their items are as in "Polynomial-Time Operations on Lists", and the binary representation $\operatorname{bin}$, the representation $\operatorname{bin}_3$ of prescribed length and the value $\operatorname{val}$ are as in "Binary Arithmetic in Polynomial Time". Literals, clauses, CNFs, $m(C)$, codes $\langle C \rangle \in U^*$ and $\mathrm{3SAT}$ are as in "Conjunctive Normal Forms and Their Codes", and assignments and their values $1$, $0$ are as in the item on truth assignments. The sum $\sum_{i \in I}$ is as in the item on sums over a finite set, and the sum over the empty set is $0$. The powers $8^k$ are as in the item on prime powers and their divisors.

**Lists of numbers.** For $r \ge 0$ and numbers $a_1, \dots, a_r$, the word
$$
\begin{aligned}
&\operatorname{nums}(a_1, \dots, a_r) \\
&\quad = [\operatorname{bin}(a_1), \dots, \operatorname{bin}(a_r)]_{\#}
\end{aligned}
$$
over $\{0, 1, \#\}$ is called the **code** of $a_1, \dots, a_r$. Since $\operatorname{bin}(0) = \varepsilon$, the number $0$ is written as an empty item. We have $\operatorname{nums}(\,) = \varepsilon$ and $\operatorname{nums}(0) = \#$. A list with an item beginning with $0$ is not a code.

**The subset sum problem.** The language of all codes $\operatorname{nums}(t, a_1, \dots, a_r)$, for numbers $r \ge 0$, $t$, $a_1, \dots, a_r$, for which there is $I \subseteq \{1, \dots, r\}$ with
$$
\sum_{i \in I} a_i = t
$$
is written $\mathrm{SUBSETSUM} \subseteq \{0, 1, \#\}^*$. The first item $t$ is called the **target**. The same number may occur several times, and occurrences with different indices are chosen separately. Since $I = \emptyset$ is allowed, the code always belongs to the language if $t = 0$, and if $r = 0$ it belongs only when $t = 0$.

**Octal digits.** For $D \ge 0$ and numbers $e_1, \dots, e_D$ put
$$
\operatorname{oct}(e_1, \dots, e_D) = \sum_{p \in \{1, \dots, D\}} e_p\, 8^{D - p}.
$$
The $e_p$ may be greater than $7$. If $D = 0$, the value is $0$.

**From CNFs to numbers.** Let $C$ be a CNF with clauses $K_1, \dots, K_J$ in order, all of length $3$, and let $M = m(C)$. For $1 \le i \le M$ and $1 \le j \le J$, let $\kappa_{+}(i, j)$ be the number of times the literal $(\mathtt{+}, i)$ occurs in the clause $K_j$, and $\kappa_{-}(i, j)$ the number of times $(\mathtt{-}, i)$ occurs. Repeated occurrences are counted as often as they occur. Below, too, repeated ones are counted separately among the three literals of $K_j$. Define $2M + 2J$ numbers $a_1, \dots, a_{2M + 2J}$ and a number $t$, with $D = M + J$ digits, as the values of $\operatorname{oct}$ at the digits given in order by the following table. The $p$-th digit ($1 \le p \le M$) is called the digit of variable $p$, and the $(M + q)$-th digit ($1 \le q \le J$) the digit of clause $q$. Here $1 \le i \le M$ and $1 \le j \le J$.

| Number | Digit of variable $p$ | Digit of clause $q$ |
|---|---|---|
| $a_{2i-1}$ | $1$ if $p = i$, otherwise $0$ | $\kappa_{+}(i, q)$ |
| $a_{2i}$ | $1$ if $p = i$, otherwise $0$ | $\kappa_{-}(i, q)$ |
| $a_{2M+2j-1}$ | $0$ | $1$ if $q = j$, otherwise $0$ |
| $a_{2M+2j}$ | $0$ | $1$ if $q = j$, otherwise $0$ |
| $t$ | $1$ | $3$ |

These $t$ and $a_1, \dots, a_{2M+2J}$ are called the **number table** of $C$. If $C$ is the empty CNF, then $M = J = 0$, $t = 0$, and there are no other numbers.

The following hold.

1. (Codes)
   - (i) $r$ and $a_1, \dots, a_r$ are determined by $\operatorname{nums}(a_1, \dots, a_r)$. The language of all codes belongs to $\mathsf{P}$.
   - (ii) For $y = \operatorname{nums}(a_1, \dots, a_r)$ and $g \in \{0, 1\}^*$ put $I_g = \{i : 1 \le i \le r,\ i \le |g|,\ g(i) = 1\}$. The function of $(y, g)$ with value $\operatorname{bin}\bigl(\sum_{i \in I_g} a_i\bigr)$, and $\varepsilon$ if $y$ is not a code, is an element of $\mathsf{FP}$.
2. (Octal digits and carries) Let $D \ge 0$.
   - (i) If $e_1, \dots, e_D$ are all at most $7$, then the value $\operatorname{val}$ of the word $\operatorname{bin}_3(e_1) \cdots \operatorname{bin}_3(e_D)$ is $\operatorname{oct}(e_1, \dots, e_D)$.
   - (ii) If $e_1, \dots, e_D$ and $f_1, \dots, f_D$ are all at most $7$ and $\operatorname{oct}(e_1, \dots, e_D) = \operatorname{oct}(f_1, \dots, f_D)$, then $e_p = f_p$ for all $p$.
   - (iii) (Without carries, digits are separate) Let $r \ge 0$ and $b_i = \operatorname{oct}(e_{i,1}, \dots, e_{i,D})$ for $1 \le i \le r$. If $I \subseteq \{1, \dots, r\}$ and $s_p = \sum_{i \in I} e_{i,p}$, then $\sum_{i \in I} b_i = \operatorname{oct}(s_1, \dots, s_D)$. If all $s_p$ and $f_p$ are at most $7$, then $\sum_{i \in I} b_i = \operatorname{oct}(f_1, \dots, f_D)$ if and only if $s_p = f_p$ for all $p$.
3. (Sums in the number table) Choose $I \subseteq \{1, \dots, 2M + 2J\}$ in the number table of $C$. Let $\nu_j(I)$ be the number of those among the three literals of $K_j$ that are $(\mathtt{+}, i)$ with $2i - 1 \in I$ or $(\mathtt{-}, i)$ with $2i \in I$, and let $\eta_j(I)$ be the number of elements of $I$ among $2M + 2j - 1$ and $2M + 2j$. Adding the digits of the $a_i$ ($i \in I$) digit by digit gives, at the digit of variable $i$, the number of elements of $I$ among $2i - 1$ and $2i$, and at the digit of clause $j$, $\nu_j(I) + \eta_j(I)$. The former is at most $2$ and the latter at most $5$. Hence $\sum_{i \in I} a_i = t$ if and only if the following two hold.
   - (a) For every $i$ with $1 \le i \le M$, exactly one of $2i - 1$ and $2i$ belongs to $I$.
   - (b) For every $j$ with $1 \le j \le J$, $\nu_j(I) + \eta_j(I) = 3$.
4. (Subsets and assignments) For $C$ and its number table the following hold.
   - (i) If $\sum_{i \in I} a_i = t$, then the assignment $v$ with $v(p_i) = 1$ if $i \le M$ and $2i - 1 \in I$, and $v(p_i) = 0$ for the other indices, satisfies $C$.
   - (ii) Suppose that an assignment $v$ satisfies $C$, and let $\sigma_j$ be the number of those among the three literals of $K_j$ that $v$ satisfies. If $I$ is the set consisting of $2i - 1$ for the $i \le M$ with $v(p_i) = 1$, $2i$ for the $i \le M$ with $v(p_i) = 0$, $2M + 2j - 1$ for the $j$ with $\sigma_j \le 2$, and $2M + 2j$ for the $j$ with $\sigma_j = 1$, then $\sum_{i \in I} a_i = t$.
   - (iii) $C$ is satisfiable if and only if $\operatorname{nums}(t, a_1, \dots, a_{2M+2J}) \in \mathrm{SUBSETSUM}$.
5. (NP-completeness)
   - (i) $\mathrm{SUBSETSUM} \in \mathsf{NP}$.
   - (ii) The function $f : U^* \to \{0, 1, \#\}^*$ whose value at $z \in U^*$ is the code $\operatorname{nums}(t, a_1, \dots, a_{2M+2J})$ of the number table of $C$ if $z$ is the code of a CNF $C$ all of whose clauses have length $3$, and $\operatorname{nums}(1) = 1\#$ otherwise, is an element of $\mathsf{FP}$ and reduces $\mathrm{3SAT}$ to $\mathrm{SUBSETSUM}$ in polynomial time.
   - (iii) $\mathrm{SUBSETSUM}$ is NP-complete. Hence $\mathrm{SUBSETSUM} \in \mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$.
6. (Small targets)
   - (i) Let $E$ be an input alphabet. "There are $r \ge 0$ and numbers $t$, $a_1, \dots, a_r$ with $y = \operatorname{nums}(t, a_1, \dots, a_r)$, and $t \le |w|$ and $y \in \mathrm{SUBSETSUM}$" is a polynomial-time relation of $(y, w) \in \{0, 1, \#\}^* \times E^*$.
   - (ii) For fixed numbers $c$, $d$, the language of all codes $\operatorname{nums}(t, a_1, \dots, a_r) \in \mathrm{SUBSETSUM}$ for which $t$ is at most $c n^d + c$, where $n$ is the length of this code, belongs to $\mathsf{P}$.
   - (iii) (Numbers written as strings of $1$s) The language of all lists $[1^t, 1^{a_1}, \dots, 1^{a_r}]_{\#}$ for which there is $I \subseteq \{1, \dots, r\}$ with $\sum_{i \in I} a_i = t$ belongs to $\mathsf{P}$.
:::

## 직관

동전 몇 개로 값을 정확히 맞출 수 있는지 묻는 문제입니다. 고른 동전을 보여 주면 더해 보기만 하면 되므로 확인은 쉽습니다. 놀라운 것은 논리식의 만족가능성이 이 문제로 옮겨진다는 점입니다. 수에는 변수도 절도 없기 때문입니다.

비결은 수의 **자리**를 칸막이처럼 쓰는 것입니다. 덧셈에서 올림이 생기지 않으면 자리마다의 합은 서로 간섭하지 않습니다. 그러면 큰 수 하나를 맞추는 일이 자리마다 작은 수를 맞추는 여러 조건을 한꺼번에 지키는 일이 됩니다. 변수의 자리에는 "참의 수와 거짓의 수 가운데 정확히 하나를 고른다"를, 절의 자리에는 "만족된 리터럴이 하나 이상 있다"를 적습니다.

절의 자리에서 목표가 $3$인 까닭을 봅시다. 고른 할당이 만족하는 리터럴은 절마다 $0$개에서 $3$개까지입니다. 모자라는 만큼을 채우는 수를 절마다 두 개만 줍니다. 그러면 $1$, $2$, $3$에서는 $3$을 만들 수 있지만 $0$에서는 $2$까지밖에 가지 못합니다. 자리의 합은 아무리 커도 $3 + 2 = 5$이므로 밑이 $8$이면 올림이 없습니다. 밑을 $8$로 잡은 것은 팔진 숫자 하나가 이진 숫자 셋이어서 이진 표기를 이어 붙이기만 하면 되기 때문입니다.

(6)은 다른 쪽을 보여 줍니다. 처음 몇 개의 수로 만들 수 있는 합을 $0$부터 목표까지의 표에 표시해 두고, 수를 하나씩 더하며 표를 고치면 답이 나옵니다. 표의 칸이 목표의 크기만큼 필요합니다. 목표를 $1$의 줄로 적으면 입력이 그만큼 길므로 이 표를 다항 시간에 채울 수 있습니다. 이진 표기로 적으면 길이가 $n$인 입력이 $2^{n-2}$ 이상인 목표를 담을 수도 있어, 같은 방법이 지수만큼의 걸음을 씁니다. 이렇게 수의 길이가 아니라 수의 크기의 다항식만큼 걸리는 것을 **유사 다항 시간**(pseudo-polynomial time)이라 부르기도 합니다. (5)와 (6)은 서로 어긋나지 않습니다. (5)의 환원이 만드는 목표는 변수가 있으면 첫 숫자가 $1$이므로 $8^{M+J-1}$ 이상입니다. 만들어진 부호의 길이는 $M + J$의 다항식 이하이므로, 어떤 다항식을 상한으로 정해도 $M + J$가 크면 목표가 그것을 넘습니다.

## 증명

:::idea
수의 표에서는 어떤 줄들을 골라도 자리의 합이 $5$ 이하이므로, 합이 목표와 같다는 것이 자리마다 같다는 것과 같다. 변수의 자리는 할당을, 절의 자리는 만족된 리터럴이 있다는 것을 말한다. 목표가 작을 때는 만들 수 있는 합의 표를 길이가 유계인 재귀로 채운다.
:::

:::hint[1. 자리마다 떼어 보기]
$\operatorname{oct}(e_1, \dots, e_D)$를 $8$로 나눈 나머지는 무엇인가? 숫자가 모두 $7$ 이하라는 것은 어디에 쓰이는가?
:::

:::hint[2. 절의 자리]
고른 줄들이 변수마다 하나씩이면 할당이 정해진다. 절 $j$의 자리에서 $a_1, \dots, a_{2M}$ 쪽의 합은 그 할당에서 무엇을 세는가?
:::

:::hint[3. 합의 표]
처음 $j$개의 수로 $s$를 만들 수 있는지를 모든 $s \le |w|$에서 안다고 하자. $a_{j+1}$을 쓸 수 있게 되면 새로 만들 수 있는 합은 무엇인가?
:::

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA", [[cnf-formula|논리곱 표준형과 그 부호]]의 번호는 "CF", [[sum-over-a-finite-set|유한집합 위의 합]]의 번호는 "합"을 붙여 인용한다. 상수, 사영, 이어 붙이기, 단어의 같음(PF (6))과 합성, 자리 바꾸기, 경우 나누기, 논리 연산과 대입(CL (1)–(4))은 다시 적지 않고 쓴다.

**(1)** (i) 첫 문장은 LO (1)의 (i)과 BA (1)의 (i)이다. $y$가 부호인 것은 정확히 $y$가 목록이고 모든 항이 언어 $\{\operatorname{bin}(n) : n \ge 0\}$의 원소일 때이다. LO (1)의 (i), BA (1)의 (ii), LO (4)의 (ii)에 의해 이것은 다항 시간에 판정된다.

(ii) $y$가 부호인지에 따라 경우를 나눈다. $\operatorname{at}(g, 1^i)$가 $1$인 것은 정확히 $1 \le i \le |g|$이고 $g(i) = 1$일 때이다(BF (3)의 (ii)). 그러므로 LO (6)에 의해, $y$의 항 가운데 $i \in I_g$인 $i$번째 항만 남긴 목록을 다항 시간에 얻는다. BA (4)가 그 항들의 값의 합의 이진 표기를 준다. $I_g$의 원소를 작은 것부터 늘어놓으면 합 (2)의 (ii)와 유한집합 위의 합의 정의에 의해 그 합이 $\sum_{i \in I_g} a_i$이다.

**(2)** $D \ge 0$이고 $e_1, \dots, e_{D+1}$이 수이면
$$
\begin{aligned}
&\operatorname{oct}(e_1, \dots, e_{D+1}) \\
&\quad = 8 \operatorname{oct}(e_1, \dots, e_D) + e_{D+1}
\end{aligned}
$$
이다. 합 (5)의 (ii)와 (1)의 (iii)으로 $p = D + 1$인 항을 떼고, 나머지 항에서 $8^{D+1-p} = 8 \cdot 8^{D-p}$이므로 합 (4)의 (i)로 $8$을 묶으면 된다. 이 등식을 (ㄱ)이라 하자.

(i) $D$에 대한 [[mathematical-induction|귀납법]]이다. $D = 0$이면 단어는 $\varepsilon$이고 두 값이 모두 $0$이다. $D$에서 성립하고 $x = \operatorname{bin}_3(e_1) \cdots \operatorname{bin}_3(e_D)$라 하자. $e_{D+1} < 2^3$이므로 BA (1)의 (iii), (iv)에 의해
$$
\operatorname{val}(x \operatorname{bin}_3(e_{D+1})) = 8 \operatorname{val}(x) + e_{D+1}
$$
이고, 귀납 가정과 (ㄱ)에 의해 이것이 $\operatorname{oct}(e_1, \dots, e_{D+1})$이다.

(ii) $D$에 대한 귀납법이다. $D = 0$이면 보일 것이 없다. $D$에서 성립하고 $\operatorname{oct}(e_1, \dots, e_{D+1}) = \operatorname{oct}(f_1, \dots, f_{D+1})$이라 하자. (ㄱ)에 의해 이 수는 $8 \operatorname{oct}(e_1, \dots, e_D) + e_{D+1}$이면서 $8 \operatorname{oct}(f_1, \dots, f_D) + f_{D+1}$이다. $0 \le e_{D+1}, f_{D+1} < 8$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $e_{D+1} = f_{D+1}$이고 $\operatorname{oct}(e_1, \dots, e_D) = \operatorname{oct}(f_1, \dots, f_D)$이다. 귀납 가정에 의해 나머지 숫자도 같다.

(iii) 합 (7)로 더하는 순서를 바꾸고 합 (4)의 (i)로 $8^{D-p}$을 묶으면
$$
\begin{aligned}
&\sum_{i \in I} \sum_{p \in \{1, \dots, D\}} e_{i,p}\, 8^{D-p} \\
&\quad = \sum_{p \in \{1, \dots, D\}} s_p\, 8^{D-p}
\end{aligned}
$$
이다. 둘째 문장은 이것과 (ii)에서 나온다.

**(3)** 변수 $i$의 자리에서 $1$인 줄은 $a_{2i-1}$과 $a_{2i}$뿐이고 다른 줄은 $0$이다. 그러므로 자리의 합은 $2i - 1$과 $2i$ 가운데 $I$에 속하는 것의 개수이고 $2$ 이하이다. 절 $j$의 자리에서 $a_{2M+1}, \dots, a_{2M+2J}$ 쪽의 합은 $\eta_j(I) \le 2$이다. $a_1, \dots, a_{2M}$ 쪽의 합은, $2i - 1 \in I$인 $i$의 $\kappa_{+}(i, j)$와 $2i \in I$인 $i$의 $\kappa_{-}(i, j)$를 모두 더한 것이다. $K_j$의 리터럴의 번호는 $1$ 이상 $M$ 이하이므로, 세 리터럴의 하나하나는 $\kappa_{+}(i, j)$와 $\kappa_{-}(i, j)$($1 \le i \le M$) 가운데 정확히 하나에서 한 번 세어진다. 따라서 이 합은 $\nu_j(I)$이고 $3$ 이하이다. 절 $j$의 자리의 합은 $\nu_j(I) + \eta_j(I) \le 5$이다.

수의 표의 숫자는 모두 $3$ 이하이고 자리의 합은 모두 $5$ 이하이므로 (2)의 (iii)에 의해, $\sum_{i \in I} a_i = t$인 것은 정확히 변수의 자리의 합이 모두 $1$이고 절의 자리의 합이 모두 $3$일 때이다. 이것이 (가)와 (나)이다.

**(4)** (i) (3)에 의해 (가)와 (나)가 성립한다. $C$에 나오는 번호 $i$는 $M$ 이하이다. $v$가 $(\mathtt{+}, i)$를 만족하는 것은 $2i - 1 \in I$와 같고, $(\mathtt{-}, i)$를 만족하는 것은 $2i - 1 \notin I$, 곧 (가)에 의해 $2i \in I$와 같다. 그러므로 $\nu_j(I)$는 $K_j$의 세 리터럴 가운데 $v$가 만족하는 것의 개수이다. (나)와 $\eta_j(I) \le 2$에 의해 $\nu_j(I) \ge 1$이므로 $v$는 $K_j$를 만족한다. $j$는 임의이므로 $v$는 $C$를 만족한다.

(ii) (가)는 $I$의 정의에서 나온다. $C$에 나오는 번호 $i$는 $M$ 이하이고, $v$가 $(\mathtt{+}, i)$를 만족하는 것은 $2i - 1 \in I$, $(\mathtt{-}, i)$를 만족하는 것은 $2i \in I$와 같으므로 $\nu_j(I) = \sigma_j$이다. $v$가 $K_j$를 만족하므로 $1 \le \sigma_j \le 3$이다. $\eta_j(I)$는 $\sigma_j$가 $1$, $2$, $3$일 때 차례로 $2$, $1$, $0$이므로 $\nu_j(I) + \eta_j(I) = 3$이다. (3)에 의해 $\sum_{i \in I} a_i = t$이다.

(iii) (i)과 (ii)이다. $C$가 빈 CNF이면 $C$는 만족가능하고 $\operatorname{nums}(0) = \#$도 $\mathrm{SUBSETSUM}$에 속하므로 이 경우에도 맞다.

**(5)** (i) 관계 $R(y, g)$를 "$y$는 항이 하나 이상인 부호 $\operatorname{nums}(t, a_1, \dots, a_r)$이고 $|g| \le |y|$이며 $\sum_{i \in I_g} a_i = t$이다"로 정한다. 여기서 $I_g$는 $\operatorname{nums}(a_1, \dots, a_r)$와 $g$에 대한 (1)의 (ii)의 집합이다. $\operatorname{bin}(t)$는 $\operatorname{before}_{\#}(y)$이고 $\operatorname{nums}(a_1, \dots, a_r)$는 $\operatorname{after}_{\#}(y)$이므로(CL (7)), (1)과 LO (1)의 (ii), BF (4)의 (i)에 의해 $R \in \mathsf{P}$이다. 합이 같은지는 두 이진 표기가 같은 단어인지 보면 된다(BA (1)의 (i)). $R(y, g)$인 $g$가 있으면 $y \in \mathrm{SUBSETSUM}$이다. 거꾸로 $\sum_{i \in I} a_i = t$인 $I \subseteq \{1, \dots, r\}$가 있으면, $i \in I$이면 $g(i) = 1$이고 아니면 $g(i) = 0$인 길이 $r$인 $g$에서 $I_g = I$이고, 항마다 $\#$이 하나씩 있으므로 $r \le |y|$이다. [[class-np|증명서와 NP]]의 (2)의 (iii)을 $p(n) = n$으로 쓰면 $\mathrm{SUBSETSUM} \in \mathsf{NP}$이다.

(ii) *다항 시간.* CF (1)의 (iii)에 의해 $z$가 절의 길이가 모두 $3$인 CNF의 부호인지에 따라 경우를 나눌 수 있으므로 $z = \langle C \rangle$라 하자. CF (2)의 (i)이 $1^M$과 $1^J$을 준다.

$K_j$의 $l$번째 리터럴의 부호는 CF (2)의 (iii)으로 얻고, 그것이 $\mathtt{+}1^i$과 같은지 판정할 수 있다. $l = 1, 2, 3$에서 같은지를 모두 본 여덟 경우로 나누면, $(1^{i-1}, 1^{j-1}, z)$에서 $\operatorname{bin}_3(\kappa_{+}(i, j))$를 값으로 하는 함수가 $\mathsf{FP}$의 원소임을 안다. $\mathtt{-}1^i$으로 같은 일을 하면 $\operatorname{bin}_3(\kappa_{-}(i, j))$를 얻는다.

$(1^{i-1}, z)$에서, $0 \le p' < M$인 $p'$마다 $p' = i - 1$이면 $001$, 아니면 $000$을 차례로 이은 단어는 BF (4)의 (i)과 LO (2)의 (i)로 얻는다. 그 뒤에 $0 \le j' < J$인 $j'$마다 $\operatorname{bin}_3(\kappa_{+}(i, j' + 1))$을 이은 단어를 붙이면 $a_{2i-1}$의 숫자를 $\operatorname{bin}_3$으로 적어 차례로 이은 단어이다. (2)의 (i)에 의해 그 값이 $a_{2i-1}$이므로, BA (1)의 (ii)로 앞의 $0$을 지우면 $\operatorname{bin}(a_{2i-1})$이다. $\kappa_{-}$로 $\operatorname{bin}(a_{2i})$를 얻는다. $0 \le i' < M$에 대하여 $\operatorname{bin}(a_{2i'+1})\,\#\operatorname{bin}(a_{2i'+2})\,\#$을 LO (2)의 (i)로 이으면 $\operatorname{nums}(a_1, \dots, a_{2M})$이다.

같은 방법으로, $000$을 $M$번 적고 $0 \le q' < J$인 $q'$마다 $q' = j - 1$이면 $001$, 아니면 $000$을 이은 단어에서 $\operatorname{bin}(a_{2M+2j-1}) = \operatorname{bin}(a_{2M+2j})$를 얻고, $\#$으로 끝맺어 두 번씩 적은 것을 $j$에 대하여 모은다. $001$을 $M$번, $011$을 $J$번 이은 단어에서는 $\operatorname{bin}(t)$를 얻는다. 셋을 차례로 이으면 $f(z)$이다. 그러므로 $f \in \mathsf{FP}$이다.

*환원.* $z$가 절의 길이가 모두 $3$인 CNF $C$의 부호이면 (4)의 (iii)에 의해 $z \in \mathrm{3SAT}$인 것은 정확히 $f(z) \in \mathrm{SUBSETSUM}$일 때이다. 아니면 $z \notin \mathrm{3SAT}$이고, $\operatorname{nums}(1)$은 $r = 0$, $t = 1$인 부호인데 공집합 위의 합은 $0$이므로 $f(z) \notin \mathrm{SUBSETSUM}$이다.

(iii) [[three-sat-is-np-complete|3SAT 의 NP 완전성]]과 (i), (ii), 그리고 [[np-complete-language|NP 완전 언어]]의 (2)의 (i)에 의해 $\mathrm{SUBSETSUM}$은 NP 완전이다. 둘째 문장은 같은 항목의 (3)의 (ii)이다.

**(6)** (i) $y$가 항이 하나 이상인 부호인지는 (1)의 (i)과 LO (1)의 (ii)로 판정된다. $1^{|w|}$에서 BA (3)으로 $\operatorname{bin}(|w|)$를 얻으므로 $t \le |w|$인지도 BA (2)로 판정된다. $y = \operatorname{nums}(t, a_1, \dots, a_r)$이고 $t \le |w|$라 하자.

$0 \le j \le r$일 때 길이가 $|w| + 1$인 단어 $T_j \in \{0, 1\}^*$를, $0 \le s \le |w|$인 $s$마다 $s + 1$번째 글자가 정확히 $\sum_{i \in I} a_i = s$인 $I \subseteq \{1, \dots, j\}$가 있을 때 $1$인 단어로 정한다. $T_0 = 10^{|w|}$이다. $j < r$이고 $I \subseteq \{1, \dots, j + 1\}$이라 하자. $j + 1 \notin I$이면 $I \subseteq \{1, \dots, j\}$이고, $j + 1 \in I$이면 합 (5)의 (ii), (1)의 (iii)에 의해 $\sum_{i \in I} a_i = \sum_{i \in I - \{j+1\}} a_i + a_{j+1}$이다. 그러므로 $T_{j+1}$의 $s + 1$번째 글자가 $1$인 것은 정확히 다음 가운데 하나가 성립할 때이다.
- $T_j$의 $s + 1$번째 글자가 $1$이다.
- $a_{j+1} \le s$이고 $T_j$의 $s - a_{j+1} + 1$번째 글자가 $1$이다.

이 규칙을 재귀로 적는다. $x \in \{1\}^*$이고 $Y = \{0, 1, \#\}^* \times E^*$라 하자. $F(\varepsilon, y, w) = 10^{|w|}$이고, $F(1^j 1, y, w)$는 $F(1^j, y, w) = T$에서 다음과 같이 얻는다. $\operatorname{item}_{\#}(y, 1^{j+2})$의 값을 $a$라 하고 BA (3)으로 $b = 1^{\min(a, |w|+1)}$을 구한다. $0 \le s < |w| + 1$인 $s$마다, $\operatorname{at}(T, 1^{s+1}) = 1$이거나, $|b| \le s$이고 $\operatorname{at}(T, 1^{(s+1) - |b|}) = 1$이면 $1$, 아니면 $0$을 적어 차례로 잇는다. $s \le |w|$이므로 $|b| \le s$인 것은 $a \le s$인 것과 같고, 그때 $|b| = a$이다. LO (1)의 (iii), BF (2)의 (i), (iii), BF (3)의 (ii), BF (4)의 (i)에 의해 $s$마다 적는 글자가 $\mathsf{FP}$의 원소의 값이므로, LO (2)의 (i)에 의해 $F(1^j 1, y, w)$를 $1^j$, $y$, $w$, $T$에서 주는 함수는 $\mathsf{FP}$의 원소이다. $10^{|w|}$도 BF (1)의 (iii)에 의해 그렇다. $F$의 값의 길이는 늘 $|w| + 1$이므로 BR (1)에 의해 $F \in \mathsf{FP}$이다.

$y = \operatorname{nums}(t, a_1, \dots, a_r)$의 $j + 2$번째 항은 $j < r$일 때 $\operatorname{bin}(a_{j+1})$이므로, $j$에 대한 귀납법으로 $j \le r$에서 $F(1^j, y, w) = T_j$이다. $1^r$은 LO (1)의 (ii)의 $1^{r+1}$에서 한 글자를 지운 것이다. $t \le |w|$이므로 BA (3)이 $1^t$을 준다. $y \in \mathrm{SUBSETSUM}$인 것은 정확히 $\operatorname{at}(T_r, 1^{t+1}) = 1$일 때이므로 다항 시간에 판정된다.

(ii) BF (2)의 (iv)에 의해 $y$에서 $w = 1^{c|y|^d + c}$을 값으로 하는 함수는 $\mathsf{FP}$의 원소이다. 이것을 (i)의 관계에 넣으면 된다.

(iii) $y \in \{0, 1, \#\}^*$가 항이 하나 이상인 목록이고 글자 $0$이 나오지 않는지를 LO (1)의 (i), (ii)와 BF (1)의 (iv)로 판정한다. 그런 $y$는 $[1^t, 1^{a_1}, \dots, 1^{a_r}]_{\#}$ 꼴이다. 항 $x$를 $\operatorname{bin}(|x|)$로 바꾸는 함수는 BF (2)의 (i)과 BA (3)에 의해 $\mathsf{FP}$의 원소이므로, LO (3)에 의해 $y$에서 $\operatorname{nums}(t, a_1, \dots, a_r)$를 다항 시간에 얻는다. $t \le |y|$이므로 이 부호와 $w = y$를 (i)의 관계에 넣으면 된다.
:::

## 예시와 반례

:::example[절이 둘인 식의 표]
$C$의 절이 $K_1 : (\mathtt{+}, 1), (\mathtt{-}, 2), (\mathtt{-}, 2)$와 $K_2 : (\mathtt{-}, 1), (\mathtt{-}, 1), (\mathtt{-}, 2)$라고 합시다. $M = 2$, $J = 2$이므로 자리는 넷이고 수는 여덟 개와 목표입니다.

| 수 | 변수 1 | 변수 2 | 절 1 | 절 2 | 값 |
|---|---|---|---|---|---|
| $a_1$ | $1$ | $0$ | $1$ | $0$ | $520$ |
| $a_2$ | $1$ | $0$ | $0$ | $2$ | $514$ |
| $a_3$ | $0$ | $1$ | $0$ | $0$ | $64$ |
| $a_4$ | $0$ | $1$ | $2$ | $1$ | $81$ |
| $a_5$, $a_6$ | $0$ | $0$ | $1$ | $0$ | $8$ |
| $a_7$, $a_8$ | $0$ | $0$ | $0$ | $1$ | $1$ |
| $t$ | $1$ | $1$ | $3$ | $3$ | $603$ |

이를테면 $a_4 = 1 \cdot 64 + 2 \cdot 8 + 1 = 81$이고 $t = 512 + 64 + 24 + 3 = 603$입니다.

$p_1$이 참이고 $p_2$가 거짓인 할당은 $C$를 만족합니다. $a_1 + a_4 = 601$의 숫자는 $1, 1, 3, 1$이므로 절 2의 자리에 둘이 모자랍니다. $a_7$과 $a_8$을 더하면 $603$입니다. $p_1$과 $p_2$가 모두 거짓인 할당도 $C$를 만족합니다. $a_2 + a_4 = 595$의 숫자는 $1, 1, 2, 3$이고, $a_5$나 $a_6$ 하나를 더하면 $603$입니다.

$p_1$과 $p_2$가 모두 참이면 $K_2$가 만족되지 않습니다. $a_1 + a_3 = 584$의 숫자는 $1, 1, 1, 0$이고, 절 2의 자리는 $a_7$, $a_8$을 다 더해도 $2$입니다. $f(\langle C \rangle)$는 $1001011011\#$로 시작하고 $1\#1\#$으로 끝나는 단어입니다.
:::

:::example[합의 표를 채우기]
$t = 7$이고 수가 $3$, $3$, $5$라고 합시다. $|w| = 7$로 두면 표는 $0$부터 $7$까지의 합을 적은 여덟 글자입니다.

| $j$ | 새로 쓰는 수 | $T_j$ |
|---|---|---|
| $0$ | | $10000000$ |
| $1$ | $3$ | $10010000$ |
| $2$ | $3$ | $10010010$ |
| $3$ | $5$ | $10010110$ |

$T_3$에서 $1$인 자리는 합 $0$, $3$, $5$, $6$입니다. $3 + 5 = 8$은 $7$보다 커서 표에 적히지 않습니다. 여덟째 글자가 $0$이므로 $7$은 만들 수 없습니다.
:::

:::counterexample[8 대신 3 의 거듭제곱을 쓰면]
$K_1 : (\mathtt{+}, 1), (\mathtt{+}, 1), (\mathtt{+}, 1)$과 $K_2 : (\mathtt{-}, 1), (\mathtt{-}, 1), (\mathtt{-}, 1)$로 된 식은 만족가능하지 않습니다. 같은 표의 숫자를 $8$ 대신 $3$의 거듭제곱에 곱해 더하면 $a_1 = 9 + 3 \cdot 3 = 18$, $a_2 = 9 + 3 = 12$, $a_3 = a_4 = 3$, $a_5 = a_6 = 1$, $t = 9 + 3 \cdot 3 + 3 = 21$입니다. 그런데 $a_1 + a_3 = 21 = t$입니다.

자리마다 더하면 $1, 4, 0$이고 목표는 $1, 3, 3$입니다. 절 1의 자리에서 하나 남은 것이 절 2의 자리의 $3$을 대신했습니다. $8$의 거듭제곱에서는 $a_1 = 88$, $a_2 = 67$, $a_3 = a_4 = 8$, $a_5 = a_6 = 1$, $t = 91$이고 $91$을 만드는 부분집합이 없습니다.
:::

:::counterexample[이진 표기로 적은 큰 목표]
$t = 2^{100}$이면 $\operatorname{bin}(t)$의 길이는 $101$이지만 합의 표에는 $2^{100} + 1$개의 글자가 필요합니다. $1^t$의 길이도 $2^{100}$입니다. 그래서 (6)의 방법은 $\mathrm{SUBSETSUM}$ 전체를 다항 시간에 판정하는 방법이 아닙니다. 다른 방법이 있는지는 (5)의 (iii)에 의해 $\mathsf{P} = \mathsf{NP}$인지와 같은 물음입니다.
:::

## 확인 질문

:::check[8 대신 4 의 거듭제곱을 써도 환원이 맞을까요?]
맞습니다. 다만 자리의 합이 $5$까지 갈 수 있으므로 "올림이 없다"는 말로는 설명되지 않습니다. 고른 수의 합이 목표와 같다고 합시다. 마지막 절의 자리의 합 $s$를 $4$로 나눈 나머지는 $3$이어야 하고 $0 \le s \le 5$이므로 $s = 3$입니다. 이 자리를 떼고 $4$로 나누면 그 앞의 절에도 같은 말을 할 수 있습니다. 절의 자리를 모두 떼면 변수의 자리의 합은 $2$ 이하이고 나머지가 $1$이므로 $1$입니다. 그래서 (가)와 (나)가 그대로 나옵니다. 거꾸로 (가)와 (나)가 성립하면 자리마다 더한 값이 목표의 숫자와 같으므로 합도 목표와 같습니다.
:::

:::check[할당 하나에 맞는 부분집합은 몇 개일까요?]
$v$가 $C$를 만족한다고 합시다. $1$번부터 $2M$번까지에서 고를 것은 $v$로 정해집니다. 절 $j$에서는 $3 - \sigma_j$개를 두 수 가운데서 골라야 합니다. $\sigma_j$가 $1$이면 둘 다, $3$이면 하나도 고르지 않으므로 한 가지이고, $\sigma_j = 2$이면 두 가지입니다. 그러므로 $\sigma_j = 2$인 $j$가 $k$개이면 $2^k$개입니다. 위의 식에서는 두 할당에 차례로 $1$개, $2$개입니다.
:::
