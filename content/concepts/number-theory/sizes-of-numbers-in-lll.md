---
title: LLL 알고리즘에 나오는 수의 크기
title_en: Sizes of the Numbers in the LLL Algorithm
aliases: [LLL 중간 수의 크기, LLL 알고리즘의 자릿수 어림, bounds on intermediate numbers in LLL]
kind: theorem
field: number-theory
msc: ["11Y16", "68W40"]
level: undergrad
summary: "정수 격자에서 LLL 알고리즘을 돌리는 동안 나오는 모든 정수의 이진법 자릿수가, 처음 벡터의 노름의 제곱의 한계 A 의 로그에 1 을 더하고 차원을 곱한 것의 상수배로 어림된다. 크기를 줄이는 도중에는 벡터가 길어질 수 있지만 그 길이도 미리 정한 한계를 넘지 않는다."
proof: full
requires: [lattice-in-a-subspace, integral-and-unimodular-lattices, lll-algorithm, size-reduction, gram-schmidt-of-a-lattice-basis, cauchy-schwarz-inequality, laws-of-logarithm]
sources:
  - ref: afp-lattices
    loc: "LLL_Number_Bounds.thy:683(reduce_basis_bound), 690–692(f_bnd), 852(LLL_f_bound), 862(LLL_d_bound), 939(LLL_dμ_bound)"
    checked: original
    note: "같은 종류의 어림을 이사벨로 증명한 것이다. 크기를 줄인 기저의 노름의 제곱이 N·m 이하라는 것, 도중의 성분이 N 의 m 제곱과 2 의 m − 1 제곱과 m 의 곱 이하라는 것, 앞부분의 그람 행렬식과 그것에 μ 를 곱한 수의 어림이 (1)–(4)와 견줄 수 있다. 출처의 알고리즘은 벡터를 하나씩 처리하고 이 항목의 것은 매번 전체의 크기를 줄이므로 증명은 이 사이트가 적었다."
  - ref: peikert-lattices-in-cryptography
    loc: "lec03, The LLL Algorithm 절의 끝, lec03 - LLL Algorithm.tex:198–205"
    checked: original
    note: "맞바꾸기의 횟수만으로는 모자라고 중간 기저의 크기를 따로 보아야 한다고 설명한 뒤 그 증명은 뺀다고 적는다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 연습문제 4(b), chapter02-basis-reduction.tex:713–714"
    checked: original
    note: "중간에 나오는 수의 이진법 길이가 입력의 길이의 다항식으로 어림된다는 것을 연습문제로 둔다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.5절 The LLL algorithm, Proposition 3.47 의 증명, p.54"
    checked: original
    note: "걸음 수를 어림한 뒤, 도중에 나오는 수의 크기도 같은 방식으로 어림된다고 짧게 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $k = \dim W \ge 1$인 $\mathbb{R}^n$의 부분공간이며, $M$은 $W$의 [[lattice-in-a-subspace|격자]]이고 [[integral-and-unimodular-lattices|정수 격자]]이다. $M$의 $\mathbb{Z}$-기저에서 시작해 [[lll-algorithm|LLL 알고리즘]]을 한다. 처음 기저의 모든 벡터의 노름의 제곱이 실수 $A$ 이하라고 하자. $0$이 아닌 $M$의 원소의 노름의 제곱은 자연수이므로 $A \ge 1$이다. "도중의 $\mathbb{Z}$-기저"는 처음의 것, [[size-reduction|크기 줄이기]]의 한 걸음을 마칠 때마다 얻는 것, 맞바꾸기를 마칠 때마다 얻는 것을 모두 뜻한다. 도중의 $\mathbb{Z}$-기저 $b_1, \dots, b_k$마다 $\tilde{b}_i$, $\mu_{i,j}$, $D_i$는 [[gram-schmidt-of-a-lattice-basis|그 기저의 그람–슈미트 열]], 계수, 앞부분의 그람 행렬식이다.

다음이 성립한다.

1. (그람–슈미트 열) 도중의 모든 $\mathbb{Z}$-기저와 모든 $i$에서 $\lVert \tilde{b}_i \rVert^2 \le A$이고 $1 \le D_i \le A^i$이다.
2. (크기 줄이기의 처음과 끝) 크기 줄이기를 시작할 때와 마쳤을 때의 $\mathbb{Z}$-기저에서는 모든 $i$에서 $\lVert b_i \rVert^2 \le kA$이다.
3. (크기 줄이기의 도중) 도중의 모든 $\mathbb{Z}$-기저와 모든 $i$에서 $\lVert b_i \rVert^2 \le k^2 4^{k-1}A^k$이다. 크기 줄이기의 한 걸음에서 빼는 배수 $m$은 $m^2 \le k4^{k-1}A^{k-1}$을 만족한다.
4. (자릿수) $H = 4^{k-1}A^{2k}$으로 두자. 도중의 모든 $\mathbb{Z}$-기저에서 정수 $D_i$, 정수 $D_j\mu_{i,j}$($j < i$), 크기 줄이기의 배수 $m$의 절댓값은 모두 $H$ 이하이고, $M \subseteq \mathbb{Z}^n$이면 $b_i$의 성분의 절댓값도 모두 $H$ 이하이다. 절댓값이 $H$ 이하인 정수를 부호를 빼고 이진법으로 적으면 자릿수는
   $$
   2k\Bigl(1 + \frac{\ln A}{\ln 2}\Bigr)
   $$
   이하이다.
:::

:::english
$n$ is a natural number, $W$ is a subspace of $\mathbb{R}^n$ with $k = \dim W \ge 1$, and $M$ is a lattice in $W$ which is an integral lattice. The LLL algorithm is run starting from a $\mathbb{Z}$-basis of $M$. Suppose the squared norms of all vectors of the initial basis are at most a real number $A$. Squared norms of nonzero elements of $M$ are natural numbers, so $A \ge 1$. An "intermediate $\mathbb{Z}$-basis" means the initial one, any one obtained after a step of size reduction, or any one obtained after a swap. For each intermediate $\mathbb{Z}$-basis $b_1, \dots, b_k$, $\tilde{b}_i$, $\mu_{i,j}$ and $D_i$ are its Gram–Schmidt sequence, coefficients and leading Gram determinants.

The following hold.

1. (Gram–Schmidt sequence) $\lVert \tilde{b}_i \rVert^2 \le A$ and $1 \le D_i \le A^i$ for every intermediate $\mathbb{Z}$-basis and every $i$.
2. (Beginning and end of size reduction) For the $\mathbb{Z}$-basis at the beginning and at the end of a size reduction, $\lVert b_i \rVert^2 \le kA$ for every $i$.
3. (During size reduction) $\lVert b_i \rVert^2 \le k^2 4^{k-1}A^k$ for every intermediate $\mathbb{Z}$-basis and every $i$. The multiple $m$ subtracted in a step of size reduction satisfies $m^2 \le k4^{k-1}A^{k-1}$.
4. (Number of digits) Put $H = 4^{k-1}A^{2k}$. For every intermediate $\mathbb{Z}$-basis the integers $D_i$, the integers $D_j\mu_{i,j}$ ($j < i$) and the multiples $m$ of size reduction have absolute value at most $H$, and if $M \subseteq \mathbb{Z}^n$, so do the entries of the $b_i$. An integer of absolute value at most $H$, written in binary without its sign, has at most
   $$
   2k\Bigl(1 + \frac{\ln A}{\ln 2}\Bigr)
   $$
   digits.
:::

## 직관

[[lll-algorithm|LLL 알고리즘]]의 맞바꾸기가 적은 횟수로 끝난다는 것만으로는 계산이 빠르다고 말할 수 없습니다. 한 번 돌 때마다 수의 자릿수가 두 배가 된다면, 백 번만 돌아도 적을 수 없는 수가 나옵니다. 이 항목은 그런 일이 없다는 것을 보입니다.

까닭은 그람–슈미트 열에 있습니다. 크기 줄이기는 그람–슈미트 열을 바꾸지 않고, 맞바꾸기는 그 노름의 최댓값을 키우지 않습니다. 그래서 높이는 처음의 한계 $A$를 늘 지키고, 크기를 줄인 벡터는 높이로 어림되므로 매번 $kA$ 이하로 돌아옵니다. 용수철이 늘어났다가도 매번 제자리로 돌아오는 것과 같습니다.

늘어나는 때는 크기를 줄이는 도중입니다. 한 계수를 고치면 앞의 계수들이 커질 수 있습니다. 그래도 한 걸음에 두 배를 넘지 않고 한 벡터를 고치는 걸음은 $k - 1$번 이하이므로 (3)의 한계를 넘지 않습니다.

$\mu_{i,j}$ 자신은 정수가 아니지만 $D_j$를 곱하면 정수입니다. 그래서 알고리즘은 벡터의 좌표, $D_i$, $D_j\mu_{i,j}$라는 정수만으로 적어 나갈 수 있고, (4)는 이 정수들이 모두 크지 않다는 말입니다.

## 증명

:::idea
$\mu_{i,j}^2 \le \lVert b_i \rVert^2 / \lVert \tilde{b}_j \rVert^2$이고 $\lVert \tilde{b}_j \rVert^2 = D_j / D_{j-1} \ge 1 / D_{j-1}$입니다. 정수 격자라는 가정이 $D_j \ge 1$을 주어 $\mu_{i,j}$를 위로 어림하게 합니다.
:::

:::hint
$i$번째 벡터를 고칠 때 앞의 벡터 $b_j$는 이미 크기가 줄어들어 있습니다. $\mu_{i,l} - m\mu_{j,l}$의 절댓값을 어림하십시오.
:::

:::proof
"그람슈미트 ($p$)"는 [[gram-schmidt-of-a-lattice-basis|격자 기저의 그람–슈미트 열]], "크기 ($p$)"는 [[size-reduction|크기 줄이기]]의 번호이다.

**1의 증명.** 처음 기저에서는 그람슈미트 (4)의 (i)에 의해 $\lVert \tilde{b}_i \rVert^2 \le \lVert b_i \rVert^2 \le A$이다. 크기 줄이기의 한 걸음은 그람–슈미트 열을 바꾸지 않고(크기 (1)), 맞바꾸기는 $\lVert \tilde{b}_1 \rVert^2, \dots, \lVert \tilde{b}_k \rVert^2$의 최댓값을 키우지 않는다([[lll-algorithm|LLL 알고리즘]]의 (1)의 (i)). 따라서 모든 때에 $\lVert \tilde{b}_i \rVert^2 \le A$이다. 그람슈미트 (2)에 의해 $D_i \le A^i$이고, 그람슈미트 (5)의 (i)에 의해 $D_i \ge 1$이다.

**2의 증명.** 크기 줄이기를 마친 때에는 크기 (3)과 (1)에 의해 $\lVert b_i \rVert^2 \le A + \frac{(i-1)A}{4} \le kA$이다. 크기 줄이기를 시작하는 때의 기저는 처음의 것이거나, 크기 줄이기를 마친 기저의 두 벡터를 맞바꾼 것이다. 앞의 것에서는 $\lVert b_i \rVert^2 \le A$이고, 뒤의 것에서는 벡터들이 그대로이므로 $kA$ 이하이다.

**3의 증명.** $k = 1$이면 크기 줄이기의 걸음과 맞바꾸기가 없으므로 $\lVert b_1 \rVert^2 \le A$이다. $k \ge 2$라 하자. 크기 줄이기를 한 번 하는 동안을 보고, $B = \sqrt{kA^{k-1}}$으로 두자. $B \ge 1$이다.

시작할 때 $j < i$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1), (2)와 (1), 그리고 $j - 1 \le k - 2$에 의해
$$
\begin{aligned}
\mu_{i,j}^2 &\le \frac{\lVert b_i \rVert^2}{\lVert \tilde{b}_j \rVert^2} = \lVert b_i \rVert^2\,\frac{D_{j-1}}{D_j} \\
&\le kA \cdot A^{k-2} = B^2
\end{aligned}
$$
이다. 크기 줄이기가 $i$번째 벡터를 고치기 시작할 때 $i$번째 행의 계수는 아직 시작할 때의 값이고, $j < i$인 행의 계수의 절댓값은 이미 모두 $\frac{1}{2}$ 이하이다.

$i$번째 벡터를 $s$걸음 고친 뒤에 모든 $l < i$에서 $|\mu_{i,l}| \le 2^sB$임을 $s$에 대한 귀납법으로 보인다. $s = 0$이면 위에서 보였다. $s$걸음 뒤에 성립하고 다음 걸음이 $j$에서 배수 $m$을 뺀다고 하자. $m = \bigl\lfloor \mu_{i,j} + \frac{1}{2} \bigr\rfloor$이므로 $|m| \le |\mu_{i,j}| + \frac{1}{2} \le 2^sB + \frac{1}{2}$이다. $l < j$이면 새 계수의 절댓값은
$$
\begin{aligned}
&|\mu_{i,l} - m\mu_{j,l}| \\
&\quad \le 2^sB + \frac{1}{2}\Bigl(2^sB + \frac{1}{2}\Bigr) \\
&\quad \le 2^{s+1}B
\end{aligned}
$$
이다. 마지막은 $B \ge 1$에서 $\frac{1}{4} \le \frac{1}{2} \cdot 2^sB$이기 때문이다. $l = j$이면 새 값의 절댓값은 $\frac{1}{2}$ 이하이고, $l > j$이면 그대로이다. 이로써 귀납이 끝난다.

한 벡터를 고치는 걸음은 $k - 1$번 이하이다. 따라서 도중의 모든 계수에서 $\mu_{i,l}^2 \le 4^{k-1}B^2 = k4^{k-1}A^{k-1}$이고
$$
\begin{aligned}
\lVert b_i \rVert^2 &= \lVert \tilde{b}_i \rVert^2 + \mu_{i,1}^2\lVert \tilde{b}_1 \rVert^2 + \cdots \\
&\quad + \mu_{i,i-1}^2\lVert \tilde{b}_{i-1} \rVert^2 \\
&\le A + (k - 1)k4^{k-1}A^k \\
&\le k^2 4^{k-1}A^k
\end{aligned}
$$
이다. 마지막은 $1 \le k4^{k-1}A^{k-1}$이기 때문이다. 배수 $m$은 $s \le k - 2$인 $s$걸음 뒤에 정하므로 $|m| \le 2^sB + \frac{1}{2} \le 2^{s+1}B \le 2^{k-1}B$이고, 제곱하면 둘째 부등식이다. 크기 줄이기의 밖에서 얻는 기저에서는 (2)에 의해 $\lVert b_i \rVert^2 \le kA \le k^24^{k-1}A^k$이다.

**4의 증명.** $k \le 2^{k-1}$이므로 $k^2 \le 4^{k-1}$이다. 이것과 $A \ge 1$을 쓴다. (1)에 의해 $D_i \le A^k \le H$이다. (3)에 의해 $m^2 \le k4^{k-1}A^{k-1} \le H^2$이고 $\lVert b_i \rVert^2 \le 4^{2(k-1)}A^k \le H^2$이다. $b_i$의 성분의 절댓값은 $\lVert b_i \rVert$ 이하이다. $j < i$이면 $D_j = D_{j-1}\lVert \tilde{b}_j \rVert^2$이므로
$$
\begin{aligned}
(D_j\mu_{i,j})^2 &\le D_j^2\,\frac{\lVert b_i \rVert^2}{\lVert \tilde{b}_j \rVert^2} \\
&= D_jD_{j-1}\lVert b_i \rVert^2 \\
&\le A^{2k} \cdot 4^{2(k-1)}A^k \le H^2
\end{aligned}
$$
이다. $D_j\mu_{i,j}$가 정수라는 것은 그람슈미트 (5)의 (iii)이다.

정수 $N \ge 1$이 $N \le H$이고 이진법으로 $d$자리이면 $2^{d-1} \le N \le H = 2^{2(k-1)}A^{2k}$이다. 로그를 취하면([[laws-of-logarithm|로그의 성질]]의 (1), (3))
$$
\begin{aligned}
d - 1 &\le 2(k - 1) + 2k\,\frac{\ln A}{\ln 2}
\end{aligned}
$$
이고, 따라서 $d$는 진술의 한계 이하이다. $N = 0$이면 한 자리이고 한계는 $2k$ 이상이므로 역시 성립한다.
:::

## 예시와 반례

:::example[도중에 길어지는 $(10, 0, 0)$, $(-5, 1, 0)$, $(0, 50, 1)$]
그람–슈미트 열은 $(10, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$이고 $\mu_{2,1} = -\frac{1}{2}$, $\mu_{3,1} = 0$, $\mu_{3,2} = 50$입니다. $\mu_{2,1} + \frac{1}{2} = 0$이므로 둘째 벡터는 그대로입니다. 셋째 벡터에서 둘째의 $50$배를 빼면 $(250, 0, 1)$이고, 노름의 제곱이 $2501$에서 $62501$로 커집니다. 이어서 첫째의 $25$배를 빼면 $(0, 0, 1)$로 줄어듭니다. (3)의 한계는 $A = 2501$, $k = 3$에서 $144 \cdot 2501^3$이므로 여유가 많습니다.
:::

:::counterexample[정수 격자가 아닌 $\bigl(\frac{1}{1000}, 0\bigr)$, $(1, 1)$]
노름의 제곱이 모두 $2$ 이하이므로 $A = 2$로 둘 수 있습니다. 그런데 $\mu_{2,1} = 1000$이어서 첫 걸음의 배수는 $m = 1000$이고, $k = 2$, $A = 2$일 때 (3)이 말하는 $m^2 \le 16$을 만족하지 않습니다. $D_1 = \frac{1}{1000000}$이 $1$보다 작기 때문입니다. 격자를 $1000$배 하면 정수 격자가 되지만 그때는 $A$도 $2000000$으로 커집니다.
:::

## 확인 질문

:::check[$k = 10$이고 처음 벡터의 노름의 제곱이 $2^{20}$ 이하이면 도중의 정수는 이진법으로 몇 자리를 넘지 않는가?]
(4)에 $k = 10$, $A = 2^{20}$을 넣으면 $2 \cdot 10 \cdot (1 + 20) = 420$자리입니다.
:::

:::check[(1)의 $D_i \ge 1$은 (3)의 증명에서 어디에 쓰이는가?]
$\frac{1}{\lVert \tilde{b}_j \rVert^2} = \frac{D_{j-1}}{D_j} \le D_{j-1}$에 쓰입니다. $\lVert \tilde{b}_j \rVert$ 자체는 $1$보다 작을 수 있습니다. 예를 들어 $(100, 1)$, $(1, 0)$의 $\tilde{b}_2$의 노름의 제곱은 $\frac{1}{10001}$이고, 이때 $D_1 = 10001$, $D_2 = 1$입니다.
:::
