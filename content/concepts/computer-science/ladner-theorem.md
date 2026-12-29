---
title: 래드너의 정리
title_en: Ladner's Theorem
aliases: [라드너 정리, 래드너 정리, NP 중간 언어, Ladner theorem, NP-intermediate language, delayed diagonalization]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q17"]
level: undergrad
summary: P ≠ NP 이면 NP 에 속하면서 P 에 속하지도 않고 NP 완전도 아닌 언어가 있다. NP 의 언어에 속하는 단어마다 1 을 길게 붙이되, 그 길이를 정하는 지수를 만들어지는 언어 자신을 살펴 정하면 그런 언어가 된다. 더 일반으로, P 밖에 있는 NP 의 언어마다 그보다 정말로 쉬우면서 여전히 P 밖에 있는 NP 의 언어가 있다.
requires: [class-np, np-complete-language, polynomial-time-reduction, code-of-a-turing-machine, clocked-universal-function, polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-binary-arithmetic, time-and-space-of-a-turing-machine, formal-language, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction, strong-induction]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Ladner/Basic.lean:150 (padSAT), 201 (Hstep), 214 (SATH); Classes/Ladner.lean:148 (exists_H_le_of_mem_P), 187 (reducible_of_H_le), 220 (SATH_mem_P_of_frequently_H_eq), 231 (tendsto_H_of_notMem_P), 326 (SAT_mem_P_of_reducible_of_tendsto), 412 (exists_NP_not_P_not_npComplete)"
    checked: original
    note: "Classes 폴더는 두 파일에서 같다. 꼬리의 길이를 스스로를 살펴 정하는 구성과, 지수가 유계인 경우와 끝없이 커지는 경우로 나누는 증명의 길이 같다. 출처는 만족가능한 논리식의 부호에 꼬리를 달고, 이 항목은 NP 의 아무 언어에나 단다. 지수를 정하는 법도 다르다. 출처는 번호를 log₂(log₂ n) 까지만 보고 걸음 수를 n 에서 자르며, 이 항목은 번호를 n 까지 보고, 걸음 수가 n 을 넘는 단어를 아직 살피지 않는다."
  - ref: barak-introduction-tcs
    loc: "lec_13_Cook_Levin.md:286 (그림 설명), 290, 533 (#ladner-ex), 580 (Bibliographical notes)"
    checked: original
    note: "출처는 정리를 말로 소개하고 증명은 싣지 않는다. 연습문제 #ladner-ex 는 3SAT 에 대한 더 강한 가정에서 지수를 log 로 정해 둔 꼬리를 단다. 역사와 맥락 절의 연도와 후보의 예는 580 줄과 286 줄의 것이다."
  - ref: dziemba-uniform-diagonalization
    loc: "pp. 11–13 (Definition 21, Lemma 9, Theorem 1 과 증명), pp. 13–14 (Theorem 2 와 증명), p. 14 (Corollary 8, Corollary 9)"
    checked: original
    note: "진술은 (6)과 같은 꼴이고 증명의 길은 다르다. Theorem 2 는 QMA 와 BQP 에 대한 것이고, Corollary 9 가 P 와 NP 의 쌍에도 성립한다고 적는다. 출처는 A 가 B 로 튜링 환원되지 않는다는 것까지 말하며, 이 항목은 다항 시간 환원만 다룬다. 출처는 꼬리를 달지 않는다. 단어의 길이를 구간으로 나누어 한 구간 걸러 A 의 답을 그대로 두고 나머지 구간에서는 모두 아니오로 바꾸며, 구간의 끝은 기계마다 틀리는 단어가 그 안에 들도록 멀리 잡는다. A 가 B 로 환원되지 않는다는 것도 그런 문제의 모임을 기계로 늘어놓아 대각화로 얻는다. 확인 질문 'P ≠ NP 이면 사이에 있는 언어 아래에 또 다른 언어가 있을까요?'는 Corollary 8 과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수, 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어와 언어는 [[formal-language|언어와 언어의 연산]], $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], $\le_{\mathrm{p}}$는 [[polynomial-time-reduction|다항 시간 환원]], NP 완전은 [[np-complete-language|NP 완전 언어]]의 것이다. $j \ge 1$에 대한 단어 $\operatorname{word}(j) \in \{0, 1\}^*$은 [[polynomial-time-binary-arithmetic|이진 단어의 산술]], $\operatorname{clock}$은 [[clocked-universal-function|시계가 달린 보편 함수]]의 것이다. $\operatorname{clock}(w, u, 1^t)$의 값은 $w$가 뜻하는 [[code-of-a-turing-machine|기계]] $M_w$가 $u$를 $t$걸음 안에 수용하면 $1$, 거부하면 $0$, 멈추지 않으면 $\varepsilon$이다($u \in \{0, 1\}^*$). $0^0 = 1$이다.

**주어진 것.** $S \subseteq \{0, 1\}^*$이고, $R \subseteq \{0, 1\}^* \times \{0, 1\}^*$은 $\mathsf{P}$에 속하며, $C, d \ge 1$인 수로 된 $q(n) = Cn^d + C$에 대하여 모든 $x \in \{0, 1\}^*$에서 다음이 성립한다고 하자.

> $x \in S$인 것은 정확히 $|y| = q(|x|)$이고 $R(x, y)$인 $y \in \{0, 1\}^*$가 있을 때이다.

증명서와 NP의 (2)의 (i)에 의해, $\{0, 1\}$ 위의 언어 $S$가 $\mathsf{NP}$에 속하는 것은 정확히 이런 $R$, $C$, $d$가 있을 때이다.

**꼬리를 단 언어.** 수에서 수로 가는 함수 $h$에 대하여
$$
K_h = \{v 0 1^{|v|^{h(|v|)}} : v \in S\}
$$
로 둔다. $S$의 단어 $v$마다 $0$을 쓰고 $1$로 된 **꼬리**를 단 것이다.

**맞는 번호.** $K \subseteq \{0, 1\}^*$, $i \ge 1$이고 $n$이 수라 하자. $2^{q(|u|)} \le n$이고 $(|u| + 2)^i \le n$인 모든 $u \in \{0, 1\}^*$에서
$$
\begin{aligned}
&\operatorname{clock}(\operatorname{word}(i), u, 1^{(|u| + 2)^i}) \\
&\quad = \begin{cases} 1 & (u \in K) \\ 0 & (u \notin K) \end{cases}
\end{aligned}
$$
이면, 번호 $i$가 $K$에 **$n$까지 맞는다**고 한다. 그런 $u$가 없어도 맞는다고 한다.

다음이 성립한다. $H$와 $K$는 (1)의 것이다.

1. (스스로를 살펴 정한 지수) 수에서 수로 가는 함수 $H$로서, 모든 수 $n$에서 다음을 만족하는 것이 정확히 하나 있다.

   > $H(n)$은 "$i \ge n$이거나, 번호 $i$가 $K_H$에 $n$까지 맞는다"를 만족하는 가장 작은 $i \ge 1$이다.

   이 $H$에 대하여 $K = K_H$로 둔다. 모든 $n$에서 $H(n) \ge 1$이고 $H(n) \le n + 1$이며 $H(n) \le H(n + 1)$이다.
2. (지수의 계산) $1^n$에서 값이 $1^{H(n)}$인 함수 $\{1\}^* \to \{1\}^*$은 $\mathsf{FP}$의 원소이다.
3. ($\mathsf{NP}$에 속한다) $K \in \mathsf{NP}$이다. $S \ne \{0, 1\}^*$이면 $\{0, 1\}$ 위의 언어로서 $K \le_{\mathrm{p}} S$이다.
4. (지수의 두 가지 운명)
   - (i) $K \in \mathsf{P}$이면 수 $b$가 있어 모든 $n$에서 $H(n) \le b$이다.
   - (ii) $K \notin \mathsf{P}$이면 모든 수 $b$에 대하여 수 $n_0$이 있어, $n \ge n_0$인 모든 $n$에서 $H(n) > b$이다.
5. ($S$와 $K$)
   - (i) $K \in \mathsf{P}$이면 $S \in \mathsf{P}$이다.
   - (ii) $\{0, 1\}$ 위의 언어로서 $S \le_{\mathrm{p}} K$이면 $S \in \mathsf{P}$이다.
6. (더 쉬운 언어) $A$가 입력 알파벳이고 $L \subseteq A^*$, $L \in \mathsf{NP}$, $L \notin \mathsf{P}$라 하자. 그러면 $\mathsf{NP}$에 속하고 $\mathsf{P}$에 속하지 않는 언어 $L' \subseteq \{0, 1\}^*$이 있어, $L' \le_{\mathrm{p}} L$이고 $L \le_{\mathrm{p}} L'$은 아니다.
7. (래드너의 정리) $\mathsf{P} \ne \mathsf{NP}$인 것은 정확히, $\mathsf{NP}$에 속하고 $\mathsf{P}$에 속하지 않으며 어느 입력 알파벳 위의 언어로 보아도 NP 완전이 아닌 언어가 있을 때이다.
:::

:::english
Numbers and input alphabets are as in "time and space of a Turing machine", words and languages as in "languages and operations on languages", $\mathsf{FP}$ and $\mathsf{P}$ as in "polynomial-time function", $\mathsf{NP}$ as in "certificates and the class NP", $\le_{\mathrm{p}}$ as in "polynomial-time reduction", and NP-completeness as in "NP-complete languages". The word $\operatorname{word}(j) \in \{0, 1\}^*$ for $j \ge 1$ is as in "arithmetic of binary words", and $\operatorname{clock}$ is as in "a clocked universal function". The value $\operatorname{clock}(w, u, 1^t)$ is $1$ if the machine $M_w$ denoted by $w$ accepts $u$ within $t$ steps, $0$ if it rejects, and $\varepsilon$ if it does not halt ($u \in \{0, 1\}^*$). We put $0^0 = 1$.

**Data.** Let $S \subseteq \{0, 1\}^*$, let $R \subseteq \{0, 1\}^* \times \{0, 1\}^*$ be in $\mathsf{P}$, and let $q(n) = Cn^d + C$ with numbers $C, d \ge 1$ be such that for all $x \in \{0, 1\}^*$:

> $x \in S$ if and only if there is $y \in \{0, 1\}^*$ with $|y| = q(|x|)$ and $R(x, y)$.

By (2)(i) of "certificates and the class NP", the language $S$ over $\{0, 1\}$ is in $\mathsf{NP}$ if and only if such $R$, $C$, $d$ exist.

**Languages with tails.** For a function $h$ from numbers to numbers put
$$
K_h = \{v 0 1^{|v|^{h(|v|)}} : v \in S\} .
$$
Each word $v$ of $S$ is followed by $0$ and a **tail** of $1$s.

**Correct indices.** Let $K \subseteq \{0, 1\}^*$, $i \ge 1$, and let $n$ be a number. If for all $u \in \{0, 1\}^*$ with $2^{q(|u|)} \le n$ and $(|u| + 2)^i \le n$ we have
$$
\begin{aligned}
&\operatorname{clock}(\operatorname{word}(i), u, 1^{(|u| + 2)^i}) \\
&\quad = \begin{cases} 1 & (u \in K) \\ 0 & (u \notin K) \end{cases}
\end{aligned}
$$
then the index $i$ is said to be **correct for $K$ up to $n$**. This includes the case where there is no such $u$.

The following hold, where $H$ and $K$ are those of (1).

1. (An exponent that watches itself) There is exactly one function $H$ from numbers to numbers such that for every number $n$:

   > $H(n)$ is the least $i \ge 1$ such that $i \ge n$ or the index $i$ is correct for $K_H$ up to $n$.

   For this $H$ put $K = K_H$. For all $n$ we have $H(n) \ge 1$, $H(n) \le n + 1$ and $H(n) \le H(n + 1)$.
2. (Computing the exponent) The function $\{1\}^* \to \{1\}^*$ whose value at $1^n$ is $1^{H(n)}$ belongs to $\mathsf{FP}$.
3. (Membership in $\mathsf{NP}$) $K \in \mathsf{NP}$. If $S \ne \{0, 1\}^*$, then $K \le_{\mathrm{p}} S$ as languages over $\{0, 1\}$.
4. (Two fates of the exponent)
   - (i) If $K \in \mathsf{P}$, there is a number $b$ with $H(n) \le b$ for all $n$.
   - (ii) If $K \notin \mathsf{P}$, then for every number $b$ there is a number $n_0$ with $H(n) > b$ for all $n \ge n_0$.
5. ($S$ and $K$)
   - (i) If $K \in \mathsf{P}$, then $S \in \mathsf{P}$.
   - (ii) If $S \le_{\mathrm{p}} K$ as languages over $\{0, 1\}$, then $S \in \mathsf{P}$.
6. (An easier language) Let $A$ be an input alphabet and let $L \subseteq A^*$ with $L \in \mathsf{NP}$ and $L \notin \mathsf{P}$. Then there is a language $L' \subseteq \{0, 1\}^*$ in $\mathsf{NP}$ but not in $\mathsf{P}$ such that $L' \le_{\mathrm{p}} L$ and not $L \le_{\mathrm{p}} L'$.
7. (Ladner's theorem) $\mathsf{P} \ne \mathsf{NP}$ if and only if there is a language that is in $\mathsf{NP}$, is not in $\mathsf{P}$, and is not NP-complete as a language over any input alphabet.
:::

## 직관

시험 시간을 시험지의 쪽수에 맞춰 준다고 해 봅시다. 어려운 문제 한 쪽 뒤에 빈 종이를 잔뜩 붙이면 문제는 그대로인데 시간이 늘어납니다. 다항 시간의 "시간"도 입력의 길이로 정해지므로, 단어 $v$ 뒤에 쓸모없는 $1$을 길게 붙이면 같은 물음이 더 쉬운 언어가 됩니다. 꼬리가 빈 종이입니다.

꼬리를 얼마나 길게 달아야 할까요? 꼬리의 길이가 $|v|^3$처럼 정해 둔 지수의 거듭제곱이면, $S$가 NP 완전일 때 꼬리를 단 언어도 NP 완전입니다. 꼬리의 길이가 $2^{q(|v|)}$이면 증명서를 모두 해 볼 시간이 생겨 $\mathsf{P}$에 들어갑니다(아래의 두 반례). 우리가 바라는 것은 그 사이입니다. 지수가 끝없이 커지기는 하되 너무 빨리 커지지 않아, 언어가 $\mathsf{P}$에 떨어지지 않아야 합니다.

그래서 지수 $H$가 만들어지는 언어 $K$를 스스로 지켜보게 합니다. 기계를 $1$번, $2$번, …으로 늘어놓고, $H(n)$은 "지금까지 살핀 작은 단어에서 틀리지 않은 가장 작은 번호"로 정합니다. $i$번 기계에는 길이가 $l$인 단어마다 $(l + 2)^i$걸음을 주고, 그 안에 답하지 못해도 틀린 것으로 칩니다. $n$보다 작은 번호가 모두 틀렸으면 거기서 찾기를 멈춥니다. $i$번 기계가 $K$를 틀리는 것이 드러나면 지수는 다음 번호로 넘어갑니다.

- 어떤 번호의 기계가 주어진 걸음 안에 $K$를 늘 옳게 푼다면 지수는 그 번호를 넘지 못합니다. 그러면 꼬리가 짧아 $K$가 $S$만큼 어렵고, $K$가 $\mathsf{P}$에 있으니 $S$도 $\mathsf{P}$에 있습니다.
- 어느 번호의 기계든 어딘가에서 틀린다면 지수는 끝없이 커집니다. 이때 $S$를 $K$로 옮기는 환원이 있으면, 출력의 길이는 정해 둔 지수로 묶이는데 꼬리는 그보다 길어야 하므로, 출력 안에 든 $S$의 단어가 입력보다 짧습니다. 물음이 짧은 물음으로 바뀌는 것이고, 되풀이하면 답이 나옵니다. 이번에도 $S$가 $\mathsf{P}$에 있습니다.

그러므로 $S$가 $\mathsf{P}$에 없으면, $K$도 $\mathsf{P}$에 없고 $S$를 $K$로 옮기는 환원도 없습니다.

$H(n)$을 정할 때 $2^{q(|u|)} \le n$이고 $(|u| + 2)^i \le n$인 $u$만 보는 것은 $H$를 다항 시간에 계산하기 위해서입니다. 첫째 조건 덕분에 살필 단어가 $n$개를 넘지 않고, 단어마다 증명서의 후보를 모두 해 볼 수 있습니다. 둘째 조건 덕분에 기계를 $n$걸음까지만 따라가면 됩니다. 아직 보지 않은 단어는 $n$이 커지면 언젠가 살피게 되므로 놓치는 단어는 없습니다. $H(n)$을 정하는 데 드는 단어 $u$는 길이가 $n$보다 작아서, 거기에 필요한 $H$의 값은 모두 앞에서 정해져 있습니다. 그래서 $H$와 $K$가 서로를 쓰면서도 정의가 맴돌지 않습니다.

## 증명

:::idea
$H$의 값을 $0$부터 차례로 적은 표를 다항 시간에 늘려 간다. $K \in \mathsf{P}$이면 $H$가 유계라서 꼬리를 다는 것이 $S$에서 $K$로 가는 환원이 된다. $K \notin \mathsf{P}$이면 $H$가 끝없이 커지므로, $S$에서 $K$로 가는 환원은 긴 단어를 더 짧은 단어로 바꾼다. 어느 쪽이든 $S \in \mathsf{P}$에 이른다.
:::

:::hint
$2^{q(|u|)} \le n$이면 $|u| < n$이다. $u = v 0 1^k$이 $K_H$에 속하는지를 알려면 $H$의 어느 값이 필요한가?
:::

:::hint
$K$를 $C'n^{d'} + C'$걸음에 결정하는 기계가 있다. 부호 뒤에 $0$을 붙여 번호 $i$를 키우면 $(|u| + 2)^i$이 모든 $u$에서 이 걸음 수보다 커지는가?
:::

:::hint
$f$가 $S$를 $K$로 환원하고 $f(v) = v' 0 1^{|v'|^{H(|v'|)}}$이라 하자. $|f(v)| \le D|v|^c + D$이고 $H(|v'|) \ge c + 1$이면 $|v'| \ge |v|$일 수 있는가?
:::

:::proof
[[class-np|증명서와 NP]]의 번호는 "NP", [[polynomial-time-reduction|다항 시간 환원]]의 번호는 "PR", [[clocked-universal-function|시계가 달린 보편 함수]]의 번호는 "CU", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA"를 붙여 인용한다. 함수를 합성하고 자리를 바꾸는 것은 CL (1), (2), 관계에 함수를 대입하고 논리 연산을 하는 것은 CL (4)이며, 되풀이해 적지 않는다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다루고, 가장 작은 수는 정렬 원리로 잡는다. 거듭제곱의 지수법칙과 $2^n$의 크기는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)과 (2)이다. $a \ge 1$이고 $j \le k$이면 $a^j \le a^k$이고, $a \le b$이면 $a^j \le b^j$이다.

*작은 사실.* 모든 수 $m$에서 $m + 1 \le 2^m$이다. $m = 0$이면 등호이고, $m$에서 성립하면 $2^{m+1} = 2^m + 2^m \ge (m + 1) + 1$이므로 [[mathematical-induction|귀납법]]에 의해 그렇다. 또 $C, d \ge 1$이므로 모든 수 $l$에서 $q(l) \ge l + 1$이고($l = 0$이면 $q(0) \ge C \ge 1$, $l \ge 1$이면 $l^d \ge l$이다), $l \le l'$이면 $q(l) \le q(l')$이다. 따라서 $2^{q(|u|)} \le n$이면
$$
\begin{aligned}
|u| &< 2^{|u| + 1} \\
&\le 2^{q(|u|)} \le n \quad (\ast)
\end{aligned}
$$
이다.

*꼬리 떼기.* $w \in \{0, 1\}^*$에 $0$이 나오면, 마지막으로 나오는 $0$의 앞을 $v$, 그 뒤에 있는 $1$의 개수를 $k$라 할 때 $w = v 0 1^k$이다. 이런 $v$와 $k$는 $w$에서 하나로 정해진다. $\operatorname{body}(w) = v$, $\operatorname{tail}(w) = 1^k$으로 쓰고, $0$이 나오지 않으면 둘 다 $\varepsilon$으로 정한다. $w$의 끝에 이어진 $1$을 모두 지운 단어를 $w'$이라 하면, $0$이 나올 때 $v$는 $w'$에서 마지막 글자를 지운 것이고 $k = |w| - |w'|$이다. BF (1)의 (ii)와 (iv), BF (2)의 (iii), BF (3)의 (iv), CL (3)에 의해 $\operatorname{body}, \operatorname{tail} \in \mathsf{FP}$이다. 수에서 수로 가는 함수 $h$에 대하여, $w \in K_h$인 것은 정확히 다음 셋이 성립할 때이다.

> (가) $w$에 $0$이 나온다. (나) $|\operatorname{tail}(w)| = |v|^{h(|v|)}$이다. (다) $v \in S$이다. 여기서 $v = \operatorname{body}(w)$이다.

(가)가 성립하면 $|v|$와 $|\operatorname{tail}(w)|$는 $|w|$보다 작다. 따라서 $e = h(|v|)$라 할 때 (나)는 $\min(|v|^e, |w|) = |\operatorname{tail}(w)|$와 같다.

**(1)과 (2)** *한 걸음의 함수.* $D = \{1, \mathtt{,}\}$로 두고, $\mathtt{,}$로 끝맺은 목록으로 표를 적는다. $x \in \{1\}^*$, $y \in D^*$이고 $n = |x|$라 하자. $y$는 $H$의 처음 값들을 적은 표 $[1^{H(0)}, \dots, 1^{H(n-1)}]_{\mathtt{,}}$를 대신하는 단어이다.

$X(u, x, y)$를 $v = \operatorname{body}(u)$, $e = |\operatorname{item}_{\mathtt{,}}(y, 1^{|v| + 1})|$에 대하여 다음 셋이 성립한다는 관계라 하자.
- $u$에 $0$이 나온다.
- $\min(|v|^e, |u|) = |\operatorname{tail}(u)|$이다.
- 단어 $z_j = \operatorname{bin}_{q(|v|)}(j)$의 길이가 $q(|v|)$이고 $R(v, z_j)$인 $j < n$이 있다. $j \ge 2^{q(|v|)}$이면 $z_j = \varepsilon$으로 읽는다.

첫 조건은 BF (1)의 (iv), 둘째는 LO (1)의 (iii)과 BF (2)의 (vi), BF (4)의 (i)에 의해 $\mathsf{P}$에 속한다. $1^j$과 $v$에서 $z_j$를 값으로 하는 함수는 BA (3), BF (2)의 (iv), BA (1)의 (iv)에 의해 $\mathsf{FP}$의 원소이므로, 셋째는 LO (4)의 (i)에 의해 $\mathsf{P}$에 속한다. 따라서 $X \in \mathsf{P}$이다.

> (a) $h$가 수에서 수로 가는 함수이고 $y = [1^{h(0)}, \dots, 1^{h(n-1)}]_{\mathtt{,}}$이며 $2^{q(|u|)} \le n$이면, $X(u, x, y)$인 것은 정확히 $u \in K_h$일 때이다.

$u$에 $0$이 나오지 않으면 둘 다 거짓이다. $0$이 나오면 $(\ast)$에 의해 $|v| < |u| < n$이므로 $y$의 $|v| + 1$번째 항은 $1^{h(|v|)}$이고, 둘째 조건은 (나)와 같다. $q(|v|) \le q(|u|)$이므로 $2^{q(|v|)} \le n$이고, BA (1)의 (iii)과 (iv)에 의해 길이가 $q(|v|)$인 $\{0, 1\}$ 위의 단어는 모두 $j < 2^{q(|v|)} \le n$인 $z_j$이다. 그러므로 셋째 조건은 $v \in S$와 같다. (a)가 증명되었다.

$i \ge 1$에 대하여 $F_i(x, y)$를 다음 관계라 하자. $j < n$인 모든 $j$에서, $u = \operatorname{word}(j)$($j = 0$이면 $u = \varepsilon$)가 $2^{q(|u|)} \le n$과 $(|u| + 2)^i \le n$을 만족하면, $\operatorname{clock}(\operatorname{word}(i), u, 1^{(|u| + 2)^i})$은 $X(u, x, y)$일 때 $1$이고 아닐 때 $0$이다.

> (b) (a)의 $h$와 $y$에 대하여, $F_i(x, y)$인 것은 정확히 번호 $i$가 $K_h$에 $n$까지 맞을 때이다.

$2^{q(|u|)} \le n$인 $u \in \{0, 1\}^*$는 BA (7)에 의해 어떤 $j \ge 1$의 $\operatorname{word}(j)$이고 $j < 2^{|u| + 1} \le 2^{q(|u|)} \le n$이다. 곧 맞는지를 정하는 $u$는 모두 $j < n$에서 나온다. $j = 0$에서 나오는 $u = \varepsilon = \operatorname{word}(1)$은 새로운 조건을 더하지 않는다. $n \le 1$이면 $q(|u|) \ge 1$이라 조건에 드는 $u$가 없으므로 이때도 그렇다. (a)를 쓰면 (b)가 나온다.

$(1^i, x, y)$에 대한 관계 $F_i(x, y)$는 $\mathsf{P}$에 속한다. $2^{q(|u|)} \le n$은 $\min(2^{q(|u|)}, n + 1) \le n$과 같고, $(|u| + 2)^i \le n$도 $\min((|u| + 2)^i, n + 1) \le n$과 같다. 두 최솟값을 단항으로 적은 단어는 BF (2)의 (iv)와 (vi)에 의해 $\mathsf{FP}$의 원소인 함수의 값이고, 조건이 성립하면 뒤의 것이 $1^{(|u| + 2)^i}$이다. $\operatorname{word}$는 BA (7), $\operatorname{clock}$은 CU (4), $j < n$에 대한 "모든"은 LO (4)의 (i)이 맡는다.

"$i \ge n$이거나 $F_i(x, y)$"인 가장 작은 $i \ge 1$을 $s(x, y)$라 하자. $i = n + 1$이 조건을 만족하므로 이런 $i$가 있고 $s(x, y) \le n + 1$이다. $i = i' + 1$로 두고 $i' < n + 1$에서 LO (5)의 (i)을 쓰면, $(x, y)$에서 $1^{s(x, y)}$을 값으로 하는 함수는 $\mathsf{FP}$의 원소이다.

*표 늘리기.* 단어에 대한 재귀로
$$
\begin{aligned}
\operatorname{tab}(\varepsilon) &= \varepsilon, \\
\operatorname{tab}(x1) &= \operatorname{tab}(x)\, 1^{s(x, \operatorname{tab}(x))} \mathtt{,}
\end{aligned}
$$
인 $\operatorname{tab} : \{1\}^* \to D^*$를 정한다. 이런 함수는 정확히 하나 있다(BR). 오른쪽은 $x$와 $y = \operatorname{tab}(x)$에서 $\mathsf{FP}$의 원소인 함수의 값이고 길이가 $|y| + |x| + 2$ 이하이므로, BR (1)과 (4)의 (i)에 의해 $\operatorname{tab} \in \mathsf{FP}$이다. $H(n) = s(1^n, \operatorname{tab}(1^n))$으로 두면 귀납법에 의해 모든 $n$에서 $\operatorname{tab}(1^n) = [1^{H(0)}, \dots, 1^{H(n-1)}]_{\mathtt{,}}$이다. $1^n$에서 $1^{H(n)}$을 값으로 하는 함수는 $\mathsf{FP}$의 원소이다. $h = H$로 (b)를 쓰면, $H(n)$은 "$i \ge n$이거나 번호 $i$가 $K_H$에 $n$까지 맞는다"인 가장 작은 $i \ge 1$이다. 이로써 (2)와, (1)의 $H$가 있다는 것이 증명되었다.

*하나뿐이다.* $H$와 $G$가 모두 (1)의 조건을 만족한다고 하고 [[strong-induction|강한 귀납법]]으로 모든 $n$에서 $H(n) = G(n)$임을 보인다. $m < n$인 모든 $m$에서 $H(m) = G(m)$이라 하자. $[1^{H(0)}, \dots, 1^{H(n-1)}]_{\mathtt{,}}$과 $[1^{G(0)}, \dots, 1^{G(n-1)}]_{\mathtt{,}}$은 같은 단어 $y$이다. (b)를 $h = H$와 $h = G$에 쓰면, 번호 $i$가 $K_H$에 $n$까지 맞는 것과 $K_G$에 $n$까지 맞는 것은 모두 $F_i(1^n, y)$와 같다. 따라서 $H(n) = s(1^n, y) = G(n)$이다. $n = 0$이면 $y = \varepsilon$이고 같은 논증이 가정 없이 성립한다.

*크기와 단조성.* $H(n) \ge 1$과 $H(n) \le n + 1$은 $s$의 정의에서 나온다. $i = H(n + 1)$이라 하자. $i \ge n + 1$이면 $i \ge n$이다. 아니면 $i$는 $K$에 $n + 1$까지 맞는다. $2^{q(|u|)} \le n$이고 $(|u| + 2)^i \le n$인 $u$는 $n + 1$에 대한 두 부등식도 만족하므로 $i$는 $K$에 $n$까지도 맞는다. 어느 쪽이든 $i$는 $H(n)$을 정하는 조건을 만족하고, $H(n) \le i$이다.

**(3)** $h = H$일 때 (가)와 (나)를 만족하는 $w \in \{0, 1\}^*$ 전체를 $W$라 하자. (2)에 의해 $w$에서 $1^{H(|\operatorname{body}(w)|)}$을 값으로 하는 함수가 $\mathsf{FP}$의 원소이고, (나)는 $\min(|v|^{H(|v|)}, |w|) = |\operatorname{tail}(w)|$와 같으므로 BF (1)의 (iv), BF (2)의 (vi), BF (4)의 (i)에 의해 $W \in \mathsf{P}$이다. 그리고
$$
K = W \cap \{w : \operatorname{body}(w) \in S\}
$$
이다. 오른쪽 언어는 $\operatorname{body}$에 의해 $S$로 환원되므로 PR (4)에 의해 $\mathsf{NP}$에 속하고, $W$는 NP (4)에 의해 $\mathsf{NP}$에 속한다. NP (5)에 의해 $K \in \mathsf{NP}$이다.

$S \ne \{0, 1\}^*$이면 $S$에 속하지 않는 단어 $s_0$을 하나 잡는다. $w \in W$이면 $\operatorname{body}(w)$, 아니면 $s_0$을 값으로 하는 함수는 CL (3)에 의해 $\mathsf{FP}$의 원소이고 $K$를 $S$로 환원한다.

**(4)** *(i)* $K \in \mathsf{P}$라 하자. CU (6)의 (iii)에 의해 수 $C', d' \ge 1$과 $l_0$이 있어, $l \ge l_0$인 모든 $l$에 대하여 $|w| = l$이고 다음을 만족하는 $w \in \{0, 1\}^*$가 있다. 모든 $u \in \{0, 1\}^*$에서 $\operatorname{clock}(w, u, 1^{C'|u|^{d'} + C'})$은 $u \in K$이면 $1$, 아니면 $0$이다. $l = l_0 + C' + d'$으로 이런 $w$를 잡고 $i = \operatorname{val}(1w)$로 둔다. BA (7)에 의해 $\operatorname{word}(i) = w$이고 $i \ge 2^{|w|} \ge |w| \ge C' + d'$이다. 모든 $u$에서
$$
\begin{aligned}
&(|u| + 2)^i \\
&\ \ge (|u| + 2)^{C'} \cdot (|u| + 2)^{d'} \\
&\ \ge 2^{C'} \cdot (|u|^{d'} + 1) \\
&\ \ge C'|u|^{d'} + C'
\end{aligned}
$$
이다. 둘째 부등식은 $d' \ge 1$이므로
$$
\begin{aligned}
&(|u| + 2)^{d'} \\
&\ = |u| \cdot (|u| + 2)^{d' - 1} \\
&\qquad + 2(|u| + 2)^{d' - 1} \\
&\ \ge |u|^{d'} + 1
\end{aligned}
$$
인 데에서 나온다. CU (4)에 의해 시계를 늘려도 값이 바뀌지 않으므로, 모든 $u$에서 $\operatorname{clock}(\operatorname{word}(i), u, 1^{(|u| + 2)^i})$은 $u \in K$이면 $1$, 아니면 $0$이다. 번호 $i$는 모든 $n$까지 맞으므로 모든 $n$에서 $H(n) \le i$이다. $b = i$로 둔다.

*(ii)* $K \notin \mathsf{P}$라 하고 $i \ge 1$이라 하자. 모든 $u \in \{0, 1\}^*$에서 $\operatorname{clock}(\operatorname{word}(i), u, 1^{(|u| + 2)^i})$이 $u \in K$이면 $1$, 아니면 $0$이라고 하면, $K$는 이 값이 $1$인 $u$ 전체이다. $i$가 정해져 있으므로 $u$에서 $1^{(|u| + 2)^i}$을 값으로 하는 함수는 BF (2)의 (iv)로 $1^{(|u| + 2)^i + 1}$을 만들고 한 글자를 지우면 얻는다. CU (4)와 CL (4)에 의해 $K \in \mathsf{P}$가 되어 가정에 어긋난다. 그러므로 이 값이 옳지 않은 $u$가 있다. 그 가운데 $u = \operatorname{word}(j)$인 $j$가 가장 작은 것을 $u_i$라 하고, $n_i$를 $i + 1$, $2^{q(|u_i|)}$, $(|u_i| + 2)^i$ 가운데 가장 큰 수라 하자. $n \ge n_i$이면 $i < n$이고 번호 $i$는 $K$에 $n$까지 맞지 않으므로 $H(n) \ne i$이다.

수 $b$에 대하여 $n_1, \dots, n_b$ 가운데 가장 큰 수를 $n_0$이라 하자($b = 0$이면 $n_0 = 0$). $n \ge n_0$이면 $H(n)$은 $1, \dots, b$ 가운데 어느 것도 아니고 $H(n) \ge 1$이므로 $H(n) > b$이다.

**(5)** *(i)* $K \in \mathsf{P}$라 하고 (4)의 (i)의 $b$를 잡는다. $H(0) \ge 1$이므로 $b \ge 1$이다. 모든 $v \in \{0, 1\}^*$에서
$$
|v|^{H(|v|)} \le |v|^b + 1
$$
이다. $|v| = 0$이면 $H(0) \ge 1$이라 왼쪽이 $0$이고, $|v| \ge 1$이면 $H(|v|) \le b$이기 때문이다. BF (2)의 (iv)와 (vi), (2)에 의해 $v$에서 $1^{|v|^{H(|v|)}}$을 값으로 하는 함수는 $\mathsf{FP}$의 원소이고, PF (6)에 의해 $g(v) = v 0 1^{|v|^{H(|v|)}}$인 함수 $g$도 그렇다. $v \in S$이면 $g(v) \in K$이다. 거꾸로 $g(v) \in K$이면 $\operatorname{body}(g(v)) = v$이므로 (다)에 의해 $v \in S$이다. 곧 $S \le_{\mathrm{p}} K$이고, PR (4)에 의해 $S \in \mathsf{P}$이다.

*(ii)* $f$가 $S$를 $K$로 다항 시간에 환원한다고 하자. $K \in \mathsf{P}$이면 PR (4)에 의해 $S \in \mathsf{P}$이다. $S = \{0, 1\}^*$이면 PF (6)의 (iv)에 의해 $S \in \mathsf{P}$이다. 이제 $K \notin \mathsf{P}$이고 $S \ne \{0, 1\}^*$이라 하고, $S$에 속하지 않는 단어 $s_0$을 하나 잡는다. PF (1)에 의해 $D, c \ge 1$인 수가 있어 모든 $v$에서 $|f(v)| \le D|v|^c + D$이다. (4)의 (ii)에 의해 $n \ge n_0$이면 $H(n) \ge c + 1$인 $n_0$이 있다. $n_0$, $2D + 1$, $|s_0| + 1$ 가운데 가장 큰 수를 $N$이라 하자.

> (c) $|v| \ge N$이고 $f(v) \in W$이면 $|\operatorname{body}(f(v))| < |v|$이다.

$n = |v|$, $m = |\operatorname{body}(f(v))|$라 하고 $m \ge n$이라 하자. $m \ge N \ge n_0$이므로 $H(m) \ge c + 1$이다. $f(v) \in W$의 꼬리의 길이는 $m^{H(m)}$이고 $m \ge n \ge 1$이므로
$$
\begin{aligned}
m^{c+1} &\le m^{H(m)} < |f(v)| \\
&\le D n^c + D \\
&\le 2D n^c \le 2D m^c
\end{aligned}
$$
이다. 따라서 $m < 2D$인데 $m \ge N \ge 2D + 1$이므로 모순이다. (c)가 증명되었다.

함수 $g : \{0, 1\}^* \to \{0, 1\}^*$를
$$
g(v) =
\begin{cases}
v & (|v| < N) \\
\operatorname{body}(f(v)) & (|v| \ge N, \\
& \ \ f(v) \in W) \\
s_0 & (\text{그 밖})
\end{cases}
$$
로 정한다. $W \in \mathsf{P}$이고 $|v| < N$인 $v$는 유한 개이므로, CL (3)과 (5)에 의해 $g \in \mathsf{FP}$이다. $g$는 다음을 만족한다.
- $v \in S$인 것은 정확히 $g(v) \in S$일 때이다. 첫 경우에는 값이 $v$이다. 둘째 경우에 $v \in S$는 $f(v) \in K$와 같고, $f(v) \in W$이므로 $\operatorname{body}(f(v)) \in S$와 같다. 셋째 경우에는 $f(v) \notin W$라서 $f(v) \notin K$이고, $v \notin S$이며 $s_0 \notin S$이다.
- $|v| \ge N$이면 $|g(v)| < |v|$이다. (c)와 $|s_0| < N$에서 나온다. $|v| < N$이면 $g(v) = v$이다. 특히 언제나 $|g(v)| \le |v|$이다.

$g$를 $j$번 되풀이한 것을 $g^{(j)}$으로 쓴다. BR (3)과 (4)의 (iii)에 의해 $(x, z)$에서 $g^{(|x|)}(z)$를 값으로 하는 함수는 $\mathsf{FP}$의 원소이고, $x = z = v$로 두면 $G(v) = g^{(|v|)}(v)$인 함수 $G$도 그렇다. $v \in S$인 것은 정확히 $G(v) \in S$일 때이다.

모든 $j$에서 $|g^{(j)}(v)|$는 $N$보다 작거나 $|v| - j$ 이하이다. $j = 0$이면 $|v| \le |v|$이다. $j$에서 성립한다고 하자. $|g^{(j)}(v)| < N$이면 $g^{(j+1)}(v) = g^{(j)}(v)$이다. 아니면 $|g^{(j)}(v)| \le |v| - j$이고 $g$를 한 번 더 쓰면 길이가 $1$ 이상 줄어 $|v| - (j + 1)$ 이하가 된다. $j = |v|$로 두면 $|G(v)| < N$이다($|v| - |v| = 0 < N$). 따라서 $v \in S$인 것은 정확히 $G(v)$가 유한집합 $\{z \in S : |z| < N\}$에 속할 때이다. 이 유한집합은 CL (5)에 의해 $\mathsf{P}$에 속하므로 CL (4)에 의해 $S \in \mathsf{P}$이다.

**(6)** PR (6)의 (i)의 준동형 $\varphi : A^* \to \{0, 1\}^*$를 하나 잡고 $S = \varphi(L)$로 둔다. $\mathsf{P}$와 $\mathsf{NP}$는 PR (4)에 의해 아래로 닫혀 있으므로 PR (6)의 (iv)에 의해 $S \in \mathsf{NP}$이고 $S \notin \mathsf{P}$이다. NP (2)의 (i)에 의해 $S$에 대한 $R$, $C$, $d$가 있고, 이것으로 (1)의 $K$를 만들어 $L' = K$로 둔다. (3)에 의해 $L' \in \mathsf{NP}$이고 (5)의 (i)에 의해 $L' \notin \mathsf{P}$이다. PF (6)의 (iv)에 의해 $\{0, 1\}^*$과 $A^*$는 $\mathsf{P}$에 속하므로 $S \ne \{0, 1\}^*$이고 $L \ne A^*$이다. (3)에 의해 $K \le_{\mathrm{p}} S$, PR (6)의 (iii)에 의해 $S \le_{\mathrm{p}} L$이므로 PR (2)에 의해 $L' \le_{\mathrm{p}} L$이다. $L \le_{\mathrm{p}} L'$이라 하면, $S \le_{\mathrm{p}} L$이므로 PR (2)에 의해 $S \le_{\mathrm{p}} K$이고, (5)의 (ii)에 의해 $S \in \mathsf{P}$가 되어 모순이다.

**(7)** $\mathsf{P} \ne \mathsf{NP}$라 하자. NP (4)에 의해 $\mathsf{P} \subseteq \mathsf{NP}$이므로 $\mathsf{NP}$에 속하고 $\mathsf{P}$에 속하지 않는 언어 $L \subseteq A^*$가 있다. (6)의 $L' = K$를 잡는다. $B$가 $K \subseteq B^*$인 입력 알파벳이고 $B$ 위의 언어 $K$가 NP 완전이라 하자. NP 완전의 정의에 의해 $L$은 $B$ 위의 언어 $K$로 환원된다. (가)에 의해 $\varepsilon \notin K$이므로 $K \ne \{0, 1\}^*$이고, PR (1)에 의해 $L$은 $\{0, 1\}$ 위의 언어 $K$로도 환원된다. 이것은 (6)에 어긋난다. 따라서 $K$는 어느 입력 알파벳 위에서도 NP 완전이 아니다.

거꾸로 $\mathsf{NP}$에 속하고 $\mathsf{P}$에 속하지 않는 언어가 있으면 $\mathsf{P} \ne \mathsf{NP}$이다.
:::

## 예시와 반례

:::example[아무 단어도 없을 때]
$S = \emptyset$, $R = \emptyset$, $C = d = 1$로 둡니다. $h$가 무엇이든 $K_h = \emptyset$이므로 $K = \emptyset$입니다. $\operatorname{word}(1) = \varepsilon$은 앞부분에 [[code-of-a-turing-machine|튜링 기계의 부호]]가 없어서 거부하는 기계 $M_{\mathrm{rej}}$를 뜻합니다. 이 기계는 모든 단어를 한 걸음에 거부하고, 언제나 $|u| + 2 \ge 1$입니다. 그래서 번호 $1$이 모든 $n$까지 맞고, 모든 $n$에서 $H(n) = 1$입니다.
:::

:::example[지수가 한동안 자라는 모습]
이번에는 $S = \{0, 1\}^*$이고 $R$은 모든 쌍의 집합, $C = d = 1$이라 합시다. $q(n) = n + 1$입니다. 표준 기계의 부호는 길이가 $24$ 이상입니다. 표준 기계는 상태가 $3$개 이상, 글자가 $5$개 이상입니다. 이 두 수를 단항으로 적고 쉼표와 $\#$으로 끝맺는 데 $3 + 1 + 5 + 1 + 1 = 11$글자 이상, 맨 끝의 $\mathtt{;}$까지 $12$글자 이상이 들고, 부호는 글자마다 $0$과 $1$ 두 개를 씁니다. $i \le 24$이면 $2^{|\operatorname{word}(i)|} \le i$에서 $|\operatorname{word}(i)| \le 4$이므로, $i$번 기계는 모두 $M_{\mathrm{rej}}$입니다.

$H(0) \ge 1$이므로 $\varepsilon$의 꼬리는 길이가 $0^{H(0)} = 0$이고, 단어 $0$이 $K$에 속합니다. 거부하는 기계는 $u = 0$에서 틀리고, 이것은 $2^{q(1)} = 4 \le n$이고 $3^i \le n$일 때 드러납니다. $\varepsilon$은 $K$에 속하지 않으므로 $u = \varepsilon$에서는 틀리지 않습니다. 그러므로 $n \le 3$이면 $H(n) = 1$이고, $4 \le n < 3^{24}$이면 $H(n)$은 $3^i > n$인 가장 작은 $i$입니다.

| $n$ | $0$–$3$ | $4$–$8$ | $9$–$26$ | $27$–$80$ | $81$–$242$ |
|---|---|---|---|---|---|
| $H(n)$ | $1$ | $2$ | $3$ | $4$ | $5$ |

길이가 $2$인 $v$에는 길이 $2^{H(2)} = 2$인 꼬리가, 길이가 $4$인 $v$에는 길이 $4^{H(4)} = 16$인 꼬리가 달립니다. 표만 보면 $H$가 끝없이 커질 것 같습니다. 그런데 $S = \{0, 1\}^*$이면 $K$는 증명의 (3)에 나오는 $W$와 같아서 $\mathsf{P}$에 속하고, (4)의 (i)에 의해 $H$는 유계입니다. $K$를 푸는 기계의 번호가 아주 커서, 작은 $n$에서는 보이지 않을 뿐입니다.
:::

:::counterexample[지수를 하나로 정해 두면]
$c \ge 1$을 정하고 $K_c = \{v 0 1^{|v|^c} : v \in S\}$로 둡시다. $S$에 꼬리를 다는 함수는 $S$를 $K_c$로 다항 시간에 환원합니다. 거꾸로 $S \ne \{0, 1\}^*$이면, 꼬리의 길이가 맞는 $w$에서는 꼬리를 떼고 다른 $w$에서는 $S$에 없는 단어를 내놓는 함수가 $K_c$를 $S$로 환원합니다. 그래서 $S$가 NP 완전이면 $K_c$도 NP 완전입니다. [[np-complete-language|NP 완전 언어]]의 (5)의 (ii)에 의해 이런 $S$는 $\{0, 1\}^*$이 아닙니다. 지수를 정해 두면 사이로 내려가지 못합니다.
:::

:::counterexample[꼬리가 너무 길면]
$K' = \{v 0 1^{2^{q(|v|)}} : v \in S\}$로 두면 $S$가 무엇이든 $K' \in \mathsf{P}$입니다. $w = v 0 1^k$이 주어지면 $k = 2^{q(|v|)}$인지는 $\min(2^{q(|v|)}, |w|) = k$로 알아봅니다. $k = 2^{q(|v|)}$이면 길이가 $q(|v|)$인 단어는 $j < k$인 $\operatorname{bin}_{q(|v|)}(j)$뿐이므로, $R(v, \operatorname{bin}_{q(|v|)}(j))$인 $j < k$가 있는지를 보면 됩니다. [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (4)의 (i)에 의해 이것은 다항 시간에 됩니다. 꼬리가 증명서를 모두 해 볼 시간을 벌어 준 것입니다. $S \notin \mathsf{P}$이면 $S$에서 $K'$으로 가는 환원은 없지만, $K'$이 $\mathsf{P}$ 밖에 있지도 않습니다.
:::

## 역사와 맥락

바라크의 교재는 이 정리를 리처드 래드너가 1975년에 증명했다고 적고 있습니다. 같은 책은 자연스럽게 나오는 문제 가운데 이런 언어의 후보가 놀랄 만큼 적다고 하며, 예/아니오로 답하는 꼴로 바꾼 소인수분해를 후보의 하나로 듭니다. 후보라는 말은 $\mathsf{P}$에 속하는지도, NP 완전인지도 알려지지 않았다는 뜻입니다. 위에서 만든 $K$는 $\mathsf{P} \ne \mathsf{NP}$라는 가정만으로 사이에 있다는 것이 증명되지만, 증명을 위해 지어낸 언어입니다.

## 확인 질문

:::check[P ≠ NP 이면 사이에 있는 언어 아래에 또 다른 언어가 있을까요?]
있습니다. (7)의 언어 $K$는 $\mathsf{NP}$에 속하고 $\mathsf{P}$에 속하지 않으므로 (6)을 $L = K$에 다시 쓸 수 있습니다. 그러면 $\mathsf{P}$에 속하지 않는 $K_2 \le_{\mathrm{p}} K$가 나오고, $K$는 $K_2$로 환원되지 않습니다. 이 일은 몇 번이든 되풀이할 수 있으므로, 어려움의 단계는 셋으로 끝나지 않습니다.
:::

:::check[번호 i 의 기계에 (|u| + 2)^i 걸음 대신 |u|^i 걸음을 주면 무엇이 잘못될까요?]
$i \ge 1$이면 $u = \varepsilon$에 주는 걸음 수가 $0^i = 0$이 됩니다. 시계가 달린 보편 함수의 (4)에 의해 $\operatorname{clock}(w, \varepsilon, \varepsilon) = \varepsilon$이므로, 어떤 기계도 $\varepsilon$에서 옳은 답을 내지 못합니다. $n \ge 2^{q(0)}$이면 맞는 번호가 하나도 없어 $H(n) = n$이 됩니다. $K \in \mathsf{P}$이면 $H$가 유계라는 (4)의 (i)이 깨집니다. $S = \emptyset$이 그런 예입니다.
:::
