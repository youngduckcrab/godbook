---
title: 괄호열을 만드는 두 규칙
title_en: Two Sets of Rules for Parenthesis Strings
aliases: [짝이 맞는 괄호열, 괄호열의 재귀적 정의, 괄호열의 유일한 분해, balanced parentheses, properly matched parentheses, recursive definition of balanced strings]
kind: theorem
field: logic-foundations
msc: ["68R15", "03E20"]
level: undergrad
summary: 괄호 한 쌍으로 된 기호열 가운데 여는 괄호와 닫는 괄호의 개수가 같고 어느 앞부분에서도 닫는 괄호가 더 많지 않은 것 전체를 두 가지 재귀적 정의로 얻는다. 하나는 빈 기호열에서 (u)v 를 만드는 연산 하나, 다른 하나는 (u) 와 uv 를 만드는 연산 둘이다. 두 정의는 같은 집합을 주지만 앞의 것만 유일하게 읽힌다.
requires: [structural-induction, closure-under-operations, recursion-on-uniquely-readable-closure, string-of-symbols, strong-induction, well-ordering-principle, prime-number]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "4장 Greedy Algorithms, Exercises, 22번, p.184; 3장 Dynamic Programming, Exercises, 42번, p.148–149"
    checked: original
    note: "출처는 괄호열이 빈 기호열이거나, (x)(x 는 그런 괄호열)이거나, xy(x, y 는 그런 괄호열)일 때 balanced 라고 정의한다. 이 항목의 K₂ 가 이 정의이다. 문제는 주어진 괄호열이 그런 것인지 판정하는 알고리즘을 묻는다. 3장의 연습문제 42번은 괄호가 두 종류인 같은 꼴의 정의이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.2절 Exercises 7번, p.16; 3.5절 Catalan Numbers, Exercises 3번, p.69"
    checked: original
    note: "1.2절의 7번은 짝을 맞출 수 있는 괄호열이 정확히 여는 괄호와 닫는 괄호의 수가 같고 모든 앞부분에서 여는 괄호가 닫는 괄호 이상인 것이라고 적는다. 이 항목의 D 의 조건이다. 3.5절의 3번은 개수의 점화식을 묻고, 길이가 2n 인 그런 괄호열이 (s₁)s₂ 꼴로 한 가지로만 쓰인다는 보조정리를 증명하라고 힌트를 준다. 이 항목의 (1)의 일부와 (2)가 그 보조정리이다. 예시 '처음으로 높이가 0이 되는 자리에서 자르기'는 출처의 분해 예 (())() 와 같은 발상이고, 예시 '길이가 6 이하인 것'의 셈은 3번의 점화식을 작은 길이에서 쓴 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
기호열, 길이, $\langle a \rangle$, 빈 기호열 $\varepsilon$, 앞부분, 나오는 횟수와 $uv = u \frown v$는 [[string-of-symbols|기호열]]의 것이다. 연산에 대한 닫힘은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 것이고, "유일하게 읽힌다"는 [[recursion-on-uniquely-readable-closure|유일하게 읽히는 닫힘 위의 재귀 정리]]의 것이다.

서로 다른 두 기호 $\texttt{(}$와 $\texttt{)}$로 된 알파벳 $\Sigma = \{\texttt{(}, \texttt{)}\}$를 생각한다. $u \in \Sigma^*$에 대하여 $\langle \texttt{(} \rangle \frown u \frown \langle \texttt{)} \rangle$를 $\texttt{(}u\texttt{)}$로 쓴다. $w \in \Sigma^*$에 $\texttt{(}$가 나오는 횟수에서 $\texttt{)}$가 나오는 횟수를 뺀 정수를 $h(w)$로 쓴다. $\Sigma^*$의 세 부분집합을 다음과 같이 정한다.

- $K_1$은 $\{\varepsilon\}$에서 시작해 두 자리 연산 하나 $\langle u, v \rangle$에서 $\texttt{(}u\texttt{)}v$를 만드는 연산에 대해 닫은 것이다.
- $K_2$는 $\{\varepsilon\}$에서 시작해 두 연산, 곧 $\langle u \rangle$에서 $\texttt{(}u\texttt{)}$를 만드는 연산과 $\langle u, v \rangle$에서 $uv$를 만드는 연산에 대해 닫은 것이다.
- $D$는 $h(w) = 0$이고 $w$의 모든 앞부분 $p$에서 $h(p) \ge 0$인 $w \in \Sigma^*$ 전체이다.

1. (같은 집합) $K_1 = K_2 = D$이다.
2. (유일한 읽기) $K_1$은 $\{\varepsilon\}$과 그 연산에 대해 유일하게 읽힌다. 곧 $\varepsilon$이 아닌 $w \in D$마다 $w = \texttt{(}u\texttt{)}v$인 $u, v \in D$의 쌍이 정확히 하나 있다. 이때 $\texttt{(}u\texttt{)}$는 $w$의 앞부분 $p$ 가운데 $p \ne \varepsilon$이고 $h(p) = 0$인 가장 짧은 것이다.
3. (유일하게 읽히지 않는다) $K_2$는 $\{\varepsilon\}$과 그 두 연산에 대해 유일하게 읽히지 않는다.
:::

:::english
Strings, length, $\langle a \rangle$, the empty string $\varepsilon$, prefixes, the number of occurrences and $uv = u \frown v$ are as in "string of symbols". Closure under operations is as in (7) of "closure under rules", and "uniquely readable" is as in the recursion theorem on a uniquely readable closure.

Consider the alphabet $\Sigma = \{\texttt{(}, \texttt{)}\}$ consisting of two distinct symbols $\texttt{(}$ and $\texttt{)}$. For $u \in \Sigma^*$ write $\texttt{(}u\texttt{)}$ for $\langle \texttt{(} \rangle \frown u \frown \langle \texttt{)} \rangle$. For $w \in \Sigma^*$ write $h(w)$ for the integer obtained by subtracting the number of occurrences of $\texttt{)}$ in $w$ from that of $\texttt{(}$. Define three subsets of $\Sigma^*$ as follows.

- $K_1$ is the closure of $\{\varepsilon\}$ under the single two-place operation producing $\texttt{(}u\texttt{)}v$ from $\langle u, v \rangle$.
- $K_2$ is the closure of $\{\varepsilon\}$ under two operations: the one producing $\texttt{(}u\texttt{)}$ from $\langle u \rangle$ and the one producing $uv$ from $\langle u, v \rangle$.
- $D$ is the set of all $w \in \Sigma^*$ with $h(w) = 0$ and $h(p) \ge 0$ for every prefix $p$ of $w$.

1. (The same set) $K_1 = K_2 = D$.
2. (Unique readability) $K_1$ is uniquely readable with respect to $\{\varepsilon\}$ and its operation. That is, for every $w \in D$ other than $\varepsilon$ there is exactly one pair $u, v \in D$ with $w = \texttt{(}u\texttt{)}v$. Here $\texttt{(}u\texttt{)}$ is the shortest among the prefixes $p$ of $w$ with $p \ne \varepsilon$ and $h(p) = 0$.
3. (Failure of unique readability) $K_2$ is not uniquely readable with respect to $\{\varepsilon\}$ and its two operations.
:::

## 직관

$\texttt{(()())()}$는 괄호의 짝이 맞고, $\texttt{())(}$는 맞지 않습니다. "짝이 맞는다"를 어떻게 정의할까요? 세 가지 방법이 떠오릅니다.

첫째는 **만드는 법**으로 정하는 것입니다. 짝이 맞는 것을 괄호로 감싸도 되고, 짝이 맞는 것 둘을 나란히 놓아도 됩니다. 이것이 $K_2$입니다. 둘째도 만드는 법이지만 더 아껴서, 감싸기와 나란히 놓기를 한 번에 하는 연산 $\texttt{(}u\texttt{)}v$ 하나만 씁니다. 이것이 $K_1$입니다. 셋째는 **검사하는 법**으로 정하는 것입니다. 왼쪽부터 읽으며 여는 괄호에서 한 칸 오르고 닫는 괄호에서 한 칸 내려올 때, 땅($0$) 아래로 내려가지 않고 마지막에 땅에서 끝나면 됩니다. 이것이 $D$입니다.

(1)은 세 방법이 같은 집합을 준다는 것입니다. 만든 것이 검사를 통과한다는 쪽은 [[structural-induction|구조적 귀납법]]이 바로 줍니다. 거꾸로 검사를 통과한 것을 실제로 만들 수 있다는 쪽은 따로 보여야 하고, 처음으로 땅에 닿는 자리에서 자르는 것이 그 방법입니다.

같은 집합이라도 만드는 법에 따라 쓸모가 다릅니다. 성질을 증명할 때는 어느 쪽을 써도 됩니다. 그러나 함수를 재귀로 정의할 때는 만드는 방법이 하나뿐인 $K_1$을 써야 안전합니다. $K_2$에서는 $\texttt{()()()}$를 $\texttt{()}$와 $\texttt{()()}$로도, $\texttt{()()}$와 $\texttt{()}$로도 나눌 수 있습니다.

오토마타 이론에서는 두 괄호를 글자 $a$, $b$로 바꾼 같은 집합을 문법으로 다룹니다([[balanced-words-and-equal-counts|올바른 괄호열과 두 글자의 개수가 같은 단어]]). 길이가 $2m$인 것의 개수는 카탈란 수입니다([[counting-balanced-words|올바른 괄호열의 개수]]).

## 증명

:::idea
$K_1 \subseteq K_2 \subseteq D \subseteq K_1$의 순서로 한 바퀴 돈다. 앞의 둘은 닫혀 있다는 것만 확인하면 되고, 마지막은 길이에 대한 강한 귀납법으로, $h$가 처음 $0$이 되는 자리에서 잘라 더 짧은 둘로 나눈다.
:::

:::hint
$K_2$의 두 연산을 이어서 쓰면 $K_1$의 연산이 된다. 그래서 $K_2$는 $K_1$의 연산에 대해 닫혀 있다.
:::

:::hint
$w \in D$의 앞부분 가운데 빈 기호열이 아니고 $h$가 $0$인 가장 짧은 것을 잡는다. 그보다 짧고 빈 기호열이 아닌 앞부분에서는 $h$가 $1$ 이상이다.
:::

:::proof
기호열의 번호는 [[string-of-symbols|기호열]]의 것이고 닫힘의 번호는 [[closure-under-operations|닫힘]]의 것이다. 나오는 횟수는 기호열의 (8)에 의해 이어 붙이면 더해지므로 $h(ww') = h(w) + h(w')$이고, $h(\varepsilon) = 0$, $h(\langle \texttt{(} \rangle) = 1$, $h(\langle \texttt{)} \rangle) = -1$이다.

먼저 $u \in D$일 때 $\texttt{(}u\texttt{)}$의 앞부분을 살펴 둔다. 기호열의 (5)의 (iv)에 의해 $\texttt{(}u\texttt{)}$의 앞부분은 $\varepsilon$이거나, $u$의 앞부분 $p$로 $\langle \texttt{(} \rangle \frown p$이거나, $\texttt{(}u\texttt{)}$ 전체이다($\langle \texttt{(} \rangle \frown u \frown p'$에서 $p'$은 $\langle \texttt{)} \rangle$의 앞부분이므로 $\varepsilon$이거나 전체이다). 이때
$$
\begin{gathered}
h(\langle \texttt{(} \rangle \frown p) = 1 + h(p) \ge 1, \\
h(\texttt{(}u\texttt{)}) = 1 + 0 - 1 = 0
\end{gathered}
$$
이다. 이것을 (가)라 부르자.

**(1)** *$K_1 \subseteq K_2$.* $\varepsilon \in K_2$이고, $u, v \in K_2$이면 $\texttt{(}u\texttt{)} \in K_2$이고 그래서 $\texttt{(}u\texttt{)}v \in K_2$이다. 곧 $K_2$는 $\{\varepsilon\}$을 포함하고 $K_1$의 연산에 대해 닫혀 있으므로 닫힘의 (3)에 의해 $K_1 \subseteq K_2$이다.

*$K_2 \subseteq D$.* $w \in K_2$에 대하여 "$w \in D$이다"를 [[structural-induction|구조적 귀납법]]으로 보인다. 기저 단계: $\varepsilon$의 앞부분은 $\varepsilon$뿐이고 $h(\varepsilon) = 0$이므로 $\varepsilon \in D$이다. 재귀 단계는 둘이다.
- $u \in D$이면 (가)에 의해 $\texttt{(}u\texttt{)}$의 $h$는 $0$이고 그 앞부분의 $h$는 모두 $0$ 이상이므로 $\texttt{(}u\texttt{)} \in D$이다.
- $u, v \in D$이면 $h(uv) = 0 + 0 = 0$이다. $p$가 $uv$의 앞부분이면 기호열의 (5)의 (iv)에 의해 $p$는 $u$의 앞부분이거나 $v$의 앞부분 $p'$으로 $p = up'$이다. 앞의 경우 $h(p) \ge 0$이고, 뒤의 경우 $h(p) = 0 + h(p') \ge 0$이다. 따라서 $uv \in D$이다.

*$D \subseteq K_1$.* $0$ 이상인 정수 $n$에 대하여 $S_n$을 "길이가 $n$인 $D$의 원소는 모두 $K_1$의 원소이다"로 두고 $n = 0$에서 시작하는 [[strong-induction|강한 귀납법]]을 쓴다. 길이가 $0$인 기호열은 $\varepsilon$뿐이고 $\varepsilon \in K_1$이므로 $S_0$은 참이다. $n \ge 1$이고 $S_0, \dots, S_{n-1}$이 참이라 하고, $w \in D$의 길이가 $n$이라 하자. $1 \le j \le n$에서 $w$의 처음 $j$개 기호로 된 앞부분을 $w|_j$로 쓴다.

$h(w|_n) = h(w) = 0$이므로 $h(w|_j) = 0$이고 $1 \le j \le n$인 $j$가 있다. [[well-ordering-principle|정렬 원리]]에 의해 그런 $j$ 가운데 가장 작은 것을 $k$라 하자. $1 \le j < k$이면 $w \in D$이므로 $h(w|_j) \ge 0$이고 $k$가 가장 작으므로 $h(w|_j) \ne 0$이다. 따라서 [[prime-number]]의 (Z1)에 의해
$$
h(w|_j) \ge 1 \qquad (1 \le j < k)
$$
이다. 이것을 (나)라 부르자.

$w$의 첫 기호는 $\texttt{(}$이다. $\texttt{)}$이면 $h(w|_1) = -1 < 0$이 되어 $w \in D$에 어긋나기 때문이다. 그러면 $h(w|_1) = 1 \ne 0$이므로 $k \ge 2$이다. $w$의 $k$번째 기호 $a$는 $\texttt{)}$이다. $w|_k = w|_{k-1} \frown \langle a \rangle$에서 $h(\langle a \rangle) = 0 - h(w|_{k-1}) \le -1$이기 때문이다($1 \le k - 1 < k$이므로 (나)를 쓴다). 그래서 $w|_{k-1}$에서 첫 기호를 뺀 나머지를 $u$라 하면 $w|_k = \texttt{(}u\texttt{)}$이고, $w|_k$를 뺀 나머지를 $v$라 하면
$$
w = \texttt{(}u\texttt{)}v
$$
이다.

$u \in D$이다. $0 = h(w|_k) = 1 + h(u) - 1$에서 $h(u) = 0$이다. $p$가 $u$의 앞부분이고 길이가 $j$이면 $\langle \texttt{(} \rangle \frown p = w|_{j+1}$이고 $1 \le j + 1 \le k - 1$이므로 (나)에 의해 $1 + h(p) \ge 1$, 곧 $h(p) \ge 0$이다.

$v \in D$이다. $h(v) = h(w) - h(w|_k) = 0$이다. $p$가 $v$의 앞부분이면 $w|_k \frown p$는 $w$의 앞부분이므로 $h(p) = h(w|_k \frown p) \ge 0$이다.

$u$와 $v$의 길이의 합은 $n - 2$이므로 두 길이는 모두 $n - 1$ 이하이다. 귀납 가정에 의해 $u, v \in K_1$이고, $K_1$은 그 연산에 대해 닫혀 있으므로 $w = \texttt{(}u\texttt{)}v \in K_1$이다. 강한 귀납법에 의해 모든 $S_n$이 참이므로 $D \subseteq K_1$이다.

세 포함 관계를 이으면 $K_1 = K_2 = D$이다.

**(2)** 먼저 $u, v \in D$이고 $w = \texttt{(}u\texttt{)}v$이면 $\texttt{(}u\texttt{)}$가 $w$의 앞부분 $p$ 가운데 $p \ne \varepsilon$이고 $h(p) = 0$인 가장 짧은 것임을 보인다. (가)에 의해 $h(\texttt{(}u\texttt{)}) = 0$이다. $p \ne \varepsilon$이 $w$의 앞부분이고 $\texttt{(}u\texttt{)}$보다 짧으면, 기호열의 (5)의 (iii)과 (i)에 의해 $p$는 $\texttt{(}u\texttt{)}$의 진앞부분이므로 (가)에 의해 $h(p) \ge 1$이다.

이제 유일하게 읽힌다는 것의 두 조건을 확인한다. (1)에 의해 $K_1$의 원소는 $D$의 원소이다.
- (a) $\texttt{(}u\texttt{)}v$는 길이가 $2$ 이상이므로 $\varepsilon$이 아니다.
- (b) $u, v, u', v' \in D$이고 $\texttt{(}u\texttt{)}v = \texttt{(}u'\texttt{)}v'$이라 하자. $\texttt{(}u\texttt{)}$와 $\texttt{(}u'\texttt{)}$는 둘 다 이 기호열의 앞부분 가운데 위의 뜻으로 가장 짧은 것이므로 길이가 같고, 같은 기호열의 길이가 같은 앞부분은 같으므로(기호열의 (5)의 (i)) $\texttt{(}u\texttt{)} = \texttt{(}u'\texttt{)}$이다. 소거(기호열의 (3)의 (iv))에 의해 $u = u'$이고 $v = v'$이다.

$\varepsilon$이 아닌 $w \in D = K_1$은 닫힘의 (5)와 (7)에 의해 $u, v \in K_1 = D$로 $\texttt{(}u\texttt{)}v$ 꼴이고, (b)에 의해 그런 쌍은 하나뿐이다.

**(3)** $\varepsilon \in K_2$이고 $uv$를 만드는 연산을 $\langle \varepsilon, \varepsilon \rangle$에 적용하면 $\varepsilon\varepsilon = \varepsilon$이다. 연산의 값이 출발점 $\{\varepsilon\}$의 원소이므로 조건 (a)가 성립하지 않는다.
:::

## 예시와 반례

:::example[처음으로 높이가 0이 되는 자리에서 자르기]
$w = \texttt{(()())()}$에서 앞부분의 $h$는 다음과 같습니다.

| 자리 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 기호 | $\texttt{(}$ | $\texttt{(}$ | $\texttt{)}$ | $\texttt{(}$ | $\texttt{)}$ | $\texttt{)}$ | $\texttt{(}$ | $\texttt{)}$ |
| $h$ | 1 | 2 | 1 | 2 | 1 | 0 | 1 | 0 |

음수가 없고 마지막이 $0$이므로 $w \in D$입니다. 처음으로 $0$이 되는 자리는 $6$이므로 $\texttt{(}u\texttt{)} = \texttt{(()())}$, 곧 $u = \texttt{()()}$이고 $v = \texttt{()}$입니다.

같은 일을 되풀이하면 $w$를 $K_1$의 연산으로 만드는 순서가 나옵니다. $\texttt{()} = \texttt{(}\varepsilon\texttt{)}\varepsilon$, $\texttt{()()} = \texttt{(}\varepsilon\texttt{)}\,\texttt{()}$, 그리고 $w = \texttt{(}\,\texttt{()()}\,\texttt{)}\,\texttt{()}$입니다. $h$가 다시 $0$이 되는 자리 $8$에서 자르면 $w = \texttt{(}u\texttt{)}$에서 $u = \texttt{()())(}$가 되는데, 처음 다섯 기호 뒤에서 $h = -1$이므로 이 $u$는 $D$의 원소가 아닙니다.
:::

:::example[길이가 6 이하인 것]
$D$의 원소는 여는 괄호와 닫는 괄호의 수가 같으므로 길이가 짝수입니다. 길이 $0$인 것은 $\varepsilon$, 길이 $2$인 것은 $\texttt{()}$ 하나씩이고, 길이 $4$인 것은 $\texttt{(())}$, $\texttt{()()}$ 둘입니다. 길이 $6$인 것은 (2)에 따라 $\texttt{(}u\texttt{)}v$에서 $u$와 $v$의 길이의 합이 $4$인 쌍마다 하나씩 나옵니다.

- $u$의 길이가 $0$이면 $v$가 둘: $\texttt{()(())}$, $\texttt{()()()}$
- $u$의 길이가 $2$이면 $v$도 하나: $\texttt{(())()}$
- $u$의 길이가 $4$이면 $u$가 둘: $\texttt{((()))}$, $\texttt{(()())}$

모두 다섯입니다. (1)이 빠뜨린 것이 없다는 것을, (2)가 겹쳐 센 것이 없다는 것을 보장합니다.
:::

:::counterexample[개수만 맞는 기호열]
$\texttt{)(}$는 여는 괄호와 닫는 괄호가 하나씩이므로 $h = 0$이지만, 첫 기호까지의 앞부분에서 $h = -1$이므로 $D$의 원소가 아닙니다. 따라서 (1)에 의해 $K_2$의 두 연산을 아무리 거듭해도 얻을 수 없습니다. $D$의 정의에서 앞부분의 조건을 빼면 (1)은 거짓이 됩니다.
:::

:::counterexample[두 가지로 나뉘는 괄호열]
$K_2$에서 조건 (a)만 깨지는 것은 아닙니다. 빈 기호열을 쓰지 않아도 $\texttt{()()()}$는 $\texttt{()}$와 $\texttt{()()}$를 나란히 놓은 것이면서 $\texttt{()()}$와 $\texttt{()}$를 나란히 놓은 것이므로 조건 (b)도 깨집니다. 그래서 $K_2$의 두 연산을 따라 함수를 정하려 하면 조심해야 합니다. $c(\varepsilon) = 0$, $c(\texttt{(}u\texttt{)}) = c(u)$, $c(uv) = c(u) + 1$인 함수 $c : K_2 \to \mathbb{Z}$는 없습니다. 그런 함수가 있다면 $c(\texttt{()}) = 0$이고 $c(\texttt{()()}) = 1$인데, 앞의 나눔으로는 $c(\texttt{()()()}) = 0 + 1 = 1$이고 뒤의 나눔으로는 $1 + 1 = 2$이기 때문입니다.
:::

## 확인 질문

:::check[괄호가 가장 깊이 겹친 수를 $K_1$ 위의 재귀로 정의할 수 있을까요? $\texttt{(()())()}$에서 값은 얼마일까요?]
(2)에 의해 $K_1$은 유일하게 읽히므로 [[recursion-on-uniquely-readable-closure|재귀 정리]]를 쓸 수 있습니다. $m(\varepsilon) = 0$이고, $m(\texttt{(}u\texttt{)}v)$는 $m(u) + 1$과 $m(v)$ 가운데 작지 않은 쪽이라고 정하면 됩니다. $m(\texttt{()})$는 $0 + 1$과 $0$에서 $1$, $m(\texttt{()()})$는 $1$과 $1$에서 $1$이고, $m(\texttt{(()())()})$는 $1 + 1 = 2$와 $1$에서 $2$입니다.
:::

:::check[$\texttt{()}$에서 시작하고 $K_2$와 같은 두 연산을 쓰면 무엇이 달라질까요? 유일하게 읽힐까요?]
빈 기호열이 빠집니다. $\texttt{()}$의 길이는 $2$이고 두 연산은 길이를 줄이지 않으므로 얻는 것은 모두 길이가 $2$ 이상입니다. 또 $D$의 $\varepsilon$이 아닌 원소는 모두 얻습니다. $\texttt{(}u\texttt{)}v$에서 $u = \varepsilon$이면 $\texttt{(}u\texttt{)}$는 출발점이고 $v = \varepsilon$이면 나란히 놓지 않으면 되기 때문입니다(길이에 대한 강한 귀납법). 그래도 유일하게 읽히지는 않습니다. $\texttt{()()()}$를 나누는 두 방법이 그대로 남아 있습니다.
:::
