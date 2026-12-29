---
title: 다항 시간 환원
title_en: Polynomial-Time Reduction
aliases: [다항 시간 다대일 환원, 카프 환원, 환원, 아래로 닫힌 모임, polynomial-time many-one reduction, Karp reduction, polynomial-time reducibility, closed under reductions]
kind: definition
field: computer-science
msc: ["68Q15", "68Q17"]
level: undergrad
summary: 다항 시간 함수로 단어를 옮겨 한 언어에 속하는지 묻는 물음을 다른 언어에 속하는지 묻는 물음으로 바꾸는 것을 다항 시간 환원이라 한다. 환원은 이어 붙일 수 있고 여집합끼리도 환원한다. P, NP, coNP, EXP 는 모두 환원에 대하여 아래로 닫혀 있다. 공집합과 전체 언어로 환원되는 언어가 무엇인지 정하고, 어느 언어든 0 과 1 위의 언어와 서로 환원된다는 것을 증명한다.
requires: [polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-binary-arithmetic, time-and-space-of-a-turing-machine, formal-language, reversal-and-homomorphisms-of-regular-languages, class-np, exponential-time, many-one-reduction, partial-recursive-function, turing-machines-and-partial-recursive-functions, prime-number, well-ordering-principle]
sources:
  - ref: afp-cook-levin
    loc: "NP.thy:108–118 (reducible), 562 (reducible_refl), 590 (reducible_trans), 646 (P_closed_reduction)"
    checked: original
    note: "정의와 (2), (4)의 P 에 해당한다. 출처는 이 관계를 다항 시간 다대일 환원이라 부른다."
  - ref: barak-introduction-tcs
    loc: "lec_12_NP.md:94 (#reduction-def), 107 (#reductionsandP), 156 (#transitiveex); lec_13_Cook_Levin.md:219 (#reductionnpex)"
    checked: original
    note: "출처는 {0,1} 위의 함수 사이의 환원으로 정의한다. P 로 내려오는 것, 추이, NP 로 내려오는 것이 모두 풀이가 있는 연습문제이다. NP 의 증명에서 증명서를 그대로 두고 옮긴 단어로 확인하는 것이 같다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/NP/Witness.lean:259 (PolyTimeReducible.mem_NP), 279 (PolyTimeReducible.mem_coNP); Complexity/Computability/Complexity/Reduction.lean:151 (PolyTimeReducible), 222 (refl), 228 (trans), 233 (mem_P), 238 (compl); Complexity/Computability/Complexity/Classes/EXP.lean:229 (PolyTimeReducible.mem_EXP)"
    checked: original
    note: "(2), (3)과 (4)의 P, NP, coNP, EXP 에 해당한다. 출처는 EXP 를 함수와 결정하는 기계의 합성으로 증명하고, 이 항목은 채운 언어로 증명한다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:25781 (Polynomial-time reducibility), 25818 (Reductions transfer tractability), 25841 (Transitivity), 25865 (Closure of P and NP downward), 25879 (A reduction in the wrong direction proves nothing), 26356 (A subtle wrong reduction)"
    checked: original
    note: "추이 뒤의 설명에 공집합과 전체가 아닌 P 의 언어는 모두 서로 환원된다는 말이 있다. (5)의 (ii)가 이에 해당한다. 26356 행은 원소가 아닌 단어가 원소로 가서 환원이 아닌 항등함수의 예로, 예인 쪽만 맞는 함수의 반례와 같은 발상이다. 25879 행은 환원의 방향을 거꾸로 하면 어려움을 알 수 없다는 예로, 쉬운 언어에서 온 환원의 반례와 같은 발상이다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:703 (Reduktion), 714 (Polynomialzeit-Reduktion), 720 (Übertragbarkeit bei Polynomialzeit-Reduktionen)"
    checked: original
    note: "두 언어의 알파벳이 다를 수 있게 정의하는 것이 이 항목과 같다."
  - ref: coq-library-complexity
    loc: "theories/Complexity/NP.v:167 (reducesPolyMO), 189 (reducesPolyMO_reflexive), 198 (reducesPolyMO_transitive), 217 (red_inNP)"
    checked: original
    note: "다항 시간에 계산되고 원소인지가 그대로 옮겨지는 함수로 환원을 정의하는 것이 이 항목과 같다. 출처의 함수는 단어가 아니라 부호화할 수 있는 대상 사이의 함수이고, 시간은 람다 계산 L 에서 잰다. (2)와 (4)의 NP 에 해당하며, NP 의 증명에서 증명서를 그대로 두고 옮긴 대상으로 확인하는 것이 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어, 언어, 여집합은 [[formal-language|언어와 언어의 연산]], $\mathsf{NP}$와 $\mathsf{coNP}$는 [[class-np|증명서와 NP]], $\mathsf{EXP}$는 [[exponential-time|지수 시간과 NP]]의 것이다. $A$, $A'$, $B$, $B'$, $E$는 입력 알파벳이다.

**다항 시간 환원.** $L \subseteq A^*$, $K \subseteq B^*$라 하자. $\mathsf{FP}$의 원소인 함수 $f : A^* \to B^*$가 모든 $x \in A^*$에서 "$x \in L$인 것은 정확히 $f(x) \in K$일 때이다"를 만족하면, $f$가 $A$ 위의 언어 $L$을 $B$ 위의 언어 $K$로 **다항 시간에 환원한다**(polynomial-time reduces)고 한다. 이런 $f$가 있으면 $L$이 $K$로 **다항 시간에 환원된다**고 하고
$$
L \le_{\mathrm{p}} K
$$
로 쓴다. 이 기호에는 알파벳이 보이지 않으므로, $L \subseteq A^*$, $K \subseteq B^*$처럼 두 알파벳을 먼저 밝히고 쓴다. 알파벳을 바꾸면 어떻게 되는지는 (1)과 (5)의 (i)이 말한다. $L \le_{\mathrm{p}} K$이고 $K \le_{\mathrm{p}} L$이면 $L$과 $K$가 **서로 환원된다**고 한다.

**아래로 닫힌 모임.** 언어의 모임 $\mathcal{D}$가 (다항 시간 환원에 대하여) **아래로 닫혀 있다**(closed under polynomial-time reductions)는 것은, 모든 입력 알파벳 $A$, $B$와 $L \subseteq A^*$, $K \subseteq B^*$에 대하여 $L \le_{\mathrm{p}} K$이고 $K \in \mathcal{D}$이면 $L \in \mathcal{D}$라는 것이다.

다음이 성립한다. $L \subseteq A^*$, $K \subseteq B^*$이다.

1. (알파벳) $L \le_{\mathrm{p}} K$이고, $L \subseteq A'^*$, $K \subseteq B'^*$, $K \ne B'^*$이라 하자. 그러면 $A'$ 위의 언어 $L$도 $B'$ 위의 언어 $K$로 다항 시간에 환원된다.
2. (반사와 추이) $L \le_{\mathrm{p}} L$이다. $f$가 $L$을 $K$로, $g$가 $K$를 $J \subseteq E^*$로 다항 시간에 환원하면, $x$에서 값이 $g(f(x))$인 함수는 $L$을 $J$로 다항 시간에 환원한다. 따라서 $L \le_{\mathrm{p}} K$이고 $K \le_{\mathrm{p}} J$이면 $L \le_{\mathrm{p}} J$이다.
3. (여집합) $f$가 $L$을 $K$로 다항 시간에 환원하면 같은 $f$가 $A^* - L$을 $B^* - K$로 다항 시간에 환원한다. 따라서 $L \le_{\mathrm{p}} K$인 것은 정확히 $A^* - L \le_{\mathrm{p}} B^* - K$일 때이다.
4. (아래로 닫힌 모임) $\mathsf{P}$, $\mathsf{NP}$, $\mathsf{coNP}$, $\mathsf{EXP}$는 모두 아래로 닫혀 있다.
5. (공집합과 전체)
   - (i) $L \le_{\mathrm{p}} \emptyset$인 것은 정확히 $L = \emptyset$일 때이다. $L \le_{\mathrm{p}} B^*$인 것은 정확히 $L = A^*$일 때이다.
   - (ii) $L \in \mathsf{P}$이고 $K \ne \emptyset$, $K \ne B^*$이면 $L \le_{\mathrm{p}} K$이다.
   - (iii) $A$ 위의 언어 $\emptyset$에 대하여 $\emptyset \le_{\mathrm{p}} K$인 것은 정확히 $K \ne B^*$일 때이다. $A^* \le_{\mathrm{p}} K$인 것은 정확히 $K \ne \emptyset$일 때이다.
6. ($0$과 $1$로 옮기기) $m \ge 1$이고 $\varphi$가 $A$에서 $\{0, 1\}$ 위의 길이 $m$인 단어 전체의 집합으로 가는 단사라 하자. 이것을 늘린 [[reversal-and-homomorphisms-of-regular-languages|준동형]] $\varphi : A^* \to \{0, 1\}^*$도 같은 글자로 쓰고, $\varphi(L) = \{\varphi(x) : x \in L\}$이다.
   - (i) 입력 알파벳 $A$마다 이런 $m$과 $\varphi$가 있다. $A = \emptyset$이어도 된다.
   - (ii) $\varphi$는 $L$을 $\varphi(L) \subseteq \{0, 1\}^*$로 다항 시간에 환원한다.
   - (iii) $L \ne A^*$이면 $\varphi(L) \le_{\mathrm{p}} L$이다.
   - (iv) $\mathcal{D}$가 아래로 닫혀 있으면, $L \in \mathcal{D}$인 것은 정확히 $\varphi(L) \in \mathcal{D}$일 때이다. $L = A^*$일 때도 그렇다.
   - (v) $L$과 서로 환원되는 언어 $L' \subseteq \{0, 1\}^*$가 있다. $L \ne A^*$이면 $L' = \varphi(L)$, $L = A^*$이면 $L' = \{0, 1\}^*$로 둘 수 있다.
7. (다대일 환원) $X$, $Y$가 수의 집합이라 하자. $\{1\}$ 위의 언어 $\{1^x : x \in X\}$가 $\{1\}$ 위의 언어 $\{1^y : y \in Y\}$로 다항 시간에 환원되면, [[many-one-reduction|다대일 환원]]의 뜻으로 $X \le_{\mathrm{m}} Y$이다.
:::

:::english
$\mathsf{FP}$ and $\mathsf{P}$ are as in "polynomial-time function", numbers and input alphabets as in "time and space of a Turing machine", words, languages and complements as in "languages and operations on languages", $\mathsf{NP}$ and $\mathsf{coNP}$ as in "certificates and the class NP", and $\mathsf{EXP}$ as in "exponential time and NP". $A$, $A'$, $B$, $B'$, $E$ are input alphabets.

**Polynomial-time reductions.** Let $L \subseteq A^*$ and $K \subseteq B^*$. If a function $f : A^* \to B^*$ in $\mathsf{FP}$ satisfies "$x \in L$ if and only if $f(x) \in K$" for all $x \in A^*$, we say that $f$ **polynomial-time reduces** the language $L$ over $A$ to the language $K$ over $B$. If there is such an $f$, we say that $L$ is **polynomial-time reducible** to $K$ and write
$$
L \le_{\mathrm{p}} K.
$$
Since the alphabets do not appear in this notation, the two alphabets are declared first, as in $L \subseteq A^*$, $K \subseteq B^*$. What happens when the alphabets are changed is stated in (1) and in (5)(i). If $L \le_{\mathrm{p}} K$ and $K \le_{\mathrm{p}} L$, we say that $L$ and $K$ are **reducible to each other**.

**Classes closed under reductions.** A class $\mathcal{D}$ of languages is **closed under polynomial-time reductions** (closed downward) if for all input alphabets $A$, $B$ and all $L \subseteq A^*$, $K \subseteq B^*$, $L \le_{\mathrm{p}} K$ and $K \in \mathcal{D}$ imply $L \in \mathcal{D}$.

The following hold, where $L \subseteq A^*$ and $K \subseteq B^*$.

1. (Alphabets) Let $L \le_{\mathrm{p}} K$, and let $L \subseteq A'^*$, $K \subseteq B'^*$, $K \ne B'^*$. Then the language $L$ over $A'$ is also polynomial-time reducible to the language $K$ over $B'$.
2. (Reflexivity and transitivity) $L \le_{\mathrm{p}} L$. If $f$ polynomial-time reduces $L$ to $K$ and $g$ polynomial-time reduces $K$ to $J \subseteq E^*$, then the function with value $g(f(x))$ at $x$ polynomial-time reduces $L$ to $J$. Hence $L \le_{\mathrm{p}} K$ and $K \le_{\mathrm{p}} J$ imply $L \le_{\mathrm{p}} J$.
3. (Complements) If $f$ polynomial-time reduces $L$ to $K$, then the same $f$ polynomial-time reduces $A^* - L$ to $B^* - K$. Hence $L \le_{\mathrm{p}} K$ if and only if $A^* - L \le_{\mathrm{p}} B^* - K$.
4. (Classes closed under reductions) $\mathsf{P}$, $\mathsf{NP}$, $\mathsf{coNP}$ and $\mathsf{EXP}$ are all closed under polynomial-time reductions.
5. (The empty language and the full language)
   - (i) $L \le_{\mathrm{p}} \emptyset$ if and only if $L = \emptyset$. $L \le_{\mathrm{p}} B^*$ if and only if $L = A^*$.
   - (ii) If $L \in \mathsf{P}$ and $K \ne \emptyset$, $K \ne B^*$, then $L \le_{\mathrm{p}} K$.
   - (iii) For the language $\emptyset$ over $A$, $\emptyset \le_{\mathrm{p}} K$ if and only if $K \ne B^*$. $A^* \le_{\mathrm{p}} K$ if and only if $K \ne \emptyset$.
6. (Passing to $0$ and $1$) Let $m \ge 1$ and let $\varphi$ be an injection from $A$ into the set of all words of length $m$ over $\{0, 1\}$. The homomorphism $\varphi : A^* \to \{0, 1\}^*$ extending it is denoted by the same letter, and $\varphi(L) = \{\varphi(x) : x \in L\}$.
   - (i) For every input alphabet $A$ there are such $m$ and $\varphi$. $A = \emptyset$ is allowed.
   - (ii) $\varphi$ polynomial-time reduces $L$ to $\varphi(L) \subseteq \{0, 1\}^*$.
   - (iii) If $L \ne A^*$, then $\varphi(L) \le_{\mathrm{p}} L$.
   - (iv) If $\mathcal{D}$ is closed under polynomial-time reductions, then $L \in \mathcal{D}$ if and only if $\varphi(L) \in \mathcal{D}$. This also holds for $L = A^*$.
   - (v) There is a language $L' \subseteq \{0, 1\}^*$ such that $L$ and $L'$ are reducible to each other. One can take $L' = \varphi(L)$ if $L \ne A^*$ and $L' = \{0, 1\}^*$ if $L = A^*$.
7. (Many-one reductions) Let $X$, $Y$ be sets of numbers. If the language $\{1^x : x \in X\}$ over $\{1\}$ is polynomial-time reducible to the language $\{1^y : y \in Y\}$ over $\{1\}$, then $X \le_{\mathrm{m}} Y$ in the sense of "many-one reduction".
:::

## 직관

외국어로 된 질문을 받았는데 그 언어를 모른다고 합시다. 질문을 한국어로 정확히 옮겨 줄 수 있는 사람과, 한국어 질문에 답할 수 있는 사람이 있으면 됩니다. 옮기는 사람은 답을 몰라도 됩니다. 지켜야 할 것은 하나, 원래 질문의 답이 "예"이면 옮긴 질문의 답도 "예"이고 "아니오"이면 "아니오"여야 한다는 것입니다. 환원 $f$가 하는 일이 이 번역입니다. $x \in L$인지 묻는 질문을 $f(x) \in K$인지 묻는 질문으로 바꿉니다.

$L \le_{\mathrm{p}} K$는 "$L$이 $K$보다 어렵지 않다"로 읽습니다. $K$에 답하는 방법이 있으면 그것을 빌려 $L$에도 답할 수 있기 때문입니다. (4)가 이 말을 정확히 적은 것입니다. $\mathsf{P}$만이 아니라 $\mathsf{NP}$, $\mathsf{coNP}$, $\mathsf{EXP}$도 $K$에서 $L$로 내려옵니다. $f$가 긴 단어를 만들어도 그 길이는 다항식 이하이므로, 다항식에 다항식을 넣은 시간이면 충분합니다.

환원에는 번역한 질문을 **한 번만** 하고 받은 답을 **뒤집지 않는다**는 제한이 있습니다. 그래서 $L$이 자기 여집합으로 환원되는지는 저절로 정해지지 않습니다. 계산 가능성 강의의 다대일 환원과 같은 생각이고, 다른 점은 옮기는 함수에 시간의 제한이 붙는다는 것뿐입니다. (7)은 다항 시간 환원이 다대일 환원이기도 하다는 말입니다. 다대일 환원의 정의에는 걸음 수에 대한 조건이 없습니다.

(5)는 쉬운 언어들 사이의 이야기입니다. $L \in \mathsf{P}$이면 번역하는 사람이 스스로 답을 알아내어, 답이 "예"인 질문 하나와 "아니오"인 질문 하나 가운데 맞는 것을 건네면 됩니다. 그러려면 $K$에 "예"인 단어와 "아니오"인 단어가 모두 있어야 합니다. 공집합과 전체 언어에는 둘 가운데 하나가 없습니다.

(6)은 뒤에서 알파벳을 신경 쓰지 않으려고 둔 것입니다. 글자마다 같은 길이의 $0$, $1$의 단어를 정해 두고 바꿔 적으면 됩니다. 되돌아올 때는 어느 글자의 부호도 아닌 토막이 섞인 단어를 만날 수 있습니다. 그런 단어는 $\varphi(L)$에 속하지 않으므로 $L$에 속하지 않는 단어로 보내야 하고, 그래서 (iii)에 $L \ne A^*$라는 조건이 있습니다.

## 성질의 증명

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[class-np|증명서와 NP]]의 번호는 "NP", [[exponential-time|지수 시간과 NP]]의 번호는 "EX"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 합성, 자리 바꾸기, 경우 나누기, 논리 연산은 CL (1)–(4)에 의한다.

**(1)** $f : A^* \to B^*$가 $L$을 $K$로 환원한다고 하자. $K \ne B'^*$이므로 $v \in B'^* - K$를 하나 잡는다. PF (4)에 의해 $f$를 $(B \cup B')^*$로 가는 함수로 보아도 $\mathsf{FP}$의 원소이고, CL (6)에 의해 $A^*$에서 $f$와 같고 다른 곳에서 값이 $v$인 함수 $h : (A \cup A')^* \to (B \cup B')^*$도 $\mathsf{FP}$의 원소이다. PF (6)의 (iv)와 CL (6)에 의해 $B'^*$는 $(B \cup B')^*$의 부분집합으로서 $\mathsf{P}$에 속한다. $x \in A'^*$에서 $h(x) \in B'^*$이면 $g(x) = h(x)$, 아니면 $g(x) = v$로 정한다. PF (4)에 의해 $g : A'^* \to B'^*$는 $\mathsf{FP}$의 원소이다.

$x \in L$이면 $x \in A^*$이고 $h(x) = f(x) \in K \subseteq B'^*$이므로 $g(x) = f(x) \in K$이다. $x \in A'^*$이고 $x \notin L$이라 하자. $x \in A^*$이면 $h(x) = f(x) \notin K$이고, $x \notin A^*$이면 $h(x) = v \notin K$이다. $g(x)$는 $h(x)$이거나 $v$이므로 $g(x) \notin K$이다.

**(2)** PF (6)의 (ii)에 의해 $A^*$의 항등함수는 $\mathsf{FP}$의 원소이고, $L$을 $L$로 환원한다. $x \in L$인 것은 정확히 $f(x) \in K$일 때이고, 이것은 정확히 $g(f(x)) \in J$일 때이다. CL (1)에 의해 이 함수는 $\mathsf{FP}$의 원소이다.

**(3)** $x \in L$인 것과 $f(x) \in K$인 것이 같으므로 그 부정인 $x \in A^* - L$과 $f(x) \in B^* - K$도 같다. 둘째 문장의 거꾸로 방향은 $A^* - L$과 $B^* - K$에 첫 문장을 쓴 것이다.

**(4)** $f$가 $L$을 $K$로 다항 시간에 환원한다고 하자. PF (1)에 의해 다항 상한 $P$가 있어 모든 $x \in A^*$에서 $|f(x)| \le P(|x|)$이다.

*$\mathsf{P}$.* $K \in \mathsf{P}$이면 $L = \{x : f(x) \in K\}$는 CL (4)에 의해 $\mathsf{P}$에 속한다.

*$\mathsf{NP}$.* $K \in \mathsf{NP}$이면 NP (1)에 의해 $B$ 위의 언어 $K$의 검증기 $(R, C, d)$가 있다. $R'(x, y)$를 "$|y| \le C|f(x)|^d + C$이고 $R(f(x), y)$이다"로 정한다. BF (2)의 (iv)와 BF (4)의 (i)에 의해 $R' \in \mathsf{P}$이다. $x \in L$인 것은 정확히 $f(x) \in K$일 때, 곧 $R'(x, y)$인 $y \in \{0, 1\}^*$가 있을 때이다. $p(n) = C \cdot P(n)^d + C$로 두면 $p$는 TS (2)의 (iii)에 의해 다항식으로 유계이고, $R'(x, y)$이면 TS (2)의 (iv)에 의해 $|y| \le C|f(x)|^d + C \le p(|x|)$이다. NP (2)의 (iii)에 의해 $L \in \mathsf{NP}$이다.

*$\mathsf{coNP}$.* $K \in \mathsf{coNP}$이면 NP (6)의 (i)에 의해 $B^* - K \in \mathsf{NP}$이다. (3)과 앞의 결과에 의해 $A^* - L \in \mathsf{NP}$이므로 $L \in \mathsf{coNP}$이다.

*$\mathsf{EXP}$.* $K \in \mathsf{EXP}$이면 EX (3)의 (iii)에 의해 $q(n) = Cn^d + C$로서 $\operatorname{Pad}_q(K) \in \mathsf{P}$인 수 $C$, $d$가 있다. TS (2)의 (iii)과 (iv)에 의해 모든 $n$에서 $q(P(n)) \le q'(n)$인 $q'(n) = C' n^{d'} + C'$이 있다. 그러면 $q(|f(x)|) \le q(P(|x|)) \le q'(|x|)$이다. $\operatorname{Pad}_{q'}(L) \in \mathsf{P}$를 보인다. $x \in A^*$, $u \in \{1\}^*$라 하자. $(x, u) \in \operatorname{Pad}_{q'}(L)$인 것은 정확히 다음 둘이 모두 성립할 때이다.
- (a) $|u| = 2^{q'(|x|)}$이다.
- (b) $s = \min(2^{q(|f(x)|)}, |u|)$일 때 $(f(x), 1^s) \in \operatorname{Pad}_q(K)$이다.

실제로 (a)가 성립하면 $2^{q(|f(x)|)} \le |u|$이므로 $s = 2^{q(|f(x)|)}$이고, (b)는 $f(x) \in K$, 곧 $x \in L$이라는 것이다. BF (2)의 (iv)와 (vi)에 의해 $(x, u)$에서 $1^s$과 $1^{\min(2^{q'(|x|)}, |u| + 1)}$을 값으로 하는 함수는 $\mathsf{FP}$의 원소이다. (a)는 뒤의 값이 $u$와 같다는 것이다. $|u| < |u| + 1$이므로 최솟값이 $|u|$이면 $2^{q'(|x|)} = |u|$이기 때문이다. 따라서 (a)와 (b)는 $\mathsf{P}$에 속하는 관계이고 $\operatorname{Pad}_{q'}(L) \in \mathsf{P}$이다. EX (3)의 (iii)에 의해 $L \in \mathsf{EXP}$이다.

**(5)** (i) $f$가 $L$을 $\emptyset$으로 환원하면 $f(x) \in \emptyset$인 $x$가 없으므로 $L = \emptyset$이다. $f$가 $L$을 $B^*$로 환원하면 모든 $x$에서 $f(x) \in B^*$이므로 $L = A^*$이다. 거꾸로 $L = \emptyset$이면 $\emptyset$으로, $L = A^*$이면 $B^*$로, 값이 늘 $\varepsilon$인 함수가 환원한다. 이 함수는 PF (6)의 (i)에 의해 $\mathsf{FP}$의 원소이다.

(ii) $u \in K$와 $v \in B^* - K$를 하나씩 잡는다. $x \in L$이면 값이 $u$, 아니면 $v$인 함수는 $\mathsf{FP}$의 원소이고 $L$을 $K$로 환원한다.

(iii) $f$가 $A$ 위의 언어 $\emptyset$을 $K$로 환원하면 $f(\varepsilon) \in B^* - K$이므로 $K \ne B^*$이다. 거꾸로 $v \in B^* - K$이면 값이 늘 $v$인 함수가 환원한다. (3)에 의해 $A^* \le_{\mathrm{p}} K$인 것은 정확히 $\emptyset \le_{\mathrm{p}} B^* - K$일 때이고, 이것은 정확히 $B^* - K \ne B^*$, 곧 $K \ne \emptyset$일 때이다.

**(6)** (i) $A = \emptyset$이면 $m = 1$이고 $\varphi$는 빈 함수이다. $A$의 원소가 $m \ge 1$개이면 $a_1, \dots, a_m$으로 늘어놓고 $\varphi(a_i) = 0^{i-1} 1 0^{m-i}$로 둔다. $1$의 자리가 서로 다르므로 단사이다.

(ii) BF (1)의 (iii)에 의해 $\varphi \in \mathsf{FP}$이다. $x \in L$이면 $\varphi(x) \in \varphi(L)$이다. $\varphi(x) \in \varphi(L)$이면 $\varphi(x) = \varphi(x')$인 $x' \in L$이 있고, BF (5)의 (i)에 의해 $\varphi$가 $A^*$에서 단사이므로 $x = x' \in L$이다.

(iii) $A \subseteq A_1$이고 $L \ne A_1^*$인 입력 알파벳 $A_1$이 있으면 $\varphi(L)$이 $A_1$ 위의 언어 $L$로 환원된다는 것을 보인다. $A_1 = A$이면 (iii)이다. $v \in A_1^* - L$을 하나 잡는다. $y \in \{0, 1\}^*$에서 $y \in \varphi(A^*)$이면 $g(y) = \operatorname{unblock}_\varphi(y)$, 아니면 $g(y) = v$로 정한다. BF (5)의 (ii)와 PF (4)에 의해 $g : \{0, 1\}^* \to A_1^*$는 $\mathsf{FP}$의 원소이다. $y = \varphi(x)$이고 $x \in A^*$이면 $g(y) = x$이므로, (ii)에 의해 $y \in \varphi(L)$인 것은 정확히 $g(y) \in L$일 때이다. $y \notin \varphi(A^*)$이면 $y \notin \varphi(L)$이고 $g(y) = v \notin L$이다.

(iv) $\varphi(L) \in \mathcal{D}$이면 (ii)에 의해 $L \in \mathcal{D}$이다. $L \in \mathcal{D}$라 하자. $A$의 어느 원소와도 다르고 $0$ 이상인 정수 $c$를 하나 정하고 $A_1 = A \cup \{c\}$로 둔다. $c \notin A^*$이므로 $L \ne A_1^*$이고, (iii)의 증명에서 보인 대로 $\varphi(L)$은 $A_1$ 위의 언어 $L$로 환원된다. 따라서 $\varphi(L) \in \mathcal{D}$이다.

(v) $L \ne A^*$이면 (ii)와 (iii)이다. $L = A^*$이면 (5)의 (i)에 의해 $A^* \le_{\mathrm{p}} \{0, 1\}^*$이고 $\{0, 1\}^* \le_{\mathrm{p}} A^*$이다.

**(7)** $f : \{1\}^* \to \{1\}^*$가 이 환원이라 하고 수 $x$에서 $g(x) = |f(1^x)|$로 둔다. $f(1^x) = 1^{g(x)}$이다. $f \in \mathsf{FP}$이므로 $1$을 자료 글자로 갖고 모든 $x$에 대하여 $I_M(1^x)$에서 멈추며 그때 마지막 테이프에서 읽는 단어가 $1^{g(x)}$인 튜링 기계 $M$이 있다. [[turing-machines-and-partial-recursive-functions|튜링 기계와 부분 재귀 함수]]의 (2)에 의해 $g$는 부분 재귀 함수이고, 모든 수에서 정의되므로 [[partial-recursive-function|재귀 함수]]이다. $x \in X$인 것은 정확히 $1^{g(x)} \in \{1^y : y \in Y\}$, 곧 $g(x) \in Y$일 때이다. 따라서 $g$가 $X$를 $Y$로 다대일로 환원한다.
:::

## 예시와 반례

:::example[앞에 붙은 영을 떼는 환원]
$\{0, 1\}$ 위의 두 언어를 견줍니다. $L$은 [[prime-number|합성수]] $n$의 이진 표기 $\operatorname{bin}(n)$ 전체이고, $K$는 $\operatorname{val}(x)$가 합성수인 단어 $x$ 전체입니다. $K$에는 $0100$처럼 $0$으로 시작하는 단어도 들어 있습니다.

$K$를 $L$로 환원하려면 $f(x) = \operatorname{bin}(\operatorname{val}(x))$로 둡니다. [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 (1)의 (ii)에 의해 $\mathsf{FP}$의 원소입니다. $f(0100) = 100$입니다. $L$을 $K$로 환원하려면 $x = \operatorname{bin}(\operatorname{val}(x))$일 때 $g(x) = x$, 아닐 때 $g(x) = \varepsilon$으로 둡니다. $\operatorname{val}(\varepsilon) = 0$은 합성수가 아니므로 $0$으로 시작하는 단어는 모두 "아니오"로 옮겨집니다. 이렇게 두 언어는 서로 환원됩니다. 합성수를 알아보는 방법은 어디에도 쓰지 않았습니다.
:::

:::example[글자 셋을 두 자리로]
$A = \{0, 1, \#\}$에서 $\varphi(0) = 00$, $\varphi(1) = 01$, $\varphi(\#) = 10$이라 합시다. $L = \{\#\}$이면 $\varphi(L) = \{10\}$입니다. $\varphi(L)$을 $L$로 환원하는 함수는 $10$을 $\#$로, $0001$을 $01$로 보냅니다. $11$이나 $0$은 $\varphi(A^*)$에 속하지 않으므로 $L$에 속하지 않는 단어, 이를테면 $\varepsilon$으로 보냅니다.
:::

:::counterexample[예인 쪽만 맞는 함수]
앞의 $L$과 $K$에서 항등함수는 $L$을 $K$로 환원하지 않습니다. $x \in L$이면 $x \in K$인 것은 맞습니다. 그러나 $x = 0100$은 $L$의 원소가 아닌데 $K$의 원소입니다. 환원에서는 "예"가 "예"로 가는 것과 "아니오"가 "아니오"로 가는 것을 둘 다 확인해야 합니다.
:::

:::counterexample[전체 언어를 옮길 때]
$A = \{1\}$, $m = 1$, $\varphi(1) = 1$이고 $L = \{1\}^*$이라 합시다. $\varphi(L)$은 $\{0, 1\}$ 위의 언어 $\{1\}^*$이고 $\{0, 1\}^*$ 전체가 아닙니다. (5)의 (i)에 의해 이 언어는 $\{1\}$ 위의 언어 $L$로 환원되지 않습니다. 단어 $0$을 보낼 "아니오"가 $\{1\}^*$에는 없습니다. 알파벳을 넓혀 $L$을 $\{0, 1\}$ 위의 언어로 보면 그런 단어가 생기고 환원도 있습니다.
:::

:::counterexample[쉬운 언어에서 온 환원]
[[turing-machines-and-partial-recursive-functions|튜링 기계와 부분 재귀 함수]]의 (4)에 의해 결정가능 집합이 아닌 수의 집합 $Y$가 있습니다. $K = \{1^y : y \in Y\}$로 둡니다. 같은 항목의 (5)에 의해 $K$를 어떤 시간 안에 결정하는 기계도 없으므로, [[polynomial-time-function|다항 시간 함수]]의 (5)의 (i)에 의해 $K \notin \mathsf{P}$입니다. 이 경우 $K \ne \{1\}^*$입니다. $\{1\}^*$은 $\mathsf{P}$에 속하기 때문입니다. 그러므로 (5)의 (iii)에 의해 $\emptyset \le_{\mathrm{p}} K$이고, $\emptyset \in \mathsf{P}$입니다. $L \le_{\mathrm{p}} K$에서 쉬움은 $K$에서 $L$로만 내려옵니다.
:::

## 확인 질문

:::check[환원하는 함수는 단사여야 할까요?]
아닙니다. $L \in \mathsf{P}$일 때 (5)의 (ii)의 환원은 값이 두 개뿐입니다. 서로 다른 질문을 같은 질문으로 옮겨도 답만 같으면 됩니다. 전사일 필요도 없습니다.
:::

:::check[L 이 K 로 환원되고 L 이 P 에 속하지 않으면 K 에 대해 무엇을 알 수 있을까요?]
$K \notin \mathsf{P}$입니다. $K \in \mathsf{P}$라면 (4)에 의해 $L \in \mathsf{P}$이기 때문입니다. 환원은 이렇게 "어렵다"를 $L$에서 $K$로 옮기는 데에도 쓰입니다.
:::
