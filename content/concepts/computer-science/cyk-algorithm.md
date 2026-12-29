---
title: CYK 표
title_en: The CYK Table
aliases: [CYK 알고리즘, 코크–영거–카사미 알고리즘, 소속 문제의 표, Cocke–Younger–Kasami algorithm, CYK algorithm]
kind: theorem
field: computer-science
msc: ["68Q42", "68Q45"]
level: undergrad
summary: 촘스키 정규형 문법과 단어가 있을 때, 단어의 부분단어마다 그것을 만드는 변수를 적은 표를 짧은 부분단어부터 차례로 채운다. 표를 다 채우면 마지막 칸에 시작 변수가 있는지로 문법이 그 단어를 만드는지 알 수 있다.
requires: [chomsky-normal-form, context-free-grammar, splitting-a-derivation, formal-language, string-of-symbols, mathematical-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "CYK.thy:86 (G_anbn), 496 (subword), 500 (CYK), 575 (CYK_Lang), 581 (CYK_eq1), 588 (CYK_eq2), 1009 (cyk)"
    checked: original
    note: "(1), (2), (3)은 차례로 CYK_eq1, CYK_eq2, CYK_Lang 이다. 출처는 단어의 자리를 0 부터 세고 여기서는 1 부터 센다. 표를 채우는 프로그램이 바르다는 cyk 는 다루지 않는다. 예시 '$aabb$의 표'의 언어 aⁿbⁿ (n ≥ 1) 은 출처가 G_anbn 이라는 다른 촘스키 정규형 문법으로 드는 언어이다."
  - ref: moore-automata-languages-grammars
    loc: "§9, p.21"
    checked: original
    note: "문법이 단어를 만드는지를 작은 문제로 나누어 푸는 방법을 증명 없이 언급하고, 서로 다른 작은 문제가 몇 개인지 독자에게 묻는다. (4)의 칸의 개수가 그 물음에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 기계와 문법의 변환, 짧은 나무의 한계, CYK 표를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
촘스키 정규형은 [[chomsky-normal-form|촘스키 정규형]]의 것이고 $L_A(G)$는 [[context-free-grammar|문맥자유문법]]의 것이다. $a_1 \cdots a_n$은 [[formal-language|언어와 언어의 연산]]의 것이다. $G = (V, \Sigma, P, S)$가 촘스키 정규형 문법이고 $w = a_1a_2 \cdots a_n$이 길이 $n \ge 1$인 $\Sigma$ 위의 단어라 하자.

$i \ge 1$, $l \ge 1$이고 $i + l - 1 \le n$인 정수의 쌍 $(i, l)$을 표의 **칸**이라 하고, $i$번째 글자부터 시작하는 길이 $l$인 부분단어를 만드는 변수 전체의 집합을
$$
\begin{aligned}
T(i, l) = \{&A \in V : \\
&a_ia_{i+1} \cdots a_{i+l-1} \in L_A(G)\}
\end{aligned}
$$
로 쓴다.

1. (길이 $1$) $1 \le i \le n$이면 $T(i, 1) = \{A \in V : (A, a_i) \in P\}$이다.
2. (점화식) $l \ge 2$인 칸 $(i, l)$에서 $A \in T(i, l)$인 것은 정확히 다음을 만족하는 생성규칙 $(A, BC) \in P$와 정수 $k$가 있을 때이다.
   $$
   \begin{gathered}
   1 \le k < l, \\
   B \in T(i, k), \quad C \in T(i + k, l - k)
   \end{gathered}
   $$
3. (판정) $w \in L(G)$인 것은 정확히 $S \in T(1, n)$일 때이다.
4. (칸의 개수) 칸은 모두 $\tfrac{n(n+1)}{2}$개이다. $l = 1, 2, \dots, n$의 차례로 채우면, (2)에서 쓰는 칸은 모두 이미 채운 칸이다.
:::

:::english
Chomsky normal form is as in "Chomsky normal form", and $L_A(G)$ is as in "context-free grammar"; $a_1 \cdots a_n$ is as in "languages and operations on languages". Let $G = (V, \Sigma, P, S)$ be a grammar in Chomsky normal form and let $w = a_1a_2 \cdots a_n$ be a word over $\Sigma$ of length $n \ge 1$.

A pair $(i, l)$ of integers with $i \ge 1$, $l \ge 1$ and $i + l - 1 \le n$ is called a **cell** of the table, and the set of all variables generating the factor of length $l$ that starts at the $i$-th letter is written
$$
\begin{aligned}
T(i, l) = \{&A \in V : \\
&a_ia_{i+1} \cdots a_{i+l-1} \in L_A(G)\}.
\end{aligned}
$$

1. (Length $1$) If $1 \le i \le n$ then $T(i, 1) = \{A \in V : (A, a_i) \in P\}$.
2. (Recurrence) For a cell $(i, l)$ with $l \ge 2$, $A \in T(i, l)$ exactly when there are a production rule $(A, BC) \in P$ and an integer $k$ with
   $$
   \begin{gathered}
   1 \le k < l, \\
   B \in T(i, k), \quad C \in T(i + k, l - k).
   \end{gathered}
   $$
3. (Decision) $w \in L(G)$ exactly when $S \in T(1, n)$.
4. (Number of cells) There are $\tfrac{n(n+1)}{2}$ cells. If they are filled in the order $l = 1, 2, \dots, n$, then all cells used in (2) have already been filled.
:::

## 직관

길이가 $l$인 단어를 변수 $A$가 만들려면 첫 규칙이 $A \to BC$여야 하고, 단어를 앞뒤 두 조각으로 잘라 앞은 $B$가, 뒤는 $C$가 만들어야 합니다. 어디를 자를지는 $l - 1$가지뿐입니다. 그러니 더 짧은 부분단어를 어떤 변수가 만드는지 미리 알고 있으면 확인할 것이 얼마 되지 않습니다.

그래서 짧은 부분단어부터 답을 표에 적어 둡니다. 글자 하나짜리는 규칙 $A \to a$만 보면 되고, 길이 $2$인 것은 길이 $1$인 칸 둘을, 길이 $3$인 것은 길이 $1$과 $2$인 칸을 봅니다. 같은 부분단어를 여러 번 다시 살피지 않는 것이 이 방법의 요점입니다. 유도를 하나씩 모두 해 보면 같은 조각을 되풀이해 만들게 됩니다.

## 증명

:::idea
변수가 만드는 단어의 첫 규칙을 본다. 촘스키 정규형에서는 $A \to a$이면 길이가 $1$이고, $A \to BC$이면 길이가 $2$ 이상이다.
:::

:::hint
$L_B(G)$와 $L_C(G)$에는 빈 단어가 없으므로, 자르는 자리는 단어의 맨 앞이나 맨 끝이 될 수 없다.
:::

:::proof
[[context-free-grammar|문맥자유문법]]의 번호에 "CFG", [[splitting-a-derivation|유도를 나누기]]의 번호에 "SD"를 붙여 인용한다.

$A \in V$이고 $x \in \Sigma^*$라 하자. CFG (3)과 SD (3)에 의해 $x \in L_A(G)$인 것은 정확히 다음 가운데 하나가 성립할 때이다.
- $(A, a) \in P$이고 $x = a$인 글자 $a$가 있다.
- $(A, BC) \in P$이고 $x = yz$, $y \in L_B(G)$, $z \in L_C(G)$인 $B$, $C$, $y$, $z$가 있다. 이때 [[chomsky-normal-form|촘스키 정규형]]의 (3)에 의해 $y \ne \varepsilon$이고 $z \ne \varepsilon$이므로 $x$의 길이는 $2$ 이상이다.

**(1)** $x = a_i$의 길이가 $1$이므로 첫째 경우뿐이다.

**(2)** $x = a_i \cdots a_{i+l-1}$의 길이가 $2$ 이상이므로 둘째 경우뿐이다. $y$의 길이를 $k$라 하면 $z \ne \varepsilon$이므로 $1 \le k < l$이고, $y = a_i \cdots a_{i+k-1}$, $z = a_{i+k} \cdots a_{i+l-1}$이다. $z$는 $i + k$번째부터 시작하고 길이가 $l - k$이므로 $y \in L_B(G)$와 $z \in L_C(G)$는 $B \in T(i, k)$와 $C \in T(i + k, l - k)$라는 것이다. 거꾸로 그런 $k$가 있으면 두 조각을 이어 붙여 둘째 경우를 얻는다.

**(3)** $a_1 \cdots a_n = w$이므로 $T(1, n)$의 정의에서 바로 나온다.

**(4)** $1 \le l \le n$마다 칸 $(i, l)$은 $1 \le i \le n - l + 1$인 $n - l + 1$개이다. 따라서 칸의 수는 $n + (n - 1) + \dots + 1$이고, 이 합이 $\tfrac{n(n+1)}{2}$인 것은 $\tfrac{(n-1)n}{2} + n = \tfrac{n(n+1)}{2}$를 써서 $n$에 대한 [[mathematical-induction|귀납법]]으로 얻는다. (2)에서 쓰는 두 칸의 둘째 수 $k$와 $l - k$는 모두 $1$ 이상이고 $l$보다 작다.
:::

## 예시와 반례

:::example[$aabb$의 표]
$S \to XZ$, $Z \to SY \mid b$, $X \to a$, $Y \to b$는 $\{a^nb^n : n \ge 1\}$을 만드는 촘스키 정규형 문법입니다. $w = aabb$의 표는 다음과 같습니다. 행은 길이 $l$, 열은 시작하는 자리 $i$입니다.

| $l$ | $i = 1$ | $i = 2$ | $i = 3$ | $i = 4$ |
|---|---|---|---|---|
| $1$ | $X$ | $X$ | $Y, Z$ | $Y, Z$ |
| $2$ | 없음 | $S$ | 없음 | |
| $3$ | 없음 | $Z$ | | |
| $4$ | $S$ | | | |

$T(2, 2)$는 $ab$의 칸입니다. $X \in T(2, 1)$, $Z \in T(3, 1)$이고 규칙 $S \to XZ$가 있으므로 $S$가 들어갑니다. $T(2, 3)$은 $abb$의 칸이고 $S \in T(2, 2)$, $Y \in T(4, 1)$과 $Z \to SY$에서 $Z$를 얻습니다. 마지막으로 $X \in T(1, 1)$과 $Z \in T(2, 3)$에서 $S \in T(1, 4)$입니다. 따라서 $aabb \in L(G)$입니다. 칸은 $4 \cdot 5 / 2 = 10$개입니다.
:::

:::example[한 표로 모든 부분단어를 판정하기]
같은 표에서 $S$가 든 칸은 $(2, 2)$와 $(1, 4)$뿐입니다. 따라서 $aabb$의 비지 않은 부분단어 가운데 $L(G)$의 단어는 $ab$와 $aabb$뿐입니다. 표를 한 번 채우면 부분단어 전체에 대한 답이 나옵니다.
:::

:::counterexample[촘스키 정규형이 아닌 문법에 같은 점화식을 쓰면]
$S \to AB$, $A \to a \mid \varepsilon$, $B \to b$에서 $b \in L(G)$입니다. 그런데 (1)의 식으로 길이 $1$인 칸을 채우면 $S \to b$라는 규칙이 없으므로 $S$가 들어가지 않습니다. $A$가 빈 단어를 만들어 자르는 자리가 맨 앞이 되는 경우를 표가 보지 못하기 때문입니다.
:::

:::counterexample[긴 칸부터 채우려 하면]
$T(1, 4)$를 먼저 채우려 하면 $T(1, 1)$, $T(2, 3)$을 비롯해 길이가 $1$, $2$, $3$인 칸이 필요합니다. 아직 모르는 칸을 보게 되므로 (2)를 쓸 수 없습니다. 길이의 차례를 지키는 것이 (4)의 둘째 문장입니다.
:::

## 확인 질문

:::check[길이가 5 인 칸 하나를 채울 때 살펴야 하는 자르는 자리는 몇 군데일까요?]
$1 \le k < 5$이므로 네 군데입니다. 자리마다 두 칸에서 변수를 하나씩 골라 오른쪽이 그 둘인 규칙이 있는지 봅니다.
:::

:::check[빈 단어가 언어에 드는지도 이 표로 알 수 있을까요?]
없습니다. 표는 길이가 $1$ 이상인 단어에서만 정했고, 촘스키 정규형 문법은 빈 단어를 만들지 않습니다. 고치기 전의 문법이 빈 단어를 만드는지는 [[removing-empty-rules|빈 규칙 없애기]]에서처럼 지워지는 변수를 찾아 시작 변수가 그 가운데 있는지로 봅니다.
:::
