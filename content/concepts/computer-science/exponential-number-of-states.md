---
title: 비결정성이 줄이는 상태의 수
title_en: Nondeterminism Can Save Exponentially Many States
aliases: [끝에서 k 번째 글자, 결정적 오토마톤의 상태가 지수만큼 필요한 예, k-th letter from the end, exponential blow-up of the subset construction, succinctness of nondeterministic automata]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 끝에서 k 번째 글자가 a 인 단어 전체의 언어는 상태가 k + 1 개인 비결정적 유한 오토마톤으로 알아볼 수 있지만, 결정적 유한 오토마톤으로 알아보려면 상태가 적어도 2 의 k 제곱 개 있어야 하고 그만큼이면 충분하다.
requires: [myhill-nerode-theorem, nerode-equivalence, nondeterministic-finite-automaton, deterministic-finite-automaton, subset-construction, reversal-and-homomorphisms-of-regular-languages, formal-language, string-of-symbols]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "2절, pp.4–5 (끝에서 셋째 글자를 보는 비결정적 오토마톤); 3절, p.9, Exercise 16; p.10, Exercise 17"
    checked: original
    note: "Exercise 16 이 이런 언어를 찾으라고 하고, 끝에서 셋째 글자를 보는 기계를 실마리로 준다. 확인 질문 'L_k 의 단어를 모두 뒤집은 언어는 상태가 몇 개인 결정적 오토마톤으로 알아볼 수 있을까요?'는 Exercise 17 과 같은 발상이다. 출처의 기계는 끝에서 셋째 글자가 b 인 단어를 받아들인다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "4.2.1절, p.34, 식 (4.4)"
    checked: original
    note: "같은 언어를 정규표현식으로 적고 상태가 지수만큼 늘어나는 예로 든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 끝의 경우와 무작위 오토마톤에서 진술을 다시 셈하고, 출처가 적지 않은 것에 관한 문장을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[deterministic-finite-automaton|결정적 유한 오토마톤]]과 [[nondeterministic-finite-automaton|비결정적 유한 오토마톤]]은 각 항목의 것이다. $\Sigma = \{a, b\}$이고 $a \ne b$라 하자. 정수 $k \ge 1$에 대하여, 길이가 $k$ 이상이고 끝에서 $k$번째 글자가 $a$인 단어 전체의 언어를 $L_k$라 하자. 곧
$$
\begin{aligned}
L_k = \{&uav : u, v \in \Sigma^*, \\
&|v| = k - 1\}
\end{aligned}
$$
이다.

1. (비결정적 오토마톤) $L_k$를 받아들이는 상태가 $k + 1$개인 비결정적 유한 오토마톤이 있다.
2. (결정적 오토마톤) $L_k$를 받아들이는 상태가 $2^k$개인 결정적 유한 오토마톤이 있다. 상태를 길이가 $k$인 단어 전체로, 처음 상태를 $b^k$로 하고, 상태 $ct$($c \in \Sigma$, $|t| = k - 1$)에서 글자 $d$를 읽으면 $td$로 가게 하며, $a$로 시작하는 단어를 끝 상태로 하면 된다.
3. (하한) $L_k$를 받아들이는 결정적 유한 오토마톤의 상태는 $2^k$개 이상이다.
:::

:::english
Deterministic and nondeterministic finite automata are as in the items of those names. Let $\Sigma = \{a, b\}$ with $a \ne b$. For an integer $k \ge 1$, let $L_k$ be the language of all words of length at least $k$ whose $k$-th letter from the end is $a$; that is,
$$
\begin{aligned}
L_k = \{&uav : u, v \in \Sigma^*, \\
&|v| = k - 1\}.
\end{aligned}
$$

1. (A nondeterministic automaton) There is a nondeterministic finite automaton with $k + 1$ states accepting $L_k$.
2. (A deterministic automaton) There is a deterministic finite automaton with $2^k$ states accepting $L_k$. Take all words of length $k$ as states and $b^k$ as the initial state, let the state $ct$ ($c \in \Sigma$, $|t| = k - 1$) go to $td$ on reading a letter $d$, and take the words beginning with $a$ as the accepting states.
3. (A lower bound) Every deterministic finite automaton accepting $L_k$ has at least $2^k$ states.
:::

## 직관

단어를 한 글자씩 듣다가 갑자기 "끝"이라는 말을 듣고, 끝에서 열째 글자가 $a$였는지 답해야 한다고 합시다. 언제 끝날지 모르므로 마지막 열 글자를 늘 외우고 있어야 합니다. 열 글자의 가짓수는 $2^{10}$입니다. 어느 한 글자라도 잊으면, 바로 그 글자가 끝에서 열째가 되는 순간에 끝났을 때 틀리게 됩니다. (3)의 증명은 이 말을 그대로 옮긴 것입니다.

비결정적 오토마톤은 외우지 않고 짐작합니다. $a$를 들을 때마다 "이것이 끝에서 열째일지 모른다"고 짐작해 보고, 짐작했으면 그 뒤로 아홉 글자를 세기만 합니다. 맞게 짐작하는 달림이 하나라도 있으면 받아들입니다. [[subset-construction|부분집합 구성]]은 상태가 $k + 1$개인 기계를 상태가 $2^{k+1}$개인 결정적 기계로 바꾸었습니다. 이 항목은 그런 지수적인 늘어남을 피할 수 없는 언어가 있다는 것을 보여 줍니다.

## 증명

:::idea
길이가 $k$인 서로 다른 두 단어는 어느 자리의 글자가 다르다. 그 자리가 끝에서 $k$번째가 되도록 뒤에 $b$를 붙이면 두 단어가 구별된다.
:::

:::hint
$i$번째 글자가 다르면 뒤에 $b$를 $i - 1$개 붙여 봅시다.
:::

:::proof
**(1)** 상태를 $0, 1, \dots, k$, 처음 상태를 $0$ 하나, 끝 상태를 $k$ 하나로 하고, 전이를 다음과 같이 둔다.

- 글자 $c \in \{a, b\}$마다 $(0, c, 0)$
- $(0, a, 1)$
- $1 \le i < k$인 $i$와 글자 $c \in \{a, b\}$마다 $(i, c, i + 1)$

$0$에서 $k$로의 달림은 $0$에 몇 번 머문 뒤 $a$를 읽으며 $1$로 옮기고, 그 뒤에는 글자마다 번호가 $1$씩 늘어난다. $1$에서 $k$까지 가는 데 글자를 정확히 $k - 1$개 읽는다. 따라서 $w$를 읽는 이런 달림이 있으면 $w = uav$이고 $|v| = k - 1$이다. 거꾸로 $w = uav$이고 $|v| = k - 1$이면 $u$를 읽는 동안 $0$에 머물고 그다음 $a$에서 $1$로 옮기는 달림이 $k$에서 끝난다.

**(2)** 길이가 $k$인 단어는 [[formal-language|언어와 언어의 연산]]의 (2)(ii)에 의해 $2^k$개이다. 단어 $w$에 $b^k w$의 끝부분 가운데 길이가 $k$인 것을 대응시키는 함수를 $s$라 하자. $s(\varepsilon) = b^k$이다. $s(w) = ct$, $|t| = k - 1$이면 $b^k wd$는 $ctd$로 끝나므로 $s(wd) = td$이다. 결정적 유한 오토마톤의 (5)에 의해 이 오토마톤은 $s(w)$가 $a$로 시작하는 단어 $w$를 받아들인다. $s(w)$의 첫 글자는 $b^k w$의 끝에서 $k$번째 글자이다. $|w| \ge k$이면 이것은 $w$의 끝에서 $k$번째 글자이므로 $w$가 받아들여지는 것은 정확히 $w \in L_k$일 때이다. $|w| < k$이면 $b^k w$의 끝에서 $k$번째 글자는 앞에 붙인 $b$ 가운데 하나이므로 $w$는 받아들여지지 않고, $w \notin L_k$이다.

**(3)** $u$, $v$가 길이가 $k$인 서로 다른 단어라 하자. $u(i) \ne v(i)$인 $i$($1 \le i \le k$)가 있다. 필요하면 $u$와 $v$의 이름을 바꾸어 $u(i) = a$, $v(i) = b$라 하자. $ub^{i-1}$의 길이는 $k + i - 1$이고, 끝에서 $k$번째 글자는 앞에서 $(k + i - 1) - k + 1 = i$번째 글자, 곧 $u(i) = a$이다. 같은 까닭으로 $vb^{i-1}$의 끝에서 $k$번째 글자는 $v(i) = b$이다. 그러므로 $ub^{i-1} \in L_k$, $vb^{i-1} \notin L_k$이고 $b^{i-1}$이 $u$와 $v$를 [[nerode-equivalence|구별한다]]. 길이가 $k$인 단어 $2^k$개가 둘씩 구별되므로 [[myhill-nerode-theorem|마이힐–네로드 정리]]의 (4)(i)에 의해 (3)이 성립한다.
:::

## 예시와 반례

:::example[끝에서 둘째 글자]
$k = 2$일 때 (2)의 오토마톤의 전이표입니다. 처음 상태는 $bb$이고 끝 상태는 $aa$와 $ab$입니다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $bb$ | $ba$ | $bb$ |
| $ba$ | $aa$ | $ab$ |
| $ab$ | $ba$ | $bb$ |
| $aa$ | $aa$ | $ab$ |

$abab$를 읽으면 $bb, ba, ab, ba, ab$를 지나 받아들여집니다. 끝에서 둘째 글자는 $a$입니다. 비결정적 오토마톤은 상태 $0, 1, 2$만 씁니다. 네 상태 가운데 어느 둘도 합칠 수 없습니다. 예를 들어 $bb$와 $ab$는 다음에 가는 곳이 똑같지만, 지금 멈추면 $ab$에서만 받아들입니다.
:::

:::counterexample[언제나 이만큼 줄어드는 것은 아니다]
$k = 1$이면 $L_1$은 $a$로 끝나는 단어 전체이고, (1)의 비결정적 오토마톤의 상태는 $2$개, (2)의 결정적 오토마톤의 상태도 $2$개입니다. 비결정성을 허락해도 상태가 줄지 않는 언어도 있습니다. 상태가 하나인 비결정적 오토마톤은 $\varepsilon$을 받아들이거나 언어가 공집합이므로 $L_1$을 받아들이지 못합니다.
:::

## 확인 질문

:::check[L_k 의 단어를 모두 뒤집은 언어는 상태가 몇 개인 결정적 오토마톤으로 알아볼 수 있을까요?]
$k + 2$개면 됩니다. [[reversal-and-homomorphisms-of-regular-languages|뒤집은 언어]]는 앞에서 $k$번째 글자가 $a$인 단어 전체입니다. 읽은 글자의 수를 $0$부터 $k - 1$까지 세고, $k$번째 글자를 읽을 때 $a$이면 받아들이는 상태로, $b$이면 버리는 상태로 가서 그대로 머물면 됩니다. 뒤집기만 해도 필요한 상태의 수가 지수만큼 달라질 수 있습니다.
:::

:::check[k 가 3 일 때 단어 aab 와 abb 를 구별하는 단어는 무엇일까요?]
둘째 글자가 다르므로 $b$를 하나 붙입니다. $aabb$의 끝에서 셋째 글자는 $a$이고 $abbb$의 끝에서 셋째 글자는 $b$입니다.
:::
