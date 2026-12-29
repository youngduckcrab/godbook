---
title: LLL 알고리즘
title_en: The LLL Algorithm
aliases: [LLL 축소 알고리즘, 격자 기저 축소 알고리즘, 렌스트라–렌스트라–로바스 알고리즘, Lenstra–Lenstra–Lovász algorithm, lattice basis reduction]
kind: theorem
field: number-theory
msc: ["11Y16", "11H55"]
level: undergrad
summary: "크기를 줄이고 로바스 조건이 깨진 이웃한 두 벡터를 맞바꾸기를 되풀이하면 유한 번 만에 LLL 축소 기저를 얻는다. 정수 격자이면 맞바꾸는 횟수가 차원의 제곱과 처음 벡터의 길이의 로그로 어림된다."
proof: full
requires: [lattice-in-a-subspace, gram-schmidt-of-a-lattice-basis, lll-reduced-basis, natural-logarithm, size-reduction, integral-and-unimodular-lattices, orthogonal-projection, laws-of-logarithm]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec03, The LLL Algorithm 절의 알고리즘, 정리, 퍼텐셜에 관한 주장과 보조정리, lec03 - LLL Algorithm.tex:58–100, 123–196"
    checked: original
    note: "(1)의 (i)과 (ii), (3)이 출처의 주장과 보조정리이다. 출처의 퍼텐셜은 앞부분의 여부피의 곱이고, 이 항목의 Φ 는 그 제곱에서 전체의 여부피의 제곱인 인수 D_k 를 뺀 것이다. 출처는 조건이 깨진 i 를 아무것이나 고르고, 이 항목은 가장 작은 것으로 정한다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 Existence of reduced bases 절과 δ-reduced bases 절, chapter02-basis-reduction.tex:353–422, 445–497"
    checked: original
    note: "정수 격자에서 Φ 가 자연수이고 줄어든다는 것으로 끝남을 보이고, 유리수 격자에 축소 기저가 있다는 정리를 적는다. (2)는 실수 성분의 격자까지 다루며, 유계집합 안의 격자의 원소가 유한 개라는 것을 써서 이 사이트가 증명을 적었다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.5절 The LLL algorithm, Proposition 3.47, p.53–54"
    checked: original
    note: "그람 행렬이 정수인 기저에서 LLL 축소 기저를 다항식으로 어림되는 걸음 수로 얻는다는 명제이다. 조건이 깨진 가장 작은 번호를 고르는 것과 앞부분의 그람 행렬식의 곱이 줄어드는 것을 쓰는 점이 이 항목과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $k = \dim W \ge 1$인 $\mathbb{R}^n$의 부분공간이며, $M$은 $W$의 [[lattice-in-a-subspace|격자]]이다. $\mathbb{Z}$-기저 $b_1, \dots, b_k$의 그람–슈미트 열 $\tilde{b}_1, \dots, \tilde{b}_k$, 계수 $\mu_{i,j}$와 앞부분의 그람 행렬식 $D_0, \dots, D_k$는 [[gram-schmidt-of-a-lattice-basis|격자 기저의 그람–슈미트 열]]의 것이고, 로바스 조건과 LLL 축소 기저는 [[lll-reduced-basis|LLL 축소 기저]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]이다.

**LLL 알고리즘.** $M$의 $\mathbb{Z}$-기저에서 시작해 다음을 되풀이한다.

- (가) 지금의 $\mathbb{Z}$-기저에 [[size-reduction|크기 줄이기]]의 (2)를 한다.
- (나) $1 \le i < k$인 모든 $i$에서 로바스 조건이 성립하면 끝낸다. 그렇지 않으면 로바스 조건이 성립하지 않는 가장 작은 $i$를 잡아 $b_i$와 $b_{i+1}$을 맞바꾸고 (가)로 돌아간다. 이것을 **맞바꾸기** 한 번으로 센다.

다음이 성립한다.

1. (맞바꾸기의 효과) $b_1, \dots, b_k$가 $M$의 $\mathbb{Z}$-기저이고 $1 \le i < k$이며 $i$에서 로바스 조건이 성립하지 않는다고 하자. $b_i$와 $b_{i+1}$을 맞바꾼 열을 $b'_1, \dots, b'_k$라 하고, 그 그람–슈미트 열을 $\tilde{b}'_1, \dots, \tilde{b}'_k$, 앞부분의 그람 행렬식을 $D'_0, \dots, D'_k$라 하자. 이 열은 $M$의 $\mathbb{Z}$-기저이고 다음이 성립한다.
   - (i) $j \notin \{i, i + 1\}$이면 $\tilde{b}'_j = \tilde{b}_j$이다. $\tilde{b}'_i = \tilde{b}_{i+1} + \mu_{i+1,i}\tilde{b}_i$이고 $\lVert \tilde{b}'_i \rVert^2 < \frac{3}{4}\lVert \tilde{b}_i \rVert^2$이며 $\lVert \tilde{b}'_{i+1} \rVert \le \lVert \tilde{b}_i \rVert$이다.
   - (ii) $j \ne i$이면 $D'_j = D_j$이고, $D'_i < \frac{3}{4}D_i$이다.
2. (끝남) $M$의 어떤 $\mathbb{Z}$-기저에서 시작해도 LLL 알고리즘은 맞바꾸기를 유한 번 한 뒤에 끝나고, 끝에 얻는 열은 $M$의 LLL 축소 기저이다. 따라서 $M$에는 LLL 축소 기저가 있다.
3. (정수 격자에서의 횟수) $M$이 [[integral-and-unimodular-lattices|정수 격자]]이고, 처음의 $\mathbb{Z}$-기저 $b_1, \dots, b_k$와 실수 $A$가 모든 $i$에서 $\lVert b_i \rVert^2 \le A$를 만족한다고 하자. 그러면 $A \ge 1$이고, 맞바꾸기의 횟수 $t$는
   $$
   \Bigl(\frac{4}{3}\Bigr)^t \le A^{k(k-1)/2}
   $$
   을 만족한다. 곧
   $$
   t \le \frac{k(k-1)}{2} \cdot \frac{\ln A}{\ln(4/3)}
   $$
   이다.
:::

:::english
$n$ is a natural number, $W$ is a subspace of $\mathbb{R}^n$ with $k = \dim W \ge 1$, and $M$ is a lattice in $W$. The Gram–Schmidt sequence $\tilde{b}_1, \dots, \tilde{b}_k$ of a $\mathbb{Z}$-basis $b_1, \dots, b_k$, its coefficients $\mu_{i,j}$ and the leading Gram determinants $D_0, \dots, D_k$ are as in the entry on the Gram–Schmidt sequence of a lattice basis; the Lovász condition and LLL-reduced bases are as in the entry on LLL-reduced bases. $\ln$ is the natural logarithm.

**The LLL algorithm.** Starting from a $\mathbb{Z}$-basis of $M$, repeat the following.

- (a) Apply size reduction to the current $\mathbb{Z}$-basis.
- (b) If the Lovász condition holds at every $i$ with $1 \le i < k$, stop. Otherwise take the smallest $i$ at which it fails, interchange $b_i$ and $b_{i+1}$, and return to (a). This counts as one **swap**.

The following hold.

1. (Effect of a swap) Let $b_1, \dots, b_k$ be a $\mathbb{Z}$-basis of $M$ and $1 \le i < k$, and suppose the Lovász condition fails at $i$. Let $b'_1, \dots, b'_k$ be the sequence obtained by interchanging $b_i$ and $b_{i+1}$, with Gram–Schmidt sequence $\tilde{b}'_1, \dots, \tilde{b}'_k$ and leading Gram determinants $D'_0, \dots, D'_k$. It is a $\mathbb{Z}$-basis of $M$, and the following hold.
   - (i) $\tilde{b}'_j = \tilde{b}_j$ for $j \notin \{i, i + 1\}$. Moreover $\tilde{b}'_i = \tilde{b}_{i+1} + \mu_{i+1,i}\tilde{b}_i$, $\lVert \tilde{b}'_i \rVert^2 < \frac{3}{4}\lVert \tilde{b}_i \rVert^2$ and $\lVert \tilde{b}'_{i+1} \rVert \le \lVert \tilde{b}_i \rVert$.
   - (ii) $D'_j = D_j$ for $j \ne i$, and $D'_i < \frac{3}{4}D_i$.
2. (Termination) Starting from any $\mathbb{Z}$-basis of $M$, the LLL algorithm stops after finitely many swaps, and the resulting sequence is an LLL-reduced basis of $M$. Hence $M$ has an LLL-reduced basis.
3. (Number of swaps for integral lattices) Let $M$ be an integral lattice, and suppose the initial $\mathbb{Z}$-basis $b_1, \dots, b_k$ and a real number $A$ satisfy $\lVert b_i \rVert^2 \le A$ for all $i$. Then $A \ge 1$, and the number $t$ of swaps satisfies
   $$
   \Bigl(\frac{4}{3}\Bigr)^t \le A^{k(k-1)/2},
   $$
   that is,
   $$
   t \le \frac{k(k-1)}{2} \cdot \frac{\ln A}{\ln(4/3)}.
   $$
:::

## 직관

카드를 정렬할 때 이웃한 두 장이 거꾸로 놓였으면 바꾸는 일을 되풀이하는 방법이 있습니다. LLL 알고리즘도 이웃한 두 벡터를 견주어 바꾸는 일을 되풀이합니다. 다만 견주기 전에 크기를 줄여 벡터를 다듬으므로, 한 번 바꾼 뒤에 벡터들이 달라지고 언제 끝나는지가 분명하지 않습니다.

끝난다는 것은 줄어들기만 하는 수를 하나 찾아 보입니다. $\Phi = D_1D_2 \cdots D_{k-1}$이 그런 수입니다. 크기를 줄여도 $\Phi$는 그대로이고, 맞바꿀 때마다 $\frac{3}{4}$배보다 작아집니다. 정수 격자에서는 $\Phi$가 자연수이므로 $1$보다 작아질 수 없고, 처음 값에서 $1$까지 $\frac{3}{4}$배씩 몇 번 줄일 수 있는지를 세면 (3)이 나옵니다.

실수 성분의 격자에서는 $\Phi$의 아래쪽 한계를 바로 말하기 어렵습니다. 대신 크기를 줄인 기저의 벡터가 모두 정해진 공 안에 있다는 것을 씁니다. 그 안에 격자의 원소는 유한 개이므로 나올 수 있는 기저도 유한 개이고, $\Phi$가 줄기만 하므로 같은 기저가 되풀이될 수 없습니다. 이 논증은 끝난다는 것만 말하고 횟수를 어림해 주지는 않습니다.

(3)은 맞바꾸는 횟수가 $k^2$과 $\ln A$의 곱의 상수배로 어림된다는 말입니다. $\ln A$는 처음 벡터의 성분의 자릿수에 견줄 만한 양입니다. 걸리는 시간을 말하려면 도중에 나오는 수가 지나치게 커지지 않는다는 것도 따로 보아야 합니다.

## 증명

:::idea
$D_j$는 처음 $j$개의 벡터만으로 정해지고 순서를 바꾸어도 같습니다. 그래서 $b_i$와 $b_{i+1}$을 맞바꾸면 $D_i$만 달라지고, 그 비는 로바스 조건의 두 변의 비입니다.
:::

:::hint
맞바꾼 뒤 $i$번째 그람–슈미트 벡터는 $b_{i+1}$에서 $b_1, \dots, b_{i-1}$이 뻗은 부분공간으로의 직교사영을 뺀 것입니다. $b_{i+1}$의 식에서 무엇이 남습니까?
:::

:::hint
(2)에서는 $\lVert \tilde{b}_1 \rVert^2, \dots, \lVert \tilde{b}_k \rVert^2$의 최댓값이 커지지 않는다는 것을 먼저 보십시오.
:::

:::proof
"그람슈미트 ($m$)"은 [[gram-schmidt-of-a-lattice-basis|격자 기저의 그람–슈미트 열]], "크기 ($m$)"은 [[size-reduction|크기 줄이기]]의 번호이다. $0 \le j \le k$일 때 $E_j = \operatorname{span}(b_1, \dots, b_j)$, $E'_j = \operatorname{span}(b'_1, \dots, b'_j)$로 쓴다.

**1의 증명.** 항의 차례를 바꾼 $\mathbb{Z}$-기저는 $\mathbb{Z}$-기저이다. $j \ne i$이면 $b'_1, \dots, b'_j$는 $b_1, \dots, b_j$의 차례를 바꾼 것이거나 그 자신이므로 $E'_j = E_j$이다.

(i) $j \notin \{i, i + 1\}$이면 $b'_j = b_j$이고 $E'_{j-1} = E_{j-1}$이므로($j - 1 \ne i$) $\tilde{b}'_j = \tilde{b}_j$이다. $b'_i = b_{i+1}$은
$$
\begin{aligned}
b_{i+1} &= \bigl(\tilde{b}_{i+1} + \mu_{i+1,i}\tilde{b}_i\bigr) \\
&\quad + \mu_{i+1,1}\tilde{b}_1 + \cdots \\
&\quad + \mu_{i+1,i-1}\tilde{b}_{i-1}
\end{aligned}
$$
이고, 괄호 안은 $E_{i-1}$과 직교하며 나머지는 $E_{i-1} = E'_{i-1}$의 원소이다. 따라서 [[orthogonal-projection|직교사영]]의 (1)에 의해 $\tilde{b}'_i$는 괄호 안의 벡터이다. 로바스 조건이 $i$에서 성립하지 않으므로 $\lVert \tilde{b}'_i \rVert^2 < \frac{3}{4}\lVert \tilde{b}_i \rVert^2$이다.

$\tilde{b}'_{i+1}$은 $b_i$에서 그것의 $E'_i$로의 직교사영을 뺀 것이다. $b_i - \tilde{b}_i \in E_{i-1} \subseteq E'_i$이므로, 직교사영의 (2)에 의해
$$
\begin{aligned}
\lVert \tilde{b}'_{i+1} \rVert &\le \lVert b_i - (b_i - \tilde{b}_i) \rVert \\
&= \lVert \tilde{b}_i \rVert
\end{aligned}
$$
이다.

(ii) 그람슈미트 (2)에 의해 $j < i$이면 $D'_j = D_j$이고
$$
\begin{aligned}
D'_i &= D_{i-1}\lVert \tilde{b}'_i \rVert^2 \\
&< \frac{3}{4}D_{i-1}\lVert \tilde{b}_i \rVert^2 = \frac{3}{4}D_i
\end{aligned}
$$
이다. $j > i$이면 $D'_j$의 행렬은 $D_j$의 행렬에서 $i$번째와 $(i+1)$번째의 행을 맞바꾸고 열도 맞바꾼 것이므로 $D'_j = D_j$이다.

**2의 증명.** 알고리즘이 끝나면 마지막 열은 (가)의 크기 줄이기를 마친 $M$의 $\mathbb{Z}$-기저이고 모든 로바스 조건을 만족하므로 LLL 축소 기저이다. 맞바꾸기가 유한 번임을 보이면 된다. $k = 1$이면 맞바꾸기가 없다. $k \ge 2$라 하자.

처음 $\mathbb{Z}$-기저의 $\lVert \tilde{b}_1 \rVert^2, \dots, \lVert \tilde{b}_k \rVert^2$ 가운데 가장 큰 것을 $C$라 하자. 크기 (2)에 의해 (가)는 그람–슈미트 열을 바꾸지 않고, (1)의 (i)에 의해 맞바꾼 뒤의 최댓값은 앞의 최댓값 이하이다. 따라서 알고리즘의 모든 때에 모든 $j$에서 $\lVert \tilde{b}_j \rVert^2 \le C$이다. (가)를 마친 때에는 크기 (3)에 의해
$$
\lVert b_j \rVert^2 \le C + \frac{(j-1)C}{4} \le kC
$$
이다. $M$은 이산이므로 노름이 $\sqrt{kC}$ 이하인 $M$의 원소는 유한 개이다. 그런 원소로 된 길이 $k$인 열의 개수를 $N$이라 하면 $N$도 유한하고, (가)를 마친 때의 $\mathbb{Z}$-기저는 모두 이 $N$개 가운데 하나이다.

$\Phi = D_1 \cdots D_{k-1}$로 둔다. 그람슈미트 (2)에 의해 $\Phi > 0$이고, 그람–슈미트 열로 정해지므로 (가)에서 바뀌지 않는다. 맞바꾸면 (1)의 (ii)에 의해 한 인수만 $\frac{3}{4}$배보다 작아지고 나머지는 그대로이므로 $\Phi$는 $\frac{3}{4}$배보다 작아진다. 그러므로 (가)를 마친 때의 $\mathbb{Z}$-기저들은 $\Phi$의 값이 서로 다르고, 따라서 서로 다르다. 이런 때는 많아야 $N$번이므로 맞바꾸기는 $N$번보다 적다.

**3의 증명.** $b_1$은 $0$이 아닌 $M$의 원소이고 $\lVert b_1 \rVert^2$은 정수이므로 $1 \le \lVert b_1 \rVert^2 \le A$이다. $k = 1$이면 $t = 0$이다. $k \ge 2$라 하자. 처음의 $\Phi$를 $\Phi_0$, 맞바꾸기를 $t$번 한 뒤의 것을 $\Phi_t$라 하자. (2)의 증명에 의해 $\Phi_t \le \bigl(\frac{3}{4}\bigr)^t\Phi_0$이다. 그람슈미트 (5)의 (i)에 의해 $\Phi_t$는 자연수의 곱이므로 $\Phi_t \ge 1$이다. 그람슈미트 (2)와 (4)의 (i)에 의해 처음 기저에서 $D_j \le \lVert b_1 \rVert^2 \cdots \lVert b_j \rVert^2 \le A^j$이고, $1 + 2 + \cdots + (k - 1) = \frac{k(k-1)}{2}$이므로 $\Phi_0 \le A^{k(k-1)/2}$이다. 따라서
$$
\Bigl(\frac{4}{3}\Bigr)^t \le \Phi_0 \le A^{k(k-1)/2}
$$
이다. $\ln$은 순증가이고 $\ln(4/3) > 0$이므로([[laws-of-logarithm|로그의 성질]]의 (3)) 양변에 로그를 취해 둘째 부등식을 얻는다.
:::

## 예시와 반례

:::example[$(6, 1, 2)$, $(5, 3, 1)$, $(9, 4, 4)$에서 맞바꾸기 두 번]
크기를 줄이면 $(6, 1, 2)$, $(-1, 2, -1)$, $(-2, 0, 1)$이고 $D_1 = 41$, $D_2 = 210$, $D_3 = 529$입니다. $(-1, 2, -1)$의 노름의 제곱 $6$은 $\frac{3}{4} \cdot 41$보다 작으므로 첫 두 벡터를 맞바꿉니다. $D_1$이 $6$이 되고 나머지는 그대로입니다. 다시 크기를 줄이면 $(-1, 2, -1)$, $(5, 3, 1)$, $(-2, 0, 1)$입니다. 이번에는 $i = 2$에서 조건이 깨져 뒤의 둘을 맞바꾸고 $D_2$가 $29$가 됩니다. 크기를 줄이면
$$
(-1, 2, -1),\ (-2, 0, 1),\ (1, 3, 3)
$$
이고 이것은 LLL 축소 기저입니다. $\Phi = D_1D_2$는 $8610$, $1260$, $174$로 줄었습니다.
:::

:::counterexample[가장 짧은 벡터를 찾아 주지는 않는다: 위의 결과]
위에서 얻은 첫 벡터 $(-1, 2, -1)$의 노름의 제곱은 $6$이지만 둘째 벡터 $(-2, 0, 1)$의 것은 $5$입니다. 로바스 조건은 $5 \ge \frac{3}{4} \cdot 6$이면 두 벡터를 바꾸지 않습니다. 알고리즘이 보장하는 것은 LLL 축소 기저의 어림이고, 첫 벡터가 가장 짧다는 것이 아닙니다.
:::

## 확인 질문

:::check[$k = 2$이고 처음 두 벡터의 노름의 제곱이 $1000$ 이하인 정수 격자에서 맞바꾸기는 몇 번을 넘지 않는가?]
$\bigl(\frac{4}{3}\bigr)^t \le 1000$이어야 합니다. $\bigl(\frac{4}{3}\bigr)^{24} = 996.6\cdots$이고 $\bigl(\frac{4}{3}\bigr)^{25} > 1000$이므로 $24$번을 넘지 않습니다.
:::

:::check[(1)에서 로바스 조건이 성립하는데도 두 벡터를 맞바꾸면 무엇이 달라지는가?]
$\tilde{b}'_i = \tilde{b}_{i+1} + \mu_{i+1,i}\tilde{b}_i$라는 식과 $j \ne i$인 $D_j$가 그대로라는 것은 여전히 옳습니다. 증명의 그 부분은 로바스 조건을 쓰지 않습니다. 다만 $D'_i \ge \frac{3}{4}D_i$이므로 $\Phi$가 $\frac{3}{4}$배보다 작아진다고 말할 수 없습니다.
:::
