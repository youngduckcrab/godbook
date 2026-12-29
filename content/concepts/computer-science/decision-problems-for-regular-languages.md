---
title: 정규언어의 결정 문제
title_en: Decision Problems for Regular Languages
aliases: [오토마톤의 부호, 표준 오토마톤, 정규언어의 판정, 오토마톤의 동치 문제, decision problems for finite automata, code of a finite automaton, emptiness problem, equivalence of finite automata]
kind: theorem
field: computer-science
msc: ["68Q45", "03D20"]
level: undergrad
summary: 유한 오토마톤을 수 하나로 적으면, 그 오토마톤이 단어를 받아들이는지, 언어가 비어 있는지, 모든 단어인지, 무한한지, 두 오토마톤의 언어가 같은지, 포함되는지, 만나는지를 모두 원시 재귀 관계로 판정할 수 있다.
requires: [deterministic-finite-automaton, short-words-decide-regular-languages, pumping-lemma-for-regular-languages, boolean-operations-on-regular-languages, distinguishing-states, formal-language, string-of-symbols, code-of-finite-sequence, primitive-recursive-relation, primitive-recursive-function, basic-primitive-recursive-functions, decidable-set-and-relation, unbounded-minimization, division-theorem, mathematical-induction]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "Exercise 6, p.4"
    checked: original
    note: "두 오토마톤의 언어가 다르면 상태의 수의 곱보다 짧은 단어에서 답이 갈린다는 연습문제이다. (4)의 같은가의 판정이 이 한계를 쓴다. 오토마톤을 수로 적고 판정하는 관계가 원시 재귀임을 보이는 부분은 이 사이트에서 적었다."
  - ref: coq-reglang
    loc: "dfa.v:218–269 (Decidability of Language Equivalence: dfa_inhab, dfa_empty, dfa_equiv, dfa_incl)"
    checked: original
    note: "출처는 언어가 비어 있는지를 도달 가능한 상태로 판정하고, 같은가와 포함되는가를 두 오토마톤을 합친 오토마톤이 비어 있는가로 바꾼다. 이 항목은 길이가 정해진 단어를 모두 살펴보는 방법을 쓴다. 출처에서 판정할 수 있다는 것은 증명 보조기 안의 계산이고, 여기서는 원시 재귀 관계라는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 부호와 한계의 식, 배치의 짝, 환원의 방향을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
오토마톤, $\hat{\delta}$, $L(\mathcal{A})$는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 단어와 길이 $|w|$는 [[formal-language|언어와 언어의 연산]]의 것이다. 부호 $\operatorname{code}$, 길이 $\operatorname{lh}(m)$, $i$번째 성분 $(m)_i$, $\operatorname{rep}$는 [[code-of-finite-sequence|유한열의 부호]]의 것이고, $k$자리 관계와 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. 수는 $0$ 이상인 정수이고 $m, n$은 수이다.

**표준 알파벳.** $\mathsf{A}_m = \{0, 1, \dots, m - 1\}$로 둔다. $\mathsf{A}_0 = \emptyset$이다. $\mathsf{A}_m$ 위의 단어는 수의 기호열이므로 부호를 갖는다. $u$가 $\mathsf{A}_m$ 위의 단어의 부호라는 $2$자리 관계를 $\operatorname{WdC}(m, u)$로 쓴다.

**표준 오토마톤과 그 부호.** $n \ge 1$이고 상태의 집합이 $\mathsf{A}_n$, 알파벳이 $\mathsf{A}_m$인 결정적 유한 오토마톤 $\mathcal{A} = (\mathsf{A}_n, \mathsf{A}_m, \delta, q_0, F)$를 **표준 오토마톤**이라 한다. $i \in F$이면 $f_i = 1$, 아니면 $f_i = 0$으로 두자. 처음 세 성분이 $m$, $n$, $q_0$이고 나머지 성분이
$$
\begin{gathered}
s(4 + i) = f_i, \\
s(4 + n + im + a) = \delta(i, a) \\
(0 \le i < n,\ 0 \le a < m)
\end{gathered}
$$
인 길이 $3 + n + nm$인 기호열 $s$의 부호 $\operatorname{code}(s)$를 $\mathcal{A}$의 **부호**라 한다. 어떤 표준 오토마톤의 부호인 수 $d$를 **오토마톤의 부호**라 하고, 그것이 나타내는 오토마톤을 $\mathcal{A}_d$, 그 언어를 $L(d)$로 쓴다. 이 $1$자리 관계를 $\operatorname{DfaC}(d)$로 쓴다.

1. (옮겨 적기) $\mathcal{A}$가 글자가 $m$개인 알파벳 $\Sigma$ 위의, 상태가 $n$개인 결정적 유한 오토마톤이고 $\kappa : \Sigma \to \mathsf{A}_m$이 전단사라 하자. 단어 $w = a_1 \cdots a_l$에 대하여 $\kappa(w) = \kappa(a_1) \cdots \kappa(a_l)$로 쓰면, 모든 $w \in \Sigma^*$에서 $w \in L(\mathcal{A})$인 것이 정확히 $\kappa(w) \in L(d)$일 때인 오토마톤의 부호 $d$가 있다. $\mathcal{A}_d$의 상태도 $n$개이다. 서로 다른 표준 오토마톤의 부호는 서로 다르다.
2. (받아들이는가) $\operatorname{DfaC}(d)$와 $\operatorname{WdC}(m, u)$는 원시 재귀 관계이다. $d$가 오토마톤의 부호이고 $u$가 $L(d)$의 단어의 부호라는 $2$자리 관계 $\operatorname{Acc}(d, u)$도 원시 재귀 관계이다.
3. (오토마톤 하나에 관한 물음) $d$가 오토마톤의 부호이고 다음이 성립한다는 $1$자리 관계는 각각 원시 재귀 관계이다.
   - (i) $L(d) = \emptyset$이다.
   - (ii) $L(d)$는 $\mathsf{A}_m$ 위의 단어 전체이다. 여기서 $m = (d)_1$이다.
   - (iii) $L(d)$는 무한집합이다.
4. (두 오토마톤에 관한 물음) $d$, $d'$이 오토마톤의 부호이고 $(d)_1 = (d')_1$이며 다음이 성립한다는 $2$자리 관계는 각각 원시 재귀 관계이다.
   - (i) $L(d) \subseteq L(d')$이다.
   - (ii) $L(d) = L(d')$이다.
   - (iii) $L(d) \cap L(d') \ne \emptyset$이다.

원시 재귀 관계는 재귀 관계이므로([[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)) 위의 관계는 모두 결정가능하다.
:::

:::english
Automata, $\hat{\delta}$ and $L(\mathcal{A})$ are as in "deterministic finite automaton"; words and lengths $|w|$ are as in "languages and operations on languages". The code $\operatorname{code}$, the length $\operatorname{lh}(m)$, the $i$-th component $(m)_i$ and $\operatorname{rep}$ are as in "codes of finite sequences", and $k$-place relations and primitive recursive relations are as in "primitive recursive relation". Numbers are integers $\ge 0$, and $m, n$ are numbers.

**Standard alphabets.** Put $\mathsf{A}_m = \{0, 1, \dots, m - 1\}$, so $\mathsf{A}_0 = \emptyset$. A word over $\mathsf{A}_m$ is a string of numbers and therefore has a code. The $2$-place relation "$u$ is the code of a word over $\mathsf{A}_m$" is written $\operatorname{WdC}(m, u)$.

**Standard automata and their codes.** A deterministic finite automaton $\mathcal{A} = (\mathsf{A}_n, \mathsf{A}_m, \delta, q_0, F)$ with $n \ge 1$, state set $\mathsf{A}_n$ and alphabet $\mathsf{A}_m$ is a **standard automaton**. Let $f_i = 1$ if $i \in F$ and $f_i = 0$ otherwise. The **code** of $\mathcal{A}$ is $\operatorname{code}(s)$, where $s$ is the string of length $3 + n + nm$ whose first three components are $m$, $n$, $q_0$ and whose other components are
$$
\begin{gathered}
s(4 + i) = f_i, \\
s(4 + n + im + a) = \delta(i, a) \\
(0 \le i < n,\ 0 \le a < m).
\end{gathered}
$$
A number $d$ that is the code of some standard automaton is called a **code of an automaton**; the automaton it denotes is $\mathcal{A}_d$, and its language is $L(d)$. This $1$-place relation is written $\operatorname{DfaC}(d)$.

1. (Transcription) Let $\mathcal{A}$ be a deterministic finite automaton with $n$ states over an alphabet $\Sigma$ with $m$ letters, and let $\kappa : \Sigma \to \mathsf{A}_m$ be a bijection. Write $\kappa(w) = \kappa(a_1) \cdots \kappa(a_l)$ for a word $w = a_1 \cdots a_l$. Then there is a code $d$ of an automaton such that for every $w \in \Sigma^*$, $w \in L(\mathcal{A})$ exactly when $\kappa(w) \in L(d)$. $\mathcal{A}_d$ also has $n$ states. Distinct standard automata have distinct codes.
2. (Acceptance) $\operatorname{DfaC}(d)$ and $\operatorname{WdC}(m, u)$ are primitive recursive relations. The $2$-place relation $\operatorname{Acc}(d, u)$, "$d$ is a code of an automaton and $u$ is the code of a word in $L(d)$", is also primitive recursive.
3. (Questions about one automaton) Each of the $1$-place relations "$d$ is a code of an automaton and the following holds" is primitive recursive: (i) $L(d) = \emptyset$; (ii) $L(d)$ is the set of all words over $\mathsf{A}_m$, where $m = (d)_1$; (iii) $L(d)$ is infinite.
4. (Questions about two automata) Each of the $2$-place relations "$d$, $d'$ are codes of automata, $(d)_1 = (d')_1$, and the following holds" is primitive recursive: (i) $L(d) \subseteq L(d')$; (ii) $L(d) = L(d')$; (iii) $L(d) \cap L(d') \ne \emptyset$.

Primitive recursive relations are recursive (part (1) of "recursive relations and decidable sets"), so all of these relations are decidable.
:::

## 직관

"언어가 비어 있는지 알 수 있다"는 말은 누가 무엇을 받아 무엇을 답하는지 정해야 뜻이 분명해집니다. 언어는 무한집합일 수 있으므로 그대로 건네줄 수 없습니다. 건네줄 수 있는 것은 전이표입니다. 전이표는 유한한 표이므로 한 줄로 늘어놓으면 수의 유한 열이 되고, 유한 열은 수 하나로 적을 수 있습니다. 그러면 물음은 "이 수는 이런 성질을 갖는가"가 되고, 답하는 방법이 있다는 것은 그 관계가 재귀 관계라는 말이 됩니다.

서류철에 비유하면, 첫 장에는 글자의 수와 상태의 수와 처음 상태를 적고, 다음 $n$장에는 끝 상태인지를, 그다음에는 전이표를 한 행씩 이어 적은 것입니다. 상태 $i$에서 글자 $a$를 읽을 때의 칸이 몇째 장인지는 $4 + n + im + a$로 셈할 수 있습니다. 그래서 단어를 읽는 일은 장을 찾아 넘기는 일을 되풀이하는 것이고, 이것이 원시 재귀입니다.

(3)과 (4)의 물음은 겉으로는 무한히 많은 단어에 관한 것입니다. 앞에서 증명한 [[short-words-decide-regular-languages|짧은 단어로 정규언어 판정하기]]와 [[pumping-lemma-for-regular-languages|정규언어의 펌핑 보조정리]]가 이것을 길이가 정해진 단어에 관한 물음으로 바꿉니다. 길이와 글자가 정해지면 단어의 부호도 어떤 수를 넘지 않으므로, 그 수까지 모두 살펴보면 됩니다. 빠른 방법은 아니지만 언제나 끝나는 방법입니다.

## 증명

:::idea
읽은 글자의 수에 대한 원시 재귀로 상태를 셈한다. 나머지 물음은 길이의 한계가 있는 단어만 보면 되고, 그런 단어의 부호는 $\operatorname{rep}$으로 적은 수를 넘지 않으므로 유계 한정으로 쓴다.
:::

:::hint
수 $d$가 오토마톤의 부호인지는 길이가 맞는지, 성분들이 정해진 범위에 드는지만 보면 안다.
:::

:::hint
$j$글자를 읽은 뒤의 상태를 $q$라 하면 $j + 1$글자를 읽은 뒤의 상태는 $d$의 $4 + n + qm + (u)_{j+1}$번째 성분이다.
:::

:::proof
유한열의 부호의 번호에 "CD"를, 원시 재귀 관계의 번호에 "RR"을 붙여 인용한다. 덧셈과 곱셈은 [[basic-primitive-recursive-functions|기본적인 원시 재귀 함수]]의 (2)에 의해, $\operatorname{lh}(m)$, $(m)_i$, $\operatorname{rep}(b, \ell)$은 CD (4)에 의해 원시 재귀 함수이다. 원시 재귀 함수들의 등식과 부등식은 RR (1)과 (3)에 의해, 그 논리 연산과 유계 한정은 RR (2)와 (4)에 의해 원시 재귀 관계이다. "$R$이면 $S$"는 $R$의 여집합과 $S$의 합집합이다.

**(1)** 상태의 집합 $Q$에서 $\mathsf{A}_n$으로의 전단사 $\varphi$를 하나 잡는다($q_0 \in Q$이므로 $n \ge 1$이다). $p \in \mathsf{A}_n$, $b \in \mathsf{A}_m$에서 $\delta'(p, b) = \varphi(\delta(\varphi^{-1}(p), \kappa^{-1}(b)))$로 두고 $\mathcal{A}' = (\mathsf{A}_n, \mathsf{A}_m, \delta', \varphi(q_0), \varphi(F))$라 하자. $w$의 길이에 대한 [[mathematical-induction|귀납법]]으로 $\hat{\delta'}(\varphi(q_0), \kappa(w)) = \varphi(\hat{\delta}(q_0, w))$이다. $w = \varepsilon$이면 양쪽이 $\varphi(q_0)$이고, $w$에서 성립하면 $wa$에서는
$$
\begin{aligned}
&\hat{\delta'}(\varphi(q_0), \kappa(w)\kappa(a)) \\
&\quad = \delta'(\varphi(\hat{\delta}(q_0, w)), \kappa(a)) \\
&\quad = \varphi(\delta(\hat{\delta}(q_0, w), a)) \\
&\quad = \varphi(\hat{\delta}(q_0, wa))
\end{aligned}
$$
이다. $\varphi$가 단사이므로 $\hat{\delta}(q_0, w) \in F$인 것과 $\hat{\delta'}(\varphi(q_0), \kappa(w)) \in \varphi(F)$인 것은 같다. $\mathcal{A}'$의 부호를 $d$로 둔다.

부호에서 $m$, $n$, $q_0$, $F$, $\delta$를 되찾을 수 있다. $\operatorname{code}$는 단사이고(CD (1)), 기호열의 처음 세 성분이 $m$, $n$, $q_0$이며, [[division-theorem|나눗셈 정리]]에 의해 $0 \le e < nm$인 $e$는 $0 \le i < n$, $0 \le a < m$인 꼴 $im + a$로 꼭 한 가지로 쓰이므로 나머지 성분이 $F$와 $\delta$를 정한다. 따라서 서로 다른 표준 오토마톤의 부호는 서로 다르다.

**(2)** 위에서 본 것에 의해 $\operatorname{DfaC}(d)$인 것은 정확히 다음이 모두 성립할 때이다. 여기서 $m = (d)_1$, $n = (d)_2$로 줄여 쓴다.
- $n \ge 1$, $(d)_3 < n$, $\operatorname{lh}(d) = 3 + n + nm$.
- 모든 $i < n$에서 $(d)_{4+i} \le 1$.
- 모든 $e < nm$에서 $(d)_{4+n+e} < n$.

필요하다는 것은 정의에서 바로 나온다. 거꾸로 이 조건이 성립하면 $F = \{i < n : (d)_{4+i} = 1\}$, $\delta(i, a) = (d)_{4+n+im+a}$, $q_0 = (d)_3$으로 정한 표준 오토마톤의 부호가 $d$이다. 따라서 $\operatorname{DfaC}$는 원시 재귀 관계이다. $\operatorname{WdC}(m, u)$는 $1 \le i \le \operatorname{lh}(u)$인 모든 $i$에서 $(u)_i < m$이라는 것이므로 CD (5)에 의해 원시 재귀 관계이다.

$3$자리 함수 $\operatorname{run}$를 다음 원시 재귀로 정한다.
$$
\begin{aligned}
\operatorname{run}(d, u, 0) &= (d)_3, \\
\operatorname{run}(d, u, j + 1) &= (d)_{e}, \\
e = 4 + (d)_2 &+ \operatorname{run}(d, u, j)\cdot(d)_1 \\
&+ (u)_{j+1}
\end{aligned}
$$
[[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 $\operatorname{run}$는 원시 재귀 함수이다. $d$가 오토마톤의 부호이고 $u$가 $\mathsf{A}_m$ 위의 단어 $w$의 부호이면, $0 \le j \le |w|$인 모든 $j$에서
$$
\operatorname{run}(d, u, j) = \hat{\delta}(q_0, w|_j)
$$
임을 $j$에 대한 귀납법으로 보인다. $w|_j$는 $w$의 처음 $j$글자이다. $j = 0$이면 양쪽이 $q_0$이다. $j$에서 성립하고 $j < |w|$이면, $(u)_{j+1} = w(j + 1) < m$이고 $\operatorname{run}(d, u, j) < n$이므로 오른쪽은 $\delta(\hat{\delta}(q_0, w|_j), w(j+1)) = \hat{\delta}(q_0, w|_{j+1})$이다. 따라서 $\operatorname{Acc}(d, u)$는
$$
\begin{gathered}
\operatorname{DfaC}(d), \quad \operatorname{WdC}((d)_1, u), \\
(d)_{4 + \operatorname{run}(d, u, \operatorname{lh}(u))} = 1
\end{gathered}
$$
이 모두 성립하는 것이고, 원시 재귀 관계이다.

**짧은 단어의 부호.** $w$가 $\mathsf{A}_m$ 위의 단어이고 $|w| \le \ell$이면 성분이 모두 $m$ 이하이므로 CD (2)(iv)에 의해 $\operatorname{code}(w) \le \operatorname{rep}(m, \ell)$이다. 이것을 $(\ast)$로 인용한다. 아래에서 $m = (d)_1$, $n = (d)_2$, $n' = (d')_2$이다.

**(3)** (i) 짧은 단어로 정규언어 판정하기의 (2)(i)에 의해, $L(d) \ne \emptyset$이면 길이가 $n$보다 작은 $L(d)$의 단어가 있고 그 부호는 $(\ast)$에 의해 $\operatorname{rep}(m, n)$ 이하이다. 따라서 (i)의 관계는
$$
\begin{gathered}
\operatorname{DfaC}(d) \text{이고} \\
\exists u \le \operatorname{rep}(m, n)\, \operatorname{Acc}(d, u) \text{가 아니다}
\end{gathered}
$$
라는 것이다. (ii) 같은 항목의 (2)(ii)에 의해 (ii)의 관계는, $\operatorname{DfaC}(d)$이고 $\operatorname{WdC}(m, u)$인 모든 $u \le \operatorname{rep}(m, n)$에서 $\operatorname{Acc}(d, u)$라는 것이다. (iii) [[pumping-lemma-for-regular-languages|정규언어의 펌핑 보조정리]]의 (3)에 의해 $L(d)$가 무한한 것은 $n \le |w| < 2n$인 $w \in L(d)$가 있는 것과 같다. 따라서 (iii)의 관계는
$$
\begin{aligned}
\exists u \le \operatorname{rep}(m, 2n)\,(&\operatorname{Acc}(d, u), \\
&n \le \operatorname{lh}(u) < 2n)
\end{aligned}
$$
이다. 괄호 안은 적은 것이 모두 성립한다는 뜻이다.

**(4)** $\operatorname{DfaC}(d)$, $\operatorname{DfaC}(d')$, $(d)_1 = (d')_1$은 원시 재귀 관계이다. 이것이 성립할 때 다음과 같다.

(i) 짧은 단어로 정규언어 판정하기의 (3)(i)과 $(\ast)$에 의해 $L(d) \subseteq L(d')$인 것은, $\operatorname{Acc}(d, u)$인 모든 $u \le \operatorname{rep}(m, nn')$에서 $\operatorname{Acc}(d', u)$인 것과 같다. (ii)는 $L(d) \subseteq L(d')$이고 $L(d') \subseteq L(d)$라는 것이므로 (i)에서 나온다.

(iii) [[boolean-operations-on-regular-languages|정규언어의 여집합, 교집합, 합집합]]의 (2)에 의해 $L(d) \cap L(d')$은 상태가 $nn'$개인 오토마톤의 언어이다. 짧은 단어로 정규언어 판정하기의 (2)(i)에 의해 이 언어가 비어 있지 않은 것은 길이가 $nn'$보다 작은 단어를 가질 때이다. 따라서 (iii)은 $\operatorname{Acc}(d, u)$이고 $\operatorname{Acc}(d', u)$인 $u \le \operatorname{rep}(m, nn')$이 있다는 것이다. 모두 원시 재귀 관계이다.
:::

## 예시와 반례

:::example[전이표 하나를 한 줄로 적기]
글자가 $0$, $1$이고 상태가 $0$, $1$이며 처음 상태와 끝 상태가 모두 $0$인 다음 오토마톤은 글자 $0$이 짝수 번 나오는 단어를 받아들입니다.

| | $0$ | $1$ |
|---|---|---|
| $0$ | $1$ | $0$ |
| $1$ | $0$ | $1$ |

$m = 2$, $n = 2$, $q_0 = 0$, $f_0 = 1$, $f_1 = 0$이고 표를 행마다 이어 적으면 $1, 0, 0, 1$이므로, 부호는 길이가 $3 + 2 + 4 = 9$인 기호열
$$
\langle 2, 2, 0, 1, 0, 1, 0, 0, 1 \rangle
$$
의 부호입니다. 단어 $010$을 읽어 봅시다. 상태 $0$에서 글자 $0$의 칸은 $4 + 2 + 0 \cdot 2 + 0 = 6$번째이고 값은 $1$입니다. 상태 $1$에서 글자 $1$의 칸은 $4 + 2 + 1 \cdot 2 + 1 = 9$번째이고 값은 $1$입니다. 상태 $1$에서 글자 $0$의 칸은 $8$번째이고 값은 $0$입니다. 마지막 상태가 $0$이고 $4 + 0 = 4$번째 성분이 $1$이므로 받아들입니다.
:::

:::example[위의 오토마톤에 세 물음을 묻기]
$n = 2$이므로 길이가 $2$보다 작은 단어 $\varepsilon$, $0$, $1$만 보면 됩니다. $\varepsilon$을 받아들이므로 언어는 비어 있지 않고, $0$을 받아들이지 않으므로 모든 단어가 아닙니다. 무한한지는 길이가 $2$ 이상 $4$ 미만인 단어로 압니다. $00$을 받아들이므로 무한합니다. 끝 상태만 바꾼 $\langle 2, 2, 0, 0, 1, 1, 0, 0, 1 \rangle$의 언어와 견주면, 길이가 $4$보다 작은 어느 단어도 둘 다 받아들이지는 않으므로 두 언어는 만나지 않습니다.
:::

:::counterexample[한계 없이 찾기만 하는 방법]
단어를 짧은 것부터 하나씩 읽혀 보며 받아들이는 단어가 나오기를 기다린다고 합시다. 언어가 비어 있지 않으면 언젠가 찾습니다. 언어가 비어 있으면 이 찾기는 끝나지 않고, "비어 있다"고 답할 때가 오지 않습니다. 이 방법이 주는 것은 [[unbounded-minimization|최소화]]로 만든 부분함수이고, 언어가 비어 있는 $d$에서 정의되지 않습니다. 어디까지 찾으면 되는지를 미리 셈할 수 있어야 판정이 됩니다.
:::

:::counterexample[살펴볼 길이를 하나 줄이면]
$\langle 1, 2, 0, 0, 1, 1, 1 \rangle$은 글자가 $0$ 하나, 상태가 $0$, $1$이고 처음 상태가 $0$, 끝 상태가 $1$이며 모든 전이가 $1$로 가는 오토마톤을 나타냅니다. 언어는 길이가 $1$ 이상인 단어 전체입니다. $n = 2$인데 길이가 $1$보다 작은 단어 $\varepsilon$만 보면 받아들이는 단어를 찾지 못합니다. 이 오토마톤에서는 길이 $n - 1$까지 보아야 합니다.
:::

## 확인 질문

:::check[글자가 하나도 없는 표준 오토마톤의 언어는 무엇이고, (3)의 세 물음의 답은 무엇일까요?]
$m = 0$이면 단어는 $\varepsilon$ 하나뿐입니다. 처음 상태가 끝 상태이면 언어는 $\{\varepsilon\}$이고, 비어 있지 않으며, $\mathsf{A}_0$ 위의 단어 전체이고, 무한하지 않습니다. 처음 상태가 끝 상태가 아니면 언어는 $\emptyset$이고, 단어 전체가 아니며, 무한하지 않습니다.
:::

:::check[알파벳이 같은 두 오토마톤의 언어를 합치면 모든 단어가 되는지도 판정할 수 있을까요?]
할 수 있습니다. $L(d) \cup L(d')$은 정규언어의 여집합, 교집합, 합집합의 (2)에 의해 상태가 $nn'$개인 오토마톤의 언어이고, 그것이 단어 전체인지는 길이가 $nn'$보다 작은 단어로 압니다. 그래서 $\operatorname{WdC}(m, u)$인 모든 $u \le \operatorname{rep}(m, nn')$에서 $\operatorname{Acc}(d, u)$이거나 $\operatorname{Acc}(d', u)$인지를 보면 됩니다.
:::

:::check[두 언어가 같은지 볼 때 길이의 한계를 nn′ 보다 작게 잡을 수 있을까요?]
있습니다. [[distinguishing-states|상태를 구별하는 짧은 단어]]의 (4)에 의해 두 언어가 다르면 길이가 $n + n' - 2$ 이하인 단어에서 답이 갈립니다. 판정할 수 있다는 결론에는 어느 한계를 써도 됩니다.
:::
