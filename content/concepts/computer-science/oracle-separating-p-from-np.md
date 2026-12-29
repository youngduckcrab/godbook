---
title: P 와 NP 를 가르는 신탁
title_en: An Oracle Separating P from NP
aliases: [베이커–길–솔로베이 정리, 가르는 신탁, Baker–Gill–Solovay theorem, separating oracle, oracle with P not equal NP, unary length language]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q05"]
level: undergrad
summary: 신탁 B 를 단계마다 조금씩 정해, B 를 신탁으로 쓰는 다항 시간 기계가 모두 한 번씩 틀리게 만든다. 길이 n 인 단어가 B 에 있는지를 묻는 언어는 NP^B 에 속하지만 P^B 에는 속하지 않는다. 짧은 시간에는 길이 n 인 단어 2^n 개를 다 물어볼 수 없다는 것이 증명의 핵심이다.
requires: [oracle-turing-machine, polynomial-time-function, basic-polynomial-time-functions, closure-of-polynomial-time-functions, polynomial-time-binary-arithmetic, time-and-space-of-a-turing-machine, turing-machine, formal-language, recursion-theorem, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Oracle/BakerGillSolovay.lean:67 (unaryLengthLanguage), 112 (exists_unaryLengthLanguage_notMem_PWithOracle), 149 (unaryLengthLanguage_mem_NPWithOracle), 166 (exists_PWithOracle_ssubset_NPWithOracle); Oracle/Diagonal.lean:130 (exists_oracle_diagonal)"
    checked: original
    note: "Oracle/Diagonal.lean 도 Classes 폴더 아래에 있다. 출처는 물음의 개수가 적은 프로그램의 가산 모임에 대한 일반 정리를 먼저 증명하고, 단계마다 길이와 넣을 단어를 선택으로 고른다. 이 항목은 식으로 늘어놓은 기계의 열을 쓰고, 단계마다 조건을 만족하는 가장 작은 것을 잡는다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:31913 (Baker–Gill–Solovay), 31993–32036 (가르는 신탁의 증명), 32103–32145 (한 단계를 따라가는 예), 32221–32242 (단계마다 만드는 방법), 32289–32304 (연습문제)"
    checked: original
    note: "출처의 정리는 P^A 와 NP^A 가 같은 신탁 A 도 함께 말한다. 이 항목은 다른 신탁 B 만 다룬다. 출처는 기계 M_i 의 시간이 n^i 라고 두고, NP^B 를 비결정적 신탁 기계로 정의한다. 출처의 언어 L_B 는 이 항목의 U_B 와 같다. 예시 '한 단계를 따라가기'는 32103 줄의 예와 같은 발상이고, 확인 질문 '기계가 수용한 단계에서 길이가 그 단계의 n 인 단어를 하나 넣어 두면 어떻게 될까요?'는 기계가 수용한 단계에서 단어를 넣을지를 묻는 연습문제(32294 줄)와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
신탁 튜링 기계, 신탁을 쓰는 다음 배치 $M^B$, 묻는다는 것, $\mathsf{P}^B$와 $\mathsf{NP}^B$, 판정하는 신탁 튜링 기계와 수의 쌍을 늘어놓은 열 $(M_1, d_1), (M_2, d_2), \dots$은 [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 것이다. 처음 배치 $I_M$과 자료 글자는 [[turing-machine|튜링 기계]], 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다. $v < 2^n$인 수 $v$를 길이 $n$으로 적은 단어 $\operatorname{bin}_n(v) \in \{0, 1\}^*$는 [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 것이다.

**길이를 묻는 언어.** 언어 $B \subseteq \{0, 1\}^*$에 대하여
$$
\begin{aligned}
U_B = \{1^n : \ &n \ge 0, \\
&|w| = n\text{인 } w \in B\text{가 있다}\}
\end{aligned}
$$
로 둔다. $U_B$는 $\{1\}^*$의 부분집합이다.

**단계 구성.** $\{0, 1\}^*$의 유한 부분집합 $F_i$와 수 $l_i$를 $i \ge 1$에 대하여 재귀로 정한다. $F_1 = \emptyset$이고 $l_1 = 0$이다. $F_i$와 $l_i$가 정해졌을 때 $i$째 단계에서 $F_{i+1}$과 $l_{i+1}$을 다음과 같이 정한다.
- (가) $1$이 $M_i$의 자료 글자가 아니면 이 단계를 **건너뛴다**. 곧 $F_{i+1} = F_i$이고 $l_{i+1} = l_i$이다.
- (나) $1$이 $M_i$의 자료 글자이면, $n \ge l_i$이고 $(n + 2)^{d_i} < 2^n$인 가장 작은 수 $n$을 $n_i$라 하고 $t_i = (n_i + 2)^{d_i}$, $l_{i+1} = n_i + t_i$로 둔다. $(M_i^{F_i})^{t_i}(I_{M_i}(1^{n_i}))$의 상태가 $M_i$의 수용 상태이면 $F_{i+1} = F_i$이다. 아니면 $F_{i+1} = F_i \cup \{\operatorname{bin}_{n_i}(v_i)\}$이다. $v_i$는, $v < 2^{n_i}$이고 $M_i^{F_i}$가 $I_{M_i}(1^{n_i})$에서 시작해 $s < t_i$인 시각 $s$에 $\operatorname{bin}_{n_i}(v)$를 묻는 일이 없는 가장 작은 수 $v$이다.

모든 $F_i$의 합집합을 $B_{\ast}$라 한다.

다음이 성립한다.

1. ($\mathsf{NP}^B$에 속한다) 모든 언어 $B \subseteq \{0, 1\}^*$에 대하여 $U_B \in \mathsf{NP}^B$이다.
2. (묻지 않은 단어) $M$은 $1$을 자료 글자로 갖는 신탁 튜링 기계, $F \subseteq \{0, 1\}^*$이고, $n$, $t$는 $t < 2^n$인 수라 하자. 그러면 $v \le t$인 수 $v$로서, $M^F$가 $I_M(1^n)$에서 시작해 $s < t$인 시각 $s$에 $\operatorname{bin}_n(v)$를 묻는 일이 없는 것이 있다.
3. (단계 구성의 성질) (나)의 $n_i$와 $v_i$는 늘 있다. 따라서 모든 $F_i$와 $l_i$, $B_{\ast}$가 정해진다. $1$이 $M_i$의 자료 글자인 모든 $i \ge 1$에서 다음이 성립한다.
   - (i) $F_i$의 단어는 길이가 $n_i$보다 작다. $B_{\ast}$의 단어로서 길이가 $l_{i+1}$보다 작은 것은 모두 $F_{i+1}$에 속한다.
   - (ii) $s \le t_i$이면 $(M_i^{B_{\ast}})^s(I_{M_i}(1^{n_i})) = (M_i^{F_i})^s(I_{M_i}(1^{n_i}))$이다.
   - (iii) $1^{n_i} \in U_{B_{\ast}}$인 것은 정확히 $(M_i^{B_{\ast}})^{t_i}(I_{M_i}(1^{n_i}))$의 상태가 $M_i$의 수용 상태가 아닐 때이다.
4. (가른다) $B = B_{\ast}$이면 $U_B \in \mathsf{NP}^B$이고 $U_B \notin \mathsf{P}^B$이다. 따라서 $\mathsf{P}^B$에 속하는 언어는 모두 $\mathsf{NP}^B$에 속하지만 거꾸로는 성립하지 않는다.
:::

:::english
Oracle Turing machines, the next configuration $M^B$ with an oracle, queries, $\mathsf{P}^B$ and $\mathsf{NP}^B$, and the sequence $(M_1, d_1), (M_2, d_2), \dots$ enumerating the pairs of a deciding oracle Turing machine and a number are as in "oracle Turing machine". Initial configurations $I_M$ and data letters are as in "Turing machine", numbers as in "time and space of a Turing machine", words and languages as in "languages and operations on languages". For a number $v < 2^n$, the word $\operatorname{bin}_n(v) \in \{0, 1\}^*$ writing $v$ with length $n$ is as in "arithmetic of binary words".

**The language of lengths.** For a language $B \subseteq \{0, 1\}^*$ put
$$
\begin{aligned}
U_B = \{1^n : \ &n \ge 0, \text{ there is} \\
&w \in B \text{ with } |w| = n\} .
\end{aligned}
$$
$U_B$ is a subset of $\{1\}^*$.

**The construction in stages.** For $i \ge 1$ we define finite subsets $F_i$ of $\{0, 1\}^*$ and numbers $l_i$ by recursion. $F_1 = \emptyset$ and $l_1 = 0$. When $F_i$ and $l_i$ are defined, stage $i$ defines $F_{i+1}$ and $l_{i+1}$ as follows.
- (a) If $1$ is not a data letter of $M_i$, the stage is **skipped**, that is, $F_{i+1} = F_i$ and $l_{i+1} = l_i$.
- (b) If $1$ is a data letter of $M_i$, let $n_i$ be the least number $n$ with $n \ge l_i$ and $(n + 2)^{d_i} < 2^n$, and put $t_i = (n_i + 2)^{d_i}$, $l_{i+1} = n_i + t_i$. If the state of $(M_i^{F_i})^{t_i}(I_{M_i}(1^{n_i}))$ is the accepting state of $M_i$, then $F_{i+1} = F_i$. Otherwise $F_{i+1} = F_i \cup \{\operatorname{bin}_{n_i}(v_i)\}$, where $v_i$ is the least number $v < 2^{n_i}$ such that $M_i^{F_i}$, started from $I_{M_i}(1^{n_i})$, does not query $\operatorname{bin}_{n_i}(v)$ at any time $s < t_i$.

Let $B_{\ast}$ be the union of all $F_i$.

The following hold.

1. (Membership in $\mathsf{NP}^B$) For every language $B \subseteq \{0, 1\}^*$ we have $U_B \in \mathsf{NP}^B$.
2. (A word that is not queried) Let $M$ be an oracle Turing machine having $1$ as a data letter, let $F \subseteq \{0, 1\}^*$, and let $n$, $t$ be numbers with $t < 2^n$. Then there is a number $v \le t$ such that $M^F$, started from $I_M(1^n)$, does not query $\operatorname{bin}_n(v)$ at any time $s < t$.
3. (Properties of the construction) The numbers $n_i$ and $v_i$ in (b) always exist. Hence all $F_i$ and $l_i$, and $B_{\ast}$, are defined. For every $i \ge 1$ such that $1$ is a data letter of $M_i$, the following hold.
   - (i) The words of $F_i$ have length less than $n_i$. All words of $B_{\ast}$ of length less than $l_{i+1}$ belong to $F_{i+1}$.
   - (ii) If $s \le t_i$, then $(M_i^{B_{\ast}})^s(I_{M_i}(1^{n_i})) = (M_i^{F_i})^s(I_{M_i}(1^{n_i}))$.
   - (iii) $1^{n_i} \in U_{B_{\ast}}$ if and only if the state of $(M_i^{B_{\ast}})^{t_i}(I_{M_i}(1^{n_i}))$ is not the accepting state of $M_i$.
4. (Separation) If $B = B_{\ast}$, then $U_B \in \mathsf{NP}^B$ and $U_B \notin \mathsf{P}^B$. Hence every language in $\mathsf{P}^B$ belongs to $\mathsf{NP}^B$, but the converse fails.
:::

## 직관

자물쇠의 비밀번호가 $0$과 $1$로 된 길이 $n$인 단어이고, 비밀번호가 맞는지는 넣어 보아야만 안다고 합시다. 누가 비밀번호를 알려 주면 한 번 넣어 보고 맞는지 확인할 수 있습니다. 아무도 알려 주지 않으면 하나씩 넣어 보는 수밖에 없고, 후보는 $2^n$개입니다. 신탁 $B$는 이런 자물쇠의 모임이고, $1^n \in U_B$는 "길이 $n$인 자물쇠에 맞는 비밀번호가 있는가"라는 물음입니다. 확인하기는 쉽고 찾기는 어려울 것 같습니다.

"하나씩 넣어 보는 수밖에 없다"는 말을 증명으로 바꾸는 것이 단계 구성입니다. 기계 $M_i$를 먼저 돌려 보고, 그 기계가 무엇을 물었는지 본 다음에 비밀번호를 정합니다. 기계가 $1^{n_i}$에 "예"라고 하면 길이 $n_i$인 단어를 하나도 넣지 않고, "아니오"라고 하면 기계가 묻지 않은 단어를 하나 넣습니다. 묻지 않은 단어이므로 넣은 뒤에 다시 돌려도 기계는 똑같이 "아니오"라고 답합니다. 어느 쪽이든 기계가 틀립니다.

조심할 것은 단계끼리 서로 망치지 않게 하는 일입니다. 뒤 단계에서 넣은 단어를 앞 단계의 기계가 물었다면 앞 단계의 답이 달라질 수 있습니다. 그래서 $l_{i+1}$을 $M_i$가 물을 수 있는 단어보다 길게 잡고, 뒤 단계에서는 길이가 $l_{i+1}$ 이상인 단어만 넣습니다.

이 정리는 $\mathsf{P} \ne \mathsf{NP}$를 증명하지 않습니다. 신탁이 붙은 세계 하나에서 두 모임이 다르다는 것입니다. 다만 $\mathsf{P} = \mathsf{NP}$를 증명하려는 사람에게 주는 경고가 있습니다. 어떤 논증이 모든 기계에 똑같은 신탁을 붙여도 한 줄도 바꾸지 않고 통한다면, 그 논증은 $\mathsf{P} = \mathsf{NP}$의 증명일 수 없습니다. 그랬다면 이 $B$에서도 $\mathsf{P}^B$와 $\mathsf{NP}^B$가 같은 언어를 가졌을 것이기 때문입니다. "한 줄도 바꾸지 않고 통한다"를 정확히 정의하지 않았으므로 이것은 정리가 아니라 뜻풀이입니다.

## 증명

:::idea
길이가 $n$인 단어는 $2^n$개이고, $t < 2^n$걸음 동안에는 $t$개까지만 물을 수 있다. 그래서 늘 묻지 않은 단어가 남고, 그것을 신탁에 넣어도 계산은 그대로이다. 기계마다 다른 길이를 하나씩 맡겨, 그 길이에서 기계의 답과 $U_B$가 어긋나게 한다. 길이를 충분히 띄우면 뒤에 넣는 단어는 앞 기계가 물을 수 없을 만큼 길다.
:::

:::hint
$x = 1^n$의 증명서로는 $B$에 속하는 길이 $n$인 단어를 쓴다. 확인하는 데는 한 번만 물으면 된다.
:::

:::hint
$M_i^{F_i}$의 계산과 $M_i^{B_{\ast}}$의 계산이 $t_i$걸음까지 같으려면 두 신탁이 어떤 단어들에서 같은 답을 해야 하는가? 그 단어들의 길이는 얼마까지인가?
:::

:::proof
[[oracle-turing-machine|신탁이 있는 튜링 기계]]의 번호는 "OM", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다루고, 거듭제곱의 지수법칙과 $2^n$의 크기는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)과 (2)이다. $B$, $F_i$, $B_{\ast}$는 모두 입력 알파벳 $\{0, 1\}$ 위의 언어이므로 신탁으로 쓸 수 있다.

**(1)** $E = \{0, 1, 2\}$라 하자. OM (6)의 (v)에 의해 $B \in \mathsf{P}^B$이고, OM (6)의 (i)에 의해 $E^*$의 부분집합으로서도 그렇다. $x \in \{1\}^*$, $y \in \{0, 1\}^*$에 대하여 $|x| = |y|$이면 $g(x, y) = y$, 아니면 $g(x, y)$는 단어 $2$로 둔다. $|x| = |y|$인 관계는 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (4)의 (i)에 의해 $\mathsf{P}$에 속하고, $y$와 상수는 [[polynomial-time-function|다항 시간 함수]]의 (6)에 의해 다항 시간 함수의 값이므로, [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (3)에 의해 $g : \{1\}^* \times \{0, 1\}^* \to E^*$는 $\mathsf{FP}$의 원소이다. 관계 $R(x, y)$를 "$g(x, y) \in B$이다"로 정하면 OM (6)의 (ii)에 의해 $R \in \mathsf{P}^B$이다. 단어 $2$는 $B$에 속하지 않으므로, $R(x, y)$인 것은 $|x| = |y|$이고 $y \in B$인 것과 같다.

$x = 1^n$이라 하자. $R(x, y)$이면 $|y| = n \le 1 \cdot n^1 + 1$이다. 따라서 $|y| \le |x| + 1$이고 $R(x, y)$인 $y$가 있는 것은 정확히 길이가 $n$인 $B$의 단어가 있을 때, 곧 $1^n \in U_B$일 때이다. $C = d = 1$로 $U_B \in \mathsf{NP}^B$이다.

**(2)** OM (2)에 의해 $s < t$인 시각에 묻는 단어 전체의 집합은 원소가 $t$개 이하이다. $0 \le v \le t$이면 $v < 2^n$이므로 $\operatorname{bin}_n(v)$가 있고, BA (1)의 (iv)에 의해 그 이진 값이 $v$이므로 이 $t + 1$개의 단어는 서로 다르다. 따라서 이 가운데 묻지 않은 것이 있다.

**(3)** *$n_i$가 있다.* 수 $l$, $d$에 대하여 $n \ge l$이고 $(n + 2)^d < 2^n$인 수 $n$이 있음을 보인다. $m = l + d + 5$, $n = 2^m - 2$로 둔다. 다음 두 부등식을 쓴다.
- 모든 수 $k$에서 $k + 1 \le 2^k$이다. $k = 0$이면 등호이고, $k$에서 성립하면 $2^{k+1} = 2^k + 2^k \ge (k + 1) + 1$이므로 [[mathematical-induction|귀납법]]에 의해 그렇다.
- $k \ge 5$이면 $k^2 < 2^k$이다. $k = 5$이면 $25 < 32$이고, $k \ge 5$에서 성립하면 $2k + 1 < 5k \le k^2$이므로 $(k + 1)^2 < 2k^2 < 2^{k+1}$이다.

첫째에 의해 $n \ge m + 1 - 2 \ge l$이다. $d + 1 \le m$이고 $2 \le m$이므로, 둘째에 의해
$$
\begin{aligned}
md + 2 &\le m(d + 1) \\
&\le m^2 < 2^m
\end{aligned}
$$
이고 $md < n$이다. 따라서 $(n + 2)^d = 2^{md} < 2^n$이다. $l = l_i$, $d = d_i$로 쓰면 조건을 만족하는 수가 있고, [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 $n_i$가 있다.

*$v_i$가 있다.* $t_i < 2^{n_i}$이므로 (2)를 $M = M_i$, $F = F_i$, $n = n_i$, $t = t_i$로 쓰면 조건을 만족하는 $v \le t_i < 2^{n_i}$가 있고, 그 가운데 가장 작은 것이 있다.

$(F_i, l_i)$에서 $(F_{i+1}, l_{i+1})$을 정하는 규칙은 $\{0, 1\}^*$의 유한 부분집합과 수의 쌍 전체에서 모두 뜻을 갖고 값을 하나로 정한다. 앞의 두 문단은 $F_i$가 유한하다는 것과 $l_i$가 수라는 것만 썼기 때문이다. [[recursion-theorem|재귀 정리]]에 의해 열 $(F_1, l_1), (F_2, l_2), \dots$이 있다.

*길이.* 단계 $i$를 건너뛰지 않으면 $t_i = (n_i + 2)^{d_i} \ge 1$이므로
$$
l_i \le n_i < n_i + t_i = l_{i+1}
$$
이고, 건너뛰면 $l_{i+1} = l_i$이다. 따라서 $i \le k$이면 $l_i \le l_k$이고 $F_i \subseteq F_k$이다. 다음을 보인다.

> (a) 모든 $i \ge 1$에서 $F_i$의 단어는 길이가 $l_i$보다 작다.

$i = 1$이면 $F_1 = \emptyset$이다. $i$에서 성립한다고 하자. $F_{i+1}$의 단어는 $F_i$의 단어이거나 길이가 $n_i$인 단어이고, 앞의 것은 길이가 $l_i \le l_{i+1}$보다 작고 뒤의 것은 $n_i < l_{i+1}$이다.

> (b) $k \ge 1$이고 $u \in B_{\ast}$, $u \notin F_k$이면 $|u| \ge l_k$이다.

$u \in F_j$인 가장 작은 $j$를 잡는다. $j > k$이다. $j \le k$이면 $u \in F_j \subseteq F_k$이기 때문이다. $j - 1 \ge k \ge 1$이고 $u \notin F_{j-1}$이므로, $u$는 단계 $j - 1$에서 넣은 단어이고 $|u| = n_{j-1} \ge l_{j-1} \ge l_k$이다.

이제 $1$이 $M_i$의 자료 글자라 하자.

(i) 앞 문장은 (a)와 $l_i \le n_i$에서, 뒤 문장은 $k = i + 1$로 쓴 (b)에서 나온다.

(ii) $s < t_i$이고 $M_i^{F_i}$가 $(M_i^{F_i})^s(I_{M_i}(1^{n_i}))$에서 단어 $u$를 묻는다고 하자. OM (2)에 의해 $|u| \le s < t_i \le l_{i+1}$이므로, (i)과 $F_{i+1} \subseteq B_{\ast}$에 의해 $u \in B_{\ast}$인 것은 $u \in F_{i+1}$인 것과 같다. $F_{i+1}$은 $F_i$와 같거나 $F_i$에 $\operatorname{bin}_{n_i}(v_i)$를 넣은 것이고, $v_i$를 잡은 방법에 의해 $u \ne \operatorname{bin}_{n_i}(v_i)$이다. 따라서 $u \in F_{i+1}$인 것은 $u \in F_i$인 것과 같다. 물은 단어마다 $F_i$와 $B_{\ast}$의 답이 같으므로 OM (3)에 의해 $s \le t_i$인 모든 $s$에서 두 배치가 같다.

(iii) (ii)에 의해 $(M_i^{B_{\ast}})^{t_i}(I_{M_i}(1^{n_i}))$의 상태는 $(M_i^{F_i})^{t_i}(I_{M_i}(1^{n_i}))$의 상태와 같다. 이것이 수용 상태가 아니면 $\operatorname{bin}_{n_i}(v_i) \in F_{i+1} \subseteq B_{\ast}$이고 이 단어의 길이가 $n_i$이므로 $1^{n_i} \in U_{B_{\ast}}$이다. 수용 상태이면 $F_{i+1} = F_i$이다. $B_{\ast}$에 길이가 $n_i$인 단어가 있다면 $n_i < l_{i+1}$이므로 (i)의 뒤 문장에 의해 $F_{i+1} = F_i$에 속하는데, 이것은 (i)의 앞 문장에 어긋난다. 따라서 $1^{n_i} \notin U_{B_{\ast}}$이다.

**(4)** $B = B_{\ast}$라 하자. $U_B \in \mathsf{NP}^B$는 (1)이다. $U_B \in \mathsf{P}^B$라 하자. OM (7)의 (ii)를 $A = \{1\}$, $L = U_B$로 쓰면, $1$이 $M_i$의 자료 글자이고 $M_i^B$가 $\{1\}$ 위의 언어 $U_B$를 $(n + 2)^{d_i}$ 시간 안에 결정하는 $i \ge 1$이 있다. 입력 $1^{n_i}$에서 $M_i^B$는 $t_i = (n_i + 2)^{d_i}$걸음 안에 멈추고, 멈춘 배치는 OM (1)의 (i)에 의해 그 뒤로 바뀌지 않는다. 그러므로 $(M_i^B)^{t_i}(I_{M_i}(1^{n_i}))$의 상태가 수용 상태인 것은 정확히 $1^{n_i} \in U_B$일 때이다. 이것은 (3)의 (iii)에 어긋난다. 따라서 $U_B \notin \mathsf{P}^B$이다.

$\mathsf{P}^B$에 속하는 언어가 $\mathsf{NP}^B$에 속한다는 것은 OM (6)의 (iii)이고, $U_B$가 거꾸로가 성립하지 않음을 보인다.
:::

## 예시와 반례

:::example[처음 단계는 건너뛴다]
$\operatorname{word}(1) = \varepsilon$이고, 기계와 수의 쌍의 부호 $\kappa(M, d)$는 $0$을 적어도 하나 가지므로 $\varepsilon$이 아닙니다. 그래서 $(M_1, d_1)$은 정해 둔 쌍 $(M_{\ast}, 0)$입니다. $M_{\ast}$의 글자는 $\square$와 ${\blacktriangleright}$뿐이어서 $1$을 입력으로 받지 못합니다. 이런 기계는 $U_B$를 결정하는 기계의 후보가 아니므로 이길 필요가 없습니다. $1$째 단계를 건너뛰고 $F_2 = \emptyset$, $l_2 = 0$입니다.
:::

:::example[한 단계를 따라가기]
[[oracle-turing-machine|신탁이 있는 튜링 기계]]의 첫 예시의 기계 $M$은 입력 $x$를 신탁 테이프에 베껴 적고 그대로 물어, 들은 답을 자기 답으로 합니다. 걸음 수는 $|x| + 3$입니다. 어떤 $i$에서 $(M_i, d_i) = (M, 2)$이고, 설명을 위해 $l_i = 5$라고 합시다.

$n \ge 5$이고 $(n + 2)^2 < 2^n$인 가장 작은 $n$을 찾습니다.

| $n$ | $(n + 2)^2$ | $2^n$ |
|---|---|---|
| $5$ | $49$ | $32$ |
| $6$ | $64$ | $64$ |
| $7$ | $81$ | $128$ |

$n_i = 7$이고 $t_i = 81$입니다. $M$은 $1111111$을 묻습니다. $F_i$의 단어는 길이가 $5$보다 작으므로 답은 "아니오"이고, $M$은 $10$걸음에 거부합니다. 묻지 않은 길이 $7$인 단어 가운데 이진 값이 가장 작은 $0000000$을 넣습니다. 이제 $1^7 \in U_{B_{\ast}}$인데, $M$은 여전히 $1111111$만 묻고 거부합니다. $l_{i+1} = 7 + 81 = 88$이므로 그 뒤에 넣는 단어는 길이가 $88$ 이상입니다. $M$이 $81$걸음 동안 물을 수 있는 단어보다 깁니다.
:::

:::counterexample[신탁이 단순하면 가르지 못한다]
$U_B \notin \mathsf{P}^B$는 특별히 만든 $B$에서 성립하는 것이고, 아무 $B$에서나 성립하지는 않습니다. $B = \{0, 1\}^*$이면 $U_B = \{1\}^*$이고 이것은 $\mathsf{P}$에 속합니다. $B$가 $\{1\}^*$의 부분집합이면 길이 $n$인 단어로 $B$에 들 수 있는 것은 $1^n$뿐이므로 $U_B = B$입니다. 그래서 $B$가 아무리 어려운 언어여도 [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (6)의 (v)에 의해 $U_B \in \mathsf{P}^B$입니다.
:::

:::counterexample[시간을 제한하지 않으면]
길이가 $n$인 단어 $2^n$개를 차례로 모두 물어보고, "예"를 한 번이라도 들으면 수용하고 아니면 거부하는 신탁 기계가 있습니다. 이 기계는 어떤 $B \subseteq \{0, 1\}^*$에서도 $U_B$를 바르게 결정합니다. (4)가 막는 것은 다항식으로 유계인 시간 안에 결정하는 일뿐입니다. 이 기계는 $1^n \notin U_B$이면 $2^n$번 물으므로 $2^n$걸음 이상 걸립니다.
:::

:::counterexample[다음 길이를 너무 일찍 잡으면]
$l_{i+1}$을 $n_i + t_i$가 아니라 $n_i + 1$로 정했다고 합시다. $M_i$가 $1^7$에서 $1^{10}$을 묻고 "아니오"를 들어 거부하면, 구성은 길이 $7$인 단어 하나를 넣습니다. 그런데 뒤 단계에서 길이 $10$을 맡아 $1^{10}$을 넣게 되면, 다 만들어진 신탁에서 $M_i$는 "예"를 듣습니다. 그때 $M_i$가 수용한다면 $1^7 \in U_B$에 바르게 답한 것이 되고, $i$째 단계에서 해 둔 일이 헛일이 됩니다.
:::

## 확인 질문

:::check[이 항목에서 만든 신탁이 P 에 속한다는 것을 누가 증명한다면 무엇이 따라 나올까요?]
$\mathsf{P} \ne \mathsf{NP}$가 따라 나옵니다. $B \in \mathsf{P}$이면 [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (6)의 (iv)에 의해 $\mathsf{P}^B$와 $\mathsf{P}$에 속하는 언어가 같고 $\mathsf{NP}^B = \mathsf{NP}$이므로, (4)의 $U_B$는 $\mathsf{NP}$에 속하고 $\mathsf{P}$에 속하지 않는 언어가 됩니다. 이 항목은 $B$를 결정하는 데 시간이 얼마나 드는지에 대해 아무것도 말하지 않습니다.
:::

:::check[기계가 수용한 단계에서 길이가 그 단계의 n 인 단어를 하나 넣어 두면 어떻게 될까요?]
기계가 이깁니다. $M_i$가 $1^{n_i}$을 수용했는데 묻지 않은 길이 $n_i$인 단어를 넣으면, 기계는 여전히 수용하고 $1^{n_i} \in U_B$가 되어 기계의 답이 맞습니다. 기계를 틀리게 하려면 수용했을 때는 그 길이의 단어를 하나도 넣지 않아야 합니다.
:::
