---
title: 유한 언어는 정규언어이다
title_en: Finite Languages Are Regular
aliases: [유한 언어, 앞부분을 기억하는 오토마톤, finite language, cofinite language]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 원소가 유한 개인 언어는 정규언어이다. 언어의 단어들의 앞부분을 상태로 삼고, 어느 앞부분도 아니게 된 단어를 모두 한 상태로 보내는 오토마톤이 그 언어를 받아들인다. 정규언어에 유한 개의 단어를 더하거나 빼도 정규언어이다.
requires: [boolean-operations-on-regular-languages, deterministic-finite-automaton, formal-language, string-of-symbols, subset-of-finite-set, disjoint-union-count, examples-of-finite-automata]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "1절, p.3, Exercise 3"
    checked: original
    note: "유한 언어가 정규언어라는 것이 출처의 연습문제이고 풀이는 없다. 이 항목의 증명은 언어의 단어들의 앞부분을 상태로 삼는 오토마톤을 적는다."
  - ref: afp-formal-languages
    loc: "Closures.thy:184 (finite_regular), 201 (cofinite_regular)"
    checked: original
    note: "유한 언어와, 여집합이 유한한 언어가 정규언어라는 두 보조정리가 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
오토마톤과 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 앞부분은 [[string-of-symbols|기호열]]의 것이다. $\Sigma$가 알파벳이고 $L$이 $\Sigma$ 위의 유한 언어라 하자. $P$를 $\varepsilon$과, $L$에 드는 단어들의 앞부분 전체로 된 집합이라 하자.

1. $P$는 유한집합이다. $Q = \{(0, u) : u \in P\} \cup \{(1, \varepsilon)\}$이라 하고 $u \in P$, $a \in \Sigma$에서
   $$
   \begin{aligned}
   \delta((0, u), a) &= (0, ua) \ (ua \in P), \\
   \delta((0, u), a) &= (1, \varepsilon) \ (ua \notin P), \\
   \delta((1, \varepsilon), a) &= (1, \varepsilon)
   \end{aligned}
   $$
   로 두면, $\mathcal{A} = (Q, \Sigma, \delta, (0, \varepsilon), \{(0, u) : u \in L\})$은 상태가 $|P| + 1$개인 결정적 유한 오토마톤이고 $L(\mathcal{A}) = L$이다. 따라서 유한 언어는 정규언어이다.
2. $\Sigma^* - L$은 정규언어이다. $M$이 $\Sigma$ 위의 정규언어이면 $M \cup L$과 $M - L$도 정규언어이다.
:::

:::english
Automata and regular languages are as in "deterministic finite automaton", and prefixes are as in "string of symbols". Let $\Sigma$ be an alphabet and $L$ a finite language over $\Sigma$. Let $P$ be the set consisting of $\varepsilon$ and all prefixes of words in $L$.

1. $P$ is a finite set. Let $Q = \{(0, u) : u \in P\} \cup \{(1, \varepsilon)\}$, and for $u \in P$, $a \in \Sigma$ put
   $$
   \begin{aligned}
   \delta((0, u), a) &= (0, ua) \ (ua \in P), \\
   \delta((0, u), a) &= (1, \varepsilon) \ (ua \notin P), \\
   \delta((1, \varepsilon), a) &= (1, \varepsilon).
   \end{aligned}
   $$
   Then $\mathcal{A} = (Q, \Sigma, \delta, (0, \varepsilon), \{(0, u) : u \in L\})$ is a deterministic finite automaton with $|P| + 1$ states, and $L(\mathcal{A}) = L$. Hence finite languages are regular.
2. $\Sigma^* - L$ is a regular language. If $M$ is a regular language over $\Sigma$, then $M \cup L$ and $M - L$ are regular languages.
:::

## 직관

출입문에서 초대 명단과 이름을 맞춰 보는 사람을 생각해 봅시다. 이름을 한 글자씩 들으면서, 지금까지 들은 글자들로 시작하는 이름이 명단에 있는지를 봅니다. 그런 이름이 하나도 없게 되면 뒤에 무엇이 오든 들여보내지 않습니다. 명단이 유한하면 "지금까지 들은 글자들"로 기억할 것도 유한 개뿐입니다.

$L = \{ab, aba, b\}$라면 앞부분은 $\varepsilon, a, ab, aba, b$ 다섯 개입니다. 상태 $(0, u)$를 $u$로, $(1, \varepsilon)$을 $\times$로 줄여 쓰면 전이표는 다음과 같습니다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $\varepsilon$ (처음) | $a$ | $b$ |
| $a$ | $\times$ | $ab$ |
| $ab$ (끝) | $aba$ | $\times$ |
| $aba$ (끝) | $\times$ | $\times$ |
| $b$ (끝) | $\times$ | $\times$ |
| $\times$ | $\times$ | $\times$ |

## 증명

:::idea
$P$에 드는 단어를 읽으면 그 단어 자신을 기억하는 상태에, $P$에 들지 않는 단어를 읽으면 버리는 상태에 있다. $P$에 들지 않는 단어는 글자를 더 붙여도 $P$에 들지 않는다.
:::

:::hint
$P$가 앞부분에 닫혀 있다는 것, 곧 $wa \in P$이면 $w \in P$라는 것을 먼저 확인해 봅시다.
:::

:::hint
$s(w)$를 $w \in P$이면 $(0, w)$, 아니면 $(1, \varepsilon)$으로 두고 결정적 유한 오토마톤의 (5)를 써 봅시다.
:::

:::proof
**(1)** [[formal-language|언어와 언어의 연산]]의 (2)(iii)에 의해 모든 $w \in L$에서 $|w| \le N$인 정수 $N \ge 0$이 있다. $w$의 앞부분 $u$는 $w = uy$ 꼴이므로 $|u| \le |w| \le N$이다. 따라서 $P$는 길이가 $N$ 이하인 단어 전체의 부분집합이고, 같은 (2)(iii)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. $Q$는 $P$와 원소의 개수가 같은 집합과, 그 집합과 만나지 않는 원소 하나짜리 집합의 합집합이므로 [[disjoint-union-count|합집합의 원소의 개수]]의 (1)에 의해 원소가 $|P| + 1$개이다. $L \subseteq P$이므로($w = w\varepsilon$은 $w$의 앞부분이다) $\{(0, u) : u \in L\} \subseteq Q$이다. 따라서 $\mathcal{A}$는 결정적 유한 오토마톤이다.

$wa \in P$이면 $w \in P$이다. $wa \ne \varepsilon$이므로 $wa$는 어떤 $v \in L$의 앞부분이고, $v = (wa)y = w(ay)$이므로 $w$도 $v$의 앞부분이다.

$w \in \Sigma^*$에 대하여 $w \in P$이면 $s(w) = (0, w)$, $w \notin P$이면 $s(w) = (1, \varepsilon)$으로 둔다. $\varepsilon \in P$이므로 $s(\varepsilon) = (0, \varepsilon)$이다. $w \in P$이면 $\delta(s(w), a) = \delta((0, w), a)$는 $wa \in P$인지에 따라 $(0, wa)$이거나 $(1, \varepsilon)$이므로 $s(wa)$이다. $w \notin P$이면 위에서 보인 것에 의해 $wa \notin P$이므로 $s(wa) = (1, \varepsilon) = \delta(s(w), a)$이다. 결정적 유한 오토마톤의 (5)에 의해 $L(\mathcal{A})$는 $s(w) \in \{(0, u) : u \in L\}$인 $w$ 전체이고, $L \subseteq P$이므로 이것은 $L$이다.

**(2)** (1)에 의해 $L$은 정규언어이므로 [[boolean-operations-on-regular-languages|정규언어의 여집합과 교집합]]의 (3)에서 나온다.
:::

## 예시와 반례

:::example[빈 언어와 빈 단어]
$L = \emptyset$이면 $P = \{\varepsilon\}$이고 끝 상태가 없습니다. 상태는 둘이고 받아들이는 단어가 없습니다. $L = \{\varepsilon\}$이면 $P$는 같고 끝 상태가 $(0, \varepsilon)$입니다. 글자를 하나라도 읽으면 $(1, \varepsilon)$으로 가므로 $\varepsilon$만 받아들입니다.
:::

:::example[빈 단어 하나만 빼기]
$M$이 정규언어이면 $M - \{\varepsilon\}$도 (2)에 의해 정규언어입니다. $M$을 받아들이는 오토마톤에서 처음 상태를 끝 상태에서 빼는 것만으로는 안 될 수 있습니다. 글자를 읽고 처음 상태로 돌아온 단어까지 버리게 되기 때문입니다. $\{a\}$ 위에서 상태가 하나인 오토마톤으로 $\{a\}^{\star}$를 받아들일 때가 그렇습니다.
:::

:::counterexample[거꾸로는 성립하지 않는다]
정규언어가 모두 유한 언어이거나 여집합이 유한 언어인 것은 아닙니다. $\{a\}$ 위에서 길이가 짝수인 단어 전체는 정규언어이지만([[examples-of-finite-automata|유한 오토마톤의 예]]의 (1)에서 $k = 2$), 이 언어도 여집합도 무한집합입니다.
:::

## 확인 질문

:::check[이 오토마톤은 언어를 받아들이는 오토마톤 가운데 상태가 가장 적을까요?]
그렇지 않을 수 있습니다. 위의 $L = \{ab, aba, b\}$에서 상태 $aba$와 $b$는 둘 다 끝 상태이고 어떤 글자를 읽어도 $\times$로 갑니다. 둘을 한 상태로 합쳐도 언어가 같으므로 상태 여섯을 다섯으로 줄일 수 있습니다.
:::

:::check[길이가 5 인 단어 전체의 언어가 정규언어라는 것을 이 정리로 말할 수 있을까요?]
그렇습니다. 알파벳이 유한하므로 언어와 언어의 연산의 (2)(ii)에 의해 길이가 $5$인 단어는 $|\Sigma|^5$개이고, 유한 언어입니다. 길이만 세는 오토마톤을 만들면 상태 $7$개로도 됩니다. 길이가 $0$부터 $5$까지인 상태 여섯과 $5$를 넘은 상태 하나입니다.
:::
