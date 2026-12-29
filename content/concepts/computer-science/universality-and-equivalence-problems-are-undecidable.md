---
title: 전체 문제와 같음 문제는 결정할 수 없다
title_en: The Universality and Equivalence Problems for Context-Free Grammars Are Undecidable
aliases: [문맥자유문법의 전체 문제, 문맥자유문법의 동치 문제, 문맥자유문법의 포함 문제, universe problem, universality problem, equivalence problem for context-free grammars, inclusion problem]
kind: theorem
field: computer-science
msc: ["68Q45", "68Q42", "03D35"]
level: undergrad
summary: 문맥자유문법이 모든 단어를 만드는지, 두 문맥자유문법이 같은 언어를 만드는지, 한 언어가 다른 언어에 들어가는지를 언제나 바르게 답하는 재귀 함수는 없다. 답이 그렇다인 경우만 늘어놓는 계산도 없고, 같은 언어를 만드는 가장 작은 문법을 찾는 계산도 없다.
requires: [complements-of-computation-histories, counter-machine, counter-machines-compute-partial-recursive-functions, decision-problems-for-context-free-grammars, decision-problems-for-regular-languages, intersection-problem-is-undecidable, context-free-grammar, formal-language, code-of-finite-sequence, primitive-recursive-function, primitive-recursive-relation, pairing-on-nonnegative-integers, partial-recursive-function, decidable-set-and-relation, computably-enumerable-set, many-one-reduction, halting-problem, complement-of-halting-set-not-ce, well-ordering-principle]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "13절, Exercise 60 의 4, 5, p.27, 이어지는 본문 p.28"
    checked: original
    note: "전체 문제와 같음 문제가 결정할 수 없다는 것은 연습문제이고, 가장 작은 문법을 찾는 알고리즘이 없다는 것은 본문에서 까닭과 함께 말로 적혀 있다. 이 항목은 문법을 수로 적어 (4)를 가장 작은 부호에 대한 진술로 바꾸었다. (3)의 포함 문제는 출처의 Exercise 60 의 3 이 결정적 푸시다운 오토마톤에 대해 묻는 것이고, 여기서는 문법에 대해 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 부호와 한계의 식, 배치의 짝, 환원의 방향을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문법의 부호, $\operatorname{CfgC}$, 부호 $g$가 나타내는 문법의 언어 $L(g)$, 글자가 $m$개인 알파벳 $\mathsf{B}_m$은 [[decision-problems-for-context-free-grammars|문맥자유문법의 결정 문제]]의 것이고, $i$번째 성분 $(g)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이며, $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다. 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이고 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다. 수는 $0$ 이상인 정수이다. 다음과 같이 둔다.
$$
\begin{aligned}
\mathrm{ALL} = \{&g : \operatorname{CfgC}(g), \\
&L(g) = (\mathsf{B}_{(g)_1})^*\}, \\
\mathrm{EQ} = \{&\operatorname{pair}(g, g') : \\
&\operatorname{CfgC}(g),\ \operatorname{CfgC}(g'), \\
&(g)_1 = (g')_1,\ L(g) = L(g')\}, \\
\mathrm{INC} = \{&\operatorname{pair}(g, g') : \\
&\operatorname{CfgC}(g),\ \operatorname{CfgC}(g'), \\
&(g)_1 = (g')_1,\ L(g) \subseteq L(g')\}
\end{aligned}
$$

1. (환원) $A \subseteq \mathbb{Z}_{\ge 0}$가 계산 가능 열거 집합이면, 수 $m$과 $1$자리 원시 재귀 함수 $f$가 있어 모든 수 $x$에서 다음이 성립한다.
   - (i) $f(x)$는 문법의 부호이고 $(f(x))_1 = m$이다.
   - (ii) $L(f(x)) = (\mathsf{B}_m)^*$인 것은 정확히 $x \notin A$일 때이다.
2. (전체 문제) $\mathrm{ALL}$은 계산 가능 열거 집합이 아니고, 따라서 결정가능 집합이 아니다. $\mathbb{Z}_{\ge 0} - \mathrm{ALL}$은 계산 가능 열거 집합이다.
3. (같음 문제와 포함 문제) $\mathrm{EQ}$와 $\mathrm{INC}$는 계산 가능 열거 집합이 아니고, 따라서 결정가능 집합이 아니다. $\mathbb{Z}_{\ge 0} - \mathrm{EQ}$와 $\mathbb{Z}_{\ge 0} - \mathrm{INC}$는 계산 가능 열거 집합이다.
4. (가장 작은 문법) $1$자리 함수 $\operatorname{least}$를, $g$가 문법의 부호이면 $\operatorname{pair}(g, g') \in \mathrm{EQ}$인 가장 작은 수 $g'$을, 아니면 $0$을 값으로 하여 정한다. $\operatorname{least}$는 재귀 함수가 아니다.
:::

:::english
Codes of grammars, $\operatorname{CfgC}$, the language $L(g)$ of the grammar with code $g$ and the alphabet $\mathsf{B}_m$ with $m$ letters are as in "decision problems for context-free grammars"; the $i$-th component $(g)_i$ is as in "codes of finite sequences", and $\operatorname{pair}$ as in "pairing on the nonnegative integers". Primitive recursive functions are as in "primitive recursive function" and recursive functions as in "partial recursive and recursive functions". Decidable sets are as in "recursive relations and decidable sets" and computably enumerable sets as in "computably enumerable set". Numbers are integers $\ge 0$. Put
$$
\begin{aligned}
\mathrm{ALL} = \{&g : \operatorname{CfgC}(g), \\
&L(g) = (\mathsf{B}_{(g)_1})^*\}, \\
\mathrm{EQ} = \{&\operatorname{pair}(g, g') : \\
&\operatorname{CfgC}(g),\ \operatorname{CfgC}(g'), \\
&(g)_1 = (g')_1,\ L(g) = L(g')\}, \\
\mathrm{INC} = \{&\operatorname{pair}(g, g') : \\
&\operatorname{CfgC}(g),\ \operatorname{CfgC}(g'), \\
&(g)_1 = (g')_1,\ L(g) \subseteq L(g')\}.
\end{aligned}
$$

1. (Reduction) If $A \subseteq \mathbb{Z}_{\ge 0}$ is computably enumerable, there are a number $m$ and a $1$-place primitive recursive function $f$ such that for every number $x$: (i) $f(x)$ is a code of a grammar and $(f(x))_1 = m$; (ii) $L(f(x)) = (\mathsf{B}_m)^*$ exactly when $x \notin A$.
2. (Universality) $\mathrm{ALL}$ is not computably enumerable, hence not decidable. $\mathbb{Z}_{\ge 0} - \mathrm{ALL}$ is computably enumerable.
3. (Equivalence and inclusion) $\mathrm{EQ}$ and $\mathrm{INC}$ are not computably enumerable, hence not decidable. $\mathbb{Z}_{\ge 0} - \mathrm{EQ}$ and $\mathbb{Z}_{\ge 0} - \mathrm{INC}$ are computably enumerable.
4. (The least grammar) Define a $1$-place function $\operatorname{least}$ as follows: if $g$ is a code of a grammar, $\operatorname{least}(g)$ is the least number $g'$ with $\operatorname{pair}(g, g') \in \mathrm{EQ}$; otherwise $\operatorname{least}(g) = 0$. Then $\operatorname{least}$ is not recursive.
:::

## 직관

문법이 모든 단어를 만드는지 묻는 일은 언뜻 쉬워 보입니다. 모든 단어의 언어는 가장 단순한 언어 가운데 하나이기 때문입니다. 그러나 묻는 대상은 언어가 아니라 문법입니다. 문법은 단순한 언어를 아주 복잡하게 적은 것일 수 있습니다.

[[complements-of-computation-histories|계산 기록의 여집합]]의 문법이 그런 문법입니다. 이 문법은 "멈추는 계산의 기록이 아닌 단어"를 모두 만듭니다. 기계가 멈추지 않으면 기록이 없으므로 모든 단어를 만듭니다. 기계가 멈추면 그 기록 하나가 빠집니다. 벽돌로 빈틈없이 쌓은 듯한 담에 구멍이 하나 있는지 묻는 것과 같습니다. 구멍이 있다면 언젠가 찾겠지만, 담이 끝없이 길면 구멍이 없다는 것은 걸어 보아서는 알 수 없습니다.

그래서 [[intersection-problem-is-undecidable|교집합 문제]]와는 방향이 반대입니다. 교집합 문제에서는 "있다"를 찾을 수 있고, 여기서는 "모든 단어가 아니다", "같지 않다"를 찾을 수 있습니다. "모두 만든다", "같다" 쪽은 하나씩 늘어놓는 계산조차 없습니다.

같음 문제는 전체 문제에서 바로 나옵니다. 모든 단어를 만드는 쉬운 문법 하나와 견주는 것이 이미 전체 문제이기 때문입니다. 정규언어에서는 상태가 가장 적은 오토마톤을 만들어 두 언어를 견줄 수 있었습니다. (4)는 문법에 이런 대표를 계산해 주는 방법이 없다는 말입니다.

## 증명

:::idea
계산 기록의 여집합을 만드는 문법의 부호를 $x$의 원시 재귀 함수로 적는다. 이것이 $\mathbb{Z}_{\ge 0} - \mathrm{K}$를 $\mathrm{ALL}$로 환원하고, 모든 단어를 만드는 문법 하나를 옆에 두면 $\mathrm{EQ}$와 $\mathrm{INC}$로도 환원한다.
:::

:::hint
$x$에 따라 바뀌는 규칙은 $S \to q_0a_1^{x+2}Z$와 $S \to q_0Y^xZ'$ 둘이다. 두 규칙의 부호를 $\operatorname{rep}$과 $\operatorname{conc}$로 적어 보라.
:::

:::hint
(4)에서, $x \notin \mathrm{K}$인 것은 $f(x)$와 모든 단어를 만드는 고정된 문법이 같은 언어를 만드는 것이다. 이때 두 $\operatorname{least}$의 값은 어떠한가?
:::

:::proof
문맥자유문법의 결정 문제의 번호에 "DG"를, 계산 기록의 여집합의 번호에 "CC"를 붙여 인용한다. 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이고 그 (1)에 의해 계산 가능 열거 집합이다.

**(1)** [[counter-machines-compute-partial-recursive-functions|부분 재귀 함수를 계산하는 계수기 기계]]의 (2)(ii)에 의해, 모든 수 $x$에서 $(q_0, \langle x + 1 \rangle \frown \vec{0}_{r-1})$에서 멈추는 것이 정확히 $x \in A$일 때인 [[counter-machine|계수기 기계]] $\mathcal{N} = (Q, q_0, h, I)$를 잡는다. CC (3)의 $\Sigma$ 위의 문법 $(V, \Sigma, P_0, S)$와 $Y, Z, Z' \in V$를 잡고, $P_0$에 두 규칙 $S \to q_0a_1^{x+2}Z$, $S \to q_0Y^xZ'$을 더한 문법을 $H_x$라 하자. $H_x$가 만드는 언어는 $\Sigma^* - (L_1 \cap L_2(x + 1))$이다.

$\Sigma$의 글자의 개수를 $m$이라 하고 DG (1)의 번호 붙이기 $(\kappa, \varphi)$를 $(V, \Sigma, P_0, S)$에 대하여 잡는다. 이것은 모든 $H_x$의 번호 붙이기이다. $P_0$의 규칙을 늘어놓고 그 부호를 $\rho_1, \dots, \rho_l$, $b = \operatorname{code}(m, \rho_1, \dots, \rho_l)$, $b_1 = \operatorname{code}(\varphi(S), \kappa(q_0))$이라 하자. 다음과 같이 둔다.
$$
\begin{aligned}
\rho(x) &= \operatorname{app}(\operatorname{conc}(b_1, \\
&\qquad \operatorname{rep}(\kappa(a_1), x + 2)), \varphi(Z)), \\
\rho'(x) &= \operatorname{app}(\operatorname{conc}(b_1, \\
&\qquad \operatorname{rep}(\varphi(Y), x)), \varphi(Z')), \\
f(x) &= \operatorname{app}(\operatorname{app}(b, \rho(x)), \rho'(x))
\end{aligned}
$$
유한열의 부호의 (1), (2)(iv), (3)(iv)에 의해 $\rho(x)$와 $\rho'(x)$는 더한 두 규칙의 부호이고 $f(x) = \operatorname{code}(m, \rho_1, \dots, \rho_l, \rho(x), \rho'(x))$이다. DG (1)에 의해 $f(x)$는 문법의 부호이고 $(f(x))_1 = m$이며 $L(f(x))$는 $H_x$가 만드는 단어 $w$의 $\kappa(w)$ 전체이다. 유한열의 부호의 (4)와 원시 재귀 함수의 (4)에 의해 $f$는 원시 재귀 함수이다.

$\kappa : \Sigma \to \mathsf{B}_m$이 전단사이므로 $w$에 $\kappa(w)$를 대응시키는 함수는 $\Sigma^*$에서 $(\mathsf{B}_m)^*$로의 전단사이다. 따라서 $L(f(x)) = (\mathsf{B}_m)^*$인 것은 $H_x$가 만드는 언어가 $\Sigma^*$인 것이고, CC (4)에 의해 $\mathcal{N}$이 $(q_0, \langle x + 1 \rangle \frown \vec{0}_{r-1})$에서 멈추지 않는 것, 곧 $x \notin A$인 것이다.

**모든 단어를 만드는 문법.** 아래에서 $f$와 $m$은 (1)을 $A = \mathrm{K}$에 써서 얻은 것이다. $\mathsf{B}_m$ 위의 문법에 변수 $S$ 하나와 규칙 $S \to \varepsilon$, 그리고 $a \in \mathsf{B}_m$마다 $S \to aS$를 두면 $S \Rightarrow^{*} wS \Rightarrow w$이므로 $\mathsf{B}_m$ 위의 모든 단어를 만든다. DG (1)에서 $\kappa$로 $\mathsf{B}_m$의 항등함수를 써서 $L(g_0) = (\mathsf{B}_m)^*$이고 $(g_0)_1 = m$인 문법의 부호 $g_0$을 얻는다. $g_0$은 $x$와 관계없는 수이다. 그러면 모든 수 $x$에서 다음 넷이 서로 같다.
$$
\begin{gathered}
x \notin \mathrm{K}, \qquad f(x) \in \mathrm{ALL}, \\
\operatorname{pair}(f(x), g_0) \in \mathrm{EQ}, \\
\operatorname{pair}(g_0, f(x)) \in \mathrm{INC}
\end{gathered}
$$
이것을 $(\ast)$로 인용한다. $L(f(x)) \subseteq L(g_0)$은 늘 성립하므로 마지막 것은 $L(f(x)) = L(g_0)$과 같다.

**(2)와 (3)의 앞부분.** $f(x)$, $\operatorname{pair}(f(x), g_0)$, $\operatorname{pair}(g_0, f(x))$를 값으로 하는 함수는 짝짓기의 (4)에 의해 원시 재귀 함수이므로 재귀 함수이다. $(\ast)$에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 $\mathrm{ALL}$, $\mathrm{EQ}$, $\mathrm{INC}$로 각각 다대일 환원된다. [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거가 아니다]]의 (2)와 [[many-one-reduction|다대일 환원]]의 (4)에 의해 세 집합은 계산 가능 열거 집합이 아니다. 결정가능 집합은 계산 가능 열거 집합이므로(계산 가능 열거 집합의 (1)) 결정가능 집합도 아니다.

**(2)와 (3)의 뒷부분.** $u$가 $\mathsf{B}_{(g)_1}$ 위의 단어의 부호라는 것은 $1 \le i \le \operatorname{lh}(u)$인 모든 $i$에서 $(u)_i$가 $2 \cdot (g)_1$보다 작은 짝수라는 원시 재귀 관계이다(유한열의 부호의 (5)). DG (2)의 $\operatorname{Gen}(g, u)$도 원시 재귀 관계이다. $g \notin \mathrm{ALL}$인 것은 다음을 만족하는 수 $u$가 있는 것이다: $\operatorname{CfgC}(g)$가 아니거나, $u$가 $\mathsf{B}_{(g)_1}$ 위의 단어의 부호이고 $\operatorname{Gen}(g, u)$가 아니다.

$e$에 대하여 $g = \operatorname{left}(e)$, $g' = \operatorname{right}(e)$로 두고, "$\operatorname{CfgC}(g)$, $\operatorname{CfgC}(g')$, $(g)_1 = (g')_1$이 모두 성립한다"를 $\mathrm{C}(e)$로 쓰자. $e \notin \mathrm{INC}$인 것은 $\mathrm{C}(e)$가 아니거나 $\operatorname{Gen}(g, u)$이고 $\operatorname{Gen}(g', u)$가 아닌 수 $u$가 있는 것이다. $e \notin \mathrm{EQ}$인 것은 $\mathrm{C}(e)$가 아니거나 $\operatorname{Gen}(g, u)$와 $\operatorname{Gen}(g', u)$ 가운데 꼭 하나가 성립하는 수 $u$가 있는 것이다. 세 경우 모두 "$u$가 있다" 뒤의 $2$자리 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 (2)와 (3)에 의해 원시 재귀 관계이므로 재귀 관계이고, 세 여집합은 계산 가능 열거 집합이다.

**(4)** $g$가 문법의 부호이면 $\operatorname{pair}(g, g) \in \mathrm{EQ}$이므로 [[well-ordering-principle|정렬 원리]]에 의해 $\operatorname{least}(g)$가 정해진다. $g$, $g'$이 문법의 부호이고 $(g)_1 = (g')_1$이면
$$
\begin{gathered}
\operatorname{least}(g) = \operatorname{least}(g')\text{인 것은 정확히} \\
L(g) = L(g')\text{일 때이다.}
\end{gathered}
$$
실제로 $L(g) = L(g')$이면 두 최솟값을 정하는 조건이 같다. 거꾸로 $\operatorname{least}(g) = \operatorname{least}(g') = e$이면 $e$는 문법의 부호이고 $L(g) = L(e) = L(g')$이다.

$\operatorname{least}$가 재귀 함수라고 하자. $(\ast)$에 의해 $x \notin \mathrm{K}$인 것은 정확히 $\operatorname{least}(f(x)) = \operatorname{least}(g_0)$일 때이다. $\operatorname{least}(g_0)$은 고정된 수이고 $x$에서 값이 $\operatorname{least}(f(x))$인 함수는 재귀 함수의 합성이므로 재귀 함수이다. 재귀 관계와 결정가능 집합의 (1), (3), (7)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 결정가능 집합이고 $\mathrm{K}$도 그렇다. 이것은 정지 문제의 (2)에 어긋난다.
:::

## 예시와 반례

:::example[판정할 수 있는 것과 없는 것]
이 강의에서 얻은 답을 모으면 다음과 같습니다. 두 언어를 묻는 물음에서는 글자의 개수가 같다고 합니다.

| 물음 | 유한 오토마톤 | 문맥자유문법 |
|---|---|---|
| 단어 $w$가 드는가 | 판정한다 | 판정한다 |
| 비어 있는가 | 판정한다 | 판정한다 |
| 무한한가 | 판정한다 | 판정한다 |
| 두 언어가 만나는가 | 판정한다 | 판정할 수 없다 |
| 모든 단어인가 | 판정한다 | 판정할 수 없다 |
| 두 언어가 같은가 | 판정한다 | 판정할 수 없다 |
| 들어 있는가 | 판정한다 | 판정할 수 없다 |

유한 오토마톤의 답은 [[decision-problems-for-regular-languages|정규언어의 결정 문제]]에서, 문맥자유문법의 답은 문맥자유문법의 결정 문제와 교집합 문제, 그리고 이 항목에서 얻은 것입니다.
:::

:::example[구멍이 있는 담]
글자가 $0$ 하나이고 규칙이 $1 \to \varepsilon \mid 0 \mid 00 \mid 00001$인 문법을 봅시다. $0^4$을 앞에 몇 번 쓴 뒤 길이가 $0$, $1$, $2$인 단어로 끝나므로, 만드는 단어는 길이를 $4$로 나눈 나머지가 $3$이 아닌 것 전체입니다. 단어를 짧은 것부터 확인하면 $000$에서 "모든 단어가 아니다"를 찾습니다. 규칙 $1 \to 000$을 더하면 모든 단어를 만드는데, 짧은 단어부터 확인하는 일만으로는 끝이 나지 않습니다. 이 문법에서는 나머지를 따져 증명할 수 있지만, 정리는 모든 문법에 통하는 방법이 없다고 말합니다.
:::

:::counterexample[견줄 언어가 무엇이든 판정할 수 없다는 생각]
$\mathrm{EQ}$가 결정가능 집합이 아니라고 해서 고정된 언어와 같은지를 묻는 일이 모두 판정할 수 없는 것은 아닙니다. $L(g) = \emptyset$인지는 문맥자유문법의 결정 문제의 (3)에 의해 판정할 수 있습니다. $L(g) = \{\varepsilon\}$인지도 판정할 수 있습니다. $\operatorname{Gen}(g, 0)$인지 보고, $L(g)$가 유한한지 보고, 무한하지 않으면 증명에 나온 한계 $2^{K}$보다 짧은 단어를 모두 확인하면 됩니다. 이보다 긴 단어가 있으면 펌핑으로 무한히 많은 단어가 생기기 때문입니다. 모든 단어의 언어와 견줄 때는 판정할 수 없습니다.
:::

:::counterexample[여집합의 문법을 셈해서 푸는 방법]
$L(g) = (\mathsf{B}_m)^*$인 것은 여집합이 비어 있는 것이고, 비어 있는지는 판정할 수 있습니다. 그래서 여집합을 만드는 문법을 셈해 비어 있는지 보면 될 것 같습니다. 그러나 문맥자유언어의 여집합은 문맥자유가 아닐 수 있어 그런 문법이 없을 수 있습니다. 유한 오토마톤에서는 끝 상태를 뒤바꾸기만 하면 여집합의 오토마톤을 얻으므로 이 방법이 통합니다.
:::

## 확인 질문

:::check[정규언어에서는 (4)와 같은 가장 작은 부호를 셈할 수 있을까요?]
있습니다. 오토마톤의 부호 $d$에서, $(d)_1 = (d')_1$이고 $L(d) = L(d')$인 가장 작은 $d'$은 $d$ 이하입니다($d$ 자신이 조건을 만족합니다). 같은가를 묻는 관계가 원시 재귀이므로, $d$ 이하의 수를 작은 것부터 확인하면 찾습니다. 문법에서도 $g$ 이하의 수만 보면 되지만, 같은지를 확인하는 계산이 없습니다.
:::

:::check[두 문법이 같은 언어를 만든다는 증명을 하나씩 모두 적어 가는 프로그램이 같은 언어를 만드는 쌍을 빠짐없이 찾을 수 있을까요?]
없습니다. 적어 가는 일이 계산이고 거짓인 쌍을 적지 않는다면, 적힌 쌍의 짝 전체는 계산 가능 열거 집합이면서 $\mathrm{EQ}$의 부분집합입니다. (3)에 의해 $\mathrm{EQ}$는 계산 가능 열거 집합이 아니므로 둘은 다르고, 같은 언어를 만드는데도 끝내 적히지 않는 쌍이 있습니다.
:::
