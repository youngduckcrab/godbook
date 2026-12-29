---
title: 아덴의 보조정리
title_en: Arden's Lemma
aliases: [아덴의 규칙, 언어의 일차방정식, Arden's rule, linear equations over languages]
kind: lemma
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 언어 K 와 M 이 주어졌을 때 등식 X = KX ∪ M 을 만족하는 언어 X 가운데 가장 작은 것은 K 의 별과 M 을 이어 붙인 언어이고, K 에 빈 단어가 없으면 이것이 하나뿐인 해이다. 유한 오토마톤의 상태마다 등식을 하나씩 세워 풀면 정규표현식을 얻는다.
requires: [laws-of-language-operations, formal-language, string-of-symbols, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: wingbrant-regular-languages-derivatives
    loc: "1.3절, Theorem 9 (Arden's Rule)와 각주 2, p.10, Example 1, p.11; 4.3절, Example 14, pp.36–37"
    checked: original
    note: "출처는 해가 된다는 것과 K 에 빈 단어가 없을 때 하나뿐이라는 것을 보인다. 유일성은 출처가 등식을 거듭 넣어 단어의 길이와 견주는데, 이 항목은 가장 짧은 어긋나는 단어를 잡는다. 출처의 Example 1 은 빈 단어가 있으면 단어 전체도 해라는 것이고, (3)은 그 경우의 해를 모두 적는다. 오토마톤의 상태마다 등식을 세워 푸는 방법은 출처의 Example 14 와 같고, 오토마톤은 다르다. 반례 'X 가 왼쪽에 붙는 등식'의 꼴은 각주 2 에 있다."
  - ref: afp-formal-languages
    loc: "Regular_Set.thy:460 (Arden_star_is_sol), 474 (Arden_sol_is_star), 495 (Arden), 518 (reversed_Arden)"
    checked: original
    note: "Arden 은 K 에 빈 단어가 없을 때 X 가 해인 것과 X = K^⋆M 인 것이 같다는 문장이고 (2)에 해당한다. 유일성의 증명은 Wingbrant 의 것과 같은 방식이다. reversed_Arden 은 X 가 왼쪽에 붙는 등식의 해이다."
  - ref: moore-automata-languages-grammars
    loc: "6절, p.13"
    checked: original
    note: "예시 '오토마톤의 등식을 풀기'의 정규표현식 (a + ba)*(ε + b)가 bb 를 품지 않는 단어의 언어를 나타낸다는 것이 출처에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
언어, 이어 붙이기, 별은 [[formal-language|언어와 언어의 연산]]의 것이다. $\Sigma$가 알파벳이고 $K$, $M$이 $\Sigma$ 위의 언어라 하자. $\Sigma$ 위의 언어 $X$에 관한 등식
$$
X = KX \cup M
$$
을 만족하는 $X$를 이 등식의 해라 한다.

1. (가장 작은 해) $K^{\star}M$은 해이다. $X \subseteq \Sigma^*$가 $KX \cup M \subseteq X$이면 $K^{\star}M \subseteq X$이다. 따라서 $K^{\star}M$은 모든 해에 포함되는 해이다.
2. (유일성) $\varepsilon \notin K$이면 해는 $K^{\star}M$ 하나뿐이다.
3. (빈 단어가 있는 경우) $\varepsilon \in K$이면 해는 정확히 $M \subseteq N \subseteq \Sigma^*$인 언어 $N$에 대한 $K^{\star}N$ 꼴의 언어이다. 특히 $\Sigma^*$가 해이다.
:::

:::english
Languages, concatenation and stars are as in "languages and operations on languages". Let $\Sigma$ be an alphabet and let $K$, $M$ be languages over $\Sigma$. A language $X$ over $\Sigma$ satisfying the equation
$$
X = KX \cup M
$$
is called a solution of this equation.

1. (The smallest solution) $K^{\star}M$ is a solution. If $X \subseteq \Sigma^*$ satisfies $KX \cup M \subseteq X$, then $K^{\star}M \subseteq X$. Hence $K^{\star}M$ is a solution contained in every solution.
2. (Uniqueness) If $\varepsilon \notin K$, then $K^{\star}M$ is the only solution.
3. (When the empty word is present) If $\varepsilon \in K$, then the solutions are exactly the languages of the form $K^{\star}N$ for languages $N$ with $M \subseteq N \subseteq \Sigma^*$. In particular $\Sigma^*$ is a solution.
:::

## 직관

수의 방정식 $x = kx + m$의 해는 $k \ne 1$이면 $x = m/(1 - k)$이고, $k$의 절댓값이 $1$보다 작을 때 $1/(1 - k)$를 $1 + k + k^2 + \cdots$로 적으면 $x = (1 + k + k^2 + \cdots)m$입니다. 언어에서는 나누기가 없지만 $\{\varepsilon\} \cup K \cup K^2 \cup \cdots$, 곧 $K^{\star}$는 있습니다. 그래서 해가 $K^{\star}M$이라는 것은 짐작할 만합니다.

등식을 "$X$의 단어는 $M$의 단어이거나, $K$의 단어를 하나 떼면 다시 $X$의 단어이다"로 읽어 봅시다. $K$의 단어를 뗄 때마다 단어가 짧아진다면 언젠가는 멈추고, 멈추는 곳은 $M$입니다. 그러면 처음 단어는 $K$의 조각 몇 개 뒤에 $M$의 단어가 온 것입니다. 그런데 $K$에 $\varepsilon$이 있으면 아무것도 떼지 않고 "하나 떼었다"고 할 수 있어 영영 멈추지 않을 수 있습니다. 그래서 $\varepsilon \notin K$라는 조건이 필요합니다.

## 증명

:::idea
가장 작은 해라는 것은 $K^nM \subseteq X$를 $n$에 대한 귀납법으로 보인다. 유일성은 $X$에는 있고 $K^{\star}M$에는 없는 가장 짧은 단어를 잡고 $K$의 조각을 하나 떼어 더 짧은 단어를 얻는다.
:::

:::hint
$K^{\star} = \{\varepsilon\} \cup KK^{\star}$의 양쪽 뒤에 $M$을 붙여 봅시다.
:::

:::hint
(3)에서 $\varepsilon \in K$이면 $KK^{\star} = K^{\star}$입니다. $X$가 해일 때 $N$으로 $X$ 자신을 잡아 봅시다.
:::

:::proof
[[laws-of-language-operations|언어 연산의 법칙]]의 (1), (2), (5), (8)을 쓴다.

**(1)** $K^{\star} = \{\varepsilon\} \cup KK^{\star}$이므로 $K^{\star}M = M \cup K(K^{\star}M)$이다. 곧 $K^{\star}M$은 해이다. $KX \cup M \subseteq X$라 하자. 모든 $n \ge 0$에서 $K^nM \subseteq X$임을 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 $\{\varepsilon\}M = M \subseteq X$이다. $K^nM \subseteq X$이면 $K^{n+1}M = K(K^nM) \subseteq KX \subseteq X$이다. $K^{\star}M$은 $K^nM$($n \ge 0$)들의 합집합이므로 $K^{\star}M \subseteq X$이다. 해는 이 조건을 만족한다.

**(2)** $\varepsilon \notin K$이고 $X$가 해라 하자. (1)에 의해 $K^{\star}M \subseteq X$이다. $X$의 원소이고 $K^{\star}M$의 원소가 아닌 단어가 있다고 하고, [[well-ordering-principle|정렬 원리]]에 의해 그 가운데 길이가 가장 짧은 것 $w$를 잡자. $M \subseteq K^{\star}M$이므로 $w \notin M$이고, $X = KX \cup M$이므로 $w = uv$인 $u \in K$와 $v \in X$가 있다. $u \ne \varepsilon$이므로 [[string-of-symbols|기호열]]의 (3)(i)에 의해 $|v| < |w|$이다. $w$가 가장 짧으므로 $v \in K^{\star}M$이고, $w = uv \in KK^{\star}M \subseteq K^{\star}M$이 되어 모순이다. 따라서 $X = K^{\star}M$이다.

**(3)** $\varepsilon \in K$라 하자. $\varepsilon \in K$이므로 $K^{\star} = \{\varepsilon\}K^{\star} \subseteq KK^{\star} \subseteq K^{\star}$이고 $KK^{\star} = K^{\star}$이다. $M \subseteq N$이고 $X = K^{\star}N$이면 $M \subseteq N \subseteq K^{\star}N = X$이므로 $KX \cup M = KK^{\star}N \cup M = X \cup M = X$이다. 거꾸로 $X$가 해이면 $M \subseteq X$이고 $KX \subseteq X$이므로, (1)을 $M$ 대신 $X$로 쓰면 $KX \cup X \subseteq X$에서 $K^{\star}X \subseteq X$이다. $X \subseteq K^{\star}X$이므로 $X = K^{\star}X$이고 $N = X$로 두면 된다. $N = \Sigma^*$이면 $\Sigma^* \subseteq K^{\star}\Sigma^* \subseteq \Sigma^*$이므로 $\Sigma^*$는 해이다.
:::

## 예시와 반례

:::example[오토마톤의 등식을 풀기]
$\{a, b\}$ 위에서 $bb$를 품지 않는 단어를 받아들이는 오토마톤은 상태가 $0, 1, 2$이고 처음 상태가 $0$, 끝 상태가 $0$과 $1$이며, $0$에서 $a$로 $0$, $b$로 $1$에, $1$에서 $a$로 $0$, $b$로 $2$에 가고 $2$에서는 늘 $2$에 머뭅니다. 상태 $q$에서 시작할 때 받아들이는 단어 전체를 $X_q$라 하면, 첫 글자로 나누어
$$
\begin{aligned}
X_0 &= \{a\}X_0 \cup \{b\}X_1 \cup \{\varepsilon\}, \\
X_1 &= \{a\}X_0 \cup \{b\}X_2 \cup \{\varepsilon\}, \\
X_2 &= \{a, b\}X_2
\end{aligned}
$$
를 얻습니다. 셋째 식은 $M = \emptyset$인 꼴이고 $\varepsilon \notin \{a, b\}$이므로 (2)에 의해 $X_2 = \{a, b\}^{\star}\emptyset = \emptyset$입니다. 그러면 $X_1 = \{a\}X_0 \cup \{\varepsilon\}$이고 첫 식에 넣으면
$$
X_0 = \{a, ba\}X_0 \cup \{\varepsilon, b\}
$$
입니다. (2)에 의해 $X_0 = \{a, ba\}^{\star}\{\varepsilon, b\}$이고, 정규표현식으로는 $(a + ba)^{\star}(\mathbf{1} + b)$입니다.
:::

:::counterexample[빈 단어가 있으면 해가 여럿이다]
$K = \{\varepsilon\}$, $M = \emptyset$이면 등식은 $X = X$이므로 모든 언어가 해입니다. $K^{\star}M = \emptyset$은 그 가운데 가장 작은 것입니다. $K = \{\varepsilon, a\}$, $M = \{b\}$, $\Sigma = \{a, b\}$이면 $\{a\}^{\star}\{b\}$와 $\Sigma^*$가 서로 다른 두 해입니다.
:::

:::counterexample[X 가 왼쪽에 붙는 등식]
$X = XK \cup M$의 해는 $K^{\star}M$이 아니라 $MK^{\star}$입니다. $K = \{a\}$, $M = \{b\}$이면 $X = \{b\}\{a\}^{\star}$가 해입니다. $\{a\}^{\star}\{b\}$를 넣으면 오른쪽에 $ba$가 생기지만 왼쪽에는 없으므로 해가 아닙니다.
:::

## 확인 질문

:::check[M 이 공집합이고 K 에 빈 단어가 없으면 해는 무엇일까요?]
$\emptyset$ 하나뿐입니다. $K^{\star}\emptyset = \emptyset$입니다. 뜻으로 보면, $X$의 모든 단어에서 $K$의 조각을 떼면 다시 $X$의 단어가 남아야 하는데 단어는 끝없이 짧아질 수 없습니다. 오토마톤에서는 끝 상태에 닿을 수 없는 상태의 언어가 이렇게 나옵니다.
:::

:::check[X 가 aX 와 {ε} 의 합집합이라는 등식의 해를 정규표현식으로 적으면 무엇일까요? 여기서 a 는 글자입니다]
$K = \{a\}$, $M = \{\varepsilon\}$이므로 해는 $\{a\}^{\star}\{\varepsilon\} = \{a\}^{\star}$ 하나뿐이고 식은 $a^{\star}$입니다. 상태가 하나이고 $a$로 제자리에 도는 오토마톤의 등식입니다.
:::
