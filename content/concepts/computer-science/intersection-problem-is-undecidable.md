---
title: 교집합 문제는 결정할 수 없다
title_en: The Intersection Problem for Context-Free Grammars Is Undecidable
aliases: [문맥자유문법의 교집합 문제, 두 문법이 함께 만드는 단어, intersection emptiness problem, undecidability of context-free intersection]
kind: theorem
field: computer-science
msc: ["68Q45", "68Q42", "03D35"]
level: undergrad
summary: 두 문맥자유문법이 함께 만드는 단어가 있는지를 언제나 바르게 답하는 재귀 함수는 없다. 문법 하나를 고정해도 그렇다. 정지 집합에 드는지를 묻는 일이 이 물음으로 환원되기 때문이다.
requires: [computation-history-grammars, counter-machine, counter-machines-compute-partial-recursive-functions, decision-problems-for-context-free-grammars, decision-problems-for-regular-languages, context-free-grammar, code-of-finite-sequence, primitive-recursive-function, primitive-recursive-relation, pairing-on-nonnegative-integers, partial-recursive-function, decidable-set-and-relation, computably-enumerable-set, many-one-reduction, halting-problem, decidable-iff-set-and-complement-ce]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "13절, Exercise 60 의 1, p.27"
    checked: original
    note: "출처는 주어진 튜링 기계가 빈 단어를 받아들이는지를 묻는 일로 바꾸어 보이라는 연습문제이다. 이 항목은 정지 집합과 계수기 기계를 쓰고, 문법을 수로 적어 환원하는 함수가 원시 재귀임을 보인다."
  - ref: coq-undecidability-context-free
    loc: "CFG.v:40 (CFI), CFG_undec.v:21 (CFI_undec), CFPI_to_CFI.v:10–11, CFP.v:25–30 (CFPI), PCP_to_CFPI.v:119"
    checked: original
    note: "같은 정리의 형식 증명이다. 출처는 포스트 대응 문제를, 변수가 하나이고 규칙마다 그 변수를 두 단어 사이에 두는 문법(Post grammar) 둘의 교집합 문제 CFPI 로 환원하고 그것을 다시 이 문제로 환원하며, 이 항목은 계산 기록을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 부호와 한계의 식, 배치의 짝, 환원의 방향을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문법의 부호, $\operatorname{CfgC}$, 부호 $g$가 나타내는 문법의 언어 $L(g)$는 [[decision-problems-for-context-free-grammars|문맥자유문법의 결정 문제]]의 것이고, $i$번째 성분 $(g)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이며, $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다. 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. 수는 $0$ 이상인 정수이다.

문법의 부호 $g$에서 첫 성분 $(g)_1$은 글자의 개수이다. 다음과 같이 둔다.
$$
\begin{aligned}
\mathrm{INT} = \{&\operatorname{pair}(g, g') : \\
&\operatorname{CfgC}(g),\ \operatorname{CfgC}(g'), \\
&(g)_1 = (g')_1, \\
&L(g) \cap L(g') \ne \emptyset\}
\end{aligned}
$$

1. (환원) $A \subseteq \mathbb{Z}_{\ge 0}$가 계산 가능 열거 집합이면, 문법의 부호 $g_1$과 $1$자리 원시 재귀 함수 $f$가 있어 모든 수 $x$에서 다음이 성립한다.
   - (i) $f(x)$는 문법의 부호이고 $(f(x))_1 = (g_1)_1$이다.
   - (ii) $L(g_1) \cap L(f(x)) \ne \emptyset$인 것은 정확히 $x \in A$일 때이다.
2. (교집합 문제) $\mathrm{INT}$는 계산 가능 열거 집합이지만 결정가능 집합이 아니다. $\mathbb{Z}_{\ge 0} - \mathrm{INT}$는 계산 가능 열거 집합이 아니다.
3. (문법 하나를 고정해도) 문법의 부호 $g_1$이 있어, $\operatorname{pair}(g_1, g') \in \mathrm{INT}$인 수 $g'$ 전체의 집합이 결정가능 집합이 아니다.
:::

:::english
Codes of grammars, $\operatorname{CfgC}$ and the language $L(g)$ of the grammar with code $g$ are as in "decision problems for context-free grammars"; the $i$-th component $(g)_i$ is as in "codes of finite sequences", and $\operatorname{pair}$ as in "pairing on the nonnegative integers". Primitive recursive functions are as in "primitive recursive function", decidable sets as in "recursive relations and decidable sets", computably enumerable sets as in "computably enumerable set", and the halting set $\mathrm{K}$ as in "the halting problem". Numbers are integers $\ge 0$.

For a code $g$ of a grammar the first component $(g)_1$ is the number of letters. Put
$$
\begin{aligned}
\mathrm{INT} = \{&\operatorname{pair}(g, g') : \\
&\operatorname{CfgC}(g),\ \operatorname{CfgC}(g'), \\
&(g)_1 = (g')_1, \\
&L(g) \cap L(g') \ne \emptyset\}.
\end{aligned}
$$

1. (Reduction) If $A \subseteq \mathbb{Z}_{\ge 0}$ is computably enumerable, there are a code $g_1$ of a grammar and a $1$-place primitive recursive function $f$ such that for every number $x$: (i) $f(x)$ is a code of a grammar and $(f(x))_1 = (g_1)_1$; (ii) $L(g_1) \cap L(f(x)) \ne \emptyset$ exactly when $x \in A$.
2. (The intersection problem) $\mathrm{INT}$ is computably enumerable but not decidable. $\mathbb{Z}_{\ge 0} - \mathrm{INT}$ is not computably enumerable.
3. (Even with one grammar fixed) There is a code $g_1$ of a grammar such that the set of all numbers $g'$ with $\operatorname{pair}(g_1, g') \in \mathrm{INT}$ is not decidable.
:::

## 직관

두 문법이 함께 만드는 단어가 있는지 묻는다고 합시다. 있다면 찾을 수 있습니다. 단어를 하나씩 늘어놓으며 두 문법이 모두 만드는지 확인하면 되고, 단어 하나의 확인은 유한한 셈입니다. 어려운 것은 없을 때입니다. 언제까지 찾다가 "없다"고 말해도 되는지를 알 수 없습니다.

[[computation-history-grammars|계산 기록의 문법]]은 이 어려움이 정지 문제의 어려움과 같다는 것을 보여 줍니다. 기계와 입력이 주어지면, 두 문법이 함께 만드는 단어가 바로 멈추는 계산의 기록이 되게 할 수 있습니다. 함께 만드는 단어가 있는지를 언제나 답하는 방법이 있다면, 그 방법에 이 두 문법을 넣어 기계가 멈추는지를 알 수 있습니다. 그런 방법은 없습니다.

자물쇠 둘이 달린 상자를 생각해도 좋습니다. 열쇠 하나가 첫째 자물쇠에 맞는지, 둘째에 맞는지는 쉽게 확인합니다. 그러나 두 자물쇠에 모두 맞는 열쇠가 세상에 있는지는 다른 물음입니다.

이 논증이 성립하려면 입력 $x$에서 문법을 만드는 일이 계산이어야 합니다. 입력이 바뀔 때 문법에서 바뀌는 것은 규칙 하나에 나오는 $a_1$의 개수뿐이므로, 문법의 부호는 같은 수를 $x + 1$번 늘어놓은 열을 끼워 넣어 얻습니다.

## 증명

:::idea
$A$에 드는 입력에서만 멈추는 계수기 기계를 잡고, 그 기계의 두 언어 $L_1$과 $L_2(x + 1)$을 만드는 문법의 부호를 적는다. 둘째 부호는 $x$의 원시 재귀 함수이다.
:::

:::hint
문법의 번호 붙이기는 $x$에 관계없이 하나로 잡을 수 있다. 부호의 마지막 성분 하나만 $x$에 따라 바뀐다.
:::

:::hint
$\mathrm{INT}$가 계산 가능 열거 집합임을 볼 때 증인은 두 언어에 함께 드는 단어의 부호이다.
:::

:::proof
문맥자유문법의 결정 문제의 번호에 "DG"를, 계산 기록의 문법의 번호에 "HG"를 붙여 인용한다.

**(1)** [[counter-machines-compute-partial-recursive-functions|부분 재귀 함수를 계산하는 계수기 기계]]의 (2)(ii)에 의해, 모든 수 $x$에서 $(q_0, \langle x + 1 \rangle \frown \vec{0}_{r-1})$에서 멈추는 것이 정확히 $x \in A$일 때인 [[counter-machine|계수기 기계]] $\mathcal{N} = (Q, q_0, h, I)$가 있다. 이 기계의 $\Sigma$, $L_1$, $L_2(x)$를 생각하고 $\Sigma$의 글자의 개수를 $m$이라 하자. HG (4)에 의해 $L_1$은 [[context-free-grammar|문맥자유언어]]이므로 $L_1 = L(G)$인 문법 $G$가 있고, $x$와 관계없는 $(V, \Sigma, P_0, S)$와 $T \in V$가 있어 규칙 $S \to q_0a_1^{x+1}\#T$를 더한 문법 $H_x$가 $L_2(x + 1)$을 만든다.

DG (1)에 의해 $(V, \Sigma, P_0, S)$의 번호 붙이기 $(\kappa, \varphi)$가 있다. 번호 붙이기의 조건에는 규칙이 나오지 않으므로 이것은 모든 $H_x$의 번호 붙이기이다. $\Sigma$의 글자와 $G$의 변수에 대해서도, 글자에는 같은 $\kappa$를 쓰고 변수에는 DG (1)이 주는 번호를 써서 $G$의 번호 붙이기를 얻는다. DG (1)에 의해 문법의 부호 $g_1$이 있어 $(g_1)_1 = m$이고 $L(g_1) = \{\kappa(w) : w \in L_1\}$이다.

$P_0$의 규칙을 늘어놓은 것을 $r_1, \dots, r_l$이라 하고, DG (1)과 같이 그 부호를 $\rho_1, \dots, \rho_l$이라 하자. $b = \operatorname{code}(m, \rho_1, \dots, \rho_l)$은 $x$와 관계없는 수이다. 다음과 같이 둔다.
$$
\begin{aligned}
b_1 &= \operatorname{code}(\varphi(S), \kappa(q_0)), \\
b_2 &= \operatorname{code}(\kappa(\#), \varphi(T)), \\
\rho(x) &= \operatorname{conc}(\operatorname{conc}(b_1, \\
&\qquad \operatorname{rep}(\kappa(a_1), x + 1)), b_2), \\
f(x) &= \operatorname{app}(b, \rho(x))
\end{aligned}
$$
유한열의 부호의 (1), (2)(iv), (3)(iv)에 의해 $\rho(x)$는 규칙 $S \to q_0a_1^{x+1}\#T$의 부호이고 $f(x) = \operatorname{code}(m, \rho_1, \dots, \rho_l, \rho(x))$이다. 따라서 DG (1)에 의해 $f(x)$는 문법의 부호이고 $(f(x))_1 = m$이며 $L(f(x)) = \{\kappa(w) : w \in L_2(x + 1)\}$이다. $\operatorname{app}$, $\operatorname{conc}$, $\operatorname{rep}$은 유한열의 부호의 (4)에 의해 원시 재귀 함수이고 $b$, $b_1$, $b_2$, $\kappa(a_1)$은 고정된 수이므로, 원시 재귀 함수의 (4)에 의해 $f$는 원시 재귀 함수이다.

DG (1)의 마지막 문장에 의해 $\kappa(w) = \kappa(w')$이면 $w = w'$이므로
$$
\begin{aligned}
&L(g_1) \cap L(f(x)) \\
&\quad = \{\kappa(w) : w \in L_1 \cap L_2(x + 1)\}
\end{aligned}
$$
이다. HG (5)에 의해 이것이 비어 있지 않은 것은 $\mathcal{N}$이 $(q_0, \langle x + 1 \rangle \frown \vec{0}_{r-1})$에서 멈추는 것, 곧 $x \in A$인 것이다.

**(2)** DG (2)의 $\operatorname{Gen}(g, u)$는 $g$가 문법의 부호이고 $u$가 $L(g)$의 단어의 부호라는 원시 재귀 관계이다. $e \in \mathrm{INT}$인 것은, $g = \operatorname{left}(e)$, $g' = \operatorname{right}(e)$로 두면(짝짓기의 (2)) $(g)_1 = (g')_1$이고 $\operatorname{Gen}(g, u)$, $\operatorname{Gen}(g', u)$인 수 $u$가 있는 것이다. $\operatorname{left}$, $\operatorname{right}$는 짝짓기의 (4)에 의해 원시 재귀 함수이므로 [[primitive-recursive-relation|원시 재귀 관계]]의 (2)와 (3)에 의해 "있다" 앞의 조건이 정하는 $e$, $u$의 $2$자리 관계는 원시 재귀 관계이고, 재귀 관계와 결정가능 집합의 (1)에 의해 재귀 관계이다. 따라서 $\mathrm{INT}$는 계산 가능 열거 집합이다.

정지 문제의 (1)에 의해 $\mathrm{K}$는 계산 가능 열거 집합이므로 (1)을 $A = \mathrm{K}$에 쓴다. $x$에서 값이 $\operatorname{pair}(g_1, f(x))$인 함수는 원시 재귀 함수이고, 따라서 [[partial-recursive-function|재귀 함수]]이며, $x \in \mathrm{K}$인 것은 정확히 $\operatorname{pair}(g_1, f(x)) \in \mathrm{INT}$일 때이다. 곧 $\mathrm{K} \le_{\mathrm{m}} \mathrm{INT}$이다. $\mathrm{INT}$가 결정가능 집합이면 [[many-one-reduction|다대일 환원]]의 (3)에 의해 $\mathrm{K}$도 결정가능 집합이 되어 정지 문제의 (2)에 어긋난다. $\mathrm{INT}$가 계산 가능 열거 집합이고 결정가능 집합이 아니므로 [[decidable-iff-set-and-complement-ce|집합과 여집합이 모두 계산 가능 열거이면 결정가능하다]]의 (1)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{INT}$는 계산 가능 열거 집합이 아니다.

**(3)** (2)에서 $A = \mathrm{K}$에 대하여 얻은 $g_1$을 쓴다. $B = \{g' : \operatorname{pair}(g_1, g') \in \mathrm{INT}\}$라 하면 $x \in \mathrm{K}$인 것은 정확히 $f(x) \in B$일 때이므로 $\mathrm{K} \le_{\mathrm{m}} B$이다. 다대일 환원의 (3)과 정지 문제의 (2)에 의해 $B$는 결정가능 집합이 아니다.
:::

## 예시와 반례

:::example[입력에서 규칙의 부호를 셈하기]
계산 기록의 문법의 예에 나온, 첫째 계수기를 둘째로 옮기는 기계에는 상태 $q$, $p$, $h$와 글자 $a_1$, $a_2$, $\#$이 있어 $m = 6$입니다. $\kappa$의 값을 이 차례로 $0, 2, 4, 6, 8, 10$으로 하고 $\varphi(S) = 1$, $\varphi(T) = 3$으로 합시다. $L_2(x + 1)$의 문법에서 $x$에 따라 바뀌는 규칙은
$$
1 \to 0\,\underbrace{6\,6 \cdots 6}_{x + 1}\,10\,3
$$
입니다. $x = 1$이면 부호가 $\operatorname{code}(1, 0, 6, 6, 10, 3)$입니다. 앞의 $\operatorname{code}(1, 0)$과 뒤의 $\operatorname{code}(10, 3)$은 $x$와 관계없고, 가운데가 $\operatorname{rep}(6, x + 1)$입니다.
:::

:::example[함께 만드는 단어를 찾는 쪽은 계산할 수 있다]
글자가 $0$, $2$일 때 $0^n2^n$ 꼴의 단어를 만드는 문법과 $0^n2^{2n - 3}$($n \ge 2$) 꼴의 단어를 만드는 문법이 있다고 합시다. 단어를 부호의 차례로 하나씩 확인하면 언젠가 $000222$를 만나고 "있다"고 답합니다. $\mathrm{INT}$가 계산 가능 열거 집합이라는 것이 이 뜻입니다. $0^n2^n$과 $0^n2^{n+1}$ 꼴이면 같은 찾기가 끝나지 않습니다. 이 두 문법에서는 사람이 까닭을 찾아 "없다"고 말할 수 있지만, 모든 문법에서 통하는 한 가지 방법은 없다는 것이 정리의 내용입니다.
:::

:::counterexample[함께 만드는 가장 짧은 단어의 길이를 미리 어림하기]
유한 오토마톤 둘이 함께 받아들이는 단어가 있으면 상태의 수의 곱보다 짧은 것이 있었습니다. 문법에도 이런 한계가 있어, 두 문법의 부호 $g$, $g'$에서 재귀 함수로 셈한 수 $\beta(g, g')$보다 짧은 단어만 보면 된다고 해 봅시다. 그러면 글자가 $m$개일 때 $u \le \operatorname{rep}(2m, \beta(g, g'))$인 $u$만 확인하여 $\mathrm{INT}$에 드는지를 판정할 수 있고, (2)에 어긋납니다. 따라서 그런 재귀 함수 $\beta$는 없습니다.
:::

:::counterexample[하나씩은 쉬운 물음]
문맥자유문법의 결정 문제의 (3)에 의해 $L(g) = \emptyset$인지와 $L(g') = \emptyset$인지는 각각 판정할 수 있습니다. 둘 다 비어 있지 않다는 것을 알아도 교집합이 비어 있지 않은지는 모릅니다. $L_1$과 $L_2(x + 1)$은 기계가 멈추지 않을 때에도 비어 있지 않습니다. 단어 $u$가 주어졌을 때 두 언어에 모두 드는지도 판정할 수 있지만, 그런 $u$가 있는지는 판정할 수 없습니다.
:::

## 확인 질문

:::check[오토마톤의 부호 둘에 대해 같은 물음을 하면 왜 결정할 수 있을까요?]
[[decision-problems-for-regular-languages|정규언어의 결정 문제]]의 (4)(iii)에 의해 원시 재귀 관계입니다. 두 정규언어의 교집합은 다시 정규언어이고 곱 오토마톤의 상태의 수를 미리 알기 때문에 살펴볼 길이가 정해집니다. 두 문맥자유언어의 교집합은 문맥자유언어가 아닐 수 있어서 짧은 유도 나무의 한계를 쓸 수 없습니다.
:::

:::check[두 문법이 함께 만드는 단어가 하나도 없는 부호의 쌍을 모두 늘어놓는 계산이 있을까요?]
없습니다. 두 수가 문법의 부호이고 글자의 개수가 같다는 것은 원시 재귀 관계입니다. 이 조건을 만족하면서 교집합이 빈 짝 전체가 계산 가능 열거 집합이라면, 이 조건을 만족하지 않는 짝 전체(결정가능 집합)와 합친 $\mathbb{Z}_{\ge 0} - \mathrm{INT}$도 계산 가능 열거 집합의 (1)과 (2)에 의해 계산 가능 열거 집합이 되어 (2)에 어긋납니다.
:::
