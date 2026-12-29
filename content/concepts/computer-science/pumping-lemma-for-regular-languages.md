---
title: 정규언어의 펌핑 보조정리
title_en: Pumping Lemma for Regular Languages
aliases: [펌핑 보조정리, 반복 보조정리, 정규언어가 무한한지 판정하기, pumping lemma, pumping length, infinite regular language]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 상태가 n 개인 오토마톤이 받아들이는 단어의 길이가 n 이상이면, 처음 n 글자 안에 있는 빈 단어가 아닌 한 조각을 몇 번 되풀이하거나 지워도 받아들여진다. 어떤 언어에서 이런 조각을 찾을 수 없으면 그 언어는 정규언어가 아니다. 정규언어가 무한한지는 길이가 n 이상이고 2n 보다 작은 단어만 보고 알 수 있다.
requires: [deterministic-finite-automaton, formal-language, string-of-symbols, pigeonhole-principle, well-ordering-principle, prime-number, mathematical-induction, examples-of-finite-automata]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "5절, p.11, Lemma 1과 그 증명; p.12 (한정 기호로 풀어 쓴 꼴)"
    checked: original
    note: "출처는 상수 p 로 최소 오토마톤의 상태의 수를 쓰고, 이 항목은 언어를 받아들이는 아무 오토마톤의 상태의 수 n 을 쓴다. 되풀이되는 상태를 비둘기집 원리로 찾는 증명은 같다. 직관 절의 놀이는 p.12 의 설명과 같은 발상이다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "2.3절, p.24, Theorem 25"
    checked: original
    note: "출처는 상태 대신 서로 다른 왼쪽 몫의 개수를 상수로 쓴다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/DFA.lean:128 (evalFrom_split), 165 (pumping_lemma)"
    checked: original
    note: "(1)과 같은 진술이다. 되풀이한 단어 전체를 언어 {x}{y}^⋆{z} 로 적는다."
  - ref: afp-formal-languages
    loc: "Non_Regular_Languages.thy:165 (pumping_lemma), 178 (pumping_lemma_not_regular_lang); Pumping_Lemma_Regular.thy:335 (pumping_lemma_regular), 353 (pumping_lemma_regular_contr)"
    checked: original
    note: "앞의 파일은 서로 다른 왼쪽 몫의 개수를 상수로 쓰고, 뒤의 파일은 우선형 문법의 변수의 개수를 상수로 쓴다. 두 파일 모두 언어가 정규언어가 아님을 보이는 꼴을 따로 둔다."
  - ref: coq-reglang
    loc: "dfa.v:480 (pump_dfa), 499 (pumping)"
    checked: original
    note: "되풀이되는 상태를 비둘기집 원리로 찾는 증명이 같다. 형식화는 단어의 가운데 조각을 골라 그 안에서 되풀이할 부분을 찾는 꼴로 적고, 조각의 길이가 상태의 수보다 크다고 가정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 끝의 경우와 무작위 오토마톤에서 진술을 다시 셈하고, 출처가 적지 않은 것에 관한 문장을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
오토마톤, $\hat{\delta}$, 달림, 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 단어의 길이 $|w|$와 $y^i$는 [[formal-language|언어와 언어의 연산]]의 것이다. $y^0 = \varepsilon$이다. $\Sigma$가 알파벳이라 하자.

1. (되풀이할 조각) $\mathcal{A}$가 상태가 $n$개인 $\Sigma$ 위의 결정적 유한 오토마톤이고 $w \in L(\mathcal{A})$이며 $|w| \ge n$이라 하자. 그러면 다음 세 조건을 만족하는 $x, y, z \in \Sigma^*$가 있어 $w = xyz$이다.
   - (i) $|xy| \le n$이다.
   - (ii) $y \ne \varepsilon$이다.
   - (iii) 모든 정수 $i \ge 0$에서 $xy^iz \in L(\mathcal{A})$이다.
2. (정규언어의 조건) $L$이 $\Sigma$ 위의 정규언어이면 다음을 만족하는 정수 $p \ge 1$이 있다: $|w| \ge p$인 모든 $w \in L$에 대하여, $w = xyz$, $|xy| \le p$, $y \ne \varepsilon$이고 모든 $i \ge 0$에서 $xy^iz \in L$인 $x, y, z \in \Sigma^*$가 있다. 따라서 $L$이 다음을 만족하면 $L$은 정규언어가 아니다: 모든 정수 $p \ge 1$에 대하여 $|w| \ge p$인 $w \in L$이 있어서, $w = xyz$, $|xy| \le p$, $y \ne \varepsilon$인 $x, y, z$를 어떻게 잡아도 $xy^iz \notin L$인 $i \ge 0$이 있다.
3. (무한한가) $\mathcal{A}$가 상태가 $n$개인 결정적 유한 오토마톤이라 하자. $L(\mathcal{A})$가 무한집합인 것은 정확히 $n \le |w| < 2n$인 $w \in L(\mathcal{A})$가 있을 때이다.
:::

:::english
Automata, $\hat{\delta}$, runs and regular languages are as in "deterministic finite automaton"; the length $|w|$ of a word and $y^i$ are as in "languages and operations on languages", with $y^0 = \varepsilon$. Let $\Sigma$ be an alphabet.

1. (A piece to repeat) Let $\mathcal{A}$ be a deterministic finite automaton over $\Sigma$ with $n$ states, and let $w \in L(\mathcal{A})$ with $|w| \ge n$. Then $w = xyz$ for some $x, y, z \in \Sigma^*$ satisfying the following three conditions.
   - (i) $|xy| \le n$.
   - (ii) $y \ne \varepsilon$.
   - (iii) $xy^iz \in L(\mathcal{A})$ for every integer $i \ge 0$.
2. (A condition on regular languages) If $L$ is a regular language over $\Sigma$, then there is an integer $p \ge 1$ such that for every $w \in L$ with $|w| \ge p$ there are $x, y, z \in \Sigma^*$ with $w = xyz$, $|xy| \le p$, $y \ne \varepsilon$ and $xy^iz \in L$ for all $i \ge 0$. Hence $L$ is not regular if it satisfies the following: for every integer $p \ge 1$ there is $w \in L$ with $|w| \ge p$ such that, however $x, y, z$ are taken with $w = xyz$, $|xy| \le p$ and $y \ne \varepsilon$, there is $i \ge 0$ with $xy^iz \notin L$.
3. (Infinite or not) Let $\mathcal{A}$ be a deterministic finite automaton with $n$ states. Then $L(\mathcal{A})$ is infinite exactly when there is $w \in L(\mathcal{A})$ with $n \le |w| < 2n$.
:::

## 직관

방이 $n$개인 건물을 돌아다니며 글자 하나에 한 번씩 방을 옮긴다고 합시다. 옮긴 횟수가 $n$이면 처음 방까지 해서 $n + 1$번 방에 있었으므로, 같은 방에 두 번 있었습니다. 그 사이에 걸은 길은 제자리로 돌아오는 고리입니다. 고리를 한 번 더 돌아도, 열 번 돌아도, 아예 돌지 않아도 그 뒤의 길은 달라지지 않습니다. 오토마톤에서 방은 상태이고, 고리를 도는 동안 읽은 조각이 $y$입니다.

(2)는 정규언어가 아님을 보이는 데 씁니다. 상대와 놀이를 한다고 생각하면 한정 기호의 순서가 분명해집니다. 상대가 $p$를 부르면 우리가 긴 단어 $w$를 내고, 상대가 $w$를 셋으로 나누면 우리가 되풀이할 횟수 $i$를 고릅니다. 상대가 어떻게 해도 우리가 언어 밖의 단어를 만들 수 있으면 그 언어는 정규언어가 아닙니다. 우리는 $w$를 마음대로 고르지만 나누는 방법은 고르지 못한다는 것을 잊기 쉽습니다.

## 증명

:::idea
처음 $n$글자를 읽는 달림에는 상태가 $n + 1$번 나오므로 같은 상태가 두 번 나온다. 그 사이에 읽은 조각이 $y$이다.
:::

:::hint
$w$의 처음 $n$글자의 달림 $p_0, p_1, \dots, p_n$에 비둘기집 원리를 써 봅시다.
:::

:::hint
(3)의 한 방향은 길이가 $n$ 이상인 가장 짧은 단어를 잡고, 그 단어에서 $y$를 지워 봅시다.
:::

:::proof
**(1)** $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$이고 $w = a_1 a_2 \cdots a_l$, $l \ge n$이라 하자. $p_0, p_1, \dots, p_l$을 $w$에서 $q_0$부터의 달림이라 하자. $i \in \{0, 1, \dots, n\}$에 $p_i$를 대응시키는 함수는 원소가 $n + 1$개인 집합에서 원소가 $n$개인 $Q$로 가므로, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $p_j = p_k$이고 $0 \le j < k \le n$인 $j$, $k$가 있다. $x = a_1 \cdots a_j$, $y = a_{j+1} \cdots a_k$, $z = a_{k+1} \cdots a_l$로 두면 $w = xyz$이다. $|xy| = k \le n$이고 $|y| = k - j > 0$이므로 (i)과 (ii)가 성립한다.

결정적 유한 오토마톤의 (3)에 의해 $\hat{\delta}(q_0, x) = p_j$이고 $\hat{\delta}(q_0, xy) = p_k$이다. 그 항목의 (1)에 의해 $\hat{\delta}(p_j, y) = \hat{\delta}(q_0, xy) = p_k = p_j$이다. 모든 $i \ge 0$에서 $\hat{\delta}(p_j, y^i) = p_j$임을 [[mathematical-induction|귀납법]]으로 보인다. $i = 0$이면 $y^0 = \varepsilon$이므로 맞고, $i$에서 맞으면 $\hat{\delta}(p_j, y^i y) = \hat{\delta}(p_j, y) = p_j$이다. 따라서
$$
\begin{aligned}
\hat{\delta}(q_0, xy^iz) &= \hat{\delta}(\hat{\delta}(p_j, y^i), z) \\
&= \hat{\delta}(p_j, z)
\end{aligned}
$$
는 $i$에 따라 달라지지 않는다. $i = 1$일 때의 값은 $\hat{\delta}(q_0, w) \in F$이므로 모든 $i \ge 0$에서 $xy^iz \in L(\mathcal{A})$이다.

**(2)** $L = L(\mathcal{A})$인 결정적 유한 오토마톤 $\mathcal{A}$를 잡고 그 상태의 수를 $p$라 하자. 처음 상태가 있으므로 $p \ge 1$이고, (1)이 앞 문장이다. 뒤 문장의 조건은 앞 문장의 결론의 부정이므로, 그 조건을 만족하는 $L$은 정규언어가 아니다.

**(3)** $w \in L(\mathcal{A})$이고 $n \le |w| < 2n$이라 하자. (1)의 $x, y, z$를 잡으면 모든 $i \ge 0$에서 $xy^iz \in L(\mathcal{A})$이고, 언어와 언어의 연산의 (5)(ii)와 (iii)에 의해 $|xy^iz| = |xz| + i|y| \ge i$이다. 그러므로 $L(\mathcal{A})$의 단어의 길이는 어떤 정수 이하로 묶이지 않고, 그 항목의 (2)(iii)에 의해 $L(\mathcal{A})$는 유한집합이 아니다.

거꾸로 $L(\mathcal{A})$가 무한집합이라 하자. $n \ge 1$이므로 그 항목의 (2)(iii)을 $N = n - 1$에 쓰면 $|w| > n - 1$인 $w \in L(\mathcal{A})$가 있고, [[prime-number]]의 (Z1)에 의해 $|w| \ge n$이다. [[well-ordering-principle|정렬 원리]]에 의해 그런 단어의 길이 가운데 가장 작은 것이 있으므로, 그 길이를 갖는 $w \in L(\mathcal{A})$를 잡는다. $|w| \ge 2n$이라 하자. (1)에 의해 $w = xyz$이고 $xz = xy^0z \in L(\mathcal{A})$이다. $1 \le |y| \le |xy| \le n$이므로
$$
n \le |w| - n \le |xz| < |w|
$$
이다. 이것은 $|w|$가 가장 작다는 것에 어긋난다. 따라서 $n \le |w| < 2n$이다.
:::

## 예시와 반례

:::example[aba 를 품는 단어에서 고리 찾기]
[[examples-of-finite-automata|유한 오토마톤의 예]]의 (2)의 오토마톤은 상태가 $4$개이고 $aba$를 품는 단어를 받아들입니다. 길이가 $4$인 $abab$를 읽으면 상태는 차례로 $0, 1, 2, 3, 3$입니다. 되풀이되는 상태는 $3$이고, $x = aba$, $y = b$, $z = \varepsilon$입니다. $xy^iz = abab^i$는 모두 $aba$를 품습니다.

$babab$를 읽으면 상태는 $0, 0, 1, 2, 3, 3$입니다. 이번에는 처음의 $b$가 상태 $0$에서 $0$으로 돌아오는 고리이므로 $x = \varepsilon$, $y = b$, $z = abab$로 잡을 수 있습니다. $b^iabab$도 모두 $aba$를 품습니다.
:::

:::counterexample[조각을 마음대로 고를 수는 없다]
$\{a, b\}$ 위에서 $a$가 짝수 번 나오는 단어의 언어를 생각합시다. 상태는 $2$개로 충분합니다. $w = aab$를 $x = \varepsilon$, $y = a$, $z = ab$로 나누면 $xy^0z = ab$에는 $a$가 한 번 나오므로 언어 밖입니다. 그래도 (1)에 어긋나지 않습니다. (1)은 알맞은 나누기가 있다고만 말하고, 여기서는 $y = aa$가 그런 조각입니다. 정규언어가 아님을 보일 때 나누기 하나만 시험하고 끝내면 안 되는 까닭입니다.
:::

:::counterexample[길이가 n 인 단어도 보아야 한다]
$\Sigma = \{a\}$이고 상태 $0, 1, \dots, n-1$을 차례로 돌며 $0$만 끝 상태인 오토마톤의 언어는 길이가 $n$의 배수인 단어 전체입니다. 무한한 언어이지만 길이가 $n$ 이상이고 $2n$보다 작은 단어는 $a^n$ 하나뿐입니다. 그러므로 (3)에서 "$n \le |w|$"를 "$n < |w|$"로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[상태가 5 개인 오토마톤이 길이가 12 인 단어를 하나 받아들입니다. 이 오토마톤의 언어는 무한할까요?]
무한합니다. $12 \ge 5$이므로 (1)에 의해 $xy^iz$가 모두 받아들여지고, $y \ne \varepsilon$이므로 이 단어들의 길이는 모두 다릅니다. $12$는 $5$ 이상 $10$ 미만이 아니지만, (3)은 그 범위에도 받아들여지는 단어가 있다고 말해 줍니다.
:::

:::check[유한 언어의 가장 긴 단어의 길이가 l 이면, 그 언어를 받아들이는 오토마톤의 상태의 수에 대해 무엇을 말할 수 있을까요?]
$l$보다 많습니다. 상태의 수 $n$이 $l$ 이하이면 길이가 $l \ge n$인 단어가 언어에 있으므로 앞 질문처럼 언어가 무한해집니다.
:::
