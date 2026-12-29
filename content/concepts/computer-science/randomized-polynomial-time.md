---
title: RP 와 BPP
title_en: The Classes RP and BPP
aliases: [RP, coRP, BPP, 무작위 다항 시간, 확률적 튜링 기계, 수용 확률, randomized polynomial time, bounded-error probabilistic polynomial time, probabilistic Turing machine, acceptance probability]
kind: definition
field: computer-science
msc: ["68Q15"]
level: undergrad
summary: 동전을 던진 결과를 여분의 입력으로 받는 다항 시간 관계로 언어를 판정한다. 틀리는 동전 단어의 비율을 양쪽에서 1/3 이하로 허용하면 BPP, 속하지 않는 입력에서는 틀리지 않고 속하는 입력에서만 1/2 이하로 허용하면 RP 라 한다. 이 모임들은 다항 시간 환원에 대하여 아래로 닫혀 있고, 걸음마다 동전을 던지는 튜링 기계로 정의해도 같다.
requires: [polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, bounded-recursion-on-notation, time-and-space-of-a-turing-machine, turing-machine, building-turing-machines, class-np, nondeterministic-turing-machine, polynomial-time-reduction, np-complete-language, formal-language, uniform-distribution, counting-by-fibres, disjoint-union-count, number-of-functions, prime-number, well-ordering-principle, order-properties-of-reals, mathematical-induction]
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/RP.lean:89 (SolvesWithOneSidedError), 143 (RP), 149 (coRP), 191 (RP_subset_NP), 195 (coRP_subset_coNP), 323 (RP_subset_BPP), 327 (coRP_subset_BPP); Complexity/Computability/Complexity/Classes/BPP.lean:85 (BoundedErrorAt), 163 (BPP), 193 (compl_mem_BPP), 205 (P_subset_BPP); Complexity/Computability/Complexity/Classes/BPP/Reduction.lean:48 (PolyTimeReducible.mem_BPP)"
    checked: original
    note: "길이가 정확히 다항식의 값인 0, 1 의 열을 여분의 입력으로 받고 확률을 개수로 적는다. 이 항목의 정의와 같은 꼴이다. BPP 가 환원에 대하여 아래로 닫혀 있다는 증명도, 환원한 입력에 필요한 길이만큼만 앞에서 잘라 쓴다는 점이 (1), (4)와 같다."
  - ref: barak-introduction-tcs
    loc: "lec_17_model_rand.md:79 (#BPPdef), 88–89, 148–175 (#randextrainput 와 증명), 180–189 (#BPPandNP), 240 (#NPCandBPP), 312 (그림 설명)"
    checked: original
    note: "동전을 던지는 프로그램으로 BPP 를 정의하고, 동전을 여분의 입력으로 받는 꼴과 같다는 것을 증명한다. 이 항목은 순서를 바꾸어 여분의 입력으로 정의하고 (6)에서 튜링 기계와 견준다. BPP 와 NP 의 포함 관계가 알려지지 않았다는 설명이 있다. 확인 질문 'NP 완전 언어가 BPP 에 속하면 어떻게 될까요?'의 내용은 #NPCandBPP 와 같다. 반례 '대부분의 입력에서 맞는 답'은 확률을 입력이 아니라 동전에 대해서만 잡는다는 88–89 줄의 설명, 그리고 312 줄의 그림에서 평균의 뜻으로만 맞는 알고리즘을 따로 그린 것과 같은 내용이다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:32790 (Probabilistic Turing machine), 32833 (Deciding with bounded error), 32844 (The randomized classes), 32861–32866 (포함 관계), 33224–33226 (연습문제)"
    checked: original
    note: "비결정적 기계의 갈래마다 동전을 던진 횟수로 무게를 주어 수용 확률을 정한다. 이 항목은 선택 단어의 길이를 하나로 맞추어 개수의 비로 정하며, (6)의 (i)이 길이를 어떻게 맞추어도 비가 같다는 것이다. RP 가 BPP 와 NP 에 포함된다는 (5)의 부분은 연습문제로도 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{FP}$, $\mathsf{P}$와 다항 시간 관계는 [[polynomial-time-function|다항 시간 함수]], 수, 입력 알파벳, 다항식으로 유계는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다. $\mathsf{NP}$와 $\mathsf{coNP}$는 [[class-np|증명서와 NP]], $\le_{\mathrm{p}}$와 아래로 닫힌 모임은 [[polynomial-time-reduction|다항 시간 환원]]의 것이고, $\operatorname{take}$는 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 것이다. $0^0 = 1$이다. $A$, $B$는 입력 알파벳이다.

**동전 단어와 확률.** 수 $m$에 대하여 $0$과 $1$로 된 길이 $m$인 단어 전체의 집합을 $\{0, 1\}^m$으로 쓴다. 원소가 $2^m$개이고 $\{0, 1\}^0 = \{\varepsilon\}$이다. $\{0, 1\}^m$의 단어 $r$에 대한 조건 $E(r)$에 대하여
$$
\Pr_{|r| = m}[E(r)] = \frac{|\{r \in \{0, 1\}^m : E(r)\}|}{2^m}
$$
로 쓴다. [[uniform-distribution|균등 분포]]의 (2)에 의해 $\{0, 1\}^m$ 위의 균등 확률공간에서 $E(r)$의 확률이다. 이렇게 쓰는 $r$를 **동전 단어**(random string)라 한다.

**판정.** $\alpha$, $\beta$가 $0 \le \beta < \alpha \le 1$인 실수이고 $L \subseteq A^*$라 하자. $R \subseteq A^* \times \{0, 1\}^*$이 $\mathsf{P}$에 속하고 $C$, $d$가 수이며, $p(n) = Cn^d + C$라 할 때 모든 $x \in A^*$에서
$$
\begin{aligned}
x \in L &\Rightarrow \Pr_{|r| = p(|x|)}[R(x, r)] \ge \alpha, \\
x \notin L &\Rightarrow \Pr_{|r| = p(|x|)}[R(x, r)] \le \beta
\end{aligned}
$$
이면, $(R, C, d)$를 $A$ 위의 언어 $L$의 **$(\alpha, \beta)$-판정**이라 한다. $p(|x|)$를 $x$에서의 **동전 단어의 길이**라 한다. $C = 0$이어도 되고, 그때 동전 단어는 $\varepsilon$ 하나이다.

**세 모임.** 언어 $L$에 대하여 다음과 같이 정한다.

- $L \subseteq A^*$이고 $A$ 위의 언어 $L$의 $(\frac{1}{2}, 0)$-판정이 있는 $A$가 있으면 $L \in \mathsf{RP}$이다.
- $L \subseteq A^*$이고 $A^* - L \in \mathsf{RP}$인 $A$가 있으면 $L \in \mathsf{coRP}$이다.
- $L \subseteq A^*$이고 $A$ 위의 언어 $L$의 $(\frac{2}{3}, \frac{1}{3})$-판정이 있는 $A$가 있으면 $L \in \mathsf{BPP}$이다.

다음이 성립한다. $0 \le \beta < \alpha \le 1$이다.

1. (동전 단어의 길이) $S \subseteq A^* \times \{0, 1\}^*$이 $\mathsf{P}$에 속하고 $\lambda : A^* \to \{1\}^*$가 $\mathsf{FP}$의 원소라 하자. 모든 $x$에서 $|\lambda(x)| \le C|x|^d + C$인 수 $C, d \ge 1$이 있다. 그런 $C$, $d$와 $p(n) = Cn^d + C$에 대하여
   $$
   \begin{aligned}
   R = \{&(x, r) \in A^* \times \{0, 1\}^* : \\
   &S(x, \operatorname{take}(r, \lambda(x)))\}
   \end{aligned}
   $$
   는 $\mathsf{P}$에 속하고, 모든 $x \in A^*$에서
   $$
   \begin{aligned}
   &\Pr_{|r| = p(|x|)}[R(x, r)] \\
   &\quad = \Pr_{|s| = |\lambda(x)|}[S(x, s)]
   \end{aligned}
   $$
   이다.
2. (알파벳) $L \subseteq A^*$, $L \subseteq B^*$이고 $A$ 위의 언어 $L$의 $(\alpha, \beta)$-판정이 있으면 $B$ 위의 언어 $L$의 $(\alpha, \beta)$-판정이 있다.
3. (여집합) $L \subseteq A^*$라 하자.
   - (i) $(R, C, d)$가 $L$의 $(\alpha, \beta)$-판정이면, $R$을 $(A^* \times \{0, 1\}^*) - R$로 바꾼 것은 $A^* - L$의 $(1 - \beta, 1 - \alpha)$-판정이다.
   - (ii) $L \in \mathsf{coRP}$인 것은 정확히 $A$ 위의 언어 $L$의 $(1, \frac{1}{2})$-판정이 있을 때이다.
   - (iii) $L \in \mathsf{RP}$인 것은 정확히 $A^* - L \in \mathsf{coRP}$일 때이고, $L \in \mathsf{BPP}$인 것은 정확히 $A^* - L \in \mathsf{BPP}$일 때이다.
4. (환원) $L \subseteq A^*$, $K \subseteq B^*$이고 $L \le_{\mathrm{p}} K$라 하자. $B$ 위의 언어 $K$의 $(\alpha, \beta)$-판정이 있으면 $A$ 위의 언어 $L$의 $(\alpha, \beta)$-판정이 있다. $\mathsf{RP}$, $\mathsf{coRP}$, $\mathsf{BPP}$는 다항 시간 환원에 대하여 아래로 닫혀 있다.
5. (포함 관계)
   $$
   \begin{gathered}
   \mathsf{P} \subseteq \mathsf{RP} \cap \mathsf{coRP}, \\
   \mathsf{RP} \subseteq \mathsf{NP}, \quad \mathsf{coRP} \subseteq \mathsf{coNP}, \\
   \mathsf{RP} \cup \mathsf{coRP} \subseteq \mathsf{BPP}
   \end{gathered}
   $$
   이다.
6. (확률적 튜링 기계) $N$은 [[nondeterministic-turing-machine|비결정적 튜링 기계]]이고 $A$의 원소가 모두 $N$의 자료 글자라 하자. $T$는 수에서 수로 가는 함수이고, 모든 $x \in A^*$와 $|e| = T(|x|)$인 모든 선택 단어 $e$에서 $N^e(I_N(x))$가 멈춤 배치라 하자. 이때 $N$이 $A$ 위에서 **$T$ 시간 안에 멈춘다**고 한다. $q_+$는 $N$의 수용 상태이다.
   - (i) $x \in A^*$이고 $t \ge T(|x|)$이면
     $$
     \Pr_{|e| = t}[N^e(I_N(x))\text{의 상태가 } q_+]
     $$
     는 $t$에 상관없이 같다. 이 수를 $N$이 $x$를 수용할 **수용 확률**(acceptance probability) $\operatorname{acc}_N(x)$라 한다. 이렇게 동전 단어를 선택 단어로 쓰는 $N$을 **확률적 튜링 기계**(probabilistic Turing machine)라 부른다.
   - (ii) $T$가 다항식으로 유계이면, $\mathsf{P}$에 속하는 $R \subseteq A^* \times \{0, 1\}^*$과 수 $C, d \ge 1$이 있어 모든 $x \in A^*$에서 $\Pr_{|r| = C|x|^d + C}[R(x, r)] = \operatorname{acc}_N(x)$이다.
   - (iii) 거꾸로 $R \subseteq A^* \times \{0, 1\}^*$이 $\mathsf{P}$에 속하고 $C$, $d$가 수이면, 다항식으로 유계인 어떤 $T$와 $A$ 위에서 $T$ 시간 안에 멈추는 어떤 $N$이 있어 모든 $x \in A^*$에서 $\operatorname{acc}_N(x) = \Pr_{|r| = C|x|^d + C}[R(x, r)]$이다.

   따라서 $A$ 위의 언어 $L$의 $(\alpha, \beta)$-판정이 있는 것은 정확히, 다항식으로 유계인 $T$와 $A$ 위에서 $T$ 시간 안에 멈추는 $N$이 있어 $x \in L$이면 $\operatorname{acc}_N(x) \ge \alpha$, $x \in A^* - L$이면 $\operatorname{acc}_N(x) \le \beta$일 때이다.

$\mathsf{BPP} = \mathsf{P}$인지, $\mathsf{BPP} \subseteq \mathsf{NP}$인지, $\mathsf{NP} \subseteq \mathsf{BPP}$인지는 알려지지 않았다.
:::

:::english
$\mathsf{FP}$, $\mathsf{P}$ and polynomial-time relations are as in "polynomial-time function"; numbers, input alphabets and polynomially bounded functions as in "time and space of a Turing machine"; $\mathsf{NP}$ and $\mathsf{coNP}$ as in "certificates and the class NP"; $\le_{\mathrm{p}}$ and classes closed under reductions as in "polynomial-time reduction"; $\operatorname{take}$ as in "basic polynomial-time functions". $0^0 = 1$, and $A$, $B$ are input alphabets.

**Random strings and probability.** For a number $m$, the set of all words of length $m$ over $0$ and $1$ is written $\{0, 1\}^m$; it has $2^m$ elements, and $\{0, 1\}^0 = \{\varepsilon\}$. For a condition $E(r)$ on words $r$ in $\{0, 1\}^m$ we write
$$
\Pr_{|r| = m}[E(r)] = \frac{|\{r \in \{0, 1\}^m : E(r)\}|}{2^m},
$$
the probability of $E(r)$ in the uniform probability space on $\{0, 1\}^m$. Such an $r$ is called a **random string**.

**Deciders with error.** Let $\alpha$, $\beta$ be real numbers with $0 \le \beta < \alpha \le 1$ and let $L \subseteq A^*$. Let $R \subseteq A^* \times \{0, 1\}^*$ be in $\mathsf{P}$, let $C$, $d$ be numbers and $p(n) = Cn^d + C$. If for all $x \in A^*$
$$
\begin{aligned}
x \in L &\Rightarrow \Pr_{|r| = p(|x|)}[R(x, r)] \ge \alpha, \\
x \notin L &\Rightarrow \Pr_{|r| = p(|x|)}[R(x, r)] \le \beta,
\end{aligned}
$$
then $(R, C, d)$ is called an **$(\alpha, \beta)$-decider** for the language $L$ over $A$, and $p(|x|)$ is the **length of the random string** at $x$. $C = 0$ is allowed; then $\varepsilon$ is the only random string.

**Three classes.** For a language $L$:

- $L \in \mathsf{RP}$ if there is $A$ with $L \subseteq A^*$ and a $(\frac{1}{2}, 0)$-decider for the language $L$ over $A$.
- $L \in \mathsf{coRP}$ if there is $A$ with $L \subseteq A^*$ and $A^* - L \in \mathsf{RP}$.
- $L \in \mathsf{BPP}$ if there is $A$ with $L \subseteq A^*$ and a $(\frac{2}{3}, \frac{1}{3})$-decider for the language $L$ over $A$.

The following hold, where $0 \le \beta < \alpha \le 1$.

1. (Length of the random string) Let $S \subseteq A^* \times \{0, 1\}^*$ be in $\mathsf{P}$ and let $\lambda : A^* \to \{1\}^*$ be in $\mathsf{FP}$. There are numbers $C, d \ge 1$ with $|\lambda(x)| \le C|x|^d + C$ for all $x$. For any such $C$, $d$ and $p(n) = Cn^d + C$, the relation
   $$
   \begin{aligned}
   R = \{&(x, r) \in A^* \times \{0, 1\}^* : \\
   &S(x, \operatorname{take}(r, \lambda(x)))\}
   \end{aligned}
   $$
   is in $\mathsf{P}$, and for all $x \in A^*$
   $$
   \begin{aligned}
   &\Pr_{|r| = p(|x|)}[R(x, r)] \\
   &\quad = \Pr_{|s| = |\lambda(x)|}[S(x, s)].
   \end{aligned}
   $$
2. (Alphabet) If $L \subseteq A^*$, $L \subseteq B^*$ and there is an $(\alpha, \beta)$-decider for the language $L$ over $A$, then there is one for the language $L$ over $B$.
3. (Complement) Let $L \subseteq A^*$.
   - (i) If $(R, C, d)$ is an $(\alpha, \beta)$-decider for $L$, then replacing $R$ by $(A^* \times \{0, 1\}^*) - R$ gives a $(1 - \beta, 1 - \alpha)$-decider for $A^* - L$.
   - (ii) $L \in \mathsf{coRP}$ if and only if there is a $(1, \frac{1}{2})$-decider for the language $L$ over $A$.
   - (iii) $L \in \mathsf{RP}$ if and only if $A^* - L \in \mathsf{coRP}$, and $L \in \mathsf{BPP}$ if and only if $A^* - L \in \mathsf{BPP}$.
4. (Reductions) Let $L \subseteq A^*$, $K \subseteq B^*$ and $L \le_{\mathrm{p}} K$. If there is an $(\alpha, \beta)$-decider for the language $K$ over $B$, then there is one for the language $L$ over $A$. The classes $\mathsf{RP}$, $\mathsf{coRP}$, $\mathsf{BPP}$ are closed under polynomial-time reductions.
5. (Inclusions)
   $$
   \begin{gathered}
   \mathsf{P} \subseteq \mathsf{RP} \cap \mathsf{coRP}, \\
   \mathsf{RP} \subseteq \mathsf{NP}, \quad \mathsf{coRP} \subseteq \mathsf{coNP}, \\
   \mathsf{RP} \cup \mathsf{coRP} \subseteq \mathsf{BPP}.
   \end{gathered}
   $$
6. (Probabilistic Turing machines) Let $N$ be a nondeterministic Turing machine such that all elements of $A$ are data letters of $N$. Let $T$ be a function from numbers to numbers such that $N^e(I_N(x))$ is a halting configuration for all $x \in A^*$ and all choice words $e$ with $|e| = T(|x|)$. We then say that $N$ **halts in time $T$** on $A$. Let $q_+$ be the accepting state of $N$.
   - (i) For $x \in A^*$ and $t \ge T(|x|)$ the number
     $$
     \Pr_{|e| = t}[\text{the state of } N^e(I_N(x)) \text{ is } q_+]
     $$
     does not depend on $t$. It is called the **acceptance probability** $\operatorname{acc}_N(x)$ of $N$ at $x$. A machine $N$ whose choice words are taken to be random strings in this way is called a **probabilistic Turing machine**.
   - (ii) If $T$ is polynomially bounded, there are $R \subseteq A^* \times \{0, 1\}^*$ in $\mathsf{P}$ and numbers $C, d \ge 1$ with $\Pr_{|r| = C|x|^d + C}[R(x, r)] = \operatorname{acc}_N(x)$ for all $x \in A^*$.
   - (iii) Conversely, if $R \subseteq A^* \times \{0, 1\}^*$ is in $\mathsf{P}$ and $C$, $d$ are numbers, then there are a polynomially bounded $T$ and a machine $N$ halting in time $T$ on $A$ with $\operatorname{acc}_N(x) = \Pr_{|r| = C|x|^d + C}[R(x, r)]$ for all $x \in A^*$.

   Hence there is an $(\alpha, \beta)$-decider for the language $L$ over $A$ if and only if there are a polynomially bounded $T$ and a machine $N$ halting in time $T$ on $A$ such that $\operatorname{acc}_N(x) \ge \alpha$ for $x \in L$ and $\operatorname{acc}_N(x) \le \beta$ for $x \in A^* - L$.

It is not known whether $\mathsf{BPP} = \mathsf{P}$, whether $\mathsf{BPP} \subseteq \mathsf{NP}$, or whether $\mathsf{NP} \subseteq \mathsf{BPP}$.
:::

## 직관

큰 자루에 공이 아주 많이 들어 있고, 모두 흰 공이거나 적어도 절반이 검은 공이라고 합시다. 공을 다 꺼내 보지 않고 어느 쪽인지 알고 싶습니다. 하나를 꺼내서 검은 공이면 답이 정해집니다. 흰 공이면 아직 모르지만, "모두 흰 공"이라고 답했을 때 틀릴 가능성은 절반 이하입니다. 무작위로 고르면 자루 전체를 보지 않고도 쓸모 있는 답을 얻습니다.

정의에서 자루는 동전 단어 전체이고, 검은 공은 $R(x, r)$인 동전 단어입니다. 동전을 던지는 기계를 새로 만드는 대신, 던진 결과를 미리 $r$에 적어 두고 보통의 다항 시간 관계에 두 번째 입력으로 넣습니다. 그러면 "확률"은 개수의 비일 뿐이고, 앞에서 다항 시간 함수에 대해 증명한 것을 그대로 쓸 수 있습니다.

세 모임은 어느 쪽에서 틀려도 되는지가 다릅니다. $\mathsf{RP}$에서는 $x \notin L$이면 어떤 동전 단어로도 $R(x, r)$가 성립하지 않습니다. 그래서 $R(x, r)$인 $r$를 한 번이라도 보면 $x \in L$이 확실합니다. $\mathsf{coRP}$는 반대로 "아니오"가 확실한 모임이고, $\mathsf{BPP}$에서는 양쪽 답이 모두 틀릴 수 있습니다.

확률은 입력 $x$에 대한 것이 아니라 동전 단어 $r$에 대한 것입니다. 정의는 모든 $x$에서, 특히 가장 나쁜 $x$에서도 틀리는 동전 단어가 적을 것을 요구합니다. "대부분의 입력에서 맞는다"는 말과는 전혀 다릅니다.

$\mathsf{NP}$의 정의와도 견주어 봅시다. 둘 다 여분의 단어를 받는 다항 시간 관계를 씁니다. $\mathsf{NP}$에서는 좋은 단어가 하나만 있으면 되고, $\mathsf{RP}$에서는 절반 이상이 좋은 단어여야 합니다. 좋은 단어가 많으면 아무것이나 집어도 되므로 찾는 어려움이 사라집니다.

(1)은 뒤에서 동전 단어의 길이를 편하게 정하기 위한 것입니다. 관계가 실제로 필요로 하는 길이는 입력에 따라 다를 수 있는데, 넉넉히 던져 놓고 앞에서 필요한 만큼만 쓰면 됩니다. 남은 동전은 결과에 영향을 주지 않으므로 비율이 그대로입니다. (6)은 걸음마다 동전을 하나 던지는 기계로 생각해도 같은 것을 얻는다는 확인입니다. 처음 읽을 때는 (6)의 증명을 건너뛰어도 됩니다.

## 성질의 증명

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[turing-machine|튜링 기계]]의 번호는 "TM", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT", [[nondeterministic-turing-machine|비결정적 튜링 기계]]의 번호는 "NT", [[polynomial-time-reduction|다항 시간 환원]]의 번호는 "PR"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로, 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 다룬다. 합성, 경우 나누기, 논리 연산은 CL (1)–(4)에 의한다. $\{0, 1\}^m$의 원소가 $2^m$개라는 것은 [[formal-language|언어와 언어의 연산]]의 (2)의 (ii)이다.

**앞토막.** 수 $l \le m$과 $\{0, 1\}^l$의 단어에 대한 조건 $E$에 대하여, $r$의 처음 $l$글자를 $r'$이라 하면
$$
\Pr_{|r| = m}[E(r')] = \Pr_{|s| = l}[E(s)]
$$
이다. $r$에 $r'$을 대응시키는 함수 $\{0, 1\}^m \to \{0, 1\}^l$에서 $s$ 위의 섬유는 $s u$($|u| = m - l$) 전체로 원소가 $2^{m - l}$개이다. $E(s)$인 $s$가 $M$개이면 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $E(r')$인 $r$는 $M \cdot 2^{m-l}$개이고, $2^m = 2^l \cdot 2^{m-l}$로 나누면 $M / 2^l$이다. 이것을 "앞토막의 등식"이라 부른다.

**(1)** PF (1)에 의해 다항 상한 $Cn^d + C$로서 $|\lambda(x)| \le C|x|^d + C$인 것이 있다. BF (3)의 (i)에 의해 $\operatorname{take}(r, \lambda(x))$는 $\mathsf{FP}$의 원소이므로 CL (4)에 의해 $R \in \mathsf{P}$이다. $|r| = p(|x|)$이면 $|\lambda(x)| \le |r|$이므로 $\operatorname{take}(r, \lambda(x))$는 $r$의 처음 $|\lambda(x)|$글자이다. 앞토막의 등식을 $m = p(|x|)$, $l = |\lambda(x)|$로 쓰면 된다.

**(2)** $(R, C, d)$가 $A$ 위의 언어 $L$의 $(\alpha, \beta)$-판정이라 하자. CL (6)에 의해 $R$은 $(A \cup B)^* \times \{0, 1\}^*$의 부분집합으로서도 $\mathsf{P}$에 속하고, 특성함수를 제한하면 PF (4)에 의해 $R_B = R \cap (B^* \times \{0, 1\}^*)$이 $B^* \times \{0, 1\}^*$의 부분집합으로서 $\mathsf{P}$에 속한다. $x \in B^*$라 하자. $x \in A^*$이면 모든 $r$에서 $R_B(x, r)$인 것과 $R(x, r)$인 것이 같으므로 두 조건이 그대로 성립한다. $x \notin A^*$이면 $x \notin L$이고 $R_B(x, r)$인 $r$가 없으므로 확률은 $0 \le \beta$이다. 따라서 $(R_B, C, d)$가 구하는 판정이다.

**(3)** (i) $R$의 여집합 $R^{\mathrm{c}}$는 CL (4)에 의해 $\mathsf{P}$에 속하고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $\Pr[R^{\mathrm{c}}(x, r)] = 1 - \Pr[R(x, r)]$이다. $x \in A^* - L$이면 이 수는 $1 - \beta$ 이상이고, $x \in L$이면 $1 - \alpha$ 이하이다. $0 \le 1 - \alpha < 1 - \beta \le 1$이다.

(ii) $A$ 위의 언어 $L$의 $(1, \frac{1}{2})$-판정이 있으면 (i)에 의해 $A^* - L$의 $(\frac{1}{2}, 0)$-판정이 있으므로 $L \in \mathsf{coRP}$이다. 거꾸로 $L \in \mathsf{coRP}$이면 $L \subseteq B^*$이고 $B^* - L \in \mathsf{RP}$인 $B$가 있다. $\mathsf{RP}$의 정의에서 쓴 알파벳이 무엇이든 (2)에 의해 $B$ 위의 언어 $B^* - L$의 $(\frac{1}{2}, 0)$-판정이 있고, (i)에 의해 $B$ 위의 언어 $L$의 $(1, \frac{1}{2})$-판정이 있다. 다시 (2)로 $A$ 위의 판정을 얻는다.

(iii) (2)와 (i)에 의해, $L \in \mathsf{RP}$인 것은 $A$ 위의 언어 $L$의 $(\frac{1}{2}, 0)$-판정이 있는 것과 같고, 이것은 $A^* - L$의 $(1, \frac{1}{2})$-판정이 있는 것과 같으며, (ii)에 의해 $A^* - L \in \mathsf{coRP}$인 것과 같다. $\alpha = \frac{2}{3}$, $\beta = \frac{1}{3}$이면 $1 - \beta = \alpha$, $1 - \alpha = \beta$이므로 $\mathsf{BPP}$에 대한 말도 (2)와 (i)에서 나온다.

**(4)** $f$가 $L$을 $K$로 다항 시간에 환원하고 $(R, C, d)$가 $B$ 위의 언어 $K$의 $(\alpha, \beta)$-판정이라 하자. $S(x, s)$를 $R(f(x), s)$로, $\lambda(x) = 1^{C|f(x)|^d + C}$으로 둔다. CL (4)에 의해 $S \in \mathsf{P}$이고, BF (2)의 (iv)와 CL (1)에 의해 $\lambda \in \mathsf{FP}$이다. (1)의 $R'$, $C'$, $d'$에 대하여
$$
\begin{aligned}
&\Pr_{|r| = C'|x|^{d'} + C'}[R'(x, r)] \\
&\quad = \Pr_{|s| = C|f(x)|^d + C}[R(f(x), s)]
\end{aligned}
$$
이다. $x \in L$인 것과 $f(x) \in K$인 것이 같으므로 $(R', C', d')$은 $L$의 $(\alpha, \beta)$-판정이다.

$K \in \mathsf{RP}$이면 (2)에 의해 $B$ 위의 언어 $K$의 $(\frac{1}{2}, 0)$-판정이 있으므로 $L \in \mathsf{RP}$이고, $\mathsf{BPP}$도 같다. $K \in \mathsf{coRP}$이면 (3)의 (iii)에 의해 $B^* - K \in \mathsf{RP}$이다. ($K = B^* - (B^* - K)$이다.) PR (3)에 의해 $A^* - L \le_{\mathrm{p}} B^* - K$이므로 $A^* - L \in \mathsf{RP}$이고 $L \in \mathsf{coRP}$이다.

**(5)** $L \subseteq A^*$라 하자. $L \in \mathsf{P}$이면 $R(x, r)$를 "$x \in L$이다"로 두고 $C = d = 0$으로 둔다. 동전 단어는 $\varepsilon$ 하나이고 확률은 $x \in L$이면 $1$, 아니면 $0$이므로 $L \in \mathsf{RP}$이다. $A^* - L \in \mathsf{P}$에도 같은 말을 쓰면 $L \in \mathsf{coRP}$이다.

$(R, C, d)$가 $L$의 $(\frac{1}{2}, 0)$-판정이고 $p(n) = Cn^d + C$라 하자. $V(x, y)$를 "$|y| = p(|x|)$이고 $R(x, y)$이다"로 두면 BF (2)의 (iv)와 BF (4)의 (i)에 의해 $V \in \mathsf{P}$이다. $x \in L$이면 확률이 $\frac{1}{2}$ 이상이므로 $V(x, y)$인 $y$가 있고, $x \notin L$이면 확률이 $0$이므로 그런 $y$가 없다. 따라서 $(V, C, d)$는 $L$의 검증기이고 $L \in \mathsf{NP}$이다. $L \in \mathsf{coRP}$이면 $A^* - L \in \mathsf{RP} \subseteq \mathsf{NP}$인 $A$가 있으므로 $L \in \mathsf{coNP}$이다.

$\mathsf{RP} \subseteq \mathsf{BPP}$를 보이자. 위의 $(R, C, d)$에서 $R_2(x, r)$를 "$R(x, r_1)$이거나 $R(x, r_2)$이다"로 둔다. 여기서 $r_1 = \operatorname{take}(r, 1^{p(|x|)})$, $r_2 = \operatorname{drop}(r, 1^{p(|x|)})$이다. BF (2)의 (iv)와 BF (3)의 (i)에 의해 $R_2 \in \mathsf{P}$이다. 동전 단어의 길이가 $2p(n) = 2Cn^d + 2C$인 $(R_2, 2C, d)$를 보자. $|r| = 2p(|x|)$이면 $|r_1| = |r_2| = p(|x|)$이고, $r$와 쌍 $(r_1, r_2)$는 하나씩 대응한다. $x \notin L$이면 $R_2(x, r)$인 $r$가 없다. $x \in L$이면 $R(x, s)$가 아닌 $s \in \{0, 1\}^{p(|x|)}$의 개수 $u$는 $2^{p(|x|)}/2$ 이하이고, $R_2(x, r)$가 아닌 $r$는 [[number-of-functions|함수의 개수]]의 (4)에 의해 $u^2$개이다. 따라서
$$
\begin{aligned}
\Pr_{|r| = 2p(|x|)}[R_2(x, r)] &= 1 - \frac{u^2}{2^{2p(|x|)}} \\
&\ge 1 - \frac{1}{4} \ge \frac{2}{3}
\end{aligned}
$$
이고 $L \in \mathsf{BPP}$이다. $L \in \mathsf{coRP}$이면 $A^* - L \in \mathsf{RP} \subseteq \mathsf{BPP}$이므로 (3)의 (iii)에 의해 $L \in \mathsf{BPP}$이다.

**(6)** (i) $|e| = t \ge T(|x|)$이고 $e$의 처음 $T(|x|)$글자를 $e'$이라 하자. $N^{e'}(I_N(x))$는 멈춤 배치이므로 NT (1)의 (i)에 의해 $N^e(I_N(x)) = N^{e'}(I_N(x))$이다. 앞토막의 등식을 $m = t$, $l = T(|x|)$로 쓰면 이 확률은 $t = T(|x|)$일 때의 것과 같다.

(ii) $\delta_0$, $\delta_1$을 $N = (k, \Gamma, Q, q_0, \{q_+, q_-\}, \delta_0, \delta_1)$의 전이함수라 하자.
$$
\begin{aligned}
R = \{&(x, e) \in A^* \times \{0, 1\}^* : \\
&N^e(I_N(x))\text{의 상태는 } q_+\}
\end{aligned}
$$
가 $\mathsf{P}$에 속한다는 것을 보이자. 단사 $\psi : \Gamma \to \mathbb{Z}$와 $\chi : Q \to \mathbb{Z}$를 값이 모두 $0$ 이상이게 하나씩 정한다. $\psi(\Gamma)$와 $\chi(Q)$는 입력 알파벳이다. 배치 $N^e(I_N(x))$를 다음 $2k + 1$개의 단어로 적는다.

- $S$는 상태 $q$의 한 글자 단어 $\chi(q)$이다.
- $U_i$는 테이프 $i$의 머리의 자리가 $p_i$일 때 칸 $0, \dots, p_i - 1$의 글자에 $\psi$를 한 길이 $p_i$인 단어이다.
- $V_i$는 칸 $p_i, p_i + 1, \dots, p_i + |V_i| - 1$의 글자에 $\psi$를 한 단어이고, 칸 $p_i + |V_i|$부터는 모두 $\square$이다.

$e = \varepsilon$이면 $S = \chi(q_0)$, $U_i = \varepsilon$이고, $V_1$은 $\psi({\blacktriangleright})$ 뒤에 $x$의 글자마다 $\psi$를 한 단어, $i \ge 2$이면 $V_i = \psi({\blacktriangleright})$이다. 이것은 BF (1)의 (iii)과 PF (6)에 의해 $x$의 $\mathsf{FP}$의 원소인 함수이다.

$e$ 다음에 $c \in \{0, 1\}$를 붙일 때의 새 단어를 이렇게 정한다. $V_i$에서 첫 글자를 지운 단어를 $V_i^-$, $U_i$에서 마지막 글자를 지운 단어를 $U_i^-$, $U_i$의 마지막 글자를 $w_i$라 하자(빈 단어에서는 모두 $\varepsilon$이다). 유한 개의 $(q, a) \in Q \times \Gamma^k$마다, $S = \chi(q)$이고 모든 $i$에서 "$V_i$의 첫 글자가 $\psi(a_i)$이거나, $a_i = \square$이고 $V_i = \varepsilon$이다"이면, $\delta_c(q, a) = (q', b, m)$에 대하여 $S$를 $\chi(q')$으로 바꾸고 $U_i$, $V_i$를 다음으로 바꾼다.

| $m_i$ | 새 $U_i$ | 새 $V_i$ |
|---|---|---|
| $0$ | $U_i$ | $\psi(b_i) V_i^-$ |
| $1$ | $U_i \psi(b_i)$ | $V_i^-$ |
| $-1$ | $U_i^-$ | $w_i \psi(b_i) V_i^-$ |

맞는 $(q, a)$가 없으면 아무것도 바꾸지 않는다. $m_i = -1$이면 전이함수의 조건 (가)에 의해 $a_i \ne {\blacktriangleright}$이므로 $p_i \ge 1$이고 $U_i \ne \varepsilon$이다. 그래서 $e$에 대한 [[mathematical-induction|귀납법]]으로 이 단어들은 늘 $N^e(I_N(x))$를 위의 방법으로 적은 것이다. 바꾸는 함수들은 BF (1)의 (i), (ii)와 PF (6), CL (1)–(4)에 의해 $\mathsf{FP}$의 원소이다. 바꿀 때 $|S|$는 그대로이고 $i$마다 $|U_i| + |V_i|$는 많아야 $1$ 커지므로, 단어의 값이 무엇이든 길이의 합은 많아야 $k$ 커진다. BR (4)의 (ii)와 BR (2)를 $e$에 대한 재귀에 쓰면 $S$는 $(x, e)$의 $\mathsf{FP}$의 원소인 함수이고, $R$은 "$S = \chi(q_+)$이다"이므로 CL (4)에 의해 $\mathsf{P}$에 속한다.

TS (2)의 (iv)에 의해 모든 $n$에서 $T(n) \le Cn^d + C$인 수 $C, d \ge 1$이 있다. (i)을 $t = C|x|^d + C$로 쓰면 $\Pr_{|r| = C|x|^d + C}[R(x, r)] = \operatorname{acc}_N(x)$이다.

(iii) $p(n) = Cn^d + C$라 하자. 동전을 던져 테이프 $2$에 적는 동안 테이프 $3$에서는 $1^{p(n) + 1}$을 적어 시간을 재고, 그 뒤에 $R$을 계산하는 기계를 만든다.

**부품.** $D_1$은 처음 배치 $I(x)$에서 시작해 BT (9)의 (i)로 머리를 끝으로 보내고, 이어서 $x$에서 값이 $1^{p(|x|) + 1}$인 함수의 PF (2)의 깨끗한 프로그램을 실행하는 프로그램이다. 이 함수는 BF (2)의 (iv)에 의해 $\mathsf{FP}$의 원소이다. 앞의 것은 $|x| + 2$걸음을 쓰고, 뒤의 것은 테이프를 바꾸므로 한 걸음 이상을 쓴다. 따라서 둘 다 처음 상태가 멈춤 상태가 아니고, BT (1)의 (∗)가 성립하여 BT (1)로 이을 수 있다. $D_1$은 어떤 시각 $h$에 테이프 $1$이 $x$, 테이프 $2$가 $1^{p(|x|) + 1}$, 나머지가 $\varepsilon$인 더미 배치로 멈춘다. TM (3)의 (iii)에 의해 테이프 $2$에서 읽는 단어의 길이는 $h$ 이하이므로 $p(|x|) + 1 \le h$이다. $h$는 $x$로 정해지고, 어떤 다항 상한 $P_1$에 대하여 $h \le |x| + 2 + P_1(|x|)$이다.

$D_2$는 관계 $R'(x, y)$, 곧 "$R(x, \operatorname{take}(y, 1^{p(|x|)}))$이다"의 특성함수의 깨끗한 프로그램이다. $R' \in \mathsf{P}$이다. 어떤 다항 상한 $P_2$에 대하여 걸음 수는 $P_2(|x| + |y|)$ 이하이다.

테이프의 수 $k$를 넉넉히 잡고 번호를 옮긴다. $D_1$의 테이프 $1$, $2$는 $1$, $3$으로 옮기고 $D_1$의 나머지는 $5$ 이상의 번호로 옮긴다. BT (7)의 (i)의 기계이므로 테이프 $2$와 $4$를 읽지도 바꾸지도 않는다. $D_2$는 PF (3)으로 입력 테이프 $1$, $2$, 출력 테이프 $4$, 빌려 쓰는 테이프는 $5$ 이상으로 둔다. BT (7)의 (i)과 TM (4)에 의해 두 프로그램의 글자의 집합은 같은 $\Gamma$이고 상태의 집합 $Q_1$, $Q_2$는 서로소라고 해도 된다. $D_1$, $D_2$의 처음 상태를 $q_1$, $q_2$, 멈춤 상태를 $h_1$, $h_2$라 하자.

**기계 $N$.** 상태의 집합은 $Q_1 \cup Q_2$에 새 상태 $q_+$, $q_-$를 더한 것이고, 처음 상태는 $q_1$이다. $c \in \{0, 1\}$에 대하여 전이함수 $\delta_c$를 다음으로 정한다.

- $q \in Q_1 - \{h_1\}$: 테이프 $2$가 아닌 곳에서는 $D_1$과 같이 한다. 테이프 $2$에서는 ${\blacktriangleright}$를 읽으면 그대로 두고, 다른 글자를 읽으면 $c$를 쓴다. 어느 쪽이든 머리 $2$를 오른쪽으로 옮긴다.
- $h_1$: 글자를 바꾸지 않는다. 머리 $2$가 ${\blacktriangleright}$가 아닌 글자를 읽으면 왼쪽으로 옮기고, 다른 머리는 그대로 둔다. 상태는 $q_2$가 된다.
- $q \in Q_2 - \{h_2\}$: $D_2$와 같이 한다.
- $h_2$: 테이프와 머리를 그대로 두고, 머리 $4$가 읽는 글자가 $1$이면 $q_+$, 아니면 $q_-$가 된다.

전이함수의 조건 (가)–(다)가 성립하므로 $N$은 비결정적 튜링 기계이다.

**계산.** $x \in A^*$이고 선택 단어가 $e = e_1 e_2 \cdots$이라 하자($e_j \in \{0, 1\}$). $1 \le s \le h$에 대한 귀납법으로, $s$걸음 뒤 상태와 테이프 $2$가 아닌 테이프와 그 머리는 $D_1$의 것과 같고, 테이프 $2$는 $\operatorname{tape}(e_2 \cdots e_s)$, 머리 $2$의 자리는 $s$이다. 첫 걸음에는 ${\blacktriangleright}$를 읽어 $e_1$을 버리고, $s + 1$번째 걸음에는 칸 $s$에 $e_{s+1}$을 쓴다. $h$걸음 뒤에 상태가 처음으로 $h_1$이 되고, 다음 걸음에 머리 $2$가 칸 $h \ge 1$에서 $h - 1$로 간다. $y = e_2 \cdots e_h$의 길이가 $h - 1$이므로 이제 $N$은 상태가 $q_2$이고 테이프 $1$, $2$, $3$에 $x$, $y$, $1^{p(|x|) + 1}$이 있고 나머지가 빈 더미 배치에 있다. 이어서 $D_2$를 실행해 $R'(x, y)$이면 단어 $1$, 아니면 단어 $0$을 테이프 $4$에 적고 머리 $4$를 그 글자 위에 둔 채 $h_2$에 이르며, 한 걸음 뒤에 $R'(x, y)$이면 $q_+$, 아니면 $q_-$로 멈춘다. 전체 걸음 수는
$$
h + 1 + P_2(|x| + h - 1) + 1
$$
이하이다. $H(n) = n + 2 + P_1(n)$, $T(n) = H(n) + 2 + P_2(n + H(n))$으로 두면 이 수는 $T(|x|)$ 이하이고, TS (2)에 의해 $T$는 다항식으로 유계이다. 멈춘 뒤에는 배치가 그대로이므로 $N$은 $A$ 위에서 $T$ 시간 안에 멈춘다.

**수용 확률.** $p = p(|x|)$, $t = T(|x|)$라 하자. $h - 1 \ge p$이므로 $\operatorname{take}(y, 1^p) = e_2 \cdots e_{p+1}$이고, $|e| = t$일 때 $N^e(I_N(x))$의 상태가 $q_+$인 것은 정확히 $R(x, e_2 \cdots e_{p+1})$일 때이다. $e$에 $e_2 \cdots e_{p+1}$을 대응시키는 함수 $\{0, 1\}^t \to \{0, 1\}^p$의 섬유는 모두 원소가 $2^{t-p}$개이다. 나머지 $t - p$개의 자리는 아무렇게나 정해도 되기 때문이다. 따라서 섬유로 나누어 세기의 (3)에 의해 $\operatorname{acc}_N(x) = \Pr_{|r| = p}[R(x, r)]$이다.

마지막 문장은 (ii)와 (iii)에서 바로 나온다.
:::

## 예시와 반례

:::example[글자 1 이 나오는지를 동전으로 묻기]
$L$을 $1$이 나오는 단어 $x \in \{0, 1\}^*$ 전체라 합시다. $x$와 같은 길이의 동전 단어 $s$에 대하여, 두 단어가 모두 $1$인 자리의 개수가 홀수이면 $S(x, s)$라 정합니다. [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (4)의 (i)로 이런 자리를 셀 수 있으므로 $S \in \mathsf{P}$입니다.

$x = 0000$이면 그런 자리가 없으므로 확률은 $0$입니다. $x = 0110$이면 $s$의 둘째와 셋째 글자 가운데 정확히 하나가 $1$이어야 하므로 $16$개 가운데 $8$개, 확률은 $\frac{1}{2}$입니다. 일반으로 $x$의 $i$번째 글자가 $1$이면, $s$의 $i$번째 글자를 뒤집을 때마다 홀수와 짝수가 바뀌므로 정확히 절반의 $s$에서 $S(x, s)$입니다. $\lambda(x) = 1^{|x|}$로 (1)을 쓰면 $L$의 $(\frac{1}{2}, 0)$-판정을 얻습니다. 물론 $x$를 끝까지 읽어도 답을 알 수 있으므로 $L$은 $\mathsf{P}$에 속합니다. 정의가 어떻게 쓰이는지 보기 위한 예입니다.
:::

:::example[남는 동전은 비율을 바꾸지 않는다]
$|\lambda(x)| = 1$이고 $S(x, s)$가 $s = 1$일 때만 성립한다고 합시다. 확률은 $\frac{1}{2}$입니다. 동전을 세 번 던져 첫 글자만 쓰면 $r = 100, 101, 110, 111$의 네 개가 맞고, $\frac{4}{8} = \frac{1}{2}$로 같습니다.
:::

:::counterexample[증명서는 동전 단어가 아니다]
$n = 91$이 합성수라는 증명서로 $1 < \operatorname{val}(y) < 91$이고 $\operatorname{val}(y)$가 $91$의 약수인 $y \in \{0, 1\}^7$을 받는다고 합시다. 여기서 $\operatorname{val}(y)$는 $y$를 이진 표기로 읽은 수입니다. $128$개의 단어 가운데 증명서는 $7$과 $13$을 적은 두 개뿐이어서, 동전으로 고르면 맞힐 확률이 $\frac{2}{128}$입니다. $\mathsf{NP}$의 검증기가 있다고 해서 그것이 곧 $(\frac{1}{2}, 0)$-판정이 되지는 않습니다.
:::

:::counterexample[대부분의 입력에서 맞는 답]
$L$을 $\operatorname{val}(x)$가 $3$의 배수인 $x \in \{0, 1\}^*$ 전체라 하고, 언제나 "아니오"라고 답하는 관계 $R = \emptyset$을 봅시다. 길이 $4$인 단어 $16$개 가운데 $3$의 배수를 적은 것은 $0, 3, 6, 9, 12, 15$의 여섯 개이므로 열 개에서 맞습니다. 그래도 $R$로는 $L$의 $(\frac{2}{3}, \frac{1}{3})$-판정을 만들 수 없습니다. $x = 0011$에서는 동전이 무엇이든 틀리기 때문입니다.
:::

:::counterexample[어느 언어의 판정도 아닌 관계]
$R(x, r)$를 "$r$의 첫 글자가 $1$이다"로 두고 $C \ge 1$로 정하면 모든 $x$에서 확률이 정확히 $\frac{1}{2}$입니다. $\frac{1}{2}$은 $\frac{2}{3}$ 이상도 $\frac{1}{3}$ 이하도 아니므로, $(R, C, d)$는 어떤 언어의 $(\frac{2}{3}, \frac{1}{3})$-판정도 아닙니다. 판정이려면 모든 입력에서 확률이 두 쪽 가운데 하나로 갈라져야 합니다.
:::

## 확인 질문

:::check[NP 완전 언어가 BPP 에 속하면 어떻게 될까요?]
$\mathsf{NP} \subseteq \mathsf{BPP}$가 됩니다. (4)에 의해 $\mathsf{BPP}$는 아래로 닫혀 있으므로 [[np-complete-language|NP 완전 언어]]의 (3)의 (i)을 $\mathcal{D} = \mathsf{BPP}$로 쓰면 됩니다. 이런 언어가 있는지는 알려지지 않았습니다.
:::

:::check[RP 가 BPP 에 포함된다는 증명에서 왜 동전을 두 번 던졌을까요?]
$(\frac{1}{2}, 0)$-판정에서 $x \in L$일 때 아는 것은 확률이 $\frac{1}{2}$ 이상이라는 것뿐이고, $\mathsf{BPP}$는 $\frac{2}{3}$ 이상을 요구합니다. 두 번 던져 한 번이라도 맞으면 된다고 하면 $\frac{3}{4}$ 이상이 되고, $x \notin L$일 때의 확률은 여전히 $0$입니다.
:::

:::check[수용 확률이 0 보다 크다는 것과 비결정적 튜링 기계가 수용한다는 것은 같을까요?]
$T$ 시간 안에 멈추는 $N$에서는 같습니다. 비결정적 튜링 기계는 상태가 $q_+$로 끝나는 선택 단어가 하나라도 있으면 수용하고, 그 단어를 길이 $T(|x|)$로 맞추어도 상태가 같으므로 $\operatorname{acc}_N(x) \ge 1/2^{T(|x|)}$입니다. 다른 것은 요구하는 크기입니다. $\mathsf{NP}$에서는 $0$보다 크기만 하면 되고, $\mathsf{RP}$에서는 $\frac{1}{2}$ 이상이어야 합니다.
:::
