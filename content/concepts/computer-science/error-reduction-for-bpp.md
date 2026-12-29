---
title: 오류 확률 줄이기
title_en: Error Reduction for RP and BPP
aliases: [확률 증폭, 다수결, 오류 줄이기, error reduction, probability amplification, success amplification, majority vote]
kind: theorem
field: computer-science
msc: ["68Q15", "68W20"]
level: undergrad
summary: 무작위 판정을 새 동전으로 되풀이하면 틀릴 확률이 되풀이한 횟수에 대해 지수적으로 줄어든다. 한쪽에서만 틀리는 판정은 한 번이라도 맞는지를 보고, 양쪽에서 틀리는 판정은 다수결로 정한다. 되풀이한 횟수와 동전 단어의 길이와 오류의 관계를 식으로 적고, RP 와 BPP 의 정의에 쓴 상수를 바꾸어도 같은 모임임을 증명한다.
requires: [randomized-polynomial-time, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, bounded-recursion-on-notation, time-and-space-of-a-turing-machine, counting-by-fibres, disjoint-union-count, number-of-functions, power-of-a-real-number, bernoulli-inequality, archimedean-property, prime-number, well-ordering-principle, order-properties-of-reals]
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/BPP/Amplification.lean:104 (BoundedErrorAt.repeatMajority), 159 (SolvesWithBoundedError.repeatMajority), 198 (mem_BPP_iff_forall_decidesWithErrorExponent); Complexity/Computability/Complexity/Classes/RP.lean:217 (SolvesWithOneSidedError.repeatAny), 304 (mem_RP_iff_forall_decidesWithOneSidedErrorExponent); Complexity/Computability/Complexity/Classes/RepeatedTrials.lean:92 (repeatMajority), 125 (repeatAny); Complexity/Foundations/Combinatorics/MajorityVote.lean:66 (card_filter_card_filter_le_le), 98 (two_pow_mul_eight_pow_lt)"
    checked: original
    note: "오류 1/3 에서 시작해 12q(n)번의 다수결로 오류를 1/2^{q(n)} 이하로 줄인다. 이 항목의 (5)에서 K = 6s 로 두는 것과 2 · 8^6 < 9^6 을 쓰는 것이 같다. 이 항목은 되풀이의 횟수를 K(n) 으로 두고, 오류 ε 을 남긴 식을 먼저 증명한다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:32870–32899 (Amplification for two-sided error), 32901–32909 (한쪽 오류), 32911–32949 (오류 1/3 에서 0.01 이하로), 33201–33209 (주의)"
    checked: original
    note: "2k 번의 다수결의 오류가 (4ε(1−ε))^k 이하라는 어림과, 틀린 자리의 집합마다 확률을 어림하고 그 개수를 2^{2k} 로 어림하는 증명이 (4)와 같다. RP 에서 t 번 되풀이하면 놓칠 확률이 1/2^t 이하라는 설명이 있다. 예시 '오류 3분의 1 에서 시작한 다수결'의 K = 40 인 줄의 어림 (8/9)^40 은 32911 줄의 예의 값과 같다. 반례 '양쪽 오류에 한 번이라도 규칙을 쓰면'은 33201–33209 줄의 주의와 같은 내용이다."
  - ref: barak-introduction-tcs
    loc: "lec_17_model_rand.md:200 (#amplificationthm); lec_16_randomized_alg.md:127–133 (한쪽 오류의 되풀이), 173–180 (양쪽 오류), 184 (#amplifyalg)"
    checked: original
    note: "여러 번 되풀이한 다수결의 오류를 체르노프 부등식으로 어림한다. 맞힐 확률이 1/2 + 1/p(n) 이상(p 는 다항식)이기만 해도 된다는 더 일반적인 진술이고, 이 항목의 (6)은 오류의 상한이 상수인 경우만 다룬다. 이 항목은 체르노프 부등식을 쓰지 않고 개수를 직접 센다. 반례 '양쪽 오류에 한 번이라도 규칙을 쓰면'은 lec_16 의 178 줄과 같은 내용이다. 확인 질문 '문턱이 1/100 과 0 인 판정을 (6)의 (i)로 바꾸려면 몇 번 되풀이하면 될까요?'는 성공할 확률이 1/k 이면 k 번쯤 되풀이해 실패할 확률을 1/2 이하로 만드는 lec_16 의 129–133 줄의 셈과 같은 발상이다."
proof: full
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\Pr_{|r| = m}$, 동전 단어와 그 길이, $(\alpha, \beta)$-판정, $\mathsf{RP}$, $\mathsf{BPP}$는 [[randomized-polynomial-time|RP 와 BPP]]의 것이고, $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 실수의 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고 $0^0 = 1$이다.

$A$는 입력 알파벳, $R \subseteq A^* \times \{0, 1\}^*$은 $\mathsf{P}$에 속하는 관계, $C$, $d$는 수이고 $p(n) = Cn^d + C$라 하자. $K$는 수에서 수로 가는 함수이고, $x \in A^*$에서 값이 $1^{K(|x|)}$인 함수가 $\mathsf{FP}$의 원소라 하자. 상수함수와, 수 $C'$, $d'$으로 된 $K(n) = C'n^{d'} + C'$은 이 조건을 만족한다. $x \in A^*$에 대하여
$$
q(x) = \Pr_{|r| = p(|x|)}[R(x, r)]
$$
로 쓴다.

**토막과 되풀이.** 수 $k$, $m$에 대하여 길이가 $km$인 $r \in \{0, 1\}^*$은 $r = r_1 r_2 \cdots r_k$, $|r_1| = \cdots = |r_k| = m$으로 하나로 나누어진다. $r_i$를 $r$의 길이 $m$인 $i$번째 **토막**이라 한다. 두 관계 $R^{\vee}_K$, $R^{\mathrm{maj}}_K \subseteq A^* \times \{0, 1\}^*$을 다음으로 정한다. $n = |x|$이다.

- $R^{\vee}_K(x, r)$는 $|r| = K(n) \cdot p(n)$이고, $r$의 길이 $p(n)$인 토막 $K(n)$개 가운데 $R(x, r_i)$인 $r_i$가 있다는 것이다.
- $R^{\mathrm{maj}}_K(x, r)$는 $|r| = 2K(n) \cdot p(n)$이고, $r$의 길이 $p(n)$인 토막 $2K(n)$개 가운데 $R(x, r_i)$인 $i$가 $K(n)$개보다 많다는 것이다.

다음이 성립한다.

1. (토막의 개수) $k$, $m$이 수이고 $S \subseteq \{0, 1\}^m$, $I \subseteq \{1, \dots, k\}$라 하자. 길이 $km$인 $r$로서 $1 \le i \le k$인 모든 $i$에서 "$r_i \in S$인 것은 정확히 $i \in I$일 때이다"인 것은 정확히
   $$
   |S|^{|I|} \, (2^m - |S|)^{k - |I|}
   $$
   개이다.
2. (다항 시간) $R^{\vee}_K$와 $R^{\mathrm{maj}}_K$는 $\mathsf{P}$에 속한다. $K$가 상수함수이면 두 관계의 동전 단어의 길이는 $Kp(n) = KCn^d + KC$와 $2Kp(n) = 2KCn^d + 2KC$로, 다시 $(\alpha, \beta)$-판정의 정의에 나오는 꼴이다.
3. (한 번이라도) 모든 $x \in A^*$, $n = |x|$에서
   $$
   \begin{aligned}
   &\Pr_{|r| = K(n)p(n)}[R^{\vee}_K(x, r)] \\
   &\quad = 1 - (1 - q(x))^{K(n)}
   \end{aligned}
   $$
   이다. $q(x) = 0$이면 이 수는 $0$이고, $q(x) \ge \frac{1}{2}$이면 $1 - (\frac{1}{2})^{K(n)}$ 이상이다.
4. (다수결) $0 \le \varepsilon \le \frac{1}{2}$이고 $x \in A^*$, $n = |x|$이며
   $$
   M = \Pr_{|r| = 2K(n)p(n)}[R^{\mathrm{maj}}_K(x, r)]
   $$
   이라 하자. $q(x) \ge 1 - \varepsilon$이면
   $$
   M \ge 1 - (4\varepsilon(1 - \varepsilon))^{K(n)}
   $$
   이고, $q(x) \le \varepsilon$이면
   $$
   M \le (4\varepsilon(1 - \varepsilon))^{K(n)}
   $$
   이다. $\varepsilon = \frac{1}{3}$이면 $4\varepsilon(1 - \varepsilon) = \frac{8}{9}$이다.
5. (지수로 작은 오류) $L \subseteq A^*$이고 $C'$, $d'$은 수, $s(n) = C'n^{d'} + C'$이라 하자.
   - (i) $L \in \mathsf{RP}$이면, $\mathsf{P}$에 속하는 $R'$과 수 $C'', d'' \ge 1$이 있어 $p'(n) = C''n^{d''} + C''$이라 할 때 모든 $x \in A^*$에서 다음이 성립한다. $x \in L$이면 $\Pr_{|r| = p'(|x|)}[R'(x, r)] \ge 1 - (\frac{1}{2})^{s(|x|)}$이고, $x \notin L$이면 이 확률은 $0$이다.
   - (ii) $L \in \mathsf{BPP}$이면, $\mathsf{P}$에 속하는 $R'$과 수 $C'', d'' \ge 1$이 있어 $p'(n) = C''n^{d''} + C''$이라 할 때 모든 $x \in A^*$에서 다음이 성립한다. $x \in L$이면 $\Pr_{|r| = p'(|x|)}[R'(x, r)] \ge 1 - (\frac{1}{2})^{s(|x|)}$이고, $x \notin L$이면 이 확률은 $(\frac{1}{2})^{s(|x|)}$ 이하이다.
   - (iii) 거꾸로 $C' \ge 1$이고 (i)의 $R'$, $C''$, $d''$이 있으면 $L \in \mathsf{RP}$이고, $C' \ge 2$이고 (ii)의 $R'$, $C''$, $d''$이 있으면 $L \in \mathsf{BPP}$이다.
6. (문턱을 바꾸어도 같다) $L \subseteq A^*$라 하자.
   - (i) $0 < \alpha \le 1$이고 $A$ 위의 언어 $L$의 $(\alpha, 0)$-판정이 있으면 $L \in \mathsf{RP}$이다.
   - (ii) $0 \le \varepsilon < \frac{1}{2}$이고 $A$ 위의 언어 $L$의 $(1 - \varepsilon, \varepsilon)$-판정이 있으면 $L \in \mathsf{BPP}$이다.
:::

:::english
$\Pr_{|r| = m}$, random strings and their length, $(\alpha, \beta)$-deciders, $\mathsf{RP}$ and $\mathsf{BPP}$ are as in "the classes RP and BPP"; $\mathsf{FP}$ and $\mathsf{P}$ as in "polynomial-time function"; numbers and input alphabets as in "time and space of a Turing machine". $0^0 = 1$.

Let $A$ be an input alphabet, $R \subseteq A^* \times \{0, 1\}^*$ a relation in $\mathsf{P}$, $C$, $d$ numbers and $p(n) = Cn^d + C$. Let $K$ be a function from numbers to numbers such that the function with value $1^{K(|x|)}$ at $x \in A^*$ is in $\mathsf{FP}$. Constant functions and $K(n) = C'n^{d'} + C'$ with numbers $C'$, $d'$ satisfy this. For $x \in A^*$ write
$$
q(x) = \Pr_{|r| = p(|x|)}[R(x, r)].
$$

**Blocks and repetition.** For numbers $k$, $m$, a word $r \in \{0, 1\}^*$ of length $km$ splits uniquely as $r = r_1 r_2 \cdots r_k$ with $|r_1| = \cdots = |r_k| = m$; $r_i$ is the $i$-th **block** of length $m$ of $r$. Define $R^{\vee}_K$, $R^{\mathrm{maj}}_K \subseteq A^* \times \{0, 1\}^*$ as follows, with $n = |x|$.

- $R^{\vee}_K(x, r)$ holds if $|r| = K(n) \cdot p(n)$ and $R(x, r_i)$ for at least one of the $K(n)$ blocks of length $p(n)$ of $r$.
- $R^{\mathrm{maj}}_K(x, r)$ holds if $|r| = 2K(n) \cdot p(n)$ and $R(x, r_i)$ for more than $K(n)$ of the $2K(n)$ blocks of length $p(n)$ of $r$.

The following hold.

1. (Counting blocks) Let $k$, $m$ be numbers, $S \subseteq \{0, 1\}^m$ and $I \subseteq \{1, \dots, k\}$. The number of words $r$ of length $km$ such that, for all $1 \le i \le k$, $r_i \in S$ if and only if $i \in I$, is
   $$
   |S|^{|I|} \, (2^m - |S|)^{k - |I|}.
   $$
2. (Polynomial time) $R^{\vee}_K$ and $R^{\mathrm{maj}}_K$ are in $\mathsf{P}$. If $K$ is a constant function, the lengths of their random strings, $Kp(n) = KCn^d + KC$ and $2Kp(n) = 2KCn^d + 2KC$, are again of the form used in the definition of an $(\alpha, \beta)$-decider.
3. (At least once) For all $x \in A^*$ with $n = |x|$,
   $$
   \begin{aligned}
   &\Pr_{|r| = K(n)p(n)}[R^{\vee}_K(x, r)] \\
   &\quad = 1 - (1 - q(x))^{K(n)}.
   \end{aligned}
   $$
   This is $0$ if $q(x) = 0$, and at least $1 - (\frac{1}{2})^{K(n)}$ if $q(x) \ge \frac{1}{2}$.
4. (Majority) Let $0 \le \varepsilon \le \frac{1}{2}$, $x \in A^*$, $n = |x|$ and
   $$
   M = \Pr_{|r| = 2K(n)p(n)}[R^{\mathrm{maj}}_K(x, r)].
   $$
   If $q(x) \ge 1 - \varepsilon$, then
   $$
   M \ge 1 - (4\varepsilon(1 - \varepsilon))^{K(n)},
   $$
   and if $q(x) \le \varepsilon$, then
   $$
   M \le (4\varepsilon(1 - \varepsilon))^{K(n)}.
   $$
   For $\varepsilon = \frac{1}{3}$ we have $4\varepsilon(1 - \varepsilon) = \frac{8}{9}$.
5. (Exponentially small error) Let $L \subseteq A^*$, let $C'$, $d'$ be numbers and $s(n) = C'n^{d'} + C'$.
   - (i) If $L \in \mathsf{RP}$, there are $R'$ in $\mathsf{P}$ and numbers $C'', d'' \ge 1$ such that, with $p'(n) = C''n^{d''} + C''$, for all $x \in A^*$: $\Pr_{|r| = p'(|x|)}[R'(x, r)] \ge 1 - (\frac{1}{2})^{s(|x|)}$ if $x \in L$, and this probability is $0$ if $x \notin L$.
   - (ii) If $L \in \mathsf{BPP}$, there are $R'$ in $\mathsf{P}$ and numbers $C'', d'' \ge 1$ such that, with $p'(n) = C''n^{d''} + C''$, for all $x \in A^*$: $\Pr_{|r| = p'(|x|)}[R'(x, r)] \ge 1 - (\frac{1}{2})^{s(|x|)}$ if $x \in L$, and this probability is at most $(\frac{1}{2})^{s(|x|)}$ if $x \notin L$.
   - (iii) Conversely, if $C' \ge 1$ and there are $R'$, $C''$, $d''$ as in (i), then $L \in \mathsf{RP}$; if $C' \ge 2$ and there are $R'$, $C''$, $d''$ as in (ii), then $L \in \mathsf{BPP}$.
6. (Other thresholds give the same classes) Let $L \subseteq A^*$.
   - (i) If $0 < \alpha \le 1$ and there is an $(\alpha, 0)$-decider for the language $L$ over $A$, then $L \in \mathsf{RP}$.
   - (ii) If $0 \le \varepsilon < \frac{1}{2}$ and there is a $(1 - \varepsilon, \varepsilon)$-decider for the language $L$ over $A$, then $L \in \mathsf{BPP}$.
:::

## 직관

세 번에 한 번은 틀리는 친구에게 길을 묻는다고 합시다. 한 번만 물으면 불안하지만, 이런 친구 여러 명에게 따로 물어 많이 나온 답을 고르면 훨씬 믿을 만합니다. 틀린 답이 더 많이 나오려면 절반이나 되는 친구가 한꺼번에 틀려야 하기 때문입니다. 무작위 판정에서는 새 동전을 던질 때마다 새 친구가 생기는 셈입니다.

한쪽에서만 틀리는 판정에서는 더 간단합니다. $x \notin L$이면 $R(x, r)$가 결코 성립하지 않으므로, 한 번이라도 성립하면 답은 "예"입니다. 틀리는 것은 $x \in L$인데 모든 토막에서 $R$이 성립하지 않을 때뿐이고, 그 비율은 토막마다의 비율을 곱한 것입니다. 이것이 (3)입니다.

양쪽에서 틀리는 판정에서는 한 번 나온 "예"를 믿을 수 없으므로 다수결을 씁니다. (4)의 증명은 확률론의 큰 정리 없이 개수만 셉니다. 어느 자리에서 틀리는지를 먼저 정하면 그런 동전 단어의 비율은 곱으로 나옵니다. 틀린 자리가 절반 이상이면 이 곱은 $(\varepsilon(1 - \varepsilon))^K$ 이하이고, 틀린 자리를 고르는 방법은 많아야 $2^{2K} = 4^K$가지입니다. 그래서 $4\varepsilon(1 - \varepsilon)$의 $K$제곱이 나옵니다. 이 수는 $\varepsilon$이 $\frac{1}{2}$보다 작으면 $1$보다 작습니다.

되풀이의 횟수 $K$는 입력의 길이에 따라 달라져도 됩니다. 입력이 길수록 더 여러 번 되풀이하면 오류를 입력의 길이에 맞추어 줄일 수 있습니다. 비용은 동전 단어의 길이에 나타납니다. (3)에서는 $K(n)p(n)$, (4)에서는 $2K(n)p(n)$으로 늘어납니다.

(6)은 정의의 $\frac{1}{2}$, $\frac{1}{3}$, $\frac{2}{3}$이 특별한 수가 아니라는 말입니다. 한쪽 오류에서는 맞힐 확률이 $0$보다 크게 정해져 있기만 하면 되고, 양쪽 오류에서는 틀릴 확률이 $\frac{1}{2}$보다 작게 정해져 있기만 하면 됩니다. 여기서 $\alpha$와 $\varepsilon$은 입력에 따라 변하지 않는 수로 두었습니다.

## 증명

:::idea
동전 단어를 토막으로 나누면, 토막마다 조건을 정한 동전 단어의 개수는 곱으로 셀 수 있다. (3)은 모든 토막이 조건을 어기는 경우를 세고, (4)는 틀린 토막의 집합마다 센 뒤 그런 집합의 개수로 어림한다. (5)는 횟수 $K$를 알맞게 고르고 동전 단어의 길이를 다항식의 꼴로 맞춘 것이다.
:::

:::hint
길이 $2K$인 답의 열에서 틀린 자리의 집합 $J$를 정해 보라. $|J| \ge K$일 때 $\varepsilon^{|J|}(1 - \varepsilon)^{2K - |J|}$은 $(\varepsilon(1 - \varepsilon))^K$보다 클 수 있는가?
:::

:::hint
집합 $J$는 모두 몇 개인가? 정확히 세지 않고 $\{1, \dots, 2K\}$의 부분집합 전체의 개수로 어림해도 충분하다.
:::

:::proof
[[randomized-polynomial-time|RP 와 BPP]]의 번호는 "RB", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", 실수의 거듭제곱의 번호는 "PW"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로, 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 다룬다. 합성과 논리 연산은 CL (1), (2), (4)에 의한다. $K$에 대한 조건을 상수함수와 $C'n^{d'} + C'$이 만족한다는 것은 PF (6)의 (i)과 BF (2)의 (iv)이다.

**(1)** $r$에 $(r_1, \dots, r_k)$를 대응시키는 함수는 $\{0, 1\}^{km}$에서 $\{0, 1\}^m$의 원소의 길이 $k$인 열 전체로 가는 전단사이다. $i \in I$이면 $A_i = S$, $i \notin I$이면 $A_i = \{0, 1\}^m - S$로 두면 세려는 것은 모든 $i$에서 $r_i \in A_i$인 열이다. [[number-of-functions|함수의 개수]]의 (4)에 의해 그 개수는 $|A_1| \cdots |A_k|$이고($k = 0$이면 $1$), $|A_i|$는 $i \in I$이면 $|S|$, 아니면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $2^m - |S|$이다. 같은 수끼리 모으면 진술의 식이다.

앞으로 $m = p(|x|)$, $S = \{s \in \{0, 1\}^m : R(x, s)\}$로 쓴다. $|S| = q(x) 2^m$이므로, (1)의 개수를 $2^{km}$으로 나누면 "$R(x, r_i)$인 $i$ 전체의 집합이 $I$이다"의 확률은
$$
q(x)^{|I|}(1 - q(x))^{k - |I|}
$$
이다. 이것을 (†)로 부른다.

**(2)** $x$에서 값이 $1^{p(|x|)}$, $1^{K(|x|)p(|x|)}$, $1^{2K(|x|)p(|x|)}$인 함수는 가정과 BF (2)의 (i), (ii), (iv)에 의해 $\mathsf{FP}$의 원소이다. 토막에 $0$부터 번호를 붙이면 $i + 1$번째 토막은
$$
\operatorname{take}(\operatorname{drop}(r, 1^{i \cdot p(|x|)}), 1^{p(|x|)})
$$
이므로, BF (2)의 (ii)와 BF (3)의 (i)에 의해 $(1^i, x, r)$의 $\mathsf{FP}$의 원소인 함수의 값이다. 이 토막에서 $R$이 성립한다는 관계를 $Q(1^i, x, r)$라 하면 $Q \in \mathsf{P}$이다. $R^{\vee}_K(x, r)$는 "$|r| = K(|x|)p(|x|)$이고 $Q(1^i, x, r)$인 $i < K(|x|)$가 있다"이므로 BF (4)의 (i)과 LO (4)의 (i)에 의해 $\mathsf{P}$에 속한다. $R^{\mathrm{maj}}_K$는 LO (4)의 (i)로 $Q(1^i, x, r)$인 $i < 2K(|x|)$의 개수를 $1$의 줄로 얻어 BF (4)의 (i)로 $1^{K(|x|)}$과 길이를 견주면 된다.

**(3)** $k = K(n)$으로 두자. $R^{\vee}_K(x, r)$가 성립하지 않는 것은 $R(x, r_i)$인 $i$의 집합이 $\emptyset$이라는 것이므로 (†)에 의해 그 확률은 $(1 - q(x))^k$이다. $q(x) = 0$이면 PW (2)의 (iv)에 의해 이 수는 $1$이다. $q(x) \ge \frac{1}{2}$이면 $0 \le 1 - q(x) \le \frac{1}{2}$이므로 PW (6)의 (ii)에 의해 $(1 - q(x))^k \le (\frac{1}{2})^k$이다.

**(4)** $k = 2K$, $K = K(n)$이라 하자. 먼저 수 $u$가 $0 \le u \le \varepsilon$이고 정수 $j$가 $K \le j \le 2K$이면
$$
u^j (1 - u)^{2K - j} \le (\varepsilon(1 - \varepsilon))^K
$$
임을 보이자. 이것을 (‡)로 부른다. $u \le \frac{1}{2} \le 1 - u$이므로 PW (6)의 (ii)에 의해 $u^{j - K} \le (1 - u)^{j - K}$이고, PW (2)에 의해
$$
\begin{aligned}
&u^j(1 - u)^{2K - j} \\
&\quad = u^K u^{j - K}(1 - u)^{2K - j} \\
&\quad \le u^K (1 - u)^{j - K}(1 - u)^{2K - j} \\
&\quad = (u(1 - u))^K
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&\varepsilon(1 - \varepsilon) - u(1 - u) \\
&\quad = (\varepsilon - u)(1 - \varepsilon - u) \ge 0
\end{aligned}
$$
이다. $\varepsilon + u \le 2\varepsilon \le 1$이기 때문이다. 따라서 (‡)가 성립한다.

$q(x) \ge 1 - \varepsilon$이라 하고 $u = 1 - q(x)$로 두자. $R^{\mathrm{maj}}_K(x, r)$가 성립하지 않는 것은 $R(x, r_i)$가 아닌 $i$ 전체의 집합 $J$의 원소가 $K$개 이상이라는 것이다. $J$를 정하면 (†)에 의해 그런 $r$의 비율은 $u^{|J|}(1 - u)^{2K - |J|}$이고, $|J| \ge K$이면 (‡)에 의해 $(\varepsilon(1 - \varepsilon))^K$ 이하이다. $J$는 $\{1, \dots, 2K\}$의 부분집합이므로 함수의 개수의 (5)의 (ii)에 의해 많아야 $2^{2K} = 4^K$개이고, $J$가 다르면 $r$도 다르므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (4)에 의해 개수를 더하면
$$
\begin{aligned}
1 - M &\le 4^K (\varepsilon(1 - \varepsilon))^K \\
&= (4\varepsilon(1 - \varepsilon))^K
\end{aligned}
$$
이다.

$q(x) \le \varepsilon$이라 하고 $u = q(x)$로 두자. $R^{\mathrm{maj}}_K(x, r)$이면 $R(x, r_i)$인 $i$ 전체의 집합 $J$의 원소가 $K$개보다 많다. 같은 방법으로 $M \le (4\varepsilon(1 - \varepsilon))^K$이다. $4 \cdot \frac{1}{3} \cdot \frac{2}{3} = \frac{8}{9}$이다.

**(5)** (i) RB (2)에 의해 $A$ 위의 언어 $L$의 $(\frac{1}{2}, 0)$-판정 $(R, C, d)$가 있다. $K = s$로 두고 $S = R^{\vee}_K$, $\lambda(x) = 1^{K(|x|)p(|x|)}$이라 하자. (2)에 의해 $S \in \mathsf{P}$이고 $\lambda \in \mathsf{FP}$이다. RB (1)로 $R'$, $C''$, $d''$을 얻으면 $\Pr_{|r| = p'(|x|)}[R'(x, r)]$은 (3)의 확률과 같다.

(ii) $A$ 위의 언어 $L$의 $(\frac{2}{3}, \frac{1}{3})$-판정 $(R, C, d)$에 대하여 $K(n) = 6s(n) = 6C'n^{d'} + 6C'$으로 두고 $S = R^{\mathrm{maj}}_K$, $\lambda(x) = 1^{2K(|x|)p(|x|)}$으로 같은 일을 한다. (4)를 $\varepsilon = \frac{1}{3}$로 쓰면 오류는 $(\frac{8}{9})^{6s(|x|)}$ 이하이다. $2 \cdot 8^6 = 524288 < 531441 = 9^6$이므로 $(\frac{8}{9})^6 \le \frac{1}{2}$이고, PW (2)의 (ii)와 PW (6)의 (ii)에 의해 $(\frac{8}{9})^{6s(|x|)} \le (\frac{1}{2})^{s(|x|)}$이다.

(iii) $s(n) \ge C'$이다. $C' \ge 1$이면 $1 - (\frac{1}{2})^{s(n)} \ge \frac{1}{2}$이므로 $(R', C'', d'')$은 $(\frac{1}{2}, 0)$-판정이다. $C' \ge 2$이면 $(\frac{1}{2})^{s(n)} \le \frac{1}{4} \le \frac{1}{3}$이므로 $(R', C'', d'')$은 $(\frac{2}{3}, \frac{1}{3})$-판정이다.

**(6)** 먼저 $0 \le c < 1$이고 $\eta > 0$이면 $c^K \le \eta$인 자연수 $K$가 있음을 보이자. $v = 1 - c > 0$으로 두면 $c(1 + v) = (1 - v)(1 + v) = 1 - v^2 \le 1$이므로 PW (2)의 (iii)과 PW (6)의 (ii)에 의해 $c^K(1 + v)^K \le 1$이다. [[bernoulli-inequality|베르누이 부등식]]에 의해 $(1 + v)^K \ge 1 + Kv$이므로 $c^K (1 + Kv) \le 1$이다. [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $Kv\eta > 1$인 자연수 $K$가 있고, 이 $K$에서 $c^K \le \frac{1}{1 + Kv} < \frac{1}{Kv} < \eta$이다.

(i) $(R, C, d)$가 $(\alpha, 0)$-판정이라 하자. $c = 1 - \alpha$, $\eta = \frac{1}{2}$로 $K$를 정해 상수함수로 본다. (3)에 의해 $R^{\vee}_K(x, r)$의 확률은 $x \in L$이면 $1 - (1 - q(x))^K \ge 1 - (1 - \alpha)^K \ge \frac{1}{2}$이고 $x \notin L$이면 $0$이다. 동전 단어의 길이는 $Kp(n) = KCn^d + KC$이므로 $(R^{\vee}_K, KC, d)$는 $(\frac{1}{2}, 0)$-판정이다.

(ii) $(R, C, d)$가 $(1 - \varepsilon, \varepsilon)$-판정이라 하자. $c = 4\varepsilon(1 - \varepsilon) = 1 - (1 - 2\varepsilon)^2$은 $0 \le c < 1$을 만족한다. $\eta = \frac{1}{3}$로 $K$를 정하면 (4)에 의해 $(R^{\mathrm{maj}}_K, 2KC, d)$는 $(\frac{2}{3}, \frac{1}{3})$-판정이다.
:::

## 예시와 반례

:::example[오류 3분의 1 에서 시작한 다수결]
$q(x) = \frac{2}{3}$이고 $x \in L$이라 합시다. $2K$번의 다수결이 틀릴 확률을 정확히 계산한 값과 (4)의 어림은 다음과 같습니다(소수 넷째 자리까지).

| $K$ | 틀릴 확률 | $(\frac{8}{9})^K$ |
|---|---|---|
| $1$ | $0.5556$ | $0.8889$ |
| $2$ | $0.4074$ | $0.7901$ |
| $5$ | $0.2131$ | $0.5549$ |
| $10$ | $0.0919$ | $0.3079$ |
| $40$ | $0.0015$ | $0.0090$ |

$K = 1$이면 두 번이 모두 맞아야 $K$개보다 많아지므로, 한 번만 할 때의 $\frac{1}{3}$보다 오히려 나쁩니다. 어림은 실제 값보다 크지만 둘 다 $K$가 커지면 빠르게 작아집니다.
:::

:::example[놓칠 확률을 1000분의 1 아래로]
$(\frac{1}{2}, 0)$-판정에서 $K = 10$이면 $x \in L$을 놓칠 확률은 (3)에 의해 $(\frac{1}{2})^{10} = \frac{1}{1024}$ 이하입니다. 동전 단어의 길이는 $10$배가 됩니다. $K(n) = n + 1$로 두면 놓칠 확률은 $(\frac{1}{2})^{n+1}$ 이하이고 동전 단어의 길이는 $(n + 1)p(n)$입니다.
:::

:::counterexample[같은 동전을 다시 쓰면]
토막마다 새 동전을 쓰지 않고 한 토막 $s$를 되풀이해 $r = ss \cdots s$로 두면, 모든 토막의 답이 같습니다. 한 번이라도 맞는지를 보든 다수결을 하든($K \ge 1$) 결과는 $R(x, s)$ 그대로이고 확률도 $q(x)$ 그대로입니다. 오류가 줄어드는 것은 되풀이해서가 아니라 새 동전을 쓰기 때문입니다.
:::

:::counterexample[양쪽 오류에 한 번이라도 규칙을 쓰면]
$(\frac{2}{3}, \frac{1}{3})$-판정에서 $x \notin L$이고 $q(x) = \frac{1}{3}$이라 합시다. $R^{\vee}_K$를 $K = 10$으로 쓰면 틀릴 확률이 $1 - (\frac{2}{3})^{10}$으로 약 $0.983$입니다. 틀린 "예"가 한 번만 나와도 "예"라고 답하기 때문입니다. 그래서 $\mathsf{BPP}$에서는 다수결이 필요합니다.
:::

:::counterexample[오류가 정확히 2분의 1 이면]
$\varepsilon = \frac{1}{2}$이면 $4\varepsilon(1 - \varepsilon) = 1$이어서 (4)의 두 부등식은 $M \ge 0$과 $M \le 1$이 되고 아무것도 말해 주지 않습니다. 실제로 $q(x) = \frac{1}{2}$이면 "예"와 "아니오"가 대등하므로 몇 번을 물어도 어느 쪽인지 알 수 없습니다. (6)의 (ii)에서 $\varepsilon < \frac{1}{2}$을 요구하는 까닭입니다.
:::

## 확인 질문

:::check[되풀이의 횟수로 K(n) = 2ⁿ 을 쓸 수 있을까요?]
$A = \{1\}$이면 쓸 수 없습니다. $1^n$에서 값이 $1^{2^n}$인 함수가 $\mathsf{FP}$의 원소여야 하는데, [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 (5)가 바로 이 함수가 $\mathsf{FP}$의 원소가 아니라는 말입니다. 다항 시간 함수의 출력은 길이가 다항 상한 이하이므로, 되풀이의 횟수도 다항식보다 빨리 커질 수 없습니다.
:::

:::check[문턱이 1/100 과 0 인 판정을 (6)의 (i)로 바꾸려면 몇 번 되풀이하면 될까요?]
$(1 - \frac{1}{100})^K \le \frac{1}{2}$이면 됩니다. 베르누이 부등식으로 얻는 어림은 $c^K \le \frac{1}{1 + K/100}$이므로 $K = 100$이면 충분합니다. 동전 단어의 길이는 $100$배가 됩니다. 실제로는 $K = 69$이면 됩니다.
:::
