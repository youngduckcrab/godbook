---
title: LLL 축소 기저
title_en: LLL-Reduced Bases
aliases: [LLL 축소, 로바스 조건, 렌스트라–렌스트라–로바스 축소 기저, Lenstra–Lenstra–Lovász reduced basis, Lovász condition, LLL-reduced basis]
kind: definition
field: number-theory
msc: ["11H55", "11Y16"]
level: undergrad
summary: "크기가 줄어들었고 그람–슈미트 열의 노름의 제곱이 한 번에 절반 아래로 떨어지지 않게 하는 조건을 만족하는 ℤ-기저를 LLL 축소 기저라 한다. 그 첫 벡터는 가장 짧은 벡터보다 많아야 2 의 (k−1)/2 제곱배 길고, 모든 벡터의 길이가 여부피와 연속 최소로 어림된다."
proof: full
requires: [lattice-in-a-subspace, gram-schmidt-of-a-lattice-basis, size-reduction, successive-minima, independent-and-spanning-bounds]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec02, Lenstra–Lenstra–Lovász (LLL) Algorithm 절의 정의, 보조정리, 따름정리, lec02 - SVP, Gram--Schmidt, LLL.tex:326–372"
    checked: original
    note: "정의와 (1), (2)의 첫 부등식에 해당한다. 출처의 μ_{i,i+1} 은 이 항목의 μ_{i+1,i} 이다. 출처는 노름으로 쓰고 이 항목은 제곱으로 쓴다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 δ-reduced bases 절, chapter02-basis-reduction.tex:434–443, 518–540; 그냥 축소 기저의 정의는 232–238"
    checked: original
    note: "δ = 3/4 인 δ-축소 기저를 LLL 축소 기저라 부른다. 보조정리의 1, 2 가 (1)이고 3 이 (2)의 첫 부등식이다. 출처는 3/4 을 1 로 바꾼 조건을 만족하는 기저를 그냥 축소 기저라 부른다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.5절 The LLL algorithm, Definition 3.44, p.51, Theorem 3.45, p.51–53, Remark 3.46, p.53"
    checked: original
    note: "¼ < α ≤ 1 인 α 마다 축소 기저를 정하며, 이 항목의 정의는 α = ¾ 인 경우이다. Theorem 3.45 의 a)와 c)가 (2)의 두 부등식, b)가 (3)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $k = \dim W \ge 1$인 $\mathbb{R}^n$의 부분공간이며, $M$은 $W$의 [[lattice-in-a-subspace|격자]]이고 $b_1, \dots, b_k$는 $M$의 $\mathbb{Z}$-기저이다. $\operatorname{covol}_W$는 그 항목의 것이다. $\tilde{b}_1, \dots, \tilde{b}_k$와 $\mu_{i,j}$는 [[gram-schmidt-of-a-lattice-basis|이 ℤ-기저의 그람–슈미트 열]]과 그 계수이다.

**LLL 축소 기저.** $1 \le i < k$일 때 부등식
$$
\begin{aligned}
&\lVert \tilde{b}_{i+1} + \mu_{i+1,i}\tilde{b}_i \rVert^2 \\
&\quad \ge \frac{3}{4}\lVert \tilde{b}_i \rVert^2
\end{aligned}
$$
을 $i$에서의 **로바스 조건**(Lovász condition)이라 한다. $b_1, \dots, b_k$가 $M$의 **LLL 축소 기저**(LLL-reduced basis)인 것은 정확히 [[size-reduction|크기가 줄어들었고]] $1 \le i < k$인 모든 $i$에서 로바스 조건을 만족할 때이다. $k = 1$이면 모든 $\mathbb{Z}$-기저가 LLL 축소 기저이다.

$b_1, \dots, b_k$가 $M$의 LLL 축소 기저이면 다음이 성립한다.

1. (그람–슈미트 열의 크기) $1 \le i \le j \le k$이면
   $$
   \begin{aligned}
   \lVert \tilde{b}_i \rVert^2 &\le 2^{j-i}\lVert \tilde{b}_j \rVert^2, \\
   \lVert b_i \rVert^2 &\le 2^{j-1}\lVert \tilde{b}_j \rVert^2
   \end{aligned}
   $$
   이다.
2. (첫 벡터의 길이) $0$이 아닌 모든 $x \in M$에서 $\lVert b_1 \rVert^2 \le 2^{k-1}\lVert x \rVert^2$이다. 또
   $$
   \begin{aligned}
   &\lVert b_1 \rVert^{2k} \\
   &\quad \le 2^{k(k-1)/2}\operatorname{covol}_W(M)^2
   \end{aligned}
   $$
   이다.
3. (길이의 곱) 길이의 제곱의 곱은
   $$
   \begin{aligned}
   &\lVert b_1 \rVert^2 \cdots \lVert b_k \rVert^2 \\
   &\quad \le 2^{k(k-1)/2}\operatorname{covol}_W(M)^2
   \end{aligned}
   $$
   이다.
4. (일차독립인 벡터와 비교) $1 \le j \le i \le k$이고 $v_1, \dots, v_i$가 일차독립인 $M$의 원소의 열이면, $\lVert b_j \rVert^2 \le 2^{k-1}\lVert v_p \rVert^2$인 $p \in \{1, \dots, i\}$가 있다. 특히 $W = \mathbb{R}^n$이고 $\lambda_i(M)$이 [[successive-minima|연속 최소]]이면 $1 \le j \le i \le n$일 때 $\lVert b_j \rVert \le (\sqrt{2})^{n-1}\lambda_i(M)$이다.
:::

:::english
$n$ is a natural number, $W$ is a subspace of $\mathbb{R}^n$ with $k = \dim W \ge 1$, $M$ is a lattice in $W$, and $b_1, \dots, b_k$ is a $\mathbb{Z}$-basis of $M$. $\operatorname{covol}_W$ is as in the entry on lattices in a subspace. $\tilde{b}_1, \dots, \tilde{b}_k$ and $\mu_{i,j}$ are the Gram–Schmidt sequence of this $\mathbb{Z}$-basis and its coefficients.

**LLL-reduced bases.** For $1 \le i < k$ the inequality
$$
\begin{aligned}
&\lVert \tilde{b}_{i+1} + \mu_{i+1,i}\tilde{b}_i \rVert^2 \\
&\quad \ge \frac{3}{4}\lVert \tilde{b}_i \rVert^2
\end{aligned}
$$
is called the **Lovász condition** at $i$. The sequence $b_1, \dots, b_k$ is an **LLL-reduced basis** of $M$ if and only if it is size-reduced and satisfies the Lovász condition at every $i$ with $1 \le i < k$. If $k = 1$, every $\mathbb{Z}$-basis is LLL-reduced.

If $b_1, \dots, b_k$ is an LLL-reduced basis of $M$, the following hold.

1. (Size of the Gram–Schmidt sequence) For $1 \le i \le j \le k$,
   $$
   \begin{aligned}
   \lVert \tilde{b}_i \rVert^2 &\le 2^{j-i}\lVert \tilde{b}_j \rVert^2, \\
   \lVert b_i \rVert^2 &\le 2^{j-1}\lVert \tilde{b}_j \rVert^2.
   \end{aligned}
   $$
2. (Length of the first vector) $\lVert b_1 \rVert^2 \le 2^{k-1}\lVert x \rVert^2$ for every nonzero $x \in M$. Moreover
   $$
   \begin{aligned}
   &\lVert b_1 \rVert^{2k} \\
   &\quad \le 2^{k(k-1)/2}\operatorname{covol}_W(M)^2.
   \end{aligned}
   $$
3. (Product of the lengths) The product of the squared lengths satisfies
   $$
   \begin{aligned}
   &\lVert b_1 \rVert^2 \cdots \lVert b_k \rVert^2 \\
   &\quad \le 2^{k(k-1)/2}\operatorname{covol}_W(M)^2.
   \end{aligned}
   $$
4. (Comparison with independent vectors) If $1 \le j \le i \le k$ and $v_1, \dots, v_i$ is a linearly independent sequence of elements of $M$, there is $p \in \{1, \dots, i\}$ with $\lVert b_j \rVert^2 \le 2^{k-1}\lVert v_p \rVert^2$. In particular, if $W = \mathbb{R}^n$ and $\lambda_i(M)$ are the successive minima, then $\lVert b_j \rVert \le (\sqrt{2})^{n-1}\lambda_i(M)$ for $1 \le j \le i \le n$.
:::

## 직관

[[gram-schmidt-of-a-lattice-basis|그람–슈미트 열]]의 노름은 격자의 원소가 원점에서 얼마나 떨어져 있어야 하는지를 말해 줍니다. 그런데 이 노름이 뒤로 갈수록 급히 작아지면 그 한계는 쓸모가 없습니다. 계단을 내려가는데 한 칸이 너무 깊으면 안 되는 것과 같습니다. LLL 축소 기저는 노름의 제곱이 한 칸에 절반보다 더 내려가지 않는 기저입니다. 계단이 $k - 1$칸이면 아무리 내려가도 처음의 $\frac{1}{2^{k-1}}$배까지입니다.

로바스 조건의 왼쪽은 두 벡터의 차례를 바꾸었을 때 $i$번째 자리에 올 높이의 제곱입니다. $b_{i+1}$에서 $b_1, \dots, b_{i-1}$의 방향만 뺀 것이 $\tilde{b}_{i+1} + \mu_{i+1,i}\tilde{b}_i$이기 때문입니다. 그러니 이 조건은 "차례를 바꾸어도 그 자리의 높이가 눈에 띄게 줄지 않는다"는 말입니다. $\frac{3}{4}$ 대신 $1$을 쓰면 조금이라도 줄어들면 바꾸라는 조건이 됩니다. 조금 느슨하게 잡으면 바꾸는 횟수를 셀 수 있습니다.

(2)의 첫 부등식은 $\lVert b_1 \rVert \le (\sqrt{2})^{k-1}\lVert x \rVert$입니다. $k$가 크면 $(\sqrt{2})^{k-1}$은 매우 큰 수입니다. 그래도 이 배수는 격자의 모양이나 성분의 크기에 따르지 않고 차원에만 따릅니다.

## 증명

:::idea
피타고라스 정리로 로바스 조건의 왼쪽을 $\lVert \tilde{b}_{i+1} \rVert^2 + \mu_{i+1,i}^2\lVert \tilde{b}_i \rVert^2$으로 쓰고 $\mu_{i+1,i}^2 \le \frac{1}{4}$을 넣습니다. 나머지는 이 부등식 하나를 되풀이해 쓰는 것입니다.
:::

:::hint
$\frac{3}{4} - \frac{1}{4}$은 얼마입니까?
:::

:::hint
(4)에서는 $b_1, \dots, b_{i-1}$이 뻗은 $i - 1$차원 부분공간에 $v_1, \dots, v_i$가 모두 들 수 있는지 생각하십시오.
:::

:::proof
"그람슈미트 ($m$)"은 [[gram-schmidt-of-a-lattice-basis|격자 기저의 그람–슈미트 열]]의 번호이다.

**1의 증명.** $i < k$라 하자. $\tilde{b}_i$와 $\tilde{b}_{i+1}$은 직교하므로 로바스 조건은
$$
\begin{aligned}
\frac{3}{4}\lVert \tilde{b}_i \rVert^2 &\le \lVert \tilde{b}_{i+1} \rVert^2 + \mu_{i+1,i}^2\lVert \tilde{b}_i \rVert^2 \\
&\le \lVert \tilde{b}_{i+1} \rVert^2 + \frac{1}{4}\lVert \tilde{b}_i \rVert^2
\end{aligned}
$$
를 준다. 따라서 $\lVert \tilde{b}_i \rVert^2 \le 2\lVert \tilde{b}_{i+1} \rVert^2$이고, $j - i$에 대한 귀납법으로 첫 부등식을 얻는다. [[size-reduction|크기 줄이기]]의 (3)과 첫 부등식에 의해
$$
\begin{aligned}
\lVert b_i \rVert^2 &\le \Bigl(1 + \frac{2 + \cdots + 2^{i-1}}{4}\Bigr) \\
&\qquad \cdot \lVert \tilde{b}_i \rVert^2 \\
&= \frac{2^{i-1} + 1}{2}\lVert \tilde{b}_i \rVert^2 \\
&\le 2^{i-1}\lVert \tilde{b}_i \rVert^2
\end{aligned}
$$
이다. $i = 1$이면 괄호 안의 합은 빈 합이고 식은 $\lVert b_1 \rVert^2 = \lVert \tilde{b}_1 \rVert^2$이다. 여기에 $\lVert \tilde{b}_i \rVert^2 \le 2^{j-i}\lVert \tilde{b}_j \rVert^2$을 넣으면 둘째 부등식이 된다.

**2의 증명.** $x \in M$이 $0$이 아니면 그람슈미트 (3)에 의해 $\lVert x \rVert \ge \lVert \tilde{b}_l \rVert$인 $l$이 있다. (1)에 의해 $\lVert b_1 \rVert^2 \le 2^{l-1}\lVert \tilde{b}_l \rVert^2 \le 2^{k-1}\lVert x \rVert^2$이다.

(1)에서 $\lVert b_1 \rVert^2 \le 2^{j-1}\lVert \tilde{b}_j \rVert^2$($1 \le j \le k$)을 모두 곱한다. $0 + 1 + \cdots + (k - 1) = \frac{k(k-1)}{2}$이고 그람슈미트 (2)에 의해 $\lVert \tilde{b}_j \rVert^2$의 곱은 $\operatorname{covol}_W(M)^2$이므로 둘째 부등식을 얻는다.

**3의 증명.** (1)에서 $\lVert b_j \rVert^2 \le 2^{j-1}\lVert \tilde{b}_j \rVert^2$($1 \le j \le k$)을 모두 곱하면 (2)의 증명과 같은 계산으로 얻는다.

**4의 증명.** $E = \operatorname{span}(b_1, \dots, b_{i-1})$로 두자. $\dim E = i - 1$이므로 [[independent-and-spanning-bounds|일차독립인 열의 길이]]의 (1)에 의해 일차독립인 $v_1, \dots, v_i$가 모두 $E$에 들 수는 없다. $v_p \notin E$이면 그람슈미트 (3)에 의해 $\lVert v_p \rVert \ge \lVert \tilde{b}_l \rVert$이고 $l \ge i$인 $l$이 있다. $j \le i \le l$이므로 (1)에 의해 $\lVert b_j \rVert^2 \le 2^{l-1}\lVert \tilde{b}_l \rVert^2 \le 2^{k-1}\lVert v_p \rVert^2$이다.

$W = \mathbb{R}^n$이면 연속 최소의 (3)의 (i)에 의해 $\lVert v_p \rVert = \lambda_p(M)$인 일차독립인 열 $v_1, \dots, v_n$이 있다. 처음 $i$개에 위의 결과를 쓰면 $\lVert b_j \rVert^2 \le 2^{n-1}\lambda_p(M)^2$인 $p \le i$가 있고, 연속 최소의 (2)의 (i)에 의해 $\lambda_p(M) \le \lambda_i(M)$이다.
:::

## 예시와 반례

:::example[가장 짧은 벡터가 첫째가 아닌 LLL 축소 기저 $(10, 0)$, $(5, 8)$]
$\mu_{2,1} = \frac{1}{2}$이고 $\tilde{b}_2 = (0, 8)$입니다. $\lVert \tilde{b}_2 + \mu_{2,1}\tilde{b}_1 \rVert^2 = 89$는 $\frac{3}{4} \cdot 100 = 75$ 이상이므로 LLL 축소 기저입니다. 그런데 $(5, 8)$의 노름의 제곱은 $89$로 $\lVert b_1 \rVert^2 = 100$보다 작습니다. (2)는 $\lVert b_1 \rVert^2$이 가장 짧은 벡터의 노름의 제곱의 $2$배 이하라고 말하고, 실제의 비는 $\frac{100}{89}$입니다.
:::

:::example[직사각 격자의 $\mathbb{Z}$-기저 $a_1e_1, \dots, a_ne_n$]
$a_1, \dots, a_n$이 양수이면 이 기저의 그람–슈미트 열은 자기 자신이고 모든 $\mu_{i,j}$가 $0$입니다. 그래서 LLL 축소 기저인 것은 정확히 $a_{i+1}^2 \ge \frac{3}{4}a_i^2$이 모든 $i < n$에서 성립할 때입니다. $a_i$가 커지는 차례로 늘어놓으면 언제나 만족하지만, $10e_1, 9e_2, 8e_3$처럼 천천히 작아지는 것도 만족합니다.
:::

:::counterexample[로바스 조건이 없는 $(100, 0)$, $(0, 1)$]
크기가 줄어든 기저이지만 $1 < \frac{3}{4} \cdot 10000$이므로 로바스 조건을 만족하지 않습니다. $\lVert b_1 \rVert^2 = 10000$은 $2 \cdot 1$보다 크므로 (2)의 첫 부등식도 성립하지 않습니다.
:::

## 확인 질문

:::check[$k = 2$인 LLL 축소 기저에서 $\lVert b_1 \rVert^2$은 여부피의 몇 배 이하인가?]
(2)의 둘째 부등식은 $\lVert b_1 \rVert^4 \le 2\operatorname{covol}_W(M)^2$이므로 $\lVert b_1 \rVert^2 \le \sqrt{2}\operatorname{covol}_W(M)$입니다.
:::

:::check[LLL 축소 기저의 $b_1$을 $-b_1$로 바꾸면 여전히 LLL 축소 기저인가?]
그렇습니다. $\tilde{b}_1$과 $\mu_{2,1}, \dots, \mu_{k,1}$의 부호만 바뀌고 $\mu_{i,1}\tilde{b}_1$은 그대로이므로, 다른 $\tilde{b}_i$와 다른 계수는 바뀌지 않습니다. 두 조건은 계수의 절댓값과 노름에 관한 것이므로 그대로 성립합니다. 그래서 LLL 축소 기저는 하나로 정해지지 않습니다.
:::
