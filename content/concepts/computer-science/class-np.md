---
title: 증명서와 NP
title_en: Certificates and the Class NP
aliases: [NP, coNP, 증명서, 검증기, certificate, witness, verifier, class NP, class coNP, nondeterministic polynomial time]
kind: definition
field: computer-science
msc: ["68Q15"]
level: undergrad
summary: 단어가 언어에 속한다는 것을 짧은 증명서로 보일 수 있고 그 증명서를 다항 시간에 확인할 수 있는 언어의 모임을 NP 라 한다. 증명서의 길이를 정확히 맞추거나, 다른 알파벳으로 적거나, 여러 개로 나누어도 같은 모임이다. P 는 NP 와 그 여집합의 모임 coNP 에 모두 포함된다.
requires: [polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-binary-arithmetic, time-and-space-of-a-turing-machine, formal-language, codes-of-graphs-and-reachability, graph-coloring, prime-number, well-ordering-principle]
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/NP.lean:74 (IsVerifier), 80 (NP), 111 (IsVerifier.of_padding), 132 (coNP), 140 (NP_eq_coNP_iff_coNP_subset_NP); Complexity/Computability/Complexity/Classes/NP/Closure.lean:33 (inter_mem_NP), 40 (union_mem_NP), 47, 51 (coNP); Complexity/Computability/Complexity/Reduction.lean:309 (P_subset_NP), 314 (P_subset_coNP); Complexity/Computability/Complexity/Problems/Coloring.lean:198 (KColoring.mem_NP); Complexity/Computability/Complexity/Problems/Primes.lean:47 (primes_mem_P)"
    checked: original
    note: "출처는 증명서의 길이가 정확히 다항식의 값인 꼴로 정의하고, 이 항목은 그 값 이하인 꼴로 정의한다. (2)의 (i)이 둘이 같다는 것이다. 출처는 합집합과 교집합을 증명서의 개수를 세는 함수로 증명하지만 이 항목은 증명서를 직접 만든다. (4)와 (6)의 (iii)은 P_subset_NP 와 P_subset_coNP, (7)의 (ii)는 KColoring.mem_NP 에 해당한다. primes_mem_P 는 소수 전체가 P 에 속한다는 정리로 (7)의 (i)보다 강하다."
  - ref: afp-cook-levin
    loc: "NP.thy:53–72 (complexity_class_NP), 74–82 (다항식이어야 한다는 설명), 500 (P_subseteq_NP); Satisfiability.thy:849–852 (증명서를 채우고 떼는 설명)"
    checked: original
    note: "길이가 정확히 p(|x|) 인 증명서로 정의하며, p 가 다항식으로 유계일 뿐인 함수가 아니라 다항식이어야 하는 자리라고 적는다. 이 항목의 정의와 (2)의 (iii), 그리고 그 뒤의 반례가 이 점을 다룬다. Satisfiability.thy 의 검증기는 짧은 증명서 뒤에 다른 글자를 채워 길이를 정확히 p(|x|) 로 맞추고 확인하기 전에 떼어 낸다. (2)의 (ii)와 같은 발상이다."
  - ref: barak-introduction-tcs
    loc: "lec_13_Cook_Levin.md:64 (#NP-def), 79–97 (#NPalternativeex 와 풀이), 106 (#NPassymetric), 170 (#PinNP), 183 (#NPandNOTPolynomial), 537 (#npconppnpex)"
    checked: original
    note: "길이를 정확히 정한 꼴과 다항식 이하인 꼴이 같다는 것이 풀이가 있는 연습문제이다. 풀이는 증명서 뒤에 1 과 0 들을 붙여 길이를 맞추며, (2)의 (ii)에서 채우는 방법과 같다. (4)도 풀이가 있는 연습문제이다. 183 행은 NP 가 다항 시간이 아니라는 뜻의 줄임말이 아니라는 주의이다. P 와 NP, NP 와 여집합의 모임이 다르다고 믿어지지만 증명되지 않았다는 설명이 있다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:24834 (Verifier and certificate), 24855 (The class NP), 24949 (P 가 NP 에 포함됨), 25155 (합성수), 25194 (3-색칠)"
    checked: original
    note: "검증하는 시간을 x 의 길이로만 재어 정의한다. 이 항목은 관계를 다항 시간 관계로 두고 증명서의 길이를 따로 제한한다."
  - ref: coq-library-complexity
    loc: "theories/Complexity/NP.v:22 (polyCertRel), 74 (inNP), 137 (inP), 141 (P_NP_incl)"
    checked: original
    note: "관계가 다항 시간에 판정되고 원소마다 크기가 다항식 이하인 증명서가 있다는 것으로 NP 를 정의하는 것이 이 항목과 같다. 출처의 시간은 튜링 기계의 걸음이 아니라 람다 계산 L 의 것이고, 문제는 부호화할 수 있는 대상의 술어이며, 증명서는 L 의 항이다. 출처는 크기와 상관없이 관계를 만족하는 증명서가 있으면 원소일 것을 요구하고, 이 항목은 길이가 상한 이하인 증명서만 본다. (4)는 P_NP_incl 에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{FP}$, $\mathsf{P}$, 다항 시간 관계는 [[polynomial-time-function|다항 시간 함수]], 수, 입력 알파벳, 다항식으로 유계는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 언어, 단어, 단어의 길이 $|x|$는 [[formal-language|언어와 언어의 연산]]의 것이다. $0^0 = 1$이다.

**검증기와 증명서.** $A$가 입력 알파벳이고 $L \subseteq A^*$라 하자. $R \subseteq A^* \times \{0, 1\}^*$이 $\mathsf{P}$에 속하고 $C$, $d$가 수이며, 모든 $x \in A^*$에 대하여
$$
\begin{aligned}
&x \in L \text{인 것은 정확히} \\
&|y| \le C|x|^d + C,\ R(x, y)\text{인} \\
&y \in \{0, 1\}^* \text{가 있을 때}
\end{aligned}
$$
이면, $(R, C, d)$를 $A$ 위의 언어 $L$의 **검증기**(verifier)라 한다. 이때 오른쪽의 조건을 만족하는 $y$를 $x$의 **증명서**(certificate)라 한다.

**$\mathsf{NP}$와 $\mathsf{coNP}$.** $L \subseteq A^*$인 어떤 입력 알파벳 $A$에 대하여 $A$ 위의 언어 $L$의 검증기가 있는 언어 $L$ 전체의 모임을 **$\mathsf{NP}$**(class NP)라 한다. $L \subseteq A^*$이고 $A^* - L \in \mathsf{NP}$인 입력 알파벳 $A$가 있는 언어 $L$ 전체의 모임을 **$\mathsf{coNP}$**(class coNP)라 한다.

다음이 성립한다. $A$는 입력 알파벳이다.

1. (알파벳) $L \in \mathsf{NP}$이고 $L \subseteq B^*$인 입력 알파벳 $B$가 있으면, $B$ 위의 언어 $L$의 검증기가 있다.
2. (증명서의 길이) $L \subseteq A^*$라 하자.
   - (i) $L \in \mathsf{NP}$인 것은 정확히, $\mathsf{P}$에 속하는 $R \subseteq A^* \times \{0, 1\}^*$과 수 $C, d \ge 1$이 있어 모든 $x \in A^*$에서 "$x \in L$인 것은 정확히 $|y| = C|x|^d + C$이고 $R(x, y)$인 $y \in \{0, 1\}^*$가 있을 때이다"가 성립할 때이다.
   - (ii) $(R, C, d)$가 $A$ 위의 언어 $L$의 검증기이고, 수 $C'$, $d'$으로 된 $q(n) = C' n^{d'} + C'$이 모든 수 $n$에서 $q(n) > Cn^d + C$를 만족한다고 하자. 그러면 $\mathsf{P}$에 속하는 $R'$이 있어, 모든 $x \in A^*$에서 $x$의 증명서 $y$에 $y 1 0^{q(|x|) - |y| - 1}$을 대응시키는 함수가 $x$의 증명서 전체에서 $\{z \in \{0, 1\}^* : |z| = q(|x|),\ R'(x, z)\}$로 가는 전단사이다. $C' = 2C + 1$이고 $d'$이 $d$와 $1$ 가운데 큰 수이면 $q$는 이 조건을 만족한다.
   - (iii) $R \subseteq A^* \times \{0, 1\}^*$이 $\mathsf{P}$에 속하고 $p$가 다항식으로 유계인 함수이며, $R(x, y)$이면 늘 $|y| \le p(|x|)$라 하자. 그러면 $\{x \in A^* : R(x, y)\text{인 } y\text{가 있다}\}$는 $\mathsf{NP}$에 속한다.
3. (다른 알파벳의 증명서, 여러 개의 증명서) $s \ge 1$이고 $B_1, \dots, B_s$가 입력 알파벳, $R \subseteq A^* \times B_1^* \times \cdots \times B_s^*$이 $\mathsf{P}$에 속하며 $C$, $d$가 수라 하자. 그러면 모든 $i$에서 $|y_i| \le C|x|^d + C$이고 $R(x, y_1, \dots, y_s)$인 $y_1 \in B_1^*, \dots, y_s \in B_s^*$가 있는 $x \in A^*$ 전체의 언어는 $\mathsf{NP}$에 속한다.
4. ($\mathsf{P}$) $\mathsf{P}$에 속하는 언어는 $\mathsf{NP}$에 속한다.
5. (합집합과 교집합) $L_1, L_2 \in \mathsf{NP}$이면 $L_1 \cup L_2, L_1 \cap L_2 \in \mathsf{NP}$이다.
6. ($\mathsf{coNP}$)
   - (i) $L \in \mathsf{coNP}$이고 $L \subseteq B^*$인 입력 알파벳 $B$가 있으면 $B^* - L \in \mathsf{NP}$이다.
   - (ii) $L \subseteq A^*$가 $\mathsf{coNP}$에 속하는 것은 정확히, $\mathsf{P}$에 속하는 $R \subseteq A^* \times \{0, 1\}^*$과 수 $C$, $d$가 있어 모든 $x \in A^*$에서 "$x \in L$인 것은 정확히 $|y| \le C|x|^d + C$인 모든 $y \in \{0, 1\}^*$에서 $R(x, y)$일 때이다"가 성립할 때이다.
   - (iii) $\mathsf{P}$에 속하는 언어는 $\mathsf{coNP}$에 속한다. $L_1, L_2 \in \mathsf{coNP}$이면 $L_1 \cup L_2, L_1 \cap L_2 \in \mathsf{coNP}$이다.
   - (iv) $\mathsf{NP} \subseteq \mathsf{coNP}$이면 $\mathsf{NP} = \mathsf{coNP}$이고, $\mathsf{coNP} \subseteq \mathsf{NP}$여도 그렇다. $\mathsf{P} = \mathsf{NP}$이면 $\mathsf{NP} = \mathsf{coNP}$이다.
7. (예) $\operatorname{bin}(n)$은 [[polynomial-time-binary-arithmetic|이진 단어의 산술]], 그래프의 부호 $\langle G \rangle$는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]], 올바른 $k$-색칠은 [[graph-coloring|꼭짓점 색칠과 채색수]], 합성수는 [[prime-number|소수]]의 것이다.
   - (i) 언어 $\{\operatorname{bin}(n) : n\text{은 합성수이다}\}$는 $\mathsf{NP}$에 속한다.
   - (ii) $k \ge 1$일 때, 꼭짓점이 $1, \dots, m$($m \ge 1$)이고 올바른 $k$-색칠이 있는 그래프 $G$의 부호 $\langle G \rangle$ 전체의 언어는 $\mathsf{NP}$에 속한다.

$\mathsf{P} = \mathsf{NP}$인지, $\mathsf{NP} = \mathsf{coNP}$인지는 알려지지 않았다.
:::

:::english
$\mathsf{FP}$, $\mathsf{P}$ and polynomial-time relations are as in "polynomial-time function"; numbers, input alphabets and polynomially bounded functions as in "time and space of a Turing machine"; languages, words and the length $|x|$ of a word as in "languages and operations on languages". $0^0 = 1$.

**Verifiers and certificates.** Let $A$ be an input alphabet and $L \subseteq A^*$. If $R \subseteq A^* \times \{0, 1\}^*$ is in $\mathsf{P}$, $C$ and $d$ are numbers, and for all $x \in A^*$
$$
\begin{aligned}
&x \in L \text{ if and only if there is} \\
&y \in \{0, 1\}^* \text{ with} \\
&|y| \le C|x|^d + C \text{ and } R(x, y),
\end{aligned}
$$
then $(R, C, d)$ is called a **verifier** for the language $L$ over $A$. A word $y$ satisfying the condition on the right is then called a **certificate** for $x$.

**$\mathsf{NP}$ and $\mathsf{coNP}$.** The class of all languages $L$ such that, for some input alphabet $A$ with $L \subseteq A^*$, there is a verifier for the language $L$ over $A$, is called **$\mathsf{NP}$**. The class of all languages $L$ for which there is an input alphabet $A$ with $L \subseteq A^*$ and $A^* - L \in \mathsf{NP}$ is called **$\mathsf{coNP}$**.

The following hold. $A$ is an input alphabet.

1. (Alphabet) If $L \in \mathsf{NP}$ and $B$ is an input alphabet with $L \subseteq B^*$, then there is a verifier for the language $L$ over $B$.
2. (Length of certificates) Let $L \subseteq A^*$.
   - (i) $L \in \mathsf{NP}$ if and only if there are $R \subseteq A^* \times \{0, 1\}^*$ in $\mathsf{P}$ and numbers $C, d \ge 1$ such that for all $x \in A^*$, "$x \in L$ if and only if there is $y \in \{0, 1\}^*$ with $|y| = C|x|^d + C$ and $R(x, y)$".
   - (ii) Let $(R, C, d)$ be a verifier for the language $L$ over $A$, and let $q(n) = C' n^{d'} + C'$ with numbers $C'$, $d'$ satisfy $q(n) > Cn^d + C$ for all numbers $n$. Then there is $R'$ in $\mathsf{P}$ such that for every $x \in A^*$ the function assigning $y 1 0^{q(|x|) - |y| - 1}$ to a certificate $y$ for $x$ is a bijection from the set of all certificates for $x$ to $\{z \in \{0, 1\}^* : |z| = q(|x|),\ R'(x, z)\}$. If $C' = 2C + 1$ and $d'$ is the larger of $d$ and $1$, then $q$ satisfies this condition.
   - (iii) Let $R \subseteq A^* \times \{0, 1\}^*$ be in $\mathsf{P}$, let $p$ be a polynomially bounded function, and suppose that $R(x, y)$ always implies $|y| \le p(|x|)$. Then $\{x \in A^* : \text{there is } y \text{ with } R(x, y)\}$ is in $\mathsf{NP}$.
3. (Certificates over other alphabets, several certificates) Let $s \ge 1$, let $B_1, \dots, B_s$ be input alphabets, let $R \subseteq A^* \times B_1^* \times \cdots \times B_s^*$ be in $\mathsf{P}$, and let $C$, $d$ be numbers. Then the language of all $x \in A^*$ for which there are $y_1 \in B_1^*, \dots, y_s \in B_s^*$ with $|y_i| \le C|x|^d + C$ for all $i$ and $R(x, y_1, \dots, y_s)$ is in $\mathsf{NP}$.
4. ($\mathsf{P}$) Every language in $\mathsf{P}$ is in $\mathsf{NP}$.
5. (Union and intersection) If $L_1, L_2 \in \mathsf{NP}$, then $L_1 \cup L_2, L_1 \cap L_2 \in \mathsf{NP}$.
6. ($\mathsf{coNP}$)
   - (i) If $L \in \mathsf{coNP}$ and $B$ is an input alphabet with $L \subseteq B^*$, then $B^* - L \in \mathsf{NP}$.
   - (ii) $L \subseteq A^*$ is in $\mathsf{coNP}$ if and only if there are $R \subseteq A^* \times \{0, 1\}^*$ in $\mathsf{P}$ and numbers $C$, $d$ such that for all $x \in A^*$, "$x \in L$ if and only if $R(x, y)$ for all $y \in \{0, 1\}^*$ with $|y| \le C|x|^d + C$".
   - (iii) Every language in $\mathsf{P}$ is in $\mathsf{coNP}$. If $L_1, L_2 \in \mathsf{coNP}$, then $L_1 \cup L_2, L_1 \cap L_2 \in \mathsf{coNP}$.
   - (iv) If $\mathsf{NP} \subseteq \mathsf{coNP}$, then $\mathsf{NP} = \mathsf{coNP}$, and likewise if $\mathsf{coNP} \subseteq \mathsf{NP}$. If $\mathsf{P} = \mathsf{NP}$, then $\mathsf{NP} = \mathsf{coNP}$.
7. (Examples) $\operatorname{bin}(n)$ is as in "arithmetic on binary words", the code $\langle G \rangle$ of a graph as in "codes of graphs and the reachability problem", proper $k$-colorings as in "vertex coloring and chromatic number", and composite numbers as in "prime number".
   - (i) The language $\{\operatorname{bin}(n) : n \text{ is composite}\}$ is in $\mathsf{NP}$.
   - (ii) For $k \ge 1$, the language of all codes $\langle G \rangle$ of graphs $G$ with vertices $1, \dots, m$ ($m \ge 1$) that have a proper $k$-coloring is in $\mathsf{NP}$.

It is not known whether $\mathsf{P} = \mathsf{NP}$, nor whether $\mathsf{NP} = \mathsf{coNP}$.
:::

## 직관

친구가 "8633은 소수가 아니야"라고 말했다고 합시다. 직접 확인하려면 $2$, $3$, $5$, $7$로 차례차례 나누어 보아야 합니다. 그런데 친구가 "$89 \times 97$이거든"이라고 덧붙이면 곱셈 한 번으로 끝납니다. $89$와 $97$을 어떻게 찾았는지는 몰라도 됩니다. 이 두 수가 증명서입니다.

$\mathsf{NP}$는 이런 증명서가 있는 물음의 모임입니다. 답이 "예"이면 그것을 믿게 해 줄 짧은 단어가 있고, 답이 "아니오"이면 어떤 단어를 가져와도 확인을 통과하지 못합니다. 두 가지 제한이 있습니다. 확인하는 일이 다항 시간에 되어야 하고, 증명서가 입력보다 너무 길지 않아야 합니다. 증명서를 찾는 데 시간이 얼마나 드는지에 대해서는 아무 말도 하지 않습니다.

정의에서 "예"와 "아니오"는 대등하지 않습니다. 소수가 아니라는 것은 곱으로 보일 수 있지만, 곱셈 하나가 맞지 않는다고 해서 소수라고 할 수는 없습니다. "아니오"에 짧은 증명서가 있는 언어의 모임이 $\mathsf{coNP}$입니다. $\mathsf{P}$에서는 스스로 답을 구하므로 이런 구별이 필요 없고, 그래서 $\mathsf{P}$는 두 모임 모두에 들어갑니다.

(2)와 (3)은 정의를 편하게 쓰기 위한 것입니다. 증명서의 길이를 일정하게 맞추려면 짧은 증명서 뒤를 채워야 합니다. $0$만 채우면 $01$과 $010$을 구별할 수 없으므로, 먼저 $1$을 하나 적고 그 뒤를 $0$으로 채웁니다. 읽을 때는 끝의 $0$을 모두 떼고 $1$ 하나를 더 떼면 원래 단어입니다. 색칠처럼 $0$, $1$이 아닌 글자로 적는 것이 편한 증명서는 글자마다 정해 둔 $0$, $1$의 단어로 바꾸어 적습니다.

$\mathsf{P}$와 $\mathsf{NP}$가 같은지는 알려지지 않았습니다. 많은 연구자가 다르리라고 믿지만 증명은 없습니다. 이 강의에서는 어느 쪽도 가정하지 않고, 필요하면 "$\mathsf{P} = \mathsf{NP}$이면"처럼 조건으로 적습니다.

## 성질의 증명

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 합성, 경우 나누기, 논리 연산은 CL (1)–(4)에 의한다. 수 $C$, $d$를 정했을 때 "$|y| \le C|x|^d + C$"와 "$|y| = C|x|^d + C$"가 $\mathsf{P}$에 속한다는 것은 BF (2)의 (iv)와 BF (4)의 (i)이다.

**(1)** $L \subseteq A^*$이고 $(R, C, d)$가 $A$ 위의 언어 $L$의 검증기라 하자. CL (6)에 의해 $R$은 $(A \cup B)^* \times \{0, 1\}^*$의 부분집합으로서도 $\mathsf{P}$에 속하고, 그 특성함수를 $B^* \times \{0, 1\}^*$로 제한하면 PF (4)에 의해 $R_B = R \cap (B^* \times \{0, 1\}^*)$이 $B^* \times \{0, 1\}^*$의 부분집합으로서 $\mathsf{P}$에 속한다. $x \in B^*$라 하자. $x \in L$이면 $x \in A^*$이므로 $|y| \le C|x|^d + C$이고 $R(x, y)$인 $y$가 있고, 이때 $R_B(x, y)$이다. 거꾸로 $|y| \le C|x|^d + C$이고 $R_B(x, y)$이면 $x \in A^*$이고 $R(x, y)$이므로 $x \in L$이다. 따라서 $(R_B, C, d)$는 $B$ 위의 언어 $L$의 검증기이다.

**(2)** (ii) $z \in \{0, 1\}^*$에 $1$이 나오면 $z = y 1 0^j$인 $y \in \{0, 1\}^*$와 수 $j$가 하나씩 있다. $z$의 끝에 이어진 $0$을 모두 지우고 마지막 글자를 지운 단어가 $y$이므로, $z$에서 이 단어를 얻는 함수 $u$는 BF (3)의 (iv)와 BF (1)의 (ii)에 의해 $\mathsf{FP}$의 원소이다. $R'(x, z)$를 "$|z| = q(|x|)$이고 $z$에 $1$이 나오며 $|u(z)| \le C|x|^d + C$이고 $R(x, u(z))$이다"로 정한다. BF (1)의 (iv)에 의해 $R' \in \mathsf{P}$이다.

$y$가 $x$의 증명서이면 $|y| \le C|x|^d + C < q(|x|)$이므로 $q(|x|) - |y| - 1 \ge 0$이고, $z = y 1 0^{q(|x|) - |y| - 1}$은 길이가 $q(|x|)$이며 $u(z) = y$이다. 따라서 $R'(x, z)$이고 이 대응은 단사이다. 거꾸로 $R'(x, z)$이면 $y = u(z)$는 $x$의 증명서이고, $z = y 1 0^j$에서 길이를 보면 $j = q(|x|) - |y| - 1$이므로 $z$는 $y$에 대응하는 단어이다.

$C' = 2C + 1$이고 $d'$이 $d$와 $1$ 가운데 큰 수라 하자. $n \ge 1$이면 $n^d \le n^{d'}$이므로 $Cn^d + C < C' n^{d'} + C'$이다. $n = 0$이면 $0^d \le 1$이므로 $C \cdot 0^d + C \le 2C < C' \le q(0)$이다.

(i) $L \in \mathsf{NP}$이면 (1)에 의해 $A$ 위의 언어 $L$의 검증기가 있다. (ii)의 끝의 $C'$, $d'$은 $1$ 이상이고, $R'$이 구하는 관계이다. 거꾸로 이런 $R$, $C$, $d$가 있으면 "$|y| = C|x|^d + C$이고 $R(x, y)$이다"를 관계로 하는 검증기를 얻는다.

(iii) 모든 $n$에서 $p(n) \le Cn^d + C$인 수 $C$, $d$가 있다. $R(x, y)$이면 $|y| \le p(|x|) \le C|x|^d + C$이므로 $R(x, y)$인 $y$가 있다는 것과 $|y| \le C|x|^d + C$이고 $R(x, y)$인 $y$가 있다는 것은 같다. 그러므로 $(R, C, d)$가 검증기이다.

**(3)** 어느 $B_i$의 원소도 아니고 $0$ 이상인 정수 $c$를 하나 정하고 $B = B_1 \cup \cdots \cup B_s \cup \{c\}$, $m = |B|$라 하자. $B$는 입력 알파벳이다. $B$의 원소를 $b_1, \dots, b_m$으로 늘어놓고 $\varphi(b_i) = 0^{i-1} 1 0^{m-i}$으로 두면 $\varphi$는 $B$에서 길이가 $m$인 $0$, $1$의 단어 전체의 집합으로 가는 단사이다. BF (5)의 준동형 $\varphi : B^* \to \{0, 1\}^*$과 $\operatorname{unblock}_\varphi$, CL (8)의 묶은 단어 $\langle \cdot \rangle_c$와 $\operatorname{part}_i$를 쓴다.

$R'(x, z)$를 "$z \in \varphi(B^*)$이고, $u = \operatorname{unblock}_\varphi(z)$는 $B_1^* \times \cdots \times B_s^*$의 원소를 $c$로 묶은 단어이며, 모든 $i$에서 $|\operatorname{part}_i(u)| \le C|x|^d + C$이고 $R(x, \operatorname{part}_1(u), \dots, \operatorname{part}_s(u))$이다"로 정한다. BF (5)의 (ii)와 CL (8)의 (i)에 의해 $R' \in \mathsf{P}$이다. $R'(x, z)$인 $z$가 있는 것은 정확히 진술의 $y_1, \dots, y_s$가 있을 때이고, 그때
$$
\begin{aligned}
|z| &= m(|y_1| + \cdots + |y_s| \\
&\qquad + s - 1) \\
&\le m\bigl(s(C|x|^d + C) + s\bigr) \\
&\le ms(C + 1)|x|^d \\
&\qquad + ms(C + 1)
\end{aligned}
$$
이다. 따라서 (2)의 (iii)에 의해 이 언어는 $\mathsf{NP}$에 속한다.

**(4)** $L \subseteq A^*$이고 $L \in \mathsf{P}$이면 $R(x, y)$를 "$x \in L$이고 $y = \varepsilon$이다"로 둔다. $C = d = 0$이면 $C|x|^d + C = 0$이고, $|y| \le 0$이고 $R(x, y)$인 $y$가 있는 것은 정확히 $x \in L$일 때이다.

**(5)** $L_1 \subseteq A_1^*$, $L_2 \subseteq A_2^*$이면 (1)에 의해 $A = A_1 \cup A_2$ 위의 검증기 $(R_1, C_1, d_1)$, $(R_2, C_2, d_2)$를 얻는다. $R_i'(x, y)$를 "$|y| \le C_i|x|^{d_i} + C_i$이고 $R_i(x, y)$이다"로 두고 $C = 2(C_1 + C_2)$, $d$를 $d_1$과 $d_2$ 가운데 큰 수라 하자. $n \ge 1$이면 $C_i n^{d_i} + C_i \le Cn^d + C$이고, $n = 0$이면 $C_i \cdot 0^{d_i} + C_i \le 2C_i \le C$이다. 그러므로 $(R_1' \cup R_2', C, d)$는 $L_1 \cup L_2$의 검증기이다. "$R_1'(x, y_1)$이고 $R_2'(x, y_2)$이다"에 (3)을 $s = 2$로 쓰면 $L_1 \cap L_2 \in \mathsf{NP}$이다.

**(6)** (i) $L \subseteq A^*$이고 $A^* - L \in \mathsf{NP}$라 하자. $L \subseteq A^*$이므로
$$
\begin{aligned}
B^* - L = {}&\bigl((A^* - L) \cap B^*\bigr) \\
&\cup \{x \in B^* : x \notin A^*\}
\end{aligned}
$$
이다. $B^*$는 PF (6)의 (iv)에 의해 $\mathsf{P}$에 속하고, $x \in B^*$가 $A^*$의 원소가 아니라는 것은 $B - A$의 어떤 글자가 $x$에 나온다는 것이므로 BF (1)의 (iv)에 의해 $\mathsf{P}$에 속한다. (4)와 (5)에 의해 $B^* - L \in \mathsf{NP}$이다.

(ii) (i)과 (1)에 의해 $L \in \mathsf{coNP}$인 것은 정확히 $A$ 위의 언어 $A^* - L$의 검증기 $(S, C, d)$가 있을 때이다. $R$을 $S$의 여집합 $(A^* \times \{0, 1\}^*) - S$로 두면, $x \in A^* - L$이라는 것은 $|y| \le C|x|^d + C$이고 $R(x, y)$가 아닌 $y$가 있다는 것이고, 그 부정이 진술의 조건이다. $S \in \mathsf{P}$인 것과 $R \in \mathsf{P}$인 것은 같다.

(iii) $L \subseteq A^*$이고 $L \in \mathsf{P}$이면 $A^* - L \in \mathsf{P}$이므로 (4)에 의해 $A^* - L \in \mathsf{NP}$이다. $L_1, L_2 \in \mathsf{coNP}$이면 (i)에 의해 $L_1, L_2 \subseteq A^*$이고 $A^* - L_1, A^* - L_2 \in \mathsf{NP}$인 $A$가 있다. $A^* - (L_1 \cup L_2)$는 이 둘의 교집합이고 $A^* - (L_1 \cap L_2)$는 합집합이므로 (5)에 의한다.

(iv) $L \subseteq A^*$이면 (i)에 의해, $L \in \mathsf{coNP}$인 것은 정확히 $A^* - L \in \mathsf{NP}$일 때이고, $L = A^* - (A^* - L)$이므로 $L \in \mathsf{NP}$인 것은 정확히 $A^* - L \in \mathsf{coNP}$일 때이다. $\mathsf{NP} \subseteq \mathsf{coNP}$이고 $L \in \mathsf{coNP}$이면 $A^* - L \in \mathsf{NP} \subseteq \mathsf{coNP}$이므로 $L \in \mathsf{NP}$이다. $\mathsf{coNP} \subseteq \mathsf{NP}$일 때도 두 모임을 맞바꾸어 같은 논증을 한다. $\mathsf{P} = \mathsf{NP}$이면 (iii)에 의해 $\mathsf{NP} \subseteq \mathsf{coNP}$이다.

**(7)** (i) 관계 $R(x, y_1, y_2)$를 "$x = \operatorname{bin}(\operatorname{val}(x))$이고 $\operatorname{val}(y_1) \ge 2$, $\operatorname{val}(y_2) \ge 2$이며 $\operatorname{val}(y_1)\operatorname{val}(y_2) = \operatorname{val}(x)$이다"로 둔다. BA (1)의 (ii)와 BA (2)에 의해 $\mathsf{P}$에 속한다. $x = \operatorname{bin}(n)$이고 $n$이 합성수이면 $1$도 $n$도 아닌 양의 약수 $a$가 있어 $n = ab$이고 $a, b \ge 2$이다. $a, b \le n < 2^{|x|}$이므로 BA (1)의 (iii)에 의해 $y_1 = \operatorname{bin}(a)$, $y_2 = \operatorname{bin}(b)$의 길이는 $|x|$ 이하이고 $R(x, y_1, y_2)$이다. 거꾸로 $R(x, y_1, y_2)$이면 $n = \operatorname{val}(x)$는 $a = \operatorname{val}(y_1)$과 $b = \operatorname{val}(y_2)$의 곱이고 $1 < a < ab = n$이므로 양의 약수 $1$, $a$, $n$이 서로 달라 합성수이다. (3)을 $s = 2$, $C = d = 1$로 쓴다.

(ii) $\{1, \dots, k\}$는 입력 알파벳이다. $m$은 $x$가 그래프의 부호일 때 그 꼭짓점의 개수이다. $R(x, w)$를, $w \in \{1, \dots, k\}^*$이고 "$x$는 그래프의 부호이며 $|w| = m$이고, $i, j < m$인 모든 $i$, $j$에 대하여 $i + 1$과 $j + 1$이 인접하면 $\operatorname{at}(w, 1^{i+1}) \ne \operatorname{at}(w, 1^{j+1})$이다"로 둔다. [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 (2)의 (ii)와 (iii), BF (3)의 (ii), LO (4)의 (i)에 의해 $\mathsf{P}$에 속한다. $w$의 $i$번째 글자를 꼭짓점 $i$의 색으로 읽으면 길이가 $m$인 $w$는 $k$-색칠과 하나씩 대응하고, $R(x, w)$는 그 색칠이 올바르다는 것이다. $|w| = m \le |x|$이므로 (3)을 $s = 1$, $C = d = 1$로 쓴다.
:::

## 예시와 반례

:::example[증명서를 채우기]
$C = d = 1$인 검증기에서 $|x| = 3$이면 증명서의 길이는 $4$ 이하입니다. (2)의 (ii)에서 $C' = 3$, $d' = 1$이므로 $q(3) = 12$입니다. 증명서 $y = 010$은 $z = 010\,1\,00000000$이 되고, 증명서 $y = \varepsilon$은 $1$ 뒤에 $0$이 $11$개 있는 단어가 됩니다. $0$만 $12$개인 단어에는 $1$이 없으므로 어느 증명서에도 대응하지 않습니다.
:::

:::example[합성수의 증명서]
$n = 91$이면 $\operatorname{bin}(91) = 1011011$입니다. $91 = 7 \cdot 13$이므로 $(111, 1101)$이 증명서이고, $(1101, 111)$도 증명서입니다. $n = 97$에는 증명서가 없습니다. $97$이 소수이기 때문입니다. 증명서가 여러 개여도 되고, 하나만 있어도 충분합니다.
:::

:::counterexample[길이의 상한을 아무 함수로나 정하면]
정의에서 $C|x|^d + C$ 대신 다항식으로 유계인 아무 함수 $p$나 허용해 봅시다. $R$을 $|y| = 1$인 쌍 $(x, y) \in \{1\}^* \times \{0, 1\}^*$ 전체라 하고, 수의 집합 $S$를 아무렇게나 골라 $n \in S$이면 $p(n) = 1$, 아니면 $p(n) = 0$으로 정합니다. $p$는 $1$ 이하이고 $R \in \mathsf{P}$입니다. 그런데 $|y| \le p(|x|)$이고 $R(x, y)$인 $y$가 있는 것은 정확히 $|x| \in S$일 때입니다. 곧 $\{1\}$ 위의 모든 언어가 이 모임에 들어옵니다. $S$에 대한 정보가 $R$이 아니라 $p$에 숨어 있기 때문입니다. 그래서 정의에서는 상한을 계산할 수 있는 꼴로 정하고, 일반적인 $p$를 쓰는 (2)의 (iii)에서는 관계 $R$ 스스로가 긴 증명서를 거르게 합니다.
:::

:::counterexample[틀린 증명서는 아니오의 증명이 아니다]
$n = 91$에 대하여 $(11, 11110)$을 내면 $3 \cdot 30 = 90$이므로 확인을 통과하지 못합니다. 그래도 $91$은 합성수입니다. $R(x, y)$가 성립하지 않는 $y$ 하나는 $x \notin L$을 뜻하지 않습니다. $x \notin L$은 길이가 상한 이하인 모든 $y$에서 $R(x, y)$가 성립하지 않는다는 뜻입니다.
:::

## 확인 질문

:::check[NP 는 다항 시간에 풀 수 없는 문제의 모임일까요?]
아닙니다. (4)에 의해 다항 시간에 풀 수 있는 언어도 모두 $\mathsf{NP}$에 속합니다. $\mathsf{NP}$는 답이 "예"일 때 그것을 다항 시간에 확인할 수 있다는 뜻입니다. $\mathsf{NP}$에 다항 시간에 풀 수 없는 언어가 있는지가 바로 $\mathsf{P} \ne \mathsf{NP}$인지를 묻는 물음입니다.
:::

:::check[증명서의 길이를 제한하지 않으면 무엇이 달라질까요?]
$R(x, y)$는 $|x| + |y|$의 다항식만큼의 시간에 확인합니다. $y$가 $x$보다 훨씬 길어도 된다면 $x$만으로 보면 아주 오래 걸리는 확인도 허용됩니다. 예를 들어 어떤 튜링 기계가 $x$에서 멈춘다는 것은 "$|y|$걸음 안에 멈춘다"인 $y$가 있다는 것이고, 이 관계는 다항 시간에 확인할 수 있습니다. 그러니 제한이 없으면 멈추는지를 묻는 문제까지 들어옵니다.
:::
