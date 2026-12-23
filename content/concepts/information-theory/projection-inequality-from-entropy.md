---
title: 사영의 크기와 엔트로피
title_en: Sizes of Projections via Entropy
aliases: [이산 루미스–휘트니 부등식, 조합론적 시어러 보조정리, discrete Loomis–Whitney inequality, combinatorial Shearer lemma, projection inequality]
kind: theorem
field: information-theory
msc: ["05A20", "94A17"]
level: undergrad
summary: 길이 n 인 열의 유한집합 S 의 크기를, 몇 자리만 남겨서 본 집합들의 크기로 위에서 누른다. 자리마다 적어도 k 번씩 남기면 S 의 크기의 k 제곱은 그 크기들의 곱 이하이다. S 에서 원소를 고르게 뽑고 시어러 보조정리를 쓴다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, image-of-finite-set, number-of-functions, adding-or-removing-an-element, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, finite-sum-of-reals, exponential-function, laws-of-exponential-function, sum-over-a-finite-set, uniform-distribution, random-variable-and-its-distribution, entropy-of-a-finite-distribution, bounds-of-entropy, joint-and-conditional-entropy, shearer-lemma]
proof: full
sources:
  - ref: galvin-entropy-and-counting
    loc: "2.6절 Lemma 2.9 와 그 증명 (p.6); 3.3절 The Loomis-Whitney theorem, Theorem 3.4 와 그 증명 (p.12–13)"
    checked: original
    note: "(3)이 Lemma 2.9 이고 증명은 이 항목과 같다. 출처는 양변에 1/t 제곱을 씌운 꼴로 적는다. Theorem 3.4 는 n차원 공간의 가측집합의 부피에 대한 정리이고, 정수점을 중심으로 하는 단위 정육면체의 합집합인 경우로 줄여 증명하는데, 그 경우가 (2)에 해당한다. 부피 꼴은 이 항목에 싣지 않는다. 출처는 B 가 정육면체일 때 이 부등식이 등호가 된다고 적으며(p.12), 예시 '상자'와 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
집합 $W^F$와 길이 $n$인 열은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 제한 $h|_F$는 [[adding-or-removing-an-element]]의 것이다. 원소의 개수는 실수로도 보고, 실수의 열의 곱 $a_1 \cdots a_r$는 [[finite-product-of-reals|실수의 유한 곱]]의 것이다.

$n$은 자연수이고 $I = \{1, \dots, n\}$이며 $W$는 집합이다. $S$는 $W$의 원소의 길이 $n$인 열로 이루어진 유한집합, 곧 $W^I$의 유한 부분집합이다. $F \subseteq I$이면
$$
S|_F = \{h|_F : h \in S\} \subseteq W^F
$$
로 쓴다. 이것은 $S$의 열에서 $F$의 자리만 남겨 얻는 것들의 유한집합이다.

$r$와 $k$는 자연수이고, $F_1, \dots, F_r$는 $I$의 부분집합의 길이 $r$인 열이며, 모든 $i \in I$에서 $i \in F_j$인 $j \in \{1, \dots, r\}$가 적어도 $k$개라고 하자.

1. (사영의 크기)
   $$
   |S|^k \le |S|_{F_1}| \, |S|_{F_2}| \cdots |S|_{F_r}|
   $$
   이다. 오른쪽은 $j$번째 항이 $|S|_{F_j}|$인 길이 $r$인 열의 곱이다.
2. (한 자리씩 지우기) $n \ge 2$이고 $i \in I$마다 $I_i = I - \{i\}$이면
   $$
   |S|^{n-1} \le |S|_{I_1}| \, |S|_{I_2}| \cdots |S|_{I_n}|
   $$
   이다.
3. (부분집합의 모임) $\mathcal{A}$가 $I$의 부분집합으로 이루어진 집합이고 $1 \le j \le r$마다 $\mathcal{A}_j = \{B \cap F_j : B \in \mathcal{A}\}$이면
   $$
   |\mathcal{A}|^k \le |\mathcal{A}_1| \, |\mathcal{A}_2| \cdots |\mathcal{A}_r|
   $$
   이다.
:::

:::english
The set $W^F$, sequences of length $n$, and the restriction $h|_F$ are as in the linked entries. Numbers of elements are also regarded as real numbers, and the product $a_1 \cdots a_r$ of a sequence of real numbers is as in the entry on finite products of reals.

Let $n$ be a natural number, $I = \{1, \dots, n\}$, and $W$ a set. Let $S$ be a finite subset of $W^I$, that is, a finite set of sequences of length $n$ of elements of $W$. For $F \subseteq I$ write $S|_F = \{h|_F : h \in S\} \subseteq W^F$; it is the finite set obtained by keeping only the positions in $F$ of the sequences in $S$.

Let $r$ and $k$ be natural numbers and let $F_1, \dots, F_r$ be a sequence of length $r$ of subsets of $I$ such that for every $i \in I$ there are at least $k$ indices $j \in \{1, \dots, r\}$ with $i \in F_j$.

1. (Sizes of projections) $|S|^k \le |S|_{F_1}| \, |S|_{F_2}| \cdots |S|_{F_r}|$, where the right-hand side is the product of the sequence of length $r$ whose $j$-th term is $|S|_{F_j}|$.
2. (Deleting one position at a time) If $n \ge 2$ and $I_i = I - \{i\}$ for $i \in I$, then $|S|^{n-1} \le |S|_{I_1}| \, |S|_{I_2}| \cdots |S|_{I_n}|$.
3. (Families of subsets) If $\mathcal{A}$ is a set of subsets of $I$ and $\mathcal{A}_j = \{B \cap F_j : B \in \mathcal{A}\}$ for $1 \le j \le r$, then $|\mathcal{A}|^k \le |\mathcal{A}_1| \, |\mathcal{A}_2| \cdots |\mathcal{A}_r|$.
:::

## 직관

방 안에 작은 정육면체를 여러 개 쌓아 두고, 위와 앞과 옆에서 비친 그림자만 본다고 합시다. 그림자의 넓이가 각각 $a$, $b$, $c$이면 정육면체는 몇 개까지 있을 수 있을까요? (2)를 $n = 3$으로 쓰면 개수의 제곱이 $abc$ 이하입니다. 그림자가 모두 $9$칸이면 정육면체는 많아야 $27$개입니다.

이 문제에는 확률이 없지만, $S$에서 원소 하나를 고르게 뽑으면 엔트로피로 옮길 수 있습니다. 고르게 뽑은 원소의 엔트로피는 정확히 $\ln |S|$입니다. 그림자 하나의 엔트로피는 그림자에 나타나는 칸의 개수의 로그 이하입니다. 그림자에서는 고르게 뽑히지 않을 수 있으므로 여기서는 부등식만 됩니다. 이 두 사실을 [[shearer-lemma|시어러 보조정리]]로 이으면 됩니다.

## 증명

:::idea
$S$ 위의 균등 확률공간에서 $i$번째 자리를 $X_i$로 둔다. 전체의 엔트로피는 $\ln |S|$이고 $F$로 묶은 것의 엔트로피는 $\ln |S|_F|$ 이하이다.
:::

:::hint
$S = \emptyset$이면 균등 분포를 쓸 수 없다. 이 경우를 먼저 따로 확인한다.
:::

:::proof
$S|_F$는 유한집합 $S$의 상이므로 유한집합이다([[image-of-finite-set|유한집합의 상]]).

**(1)의 증명.** $S = \emptyset$이면 모든 $S|_{F_j}$가 공집합이다. $k \ge 1$이므로 왼쪽은 $0$이고, $r \ge 1$이므로 [[finite-product-of-reals|실수의 유한 곱]]의 (5)에 의해 오른쪽도 $0$이다.

$S \ne \emptyset$이라 하자. $S$ 위의 [[uniform-distribution|균등 확률공간]]을 $\Omega$로 두고, $i \in I$마다 $h \in S$에서의 값이 $h(i)$인 함수를 $X_i : S \to W$라 하자. $S$가 유한집합이므로 $X_i$의 값 전체의 집합도 유한집합이다. $F \subseteq I$이면 $X_F$의 $h$에서의 값은 $h|_F$이고, 값 전체의 집합은 $S|_F$이다. [[bounds-of-entropy|엔트로피의 범위]]의 (5)의 (ii)에 의해
$$
\operatorname{H}(X_F) \le \ln |S|_F|
$$
이다. $F = I$이면 $X_I$의 $h$에서의 값은 $h$이므로 $X_I$는 $S$ 위의 균등 분포를 따르고, 같은 (ii)의 등호 조건에 의해 $\operatorname{H}(X_I) = \ln |S|$이다. 시어러 보조정리의 (1)에 의해
$$
\begin{aligned}
k \ln |S| &= k \operatorname{H}(X_1, \dots, X_n) \\
&\le \sum_{j=1}^{r} \operatorname{H}(X_{F_j}) \\
&\le \sum_{j=1}^{r} \ln |S|_{F_j}|
\end{aligned}
\quad (*)
$$
이다.

양수의 열 $a_1, \dots, a_r$에서 $\exp\bigl( \sum_{j=1}^{r} \ln a_j \bigr) = a_1 \cdots a_r$이다. $r$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $r = 1$이면 $\exp(\ln a_1) = a_1$이고, 끝항을 떼면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)과 실수의 유한 곱의 (1)에 의해 $r$에서 $r + 1$로 넘어간다. 또 $\exp(k \ln |S|) = |S|^k$이다(지수함수의 덧셈 법칙의 (3)). $S|_{F_j}$는 공집합이 아니므로 $|S|_{F_j}| > 0$이고, [[exponential-function|지수함수]]가 순증가이므로 $(*)$의 양 끝에 $\exp$를 씌우면 (1)을 얻는다.

**(2)의 증명.** $r = n$, $F_i = I_i$, $k = n - 1$로 (1)을 쓴다. $i \in I_l$인 것은 정확히 $l \ne i$일 때이므로 그런 $l$은 $n - 1$개이고, $n \ge 2$이므로 $k$는 자연수이다.

**(3)의 증명.** $B \subseteq I$에, $B$에서 $1$이고 $I - B$에서 $0$인 함수 $c_B : I \to \{0, 1\}$를 대응시키는 함수는 전단사이다(함수의 개수와 멱집합의 원소의 개수의 (5)의 (i)). $S = \{c_B : B \in \mathcal{A}\}$로 두면 $|S| = |\mathcal{A}|$이다. $c_B|_{F_j}$는 $B \cap F_j$에서 $1$이고 $F_j$의 나머지에서 $0$인 함수이므로, $B, B' \in \mathcal{A}$에서 $c_B|_{F_j} = c_{B'}|_{F_j}$인 것은 정확히 $B \cap F_j = B' \cap F_j$일 때이다. 따라서 $|S|_{F_j}| = |\mathcal{A}_j|$이고, (1)을 $W = \{0, 1\}$로 쓴다.
:::

## 예시와 반례

:::example[상자]
$n = 3$이고 $B_1$, $B_2$, $B_3$이 원소가 각각 $a$, $b$, $c$개인 집합이며 $S$가 $h(i) \in B_i$인 열 $h$ 전체이면 $|S| = abc$입니다. 한 자리씩 지운 것의 크기는 $bc$, $ac$, $ab$이고 그 곱은 $(abc)^2 = |S|^2$이므로 (2)에서 등호가 성립합니다.
:::

:::example[모서리만 남긴 경우]
$S = \{(0,0,0), (1,0,0), (0,1,0), (0,0,1)\}$이라 합시다. 셋째 자리를 지우면 $(0,0)$, $(1,0)$, $(0,1)$의 셋이 남고, 다른 자리를 지워도 셋입니다. (2)는 $4^2 = 16 \le 27 = 3^3$입니다. 그림자가 이보다 작아 $3$, $3$, $1$이었다면 $|S|^2 \le 9$여서 원소가 셋 이하였을 것입니다.
:::

:::counterexample[두 번 덮이지 않은 자리가 있는 경우]
$n = 3$, $F_1 = \{1, 2\}$, $F_2 = \{2, 3\}$이라 합시다. $1$과 $3$은 한 번씩만 나옵니다. $S = \{(0,0,0), (1,0,0)\}$이면 $|S|_{F_1}| = 2$, $|S|_{F_2}| = 1$이므로 곱은 $2$인데 $|S|^2 = 4$입니다. $k = 2$로는 쓸 수 없고, $k = 1$로 쓴 $2 \le 2$는 성립합니다.
:::

## 확인 질문

:::check[$n = 1$이면 (2)를 왜 뺐는가?]
$I_1 = \emptyset$이고 $|S|^0 = 1$입니다. $S \ne \emptyset$이면 $S|_{\emptyset}$의 원소가 하나여서 $1 \le 1$이지만, $S = \emptyset$이면 오른쪽이 $0$이어서 성립하지 않습니다.
:::

:::check[평면의 격자점 $20$개로 된 집합이 있다. 두 축으로 사영한 것의 크기가 모두 $4$ 이하일 수 있는가?]
없습니다. (2)를 $n = 2$로 쓰면 $|S| \le |S|_{I_1}| \cdot |S|_{I_2}|$이고, 오른쪽이 $16$ 이하이면 $|S| \le 16$입니다.
:::
