---
title: 가장 짧은 벡터 문제와 가장 가까운 벡터 문제
title_en: The Shortest and Closest Vector Problems
aliases: [SVP, CVP, 최단 벡터 문제, 최근접 벡터 문제, 격자의 계산 문제, shortest vector problem, closest vector problem]
kind: definition
field: computer-science
msc: ["68Q17", "11H06", "11Y16"]
level: undergrad
summary: "정수행렬로 주어진 격자에서 0 이 아닌 가장 짧은 원소를 찾는 문제와, 주어진 점에 가장 가까운 원소를 찾는 문제를 정한다. 배수 γ 까지의 어림과 예, 아니요로 답하는 꼴도 정하고, 입력을 단어로 적는 법을 약속한다."
proof: full
requires: [standard-inner-product, lattice-in-rn, successive-minima, subset-sum-problem, lll-reduced-basis, nearest-plane-algorithm, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-function]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec02, SVP 의 정의와 근사, lec02 - SVP, Gram--Schmidt, LLL.tex:37–69; lec07, CVP 의 판정하는 꼴, lec07 - (non-)NP-Hardness of SVP, CVP.tex:35–40"
    checked: original
    note: "출처는 어림의 배수를 차원의 함수로 두고, 판정하는 꼴을 거리가 d 이하인 것과 배수 곱하기 d 보다 큰 것을 가리는 문제로 정한다. 이 항목의 판정하는 꼴은 배수가 1 인 경우이고, 자료를 모두 정수로 하며 거리 대신 거리의 제곱을 준다. lec02 도 정수 격자에서 거리의 제곱을 자연수로 줄 수 있다고 각주에 적는다. 입력을 단어로 적는 법은 부분집합의 합 문제의 수의 목록에 맞추어 정했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수이고 $\mathbb{R}^N$에는 [[standard-inner-product|표준내적]]과 그 노름을 준다. $B$는 성분이 모두 정수이고 $\det B \ne 0$인 $N \times N$ 행렬이다. $B$의 열을 $\mathbb{Z}$-기저로 하는 [[lattice-in-rn|ℝⁿ 의 격자]] $\{Bz : z \in \mathbb{Z}^N\}$을 $\mathfrak{L}(B)$로 쓴다. $\lambda_1$과 가장 짧은 벡터는 [[successive-minima|연속 최소]]의 것이다. $t \in \mathbb{R}^N$에서 $\mathfrak{L}(B)$까지의 거리를
$$
\begin{aligned}
&\operatorname{dist}(t, \mathfrak{L}(B)) \\
&\quad = \min\{\lVert x - t \rVert : x \in \mathfrak{L}(B)\}
\end{aligned}
$$
로 쓴다. 아래 (2)에 의해 이 최솟값은 있다. $\gamma \ge 1$은 실수이다.

**찾는 문제.**

- **가장 짧은 벡터 문제**(shortest vector problem, SVP)는 $B$가 주어질 때 $\mathfrak{L}(B)$의 가장 짧은 벡터를 찾는 문제이다. $x \in \mathfrak{L}(B)$가 $0$이 아니고 $\lVert x \rVert \le \gamma\lambda_1(\mathfrak{L}(B))$이면 $x$를 이 문제의 **$\gamma$배 어림해**라 한다.
- **가장 가까운 벡터 문제**(closest vector problem, CVP)는 $B$와 $t$가 주어질 때 $\lVert x - t \rVert = \operatorname{dist}(t, \mathfrak{L}(B))$인 $x \in \mathfrak{L}(B)$를 찾는 문제이다. $x \in \mathfrak{L}(B)$가 $\lVert x - t \rVert \le \gamma\operatorname{dist}(t, \mathfrak{L}(B))$를 만족하면 $x$를 이 문제의 **$\gamma$배 어림해**라 한다.

**정수 자료의 부호.** 수는 $0$ 이상인 정수이고, 수의 목록의 부호 $\operatorname{nums}$는 [[subset-sum-problem|부분집합의 합 문제]]의 것이다. 정수 $z$에 대하여 $z^{+} = \max(z, 0)$, $z^{-} = \max(-z, 0)$으로 두면 $z = z^{+} - z^{-}$이다. 정수 $z_1, \dots, z_l$의 **부호**를
$$
\begin{aligned}
&\operatorname{ints}(z_1, \dots, z_l) \\
&\quad = \operatorname{nums}(z_1^{+}, z_1^{-}, \dots, z_l^{+}, z_l^{-})
\end{aligned}
$$
로 정한다. $C$가 $(i, j)$ 성분이 정수 $c_{i,j}$인 $N \times N$ 행렬(행렬식이 $0$이어도 된다)이고 $t \in \mathbb{Z}^N$이며 $d$가 수일 때, 단어 $\operatorname{nums}(d)$ 뒤에
$$
\begin{aligned}
\operatorname{ints}(&t_1, \dots, t_N, \\
&c_{1,1}, \dots, c_{1,N}, \\
&\dots, c_{N,1}, \dots, c_{N,N})
\end{aligned}
$$
을 이어 붙인 것을 $\langle C, t, d \rangle \in \{0, 1, \#\}^*$으로 쓴다.

**판정하는 문제.** $\{0, 1, \#\}$ 위의 두 언어를 다음과 같이 정한다. 두 곳에서 $N$은 모든 자연수, $B$는 $\det B \ne 0$인 모든 $N \times N$ 정수행렬이다.

- $\mathrm{CVP}$는 $\lVert x - t \rVert^2 \le d$인 $x \in \mathfrak{L}(B)$가 있는 $\langle B, t, d \rangle$($t \in \mathbb{Z}^N$, $d$는 수) 전체의 언어이다.
- $\mathrm{SVP}$는 $\lVert x \rVert^2 \le d$이고 $x \ne 0$인 $x \in \mathfrak{L}(B)$가 있는 $\langle B, 0, d \rangle$($d$는 수) 전체의 언어이다.

다음이 성립한다.

1. (부호)
   - (i) $N$, $C$, $t$, $d$는 $\langle C, t, d \rangle$에서 하나로 정해진다. 이 단어는 항의 개수가 $1 + 2N + 2N^2$인 목록이다.
   - (ii) $\langle C, t, d \rangle$의 꼴인 단어 전체의 언어는 $\mathsf{P}$에 속한다. 또 $y = \langle C, t, d \rangle$이면 값이 $1^N$이고 $y$가 이 꼴이 아니면 값이 $\varepsilon$인 함수는 $\mathsf{FP}$의 원소이다.
2. (답이 있다) $\mathfrak{L}(B)$에는 가장 짧은 벡터가 있고 그 노름은 $\lambda_1(\mathfrak{L}(B))$이다. 모든 $t \in \mathbb{R}^N$에서 $\operatorname{dist}(t, \mathfrak{L}(B))$를 이루는 $x \in \mathfrak{L}(B)$가 있다.
3. (판정과 최솟값) $d$가 수이고 $t \in \mathbb{Z}^N$이라 하자. $\langle B, 0, d \rangle \in \mathrm{SVP}$인 것은 정확히 $\lambda_1(\mathfrak{L}(B))^2 \le d$일 때이고, $\langle B, t, d \rangle \in \mathrm{CVP}$인 것은 정확히 $\operatorname{dist}(t, \mathfrak{L}(B))^2 \le d$일 때이다. $\lambda_1(\mathfrak{L}(B))^2$은 자연수이고 $\operatorname{dist}(t, \mathfrak{L}(B))^2$은 수이다.
4. (LLL 이 주는 어림해) $b_1, \dots, b_N$이 $\mathfrak{L}(B)$의 [[lll-reduced-basis|LLL 축소 기저]]라 하자. $b_1$은 가장 짧은 벡터 문제의 $2^{(N-1)/2}$배 어림해이다. $t \in \mathbb{R}^N$이고 $x$가 이 기저에 대한 [[nearest-plane-algorithm|가까운 평면 알고리즘]]의 결과이면 $x$는 가장 가까운 벡터 문제의 $2^{N/2}$배 어림해이다.
:::

:::english
$N$ is a natural number and $\mathbb{R}^N$ carries the standard inner product and its norm. $B$ is an $N \times N$ matrix with integer entries and $\det B \ne 0$. The lattice $\{Bz : z \in \mathbb{Z}^N\}$ in $\mathbb{R}^N$ whose $\mathbb{Z}$-basis is formed by the columns of $B$ is written $\mathfrak{L}(B)$. $\lambda_1$ and shortest vectors are as in the entry on successive minima. The distance from $t \in \mathbb{R}^N$ to $\mathfrak{L}(B)$ is
$$
\begin{aligned}
&\operatorname{dist}(t, \mathfrak{L}(B)) \\
&\quad = \min\{\lVert x - t \rVert : x \in \mathfrak{L}(B)\}.
\end{aligned}
$$
The minimum exists by (2) below. $\gamma \ge 1$ is a real number.

**Search problems.**

- The **shortest vector problem** (SVP) asks, given $B$, for a shortest vector of $\mathfrak{L}(B)$. A nonzero $x \in \mathfrak{L}(B)$ with $\lVert x \rVert \le \gamma\lambda_1(\mathfrak{L}(B))$ is called a **$\gamma$-approximate solution**.
- The **closest vector problem** (CVP) asks, given $B$ and $t$, for $x \in \mathfrak{L}(B)$ with $\lVert x - t \rVert = \operatorname{dist}(t, \mathfrak{L}(B))$. An $x \in \mathfrak{L}(B)$ with $\lVert x - t \rVert \le \gamma\operatorname{dist}(t, \mathfrak{L}(B))$ is called a **$\gamma$-approximate solution**.

**Codes of integer data.** A number is an integer $\ge 0$, and $\operatorname{nums}$ is the code of a list of numbers from the entry on the subset sum problem. For an integer $z$ put $z^{+} = \max(z, 0)$ and $z^{-} = \max(-z, 0)$, so that $z = z^{+} - z^{-}$. The **code** of integers $z_1, \dots, z_l$ is
$$
\begin{aligned}
&\operatorname{ints}(z_1, \dots, z_l) \\
&\quad = \operatorname{nums}(z_1^{+}, z_1^{-}, \dots, z_l^{+}, z_l^{-}).
\end{aligned}
$$
If $C$ is an $N \times N$ matrix with integer $(i, j)$ entries $c_{i,j}$ (its determinant may be $0$), $t \in \mathbb{Z}^N$ and $d$ is a number, then $\langle C, t, d \rangle \in \{0, 1, \#\}^*$ denotes the word $\operatorname{nums}(d)$ followed by
$$
\begin{aligned}
\operatorname{ints}(&t_1, \dots, t_N, \\
&c_{1,1}, \dots, c_{1,N}, \\
&\dots, c_{N,1}, \dots, c_{N,N}).
\end{aligned}
$$

**Decision problems.** Two languages over $\{0, 1, \#\}$ are defined as follows. In both, $N$ ranges over all natural numbers and $B$ over all $N \times N$ integer matrices with $\det B \ne 0$.

- $\mathrm{CVP}$ is the language of all $\langle B, t, d \rangle$ ($t \in \mathbb{Z}^N$, $d$ a number) for which there is $x \in \mathfrak{L}(B)$ with $\lVert x - t \rVert^2 \le d$.
- $\mathrm{SVP}$ is the language of all $\langle B, 0, d \rangle$ ($d$ a number) for which there is $x \in \mathfrak{L}(B)$ with $\lVert x \rVert^2 \le d$ and $x \ne 0$.

The following hold.

1. (Codes)
   - (i) $N$, $C$, $t$, $d$ are determined by $\langle C, t, d \rangle$. This word is a list with $1 + 2N + 2N^2$ terms.
   - (ii) The language of all words of the form $\langle C, t, d \rangle$ belongs to $\mathsf{P}$. The function whose value is $1^N$ if $y = \langle C, t, d \rangle$ and $\varepsilon$ if $y$ is not of this form is an element of $\mathsf{FP}$.
2. (Solutions exist) $\mathfrak{L}(B)$ has a shortest vector, and its norm is $\lambda_1(\mathfrak{L}(B))$. For every $t \in \mathbb{R}^N$ there is $x \in \mathfrak{L}(B)$ attaining $\operatorname{dist}(t, \mathfrak{L}(B))$.
3. (Decision and minimum) Let $d$ be a number and $t \in \mathbb{Z}^N$. Then $\langle B, 0, d \rangle \in \mathrm{SVP}$ if and only if $\lambda_1(\mathfrak{L}(B))^2 \le d$, and $\langle B, t, d \rangle \in \mathrm{CVP}$ if and only if $\operatorname{dist}(t, \mathfrak{L}(B))^2 \le d$. $\lambda_1(\mathfrak{L}(B))^2$ is a natural number and $\operatorname{dist}(t, \mathfrak{L}(B))^2$ is a number.
4. (Approximate solutions from LLL) Let $b_1, \dots, b_N$ be an LLL-reduced basis of $\mathfrak{L}(B)$. Then $b_1$ is a $2^{(N-1)/2}$-approximate solution of the shortest vector problem. If $t \in \mathbb{R}^N$ and $x$ is the output of the nearest plane algorithm for this basis, then $x$ is a $2^{N/2}$-approximate solution of the closest vector problem.
:::

## 직관

격자를 그림으로 그리면 원점에 가장 가까운 점은 눈으로 찾을 수 있습니다. 그런데 문제에 주어지는 것은 그림이 아니라 $\mathbb{Z}$-기저이고, 그 기저가 아주 길고 비스듬할 수 있습니다. 차원이 커지면 기저의 어떤 정수 계수 일차결합이 짧은지를 하나하나 살펴보는 일도 감당하기 어렵습니다.

두 문제는 닮았지만 다릅니다. 가장 가까운 벡터 문제에 $t = 0$을 넣으면 답은 언제나 $0$이므로, 가장 짧은 벡터 문제가 되지 않습니다. 가장 짧은 벡터 문제에는 $0$이 아니라는 조건이 들어 있습니다.

판정하는 문제에서는 자료를 모두 정수로 하고 거리 대신 거리의 제곱을 씁니다. 그러면 제곱근을 적을 일이 없습니다. (3)에 의해 $d$를 하나씩 바꾸어 물으면 최솟값의 제곱을 알아낼 수 있습니다.

(4)의 배수는 차원 $N$에만 따르고 행렬의 성분의 크기에는 따르지 않습니다. 그러나 $N$이 크면 매우 큰 수입니다.

## 증명

:::idea
부호의 항의 개수에서 $N$을 읽습니다. 최솟값이 있다는 것은 공 안에 격자의 원소가 유한 개라는 것에서 나옵니다.
:::

:::hint
$N < N'$이면 $1 + 2N + 2N^2$과 $1 + 2N' + 2N'^2$ 가운데 어느 것이 큽니까?
:::

:::proof
[[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO"를 붙여 인용한다. $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]]의 것이다. 합성, 경우 나누기, 논리 연산과 대입(CL (1)–(4))은 다시 적지 않고 쓴다.

**1의 증명.** (i) $\operatorname{nums}(d)$의 항은 $1$개이고 $\operatorname{ints}(z_1, \dots, z_l)$의 항은 $2l$개이므로 항의 개수는 $1 + 2(N + N^2)$이다. 이 값은 $N$이 커지면 커지므로 $N$이 정해진다. 부분집합의 합 문제의 (1)의 (i)에 의해 항으로 적힌 수가 정해지고, $z = z^{+} - z^{-}$이므로 정수들도 정해진다.

(ii) $y \in \{0, 1, \#\}^*$의 항의 개수를 적은 $1^m$은 LO (1)의 (ii)로 얻는다. $N \ge 1$이고 $m = 1 + 2N + 2N^2$이면 $N \le m \le |y|$이다. $1^i$에서 $1^{1 + 2i + 2i^2}$을 얻는 것은 BF (2)이므로, "$i \ge 1$이고 $m = 1 + 2i + 2i^2$이다"는 다항 시간 관계이고, LO (4)의 (i)과 LO (5)의 (i)에 의해 $i \le |y|$인 범위에 그런 $i$가 있는지 판정하고 있으면 $1^i$을 얻을 수 있다. $y$가 $\langle C, t, d \rangle$의 꼴인 것은 정확히, 그런 $i$가 있고, $y$가 수의 목록의 부호이며, $1 \le l \le i + i^2$인 모든 $l$에서 $2l$번째 항과 $2l + 1$번째 항 가운데 $\varepsilon$인 것이 있을 때이다. $z^{+}$과 $z^{-}$ 가운데 하나는 $0$이고, 거꾸로 수 $p$, $q$ 가운데 하나가 $0$이면 $z = p - q$에서 $z^{+} = p$, $z^{-} = q$이기 때문이다. 둘째 조건은 부분집합의 합 문제의 (1)의 (i)로, 셋째 조건은 LO (1)의 (iii)과 LO (4)의 (i)로 판정한다.

**2의 증명.** 앞의 문장은 연속 최소의 (6)의 (i)이다. $t \in \mathbb{R}^N$이면 $D = \{x \in \mathbb{R}^N : \lVert x - t \rVert \le \lVert t \rVert\}$은 유계이므로, ℝⁿ 의 격자의 (3)에 의해 $\mathfrak{L}(B) \cap D$는 유한집합이고 $0$을 원소로 가진다. 그 가운데 $\lVert x - t \rVert$가 가장 작은 $x$를 잡으면, $D$에 들지 않는 $\mathfrak{L}(B)$의 원소는 $t$에서 $\lVert t \rVert$보다 멀리 있으므로 $x$가 최솟값을 이룬다.

**3의 증명.** (2)에 의해 최솟값을 이루는 원소가 있으므로, 거리의 제곱이 $d$ 이하인 원소가 있는 것은 최솟값의 제곱이 $d$ 이하인 것과 같다. $B$의 성분이 정수이므로 $\mathfrak{L}(B) \subseteq \mathbb{Z}^N$이고, 정수벡터의 노름의 제곱은 $0$ 이상인 정수이며 $0$이 아닌 정수벡터이면 자연수이다.

**4의 증명.** LLL 축소 기저의 (2)에서 $x$를 가장 짧은 벡터로 잡으면 $\lVert b_1 \rVert^2 \le 2^{N-1}\lambda_1(\mathfrak{L}(B))^2$이다. 가까운 평면 알고리즘의 (2)에서 $y$를 $\operatorname{dist}(t, \mathfrak{L}(B))$를 이루는 원소로 잡으면 $\lVert t - x \rVert^2 \le 2^N\operatorname{dist}(t, \mathfrak{L}(B))^2$이다.
:::

## 예시와 반례

:::example[$2 \times 2$ 행렬의 부호]
$B = \begin{pmatrix} 2 & -1 \\ 0 & 3 \end{pmatrix}$, $t = (1, -4)$, $d = 5$라 합시다. $N = 2$이므로 항은 $13$개이고, 적을 수는 차례로 $5$, $1$, $0$, $0$, $4$, $2$, $0$, $0$, $1$, $0$, $0$, $3$, $0$입니다. $0$은 빈 항으로 적으므로 부호는
$$
\mathtt{101\#1\#\#\#100\#10\#\#\#1\#\#\#11\#\#}
$$
입니다. $\mathfrak{L}(B)$의 원소 $(1, -3)$은 $t$와 거리가 $1$이므로 이 부호는 $\mathrm{CVP}$에 속합니다.
:::

:::example[$(14, 9)$와 $(11, 8)$로 준 격자]
열이 $(14, 9)$, $(11, 8)$인 행렬을 $B$라 합시다. 두 열은 길지만 $(14, 9) - (11, 8) = (3, 1)$이 이 격자에 있습니다. $(3, 1)$, $(-1, 4)$도 이 격자의 $\mathbb{Z}$-기저이고 LLL 축소 기저입니다. $a(3, 1) + b(-1, 4)$의 노름의 제곱은 $10a^2 + 2ab + 17b^2$이고, $b \ne 0$이면 $16b^2$ 이상이므로 가장 짧은 벡터는 $\pm(3, 1)$입니다. 따라서 $\langle B, 0, d \rangle \in \mathrm{SVP}$인 것은 정확히 $d \ge 10$일 때입니다.
:::

:::counterexample[정수가 아닌 성분: 열이 $1$과 $\sqrt{2}$인 $1 \times 2$ 행렬]
열이 일차종속이고 성분이 정수가 아니면 정수 계수 일차결합 전체가 격자가 아닐 수 있습니다. $\{a + b\sqrt{2} : a, b \in \mathbb{Z}\}$에는 $(\sqrt{2} - 1)^j$이 모두 들어 있어 $0$이 아닌 원소가 아무리 작아도 됩니다. 이때 $0$이 아닌 가장 짧은 원소가 없습니다. 이 항목은 정수행렬이고 $\det B \ne 0$인 것만 다루므로 이런 일이 없습니다.
:::

## 확인 질문

:::check[$t \in \mathfrak{L}(B)$이면 $\langle B, t, d \rangle$은 언제 $\mathrm{CVP}$에 속하는가?]
모든 수 $d$에서 속합니다. $x = t$로 두면 거리가 $0$이기 때문입니다.
:::

:::check[가장 짧은 벡터 문제의 $1$배 어림해는 무엇인가?]
$0$이 아니고 노름이 $\lambda_1(\mathfrak{L}(B))$ 이하인 원소이므로 바로 가장 짧은 벡터입니다. $\gamma$가 커지면 조건이 느슨해집니다.
:::
