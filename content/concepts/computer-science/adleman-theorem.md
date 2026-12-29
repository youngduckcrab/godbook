---
title: "애들먼의 정리: BPP ⊆ P/poly"
title_en: "Adleman's Theorem: BPP ⊆ P/poly"
aliases: [애들먼 정리, 동전 단어 고정하기, 비균일 계산과 무작위, Adleman's theorem, "BPP is in P/poly", hardwiring random bits, non-uniform derandomization]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q06"]
level: undergrad
summary: 무작위 판정의 오류를 입력의 개수보다도 작게 줄이면, 길이가 같은 모든 입력에서 한꺼번에 맞는 동전 단어가 있다. 그런 동전 단어를 길이마다 하나씩 조언으로 쓰면, BPP 에 속하는 0 과 1 의 언어가 모두 P/poly 에 속한다는 것이 나온다. 이 증명은 조언이 있다는 것만 보이고 조언을 빨리 찾는 방법은 주지 않는다.
requires: [randomized-polynomial-time, error-reduction-for-bpp, polynomial-size-circuits, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-binary-arithmetic, polynomial-time-reduction, np-complete-language, time-and-space-of-a-turing-machine, formal-language, uniform-distribution, properties-of-probability, sum-over-a-finite-set, power-of-a-real-number, order-properties-of-reals, well-ordering-principle]
sources:
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:33145–33165 (Adleman), 33167–33172 (합의 어림에 대한 설명), 33274–33279 (Find the bug)"
    checked: original
    note: "오류를 줄인 뒤 틀리는 동전 단어를 입력마다 모아 합의 어림을 쓰고, 모든 입력에서 맞는 동전 단어를 회로에 박아 넣는다. 이 항목의 증명도 같은 길이다. 출처는 오류를 1/2^n 보다 작게 하고, 이 항목은 맞는 동전 단어가 절반 이상이 되게 줄인 뒤 회로를 직접 만드는 대신 조언의 꼴로 마친다. 반례 '오류가 4분의 1 이면 모자랄 수 있다'는 연습문제 Find the bug 와 같은 물음, 곧 오류를 줄이지 않으면 어디가 막히는지를 다룬다."
  - ref: barak-introduction-tcs
    loc: "lec_17_model_rand.md:314–352 (#rnandthm), 362–367 (Derandomization), 389–397 (#nodet)"
    checked: original
    note: "오류를 0.1/2^n 이하로 줄인 뒤 같은 어림으로 증명하고, 길이마다 다른 동전 단어를 쓰므로 BPP = P 인지에는 답이 되지 않는다고 설명한다. 반례 '오류가 4분의 1 이면 모자랄 수 있다'의 관계는 #nodet(원문에서 주석으로 가려 둔 보조정리)의, 입력의 앞부분이 동전 단어와 같을 때만 틀리는 알고리즘과 같은 발상이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Circuit/Boolean/PolynomialTime.lean:172 (BPP_subset_PPolyOn), 194 (RP_subset_PPolyOn), 215 (coRP_subset_PPolyOn); Complexity/Computability/Circuit/Boolean/BoundedError.lean:197 (PPoly.of_boundedError), 230 (PPoly.of_oneSidedError); Complexity/Computability/Circuit/Boolean/SeedFixing.lean:57 (Circuit.exists_seed_forall); Complexity/Foundations/Combinatorics/MajorityVote.lean:109 (exists_forall_lt_card_filter_mem)"
    checked: original
    note: "입력마다 틀리는 동전 단어의 비율이 1/2^n 보다 작으면 모든 입력에서 맞는 동전 단어가 있다는 것을 따로 진술한다. 이 항목의 (1)과 같은 어림이다. 한쪽 오류에는 동전 단어 n + 1 개를 묶어 쓴다. 확인 질문 '한쪽에서만 틀리는 판정이면 몇 번 되풀이하면 될까요?'의 횟수가 이것과 같다. 양쪽 오류에는 12(n + 1) 개를 묶어 다수결을 하며, 예시 '길이 10 에서 필요한 되풀이'의 132 번이 n = 10 일 때의 이 수이다."
proof: full
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
동전 단어, $\Pr_{|r| = m}$, $\mathsf{RP}$, $\mathsf{coRP}$, $\mathsf{BPP}$는 [[randomized-polynomial-time|RP 와 BPP]]의 것이고, $\mathsf{P/poly}$, 조언, 단어의 사전순은 [[polynomial-size-circuits|다항식 크기의 회로와 P/poly]]의 것이다. $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다. $0^0 = 1$이다.

$A$는 입력 알파벳, $L \subseteq A^*$, $R \subseteq A^* \times \{0, 1\}^*$이라 하자. 수 $n$에 대하여 길이가 $n$인 $A$ 위의 단어 전체의 집합을 $A^n$으로 쓴다.

**맞는 동전 단어.** $x \in A^*$, $r \in \{0, 1\}^*$이라 하자. "$x \in L$인 것은 정확히 $R(x, r)$일 때이다"가 성립하면 $r$가 $x$에서 **맞다**고 하고, 아니면 $x$에서 **틀리다**고 한다. 모든 $x \in A^n$에서 맞는 $r$를 **길이 $n$에서 모두 맞다**고 한다.

다음이 성립한다.

1. (합의 어림) $n$, $m$이 수이고 $\varepsilon \ge 0$이 실수이며, 모든 $x \in A^n$에서 $\Pr_{|r| = m}[r\text{가 } x\text{에서 틀리다}] \le \varepsilon$이라 하자. 그러면
   $$
   \begin{aligned}
   &\Pr_{|r| = m}[r\text{가 길이 } n\text{에서 모두 맞다}] \\
   &\quad \ge 1 - |A|^n \varepsilon
   \end{aligned}
   $$
   이다. 특히 $|A|^n \varepsilon < 1$이면 길이 $n$에서 모두 맞는 $r \in \{0, 1\}^m$이 있다.
2. (모두 맞는 동전 단어) $L \in \mathsf{BPP}$이면, $\mathsf{P}$에 속하는 $R \subseteq A^* \times \{0, 1\}^*$과 수 $C, d \ge 1$이 있어 $p(n) = Cn^d + C$라 할 때 모든 수 $n$에서
   $$
   \begin{aligned}
   &\Pr_{|r| = p(n)}[r\text{가 길이 } n\text{에서} \\
   &\qquad \text{모두 맞다}] \ge \frac{1}{2}
   \end{aligned}
   $$
   이다. 이때 길이 $n$에서 모두 맞는 $r \in \{0, 1\}^{p(n)}$ 가운데 사전순으로 가장 앞인 것을 $a_n$이라 하면, 모든 $x \in A^n$에서 $x \in L$인 것은 정확히 $R(x, a_n)$일 때이다.
3. (애들먼의 정리) $L \subseteq \{0, 1\}^*$이고 $L \in \mathsf{BPP}$이면 $L \in \mathsf{P/poly}$이다. 다른 알파벳에서는 다음과 같다. $L \subseteq A^*$이고 $L \in \mathsf{BPP}$이며, $\varphi : A^* \to \{0, 1\}^*$가 [[polynomial-time-reduction|다항 시간 환원]]의 (6)의 준동형이면 $\varphi(L) \in \mathsf{P/poly}$이다. $\mathsf{RP} \cup \mathsf{coRP} \subseteq \mathsf{BPP}$이므로 $\mathsf{RP}$와 $\mathsf{coRP}$의 언어에서도 같다.
4. (조언을 계산할 수 있으면) $R$, $p$가 (2)와 같다고 하자. $\mathsf{FP}$의 원소인 $f : \{1\}^* \to \{0, 1\}^*$가 있어 모든 수 $n$에서 $f(1^n)$이 길이 $n$에서 모두 맞으면 $L \in \mathsf{P}$이다.

(2)와 (3)은 길이마다 모두 맞는 동전 단어가 있다는 것만 말한다. $1^n$에서 그런 단어를 다항 시간에 얻는 방법은 이 증명에서 나오지 않는다. $\mathsf{BPP} = \mathsf{P}$인지는 알려지지 않았다.
:::

:::english
Random strings, $\Pr_{|r| = m}$, $\mathsf{RP}$, $\mathsf{coRP}$ and $\mathsf{BPP}$ are as in "the classes RP and BPP"; $\mathsf{P/poly}$, advice and the length-lexicographic order of words as in "polynomial-size circuits and P/poly"; $\mathsf{FP}$ and $\mathsf{P}$ as in "polynomial-time function"; numbers and input alphabets as in "time and space of a Turing machine"; words and languages as in "languages and operations on languages". $0^0 = 1$.

Let $A$ be an input alphabet, $L \subseteq A^*$ and $R \subseteq A^* \times \{0, 1\}^*$. For a number $n$ write $A^n$ for the set of all words over $A$ of length $n$.

**Correct random strings.** Let $x \in A^*$ and $r \in \{0, 1\}^*$. We say that $r$ is **correct** at $x$ if "$x \in L$ exactly when $R(x, r)$" holds, and **wrong** at $x$ otherwise. An $r$ that is correct at every $x \in A^n$ is called **correct for all inputs of length $n$**.

The following hold.

1. (Union bound) Let $n$, $m$ be numbers and $\varepsilon \ge 0$ a real number, and suppose that $\Pr_{|r| = m}[r \text{ is wrong at } x] \le \varepsilon$ for all $x \in A^n$. Then
   $$
   \begin{aligned}
   &\Pr_{|r| = m}[r \text{ is correct for all} \\
   &\qquad \text{inputs of length } n] \\
   &\quad \ge 1 - |A|^n \varepsilon.
   \end{aligned}
   $$
   In particular, if $|A|^n \varepsilon < 1$, there is $r \in \{0, 1\}^m$ correct for all inputs of length $n$.
2. (Strings correct for all inputs) If $L \in \mathsf{BPP}$, there are $R \subseteq A^* \times \{0, 1\}^*$ in $\mathsf{P}$ and numbers $C, d \ge 1$ such that, with $p(n) = Cn^d + C$, for every number $n$
   $$
   \begin{aligned}
   &\Pr_{|r| = p(n)}[r \text{ is correct for all} \\
   &\qquad \text{inputs of length } n] \ge \frac{1}{2}.
   \end{aligned}
   $$
   If $a_n$ is the first, in the length-lexicographic order, of the $r \in \{0, 1\}^{p(n)}$ correct for all inputs of length $n$, then for all $x \in A^n$ we have $x \in L$ exactly when $R(x, a_n)$.
3. (Adleman's theorem) If $L \subseteq \{0, 1\}^*$ and $L \in \mathsf{BPP}$, then $L \in \mathsf{P/poly}$. For other alphabets: if $L \subseteq A^*$, $L \in \mathsf{BPP}$ and $\varphi : A^* \to \{0, 1\}^*$ is a homomorphism as in (6) of "polynomial-time reduction", then $\varphi(L) \in \mathsf{P/poly}$. Since $\mathsf{RP} \cup \mathsf{coRP} \subseteq \mathsf{BPP}$, the same holds for languages in $\mathsf{RP}$ and $\mathsf{coRP}$.
4. (If the advice can be computed) Let $R$ and $p$ be as in (2). If there is $f : \{1\}^* \to \{0, 1\}^*$ in $\mathsf{FP}$ such that for every number $n$ the word $f(1^n)$ is correct for all inputs of length $n$, then $L \in \mathsf{P}$.

(2) and (3) only say that for each length there is a random string correct for all inputs of that length. The proof gives no way to obtain such a string from $1^n$ in polynomial time. It is not known whether $\mathsf{BPP} = \mathsf{P}$.
:::

## 직관

시험 문제가 백 개 있고, 답안지가 수없이 많이 쌓여 있다고 합시다. 문제마다 틀린 답을 적은 답안지는 전체의 이백 분의 일 이하입니다. 1번을 틀린 답안지를 모두 빼고, 2번을 틀린 답안지를 모두 빼고, 이렇게 백 번 하면 빠지는 것은 많아야 절반입니다. 그래서 백 문제를 모두 맞힌 답안지가 남습니다. 여기서 문제는 길이 $n$인 입력이고 답안지는 동전 단어입니다.

이 셈이 통하려면 한 문제를 틀린 답안지의 비율이 문제의 개수에 비해 작아야 합니다. 길이 $n$인 $0$과 $1$의 단어는 $2^n$개나 되므로 $\frac{1}{3}$ 같은 상수로는 모자랍니다. [[error-reduction-for-bpp|오류 확률 줄이기]]의 (5)가 여기서 쓰입니다. 오류를 $(\frac{1}{2})^{n+1}$ 이하로 줄여도 동전 단어의 길이는 다항식 안에 있습니다.

모두 맞는 동전 단어를 하나 얻으면 더는 동전을 던질 필요가 없습니다. 길이 $n$인 입력이 오면 언제나 그 단어 $a_n$을 쓰면 됩니다. $a_n$은 입력의 길이에만 달려 있으므로 $\mathsf{P/poly}$의 조언입니다.

그렇다고 $\mathsf{BPP} = \mathsf{P}$가 증명된 것은 아닙니다. $a_n$은 길이마다 다르고, 증명은 개수를 세어 그런 단어가 있다고 말할 뿐입니다. 사전순으로 가장 앞인 것이라고 정했으니 $a_n$이 무엇인지는 분명하지만, 정의를 그대로 따라 찾으면 길이 $n$인 입력을 모두 살피게 됩니다. (4)는 이 점을 거꾸로 말합니다. 조언을 다항 시간에 계산하는 방법이 있다면 그때는 동전이 필요 없습니다.

동전 단어를 하나 뽑는 일은 쉽다는 점도 눈여겨보세요. (2)에 의해 절반 이상이 모두 맞는 단어이므로 아무렇게나 뽑아도 자주 성공합니다. 다만 뽑은 단어가 정말로 모두 맞는지를 다항 시간에 확인하는 방법을 이 증명은 주지 않습니다.

## 증명

:::idea
길이 $n$인 입력은 유한 개뿐이다. 입력마다 틀리는 동전 단어의 비율을 모두 더해도 $\frac{1}{2}$을 넘지 않게 오류를 줄이면, 어느 입력에서도 틀리지 않는 동전 단어가 남는다. 그 단어를 조언으로 쓴다.
:::

:::hint
길이 $n$인 입력이 $|A|^n$개일 때, 한 입력에서 틀릴 확률이 얼마 이하이면 틀리는 동전 단어를 모두 모아도 절반을 넘지 않는가?
:::

:::hint
$|A| \le 2^j$이면 $|A|^n \le 2^{jn}$이다. 오류를 $(\frac{1}{2})^{s(n)}$ 이하로 줄일 때 $s(n)$을 어떤 다항식으로 잡으면 되는가?
:::

:::proof
[[randomized-polynomial-time|RP 와 BPP]]의 번호는 "RB", [[error-reduction-for-bpp|오류 확률 줄이기]]의 번호는 "ER", [[polynomial-size-circuits|다항식 크기의 회로와 P/poly]]의 번호는 "PP", [[polynomial-time-reduction|다항 시간 환원]]의 번호는 "PR", [[power-of-a-real-number|실수의 거듭제곱]]의 번호는 "PW"를 붙여 인용한다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 다룬다.

**(1)** $N = |A|^n$이라 하자. [[formal-language|언어와 언어의 연산]]의 (2)의 (ii)에 의해 $A^n$은 원소가 $N$개인 유한집합이므로 $x_1, \dots, x_N$으로 늘어놓을 수 있다. $\{0, 1\}^m$ 위의 균등 확률공간([[uniform-distribution|균등 분포]]의 (1), (2))에서 $1 \le i \le N$이면 $E_i$를 $x_i$에서 틀린 $r$ 전체의 사건으로, $i > N$이면 $E_i = \emptyset$으로 둔다. [[properties-of-probability|확률의 성질]]의 (7)의 (i)과 가정, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (iv)에 의해
$$
P\Bigl( \bigcup_{i=1}^{N} E_i \Bigr) \le \sum_{i=1}^{N} P(E_i) \le N \varepsilon
$$
이다($N = 0$이면 모두 $0$이다). $r$가 길이 $n$에서 모두 맞는 것은 어느 $E_i$에도 속하지 않는 것이므로, 확률의 성질의 (2)에 의해 그 확률은 $1 - N\varepsilon$ 이상이다. 이 수가 $0$보다 크면 그런 $r$가 있다.

**(2)** 먼저 $|A| \le 2^j$인 수 $j \ge 1$이 있다. $A = \emptyset$이면 $j = 1$이 그렇다. $|A| \ge 1$이면 $j = |A|$가 그렇다. [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 (1)의 (iii)에 의해 $|\operatorname{bin}(|A|)| \le |A|$이고, 따라서 $|A| < 2^{|A|}$이기 때문이다. 이런 $j$ 가운데 가장 작은 것을 잡는다([[well-ordering-principle|정렬 원리]]의 3). $A = \{0, 1\}$이면 $j = 1$이다.

$s(n) = jn + j$로 두고 ER (5)의 (ii)를 $C' = j$, $d' = 1$로 쓴다. $\mathsf{P}$에 속하는 $R \subseteq A^* \times \{0, 1\}^*$과 수 $C, d \ge 1$이 있어, $p(n) = Cn^d + C$라 할 때 모든 $n$과 $x \in A^n$에서 다음이 성립한다. $x \in L$이면 $\Pr_{|r| = p(n)}[R(x, r)] \ge 1 - (\frac{1}{2})^{s(n)}$이고, $x \notin L$이면 이 확률은 $(\frac{1}{2})^{s(n)}$ 이하이다. $r$가 $x$에서 틀리다는 것은 $x \in L$이면 $R(x, r)$가 아니라는 것이고 $x \notin L$이면 $R(x, r)$라는 것이다. 따라서 어느 쪽이든 확률의 성질의 (2)에 의해
$$
\begin{aligned}
&\Pr_{|r| = p(n)}[r\text{가 } x\text{에서 틀리다}] \\
&\quad \le \left(\tfrac{1}{2}\right)^{s(n)}
\end{aligned}
$$
이다. PW (6)의 (ii)와 PW (2)에 의해
$$
\begin{aligned}
|A|^n \left(\tfrac{1}{2}\right)^{s(n)}
&\le (2^j)^n \left(\tfrac{1}{2}\right)^{jn} \left(\tfrac{1}{2}\right)^{j} \\
&= \left(2 \cdot \tfrac{1}{2}\right)^{jn} \left(\tfrac{1}{2}\right)^{j} \\
&= \left(\tfrac{1}{2}\right)^{j}
\end{aligned}
$$
이다. $j \ge 1$이고 PW (6)의 (iv)에 의해 $(\frac{1}{2})^{j-1} \le 1$이므로 이 수는 $\frac{1}{2}$ 이하이다. (1)을 $m = p(n)$, $\varepsilon = (\frac{1}{2})^{s(n)}$으로 쓰면 길이 $n$에서 모두 맞는 $r$의 확률은 $\frac{1}{2}$ 이상이다.

그러므로 길이 $n$에서 모두 맞는 $r \in \{0, 1\}^{p(n)}$ 전체의 집합은 공집합이 아닌 유한집합이고, 그 원소의 길이가 모두 같으므로 사전순으로 가장 앞인 것이 정확히 하나 있다. 첫째 글자가 가장 작은 것들만 남기고, 이어서 둘째 글자가 가장 작은 것들만 남기는 일을 $p(n)$번 하면 하나가 남기 때문이다. 이것이 $a_n$이고, 뒤의 문장은 모두 맞다는 것의 정의이다.

**(3)** $L \subseteq \{0, 1\}^*$이고 $L \in \mathsf{BPP}$라 하자. $A = \{0, 1\}$로 (2)를 쓰면, $R \in \mathsf{P}$이고 수 $C, d \ge 1$에 대하여 모든 $n$에서 $|a_n| = Cn^d + C$이며 모든 $x \in \{0, 1\}^n$에서 $x \in L$인 것은 정확히 $R(x, a_n)$일 때이다. 이것은 PP (3)의 (iii)이므로 $L \in \mathsf{P/poly}$이다.

$L \subseteq A^*$이고 $L \in \mathsf{BPP}$라 하자. RB (4)에 의해 $\mathsf{BPP}$는 아래로 닫혀 있으므로 PR (6)의 (iv)에 의해 $\varphi(L) \in \mathsf{BPP}$이다. $\varphi(L) \subseteq \{0, 1\}^*$이므로 앞의 경우에 의해 $\varphi(L) \in \mathsf{P/poly}$이다. 마지막 문장은 RB (5)에 의한다.

**(4)** 모든 $x \in A^*$에서 $x \in L$인 것은 정확히 $R(x, f(1^{|x|}))$일 때이다. $x$에서 값이 $1^{|x|}$인 함수는 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)의 (i)에 의해 $\mathsf{FP}$의 원소이므로, [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (1)과 (4)에 의해 $L \in \mathsf{P}$이다.
:::

## 예시와 반례

:::example[어림이 딱 맞는 경우]
$L \subseteq \{0, 1\}^*$이 $\mathsf{P}$에 속한다고 하고, 일부러 가끔 틀리는 판정을 만들어 봅시다. $R(x, r)$를 "$x \in L$과 $r = 0x$ 가운데 정확히 하나가 성립한다"로 정하고 $p(n) = n + 1$로 둡니다. [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (4)에 의해 $R \in \mathsf{P}$입니다. $r$가 $x$에서 틀린 것은 $r = 0x$일 때뿐이므로, 길이 $n$인 모든 $x$에서 틀릴 확률은 $(\frac{1}{2})^{n+1}$입니다.

$n = 2$이면 $000$은 $00$에서, $001$은 $01$에서, $010$은 $10$에서, $011$은 $11$에서 틀립니다. $1$로 시작하는 네 단어는 길이 $2$에서 모두 맞습니다. 비율은 정확히 $\frac{1}{2}$이고 $a_2 = 100$입니다. 일반으로 길이 $n$에서 모두 맞는 것은 $1$로 시작하는 $2^n$개이므로 (1)의 등호가 성립하고 $a_n = 10^n$입니다.
:::

:::example[길이 10 에서 필요한 되풀이]
(2)의 증명은 $A = \{0, 1\}$에서 $s(n) = n + 1$로 [[error-reduction-for-bpp|오류 확률 줄이기]]의 (5)를 씁니다. 그 증명은 $12s(n)$번의 다수결을 하므로 $n = 10$이면 $132$번입니다. 오류 $\frac{1}{3}$에서 시작하면 한 입력에서 틀릴 확률은 $(\frac{8}{9})^{66}$ 이하, 곧 약 $0.00042$ 이하입니다. 입력은 $2^{10} = 1024$개이므로 모두 더해도 약 $0.43$입니다. 동전 단어의 길이는 처음의 $132$배가 됩니다.
:::

:::counterexample[오류가 4분의 1 이면 모자랄 수 있다]
$L \subseteq \{0, 1\}^*$이 $\mathsf{P}$에 속한다고 하고 $p(n) = n + 1$로 둡니다. $|x| \ge 2$이면 $R(x, r)$를 "$x \in L$과 '$x$가 $r$의 앞부분이다' 가운데 정확히 하나가 성립한다"로, $|x| \le 1$이면 "$x \in L$이다"로 정합니다. [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (4)에 의해 $R \in \mathsf{P}$입니다. $n = |x| \ge 2$일 때 $r \in \{0, 1\}^{n+1}$이 $x$에서 틀릴 확률은 $(\frac{1}{2})^n \le \frac{1}{4}$이므로 $(R, 1, 1)$은 $L$의 $(\frac{2}{3}, \frac{1}{3})$-판정입니다.

그러나 $n \ge 2$이면 어떤 $r \in \{0, 1\}^{n+1}$도 자기의 처음 $n$글자를 적은 입력에서 틀립니다. 입력마다 맞는 동전 단어는 많지만 길이 $n$에서 모두 맞는 것은 하나도 없습니다. (1)의 어림도 $1 - 2^n (\frac{1}{2})^n = 0$이 되어 아무것도 말해 주지 않습니다. 그래서 (2)는 주어진 판정을 그대로 쓰지 않고 오류를 줄인 새 $R$을 씁니다.
:::

## 확인 질문

:::check[한쪽에서만 틀리는 판정이면 몇 번 되풀이하면 될까요?]
$n + 1$번이면 됩니다. $\{0, 1\}$ 위의 언어 $L$의 $(\frac{1}{2}, 0)$-판정에서 [[error-reduction-for-bpp|오류 확률 줄이기]]의 (3)을 $K(n) = n + 1$로 쓰면, $x \notin L$일 때는 결코 틀리지 않고 $x \in L$일 때 틀릴 확률은 $(\frac{1}{2})^{n+1}$ 이하입니다. (1)에 의해 길이 $n$에서 모두 맞는 동전 단어가 절반 이상입니다. 그 길이는 $(n + 1)p(n)$이고, 양쪽에서 틀리는 판정에 쓴 $12(n + 1)p(n)$보다 짧습니다.
:::

:::check[NP 완전 언어 하나가 BPP 에 속하면 회로에 대해 무엇을 알 수 있을까요?]
$\{0, 1\}$ 위의 $\mathsf{NP}$ 언어가 모두 다항식 크기의 회로를 갖게 됩니다. $\mathsf{BPP}$는 아래로 닫혀 있으므로 [[np-complete-language|NP 완전 언어]]의 (3)의 (i)에 의해 $\mathsf{NP} \subseteq \mathsf{BPP}$가 되고, 여기에 (3)을 쓰면 됩니다. 이런 NP 완전 언어가 있는지는 알려지지 않았습니다.
:::
