---
title: 문맥자유문법의 결정 문제
title_en: Decision Problems for Context-Free Grammars
aliases: [문법의 부호, 문맥자유문법의 소속 문제, 문맥자유문법의 공집합 문제, decision problems for context-free grammars, code of a grammar, membership problem, emptiness problem for grammars]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45", "03D20"]
level: undergrad
summary: 문맥자유문법을 수 하나로 적으면, 문법이 단어를 만드는지, 만드는 언어가 비어 있는지, 무한한지가 모두 원시 재귀 관계이다. 그래서 문맥자유언어는 모두 결정가능하지만, 결정가능하면서 문맥자유가 아닌 언어도 있다.
requires: [context-free-grammar, derivation-tree, short-derivation-trees, chomsky-normal-form, removing-empty-rules, removing-unit-rules, languages-that-are-not-context-free, formal-language, string-of-symbols, code-of-finite-sequence, course-of-values-recursion, primitive-recursive-relation, primitive-recursive-function, basic-primitive-recursive-functions, division-and-primes-are-primitive-recursive, decidable-set-and-relation, division-theorem, finite-set, disjoint-union-count, injective-surjective-bijective, mathematical-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "CYK.thy:500 (CYK 표의 정의가 놓인 곳), CYK.thy:1009 (cyk), Context_Free_Grammar.thy:2046–2217 (쓸모 있는 변수의 계산: useful_reachable_productive)"
    checked: original
    note: "출처는 촘스키 정규형 문법에서 단어의 소속을 CYK 표로 셈하고, 쓸모 있는 변수를 셈하는 일을 단어를 만드는 변수만 남기는 것과 거기서 시작 변수에서 닿는 변수를 찾는 것으로 나눈다. 이 항목은 정규형으로 고치지 않고 유도 나무의 높이에 대한 재귀로 두 물음을 한 방법으로 다루며, 셈하는 관계가 원시 재귀임을 보인다."
  - ref: coq-undecidability-context-free
    loc: "CFG.v:8–29 (sig, rule, cfg, rew_cfg, rewt, terminal, L)"
    checked: original
    note: "출처도 기호를 수로, 규칙을 수와 수의 목록의 쌍으로, 문법을 시작 기호와 규칙의 목록으로 적는다. 출처에서는 왼쪽에 나오지 않는 수가 글자의 구실을 하고, 여기서는 짝수가 글자, 홀수가 변수이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 부호와 한계의 식, 배치의 짝, 환원의 방향을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유문법, 생성규칙, $L(G)$는 [[context-free-grammar|문맥자유문법]]의 것이고, 단어와 길이 $|w|$는 [[formal-language|언어와 언어의 연산]]의 것이다. 부호 $\operatorname{code}$, 길이 $\operatorname{lh}(m)$, $i$번째 성분 $(m)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이고, $k$자리 관계와 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이며, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. 수는 $0$ 이상인 정수이고 $m$은 수이다.

**수로 된 기호.** 짝수를 글자로, 홀수를 변수로 쓴다. 글자가 $m$개인 알파벳으로 $\mathsf{B}_m = \{0, 2, \dots, 2m - 2\}$, 곧 $2m$보다 작은 짝수 전체의 집합을 쓴다. $\mathsf{B}_0 = \emptyset$이다. $\mathsf{B}_m$ 위의 단어는 수의 기호열이므로 부호를 갖는다.

**문법의 부호.** 수 $g$가 다음을 만족하면 **문법의 부호**라 하고, 이 $1$자리 관계를 $\operatorname{CfgC}(g)$로 쓴다: $\operatorname{lh}(g) \ge 1$이고, $2 \le p \le \operatorname{lh}(g)$인 모든 $p$에서 $r = (g)_p$에 대하여 $(r)_1$이 홀수이며, $2 \le i \le \operatorname{lh}(r)$인 모든 $i$에서 $(r)_i$가 홀수이거나 $2 \cdot (g)_1$보다 작은 짝수이다. 이때 $m = (g)_1$이라 하고
$$
\begin{aligned}
P_g = \{(&(r)_1, \langle (r)_2, \dots, (r)_{\operatorname{lh}(r)} \rangle) : \\
&r = (g)_p,\ 2 \le p \le \operatorname{lh}(g)\}
\end{aligned}
$$
로 둔다. $V_g$를 $1$과, 위의 $r$들의 성분인 홀수 전체로 된 집합이라 하자. $G_g = (V_g, \mathsf{B}_m, P_g, 1)$은 $\mathsf{B}_m$ 위의 문맥자유문법이다. $L(G_g)$를 $L(g)$로 쓴다.

**이름 붙이기.** $G = (V, \Sigma, P, S)$가 문맥자유문법이고 $\Sigma$의 글자가 $m$개라 하자. 전단사 $\kappa : \Sigma \to \mathsf{B}_m$과, $V$에서 홀수 전체의 집합으로 가는 단사 $\varphi$로서 $\varphi(S) = 1$인 것의 쌍 $(\kappa, \varphi)$를 $G$의 **번호 붙이기**라 한다. $\alpha \in (V \cup \Sigma)^*$의 기호를 $\kappa$와 $\varphi$로 모두 바꾼 수의 기호열을 $\nu(\alpha)$로 쓴다. $\alpha \in \Sigma^*$이면 $\nu(\alpha)$는 $\kappa$만으로 정해지므로 $\kappa(\alpha)$로도 쓴다.

1. (모든 문법을 적는다) 문맥자유문법 $G$는 번호 붙이기를 갖는다. $(\kappa, \varphi)$가 $G$의 번호 붙이기이고 $r_1, \dots, r_l$($l \ge 0$)이 $P = \{r_1, \dots, r_l\}$인 생성규칙의 열이며 $r_i = (A_i, \gamma_i)$라 하자. 같은 규칙이 되풀이되어도 된다. 그러면
   $$
   \begin{aligned}
   g &= \operatorname{code}(m, \rho_1, \dots, \rho_l), \\
   \rho_i &= \operatorname{code}(\langle \varphi(A_i) \rangle \frown \nu(\gamma_i))
   \end{aligned}
   $$
   는 문법의 부호이고 $L(g) = \{\kappa(w) : w \in L(G)\}$이다. 또 $w, w' \in \Sigma^*$이고 $\kappa(w) = \kappa(w')$이면 $w = w'$이다.
2. (만드는가) $\operatorname{CfgC}(g)$는 원시 재귀 관계이다. $g$가 문법의 부호이고 $u$가 $L(g)$의 단어의 부호라는 $2$자리 관계 $\operatorname{Gen}(g, u)$도 원시 재귀 관계이다.
3. (비어 있는가, 무한한가) $g$가 문법의 부호이고 $L(g) = \emptyset$이라는 $1$자리 관계와, $g$가 문법의 부호이고 $L(g)$가 무한집합이라는 $1$자리 관계는 원시 재귀 관계이다.
4. (문맥자유언어와 결정가능 집합) $L$이 $\Sigma$ 위의 문맥자유언어이고 $\kappa : \Sigma \to \mathsf{B}_m$이 전단사이면 $\{\operatorname{code}(\kappa(w)) : w \in L\}$은 결정가능 집합이고, 그 특성함수는 원시 재귀 함수이다. 거꾸로는 성립하지 않는다. $L = \{0^n2^n4^n : n \ge 0\}$의 단어의 부호 전체는 특성함수가 원시 재귀 함수인 결정가능 집합이지만, $L$은 $\mathsf{B}_3$ 위의 문맥자유언어가 아니다. 여기서 $0^n2^n4^n$은 글자 $0$, $2$, $4$를 차례로 $n$번씩 쓴 단어이다.
:::

:::english
Context-free grammars, production rules and $L(G)$ are as in "context-free grammar"; words and lengths $|w|$ are as in "languages and operations on languages". The code $\operatorname{code}$, the length $\operatorname{lh}(m)$ and the $i$-th component $(m)_i$ are as in "codes of finite sequences"; $k$-place relations and primitive recursive relations are as in "primitive recursive relation"; decidable sets are as in "recursive relations and decidable sets". Numbers are integers $\ge 0$ and $m$ is a number.

**Symbols as numbers.** Even numbers serve as letters and odd numbers as variables. The alphabet with $m$ letters is $\mathsf{B}_m = \{0, 2, \dots, 2m - 2\}$, the set of all even numbers less than $2m$; $\mathsf{B}_0 = \emptyset$. A word over $\mathsf{B}_m$ is a string of numbers and therefore has a code.

**Codes of grammars.** A number $g$ is a **code of a grammar**, written $\operatorname{CfgC}(g)$ as a $1$-place relation, if $\operatorname{lh}(g) \ge 1$ and for every $p$ with $2 \le p \le \operatorname{lh}(g)$ the number $r = (g)_p$ satisfies: $(r)_1$ is odd, and for every $i$ with $2 \le i \le \operatorname{lh}(r)$, $(r)_i$ is odd or is an even number less than $2 \cdot (g)_1$. In this case put $m = (g)_1$ and
$$
\begin{aligned}
P_g = \{(&(r)_1, \langle (r)_2, \dots, (r)_{\operatorname{lh}(r)} \rangle) : \\
&r = (g)_p,\ 2 \le p \le \operatorname{lh}(g)\}.
\end{aligned}
$$
Let $V_g$ consist of $1$ and all odd numbers that are components of these $r$. Then $G_g = (V_g, \mathsf{B}_m, P_g, 1)$ is a context-free grammar over $\mathsf{B}_m$. Write $L(g)$ for $L(G_g)$.

**Numberings.** Let $G = (V, \Sigma, P, S)$ be a context-free grammar where $\Sigma$ has $m$ letters. A **numbering** of $G$ is a pair $(\kappa, \varphi)$ of a bijection $\kappa : \Sigma \to \mathsf{B}_m$ and an injection $\varphi$ from $V$ to the set of odd numbers with $\varphi(S) = 1$. For $\alpha \in (V \cup \Sigma)^*$, $\nu(\alpha)$ is the string of numbers obtained by replacing every symbol by its image under $\kappa$ or $\varphi$. If $\alpha \in \Sigma^*$, then $\nu(\alpha)$ depends only on $\kappa$ and is also written $\kappa(\alpha)$.

1. (Every grammar can be written down) Every context-free grammar $G$ has a numbering. Let $(\kappa, \varphi)$ be a numbering of $G$ and let $r_1, \dots, r_l$ ($l \ge 0$) be a sequence of production rules $r_i = (A_i, \gamma_i)$ with $P = \{r_1, \dots, r_l\}$, repetitions being allowed. Then
   $$
   \begin{aligned}
   g &= \operatorname{code}(m, \rho_1, \dots, \rho_l), \\
   \rho_i &= \operatorname{code}(\langle \varphi(A_i) \rangle \frown \nu(\gamma_i))
   \end{aligned}
   $$
   is a code of a grammar and $L(g) = \{\kappa(w) : w \in L(G)\}$. Moreover, if $w, w' \in \Sigma^*$ and $\kappa(w) = \kappa(w')$, then $w = w'$.
2. (Membership) $\operatorname{CfgC}(g)$ is a primitive recursive relation. The $2$-place relation $\operatorname{Gen}(g, u)$, "$g$ is a code of a grammar and $u$ is the code of a word in $L(g)$", is also primitive recursive.
3. (Emptiness and infiniteness) The $1$-place relations "$g$ is a code of a grammar and $L(g) = \emptyset$" and "$g$ is a code of a grammar and $L(g)$ is infinite" are primitive recursive.
4. (Context-free languages and decidable sets) If $L$ is a context-free language over $\Sigma$ and $\kappa : \Sigma \to \mathsf{B}_m$ is a bijection, then $\{\operatorname{code}(\kappa(w)) : w \in L\}$ is a decidable set whose characteristic function is primitive recursive. The converse fails: for $L = \{0^n2^n4^n : n \ge 0\}$ the set of all codes of words of $L$ is a decidable set with primitive recursive characteristic function, but $L$ is not a context-free language over $\mathsf{B}_3$. Here $0^n2^n4^n$ is the word consisting of $n$ letters $0$, then $n$ letters $2$, then $n$ letters $4$.
:::

## 직관

문법은 규칙의 유한한 목록입니다. 기호마다 번호를 주면 규칙은 수의 유한 열이 되고, 목록은 그런 열의 열이 됩니다. 열은 수 하나로 적을 수 있으므로 문법도 수 하나로 적힙니다. 글자와 변수가 섞이지 않게 글자에는 짝수를, 변수에는 홀수를 줍니다. 번지를 홀수와 짝수로 나누어 길의 양쪽 집을 구별하는 것과 같습니다. 번지만 보면 어느 쪽 집인지 알 수 있듯이 번호만 보면 글자인지 변수인지 압니다.

문법이 단어를 만드는지 알아볼 때 유도를 아무렇게나 해 보면 끝나지 않을 수 있습니다. $1 \to 1$ 같은 규칙은 얼마든지 되풀이할 수 있기 때문입니다. [[short-derivation-trees|짧은 유도 나무]]는 만들 수 있다면 정해진 높이 안에서 만들 수 있다고 말합니다. 그래서 높이가 $1$ 이하인 나무로 만들 수 있는 것, $2$ 이하인 나무로 만들 수 있는 것을 차례로 셈하다가 그 높이에서 멈추면 됩니다. 높이가 $h$ 이하인 나무가 있는지는 규칙 하나와 단어를 자르는 자리를 정하고, 조각마다 높이가 $h - 1$ 이하인 나무가 있는지를 보면 압니다.

"무한한가"는 촘스키 정규형에서 짧은 유도 나무의 (3)으로 답할 수 있었습니다. 여기서는 정규형을 실제로 셈하지 않습니다. 정규형의 변수가 몇 개를 넘지 않는지만 알면 살펴볼 길이의 범위가 정해지고, 그 범위의 단어를 처음 문법이 만드는지는 이미 판정할 수 있기 때문입니다.

(4)는 문맥자유언어와 결정가능 집합의 관계입니다. 앞에서 만난 $a^nb^nc^n$ 꼴의 언어는 문법으로 만들 수 없지만, 단어를 보고 답하는 것은 쉽습니다. 스택 하나로는 못 하는 셈도 계산으로는 할 수 있는 것입니다.

## 증명

:::idea
높이가 $h$ 이하인 유도 나무가 단어의 $i$번째 글자 다음부터 $j$번째 글자까지를 만드는가를 $h$에 대한 재귀로 정한다. 네 수 $h$, 변수, $i$, $j$를 수 하나로 늘어놓으면 값의 경로 재귀가 되고, 살펴볼 높이는 짧은 유도 나무의 한계로 정한다.
:::

:::hint
문법의 부호 $g$에 나오는 변수의 번호는 $g$ 이하이고 변수의 개수도 $g$ 이하이다. 기호열의 성분은 그 부호보다 작다.
:::

:::hint
높이가 $h - 1$인 줄의 칸은 높이가 $h$인 줄의 칸보다 모두 앞에 오도록 $y = hB + Xc^2 + ic + j$로 늘어놓아 보라.
:::

:::hint
무한한지를 볼 때, 촘스키 정규형 문법에 규칙이 없는 변수를 더해도 정규형이고 언어도 그대로이다.
:::

:::proof
유한열의 부호의 번호에 "CD"를, 원시 재귀 관계의 번호에 "RR"을, 문맥자유문법의 번호에 "CFG"를 붙여 인용한다. 덧셈, 곱셈, 거듭제곱, $\mathbin{\dot{-}}$는 [[basic-primitive-recursive-functions|기본적인 원시 재귀 함수]]의 (2), (3), (5)에 의해, $\operatorname{lh}(m)$, $(m)_i$, $\operatorname{conc}$, $\operatorname{rep}$은 CD (4)에 의해, 몫 $\operatorname{quo}(x, y)$와 나머지 $\operatorname{rem}(x, y)$($y$를 $x$로 나눈 것)는 [[division-and-primes-are-primitive-recursive|나눗셈과 소수의 원시 재귀성]]의 (2)에 의해 원시 재귀 함수이다. 원시 재귀 함수들의 등식과 부등식은 RR (1)과 (3)에 의해, 그 논리 연산과 유계 한정은 RR (2)와 (4)에 의해 원시 재귀 관계이다. 특히 짝수, 홀수라는 것은 $2$로 나눈 나머지에 관한 등식이다.

**(1)** $\Sigma$와 $\mathsf{B}_m$은 둘 다 원소를 $m$개 가지므로 전단사 $\kappa$가 있다. $V$의 원소를 $S = Y_0, Y_1, \dots, Y_v$로 되풀이 없이 늘어놓고 $\varphi(Y_i) = 2i + 1$로 두면 번호 붙이기를 얻는다.

$(\kappa, \varphi)$가 번호 붙이기라 하자. 기호를 보내는 함수는 짝수와 홀수로 나뉘어 $V \cup \Sigma$에서 단사이다. 따라서 $\nu$도 단사이고, $\nu(\alpha\beta) = \nu(\alpha)\nu(\beta)$이다. 특히 마지막 문장이 성립한다. $\rho_i$의 첫 성분 $\varphi(A_i)$는 홀수이고 다른 성분은 홀수이거나 $\mathsf{B}_m$의 원소이므로 $g$는 문법의 부호이고, $P_g = \{(\varphi(A), \nu(\gamma)) : (A, \gamma) \in P\}$이며 $V_g \subseteq \varphi(V)$이다.

$x, y \in (V \cup \Sigma)^*$이고 $x \Rightarrow_G y$이면 $x = \alpha A \beta$, $y = \alpha\gamma\beta$, $(A, \gamma) \in P$인데, $\nu$를 쓰면 $\nu(x)$에서 $\nu(y)$로 가는 $P_g$의 한 걸음이 된다. 거꾸로 $\nu(x)$에 $P_g$의 규칙 $(\varphi(A), \nu(\gamma))$를 써서 $z$를 얻었다면, 바꾼 변수는 $x$에서 같은 자리에 있는 $A$이고 $z = \nu(y)$, $x \Rightarrow_G y$인 $y$가 있다. 걸음의 수에 대한 [[mathematical-induction|귀납법]]으로, $S$에서 $w \in \Sigma^*$로 가는 $G$의 유도가 있는 것과 $1$에서 $\kappa(w)$로 가는, 규칙이 $P_g$인 유도가 있는 것은 같고, $1$에서 $\mathsf{B}_m$ 위의 단어로 가는 $P_g$의 유도의 끝은 모두 $\kappa(w)$ 꼴이다. $1$에서 시작하는 유도에 나오는 변수는 모두 $V_g$의 원소이므로 이것은 $G_g$의 유도이다. 따라서 $L(g) = \{\kappa(w) : w \in L(G)\}$이다.

**$g$로 다스리는 크기.** 아래에서 $g$는 문법의 부호이고 $m = (g)_1$이다. $\operatorname{lh}(g) \ge 1$이므로 $g \ge 1$이다. CD (2)(i)에 의해 $m < g$, $\operatorname{lh}(g) \le g$이고, $r = (g)_p$($2 \le p \le \operatorname{lh}(g)$)이면 $r < g$, $\operatorname{lh}(r) \le r < g$이며 $r$의 성분은 $r$보다 작다. 그러므로 $V_g$의 원소는 모두 $g$ 이하이다. 또 $X \in V_g$에 $(X - 1)/2$를 대응시키는 단사의 값은 $1$에서 $0$이고 $X < g$에서 $g$보다 작으므로
$$
|V_g| \le g
$$
이다.

**(2)** $\operatorname{CfgC}(g)$는 $\operatorname{lh}(g) \ge 1$이고, $2 \le p$인 모든 $p \le \operatorname{lh}(g)$에서 $((g)_p)_1$이 홀수이며 $2 \le i$인 모든 $i \le \operatorname{lh}((g)_p)$에서 $((g)_p)_i$가 홀수이거나 $2 \cdot (g)_1$보다 작다는 것이므로 원시 재귀 관계이다.

$w$가 $\mathsf{B}_m$ 위의 길이 $n$인 단어이고 $u = \operatorname{code}(w)$라 하자. $0 \le i \le j \le n$일 때 $w$의 $i + 1$번째 글자부터 $j$번째 글자까지의 부분단어를 $w[i, j]$로 쓴다. $w[i, i] = \varepsilon$이다. 수 $h$, $X$에 대하여 "뿌리 변수가 $X$이고 수확이 $w[i, j]$이며 높이가 $h$ 이하인 $G_g$의 유도 나무가 있다"를 $D(h, X, i, j)$로 쓴다. 유도 나무의 뿌리 변수, 수확, 높이는 [[derivation-tree|유도 나무]]의 것이고, $X \notin V_g$이면 거짓이다. $D(h, X, i, j)$인 것은 정확히 $h \ge 1$이고, 어떤 규칙 $(X, X_1 \cdots X_k) \in P_g$와 $i = z_0 \le z_1 \le \dots \le z_k = j$인 수들이 있어 $1 \le q \le k$인 모든 $q$에서 다음이 성립할 때이다. 이것을 $(\ast)$로 인용한다.
- $X_q$가 짝수이면 $z_q = z_{q-1} + 1$이고 $w(z_q) = X_q$이다.
- $X_q$가 홀수이면 $D(h - 1, X_q, z_{q-1}, z_q)$이다.

실제로 유도 나무의 (1), (6)과 높이의 정의에 의해, 뿌리 변수가 $X$인 유도 나무는 $t = \bar{r}t_1 \cdots t_k$ 꼴이고, 수확은 조각의 수확을 이은 것이며, 높이가 $h$ 이하인 것은 $h \ge 1$이고 자식 나무의 높이가 모두 $h - 1$ 이하인 것이다. $t$의 수확이 $w[i, j]$이면 $z_q = i + |\operatorname{yd}(t_1) \cdots \operatorname{yd}(t_q)|$로 두어 $\operatorname{yd}(t_q) = w[z_{q-1}, z_q]$를 얻는다. $X_q$가 글자이면 이것은 길이 $1$인 단어 $X_q$이다. 거꾸로 $(\ast)$의 $z_q$와 나무들이 있으면 그것들을 이은 $t$의 수확은 $w[z_0, z_k]$이다.

이제 $c = n + 1$, $M = g + 1$, $B = Mc^2$으로 두고 네 수를
$$
y = hB + Xc^2 + ic + j
$$
로 늘어놓는다. $X < M$, $i, j \le n$이면 $Xc^2 + ic + j \le (M - 1)c^2 + (c - 1)c + (c - 1) < B$이므로 $h$, $X$, $i$, $j$는 $y$에서 다음과 같이 되찾는다([[division-theorem|나눗셈 정리]]의 유일성).
$$
\begin{gathered}
h = \operatorname{quo}(B, y), \\
y_1 = \operatorname{rem}(B, y), \quad X = \operatorname{quo}(c^2, y_1), \\
y_2 = \operatorname{rem}(c^2, y_1), \\
i = \operatorname{quo}(c, y_2), \quad j = \operatorname{rem}(c, y_2)
\end{gathered}
$$

$4$자리 관계 $\mathrm{S}(g, u, y, t)$를, 위의 식으로 정한 $h$, $X$, $i$, $j$에서($n = \operatorname{lh}(u)$이다) $h \ge 1$이고 다음을 만족하는 $2 \le p \le \operatorname{lh}(g)$와 $z \le \operatorname{rep}(n, \operatorname{lh}((g)_p))$가 있다는 것으로 정한다. $r = (g)_p$로 줄여 쓴다.
- $(r)_1 = X$, $\operatorname{lh}(z) = \operatorname{lh}(r)$, $(z)_1 = i$이고 $(z)_{\operatorname{lh}(z)} = j$이다.
- $2 \le q \le \operatorname{lh}(r)$인 모든 $q$에서 $(z)_{q-1} \le (z)_q \le n$이고 다음 가운데 하나가 성립한다.
  - $(r)_q$가 짝수, $(z)_q = (z)_{q-1} + 1$이고 $(u)_{(z)_q} = (r)_q$이다.
  - $(r)_q$가 홀수이고 $(t)_{e+1} = 1$이다. 여기서 $e$는 네 수 $h \mathbin{\dot{-}} 1$, $(r)_q$, $(z)_{q-1}$, $(z)_q$를 위와 같이 늘어놓은 수이다.

$\mathrm{S}$는 원시 재귀 관계이다. [[course-of-values-recursion|값의 경로 재귀]]의 (4)에 의해, "$\mathrm{R}(g, u, y)$인 것은 정확히 $\mathrm{S}(g, u, y, \operatorname{cv}_{\chi_{\mathrm{R}}}(g, u, y))$일 때"인 원시 재귀 관계 $\mathrm{R}$이 정확히 하나 있다.

$g$가 문법의 부호이고 $u$가 $w$의 부호일 때, $X \le g$이고 $0 \le i \le j \le n$이면
$$
\begin{gathered}
\mathrm{R}(g, u, hB + Xc^2 + ic + j) \text{와} \\
D(h, X, i, j) \text{가 같다}
\end{gathered}
$$
는 것을 $h$에 대한 귀납법으로 보인다. $h = 0$이면 둘 다 거짓이다. $h \ge 1$이라 하자. $\mathrm{S}$의 조건에 나오는 $e$는 $(r)_q \le g < M$이고 $(z)_{q-1}, (z)_q \le n$이므로 $e < (h - 1)B + B = hB \le y$이다. 값의 경로 재귀의 (1)(ii)에 의해 $\operatorname{cv}_{\chi_{\mathrm{R}}}(g, u, y)$의 $e + 1$번째 성분은 $\chi_{\mathrm{R}}(g, u, e)$이고, 귀납 가정에 의해 그것이 $1$인 것은 $D(h - 1, (r)_q, (z)_{q-1}, (z)_q)$인 것과 같다. $z$가 길이 $k + 1$이고 성분이 $n$ 이하인 $\langle z_0, \dots, z_k \rangle$의 부호이면 CD (2)(iv)에 의해 $z \le \operatorname{rep}(n, k + 1)$이므로, $\mathrm{S}$의 조건은 $(r)_q = X_{q-1}$, $(z)_q = z_{q-1}$로 읽은 $(\ast)$와 같다. $X$가 짝수이면 왼쪽이 $X$인 규칙이 없으므로 둘 다 거짓이다.

[[short-derivation-trees|짧은 유도 나무]]의 (2)에 의해 $w \in L(g)$이면 뿌리 변수가 $1$이고 수확이 $w$이며 높이가 $|V_g|(n + 1) \le g(n + 1)$ 이하인 나무가 있고, 거꾸로 그런 나무가 있으면 같은 항목에 의해 $w \in L(g)$이다. 따라서 $\operatorname{Gen}(g, u)$는 다음이 모두 성립하는 것이다.
- $\operatorname{CfgC}(g)$이고, $1 \le i \le \operatorname{lh}(u)$인 모든 $i$에서 $(u)_i$는 $2 \cdot (g)_1$보다 작은 짝수이다.
- $h = g(n + 1)$일 때 $\mathrm{R}(g, u, hB + c^2 + n)$이다.

이것은 원시 재귀 관계이다.

**(3) 비어 있는가.** 뿌리 변수가 $X$이고 높이가 $h$ 이하인 $G_g$의 유도 나무가 있다는 것을 $D_0(h, X)$로 쓴다. 유도 나무의 (1)에 의해 $D_0(h, X)$인 것은 $h \ge 1$이고, 왼쪽이 $X$이며 오른쪽의 모든 변수 $Y$에서 $D_0(h - 1, Y)$인 규칙이 있는 것과 같다. $M = g + 1$이고 $y = hM + X$로 늘어놓는다. $h = \operatorname{quo}(M, y)$, $X = \operatorname{rem}(M, y)$이다. 값의 경로 재귀의 (4)를, $h \ge 1$이고 다음을 만족하는 $2 \le p \le \operatorname{lh}(g)$가 있다는 $3$자리 관계 $\mathrm{S}_0(g, y, t)$에 쓴다: $r = (g)_p$에서 $(r)_1 = X$이고, $2 \le q \le \operatorname{lh}(r)$인 모든 $q$에서 $(r)_q$가 짝수이거나 $t$의 $((h \mathbin{\dot{-}} 1)M + (r)_q + 1)$번째 성분이 $1$이다. $(h - 1)M + (r)_q < hM \le y$이므로 앞에서와 같은 귀납법으로, 얻은 원시 재귀 관계 $\mathrm{R}_0$은 $X \le g$에서 $\mathrm{R}_0(g, hM + X)$와 $D_0(h, X)$가 같다. 짧은 유도 나무의 (1)과 $|V_g| \le g$에 의해 $L(g) \ne \emptyset$인 것은 $D_0(g, 1)$인 것과 같다. 따라서 첫째 관계는 $\operatorname{CfgC}(g)$이고 $\mathrm{R}_0(g, gM + 1)$이 아니라는 것이다.

**(3) 무한한가.** $K = g(g + 2)$로 두고, $L(g)$가 무한한 것은 $2^K \le |w| < 2^{K+1}$인 $w \in L(g)$가 있는 것과 같음을 보인다. $G_g$에서 [[chomsky-normal-form|촘스키 정규형]]의 $G_1$, $G_2$, $G_3$을 만든다. [[removing-empty-rules|빈 규칙 없애기]]와 [[removing-unit-rules|변수 하나로 가는 규칙 없애기]]의 구성은 변수의 집합을 바꾸지 않으므로 $G_3$의 변수의 집합은 $G_1$의 것 $V_1$이다. $V_1$은 $V_g$에 $m$개의 $T_a$와, 오른쪽의 길이가 $k \ge 3$인 규칙 $r$과 $2 \le i \le k - 1$마다 하나씩 둔 $Z_{r,i}$를 더한 것이다. $r$를 그것이 처음 나오는 자리 $p \le \operatorname{lh}(g) \le g$로 나타내면 $2 \le p \le g$이고, $k = \operatorname{lh}((g)_p) - 1 < g$이므로 $2 \le i < g$이다. 쌍 $(p, i)$는 $g^2$개 이하이다. $m < g$이므로
$$
|V_1| \le g + g + g^2 = K
$$
이다. $G_3$에 규칙이 없는 새 변수를 더하여 변수가 꼭 $K$개인 문법 $H$를 만든다. $H$의 규칙은 $G_3$의 규칙이므로 $H$는 촘스키 정규형이고, CFG (4)와 촘스키 정규형의 (2)에 의해 $L(H) = L(G_3) = L(g) - \{\varepsilon\}$이다. 짧은 유도 나무의 (3)을 $H$에 쓰면 $L(H)$가 무한한 것은 $2^K \le |w| < 2^{K+1}$인 $w \in L(H)$가 있는 것과 같다. $L(g)$와 $L(H)$는 원소 하나를 빼면 같으므로 하나가 유한하면 다른 하나도 유한하고([[disjoint-union-count|유한집합의 합집합]]의 (2), (3)), $2^K \ge 1$이므로 이 범위의 단어는 $\varepsilon$이 아니다. 이로써 주장이 증명되었다.

길이가 $2^{K+1}$보다 작은 $\mathsf{B}_m$ 위의 단어는 성분이 $2m$ 이하이므로 CD (2)(iv)에 의해 부호가 $\operatorname{rep}(2m, 2^{K+1})$ 이하이다. 따라서 둘째 관계는 $\operatorname{Gen}(g, u)$이고 $2^K \le \operatorname{lh}(u) < 2^{K+1}$인 $u \le \operatorname{rep}(2 \cdot (g)_1, 2^{K+1})$이 있다는 것이고, 원시 재귀 관계이다.

**(4)** $L = L(G)$인 $\Sigma$ 위의 문법 $G$를 잡는다. (1)의 증명의 $\varphi$와 주어진 $\kappa$는 번호 붙이기이므로 $L(g) = \{\kappa(w) : w \in L\}$인 문법의 부호 $g$가 있다. 이 $g$를 고정하면 $\{\operatorname{code}(\kappa(w)) : w \in L\}$은 $\operatorname{Gen}(g, u)$인 $u$ 전체이고, RR (3)에서 첫 인자에 값이 $g$인 상수함수를 넣으면 이것의 특성함수는 원시 재귀 함수이다. 재귀 관계와 결정가능 집합의 (1)과 (7)에 의해 결정가능 집합이다.

$u$가 $0^n2^n4^n$ 꼴의 단어의 부호인 것은
$$
\begin{aligned}
u = \operatorname{conc}(&\operatorname{conc}(\operatorname{rep}(0, n), \operatorname{rep}(2, n)), \\
&\operatorname{rep}(4, n))
\end{aligned}
$$
인 $n$이 있는 것이고(CD (2)(iv), (3)(iv)), $n \le 3n = \operatorname{lh}(u) \le u$이므로 $n \le u$에서만 찾으면 된다. 따라서 이 집합의 특성함수도 원시 재귀 함수이다. $0$, $2$, $4$는 $\mathsf{B}_3$의 서로 다른 글자이므로 [[languages-that-are-not-context-free|문맥자유가 아닌 언어]]의 (1)에 의해 $L$은 문맥자유언어가 아니다.
:::

## 예시와 반례

:::example[작은 수 가운데 문법의 부호]
$\operatorname{code}(1) = 3$은 규칙 $1 \to \varepsilon$을 나타냅니다. $\operatorname{code}(0, 3) = 14$이므로 $14$는 글자가 없고 규칙이 이것 하나인 문법의 부호이고 $L(14) = \{\varepsilon\}$입니다. $\operatorname{code}(1, 1) = 24$는 규칙 $1 \to 1$을 나타내고, $\operatorname{code}(0, 24) = 98$에서 $L(98) = \emptyset$입니다. $\operatorname{code}(1, 0) = 8$은 규칙 $1 \to 0$을 나타내고, $\operatorname{code}(1, 8) = 136$에서 $L(136)$은 글자 $0$ 하나로 된 단어 하나뿐입니다. $\operatorname{code}(0) = 1$은 글자도 규칙도 없는 문법의 부호이고 $L(1) = \emptyset$입니다.
:::

:::example[높이에 대한 재귀를 따라가기]
글자가 $0$, $2$이고 규칙이 $1 \to 012$(글자 $0$, 변수 $1$, 글자 $2$)와 $1 \to \varepsilon$인 문법은 $0^n2^n$ 꼴의 단어를 만듭니다. $w = 02$를 만드는지 봅시다. 높이가 $1$ 이하인 나무는 규칙 $1 \to \varepsilon$만 쓰므로 $D(1, 1, i, j)$는 $i = j$일 때만 참입니다. $D(2, 1, 0, 2)$는 규칙 $1 \to 012$와 자르는 자리 $z = \langle 0, 1, 1, 2 \rangle$로 참입니다. 첫 조각은 첫째 글자 $0$, 둘째 조각은 $D(1, 1, 1, 1)$이 주는 빈 단어, 셋째 조각은 둘째 글자 $2$입니다.
:::

:::counterexample[유도를 있는 대로 해 보기]
$L(98) = \emptyset$인 문법의 규칙은 $1 \to 1$뿐입니다. 시작 변수에서 유도를 하면 $1 \Rightarrow 1 \Rightarrow 1 \Rightarrow \cdots$로 끝없이 이어집니다. 단어가 나올 때까지 유도를 계속하는 방법은 이 문법에서 답하지 못합니다. 높이의 한계를 쓰는 방법은 높이가 $98$ 이하인 나무가 있는지를 차례로 셈하고 없다고 답합니다.
:::

:::counterexample[부호가 다르면 언어도 다르다는 생각]
규칙을 한 번 더 적은 $\operatorname{code}(0, 3, 3) = 114688$도 문법의 부호이고 $L(114688) = \{\varepsilon\} = L(14)$입니다. 규칙의 차례를 바꾸거나 쓰이지 않는 규칙을 더해도 언어는 그대로입니다. 그래서 두 문법의 언어가 같은지는 부호를 견주어서는 알 수 없습니다.
:::

## 확인 질문

:::check[문법 g 가 길이가 100 이하인 단어를 모두 만드는지는 판정할 수 있을까요?]
할 수 있습니다. 그런 단어의 부호는 모두 $\operatorname{rep}(2 \cdot (g)_1, 100)$ 이하이므로, 이 범위의 $u$ 가운데 길이가 $100$ 이하이고 성분이 모두 $2 \cdot (g)_1$보다 작은 짝수인 것마다 $\operatorname{Gen}(g, u)$를 확인하면 됩니다. 유계 한정이므로 원시 재귀 관계입니다. 길이의 제한을 없애면 이 방법을 쓸 수 없습니다.
:::

:::check[변수 7 이 단어를 하나라도 만드는지도 원시 재귀 관계로 물을 수 있을까요?]
있습니다. $g$가 문법의 부호이면 증명의 $\mathrm{R}_0$으로 $\mathrm{R}_0(g, gM + 7)$을 보면 됩니다. 다만 이 식은 $7 \le g$일 때의 것이고, $7 > g$이면 $7$은 $V_g$의 원소가 아니므로 답은 "만들지 않는다"입니다.
:::
