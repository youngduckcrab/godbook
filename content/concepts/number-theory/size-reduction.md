---
title: 크기 줄이기
title_en: Size Reduction of a Lattice Basis
aliases: [크기가 줄어든 기저, 격자 기저의 크기 줄이기, size-reduced basis, size reduction]
kind: theorem
field: number-theory
msc: ["11H55", "11Y16"]
level: undergrad
summary: "ℤ-기저의 뒤쪽 벡터에서 앞쪽 벡터의 정수배를 빼면 그람–슈미트 열은 그대로 두고 계수 μ 만 바꿀 수 있다. 가까운 앞 벡터부터 거꾸로 내려가며 빼면 모든 μ 의 절댓값이 1/2 이하가 된다."
proof: full
requires: [lattice-in-a-subspace, gram-schmidt-of-a-lattice-basis, floor-function, orthogonal-projection, orthonormal-list]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec03, The LLL Algorithm 절의 SizeReduce 와 보조정리, lec03 - LLL Algorithm.tex:82–119"
    checked: original
    note: "(1)과 (2)가 출처의 보조정리이다. 출처는 기저의 행렬에 대각성분이 1 인 위삼각행렬을 곱하는 것으로 한 걸음을 설명하고, 여기서는 벡터의 식으로 쓴다. 출처도 한 열 안에서 위로 올라가며 고쳐야 한다고 적는다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장, chapter02-basis-reduction.tex:381–389, 연습문제 4(a)(708–711)"
    checked: original
    note: "출처는 크기 줄이기의 자세한 분석을 연습문제로 두고, 어떤 순서로 처리하는지 주의하라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $k = \dim W \ge 1$인 $\mathbb{R}^n$의 부분공간이며, $M$은 $W$의 [[lattice-in-a-subspace|격자]]이고 $b_1, \dots, b_k$는 $M$의 $\mathbb{Z}$-기저이다. $\tilde{b}_1, \dots, \tilde{b}_k$와 $\mu_{i,j}$는 [[gram-schmidt-of-a-lattice-basis|이 ℤ-기저의 그람–슈미트 열]]과 그 계수이고, $\lfloor \cdot \rfloor$는 [[floor-function|바닥 함수]]이다.

**크기가 줄어든 기저.** $\mathbb{Z}$-기저 $b_1, \dots, b_k$의 **크기가 줄어들었다**(size-reduced)는 것은 정확히 $1 \le j < i \le k$인 모든 $i$, $j$에서 $|\mu_{i,j}| \le \frac{1}{2}$이라는 뜻이다.

다음이 성립한다.

1. (한 걸음) $1 \le j < i \le k$이고 $m$이 정수라 하자. $b_i$를 $b_i - mb_j$로 바꾸고 나머지는 그대로 둔 열은 $M$의 $\mathbb{Z}$-기저이고, 그 그람–슈미트 열은 $\tilde{b}_1, \dots, \tilde{b}_k$ 그대로이다. 계수는 $i$번째 행의 $\mu_{i,1}, \dots, \mu_{i,j}$만 바뀔 수 있고, 새 값은 $\mu_{i,j} - m$과 $\mu_{i,l} - m\mu_{j,l}$($1 \le l < j$)이다.
2. (크기 줄이기) $i = 2, 3, \dots, k$의 차례로, 각 $i$에서는 $j = i - 1, i - 2, \dots, 1$의 차례로, 그때의 계수 $\mu_{i,j}$로 정한 $m = \bigl\lfloor \mu_{i,j} + \frac{1}{2} \bigr\rfloor$에 대하여 (1)의 한 걸음을 한다. 이 $\frac{k(k-1)}{2}$걸음을 **크기 줄이기**(size reduction)라 한다. 끝에 얻는 열은 크기가 줄어든 $M$의 $\mathbb{Z}$-기저이고, 모든 계수가 $-\frac{1}{2}$ 이상 $\frac{1}{2}$ 미만이며, 그람–슈미트 열은 $\tilde{b}_1, \dots, \tilde{b}_k$ 그대로이다.
3. (길이) $b_1, \dots, b_k$의 크기가 줄어들었으면 모든 $i$에서
   $$
   \begin{aligned}
   \lVert b_i \rVert^2 &\le \lVert \tilde{b}_i \rVert^2 \\
   &\quad + \frac{1}{4}\bigl(\lVert \tilde{b}_1 \rVert^2 + \cdots \\
   &\qquad + \lVert \tilde{b}_{i-1} \rVert^2\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
$n$ is a natural number, $W$ is a subspace of $\mathbb{R}^n$ with $k = \dim W \ge 1$, $M$ is a lattice in $W$, and $b_1, \dots, b_k$ is a $\mathbb{Z}$-basis of $M$. $\tilde{b}_1, \dots, \tilde{b}_k$ and $\mu_{i,j}$ are its Gram–Schmidt sequence and the coefficients, and $\lfloor \cdot \rfloor$ is the floor function.

**Size-reduced bases.** The $\mathbb{Z}$-basis $b_1, \dots, b_k$ is **size-reduced** if and only if $|\mu_{i,j}| \le \frac{1}{2}$ for all $i$, $j$ with $1 \le j < i \le k$.

The following hold.

1. (One step) Let $1 \le j < i \le k$ and let $m$ be an integer. The sequence obtained by replacing $b_i$ with $b_i - mb_j$ and keeping the others is a $\mathbb{Z}$-basis of $M$, and its Gram–Schmidt sequence is again $\tilde{b}_1, \dots, \tilde{b}_k$. Among the coefficients only $\mu_{i,1}, \dots, \mu_{i,j}$ in the $i$th row can change; the new values are $\mu_{i,j} - m$ and $\mu_{i,l} - m\mu_{j,l}$ ($1 \le l < j$).
2. (Size reduction) In the order $i = 2, 3, \dots, k$, and for each $i$ in the order $j = i - 1, i - 2, \dots, 1$, perform the step (1) with $m = \bigl\lfloor \mu_{i,j} + \frac{1}{2} \bigr\rfloor$, where $\mu_{i,j}$ is the coefficient at that moment. These $\frac{k(k-1)}{2}$ steps are called **size reduction**. The resulting sequence is a size-reduced $\mathbb{Z}$-basis of $M$, all its coefficients are at least $-\frac{1}{2}$ and less than $\frac{1}{2}$, and its Gram–Schmidt sequence is again $\tilde{b}_1, \dots, \tilde{b}_k$.
3. (Lengths) If $b_1, \dots, b_k$ is size-reduced, then for all $i$
   $$
   \begin{aligned}
   \lVert b_i \rVert^2 &\le \lVert \tilde{b}_i \rVert^2 \\
   &\quad + \frac{1}{4}\bigl(\lVert \tilde{b}_1 \rVert^2 + \cdots \\
   &\qquad + \lVert \tilde{b}_{i-1} \rVert^2\bigr).
   \end{aligned}
   $$
:::

## 직관

평면에서 $b_2$에 $b_1$의 정수배를 더하면 $b_2$의 끝점은 $b_1$과 나란한 직선 위를 $\lVert b_1 \rVert$의 간격으로 옮겨 다닙니다. 그 가운데 $b_1$에 수직인 방향에 가장 가까운 것을 고르면, 옆으로 치우친 정도가 $b_1$의 절반을 넘지 않습니다. 높이 $\tilde{b}_2$는 처음부터 끝까지 같습니다.

벡터가 많으면 순서가 문제입니다. $b_i$에서 $b_j$를 빼면 $\tilde{b}_j$ 방향의 치우침만 고쳐지는 것이 아니라, $b_j$ 자신이 가진 $\tilde{b}_1, \dots, \tilde{b}_{j-1}$ 방향의 성분도 함께 빠집니다. 번호가 $j$보다 큰 방향은 건드리지 않습니다. 그래서 큰 번호부터 고치면 한 번 고친 것이 다시 흐트러지지 않습니다.

크기 줄이기만으로 짧은 벡터가 나오지는 않습니다. 첫 벡터 $b_1$은 전혀 바뀌지 않기 때문입니다.

## 증명

:::idea
$b_i$에 더하는 것은 $E_{i-1}$의 원소뿐이므로 $E_{i-1}$에서 잰 높이는 바뀌지 않습니다. 계수는 $b_i - mb_j$와 $\tilde{b}_l$의 내적으로 바로 계산합니다.
:::

:::hint
$\langle b_j, \tilde{b}_l \rangle$은 $l > j$일 때, $l = j$일 때, $l < j$일 때 각각 얼마입니까?
:::

:::proof
$0 \le i \le k$일 때 $E_i = \operatorname{span}(b_1, \dots, b_i)$로 쓴다.

**1의 증명.** 새 열을 $b'_1, \dots, b'_k$라 하자. $b'_i = b_i - mb_j$이고 $b_i = b'_i + mb'_j$이므로, 두 열은 서로의 정수 계수 일차결합이다. 행렬로 쓰면 $k \times k$ 단위행렬의 $(j, i)$ 성분을 $-m$으로 바꾼 정수행렬 $Q$를 곱한 것이고, $m$을 $-m$으로 바꾼 행렬이 $Q$의 역행렬이므로 $Q \in GL_k(\mathbb{Z})$이다. 따라서 [[lattice-in-a-subspace|부분공간의 격자]]의 (1)의 (iii)에 의해 새 열은 $M$의 $\mathbb{Z}$-기저이다.

$j < i$이므로 $b_j \in E_{i-1}$이고, 모든 $p$에서 $\operatorname{span}(b'_1, \dots, b'_p) = E_p$이다. 그람–슈미트 열의 $p$번째 항은 $p$번째 벡터에서 그것의 $E_{p-1}$로의 직교사영을 뺀 것이다. $p \ne i$이면 벡터와 부분공간이 모두 그대로이므로 $\tilde{b}_p$도 그대로이다. $p = i$이면, $b_i = \tilde{b}_i + y$($y \in E_{i-1}$, $\tilde{b}_i \perp E_{i-1}$)에서 $b'_i = \tilde{b}_i + (y - mb_j)$이고 $y - mb_j \in E_{i-1}$이므로, [[orthogonal-projection|직교사영]]의 (1)의 유일성에 의해 새 항도 $\tilde{b}_i$이다.

따라서 $p \ne i$이면 $p$번째 행의 계수는 그대로이다. $1 \le l < i$이면 $i$번째 행의 새 계수는
$$
\begin{aligned}
&\frac{\langle b_i - mb_j, \tilde{b}_l \rangle}{\lVert \tilde{b}_l \rVert^2} \\
&\quad = \mu_{i,l} - m\,\frac{\langle b_j, \tilde{b}_l \rangle}{\lVert \tilde{b}_l \rVert^2}
\end{aligned}
$$
이다. $l > j$이면 $b_j \in E_{l-1}$이므로 $\langle b_j, \tilde{b}_l \rangle = 0$이고 계수는 그대로이다. $l = j$이면 $b_j - \tilde{b}_j \in E_{j-1}$이므로 $\langle b_j, \tilde{b}_j \rangle = \lVert \tilde{b}_j \rVert^2$이고 새 값은 $\mu_{i,j} - m$이다. $l < j$이면 새 값은 $\mu_{i,l} - m\mu_{j,l}$이다.

**2의 증명.** (1)에 의해 모든 걸음 뒤의 열은 $M$의 $\mathbb{Z}$-기저이고 그람–슈미트 열은 그대로이다. $(i, j)$에서의 걸음을 마치면 바닥 함수의 (1)에 의해 $m \le \mu_{i,j} + \frac{1}{2} < m + 1$이므로 새 계수 $\mu_{i,j} - m$은 $-\frac{1}{2}$ 이상 $\frac{1}{2}$ 미만이다. 그 뒤의 걸음은 같은 $i$와 더 작은 $j$에서 하거나 더 큰 $i$에서 한다. 앞의 것은 (1)에 의해 $\tilde{b}_j$의 계수를 바꾸지 않고, 뒤의 것은 $i$번째 행을 바꾸지 않는다. 따라서 이 범위는 끝까지 유지된다.

**3의 증명.** $b_i = \tilde{b}_i + \mu_{i,1}\tilde{b}_1 + \cdots + \mu_{i,i-1}\tilde{b}_{i-1}$이고 $\tilde{b}_1, \dots, \tilde{b}_i$는 직교하는 열이므로 [[orthonormal-list|직교하는 열]]의 (3)에 의해
$$
\begin{aligned}
\lVert b_i \rVert^2 &= \lVert \tilde{b}_i \rVert^2 + \mu_{i,1}^2\lVert \tilde{b}_1 \rVert^2 + \cdots \\
&\quad + \mu_{i,i-1}^2\lVert \tilde{b}_{i-1} \rVert^2
\end{aligned}
$$
이다. $\mu_{i,j}^2 \le \frac{1}{4}$을 넣는다.
:::

## 예시와 반례

:::example[작은 번호부터 고친 $(4, 0, 0)$, $(1, 4, 0)$, $(-1, 8, 4)$]
그람–슈미트 열은 $(4, 0, 0)$, $(0, 4, 0)$, $(0, 0, 4)$이고 $\mu_{2,1} = \frac{1}{4}$, $\mu_{3,1} = -\frac{1}{4}$, $\mu_{3,2} = 2$입니다. $j = 1$을 먼저 보면 고칠 것이 없고, 이어서 $j = 2$에서 $m = 2$를 빼면 셋째 벡터는 $(-3, 0, 4)$가 되어 $\mu_{3,1} = -\frac{3}{4}$입니다. 고친 것처럼 보이던 계수가 흐트러졌습니다. (2)의 차례대로 $j = 2$를 먼저 하면 $(-3, 0, 4)$를 얻은 뒤 $j = 1$에서 $m = -1$이므로 셋째 벡터는 $(1, 0, 4)$이고 $\mu_{3,1} = \frac{1}{4}$, $\mu_{3,2} = 0$입니다.
:::

:::counterexample[크기가 줄어들었지만 첫 벡터가 긴 $(10, 0)$, $(4, 1)$]
$\mu_{2,1} = \frac{2}{5}$이므로 크기가 줄어든 기저입니다. 그러나 첫 벡터의 노름은 $10$이고, 이 격자에는 $(10, 0) - 2(4, 1) = (2, -2)$가 있습니다. 더 짧은 벡터를 찾으려면 두 벡터의 차례를 바꾸어야 합니다.
:::

## 확인 질문

:::check[이미 크기가 줄어든 기저에 (2)를 쓰면 그대로인가?]
$\frac{1}{2}$인 계수가 없으면 그대로입니다. $-\frac{1}{2} \le \mu_{i,j} < \frac{1}{2}$이면 $m = 0$이기 때문입니다. $\mu_{i,j} = \frac{1}{2}$이면 $m = 1$이 되어 바뀝니다. $(2, 0)$, $(1, 1)$은 $(2, 0)$, $(-1, 1)$이 됩니다.
:::

:::check[크기가 줄어든 기저의 $b_i$는 $b_i + E$ 가운데 가장 짧은가? 여기서 $E$는 $b_1, \dots, b_{i-1}$의 정수 계수 일차결합 전체이다.]
$i = 2$이면 그렇습니다. $\tilde{b}_1$의 계수의 절댓값이 가장 작기 때문입니다. $i \ge 3$이면 아닐 수 있습니다. $(1, 0, 0)$, $\bigl(\frac{1}{2}, \frac{1}{10}, 0\bigr)$, $\bigl(\frac{1}{2}, \frac{1}{20}, 1\bigr)$은 크기가 줄어들었지만, 셋째에서 둘째를 빼면 $\bigl(0, -\frac{1}{20}, 1\bigr)$로 더 짧습니다.
:::
