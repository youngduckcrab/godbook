---
title: 다항 위계
title_en: The Polynomial Hierarchy
aliases: [다항 시간 위계, PH, 번갈아 놓은 한정 기호, polynomial hierarchy, polynomial-time hierarchy, alternating quantifiers]
kind: definition
field: computer-science
msc: ["68Q15"]
level: undergrad
summary: 길이가 정해진 단어에 대한 "있다"와 "모든"을 번갈아 k 번 쓰고 마지막에 다항 시간 관계를 확인하는 꼴로 적히는 언어를 모아 다항 위계의 k 번째 단을 정의한다. 0번째 단은 P 이고 첫째 단은 NP 와 coNP 이다. 각 단은 합집합, 교집합, 다항 시간 환원에 대하여 닫혀 있고, 위계 전체는 PSPACE 에 포함된다.
requires: [class-np, polynomial-time-reduction, iteration-in-bounded-space, space-complexity-classes, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, time-and-space-of-a-turing-machine, boolean-circuit, formal-language, mathematical-induction]
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/PH.lean:83 (Alternation), 118 (not_alternation), 155 (IsAlternatingVerifier), 195 (SigmaP), 204 (PiP), 211 (PH), 241 (SigmaP_one), 261 (SigmaP_zero), 271, 275, 279, 283 (단 사이의 포함), 322 (PiP_eq_preimage_compl_SigmaP), 334 (PiP_one_eq_coNP); Complexity/Computability/Complexity/Classes/PH/Projection.lean:133 (exists_mem_PiP_of_mem_SigmaP_succ); Complexity/Computability/Complexity/Classes/PH/Closure.lean:177, 181, 185, 191 (교집합과 합집합), 197 (compl_mem_PH); Complexity/Computability/Complexity/Classes/Inclusions.lean:254 (PH_subset_PSPACE)"
    checked: original
    note: "출처는 한정 기호마다 길이의 다항식을 따로 두고, 단 사이의 포함을 길이가 0 인 증명서를 더해 보인다. 이 항목은 모든 증명서의 길이를 같은 식으로 정하고, 길이와 알파벳을 바꾸어도 된다는 것을 (2)에서 증명한다."
  - ref: barak-introduction-tcs
    loc: "lec_14_PvsNP.md:285 (Quantifier elimination 절), 318–325 (가장 작은 회로), 327–328 (체스), 333 (#PH-collapse-thm), 361–367 (부정)"
    checked: original
    note: "출처는 한정 기호를 번갈아 놓은 문장을 다룬다. 같은 함수를 계산하는 더 작은 회로가 있는지를 한정 기호 두 개로 적는 예가 있으며, 이 항목의 예시 '더 작은 회로가 없는 회로'는 그 부정과 같은 발상이다. 예시 '자리가 둘인 작은 놀이'는 정해진 수 안에 이기는 방법이 있는지를 번갈아 놓은 한정 기호로 적는 체스의 예와 같은 발상이다. (1)의 (i)은 출처의 증명에서도 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{FP}$, $\mathsf{P}$, 다항 시간 관계는 [[polynomial-time-function|다항 시간 함수]], 수, 입력 알파벳, 다항식으로 유계는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], $\mathsf{NP}$와 $\mathsf{coNP}$는 [[class-np|증명서와 NP]], 아래로 닫혀 있다는 것은 [[polynomial-time-reduction|다항 시간 환원]], 묶은 단어 $\langle x, y \rangle_c$는 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]], $\mathsf{PSPACE}$는 [[space-complexity-classes|공간 복잡도 모임]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다. $0^0 = 1$이고, $\{0, 1\}^m$은 $\{0, 1\}$ 위의 길이 $m$인 단어 전체의 집합이다. $k$는 수, $A$는 입력 알파벳이다.

**번갈아 놓은 한정 기호.** $Y_1, \dots, Y_k$가 집합이고 $S$가 길이 $k$인 열의 집합이라 하자. 두 조건 $\mathcal{E}(Y_1, \dots, Y_k; S)$와 $\mathcal{U}(Y_1, \dots, Y_k; S)$를 $k$에 대한 재귀로 정한다. $k = 0$이면 둘 다 "빈 열이 $S$의 원소이다"이다. $k \ge 1$이면 $y \in Y_1$에 대하여 $(y, y_2, \dots, y_k) \in S$인 $(y_2, \dots, y_k)$ 전체의 집합을 $S_y$로 쓰고,
- $\mathcal{E}(Y_1, \dots, Y_k; S)$는 "$\mathcal{U}(Y_2, \dots, Y_k; S_y)$인 $y \in Y_1$이 있다",
- $\mathcal{U}(Y_1, \dots, Y_k; S)$는 "모든 $y \in Y_1$에서 $\mathcal{E}(Y_2, \dots, Y_k; S_y)$이다"

로 정한다. 예를 들어 $\mathcal{E}(Y_1, Y_2, Y_3; S)$는 "어떤 $y_1 \in Y_1$이 있어, 모든 $y_2 \in Y_2$마다, $(y_1, y_2, y_3) \in S$인 $y_3 \in Y_3$이 있다"이다.

**위계의 단.** $L \subseteq A^*$라 하자. $R \subseteq A^* \times (\{0, 1\}^*)^k$이 $\mathsf{P}$에 속하고 $C$, $d$가 수라 하자. $x \in A^*$에 대하여 $R(x, y_1, \dots, y_k)$인 $(y_1, \dots, y_k)$ 전체의 집합을 $R_x$로, $\{0, 1\}^{C|x|^d + C}$을 $Y$로 쓴다. 모든 $x \in A^*$에서
$$
\begin{aligned}
&x \in L\text{인 것은 정확히} \\
&\mathcal{E}(\underbrace{Y, \dots, Y}_{k}; R_x)\text{일 때}
\end{aligned}
$$
이면 $(R, C, d)$를 $A$ 위의 언어 $L$의 **$\Sigma_k$-검증기**라 하고, $\mathcal{E}$ 대신 $\mathcal{U}$로 이 조건이 성립하면 **$\Pi_k$-검증기**라 한다. $L \subseteq A^*$인 어떤 입력 알파벳 $A$에 대하여 $A$ 위의 언어 $L$의 $\Sigma_k$-검증기가 있는 언어 $L$ 전체의 모임을 $\Sigma_k^{\mathrm{p}}$, $\Pi_k$-검증기가 있는 언어 $L$ 전체의 모임을 $\Pi_k^{\mathrm{p}}$라 한다. 위 첨자 $\mathrm{p}$는 이름의 일부이고 거듭제곱이 아니다. 어떤 $k$에 대하여 $L \in \Sigma_k^{\mathrm{p}}$인 언어 $L$ 전체의 모임을 $\mathsf{PH}$로 쓰고 **다항 위계**(polynomial hierarchy)라 한다.

다음이 성립한다.

1. (한정 기호의 성질) $Y_1, \dots, Y_k$가 집합, $Y = Y_1 \times \cdots \times Y_k$, $S \subseteq Y$라 하자.
   - (i) (부정) $\mathcal{E}(Y_1, \dots, Y_k; S)$가 아닌 것은 정확히 $\mathcal{U}(Y_1, \dots, Y_k; Y - S)$일 때이고, $\mathcal{U}(Y_1, \dots, Y_k; S)$가 아닌 것은 정확히 $\mathcal{E}(Y_1, \dots, Y_k; Y - S)$일 때이다.
   - (ii) 모든 $Y_i$가 공집합이 아니면, $S = \emptyset$일 때 두 조건은 모두 거짓이고 $S = Y$일 때 모두 참이다.
   - (iii) (쓰지 않는 자리) $Z$가 공집합이 아닌 집합이라 하고, $S \times Z$와 $Z \times S$의 원소를 길이 $k + 1$인 열로 보자. $\mathcal{E}(Y_1, \dots, Y_k, Z; S \times Z)$는 $\mathcal{E}(Y_1, \dots, Y_k; S)$와 같고, $\mathcal{U}$에 대해서도 같다. $\mathcal{E}(Z, Y_1, \dots, Y_k; Z \times S)$는 $\mathcal{U}(Y_1, \dots, Y_k; S)$와 같고, $\mathcal{U}(Z, Y_1, \dots, Y_k; Z \times S)$는 $\mathcal{E}(Y_1, \dots, Y_k; S)$와 같다.
2. (증명서의 범위) $B_1, \dots, B_k$가 입력 알파벳, $R \subseteq A^* \times B_1^* \times \cdots \times B_k^*$과 $D_i \subseteq A^* \times B_i^*$($1 \le i \le k$)이 $\mathsf{P}$에 속하고, $p$가 다항식으로 유계인 함수이며, $D_i(x, y)$이면 늘 $|y| \le p(|x|)$라 하자. $Y_i(x) = \{y \in B_i^* : D_i(x, y)\}$로 두면
   $$
   \begin{aligned}
   &\{x \in A^* : \mathcal{E}(Y_1(x), \dots, Y_k(x); R_x)\} \\
   &\qquad \in \Sigma_k^{\mathrm{p}}, \\
   &\{x \in A^* : \mathcal{U}(Y_1(x), \dots, Y_k(x); R_x)\} \\
   &\qquad \in \Pi_k^{\mathrm{p}}
   \end{aligned}
   $$
   이다. 예를 들어 수 $C$, $d$에 대하여 $D_i(x, y)$를 "$|y| \le C|x|^d + C$이다"로도, "$|y| = C|x|^d + C$이다"로도 잡을 수 있다.
3. (알파벳) $L \subseteq B^*$이고 $B$가 입력 알파벳이라 하자. $L \in \Sigma_k^{\mathrm{p}}$이면 $B$ 위의 언어 $L$의 $\Sigma_k$-검증기가 있고, $L \in \Pi_k^{\mathrm{p}}$이면 $B$ 위의 언어 $L$의 $\Pi_k$-검증기가 있다.
4. (낮은 단) $\Sigma_0^{\mathrm{p}} = \Pi_0^{\mathrm{p}} = \mathsf{P}$이고 $\Sigma_1^{\mathrm{p}} = \mathsf{NP}$, $\Pi_1^{\mathrm{p}} = \mathsf{coNP}$이다.
5. (여집합) $L \subseteq A^*$이면, $L \in \Sigma_k^{\mathrm{p}}$인 것은 정확히 $A^* - L \in \Pi_k^{\mathrm{p}}$일 때이다.
6. (포함 관계) $\Sigma_k^{\mathrm{p}} \cup \Pi_k^{\mathrm{p}} \subseteq \Sigma_{k+1}^{\mathrm{p}} \cap \Pi_{k+1}^{\mathrm{p}}$이다. 따라서 $j \le k$이면 $\Sigma_j^{\mathrm{p}} \subseteq \Sigma_k^{\mathrm{p}}$이고 $\Pi_j^{\mathrm{p}} \subseteq \Pi_k^{\mathrm{p}}$이며, $\mathsf{PH}$는 어떤 $k$에 대하여 $L \in \Pi_k^{\mathrm{p}}$인 언어 $L$ 전체의 모임이기도 하다.
7. (집합 연산) $\Sigma_k^{\mathrm{p}}$, $\Pi_k^{\mathrm{p}}$, $\mathsf{PH}$는 각각 두 언어의 합집합과 교집합에 대하여 닫혀 있다. $L \in \mathsf{PH}$이고 $L \subseteq A^*$이면 $A^* - L \in \mathsf{PH}$이다.
8. (다항 시간 환원) $\Sigma_k^{\mathrm{p}}$, $\Pi_k^{\mathrm{p}}$, $\mathsf{PH}$는 모두 아래로 닫혀 있다.
9. (한정 기호 하나) $E$가 입력 알파벳, $c$가 $A \cup E$의 원소가 아닌 수, $B$가 $A \cup E \cup \{c\} \subseteq B$인 입력 알파벳, $J \subseteq B^*$라 하자. $D \subseteq A^* \times E^*$이 $\mathsf{P}$에 속하고 $p$가 다항식으로 유계인 함수이며 $D(x, y)$이면 늘 $|y| \le p(|x|)$라 하자. $D(x, y)$이고 $\langle x, y \rangle_c \in J$인 $y \in E^*$가 있는 $x \in A^*$ 전체의 언어를 $J^{\exists}$, $D(x, y)$인 모든 $y \in E^*$에서 $\langle x, y \rangle_c \in J$인 $x \in A^*$ 전체의 언어를 $J^{\forall}$로 쓴다.
   - (i) (더하기) $J \in \Pi_k^{\mathrm{p}}$이면 $J^{\exists} \in \Sigma_{k+1}^{\mathrm{p}}$이다. $J \in \Sigma_k^{\mathrm{p}}$이면 $J^{\forall} \in \Pi_{k+1}^{\mathrm{p}}$이다.
   - (ii) (같은 것끼리 합치기) $k \ge 1$이라 하자. $J \in \Sigma_k^{\mathrm{p}}$이면 $J^{\exists} \in \Sigma_k^{\mathrm{p}}$이다. $J \in \Pi_k^{\mathrm{p}}$이면 $J^{\forall} \in \Pi_k^{\mathrm{p}}$이다.
   - (iii) (떼기) $E = \{0, 1\}$이라 하자. $L \subseteq A^*$이고 $L \in \Sigma_{k+1}^{\mathrm{p}}$이면, 수 $C$, $d$와 $\Pi_k^{\mathrm{p}}$에 속하는 $J \subseteq B^*$가 있어, $D(x, y)$를 "$|y| = C|x|^d + C$이다"로 둘 때 $L = J^{\exists}$이다. $L \in \Pi_{k+1}^{\mathrm{p}}$이면 수 $C$, $d$와 $\Sigma_k^{\mathrm{p}}$에 속하는 $J \subseteq B^*$가 있어 같은 꼴의 $D$에 대하여 $L = J^{\forall}$이다.
10. (공간) $\mathsf{PH} \subseteq \mathsf{PSPACE}$이다.

$\Sigma_k^{\mathrm{p}} \ne \Pi_k^{\mathrm{p}}$인 $k$가 있는지, $\mathsf{P} = \mathsf{PH}$인지, $\mathsf{PH} = \mathsf{PSPACE}$인지는 알려지지 않았다.
:::

:::english
$\mathsf{FP}$, $\mathsf{P}$ and polynomial-time relations are as in "polynomial-time functions"; numbers, input alphabets and polynomially bounded functions as in "time and space of a Turing machine"; $\mathsf{NP}$ and $\mathsf{coNP}$ as in "certificates and NP"; being closed under polynomial-time reductions as in "polynomial-time reductions"; the packed word $\langle x, y \rangle_c$ as in "composition and case distinction for polynomial-time functions"; $\mathsf{PSPACE}$ as in "space complexity classes"; words and languages as in "languages and operations on languages". $0^0 = 1$, and $\{0, 1\}^m$ is the set of all words of length $m$ over $\{0, 1\}$. $k$ is a number and $A$ is an input alphabet.

**Alternating quantifiers.** Let $Y_1, \dots, Y_k$ be sets and let $S$ be a set of sequences of length $k$. We define two conditions $\mathcal{E}(Y_1, \dots, Y_k; S)$ and $\mathcal{U}(Y_1, \dots, Y_k; S)$ by recursion on $k$. If $k = 0$, both are "the empty sequence is an element of $S$". If $k \ge 1$, then for $y \in Y_1$ we write $S_y$ for the set of all $(y_2, \dots, y_k)$ with $(y, y_2, \dots, y_k) \in S$, and define
- $\mathcal{E}(Y_1, \dots, Y_k; S)$ to be "there is $y \in Y_1$ with $\mathcal{U}(Y_2, \dots, Y_k; S_y)$",
- $\mathcal{U}(Y_1, \dots, Y_k; S)$ to be "for all $y \in Y_1$ we have $\mathcal{E}(Y_2, \dots, Y_k; S_y)$".

For example, $\mathcal{E}(Y_1, Y_2, Y_3; S)$ is "there is some $y_1 \in Y_1$ such that for every $y_2 \in Y_2$ there is $y_3 \in Y_3$ with $(y_1, y_2, y_3) \in S$".

**The levels of the hierarchy.** Let $L \subseteq A^*$. Let $R \subseteq A^* \times (\{0, 1\}^*)^k$ be in $\mathsf{P}$ and let $C$, $d$ be numbers. For $x \in A^*$ write $R_x$ for the set of all $(y_1, \dots, y_k)$ with $R(x, y_1, \dots, y_k)$, and $Y$ for $\{0, 1\}^{C|x|^d + C}$. If for all $x \in A^*$
$$
\begin{aligned}
&x \in L \text{ if and only if} \\
&\mathcal{E}(\underbrace{Y, \dots, Y}_{k}; R_x),
\end{aligned}
$$
then $(R, C, d)$ is called a **$\Sigma_k$-verifier** for the language $L$ over $A$, and if this condition holds with $\mathcal{U}$ in place of $\mathcal{E}$ it is called a **$\Pi_k$-verifier**. The class of all languages $L$ such that, for some input alphabet $A$ with $L \subseteq A^*$, there is a $\Sigma_k$-verifier for the language $L$ over $A$ is called $\Sigma_k^{\mathrm{p}}$, and the class of all languages $L$ with a $\Pi_k$-verifier in this sense is called $\Pi_k^{\mathrm{p}}$. The superscript $\mathrm{p}$ is part of the name and not a power. The class of all languages $L$ with $L \in \Sigma_k^{\mathrm{p}}$ for some $k$ is written $\mathsf{PH}$ and called the **polynomial hierarchy**.

The following hold.

1. (Properties of the quantifiers) Let $Y_1, \dots, Y_k$ be sets, $Y = Y_1 \times \cdots \times Y_k$ and $S \subseteq Y$.
   - (i) (Negation) $\mathcal{E}(Y_1, \dots, Y_k; S)$ fails if and only if $\mathcal{U}(Y_1, \dots, Y_k; Y - S)$ holds, and $\mathcal{U}(Y_1, \dots, Y_k; S)$ fails if and only if $\mathcal{E}(Y_1, \dots, Y_k; Y - S)$ holds.
   - (ii) If no $Y_i$ is empty, then both conditions are false for $S = \emptyset$ and both are true for $S = Y$.
   - (iii) (Unused places) Let $Z$ be a nonempty set, and regard the elements of $S \times Z$ and $Z \times S$ as sequences of length $k + 1$. $\mathcal{E}(Y_1, \dots, Y_k, Z; S \times Z)$ is equivalent to $\mathcal{E}(Y_1, \dots, Y_k; S)$, and likewise for $\mathcal{U}$. $\mathcal{E}(Z, Y_1, \dots, Y_k; Z \times S)$ is equivalent to $\mathcal{U}(Y_1, \dots, Y_k; S)$, and $\mathcal{U}(Z, Y_1, \dots, Y_k; Z \times S)$ is equivalent to $\mathcal{E}(Y_1, \dots, Y_k; S)$.
2. (Ranges of certificates) Let $B_1, \dots, B_k$ be input alphabets, let $R \subseteq A^* \times B_1^* \times \cdots \times B_k^*$ and $D_i \subseteq A^* \times B_i^*$ ($1 \le i \le k$) be in $\mathsf{P}$, let $p$ be a polynomially bounded function, and suppose that $D_i(x, y)$ always implies $|y| \le p(|x|)$. With $Y_i(x) = \{y \in B_i^* : D_i(x, y)\}$ we have
   $$
   \begin{aligned}
   &\{x \in A^* : \mathcal{E}(Y_1(x), \dots, Y_k(x); R_x)\} \\
   &\qquad \in \Sigma_k^{\mathrm{p}}, \\
   &\{x \in A^* : \mathcal{U}(Y_1(x), \dots, Y_k(x); R_x)\} \\
   &\qquad \in \Pi_k^{\mathrm{p}}.
   \end{aligned}
   $$
   For example, for numbers $C$, $d$ one can take $D_i(x, y)$ to be "$|y| \le C|x|^d + C$" or "$|y| = C|x|^d + C$".
3. (Alphabet) Let $B$ be an input alphabet with $L \subseteq B^*$. If $L \in \Sigma_k^{\mathrm{p}}$, then there is a $\Sigma_k$-verifier for the language $L$ over $B$, and if $L \in \Pi_k^{\mathrm{p}}$, then there is a $\Pi_k$-verifier for the language $L$ over $B$.
4. (Low levels) $\Sigma_0^{\mathrm{p}} = \Pi_0^{\mathrm{p}} = \mathsf{P}$, $\Sigma_1^{\mathrm{p}} = \mathsf{NP}$ and $\Pi_1^{\mathrm{p}} = \mathsf{coNP}$.
5. (Complements) If $L \subseteq A^*$, then $L \in \Sigma_k^{\mathrm{p}}$ if and only if $A^* - L \in \Pi_k^{\mathrm{p}}$.
6. (Inclusions) $\Sigma_k^{\mathrm{p}} \cup \Pi_k^{\mathrm{p}} \subseteq \Sigma_{k+1}^{\mathrm{p}} \cap \Pi_{k+1}^{\mathrm{p}}$. Hence $j \le k$ implies $\Sigma_j^{\mathrm{p}} \subseteq \Sigma_k^{\mathrm{p}}$ and $\Pi_j^{\mathrm{p}} \subseteq \Pi_k^{\mathrm{p}}$, and $\mathsf{PH}$ is also the class of all languages $L$ with $L \in \Pi_k^{\mathrm{p}}$ for some $k$.
7. (Set operations) Each of $\Sigma_k^{\mathrm{p}}$, $\Pi_k^{\mathrm{p}}$ and $\mathsf{PH}$ is closed under unions and intersections of two languages. If $L \in \mathsf{PH}$ and $L \subseteq A^*$, then $A^* - L \in \mathsf{PH}$.
8. (Polynomial-time reductions) $\Sigma_k^{\mathrm{p}}$, $\Pi_k^{\mathrm{p}}$ and $\mathsf{PH}$ are all closed under polynomial-time reductions.
9. (One quantifier) Let $E$ be an input alphabet, $c$ a number that is not an element of $A \cup E$, $B$ an input alphabet with $A \cup E \cup \{c\} \subseteq B$, and $J \subseteq B^*$. Let $D \subseteq A^* \times E^*$ be in $\mathsf{P}$, let $p$ be a polynomially bounded function, and suppose that $D(x, y)$ always implies $|y| \le p(|x|)$. Write $J^{\exists}$ for the language of all $x \in A^*$ for which there is $y \in E^*$ with $D(x, y)$ and $\langle x, y \rangle_c \in J$, and $J^{\forall}$ for the language of all $x \in A^*$ such that $\langle x, y \rangle_c \in J$ for all $y \in E^*$ with $D(x, y)$.
   - (i) (Adding) If $J \in \Pi_k^{\mathrm{p}}$, then $J^{\exists} \in \Sigma_{k+1}^{\mathrm{p}}$. If $J \in \Sigma_k^{\mathrm{p}}$, then $J^{\forall} \in \Pi_{k+1}^{\mathrm{p}}$.
   - (ii) (Merging equal ones) Let $k \ge 1$. If $J \in \Sigma_k^{\mathrm{p}}$, then $J^{\exists} \in \Sigma_k^{\mathrm{p}}$. If $J \in \Pi_k^{\mathrm{p}}$, then $J^{\forall} \in \Pi_k^{\mathrm{p}}$.
   - (iii) (Removing) Let $E = \{0, 1\}$. If $L \subseteq A^*$ and $L \in \Sigma_{k+1}^{\mathrm{p}}$, then there are numbers $C$, $d$ and $J \subseteq B^*$ in $\Pi_k^{\mathrm{p}}$ such that $L = J^{\exists}$ when $D(x, y)$ is "$|y| = C|x|^d + C$". If $L \in \Pi_{k+1}^{\mathrm{p}}$, then there are numbers $C$, $d$ and $J \subseteq B^*$ in $\Sigma_k^{\mathrm{p}}$ such that $L = J^{\forall}$ for $D$ of the same form.
10. (Space) $\mathsf{PH} \subseteq \mathsf{PSPACE}$.

It is not known whether there is $k$ with $\Sigma_k^{\mathrm{p}} \ne \Pi_k^{\mathrm{p}}$, whether $\mathsf{P} = \mathsf{PH}$, or whether $\mathsf{PH} = \mathsf{PSPACE}$.
:::

## 직관

두 사람이 번갈아 수를 두는 놀이를 생각해 봅시다. 놀이판 $x$가 주어지고, 첫째 사람이 $y_1$을 두고, 둘째 사람이 $y_2$를 두고, 이렇게 정해진 횟수 $k$만큼 둡니다. 끝나면 심판이 $x$와 둔 수를 모두 보고 누가 이겼는지 판정합니다. 심판의 규칙이 관계 $R$입니다. 첫째 사람이 상대가 어떻게 두든 이길 수 있다는 것이 "어떤 $y_1$이 있어, 모든 $y_2$마다, 어떤 $y_3$이 있어 …"이고, 이것이 $\mathcal{E}$입니다. 상대가 먼저 두는 놀이에서 그렇다는 것이 $\mathcal{U}$입니다. 한 번에 두는 수의 길이는 놀이판의 크기에 대한 다항식으로 정해져 있고, 심판은 다항 시간에 판정합니다.

$k = 1$이면 상대가 두지 않습니다. 이기는 수 하나를 보여 주면 끝이므로 $\mathsf{NP}$입니다. $k = 2$부터는 이기는 첫 수를 보여 주어도 그것이 정말로 이기는 수인지 다항 시간에 확인하는 방법이 바로 보이지 않습니다. 상대의 응수를 하나씩 다 보기에는 너무 많기 때문입니다. $k$가 커지면 이런 물음이 겹겹이 쌓입니다.

정의에서는 모든 $y_i$의 길이를 같은 식으로 맞추었습니다. 그렇게 하면 쓰기가 간단합니다. 실제로 언어가 어느 단에 있는지 보일 때는 (2)를 씁니다. 수의 길이가 달라도 되고, 다른 알파벳을 써도 되고, "그래프의 색칠인 것"처럼 조건을 붙여도 됩니다. 규칙에 어긋난 단어를 둔 사람은 그 자리에서 진다고 정하면 원래 놀이와 승패가 같아지기 때문입니다. 먼저 어긴 사람이 집니다.

(9)는 단과 단을 잇는 도구입니다. 첫 수 $y$를 놀이판에 적어 넣으면, 남은 것은 한 번 덜 두는 놀이입니다. 그래서 $\Sigma_{k+1}^{\mathrm{p}}$의 물음은 "$\Pi_k^{\mathrm{p}}$의 물음에서 답이 '예'가 되게 하는 $y$가 있는가"입니다. 또 같은 사람이 잇달아 두 번 두는 것은 두 수를 묶어 한 번에 두는 것과 같으므로 단이 올라가지 않습니다.

[[arithmetical-hierarchy|산술 위계]]도 한정 기호를 번갈아 놓아 만들었습니다. 다른 것은 두 가지입니다. 그쪽은 마지막에 재귀 관계를 확인하고 한정 기호가 모든 수를 훑습니다. 여기서는 다항 시간 관계를 확인하고, 길이가 정해진 유한 개의 단어만 훑습니다. 산술 위계에서는 단이 오를 때마다 새로운 관계가 나온다는 것이 [[arithmetical-hierarchy-theorem|증명되어 있습니다]]. 다항 위계에서 단이 오를 때마다 새로운 언어가 나오는지는 알려지지 않았습니다.

## 성질의 증명

:::proof
[[class-np|증명서와 NP]]의 번호는 "NP", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-reduction|다항 시간 환원]]의 번호는 "PR", [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 번호는 "IT"를 붙여 인용한다. 합성, 경우 나누기, 논리 연산, 대입은 CL (1)–(4)에 의하며 다시 적지 않는다. 귀납법은 [[mathematical-induction|수학적 귀납법]]이다. 수 $C$, $d$를 정했을 때 "$|y| \le C|x|^d + C$"와 "$|y| = C|x|^d + C$"가 $\mathsf{P}$에 속한다는 것은 BF (2)의 (iv)와 BF (4)의 (i)이다. $Y_1, \dots, Y_k$를 $\vec{Y}$로, $Y_2, \dots, Y_k$를 $\vec{Y}'$으로 줄여 쓴다.

**(1)** 정의의 두 조건은 $y_i \in Y_i$인 열이 $S$의 원소인지만 본다. 그러므로 $S$가 $Y_1 \times \cdots \times Y_k$의 부분집합이 아니어도 $S \cap (Y_1 \times \cdots \times Y_k)$로 바꾸어 (1)을 쓸 수 있고, 아래에서 $R_x$에 이렇게 쓴다. 세 가지 모두 $k$에 대한 귀납법으로, $\mathcal{E}$와 $\mathcal{U}$에 대하여 함께 보인다. $k \ge 1$이고 $y \in Y_1$이면 $S_y \subseteq Y_2 \times \cdots \times Y_k$이다.

(i) $k = 0$이면 $Y$는 빈 열 하나로 된 집합이므로, 빈 열이 $S$의 원소가 아닌 것과 $Y - S$의 원소인 것은 같다. $k \ge 1$이라 하자. $(Y - S)_y = (Y_2 \times \cdots \times Y_k) - S_y$이다. $\mathcal{E}(\vec{Y}; S)$가 아니라는 것은 모든 $y \in Y_1$에서 $\mathcal{U}(\vec{Y}'; S_y)$가 아니라는 것이고, 귀납 가정에 의해 모든 $y \in Y_1$에서 $\mathcal{E}(\vec{Y}'; (Y - S)_y)$라는 것, 곧 $\mathcal{U}(\vec{Y}; Y - S)$이다. 이것을 $Y - S$에 쓰면 $\mathcal{E}(\vec{Y}; Y - S)$가 아닌 것은 $\mathcal{U}(\vec{Y}; S)$이므로 둘째 말도 성립한다.

(ii) $k = 0$이면 정의이다. $k \ge 1$이고 $S = \emptyset$이면 모든 $y \in Y_1$에서 $S_y = \emptyset$이므로, 귀납 가정에 의해 $\mathcal{U}(\vec{Y}'; S_y)$와 $\mathcal{E}(\vec{Y}'; S_y)$는 거짓이다. 따라서 $\mathcal{E}(\vec{Y}; S)$는 거짓이고, $Y_1 \ne \emptyset$이므로 $\mathcal{U}(\vec{Y}; S)$도 거짓이다. $S = Y$일 때는 (i)에서 나온다.

(iii) 앞의 두 개를 보이자. $k = 0$이면 $S \times Z$는 $S = \emptyset$일 때 $\emptyset$이고 아니면 $Z$ 전체이므로 (ii)에 의한다. $k \ge 1$이면 $(S \times Z)_y = S_y \times Z$이므로 귀납 가정에 의한다. 뒤의 두 개는 $z \in Z$마다 $(Z \times S)_z = S$이고 $Z \ne \emptyset$이라는 것에서 나온다.

**(3)** $L \subseteq A^*$이고 $(R, C, d)$가 $A$ 위의 언어 $L$의 $\Sigma_k$-검증기라 하자. $R$은 $(A \cup B)^* \times (\{0, 1\}^*)^k$의 부분집합으로서도 CL (6)에 의해 $\mathsf{P}$에 속하므로, PF (4)에 의해 $R' = R \cap (B^* \times (\{0, 1\}^*)^k)$는 $B^* \times (\{0, 1\}^*)^k$의 부분집합으로서 $\mathsf{P}$에 속한다. $x \in B^*$라 하자. $x \in A^*$이면 $R'_x = R_x$이다. $x \notin A^*$이면 $x \notin L$이고 $R'_x = \emptyset$이며, $\{0, 1\}^{C|x|^d + C}$은 공집합이 아니므로 (1)의 (ii)에 의해 $\mathcal{E}$의 조건은 거짓이다. 따라서 $(R', C, d)$는 $B$ 위의 언어 $L$의 $\Sigma_k$-검증기이다. (1)의 (ii)는 $\mathcal{U}$에 대해서도 말하므로 $\Pi_k$-검증기일 때도 같은 $R'$이면 된다.

**(5)** $L \subseteq A^*$이고 $R \subseteq A^* \times (\{0, 1\}^*)^k$, $\bar{R} = (A^* \times (\{0, 1\}^*)^k) - R$이라 하자. $R \in \mathsf{P}$인 것과 $\bar{R} \in \mathsf{P}$인 것은 같다. (1)의 (i)에 의해 $(R, C, d)$가 $L$의 $\Sigma_k$-검증기인 것과 $(\bar{R}, C, d)$가 $A^* - L$의 $\Pi_k$-검증기인 것은 같다. (3)에 의해 두 언어가 각 모임에 속하는지는 $A$ 위의 검증기로 판정해도 된다.

**(4)** $k = 0$이면 두 검증기의 조건은 모두 "$x \in L$인 것은 정확히 $R(x)$일 때이다", 곧 $R = L$이다. 따라서 $\Sigma_0^{\mathrm{p}} = \Pi_0^{\mathrm{p}} = \mathsf{P}$이다. $k = 1$이면 $\Sigma_1$-검증기의 조건은 "$x \in L$인 것은 정확히 $|y| = C|x|^d + C$이고 $R(x, y)$인 $y \in \{0, 1\}^*$가 있을 때이다"이다. NP (2)의 (i)에 의해 $\mathsf{NP}$의 언어에는 이런 $R$, $C$, $d$가 있다. 거꾸로 $\Sigma_1$-검증기 $(R, C, d)$가 있으면 "$|y| = C|x|^d + C$이고 $R(x, y)$이다"를 관계로 하고 같은 $C$, $d$를 쓰는 $\mathsf{NP}$의 검증기를 얻는다. 그러므로 $\Sigma_1^{\mathrm{p}} = \mathsf{NP}$이다. $L \subseteq A^*$이면, $L \in \mathsf{coNP}$인 것은 NP (6)의 (i)에 의해 $A^* - L \in \mathsf{NP} = \Sigma_1^{\mathrm{p}}$인 것과 같고, 이것은 (5)를 $A^* - L$에 쓰면 $L \in \Pi_1^{\mathrm{p}}$인 것과 같다.

**(2)** $k = 0$이면 두 언어는 모두 $R \in \mathsf{P}$이므로 (4)이다. $k \ge 1$이라 하자. PR (6)의 (i)에 의해 $i$마다 $m_i \ge 1$과 단사 $\varphi_i : B_i \to \{0, 1\}^{m_i}$이 있다. BF (5)의 준동형 $\varphi_i : B_i^* \to \{0, 1\}^*$과 $\operatorname{unblock}_{\varphi_i}$를 쓴다. $m$을 $m_1, \dots, m_k$ 가운데 가장 큰 수라 하자. TS (2)의 (i), (ii), (iv)에 의해 수 $C, d \ge 1$이 있어 $q(n) = Cn^d + C$가 모든 $n$에서 $m\, p(n) + 1 \le q(n)$을 만족한다. $z \in \{0, 1\}^*$의 끝에 이어진 $0$을 모두 지우고 마지막 글자를 지운 단어를 $\eta(z)$라 하면, BF (3)의 (iv)와 BF (1)의 (ii)에 의해 $\eta \in \mathsf{FP}$이다. $u_i(z) = \operatorname{unblock}_{\varphi_i}(\eta(z))$로 두고, "$|z| = q(|x|)$이고 $z$에 $1$이 나오며 $\eta(z) \in \varphi_i(B_i^*)$이고 $D_i(x, u_i(z))$이다"를 $G_i(x, z)$로 쓴다. BF (1)의 (iv)와 BF (5)의 (ii)에 의해 $G_i \in \mathsf{P}$이다. $G_i(x, z)$이면 $u_i(z) \in Y_i(x)$이다. 거꾸로 $y \in Y_i(x)$이면 $|\varphi_i(y)| \le m\, p(|x|) < q(|x|)$이므로 $z = \varphi_i(y)\, 1\, 0^{q(|x|) - |\varphi_i(y)| - 1}$이 있고, $\eta(z) = \varphi_i(y)$이므로 $G_i(x, z)$이고 $u_i(z) = y$이다.

$\mathcal{E}$의 경우 $i$가 홀수이면 $i$번째 자리를 "있다"의 자리, 짝수이면 "모든"의 자리라 하고, $\mathcal{U}$의 경우 거꾸로 부른다. $R'(x, z_1, \dots, z_k)$를 다음으로 정한다. 모든 $i$에서 $G_i(x, z_i)$이면 $R(x, u_1(z_1), \dots, u_k(z_k))$이다. 아니면 $G_i(x, z_i)$가 아닌 가장 작은 $i$를 잡아, $i$번째 자리가 "모든"의 자리이면 참, "있다"의 자리이면 거짓이다. $R' \in \mathsf{P}$이다. $Z = \{0, 1\}^{q(|x|)}$이라 할 때 다음을 보이면 $(R', C, d)$가 구하는 검증기이다.
$$
\begin{aligned}
&\mathcal{E}(Z, \dots, Z; R'_x)\text{인 것은 정확히} \\
&\mathcal{E}(Y_1(x), \dots, Y_k(x); R_x)\text{일 때이다}
\end{aligned}
$$
$\mathcal{U}$로 정한 $R'$에 대해서도 같은 말을 함께 보인다. $x$를 고정하고, 자리의 수 $k$와 $D_i$, $B_i$, 열의 집합 $R_x$를 임의로 두어 $k$에 대한 귀납법을 쓴다. 이때 $q$와 $u_i$, $G_i$는 그대로 두고, $R_x$ 대신 아무 집합 $S$를 써도 $R'_x$에 해당하는 집합 $S'$을 같은 방법으로 정한다. $k = 0$이면 $S'$과 $S$에 빈 열이 속하는지는 같다. $k \ge 1$이라 하자. $z \in Z$가 $G_1(x, z)$를 만족하지 않으면, $\mathcal{E}$의 경우 $S'_z$는 $Z^{k-1}$의 원소를 갖지 않고 $\mathcal{U}$의 경우 $Z^{k-1}$ 전체를 포함한다. $Z \ne \emptyset$이므로 (1)의 (ii)에 의해 $\mathcal{E}$의 경우 $\mathcal{U}(Z, \dots, Z; S'_z)$는 거짓이고, $\mathcal{U}$의 경우 $\mathcal{E}(Z, \dots, Z; S'_z)$는 참이다. 곧 이런 $z$는 "있다"의 자리에서 도움이 되지 않고 "모든"의 자리에서 방해가 되지 않는다. $G_1(x, z)$이면 $S'_z$는 둘째 자리부터의 자료와 $S_{u_1(z)}$에서 같은 방법으로 정한 집합이다. 첫 자리의 이름이 바뀌므로 $\mathcal{E}$와 $\mathcal{U}$가 맞바뀌고, 귀납 가정에 의해 $\mathcal{U}(Z, \dots, Z; S'_z)$는 $\mathcal{U}(Y_2(x), \dots, Y_k(x); S_{u_1(z)})$와 같다. $\mathcal{E}$와 $\mathcal{U}$를 맞바꾼 말도 같다. $G_1(x, z)$인 $z \in Z$에서의 $u_1(z)$ 전체는 $Y_1(x)$이므로 두 경우 모두 구하는 결론이 나온다.

끝의 예는 $p(n) = Cn^d + C$로 두면 된다.

**(6)** $L \in \Sigma_k^{\mathrm{p}}$이고 $(R, C, d)$가 $A$ 위의 언어 $L$의 $\Sigma_k$-검증기라 하자. $\{0, 1\}^{C|x|^d + C} \ne \emptyset$이므로 (1)의 (iii)에 의해, $R(x, y_1, \dots, y_k)$를 $(x, y_1, \dots, y_{k+1})$의 관계로 본 것은 $L$의 $\Sigma_{k+1}$-검증기를 주고, $R(x, y_2, \dots, y_{k+1})$은 $L$의 $\Pi_{k+1}$-검증기를 준다. 두 관계는 CL (2)에 의해 $\mathsf{P}$에 속한다. $L \in \Pi_k^{\mathrm{p}}$이면 $A^* - L \in \Sigma_k^{\mathrm{p}}$이므로 $A^* - L \in \Pi_{k+1}^{\mathrm{p}} \cap \Sigma_{k+1}^{\mathrm{p}}$이고, (5)에 의해 $L \in \Sigma_{k+1}^{\mathrm{p}} \cap \Pi_{k+1}^{\mathrm{p}}$이다. 나머지는 이것을 되풀이해 쓴 것이다.

**(7)** $L_1, L_2 \in \Sigma_k^{\mathrm{p}}$라 하자. (3)에 의해 한 입력 알파벳 $A$ 위의 $\Sigma_k$-검증기 $(R_1, C_1, d_1)$, $(R_2, C_2, d_2)$가 있다. $p_j(n) = C_j n^{d_j} + C_j$라 하자. $B_i = \{0, 1, 2\}$로 두고, $D_i(x, w)$를 "$w$는 $\{0, 1\}^* \times \{0, 1\}^*$의 원소를 $2$로 묶은 단어이고 $|\operatorname{part}_1(w)| = p_1(|x|)$, $|\operatorname{part}_2(w)| = p_2(|x|)$이다"로, $R(x, w_1, \dots, w_k)$를 $R_1(x, \operatorname{part}_1(w_1), \dots, \operatorname{part}_1(w_k))$이고 $R_2(x, \operatorname{part}_2(w_1), \dots, \operatorname{part}_2(w_k))$라는 것으로 정한다. CL (8)의 (i)에 의해 모두 $\mathsf{P}$에 속하고, $D_i(x, w)$이면 $|w| = p_1(|x|) + p_2(|x|) + 1$이다. (2)에 의해 다음만 보이면 $L_1 \cap L_2 \in \Sigma_k^{\mathrm{p}}$이다. $Y = \{0, 1\}^{p_1(|x|)}$, $Z = \{0, 1\}^{p_2(|x|)}$이고 $S$, $T$가 길이 $k$인 열의 집합일 때, $(y_1, \dots, y_k) \in S$이고 $(z_1, \dots, z_k) \in T$인 $((y_1, z_1), \dots, (y_k, z_k))$ 전체를 $S \otimes T$라 하면
$$
\begin{aligned}
&\mathcal{E}(Y \times Z, \dots, Y \times Z; S \otimes T) \\
&\text{인 것은 정확히 } \mathcal{E}(Y, \dots, Y; S) \\
&\text{이고 } \mathcal{E}(Z, \dots, Z; T)\text{일 때이다.}
\end{aligned}
$$
이것을 $\mathcal{U}$에 대한 같은 말과 함께 $k$에 대한 귀납법으로 보인다. $k = 0$이면 정의이다. $k \ge 1$이면 $(S \otimes T)_{(y, z)} = S_y \otimes T_z$이므로 귀납 가정에 의해, 어떤 조건 $P(y)$, $P'(z)$에 대하여 "$P(y)$이고 $P'(z)$인 $(y, z)$가 있다"와 "모든 $(y, z)$에서 $P(y)$이고 $P'(z)$이다"를 나누는 일이 된다. 앞의 것은 $P(y)$인 $y$가 있고 $P'(z)$인 $z$가 있다는 것과 같다. 뒤의 것은 $Y$와 $Z$가 공집합이 아니므로 모든 $y$에서 $P(y)$이고 모든 $z$에서 $P'(z)$라는 것과 같다.

$\mathcal{U}$에 대한 말에서 $\Pi_k^{\mathrm{p}}$도 교집합에 대하여 닫혀 있다. $A^* - (L_1 \cup L_2) = (A^* - L_1) \cap (A^* - L_2)$이므로 (5)에 의해 두 모임은 합집합에 대해서도 닫혀 있다. $L_1, L_2 \in \mathsf{PH}$이면 (6)에 의해 둘 다 $\Sigma_k^{\mathrm{p}}$에 속하는 $k$가 있다. $L \in \Sigma_k^{\mathrm{p}}$이고 $L \subseteq A^*$이면 (5)와 (6)에 의해 $A^* - L \in \Pi_k^{\mathrm{p}} \subseteq \Sigma_{k+1}^{\mathrm{p}}$이다.

**(8)** $f : A^* \to B^*$가 $L \subseteq A^*$를 $K \subseteq B^*$로 다항 시간에 환원하고 $K \in \Sigma_k^{\mathrm{p}}$라 하자. (3)에 의해 $B$ 위의 언어 $K$의 $\Sigma_k$-검증기 $(R, C, d)$가 있다. $D_i(x, y)$를 "$|y| = C|f(x)|^d + C$이다"로 두면, $x \in L$인 것은 정확히 $\mathcal{E}(Y_1(x), \dots, Y_k(x); R_{f(x)})$일 때이다. $D_i$와 관계 $R(f(x), y_1, \dots, y_k)$는 $\mathsf{P}$에 속한다. PF (1)에 의해 다항 상한 $P$가 있어 $|f(x)| \le P(|x|)$이므로, $D_i(x, y)$이면 $|y| \le C P(|x|)^d + C$이고 오른쪽은 TS (2)의 (i)–(iii)에 의해 다항식으로 유계이다. (2)에 의해 $L \in \Sigma_k^{\mathrm{p}}$이다. PR (3)과 (5)에 의해 $\Pi_k^{\mathrm{p}}$도 아래로 닫혀 있고, 따라서 $\mathsf{PH}$도 그렇다.

**(9)** *$J^{\exists}$만 보면 된다.* $J^{\forall}$의 여집합 $A^* - J^{\forall}$는 $D(x, y)$이고 $\langle x, y \rangle_c \in B^* - J$인 $y$가 있는 $x$ 전체이다. 곧 $J$ 대신 $B^* - J$로 만든 $(B^* - J)^{\exists}$이다. 따라서 (5)에 의해 (i)과 (ii)의 둘째 말은 첫째 말에서 나온다. (iii)의 둘째 말도, $A^* - L \in \Sigma_{k+1}^{\mathrm{p}}$에 첫째 말을 쓰고 $J$ 대신 $B^* - J$를 잡으면 나온다.

*길이가 정해진 경우의 (i)과 (ii).* $E = \{0, 1\}$이고 $D(x, y)$가 어떤 수 $C$, $d$에 대하여 "$|y| = C|x|^d + C$이다"라 하자. $p(n) = Cn^d + C$로 둔다. $J \in \Pi_k^{\mathrm{p}}$이면 (3)에 의해 $B$ 위의 $\Pi_k$-검증기 $(R, C', d')$이 있다. $|y| = p(|x|)$이면 $|\langle x, y \rangle_c| = |x| + p(|x|) + 1$은 $|x|$만으로 정해진다. $r(n) = C' (n + p(n) + 1)^{d'} + C'$이라 하면 이때 검증기의 증명서의 길이는 $r(|x|)$이다. $r$는 TS (2)의 (i)–(iii)에 의해 다항식으로 유계이고, BF (2)의 (i), (iv)에 의해 "$|z| = r(|x|)$이다"는 $\mathsf{P}$에 속한다. $x \in J^{\exists}$인 것은 정확히
$$
\begin{aligned}
\mathcal{E}\bigl(&\{0, 1\}^{p(|x|)}, \{0, 1\}^{r(|x|)}, \dots, \\
&\{0, 1\}^{r(|x|)}; R'_x\bigr)
\end{aligned}
$$
일 때이다. 여기서 $R'(x, y, z_1, \dots, z_k)$는 $R(\langle x, y \rangle_c, z_1, \dots, z_k)$이다. (2)를 자리가 $k + 1$개인 경우에 쓰면 $J^{\exists} \in \Sigma_{k+1}^{\mathrm{p}}$이다.

$k \ge 1$이고 $J \in \Sigma_k^{\mathrm{p}}$이면 $B$ 위의 $\Sigma_k$-검증기 $(R, C', d')$으로 같은 $r$를 정한다. $x \in J^{\exists}$인 것은, $|y| = p(|x|)$인 $y$와 $|z_1| = r(|x|)$인 $z_1$이 있어 나머지 $k - 1$개의 자리에 대한 $\mathcal{U}$의 조건이 성립한다는 것이다. 두 단어를 $w = \langle y, z_1 \rangle_2$로 묶는다. $D_1(x, w)$를 "$w$는 $\{0, 1\}^* \times \{0, 1\}^*$의 원소를 $2$로 묶은 단어이고 두 부분의 길이가 차례로 $p(|x|)$, $r(|x|)$이다"로, $2 \le i \le k$에서 $D_i(x, z)$를 "$|z| = r(|x|)$이다"로, 관계를 $R(\langle x, \operatorname{part}_1(w) \rangle_c, \operatorname{part}_2(w), z_2, \dots, z_k)$로 두면 (2)에 의해 $J^{\exists} \in \Sigma_k^{\mathrm{p}}$이다.

*일반의 (i)과 (ii).* PR (6)의 (i)에 의해 $m \ge 1$과 단사 $\varphi : E \to \{0, 1\}^m$이 있다. (2)의 증명에서처럼 $m\, p(n) + 1 \le q(n) = Cn^d + C$인 $C, d \ge 1$을 잡고, 같은 $\eta$와 $u(z) = \operatorname{unblock}_\varphi(\eta(z))$를 쓴다. $A \cup \{0, 1\}$의 원소가 아닌 수 $c'$을 하나 잡고 $B' = A \cup \{0, 1, c'\}$이라 하자. $w \in B'^*$에 대하여 "$w$는 $A^* \times \{0, 1\}^*$의 원소 $(x, z)$를 $c'$으로 묶은 단어이고, $|z| = q(|x|)$이며 $z$에 $1$이 나오고 $\eta(z) \in \varphi(E^*)$이고 $D(x, u(z))$이다"를 만족하는 $w$ 전체의 언어를 $H$라 하면 $H \in \mathsf{P}$이다. $f(w) = \langle \operatorname{part}_1(w), u(\operatorname{part}_2(w)) \rangle_c$로 정한 $f : B'^* \to B^*$는 $\mathsf{FP}$의 원소이다.
$$
J' = H \cap \{w \in B'^* : f(w) \in J\}
$$
로 두자. $J$가 $\Pi_k^{\mathrm{p}}$에 속하면 (8)에 의해 둘째 집합도 그렇고, (4)와 (6)에 의해 $H \in \mathsf{P} \subseteq \Pi_k^{\mathrm{p}}$이므로 (7)에 의해 $J' \in \Pi_k^{\mathrm{p}}$이다. $\Sigma_k^{\mathrm{p}}$에 대해서도 같다. (2)의 증명에서처럼 $D(x, y)$인 $y$ 전체는 $\langle x, z \rangle_{c'} \in H$인 $z$에서의 $u(z)$ 전체이다. 그러므로 $J^{\exists}$는 $|z| = q(|x|)$이고 $\langle x, z \rangle_{c'} \in J'$인 $z \in \{0, 1\}^*$가 있는 $x$ 전체이고, 길이가 정해진 경우의 결과를 $J'$에 쓰면 된다.

(iii) (3)에 의해 $A$ 위의 언어 $L$의 $\Sigma_{k+1}$-검증기 $(R, C, d)$가 있다. $p(n) = Cn^d + C$라 하자. $w \in B^*$에 대하여 $|z| = p(|\operatorname{part}_1(w)|)$인 $z \in \{0, 1\}^*$ 전체를 $Y(w)$로 쓴다. 여기서 $\operatorname{part}_1$, $\operatorname{part}_2$는 $A^* \times \{0, 1\}^*$의 원소를 $c$로 묶은 단어에 대한 것이다. 관계 $R'(w, z_1, \dots, z_k)$를 "$w$는 그렇게 묶은 단어이고 $|\operatorname{part}_2(w)| = p(|\operatorname{part}_1(w)|)$이며 $R(\operatorname{part}_1(w), \operatorname{part}_2(w), z_1, \dots, z_k)$이다"로 정한다. $|\operatorname{part}_1(w)| \le |w|$이므로 $Y(w)$의 단어의 길이는 $p(|w|)$ 이하이다. (2)에 의해
$$
\begin{aligned}
J = \{w \in B^* : \mathcal{U}(&Y(w), \dots, Y(w); \\
&R'_w)\}
\end{aligned}
$$
는 $\Pi_k^{\mathrm{p}}$에 속한다. $|y| = p(|x|)$이고 $w = \langle x, y \rangle_c$이면, $w \in J$인 것은 정확히 $\mathcal{U}(Y(w), \dots, Y(w); (R_x)_y)$일 때이다. $Y(w) = \{0, 1\}^{p(|x|)}$이므로, 이런 $y$가 있다는 것은 $\Sigma_{k+1}$-검증기의 조건이다. 따라서 $L = J^{\exists}$이다.

**(10)** $L \in \Sigma_k^{\mathrm{p}}$이고 $(R, C, d)$가 $A$ 위의 언어 $L$의 $\Sigma_k$-검증기, $p(n) = Cn^d + C$라 하자. $Q_i$는 $i$가 홀수이면 "있다", 짝수이면 "모든"이라 하자. $R_k = R$로 두고, $j = k, k - 1, \dots, 1$에 대하여 차례로 $R_{j-1}(x, y_1, \dots, y_{j-1})$을 다음으로 정한다. $Q_j$가 "있다"이면 "$|y| = p(|x|)$이고 $R_j(x, y_1, \dots, y_{j-1}, y)$인 $y \in \{0, 1\}^*$가 있다"이고, "모든"이면 "$|y| = p(|x|)$인 모든 $y \in \{0, 1\}^*$에서 $R_j(x, y_1, \dots, y_{j-1}, y)$이다"이다. IT (3)의 (iv)에 의해 $R_k$는 $A^* \times (\{0, 1\}^*)^k$ 위에서 다항 공간 걸음으로 판정되고, IT (8)의 (ii)를 $k$번 쓰면 $R_0$은 $A^*$ 위에서 다항 공간 걸음으로 판정된다. $\mathcal{E}$의 재귀를 안쪽까지 풀어 적으면 $R_0(x)$이므로 $R_0 = L$이고, IT (4)의 (iii)에 의해 $L \in \mathsf{PSPACE}$이다.
:::

## 예시와 반례

:::example[더 작은 회로가 없는 회로]
출력이 $1$개인 [[boolean-circuit|불 회로]] $C$ 가운데, 입력의 개수가 같고 크기가 더 작으면서 같은 함수를 계산하는 회로가 없는 것을 생각합시다. 이런 $C$의 부호 전체의 언어 $L$은 $\Pi_2^{\mathrm{p}}$에 속합니다. "더 작은 모든 회로 $C'$마다, $C(x) \ne C'(x)$인 입력 $x$가 있다"로 적히기 때문입니다.

(2)에 맞추어 봅시다. $Q = \{0, 1, \dots, 6\}$은 회로의 부호의 알파벳입니다. $e, e' \in Q^*$에 대하여 $D_1(e, e')$은 "$e$와 $e'$이 입력의 개수가 같고 출력이 $1$개인 회로의 부호이며 $e'$의 회로가 더 작다"이고, $D_2(e, x)$는 "$e$가 회로의 부호이고 $x \in \{0, 1\}^*$의 길이가 그 입력의 개수이다"입니다. 관계 $R(e, e', x)$는 "$\operatorname{eval}(e, x) \ne \operatorname{eval}(e', x)$이다"입니다. 불 회로의 (5)의 (ii)와 (6)의 (i)에 의해 모두 $\mathsf{P}$에 속합니다. 불 회로의 (5)의 (i)에 의해 $e$의 회로의 입력의 개수와 크기는 $|e|$ 이하이고, 더 작은 회로의 부호의 길이는 $(|e| + 2)(4|e| + 1)$ 이하입니다.

(2)가 주는 $\Pi_2^{\mathrm{p}}$의 언어에는 회로의 부호가 아닌 $e$도 모두 들어 있습니다. 그런 $e$에서는 $D_1(e, e')$인 $e'$이 없어 "모든 $e'$마다"가 저절로 참이기 때문입니다. 그래서 출력이 $1$개인 회로의 부호 전체의 언어와 교집합을 잡습니다. 이 언어는 $\mathsf{P}$에 속하므로 (4), (6), (7)에 의해 교집합도 $\Pi_2^{\mathrm{p}}$에 속합니다.
:::

:::example[자리가 둘인 작은 놀이]
$Y_1 = Y_2 = \{0, 1\}$이고 $S = \{(0, 1), (1, 0), (1, 1)\}$이라 합시다. $S_0 = \{1\}$이고 $S_1 = \{0, 1\}$입니다. $y_1 = 1$을 고르면 $y_2$가 무엇이든 $(y_1, y_2) \in S$이므로 $\mathcal{E}(Y_1, Y_2; S)$는 참입니다. $\mathcal{U}(Y_1, Y_2; S)$도 참입니다. $y_1 = 0$에는 $y_2 = 1$로, $y_1 = 1$에는 $y_2 = 0$으로 답하면 됩니다.
:::

:::counterexample[있다와 모든의 순서]
$Y_1 = Y_2 = \{0, 1\}$이고 $S = \{(0, 0), (1, 1)\}$이라 합시다. 모든 $y_1$마다 $y_2 = y_1$로 답할 수 있으므로 $\mathcal{U}(Y_1, Y_2; S)$는 참입니다. 순서를 바꾸어 "어떤 $y_2$가 있어 모든 $y_1$에서 $(y_1, y_2) \in S$이다"라고 하면 거짓입니다. $y_2 = 0$은 $y_1 = 1$에서, $y_2 = 1$은 $y_1 = 0$에서 실패합니다. 그래서 종류가 다른 한정 기호의 자리는 마음대로 바꿀 수 없습니다.
:::

:::counterexample[범위가 공집합인 자리]
(1)의 (ii)에서 $Y_i$가 공집합이 아니라는 조건을 빼 봅시다. $Y_1 = \{0\}$, $Y_2 = \emptyset$, $S = \emptyset$이면 $\mathcal{E}(Y_1, Y_2; S)$는 "어떤 $y_1 \in \{0\}$이 있어 모든 $y_2 \in \emptyset$에서 …"이므로 참입니다. $S$에 아무 원소가 없는데도 그렇습니다. (2)의 $Y_i(x)$는 공집합이어도 되지만, 앞의 회로의 예처럼 그때 조건이 참이 되는지 거짓이 되는지를 따로 살펴야 합니다.
:::

## 확인 질문

:::check[$L_1 \in \mathsf{NP}$이고 $L_2 \in \mathsf{coNP}$이면 $L_1 \cap L_2$는 위계의 어느 단에 속한다고 말할 수 있나요?]
(4)에 의해 $L_1 \in \Sigma_1^{\mathrm{p}}$이고 $L_2 \in \Pi_1^{\mathrm{p}}$입니다. (6)에 의해 둘 다 $\Sigma_2^{\mathrm{p}} \cap \Pi_2^{\mathrm{p}}$에 속하고, (7)에 의해 $L_1 \cap L_2$도 $\Sigma_2^{\mathrm{p}} \cap \Pi_2^{\mathrm{p}}$에 속합니다.
:::

:::check[$J \in \mathsf{P}$이고 $D$가 (9)와 같을 때, "$D(x, y_1)$인 $y_1$이 있어, $D(x, y_2)$인 $y_2$가 있어, $D(x, y_3)$인 모든 $y_3$에서 $\langle x, y_1, y_2, y_3 \rangle_c \in J$이다"로 정한 언어는 몇째 단에 속하나요?]
$\Sigma_2^{\mathrm{p}}$에 속합니다. 한정 기호는 셋이지만 처음 둘이 같은 종류입니다. $(y_1, y_2)$를 한 단어로 묶으면 "있다" 하나와 "모든" 하나가 남으므로 (2)를 $k = 2$로 쓸 수 있습니다. 세는 것은 한정 기호의 개수가 아니라 종류가 바뀌는 묶음의 개수입니다.
:::
