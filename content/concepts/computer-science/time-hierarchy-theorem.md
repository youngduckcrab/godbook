---
title: 시간 위계 정리
title_en: Time Hierarchy Theorem
aliases: [시간 위계, 대각 언어, P 와 EXP, time hierarchy, deterministic time hierarchy, clocked diagonalization, P is not EXP]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q05"]
level: undergrad
summary: 자기 부호를 입력으로 받은 기계의 답을 정해진 걸음 수만큼만 지켜보고 뒤집는 언어는, 그 걸음 수에 견주어 너무 짧은 시간에는 어떤 기계도 결정하지 못한다. 이로부터 시간을 충분히 큰 지수로 늘리면 풀 수 있는 언어가 정말로 늘어난다는 것과 P ≠ EXP 를 증명한다. 따라서 P ≠ NP 이거나 NP ≠ EXP 이다.
requires: [clocked-universal-function, code-of-a-turing-machine, single-tape-simulation, exponential-time, class-np, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-binary-arithmetic, time-and-space-of-a-turing-machine, formal-language, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: barak-introduction-tcs
    loc: "lec_11_running_time.md:444 (#time-hierarchy-thm), 455–461 (#hierarchytoyrem), 476–533 (증명), 535–547 (#PvsEXPexercise 와 풀이); lec_13_Cook_Levin.md:202–208; lec_08_uncomputability.md:225–245 (#uncomputable-func)"
    checked: original
    note: "출처의 정리는 걸음 수 T(n) 과 T(n)·log n 을 가르는 더 정밀한 꼴이고 NAND-RAM 프로그램으로 증명한다. 이 항목은 튜링 기계로 하고, 걸음 수의 차이를 넉넉히 둔 꼴만 증명한다. 출처는 부호 뒤에 1 을 많이 붙인 입력을 쓰고, 이 항목은 0 을 붙인다. (4)는 lec_13 의 같은 자리에 있다. 반례 '시계를 아예 떼면'은 #uncomputable-func 의 함수, 곧 기계의 부호에서 그 기계의 답을 뒤집는 함수와 같은 발상이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Hierarchy/Time.lean:242 (timeDiagonal), 316 (setOf_timeDiagonal_notMem_DTIME_of_frequently_le), 385 (DTIME_ssubset_DTIME_of_clock); Hierarchy/Polynomial.lean:124 (DTIME_pow_ssubset_DTIME_pow); EXP.lean:153 (setOf_diagonal_mem_EXP), 161 (P_ssubset_EXP)"
    checked: original
    note: "Hierarchy/Polynomial.lean 과 EXP.lean 도 Classes 폴더 아래의 파일이다. (1)의 조건을 모든 긴 길이가 아니라 얼마든지 긴 어떤 길이에서만 요구하는 것이 316 줄의 정리와 같다. 출처의 대각 함수는 부호가 입력에 견주어 짧을 때만 답을 뒤집는다. 출처는 1 이상인 지수 a < b 마다 DTIME(n^a) 와 DTIME(n^b) 가 다르다는 것까지 증명하고, 이 항목은 a 마다 그런 b 가 있다는 것만 증명한다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:31534 (Time hierarchy), 31561 (따름정리), 31575–31605 (n² 과 n³ 의 예), 31730–31733, 31741–31747 (연습문제)"
    checked: original
    note: "출처는 t(n) 과 t(n)/log t(n) 을 가르는 꼴을 말한다. 부호 뒤에 글자를 붙여 길이를 늘리고 답을 뒤집는 증명의 길이 같다. 확인 질문 '시계를 n 의 네제곱으로 하면 대각 언어가 DTIME(n) 을 벗어난다는 것을 (1)에서 알 수 있을까요? 제곱으로 하면 어떨까요?'는 정해진 두 상한이 정리의 가정에 맞는지를 따지는 31575 줄의 예와 연습문제들과 같은 발상이다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:597 (Zeithierarchiesatz), 606 (따름정리)"
    checked: original
    note: "정밀한 꼴의 진술이고, 그 자리에 증명은 적혀 있지 않다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
단어 $w \in \{0, 1\}^*$가 뜻하는 기계 $M_w$는 [[code-of-a-turing-machine|튜링 기계의 부호]]의 것이고, $M_w$가 $x$를 $t$걸음 안에 수용한다는 것은 [[clocked-universal-function|시계가 달린 보편 함수]]의 것이다. 수, 입력 알파벳, 시간 안에 결정한다는 것, $\operatorname{DTIME}$은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{EXP}$는 [[exponential-time|지수 시간과 NP]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다. $S$와 $T$는 수에서 수로 가는 함수이다.

**대각 언어.** 언어
$$
\begin{aligned}
D_S = \{&w \in \{0, 1\}^* : \\
&M_w\text{가 } w\text{를 } S(|w|)\text{걸음} \\
&\text{안에 수용하지 않는다}\}
\end{aligned}
$$
를 $S$의 **대각 언어**(diagonal language)라 한다. $M_w$가 $w$를 $S(|w|)$걸음 안에 거부할 때와, $S(|w|)$걸음 안에 멈추지 않을 때에 $w \in D_S$이다.

다음이 성립한다.

1. (시계가 넉넉하면 벗어난다) 모든 수 $E$, $l_0$에 대하여
   $$
   E(l + T(l) + 1)^2 < S(l)
   $$
   이고 $l \ge l_0$인 수 $l$이 있다고 하자. 그러면 $D_S \notin \operatorname{DTIME}(T)$이다.
2. (다항 시간 안의 위계) $c \ge 1$이고 $S(n) = n^{2c+1}$이라 하자. 그러면 $D_S \in \mathsf{P}$이고 $D_S \notin \operatorname{DTIME}(n^c)$이다. 따라서 $\operatorname{DTIME}(n^c) \subseteq \mathsf{P}$이고 $\operatorname{DTIME}(n^c) \ne \mathsf{P}$이다. 또 $e > c$인 수 $e$가 있어 $\operatorname{DTIME}(n^c) \subseteq \operatorname{DTIME}(n^e)$이고 $\operatorname{DTIME}(n^c) \ne \operatorname{DTIME}(n^e)$이다.
3. ($\mathsf{P} \ne \mathsf{EXP}$) $S(n) = 2^n$이면 $D_S \in \mathsf{EXP}$이고 $D_S \notin \mathsf{P}$이다. 따라서 $\mathsf{P} \subseteq \mathsf{EXP}$이고 $\mathsf{P} \ne \mathsf{EXP}$이다.
4. ($\mathsf{NP}$의 자리) $\mathsf{P} \ne \mathsf{NP}$이거나 $\mathsf{NP} \ne \mathsf{EXP}$이다. $\mathsf{P} \ne \mathsf{NP}$가 성립하는지, $\mathsf{NP} \ne \mathsf{EXP}$가 성립하는지는 둘 다 알려지지 않았다.
:::

:::english
The machine $M_w$ denoted by a word $w \in \{0, 1\}^*$ is as in "codes of Turing machines", and "$M_w$ accepts $x$ within $t$ steps" is as in "a clocked universal function". Numbers, input alphabets, deciding within a time bound and $\operatorname{DTIME}$ are as in "time and space of a Turing machine", $\mathsf{P}$ as in "polynomial-time function", $\mathsf{EXP}$ as in "exponential time and NP", $\mathsf{NP}$ as in "certificates and the class NP", words and languages as in "languages and operations on languages". $S$ and $T$ are functions from numbers to numbers.

**Diagonal languages.** The language
$$
\begin{aligned}
D_S = \{&w \in \{0, 1\}^* : \\
&M_w \text{ does not accept } w \\
&\text{within } S(|w|) \text{ steps}\}
\end{aligned}
$$
is called the **diagonal language** of $S$. We have $w \in D_S$ when $M_w$ rejects $w$ within $S(|w|)$ steps and when it does not halt within $S(|w|)$ steps.

The following hold.

1. (A generous clock escapes) Suppose that for all numbers $E$, $l_0$ there is a number $l \ge l_0$ with
   $$
   E(l + T(l) + 1)^2 < S(l) .
   $$
   Then $D_S \notin \operatorname{DTIME}(T)$.
2. (A hierarchy inside polynomial time) Let $c \ge 1$ and $S(n) = n^{2c+1}$. Then $D_S \in \mathsf{P}$ and $D_S \notin \operatorname{DTIME}(n^c)$. Hence $\operatorname{DTIME}(n^c) \subseteq \mathsf{P}$ and $\operatorname{DTIME}(n^c) \ne \mathsf{P}$. Moreover, there is a number $e > c$ with $\operatorname{DTIME}(n^c) \subseteq \operatorname{DTIME}(n^e)$ and $\operatorname{DTIME}(n^c) \ne \operatorname{DTIME}(n^e)$.
3. ($\mathsf{P} \ne \mathsf{EXP}$) If $S(n) = 2^n$, then $D_S \in \mathsf{EXP}$ and $D_S \notin \mathsf{P}$. Hence $\mathsf{P} \subseteq \mathsf{EXP}$ and $\mathsf{P} \ne \mathsf{EXP}$.
4. (The place of $\mathsf{NP}$) $\mathsf{P} \ne \mathsf{NP}$ or $\mathsf{NP} \ne \mathsf{EXP}$. It is not known whether $\mathsf{P} \ne \mathsf{NP}$ holds, nor whether $\mathsf{NP} \ne \mathsf{EXP}$ holds.
:::

## 직관

시험 시간을 두 배로 주면 더 많은 문제를 풀 수 있을까요? 그럴 것 같지만 증명하려면 "짧은 시간에는 아무도 풀지 못하는 문제"를 하나 내놓아야 합니다. 짧은 시간에 답하는 기계는 끝없이 많으므로 하나씩 살펴볼 수는 없습니다.

이 정리는 기계마다 그 기계가 틀리는 입력을 미리 정해 둡니다. 기계 $M_w$에게는 그 기계 자신의 부호 $w$가 그런 입력입니다. 언어 $D_S$는 $M_w$가 $w$에 "예"라고 하면 "아니오", 그렇지 않으면 "예"가 되도록 만들었습니다. 그러니 $M_w$가 $D_S$를 결정한다면 $w$에서 자기 답과 반대로 답해야 합니다. 실수의 집합이 가산이 아님을 보일 때나 [[halting-problem|정지 문제]]에서 쓰는 대각선 논법과 같은 짜임입니다.

새로운 것은 시계입니다. 시계 없이 뒤집으면 언제 끝날지 모르는 계산을 기다려야 하므로, 만든 언어 자체를 결정할 수 없습니다. $S(|w|)$걸음까지만 지켜보면 $D_S$를 결정하는 시간이 정해집니다. 대신 조심할 것이 생깁니다. $M_w$가 답을 내기 전에 시계가 멎으면 답을 뒤집지 못합니다. (1)의 부등식은 시계가 멎기 전에 답이 나온다는 조건입니다. 오른쪽이 걸음 수보다 훨씬 커야 하는 것은, 테이프가 여러 개인 기계를 테이프 하나로 옮기면서 걸음 수가 제곱으로 늘기 때문입니다.

부등식의 상수 $E$는 기계마다 다르므로, 어떤 기계에서는 부호 $w$가 너무 짧아서 부등식이 아직 성립하지 않을 수 있습니다. 부호 뒤에 $0$을 아무리 붙여도 같은 기계를 뜻하게 정해 둔 약속이 여기에서 쓰입니다. $0$을 충분히 붙여 $w$를 늘리면 부등식이 성립하는 길이에 이릅니다.

## 증명

:::idea
$D_S$를 $T$ 시간에 결정하는 기계가 있으면 테이프가 하나인 표준 기계로 바꾸고, 그 부호를 충분히 길게 늘인 $w$를 넣는다. 이 기계는 $S(|w|)$걸음 안에 답을 내므로 $w$에서 스스로와 어긋난다. $D_S$가 $\mathsf{P}$나 $\mathsf{EXP}$에 속한다는 것은 시계가 달린 보편 함수에서 나온다.
:::

:::hint
$M_w$가 $D_S$를 결정하고 $w$에서 $S(|w|)$걸음 안에 멈춘다고 하자. $M_w$가 $w$를 수용하면 $w$는 $D_S$에 속하는가?
:::

:::hint
여러 테이프의 기계를 테이프 하나로 옮기면 걸음 수가 $E(n + T(n) + 1)^2$ 꼴이 된다. 이 $E$가 커도 되려면 $w$를 얼마나 길게 할 수 있어야 하는가?
:::

:::hint
(3)에서 $D_S \in \mathsf{EXP}$는 길이가 $2^{|w| + 1}$인 단어를 $w$ 옆에 놓고 다항 시간에 결정할 수 있으면 된다.
:::

:::proof
[[clocked-universal-function|시계가 달린 보편 함수]]의 번호는 "CU", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA", [[exponential-time|지수 시간과 NP]]의 번호는 "ET"를 붙여 인용한다. CU는 $B = \{0, 1\}$, $E = \{1\}$로 쓴다. $\{0, 1\}$ 위의 단어는 모든 $M_w$가 읽을 수 있다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다루고, 거듭제곱의 지수법칙과 $2^n$의 크기는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)과 (2)이다. $l, d \ge 1$이면 $1 \le l \le l^d$이고, $a \le b$이면 $l^a \le l^b$이다. 둘 다 $l \ge 1$을 되풀이해 곱한 것이다.

**(1)** $D_S \in \operatorname{DTIME}(T)$라 하자. $D_S \subseteq A^*$인 입력 알파벳 $A$와 수 $C$, 그리고 $A$ 위의 언어 $D_S$를 $C \cdot T(n) + C$ 시간 안에 결정하는 기계가 있다.

*테이프 하나로.* TS (3)의 (ii)에 의해 $\{0, 1\}$ 위의 언어 $D_S$를 $T'(n) = C \cdot T(n) + C + 2n + 3$ 시간 안에 결정하는 기계가 있다. 그 테이프가 $k$개라 하면, [[single-tape-simulation|테이프 하나로 흉내 내기]]의 (6)의 (i)에 의해 테이프가 $1$개인 기계가 $D_S$를 $(2k + 5)(n + T'(n) + 1)^2$ 시간 안에 결정한다. 여기서
$$
\begin{aligned}
&n + T'(n) + 1 \\
&\quad = 3n + C \cdot T(n) + C + 4 \\
&\quad \le (C + 4)(n + T(n) + 1)
\end{aligned}
$$
이므로, $E = (2k + 5)(C + 4)^2$으로 두면 이 기계는 $D_S$를 $E(n + T(n) + 1)^2$ 시간 안에 결정한다.

*자기 부호를 넣기.* CU (7)을 이 기계와 이 시간에 쓴다. 수 $l_0$이 있어, $l \ge l_0$인 모든 $l$에 대하여 $|w| = l$인 $w \in \{0, 1\}^*$가 있고, 모든 $x \in \{0, 1\}^*$와 $|z| \ge E(|x| + T(|x|) + 1)^2 + 1$인 모든 $z \in \{1\}^*$에서

> (a) $x \in D_S$인 것은 정확히 $\operatorname{clock}(w, x, z) = 1$일 때이다.

가정에 의해 $l \ge l_0$이고 $E(l + T(l) + 1)^2 < S(l)$인 $l$이 있다. 이 $l$에 대한 $w$를 잡고 $x = w$, $z = 1^{S(l)}$로 둔다. $|x| = l$이고 $|z| = S(l) \ge E(l + T(l) + 1)^2 + 1$이므로 (a)를 쓸 수 있다. $w \in D_S$인 것은 정확히 $\operatorname{clock}(w, w, 1^{S(l)}) = 1$일 때, 곧 $M_w$가 $w$를 $S(|w|)$걸음 안에 수용할 때이다. 그런데 $D_S$의 정의에 의해 이것은 정확히 $w \notin D_S$일 때이다. 모순이다.

**(2)** *$D_S \in \mathsf{P}$.* $w$에서 $1^{|w|^{2c+1} + 1}$을 값으로 하는 함수는 BF (2)의 (iv)에 의해 $\mathsf{FP}$의 원소이고, 마지막 글자를 지우면 $1^{S(|w|)}$이므로 BF (1)의 (ii)와 CL (1)에 의해 $w$에서 $1^{S(|w|)}$을 값으로 하는 함수도 그렇다. CU (5)에 의해 "$M_w$가 $x$를 $|z|$걸음 안에 수용한다"는 $\mathsf{P}$에 속하고, 여기에 $x = w$, $z = 1^{S(|w|)}$을 넣고 여집합을 잡은 것이 $D_S$이다. CL (4)에 의해 $D_S \in \mathsf{P}$이다.

*$D_S \notin \operatorname{DTIME}(n^c)$.* $T(n) = n^c$으로 (1)의 가정을 확인한다. $E$, $l_0$이 수라 하고 $l = 9E + l_0 + 1$로 둔다. $l \ge l_0$이고, $1 \le l \le l^c$이므로
$$
\begin{aligned}
E(l + l^c + 1)^2 &\le 9E \cdot l^{2c} \\
&< l \cdot l^{2c} = S(l)
\end{aligned}
$$
이다. (1)에 의해 $D_S \notin \operatorname{DTIME}(n^c)$이다.

*나머지.* PF (5)의 (ii)에 의해 $\operatorname{DTIME}(n^c) \subseteq \mathsf{P}$이고, $D_S$가 있으므로 둘은 같지 않다. 다시 PF (5)의 (ii)에 의해 $D_S \in \operatorname{DTIME}(n^d)$인 $d \ge 1$이 있다. $e$를 $c$와 $d$ 가운데 크거나 같은 쪽이라 하자. $c, d, e \ge 1$이므로 모든 수 $n$에서 $n^c \le n^e$이고 $n^d \le n^e$이다($n = 0$이면 모두 $0$이다). TS (3)의 (i)에 의해 $\operatorname{DTIME}(n^c)$과 $\operatorname{DTIME}(n^d)$은 $\operatorname{DTIME}(n^e)$의 부분집합이다. 따라서 $D_S$는 $\operatorname{DTIME}(n^e)$에 속하고 $\operatorname{DTIME}(n^c)$에 속하지 않는다. 두 모임이 다르므로 $e \ne c$이고 $e > c$이다.

**(3)** *$D_S \in \mathsf{EXP}$.* $q(n) = n + 1$로 두고 채운 언어 $\operatorname{Pad}_q(D_S)$가 $\mathsf{P}$에 속함을 보인다. $w \in \{0, 1\}^*$, $z \in \{1\}^*$일 때 $(w, z)$가 채운 언어에 속하는 것은 정확히 다음 둘이 성립할 때이다.
- $|z| = 2^{|w| + 1}$이다.
- $M_w$는 $w$를 $2^{|w|}$걸음 안에 수용하지 않는다.

BA (6)에 의해 $\operatorname{val}(1 0^{|w| + 1}) = 2^{|w| + 1}$이고 이 단어는 $1$로 시작하므로, BA (1)의 (i)에 의해 첫 조건은 $\operatorname{bin}(|z|) = 1 0^{|w| + 1}$과 같다. 왼쪽은 BA (3)에 의해, 오른쪽은 $w$의 글자를 모두 $0$으로 바꾸고 앞에 $1$, 뒤에 $0$을 붙인 것이므로 BF (1)의 (iii), PF (6), CL (1)에 의해 $\mathsf{FP}$의 원소인 함수의 값이다. CL (4)에 의해 첫 조건은 $\mathsf{P}$에 속한다.

$|z|$를 $2$로 나눈 몫을 $h$라 할 때 $z$에서 $1^h$을 값으로 하는 함수는 BF (2)의 (v)에 의해 $\mathsf{FP}$의 원소이다. 첫 조건이 성립하면 $h = 2^{|w|}$이다. 그러므로 첫 조건이 성립할 때 둘째 조건은 "$M_w$는 $w$를 $h$걸음 안에 수용하지 않는다"와 같고, 이것은 CU (5)와 CL (4)에 의해 $\mathsf{P}$에 속한다. CL (4)에 의해 $\operatorname{Pad}_q(D_S) \in \mathsf{P}$이고, ET (3)의 (ii)에 의해 $D_S \in \mathsf{EXP}$이다.

*$D_S \notin \mathsf{P}$.* $D_S \in \mathsf{P}$라 하면 PF (5)의 (ii)에 의해 $D_S \in \operatorname{DTIME}(n^d)$인 $d \ge 1$이 있다. $T(n) = n^d$으로 (1)의 가정이 성립함을 보이면 모순이다. $E$, $l_0$이 수라 하고
$$
\begin{aligned}
m &= 9E + 2d + l_0 + 5, \\
l &= 2^m
\end{aligned}
$$
으로 둔다. 먼저 두 부등식을 확인한다.
- 모든 수 $n$에서 $n + 1 \le 2^n$이다. $n = 0$이면 등호이고, $n$에서 성립하면 $2^{n+1} = 2^n + 2^n \ge (n + 1) + 1$이므로 [[mathematical-induction|귀납법]]에 의해 그렇다. 따라서 $9E \le 2^{9E}$이고 $l_0 \le m \le l$이다.
- $n \ge 5$이면 $n^2 < 2^n$이다. $n = 5$이면 $25 < 32$이고, $n \ge 5$에서 성립하면 $2n + 1 < 5n \le n^2$이므로 $(n + 1)^2 < 2n^2 < 2^{n+1}$이다. 따라서 $m^2 < 2^m$이다.

$1 \le l \le l^d$이므로 $E(l + l^d + 1)^2 \le 9E \cdot l^{2d} \le 2^{9E + 2dm}$이다. $9E \le m$이고 $2d + 1 \le m$이므로
$$
\begin{aligned}
9E + 2dm &\le (2d + 1)m \\
&\le m^2 < 2^m
\end{aligned}
$$
이다. 따라서 $E(l + l^d + 1)^2 < 2^{2^m} = 2^l = S(l)$이다.

$\mathsf{P} \subseteq \mathsf{EXP}$는 ET (2)의 (iii)이고, $D_S$가 있으므로 둘은 같지 않다.

**(4)** $\mathsf{P} = \mathsf{NP}$이고 $\mathsf{NP} = \mathsf{EXP}$이면 $\mathsf{P} = \mathsf{EXP}$가 되어 (3)에 어긋난다.
:::

## 예시와 반례

:::example[네 단어의 자리]
글자가 $-2, \dots, 2$이고 상태가 $1, 2, 3$인 표준 기계 셋을 생각합니다. 세 기계 모두 읽은 글자를 그대로 다시 씁니다.
- $M$은 어느 글자를 읽든 곧바로 상태 $2$로 가서 수용합니다.
- $M'$은 어느 글자를 읽든 오른쪽으로 가고 상태 $1$에 머뭅니다. 멈추지 않습니다.
- $M''$은 빈칸이 아니면 $M'$처럼 오른쪽으로 가고, 빈칸을 읽으면 수용합니다. 길이가 $n$인 입력을 $n + 2$걸음에 수용합니다.

$S(n) = n^3$이라 합시다. $w = \operatorname{desc}(M)$이면 $M_w = M$이 $w$를 한 걸음에 수용하고 $|w|^3 \ge 1$이므로 $w \notin D_S$입니다. $w' = \operatorname{desc}(M')$이면 $w' \in D_S$입니다. $w'' = \operatorname{desc}(M'')$은 길이가 $194$이고, $196 \le 194^3$이므로 $w'' \notin D_S$입니다. $\varepsilon$에는 앞부분인 부호가 없으므로 $M_\varepsilon$은 거부하는 기계 $M_{\mathrm{rej}}$이고, $\varepsilon \in D_S$입니다.
:::

:::example[시계를 줄였을 때]
앞 예시의 $M''$은 $w''$을 $196$걸음에 수용합니다. $S(n) = n$으로 시계를 줄이면 $194$걸음까지만 지켜보므로 수용하는 것을 보지 못하고, $w'' \in D_S$가 됩니다. 이때 $M''$은 $w''$에 "예"라고 답하고 $D_S$에도 $w''$이 속합니다. 이 입력에서는 기계의 답이 뒤집히지 않은 것입니다. (1)의 부등식이 막는 것이 이런 일입니다.
:::

:::counterexample[시계가 늘 0 일 때]
$S(n) = 0$이면 (1)의 부등식은 $E$, $l_0$이 무엇이든 성립하지 않습니다. 표준 기계의 처음 상태는 $1$이고 수용 상태는 $2$이므로, $0$걸음 안에 수용하는 일은 없습니다. 따라서 $D_S = \{0, 1\}^*$이고, 이 언어는 첫 걸음에 수용하는 기계가 결정하므로 $\operatorname{DTIME}(n)$에 속합니다. 대각 언어라는 모양만으로 어려운 언어가 되지는 않습니다.
:::

:::counterexample[시계를 아예 떼면]
$D = \{w \in \{0, 1\}^* : M_w\text{가 } w\text{를 수용하지 않는다}\}$로 두면 어떤 기계도 $D$를 결정하지 못합니다. 결정하는 기계가 있다고 합시다. [[single-tape-simulation|테이프 하나로 흉내 내기]]의 (1)에 의해 테이프가 하나인 기계로, [[code-of-a-turing-machine|튜링 기계의 부호]]의 (1)에 의해 표준 기계 $M$으로 바꿀 수 있습니다. $w = \operatorname{desc}(M)$이면 $M_w = M$입니다. $M$이 $w$를 수용하는 것은 $w \in D$인 것과 같고, 정의에 의해 $M$이 $w$를 수용하지 않는 것과 같습니다. 이것은 있을 수 없습니다. $D$는 어떤 시간에도 결정되지 않으므로 $\mathsf{P}$와 $\mathsf{EXP}$를 가르는 데 쓸 수 없습니다. 시계는 언어를 $\mathsf{EXP}$ 안에 붙들어 두는 장치입니다.
:::

## 확인 질문

:::check[P = NP 가 증명된다면 NP 와 EXP 에 대해 무엇을 알게 될까요?]
$\mathsf{NP} \ne \mathsf{EXP}$를 알게 됩니다. (4)에 의해 둘 가운데 적어도 하나는 성립하기 때문입니다. 거꾸로 $\mathsf{NP} = \mathsf{EXP}$가 증명된다면 $\mathsf{P} \ne \mathsf{NP}$를 알게 됩니다.
:::

:::check[시계를 n 의 네제곱으로 하면 대각 언어가 DTIME(n) 을 벗어난다는 것을 (1)에서 알 수 있을까요? 제곱으로 하면 어떨까요?]
네제곱이면 알 수 있습니다. $T(l) = l$일 때 $E(2l + 1)^2 \le 9E l^2$이고($l \ge 1$), $l^2 > 9E$이면 이것이 $l^4$보다 작습니다. 제곱이면 $E = 1$에서 이미 $(2l + 1)^2 \ge l^2$이므로 (1)의 가정이 성립하지 않습니다. 이때 (1)은 아무것도 말하지 않습니다. 대각 언어가 $\operatorname{DTIME}(n)$에 속한다는 뜻은 아닙니다.
:::
