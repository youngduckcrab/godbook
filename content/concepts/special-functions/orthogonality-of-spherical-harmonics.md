---
title: 구면조화함수와 직교성
title_en: Spherical Harmonics and Their Orthogonality
aliases: [구면조화함수, spherical harmonic, spherical harmonics, surface spherical harmonic, "Y_n", 구면조화함수의 직교성]
kind: definition
field: special-functions
msc: ["33C55"]
level: undergrad
summary: "조화인 동차다항식을 단위구면에 제한한 함수를 구면조화함수라 한다. n차 구면조화함수의 공간은 2n + 1 차원이고, 차수가 다른 두 구면조화함수는 구면 위의 평균으로 정한 내적에서 직교한다. 구면 위에서 N차 이하 다항식의 값은 차수가 N 이하인 구면조화함수의 합으로 한 가지로만 쓰인다."
requires: [harmonic-homogeneous-polynomials, spherical-mean-and-rotations, green-identities, divergence-theorem-on-familiar-regions, parametrized-region, areas-of-closed-surfaces, surface-integral-of-a-function, vector-fields-and-forms, second-partial-derivatives, integral-over-a-jordan-measurable-set, standard-inner-product, norm-in-inner-product-space, inner-product-space, orthogonal-vectors, orthogonal-matrix, real-function-space, subspace, linear-map, linear-independence, basis, dimension, isomorphism-and-bases, finite-sum-of-reals, factorial-from-zero, real-number-arithmetic]
sources:
  - ref: frye-efthimiou-spherical-harmonics
    loc: "4.2절 Spherical Harmonics and Orthogonality, 정의 p.53, 홀짝에 관한 Remark p.54, Theorem 4.6 p.54–55, Proposition 4.7 p.56"
    checked: original
    note: "p 차원에서 같은 정의를 한다. Theorem 4.6 은 (2)이고, 발산 정리를 두 번 써서 뺀 다음 오일러의 등식을 쓴다. 이 항목의 증명은 그린의 첫째 항등식을 두 가지로 쓴 것으로 같은 계산이다. Proposition 4.7 과 p.54 의 Remark 는 (3)의 두 문장이다."
  - ref: dai-xu-spherical-harmonics
    loc: "1절 Space of spherical harmonics and orthogonal bases, Definition 1.1 과 그 아래 문단 p.2, Theorem 1.2 p.2, Corollary 1.4 p.3, Corollary 1.5 p.3, Theorem 1.7 p.3"
    checked: original
    note: "d 차원에서 조화인 동차다항식과 그 구면 제한을 같은 이름으로 부른다. 이 항목은 둘을 Har 와 𝒴 로 나누어 쓴다. Theorem 1.2 는 (2)와 같고 그린의 항등식으로 증명한다. Corollary 1.4 에 d = 3 을 넣으면 (1)의 차원이다. Corollary 1.5 는 N 차 이하 다항식을 구면에 제한한 공간의 분해와 차원으로 (4)에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 출처의 절 번호와 빠진 조건을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\mathbb{S}^2$, $C(\mathbb{S}^2, \mathbb{R})$과 구면 위의 평균 $\mathsf{m}$은 [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 것이고, 동차다항함수의 공간 $\operatorname{Hmg}_n$과 조화인 동차다항식의 공간 $\operatorname{Har}_n$은 [[harmonic-homogeneous-polynomials|조화인 동차다항식]]의 것이다. $n$, $m$, $N$은 $0$ 이상인 정수이다. $C(\mathbb{S}^2, \mathbb{R})$에는 $f$와 $g$에서의 값이 $\mathsf{m}(fg)$인 내적을 준다.

**구면조화함수.** $h \in \operatorname{Har}_n$을 $\mathbb{S}^2$로 제한한 함수 $h|_{\mathbb{S}^2}$를 $n$차 **구면조화함수**(spherical harmonic of degree $n$)라 하고, 그 전체를
$$
\mathscr{Y}_n = \{h|_{\mathbb{S}^2} : h \in \operatorname{Har}_n\}
$$
으로 쓴다. 영함수는 모든 $n$에서 $\mathscr{Y}_n$에 든다.

다음이 성립한다.

1. (차원) $\mathscr{Y}_n$은 $C(\mathbb{S}^2, \mathbb{R})$의 부분공간이다. $h$를 $h|_{\mathbb{S}^2}$로 보내는 사상 $\operatorname{Har}_n \to \mathscr{Y}_n$은 동형사상이고
   $$
   \dim \mathscr{Y}_n = 2n + 1
   $$
   이다. $Y = h|_{\mathbb{S}^2}$이면 $x \ne 0$인 모든 $x \in \mathbb{R}^3$에서 $h(x) = \lVert x \rVert^n\,Y(\lVert x \rVert^{-1}x)$이다.
2. (직교성) $n \ne m$이고 $Y \in \mathscr{Y}_n$, $Z \in \mathscr{Y}_m$이면 $\mathsf{m}(YZ) = 0$이다. 특히 $n \ge 1$이면 $\mathsf{m}(Y) = 0$이다.
3. (회전과 홀짝) $Y \in \mathscr{Y}_n$이고 $A$가 $3 \times 3$ [[orthogonal-matrix|직교행렬]]이면, $x$에서의 값이 $Y(Ax)$인 함수도 $\mathscr{Y}_n$에 든다. 또 모든 $x \in \mathbb{S}^2$에서 $Y(-x) = (-1)^nY(x)$이다.
4. (구면 위의 다항식) $p_0 \in \operatorname{Hmg}_0, \dots, p_N \in \operatorname{Hmg}_N$에 대하여 $p_0 + \cdots + p_N$을 $\mathbb{S}^2$로 제한한 함수 전체의 집합을 $\operatorname{Pol}_N(\mathbb{S}^2)$이라 하자.
   - (i) $\operatorname{Pol}_N(\mathbb{S}^2)$의 원소는 $Y_0 \in \mathscr{Y}_0, \dots, Y_N \in \mathscr{Y}_N$에 대한 $Y_0 + \cdots + Y_N$으로 쓰이고, 그런 $Y_0, \dots, Y_N$은 꼭 하나씩이다. 거꾸로 이런 합은 모두 $\operatorname{Pol}_N(\mathbb{S}^2)$에 든다.
   - (ii) $\operatorname{Pol}_N(\mathbb{S}^2)$은 $C(\mathbb{S}^2, \mathbb{R})$의 부분공간이고 $\dim \operatorname{Pol}_N(\mathbb{S}^2) = (N + 1)^2$이다.
   - (iii) $f \in \operatorname{Pol}_N(\mathbb{S}^2)$이고 $g \in \operatorname{Pol}_M(\mathbb{S}^2)$이면 $fg \in \operatorname{Pol}_{N+M}(\mathbb{S}^2)$이다($M$은 $0$ 이상인 정수).
:::

:::english
$\mathbb{S}^2$, $C(\mathbb{S}^2, \mathbb{R})$ and the mean $\mathsf{m}$ over the sphere are as defined earlier, as are the space $\operatorname{Hmg}_n$ of homogeneous polynomial functions and the space $\operatorname{Har}_n$ of harmonic homogeneous polynomials. The letters $n$, $m$, $N$ denote nonnegative integers. Give $C(\mathbb{S}^2, \mathbb{R})$ the inner product with value $\mathsf{m}(fg)$ at $f$ and $g$.

The restriction $h|_{\mathbb{S}^2}$ of an $h \in \operatorname{Har}_n$ to $\mathbb{S}^2$ is called a **spherical harmonic** of degree $n$, and the set of all of them is written $\mathscr{Y}_n = \{h|_{\mathbb{S}^2} : h \in \operatorname{Har}_n\}$. The zero function belongs to $\mathscr{Y}_n$ for every $n$.

The following hold.

1. (Dimension) $\mathscr{Y}_n$ is a subspace of $C(\mathbb{S}^2, \mathbb{R})$. The map $\operatorname{Har}_n \to \mathscr{Y}_n$ sending $h$ to $h|_{\mathbb{S}^2}$ is an isomorphism, and $\dim \mathscr{Y}_n = 2n + 1$. If $Y = h|_{\mathbb{S}^2}$, then $h(x) = \lVert x \rVert^n\,Y(\lVert x \rVert^{-1}x)$ for every $x \in \mathbb{R}^3$ with $x \ne 0$.
2. (**Orthogonality**) If $n \ne m$, $Y \in \mathscr{Y}_n$ and $Z \in \mathscr{Y}_m$, then $\mathsf{m}(YZ) = 0$. In particular $\mathsf{m}(Y) = 0$ if $n \ge 1$.
3. (Rotations and parity) If $Y \in \mathscr{Y}_n$ and $A$ is a $3 \times 3$ orthogonal matrix, then the function with value $Y(Ax)$ at $x$ also belongs to $\mathscr{Y}_n$. Moreover $Y(-x) = (-1)^nY(x)$ for every $x \in \mathbb{S}^2$.
4. (Polynomials on the sphere) Let $\operatorname{Pol}_N(\mathbb{S}^2)$ be the set of all restrictions to $\mathbb{S}^2$ of sums $p_0 + \cdots + p_N$ with $p_0 \in \operatorname{Hmg}_0, \dots, p_N \in \operatorname{Hmg}_N$.
   - (i) Every element of $\operatorname{Pol}_N(\mathbb{S}^2)$ can be written as $Y_0 + \cdots + Y_N$ with $Y_0 \in \mathscr{Y}_0, \dots, Y_N \in \mathscr{Y}_N$, and these $Y_0, \dots, Y_N$ are uniquely determined. Conversely, every such sum belongs to $\operatorname{Pol}_N(\mathbb{S}^2)$.
   - (ii) $\operatorname{Pol}_N(\mathbb{S}^2)$ is a subspace of $C(\mathbb{S}^2, \mathbb{R})$ and $\dim \operatorname{Pol}_N(\mathbb{S}^2) = (N + 1)^2$.
   - (iii) If $f \in \operatorname{Pol}_N(\mathbb{S}^2)$ and $g \in \operatorname{Pol}_M(\mathbb{S}^2)$, then $fg \in \operatorname{Pol}_{N+M}(\mathbb{S}^2)$ ($M$ a nonnegative integer).
:::

## 직관

원 위에서 $\cos(n\theta)$와 $\sin(n\theta)$가 하는 일을 구면 위에서는 구면조화함수가 합니다. 원의 경우에도 $r^n\cos(n\theta)$와 $r^n\sin(n\theta)$는 평면의 조화인 $n$차 동차다항식이고, 그것을 단위원에 제한한 것이 두 삼각함수입니다. 평면에서는 $n \ge 1$마다 둘뿐이지만 공간에서는 $2n + 1$개의 독립인 함수가 있습니다.

차수가 다르면 직교하는 까닭은 경계에서의 변화율에 있습니다. $n$차 동차다항식은 구면을 수직으로 뚫고 나가는 방향으로 자기 값의 $n$배만큼의 비율로 변합니다. 조화함수 둘에 그린의 항등식을 쓰면 한 함수의 변화율에 다른 함수를 곱한 적분이 두 함수의 역할을 바꾸어도 같습니다. 그래서 같은 적분에 $n$을 곱한 것과 $m$을 곱한 것이 같고, $n \ne m$이면 적분은 $0$일 수밖에 없습니다.

(4)는 구면 위에서 다항식을 다루는 방법입니다. 구면에서는 $\lVert x \rVert^2 = 1$이므로 다항식을 쓰는 방법이 여러 가지이지만, 구면조화함수의 합으로는 한 가지로만 쓰입니다.

## 증명

:::idea
(1)은 동차함수가 구면 위의 값으로 정해진다는 것이다. (2)는 공 위에서 [[green-identities|그린의 첫째 항등식]]을 두 가지로 쓰고 경계의 항을 오일러의 등식으로 계산한다. (4)는 동차다항함수의 분해에서 $\lVert x \rVert^2 = 1$을 넣은 것이고, 유일성은 (2)의 직교성에서 나온다.
:::

:::hint
$h$가 $n$차 동차다항함수이면 구면 위의 점 $x$에서 $\langle \operatorname{grad} h(x), x \rangle$는 얼마인가?
:::

:::hint
$g \in \operatorname{Har}_n$, $h \in \operatorname{Har}_m$일 때 단위공 위에서 $\langle \operatorname{grad} g, \operatorname{grad} h \rangle$의 적분을 두 가지로 계산하라.
:::

:::hint
$Y_0 + \cdots + Y_N$이 영함수이면 $Y_k$와의 내적은 무엇을 말하는가?
:::

:::proof
$\operatorname{Hmg}_n$의 원소는 연속이므로 그 제한은 $C(\mathbb{S}^2, \mathbb{R})$에 든다.

**(1)** $h$를 $h|_{\mathbb{S}^2}$로 보내는 사상은 선형이고 상이 $\mathscr{Y}_n$이므로 $\mathscr{Y}_n$은 부분공간이다. $x \ne 0$이면 $x = \lVert x \rVert\cdot\lVert x \rVert^{-1}x$이므로 [[harmonic-homogeneous-polynomials|조화인 동차다항식]]의 (5)의 (i)에 의해 $h(x) = \lVert x \rVert^nh(\lVert x \rVert^{-1}x)$이다. 이것이 마지막 식이다. $h|_{\mathbb{S}^2}$가 영함수이면 $x \ne 0$인 모든 $x$에서 $h(x) = 0$이고, 연속성으로 $h(0) = 0$이다. 따라서 사상은 단사이고 동형사상이며, 같은 항목의 (3)에 의해 차원은 $2n + 1$이다.

**(2)** $g \in \operatorname{Har}_n$, $h \in \operatorname{Har}_m$이 $Y = g|_{\mathbb{S}^2}$, $Z = h|_{\mathbb{S}^2}$를 만족한다고 하자. 두 함수는 $\mathbb{R}^3$에서 두 번 연속미분가능하고 라플라시안이 $0$이다. 닫힌 단위공 $C(0, 1)$은 입방체 $b_{0,1}$이 매개하는 영역이므로([[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (ii)), [[green-identities|그린의 첫째·둘째 항등식]]의 (1)을 $u = h$, $v = g$로 쓰고 (5)의 (ii)로 오른쪽을 면적분으로 바꾸면
$$
\begin{aligned}
&\int_{C(0,1)} \langle \operatorname{grad} g, \operatorname{grad} h \rangle \\
&\quad = \int_{s_{0,1}} g(x)\,\langle \operatorname{grad} h(x), x \rangle\,dA
\end{aligned}
$$
이다. 오일러의 등식(조화인 동차다항식의 (5)의 (ii))에 의해 $\langle \operatorname{grad} h(x), x \rangle = m\,h(x)$이므로 [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (3)에 의해 오른쪽은 $4\pi m\,\mathsf{m}(YZ)$이다. $g$와 $h$를 맞바꾸면 왼쪽은 그대로이고 오른쪽은 $4\pi n\,\mathsf{m}(YZ)$이다. 따라서 $(n - m)\,\mathsf{m}(YZ) = 0$이고, $n \ne m$이므로 $\mathsf{m}(YZ) = 0$이다. 값이 $1$인 상수함수는 $\mathscr{Y}_0$에 들므로 $n \ge 1$이면 $\mathsf{m}(Y) = 0$이다.

**(3)** $Y = h|_{\mathbb{S}^2}$, $h \in \operatorname{Har}_n$이라 하자. 조화인 동차다항식의 (6)에 의해 $x$에서의 값이 $h(Ax)$인 함수는 $\operatorname{Har}_n$에 들고, $x \in \mathbb{S}^2$이면 $Ax \in \mathbb{S}^2$이므로 그 제한의 $x$에서의 값은 $Y(Ax)$이다. 또 같은 항목의 (5)의 (i)을 $\lambda = -1$로 쓰면 $h(-x) = (-1)^nh(x)$이다.

**(4)** (i) 조화인 동차다항식의 (4)에 의해 $p_k \in \operatorname{Hmg}_k$는 $\sum_{0 \le j \le k/2}\lVert x \rVert^{2j}h_{k-2j}$($h_{k-2j} \in \operatorname{Har}_{k-2j}$)이고, $\mathbb{S}^2$에서 $\lVert x \rVert^{2j} = 1$이므로 $p_k|_{\mathbb{S}^2}$는 차수가 $k$ 이하인 구면조화함수의 합이다. $k = 0, \dots, N$에 대하여 더하고 차수가 같은 것끼리 모으면 $Y_0 + \cdots + Y_N$ 꼴이 된다. 거꾸로 $Y_k \in \mathscr{Y}_k$는 $\operatorname{Har}_k \subseteq \operatorname{Hmg}_k$의 원소의 제한이므로 $Y_0 + \cdots + Y_N \in \operatorname{Pol}_N(\mathbb{S}^2)$이다.

유일성을 보이자. 두 표현의 차를 취하면, $Y_0 + \cdots + Y_N$이 영함수일 때 모든 $Y_k$가 영함수임을 보이면 된다. 이 합과 $Y_k$의 내적은 (2)에 의해 $\mathsf{m}(Y_kY_k)$이고 이것이 $0$이다. $\mathsf{m}(fg)$는 내적이므로(구면 위의 평균과 회전의 (2)) $Y_k$는 영함수이다.

(ii) $\operatorname{Pol}_N(\mathbb{S}^2)$은 정의에서 합과 상수배에 닫혀 있다. $\mathscr{Y}_0, \dots, \mathscr{Y}_N$의 기저를 차례로 이어 붙인 열은 (i)에 의해 $\operatorname{Pol}_N(\mathbb{S}^2)$을 생성하고 일차독립이다. 따라서 차원은
$$
\sum_{k=0}^{N}(2k + 1) = (N + 1)^2
$$
이다.

(iii) $f$가 $p_0 + \cdots + p_N$의 제한이고 $g$가 $r_0 + \cdots + r_M$의 제한이면 $fg$는 $p_jr_k$들의 합의 제한이다. 조화인 동차다항식의 (5)의 (iii)에 의해 $p_jr_k \in \operatorname{Hmg}_{j+k}$이고 $j + k \le N + M$이다.
:::

## 예시와 반례

:::example[차수 0, 1, 2의 구면조화함수]
$\mathscr{Y}_0$은 상수함수 전체이고, $\mathscr{Y}_1$은 좌표 함수 $x_1$, $x_2$, $x_3$의 일차결합입니다. $3x_3^2 - 1$은 $2$차 구면조화함수입니다. 이대로는 동차다항함수의 식이 아니지만 구면 위에서는 $1 = \lVert x \rVert^2$이므로 $2x_3^2 - x_1^2 - x_2^2$을 제한한 것과 같습니다. $x_3$과 $3x_3^2 - 1$의 곱의 평균은 (2)에 의해 $0$입니다. $x_3^3$과 $x_3$의 평균이 모두 $0$이라는 것으로도 확인됩니다.
:::

:::example[좌표의 제곱을 나누기]
구면 위의 함수 $x_1^2$은 $\operatorname{Pol}_2(\mathbb{S}^2)$에 들고
$$
x_1^2 = \tfrac{1}{3} + \bigl(x_1^2 - \tfrac{1}{3}\bigr)
$$
입니다. 첫 항은 $\mathscr{Y}_0$의 원소이고, 둘째 항은 $x_1^2 - \frac{1}{3}\lVert x \rVert^2$의 제한이므로 $\mathscr{Y}_2$의 원소입니다. $1$차 성분은 영함수입니다. 상수 성분 $\frac{1}{3}$은 $x_1^2$의 평균과 같습니다.
:::

:::counterexample[차수가 같으면 직교하지 않을 수 있다]
(2)에는 $n \ne m$이 필요합니다. $x_1$과 $x_1 + x_2$는 모두 $1$차 구면조화함수이고 곱의 평균은 $\frac{1}{3}$입니다. $x_1$과 $x_2$처럼 차수가 같으면서 직교하는 것도 있지만, 그것은 기저를 알맞게 고른 덕분입니다.
:::

## 확인 질문

:::check[왜 상수 성분이 평균과 같은가?]
$f = Y_0 + \cdots + Y_N$의 평균을 내면 (2)에 의해 $k \ge 1$인 $Y_k$의 평균은 모두 $0$입니다. $Y_0$은 상수함수이므로 남는 것은 그 상수입니다.
:::

:::check[구면 위에서 차수가 다른 두 식이 같은 함수일 수 있는가?]
동차다항함수를 제한한 것이면 그럴 수 있습니다. $1$과 $\lVert x \rVert^2$은 차수가 $0$과 $2$인 동차다항함수이지만 구면 위에서 같습니다. 조화인 것에서는 그럴 수 없습니다. $Y$가 $\mathscr{Y}_n$과 $\mathscr{Y}_m$에 모두 들고 $n \ne m$이면 (2)에 의해 $\mathsf{m}(YY) = 0$이므로 $Y$는 영함수입니다.
:::
