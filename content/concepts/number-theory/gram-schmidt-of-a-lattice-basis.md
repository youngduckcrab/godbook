---
title: 격자 기저의 그람–슈미트 열
title_en: Gram–Schmidt Orthogonalization of a Lattice Basis
aliases: [격자의 그람–슈미트 과정, 하다마르 부등식, 격자의 가장 짧은 벡터의 아래쪽 한계, Hadamard inequality, Gram–Schmidt vectors of a lattice basis]
kind: theorem
field: number-theory
msc: ["11H06", "11H55"]
level: undergrad
summary: "격자의 ℤ-기저에 그람–슈미트 과정을 쓴 열의 노름을 모두 곱하면 여부피이고, 그 노름의 최솟값은 0 이 아닌 격자 원소의 노름을 넘지 않는다. 여기서 하다마르 부등식이 나오고, 정수 격자이면 이 열을 적는 데 드는 분모를 앞부분의 그람 행렬식으로 알 수 있다."
proof: full
requires: [subspace, lattice-in-a-subspace, lattice-in-rn, standard-inner-product, linear-combination-and-span, gram-schmidt-process, orthogonal-projection, determinant, orthonormal-list, integral-and-unimodular-lattices, determinant-of-product, determinant-of-transpose, determinant-of-triangular-matrix, integer-matrix-inverse, cramers-rule]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec02, Gram–Schmidt 절의 두 보조정리와 증명, lec02 - SVP, Gram--Schmidt, LLL.tex:204–211, 223–226, 264–303"
    checked: original
    note: "앞의 보조정리가 (2)의 여부피의 식이고 뒤의 것이 (3)의 마지막 문장이다. 출처는 기저의 행렬을 직교행렬, 대각행렬, 대각성분이 1 인 위삼각행렬의 곱으로 쓰고 직교행렬을 단위행렬로 놓는다. 이 항목은 부분공간의 격자까지 다루므로 그람 행렬의 행렬식으로 쓴다. 출처의 첨자는 μ_{i,j} 에서 앞의 것이 작은 번호이고 여기서는 뒤의 것이 작은 번호이다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장, chapter02-basis-reduction.tex:79–142(그람–슈미트와 아래쪽 한계), 372–379(앞부분의 행렬식이 정수), 연습문제 1(680–681)"
    checked: original
    note: "(4)의 (ii)가 연습문제 1 이고 출처는 풀이를 싣지 않았다. (5)의 (i) 가운데 정수 성분의 기저에 대한 것이 372–379 줄의 보조정리의 증명에 있다."
  - ref: afp-lattices
    loc: "LLL.thy:1358(LLL_mu_d_Z), LLL_Number_Bounds.thy:939(LLL_dμ_bound), Gram_Schmidt_2.thy:1596(아다마르 부등식)"
    checked: original
    note: "앞부분의 그람 행렬식과 μ 의 곱이 정수라는 LLL_mu_d_Z 가 (5)의 (iii)에 해당하고, LLL_dμ_bound 는 그 곱의 크기를 어림한다. 이 항목은 (5)의 (iii)을 크라메르 공식으로 증명한다. Gram_Schmidt_2.thy 의 것은 (4)의 (ii)를 실수 정사각행렬의 행렬식에 대해 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $k = \dim W \ge 1$인 $\mathbb{R}^n$의 [[subspace|부분공간]]이며, $M$은 $W$의 [[lattice-in-a-subspace|격자]]이고 $b_1, \dots, b_k$는 $M$의 $\mathbb{Z}$-기저이다. $\mathbb{Z}$-기저와 여부피 $\operatorname{covol}_W$는 그 항목의 것이다. $W = \mathbb{R}^n$이면 $M$은 [[lattice-in-rn|ℝⁿ 의 격자]]이다. 내적은 [[standard-inner-product|표준내적]]이고 $\operatorname{span}$은 [[linear-combination-and-span|생성]]의 것이다. $0 \le i \le k$이면 $E_i = \operatorname{span}(b_1, \dots, b_i)$로 쓴다($E_0 = \{0\}$).

**그람–슈미트 열.** $b_1, \dots, b_k$에 [[gram-schmidt-process|그람–슈미트 과정]]의 (1)을 써서 얻은 직교하는 열을 $\tilde{b}_1, \dots, \tilde{b}_k$로 쓰고 이 $\mathbb{Z}$-기저의 **그람–슈미트 열**이라 한다. 모든 항이 $0$이 아니다. $1 \le j < i \le k$이면
$$
\mu_{i,j} = \frac{\langle b_i, \tilde{b}_j \rangle}{\lVert \tilde{b}_j \rVert^2}
$$
로 둔다. 그러면 $1 \le i \le k$일 때
$$
\begin{aligned}
b_i &= \tilde{b}_i + \mu_{i,1}\tilde{b}_1 + \cdots \\
&\quad + \mu_{i,i-1}\tilde{b}_{i-1}
\end{aligned}
$$
이고, $b_i - \tilde{b}_i$는 $b_i$의 $E_{i-1}$로의 [[orthogonal-projection|직교사영]]이며, $E_i = \operatorname{span}(\tilde{b}_1, \dots, \tilde{b}_i)$이다.

**앞부분의 그람 행렬식.** $1 \le i \le k$이면 $(p, q)$ 성분이 $\langle b_p, b_q \rangle$인 $i \times i$ 행렬의 [[determinant|행렬식]]을 $D_i$로 쓰고, $D_0 = 1$로 둔다.

다음이 성립한다.

1. (좌표) $x = m_1 b_1 + \cdots + m_k b_k$($m_1, \dots, m_k \in \mathbb{R}$)이면 $x = c_1 \tilde{b}_1 + \cdots + c_k \tilde{b}_k$이다. 여기서
   $$
   \begin{aligned}
   c_j &= m_j + \mu_{j+1,j} m_{j+1} + \cdots \\
   &\quad + \mu_{k,j} m_k
   \end{aligned}
   $$
   이고 $c_k = m_k$이며, $\lVert x \rVert^2 = c_1^2 \lVert \tilde{b}_1 \rVert^2 + \cdots + c_k^2 \lVert \tilde{b}_k \rVert^2$이다. 특히 $1 \le l \le k$이고 $i > l$인 모든 $i$에서 $m_i = 0$이면 $c_l = m_l$이고 $i > l$인 모든 $i$에서 $c_i = 0$이다.
2. (여부피) $0 \le i \le k$이면 $D_i = \lVert \tilde{b}_1 \rVert^2 \cdots \lVert \tilde{b}_i \rVert^2 > 0$이다. 또 $\operatorname{covol}_W(M) = \lVert \tilde{b}_1 \rVert \cdots \lVert \tilde{b}_k \rVert$이고 $D_k = \operatorname{covol}_W(M)^2$이다.
3. (아래쪽 한계) $1 \le i \le k$이고 $x \in M$이며 $x \notin E_{i-1}$이면, $\lVert x \rVert \ge \lVert \tilde{b}_l \rVert$이고 $i \le l \le k$인 $l$이 있다. 특히 $0$이 아닌 모든 $x \in M$에서 $\lVert x \rVert$는 $\lVert \tilde{b}_1 \rVert, \dots, \lVert \tilde{b}_k \rVert$ 가운데 가장 작은 것 이상이다.
4. (하다마르 부등식)
   - (i) 모든 $i$에서 $\lVert \tilde{b}_i \rVert \le \lVert b_i \rVert$이고, $\operatorname{covol}_W(M) \le \lVert b_1 \rVert \cdots \lVert b_k \rVert$이다. 등호가 성립하는 것은 정확히 $b_1, \dots, b_k$가 [[orthonormal-list|직교하는 열]]일 때이다.
   - (ii) $A$가 $n \times n$ 행렬이고 그 열이 $a_1, \dots, a_n \in \mathbb{R}^n$이면 $|\det A| \le \lVert a_1 \rVert \cdots \lVert a_n \rVert$이다.
5. (정수 격자) $M$이 [[integral-and-unimodular-lattices|정수 격자]]라 하자.
   - (i) $0 \le i \le k$이면 $D_i$는 자연수이다.
   - (ii) $1 \le i \le k$이면 $D_{i-1}\tilde{b}_i \in M$이다.
   - (iii) $1 \le j < i \le k$이면 $D_j\mu_{i,j}$는 정수이다.
:::

:::english
$n$ is a natural number, $W$ is a subspace of $\mathbb{R}^n$ with $k = \dim W \ge 1$, $M$ is a lattice in $W$, and $b_1, \dots, b_k$ is a $\mathbb{Z}$-basis of $M$. $\mathbb{Z}$-bases and the covolume $\operatorname{covol}_W$ are as in the entry on lattices in a subspace. If $W = \mathbb{R}^n$, then $M$ is a lattice in $\mathbb{R}^n$. The inner product is the standard one, and $\operatorname{span}$ denotes the linear span. For $0 \le i \le k$ write $E_i = \operatorname{span}(b_1, \dots, b_i)$ ($E_0 = \{0\}$).

**The Gram–Schmidt sequence.** The orthogonal sequence obtained from $b_1, \dots, b_k$ by the Gram–Schmidt process is written $\tilde{b}_1, \dots, \tilde{b}_k$ and called the **Gram–Schmidt sequence** of this $\mathbb{Z}$-basis. None of its terms is $0$. For $1 \le j < i \le k$ put
$$
\mu_{i,j} = \frac{\langle b_i, \tilde{b}_j \rangle}{\lVert \tilde{b}_j \rVert^2}.
$$
Then for $1 \le i \le k$
$$
\begin{aligned}
b_i &= \tilde{b}_i + \mu_{i,1}\tilde{b}_1 + \cdots \\
&\quad + \mu_{i,i-1}\tilde{b}_{i-1},
\end{aligned}
$$
$b_i - \tilde{b}_i$ is the orthogonal projection of $b_i$ onto $E_{i-1}$, and $E_i = \operatorname{span}(\tilde{b}_1, \dots, \tilde{b}_i)$.

**Leading Gram determinants.** For $1 \le i \le k$ let $D_i$ be the determinant of the $i \times i$ matrix with $(p, q)$ entry $\langle b_p, b_q \rangle$, and put $D_0 = 1$.

The following hold.

1. (Coordinates) If $x = m_1 b_1 + \cdots + m_k b_k$ ($m_1, \dots, m_k \in \mathbb{R}$), then $x = c_1 \tilde{b}_1 + \cdots + c_k \tilde{b}_k$, where
   $$
   \begin{aligned}
   c_j &= m_j + \mu_{j+1,j} m_{j+1} + \cdots \\
   &\quad + \mu_{k,j} m_k
   \end{aligned}
   $$
   and $c_k = m_k$, and $\lVert x \rVert^2 = c_1^2 \lVert \tilde{b}_1 \rVert^2 + \cdots + c_k^2 \lVert \tilde{b}_k \rVert^2$. In particular, if $1 \le l \le k$ and $m_i = 0$ for all $i > l$, then $c_l = m_l$ and $c_i = 0$ for all $i > l$.
2. (Covolume) For $0 \le i \le k$, $D_i = \lVert \tilde{b}_1 \rVert^2 \cdots \lVert \tilde{b}_i \rVert^2 > 0$. Moreover $\operatorname{covol}_W(M) = \lVert \tilde{b}_1 \rVert \cdots \lVert \tilde{b}_k \rVert$ and $D_k = \operatorname{covol}_W(M)^2$.
3. (Lower bound) If $1 \le i \le k$, $x \in M$ and $x \notin E_{i-1}$, then there is $l$ with $i \le l \le k$ and $\lVert x \rVert \ge \lVert \tilde{b}_l \rVert$. In particular, for every nonzero $x \in M$, $\lVert x \rVert$ is at least the smallest of $\lVert \tilde{b}_1 \rVert, \dots, \lVert \tilde{b}_k \rVert$.
4. (Hadamard's inequality)
   - (i) $\lVert \tilde{b}_i \rVert \le \lVert b_i \rVert$ for all $i$, and $\operatorname{covol}_W(M) \le \lVert b_1 \rVert \cdots \lVert b_k \rVert$. Equality holds if and only if $b_1, \dots, b_k$ is an orthogonal sequence.
   - (ii) If $A$ is an $n \times n$ matrix with columns $a_1, \dots, a_n \in \mathbb{R}^n$, then $|\det A| \le \lVert a_1 \rVert \cdots \lVert a_n \rVert$.
5. (Integral lattices) Let $M$ be an integral lattice.
   - (i) $D_i$ is a natural number for $0 \le i \le k$.
   - (ii) $D_{i-1}\tilde{b}_i \in M$ for $1 \le i \le k$.
   - (iii) $D_j\mu_{i,j}$ is an integer for $1 \le j < i \le k$.
:::

## 직관

기울어진 평행사변형의 넓이는 밑변과 높이의 곱입니다. $\tilde{b}_i$는 앞의 벡터들이 뻗은 바닥 $E_{i-1}$에서 잰 $b_i$의 높이이고, 기본 칸의 부피는 이 높이들의 곱입니다. 높이는 비스듬한 모서리보다 길 수 없으므로 하다마르 부등식이 나옵니다.

그람–슈미트 열은 대개 격자의 원소가 아닙니다. 그런데도 격자에 관해 두 가지를 말해 줍니다. 첫째는 (3)입니다. 격자의 원소를 $b_1, \dots, b_k$로 썼을 때 $0$이 아닌 마지막 계수는 정수이고, 그 계수는 그람–슈미트 열로 고쳐 써도 그대로입니다. 그래서 그 방향의 높이만큼은 원점에서 떨어져 있습니다. 둘째는 (5)입니다. 정수 격자에서 $\mu_{i,j}$는 분수이지만 분모가 $D_j$를 넘지 않으므로, 계산하는 동안 나오는 수를 정수로 적을 수 있습니다.

(3)의 한계가 얼마나 좋은지는 $\mathbb{Z}$-기저에 달려 있습니다. 높이가 급히 줄어드는 기저에서는 쓸모가 적습니다. 이 단원의 나머지는 높이가 천천히 줄어드는 기저를 찾는 이야기입니다.

## 증명

:::idea
$b_i$를 $\tilde{b}_1, \dots, \tilde{b}_i$로 쓴 식은 대각성분이 $1$인 삼각행렬입니다. 그래서 마지막 계수가 바뀌지 않고, 그람 행렬식이 높이의 제곱의 곱이 됩니다. (5)에서는 $b_i$의 $E_{i-1}$로의 직교사영을 $b_1, \dots, b_{i-1}$로 쓰는 연립방정식을 크라메르 공식으로 풉니다.
:::

:::hint
$x = m_1b_1 + \cdots + m_lb_l$이고 $m_l \ne 0$이면 $\langle x, \tilde{b}_l \rangle$은 얼마입니까?
:::

:::hint
(5)에서 $b_i - \tilde{b}_i = y_1b_1 + \cdots + y_{i-1}b_{i-1}$로 쓰고 $b_1, \dots, b_{i-1}$과 내적해 보십시오.
:::

:::proof
진술의 정의에 딸린 세 문장은 [[gram-schmidt-process|그람–슈미트 과정]]의 (1)을 옮겨 적은 것이다. $\mathbb{Z}$-기저 $b_1, \dots, b_k$는 [[lattice-in-a-subspace|부분공간의 격자]]의 (1)의 (i)에 의해 $W$의 기저이므로 일차독립이고, 그 항목의 $c_{i-1,j}$가 $\mu_{i,j}$이다.

**1의 증명.** $x = m_1b_1 + \cdots + m_kb_k$에 $b_i$의 식을 넣고 $\tilde{b}_j$의 계수를 모으면, $b_j$에서 $m_j$, $i > j$인 $b_i$에서 $m_i\mu_{i,j}$가 나오므로 $c_j$의 식을 얻는다. 노름의 식은 [[orthonormal-list|직교하는 열]]의 (3)이다. $i > l$이면 $m_i = 0$일 때, $c_l$의 식에서 $m_l$만 남고 $i > l$인 $c_i$의 식에는 아무것도 남지 않는다.

**2의 증명.** $i = 0$이면 두 쪽이 모두 $1$이다. $1 \le i \le k$라 하자. $b_1, \dots, b_i$를 열로 하는 $n \times i$ 행렬을 $G$, $\tilde{b}_1, \dots, \tilde{b}_i$를 열로 하는 것을 $H$라 하자. $q < p$이면 $(q, p)$ 성분이 $\mu_{p,q}$이고 대각성분이 $1$이며 나머지 성분이 $0$인 $i \times i$ 위삼각행렬을 $U$라 하면, $b_p$의 식은 $G = HU$라는 뜻이다. $D_i = \det(G^TG)$이고 $H^TH = \operatorname{diag}(\lVert \tilde{b}_1 \rVert^2, \dots, \lVert \tilde{b}_i \rVert^2)$이므로, [[determinant-of-product|곱의 행렬식]]의 (1), [[determinant-of-transpose|전치행렬의 행렬식]]과 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (3), (5)에 의해
$$
\begin{aligned}
D_i &= \det(U^T)\det(H^TH)\det U \\
&= \lVert \tilde{b}_1 \rVert^2 \cdots \lVert \tilde{b}_i \rVert^2
\end{aligned}
$$
이다. 각 $\tilde{b}_j$는 $0$이 아니므로 이 값은 양수이다. $i = k$이면 여부피의 정의에 의해 $\operatorname{covol}_W(M) = \sqrt{D_k}$이고, 이것은 $\lVert \tilde{b}_1 \rVert \cdots \lVert \tilde{b}_k \rVert$이다.

**3의 증명.** $x = m_1b_1 + \cdots + m_kb_k$($m_1, \dots, m_k \in \mathbb{Z}$)로 쓴다. $x \notin E_{i-1}$이므로 $m_l \ne 0$이고 $l \ge i$인 $l$이 있다. 그런 $l$ 가운데 가장 큰 것을 잡으면 (1)에 의해 $\tilde{b}_l$의 계수는 $m_l$이다. $m_l$은 $0$이 아닌 정수이므로 $m_l^2 \ge 1$이고 $\lVert x \rVert^2 \ge m_l^2\lVert \tilde{b}_l \rVert^2 \ge \lVert \tilde{b}_l \rVert^2$이다. 마지막 문장은 $i = 1$인 경우이다.

**4의 증명.** (i) $b_i$의 식과 직교하는 열의 (3)에 의해
$$
\begin{aligned}
\lVert b_i \rVert^2 &= \lVert \tilde{b}_i \rVert^2 + \mu_{i,1}^2\lVert \tilde{b}_1 \rVert^2 + \cdots \\
&\quad + \mu_{i,i-1}^2\lVert \tilde{b}_{i-1} \rVert^2 \\
&\ge \lVert \tilde{b}_i \rVert^2
\end{aligned}
$$
이다. (2)와 함께 부등식을 얻는다. $b_1, \dots, b_k$가 직교하는 열이면 그람–슈미트 과정의 (4)에 의해 $\tilde{b}_i = b_i$이므로 등호가 성립한다. 직교하는 열이 아니면 $\tilde{b}_i \ne b_i$인 $i$가 있다($\tilde{b}_1, \dots, \tilde{b}_k$는 직교하는 열이기 때문이다). 그 $i$에서 $\mu_{i,j} \ne 0$인 $j$가 있으므로 $\lVert \tilde{b}_i \rVert < \lVert b_i \rVert$이고, 모든 인수가 양수이므로 곱에서도 부등호가 엄격하다.

(ii) $\det A = 0$이면 오른쪽이 $0$ 이상이므로 성립한다. $\det A \ne 0$이면 [[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (iii)에 의해 $a_1, \dots, a_n$은 여부피가 $|\det A|$인 $\mathbb{R}^n$의 격자의 $\mathbb{Z}$-기저이다. 부분공간의 격자의 (2)에 의해 이것은 $W = \mathbb{R}^n$인 경우이므로 (i)을 쓴다.

**5의 증명.** (i) $i \ge 1$이면 $D_i$는 성분이 모두 정수인 행렬의 행렬식이므로 [[integer-matrix-inverse|정수 행렬의 역행렬]]의 (1)에 의해 정수이고, (2)에 의해 양수이다.

(ii) $i = 1$이면 $D_0\tilde{b}_1 = b_1$이다. $i \ge 2$라 하자. $b_i - \tilde{b}_i \in E_{i-1}$이므로 $b_i - \tilde{b}_i = y_1b_1 + \cdots + y_{i-1}b_{i-1}$인 실수 $y_1, \dots, y_{i-1}$이 있다. $q \le i - 1$이면 $\langle \tilde{b}_i, b_q \rangle = 0$이므로
$$
\begin{aligned}
&\langle b_q, b_1 \rangle y_1 + \cdots + \langle b_q, b_{i-1} \rangle y_{i-1} \\
&\quad = \langle b_q, b_i \rangle
\end{aligned}
$$
이다. 이것은 계수와 오른쪽 변이 모두 정수이고 계수 행렬의 행렬식이 $D_{i-1} \ne 0$인 연립방정식이다. [[cramers-rule|크라메르 공식]]의 (1)에 의해 모든 $p$에서 $D_{i-1}y_p$는 성분이 모두 정수인 행렬의 행렬식이므로 정수이다. 따라서
$$
\begin{aligned}
D_{i-1}\tilde{b}_i &= D_{i-1}b_i - D_{i-1}y_1b_1 - \cdots \\
&\quad - D_{i-1}y_{i-1}b_{i-1}
\end{aligned}
$$
는 $M$의 원소이다.

(iii) (2)에 의해 $D_j = D_{j-1}\lVert \tilde{b}_j \rVert^2$이므로 $D_j\mu_{i,j} = \langle b_i, D_{j-1}\tilde{b}_j \rangle$이다. (ii)에 의해 이것은 $M$의 두 원소의 내적이고, $M$은 정수 격자이므로 정수이다.
:::

## 예시와 반례

:::example[$(1, 1, 0)$, $(1, 0, 1)$, $(0, 1, 1)$]
이 세 벡터의 그람–슈미트 열은 $(1, 1, 0)$, $\bigl(\frac{1}{2}, -\frac{1}{2}, 1\bigr)$, $\bigl(-\frac{2}{3}, \frac{2}{3}, \frac{2}{3}\bigr)$이고 $\mu_{2,1} = \mu_{3,1} = \frac{1}{2}$, $\mu_{3,2} = \frac{1}{3}$입니다. 노름의 제곱은 $2$, $\frac{3}{2}$, $\frac{4}{3}$이므로 $D_1 = 2$, $D_2 = 3$, $D_3 = 4$이고 여부피는 $2$입니다. $D_1\mu_{2,1} = 1$, $D_2\mu_{3,2} = 1$은 정수입니다. (3)이 주는 한계는 $\frac{2}{\sqrt{3}} = 1.15\cdots$이고, 실제로 가장 짧은 벡터의 노름은 $\sqrt{2}$입니다. 이 격자의 원소는 성분의 합이 짝수인 정수점이기 때문입니다.
:::

:::counterexample[순서를 바꾼 기저 $(1, 0)$, $(100, 1)$]
$(1, 0)$, $(100, 1)$의 차례로 쓰면 그람–슈미트 열은 $(1, 0)$, $(0, 1)$이고, (3)은 $\mathbb{Z}^2$의 $0$이 아닌 원소의 노름이 $1$ 이상이라는 정확한 답을 줍니다. $(100, 1)$, $(1, 0)$의 차례로 쓰면 첫 항의 노름이 $\sqrt{10001}$이고 곱이 $1$이어야 하므로 둘째 항의 노름은 $\frac{1}{\sqrt{10001}}$입니다. 같은 격자인데 (3)이 주는 한계는 $0.01$보다 작습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}$-기저의 순서를 바꾸면 $D_1, \dots, D_k$ 가운데 어느 것이 그대로인가?]
$D_k$는 여부피의 제곱이므로 그대로입니다. 나머지는 바뀔 수 있습니다. 예를 들어 $(1, 0)$, $(100, 1)$에서 $D_1 = 1$이지만 순서를 바꾸면 $D_1 = 10001$입니다. 다만 $b_i$와 $b_{i+1}$만 맞바꾸면 $j \ne i$인 $D_j$는 모두 그대로입니다. 그런 $D_j$는 두 벡터를 모두 쓰거나 모두 쓰지 않고, 행과 열을 함께 맞바꾸어도 행렬식은 같기 때문입니다.
:::

:::check[성분의 절댓값이 모두 $1$ 이하인 $4 \times 4$ 행렬의 행렬식은 얼마까지 커질 수 있는가?]
열의 노름이 모두 $\sqrt{4} = 2$ 이하이므로 (4)의 (ii)에 의해 절댓값은 $16$ 이하입니다. 성분이 모두 $1$ 또는 $-1$이고 열이 서로 직교하면 등호가 성립합니다. $(1, 1, 1, 1)$, $(1, -1, 1, -1)$, $(1, 1, -1, -1)$, $(1, -1, -1, 1)$이 그런 열입니다.
:::
