---
title: 정규언어가 아닌 언어
title_en: Languages That Are Not Regular
aliases: [비정규언어, 정규언어가 아님을 보이기, 회문의 언어, 제곱수 길이의 언어, 펌핑 보조정리의 역, nonregular language, palindromes, converse of the pumping lemma]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: a 를 n 번 쓰고 b 를 n 번 쓴 단어 전체, a 와 b 의 개수가 같은 단어 전체, 길이가 제곱수인 단어 전체, 앞뒤로 읽어 같은 단어 전체는 정규언어가 아니다. 펌핑 보조정리의 결론을 만족하지만 정규언어가 아닌 언어도 있고, 정규언어를 무한히 많이 합하면 정규언어가 아닐 수 있다.
requires: [pumping-lemma-for-regular-languages, left-quotient-of-a-language, reversal-and-homomorphisms-of-regular-languages, concatenation-and-star-of-regular-languages, boolean-operations-on-regular-languages, finite-languages-are-regular, deterministic-finite-automaton, formal-language, string-of-symbols, family-of-sets, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "4절, p.10 (L_{a=b}); 5절, pp.11–12 (조건이 충분하지 않다는 설명), p.12 (aⁿbⁿ 에 펌핑 보조정리를 쓰는 예), p.12, Exercise 22 의 1, 2, 4"
    checked: original
    note: "(2)(i)은 p.12 의 예, (2)(ii)의 언어는 p.10 의 L_{a=b}, (4)는 Exercise 22 의 2 이다. 출처는 L_{a=b} 를 동치류가 무한히 많다는 것으로 보이고, 이 항목은 두 언어를 (1)로 한꺼번에 보인다. 출처는 p.12 의 예에서 xz 를 a^{p−q}b^q 로 적는다. w = a^p b^p 와 y = a^q 로 계산하면 a^{p−q}b^p 이다. (3)은 길이가 2 의 거듭제곱인 단어를 다루는 Exercise 22 의 1 과 같은 발상이다. (5)에 대해 출처는 pp.11–12 에서 보조정리의 조건이 충분조건이 아니라고 말한다. 확인 질문 'a 가 b 보다 적지 않게 나오는 aᵐbⁿ 전체의 언어는 정규언어일까요?'는 Exercise 22 의 4 와 같은 발상이다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "2.3절, p.23, Example 4; p.24 (조건이 충분하지 않다는 설명); p.25, Example 7"
    checked: original
    note: "(2)(i)의 aⁿbⁿ 을 Example 4 는 왼쪽 몫이 무한히 많다는 것으로, Example 7 은 펌핑 보조정리로 다룬다. p.24 는 펌핑 보조정리의 조건이 충분조건이 아니라고 적는다."
  - ref: afp-formal-languages
    loc: "Non_Regular_Languages.thy:203 (a 와 b 의 개수가 같은 언어), 232 (aⁱbⁱ); Closures.thy:253 (an_bn_not_regular); AnBn_Not_Regular.thy:15 (not_rlin2_ab)"
    checked: original
    note: "(2)의 두 언어이다. 개수가 같은 언어와 Closures.thy 의 aⁿbⁿ 은 동치류가 무한히 많다는 것으로, 나머지 둘은 펌핑 보조정리로 보인다."
  - ref: coq-reglang
    loc: "dfa.v:459 (Lab_not_regular), 515 (pump_Lab)"
    checked: original
    note: "(2)(i)을 왼쪽 몫이 모두 다르다는 것과 펌핑 보조정리의 두 방법으로 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 끝의 경우와 무작위 오토마톤에서 진술을 다시 셈하고, 출처가 적지 않은 것에 관한 문장을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 단어와 $|w|_a$, $a^n$은 [[formal-language|언어와 언어의 연산]]의 것이다. $\operatorname{rev}(w)$는 [[reversal-and-homomorphisms-of-regular-languages|정규언어의 뒤집기와 준동형]]의 뒤집은 단어이다. $\Sigma$가 알파벳이고 $a, b \in \Sigma$, $a \ne b$라 하자.

1. (개수를 맞추어야 하는 언어) $M$이 $\Sigma$ 위의 언어이고, 모든 $n \ge 0$에서 $a^n b^n \in M$이며, $m \ne n$인 모든 $m, n \ge 0$에서 $a^m b^n \notin M$이면, $M$은 정규언어가 아니다.
2. 다음 두 언어는 정규언어가 아니다.
   - (i) $\{a^n b^n : n \ge 0\}$
   - (ii) $\{w \in \Sigma^* : |w|_a = |w|_b\}$
3. (길이가 제곱수) $\{a^{n^2} : n \ge 0\}$은 정규언어가 아니다.
4. (회문) $\operatorname{rev}(w) = w$인 단어 $w$를 **회문**(palindrome)이라 한다. $\Sigma$ 위의 회문 전체의 언어는 정규언어가 아니다.
5. (펌핑 조건은 충분하지 않다) $a$, $b$, $c$가 서로 다른 글자이고 $\Sigma = \{a, b, c\}$라 하자. 언어
   $$
   \begin{aligned}
   K = {}&\{a b^n c^n : n \ge 0\} \\
   &\cup \{a^i b^j c^k : i, j, k \ge 0, \\
   &\qquad i \ne 1\}
   \end{aligned}
   $$
   는 정규언어가 아니다. 그러나 $|w| \ge 2$인 모든 $w \in K$에 대하여, $w = xyz$, $|xy| \le 2$, $y \ne \varepsilon$이고 모든 $i \ge 0$에서 $xy^iz \in K$인 $x, y, z \in \Sigma^*$가 있다.
6. (무한히 많은 정규언어의 합집합) $\Sigma$ 위의 정규언어들의 집합 $\mathcal{L}$ 가운데 $\bigcup \mathcal{L}$이 정규언어가 아닌 것이 있다. $\mathcal{L} = \{\{a^n b^n\} : n \ge 0\}$이 그렇다.
:::

:::english
Regular languages are as in "deterministic finite automaton"; words, $|w|_a$ and $a^n$ are as in "languages and operations on languages". $\operatorname{rev}(w)$ is the reversal of $w$ as in "reversal and homomorphisms of regular languages". Let $\Sigma$ be an alphabet and let $a, b \in \Sigma$ with $a \ne b$.

1. (Languages that must match counts) Let $M$ be a language over $\Sigma$ with $a^n b^n \in M$ for all $n \ge 0$ and $a^m b^n \notin M$ for all $m, n \ge 0$ with $m \ne n$. Then $M$ is not regular.
2. The following two languages are not regular.
   - (i) $\{a^n b^n : n \ge 0\}$
   - (ii) $\{w \in \Sigma^* : |w|_a = |w|_b\}$
3. (Square lengths) $\{a^{n^2} : n \ge 0\}$ is not regular.
4. (Palindromes) A word $w$ with $\operatorname{rev}(w) = w$ is called a **palindrome**. The language of all palindromes over $\Sigma$ is not regular.
5. (The pumping condition is not sufficient) Let $a$, $b$, $c$ be distinct letters and $\Sigma = \{a, b, c\}$. The language
   $$
   \begin{aligned}
   K = {}&\{a b^n c^n : n \ge 0\} \\
   &\cup \{a^i b^j c^k : i, j, k \ge 0, \\
   &\qquad i \ne 1\}
   \end{aligned}
   $$
   is not regular. However, for every $w \in K$ with $|w| \ge 2$ there are $x, y, z \in \Sigma^*$ with $w = xyz$, $|xy| \le 2$, $y \ne \varepsilon$ and $xy^iz \in K$ for all $i \ge 0$.
6. (Unions of infinitely many regular languages) There is a set $\mathcal{L}$ of regular languages over $\Sigma$ whose union $\bigcup \mathcal{L}$ is not regular. One example is $\mathcal{L} = \{\{a^n b^n\} : n \ge 0\}$.
:::

## 직관

$a$를 여러 번 듣고 나서 $b$를 같은 횟수만큼 들었는지 답하려면, $a$를 몇 번 들었는지 기억해야 합니다. 상태가 $p$개뿐이면 $a$를 $p$번 듣는 동안 어딘가에서 같은 상태로 돌아옵니다. 그때부터 오토마톤은 $a$를 몇 번 더 들었는지 덜 들었는지 구별하지 못하고, 개수가 맞는 단어와 맞지 않는 단어에 같은 답을 합니다. (1)은 이 생각을 그대로 적은 것이고, $a^m b^n$ 꼴의 단어에서만 개수를 맞추면 되므로 여러 언어에 한꺼번에 쓸 수 있습니다.

(3)은 단어의 길이만 봅니다. 펌핑 보조정리는 길이가 일정한 간격으로 늘어나는 단어들을 언어에 넣어 주는데, 제곱수 사이의 간격은 점점 벌어집니다. (5)는 펌핑 보조정리를 거꾸로 쓸 수 없다는 경고입니다. 언어 $K$는 첫머리의 $a$를 되풀이하면 $i \ne 1$이라는 너그러운 쪽으로 빠져나가도록 만들었습니다.

## 증명

:::idea
(1)–(4)는 펌핑 보조정리의 (2)를 쓴다. 단어의 처음 $p$글자를 모두 $a$로 해 두면 되풀이되는 조각 $y$는 $a$만으로 되어 있다. (5)는 교집합과 왼쪽 몫으로 (2)(i)에 돌아간다.
:::

:::hint
(1)에서는 $w = a^p b^p$를, (4)에서는 가운데에 $b$가 하나 있는 회문을 내 봅시다.
:::

:::hint
(3)에서는 $p^2 + |y|$가 $p^2$과 $(p + 1)^2$ 사이에 있는지 봅시다.
:::

:::hint
(5)에서는 $K$의 단어 가운데 $a$로 시작하고 그 뒤에 $a$가 더 없는 것만 남겨 봅시다.
:::

:::proof
[[pumping-lemma-for-regular-languages|정규언어의 펌핑 보조정리]]를 "펌핑"으로 줄여 부른다. 정수 $p \ge 1$과 $a^p$로 시작하는 단어 $w$에서 $w = xyz$, $|xy| \le p$, $y \ne \varepsilon$이면, $xy$는 $w$의 앞부분이고 길이가 $p$ 이하이므로 $xy$의 글자는 모두 $a$이다. 곧 $y = a^k$이고 $1 \le k \le p$이다. 이것을 (가)라 하자.

**(1)** $p \ge 1$이라 하고 $w = a^p b^p$로 두면 $w \in M$이고 $|w| \ge p$이다. $w = xyz$, $|xy| \le p$, $y \ne \varepsilon$이면 (가)에 의해 $y = a^k$, $k \ge 1$이고 $xy^0z = xz = a^{p-k} b^p$이다. $p - k \ne p$이므로 $xy^0z \notin M$이다. 펌핑의 (2)에 의해 $M$은 정규언어가 아니다.

**(2)** (i)의 언어가 $a^m b^n$을 원소로 가지면 $a^m b^n = a^l b^l$인 $l$이 있고, $a$와 $b$가 나오는 횟수를 세면 $m = l = n$이다. (ii)에서는 $|a^m b^n|_a = m$, $|a^m b^n|_b = n$이므로 $a^m b^n$이 언어의 원소인 것은 정확히 $m = n$일 때이다. 두 언어 모두 (1)의 조건을 만족한다.

**(3)** $p \ge 1$이라 하고 $w = a^{p^2}$으로 두면 $|w| = p^2 \ge p$이다. $w = xyz$, $|xy| \le p$, $y \ne \varepsilon$이면 $1 \le |y| \le p$이고 $xy^2z$의 길이는 $p^2 + |y|$이다. 그런데
$$
\begin{aligned}
p^2 &< p^2 + |y| \le p^2 + p \\
&< (p + 1)^2
\end{aligned}
$$
이다. 정수 $m \ge 0$은 $m \le p$이거나 $m \ge p + 1$이고([[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)), 앞의 경우 $m^2 \le p^2$, 뒤의 경우 $m^2 \ge (p + 1)^2$이다. 그러므로 $p^2 + |y|$는 $m^2$ 꼴이 아니고 $xy^2z$는 언어 밖이다. 펌핑의 (2)를 쓴다.

**(4)** $p \ge 1$이라 하고 $w = a^p b a^p$로 두면 $w$는 회문이고 $|w| \ge p$이다. $w = xyz$, $|xy| \le p$, $y \ne \varepsilon$이면 (가)에 의해 $xy^0z = a^{p-k} b a^p$이고 $k \ge 1$이다. 뒤집기와 준동형의 (1)에 의해 이 단어를 뒤집은 것은 $a^p b a^{p-k}$이다. $b$가 앞의 단어에서는 $p - k + 1$번째에, 뒤의 단어에서는 $p + 1$번째에 있으므로 두 단어는 다르다. 곧 $xy^0z$는 회문이 아니다. 펌핑의 (2)를 쓴다.

**(5)** 먼저 되풀이할 조각을 찾는다. $w \in K$이고 $|w| \ge 2$라 하자. $w = a^i b^j c^k$로 쓰면 $i \ne 1$이거나, $i = 1$이고 $j = k$이다. 어느 경우에나 $x = \varepsilon$으로 둔다.

- $i = 0$이면 $y$를 $w$의 첫 글자로 한다. $y$는 $b$이거나, $j = 0$이고 $c$이다. $y$를 되풀이하거나 지운 단어는 $b^{j'} c^{k'}$ 꼴이고 $a$가 나오지 않으므로 $K$의 원소이다.
- $i = 1$이면 $y = a$로 한다. $xy^tz = a^t b^j c^j$이고, $t = 1$이면 $w$ 자신, $t \ne 1$이면 둘째 집합의 원소이다.
- $i = 2$이면 $y = aa$로 한다. $xy^tz = a^{2t} b^j c^k$이고 $2t \ne 1$이므로 $K$의 원소이다.
- $i \ge 3$이면 $y = a$로 한다. $xy^tz = a^{i - 1 + t} b^j c^k$이고 $i - 1 + t \ge 2$이므로 $K$의 원소이다.

모든 경우에 $1 \le |xy| \le 2$이다.

이제 $K$가 정규언어라 하자. [[finite-languages-are-regular|유한 언어는 정규언어이다]]의 (1)과 [[concatenation-and-star-of-regular-languages|정규언어의 이어 붙이기와 별]]의 (3)에 의해 $B = \{a\}\{b\}^{\star}\{c\}^{\star} = \{a b^j c^k : j, k \ge 0\}$은 정규언어이다. [[boolean-operations-on-regular-languages|정규언어의 여집합과 교집합]]의 (3)에 의해 $K \cap B$도 정규언어이다. $B$의 단어에는 $a$가 한 번 나오므로 $K \cap B = \{a b^n c^n : n \ge 0\}$이다. [[left-quotient-of-a-language|왼쪽 몫 언어]]의 (5)에 의해
$$
a^{-1}(K \cap B) = \{b^n c^n : n \ge 0\}
$$
도 정규언어이다. 이것은 (2)(i)을 글자 $b$, $c$에 쓴 것에 어긋난다.

**(6)** 원소가 하나인 언어는 유한 언어이므로 정규언어이다. $\{\{a^n b^n\} : n \ge 0\}$의 합집합은 $\{a^n b^n : n \ge 0\}$이고 (2)(i)에 의해 정규언어가 아니다.
:::

## 예시와 반례

:::example[이미 아는 언어로 돌아가기]
$\{a, b\}$ 위에서 $E = \{a^m b^n : m \ne n\}$은 정규언어일까요? 이 언어에 펌핑 보조정리를 바로 쓰려면 단어를 꽤 교묘하게 골라야 합니다. 대신 $\{a\}^{\star}\{b\}^{\star}$는 정규언어이고
$$
\{a\}^{\star}\{b\}^{\star} - E = \{a^n b^n : n \ge 0\}
$$
이라는 것을 봅니다. $E$가 정규언어이면 차집합도 정규언어인데, 오른쪽은 (2)(i)에 의해 정규언어가 아닙니다. 따라서 $E$는 정규언어가 아닙니다. 정규언어가 여러 연산에 닫혀 있다는 정리는 이렇게 거꾸로도 쓰입니다.
:::

:::counterexample[개수를 세는 것처럼 보이지만 정규언어인 것]
$\{a, b\}$ 위에서 부분단어 $ab$가 나오는 자리의 수와 $ba$가 나오는 자리의 수가 같은 단어 전체를 생각합시다. (2)(ii)와 닮았지만 이 언어는 정규언어입니다. $ab$는 $a$에서 $b$로 바뀌는 자리이고 $ba$는 $b$에서 $a$로 바뀌는 자리이므로 둘은 번갈아 나옵니다. 그래서 두 수가 같은 것은 정확히 단어가 비어 있거나 첫 글자와 끝 글자가 같을 때입니다. 첫 글자와 지금 글자만 기억하면 됩니다. $abba$에서는 한 번씩이고 $abab$에서는 $2$번과 $1$번입니다.
:::

:::counterexample[정규언어가 아닌 언어에 포함된 정규언어]
$\{ab, aabb\}$는 유한 언어이므로 정규언어이지만 정규언어가 아닌 $\{a^n b^n : n \ge 0\}$의 부분집합입니다. 거꾸로 $\{a^n b^n : n \ge 0\}$은 정규언어 $\{a, b\}^*$의 부분집합입니다. 정규언어인지 아닌지는 언어가 얼마나 큰지로 정해지지 않습니다.
:::

## 확인 질문

:::check[a 가 b 보다 적지 않게 나오는 aᵐbⁿ 전체의 언어는 정규언어일까요?]
아닙니다. $m \ge n$인 $a^m b^n$ 전체에서 $w = a^p b^p$를 내면 되풀이되는 조각은 $a^k$, $k \ge 1$입니다. 이번에는 조각을 늘려서는 언어 밖으로 나갈 수 없고, 지워서 $a^{p-k} b^p$를 만들어야 합니다. $i = 0$도 쓸 수 있다는 것이 중요합니다.
:::

:::check[정규언어가 아닌 언어의 여집합은 정규언어일 수 있을까요?]
없습니다. $\Sigma^* - L$이 정규언어이면 그 여집합인 $L$도 정규언어입니다.
:::
