---
title: 조화인 동차다항식
title_en: Harmonic Homogeneous Polynomials
aliases: [조화다항식, harmonic polynomial, homogeneous harmonic polynomial, solid harmonics, 동차다항식의 분해, Fischer decomposition]
kind: definition
field: special-functions
msc: ["33C55", "31B05"]
level: undergrad
summary: "세 변수의 n차 동차다항함수 가운데 라플라시안이 0 인 것을 조화인 동차다항식이라 한다. 그 전체는 2n + 1 차원이다. 모든 동차다항함수는 조화인 동차다항식에 노름의 제곱의 거듭제곱을 곱한 것들의 합으로 한 가지로만 쓰인다. 직교행렬로 변수를 바꾸어도 조화인 동차다항식이다."
requires: [harmonic-function-in-rn, vector-fields-and-forms, second-partial-derivatives, partial-derivative, rules-for-k-times-continuously-differentiable-maps, k-times-continuously-differentiable, standard-inner-product, norm-in-inner-product-space, inner-product-space, orthogonal-matrix, orthogonal-complement, subspace, subspace-intersection-and-sum, linear-combination-and-span, linear-map, linear-independence, basis, dimension, isomorphism-and-bases, real-function-space, polynomial-function, coefficients-of-polynomial-function, sum-over-a-finite-set, factorial-from-zero, power-of-a-real-number, real-number-arithmetic, mathematical-induction]
sources:
  - ref: frye-efthimiou-spherical-harmonics
    loc: "4.1절 Harmonic Homogeneous Polynomials, 동차다항식의 정의와 (4.1) p.47–48, Proposition 4.2 p.49–51, 조화다항식의 정의 p.51, Theorem 4.4 p.51–52; 4.2절, Proposition 4.7 p.56"
    checked: original
    note: "출처는 p 변수에서 동차다항식을 Hₙ(tx) = tⁿHₙ(x) 로 정하고 오일러의 등식 (4.1)을 그 식을 미분하여 얻는다. 이 항목은 n차 단항함수의 일차결합으로 정하고 두 식을 성질 (5)로 증명한다. Proposition 4.2 와 Theorem 4.4 에 p = 3 을 넣으면 (1)과 (3)의 차원이다. 출처는 조화다항식의 차원을 한 변수의 거듭제곱으로 나누어 쓴 계수의 점화 관계로 센다. Proposition 4.7 의 증명에 (6)이 들어 있다."
  - ref: dai-xu-spherical-harmonics
    loc: "1절 Space of spherical harmonics and orthogonal bases, 동차다항식의 정의와 차원 p.2, Definition 1.1 p.2, Theorem 1.3 p.2–3, Corollary 1.4 p.3, Theorem 1.7 p.3, Theorem 1.8 p.3–4"
    checked: original
    note: "동차다항식을 같은 차수의 단항식의 일차결합으로 정하고 그 공간의 차원을 단항식의 개수로 세는 것은 이 항목의 정의와 (1)에서 하는 것과 같다. d 변수에서 조화인 동차다항식의 공간을 정하고(Definition 1.1) 분해 (4)를 증명한다(Theorem 1.3). 출처의 증명은 차원의 부등식과 구면 위의 직교성을 쓴다. 이 항목의 증명은 Theorem 1.8 의 내적에 해당하는, 계수에 계승을 곱한 내적을 쓴다. (6)은 Theorem 1.7 의 첫 문장이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 출처의 절 번호와 빠진 조건을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 그래디언트 $\operatorname{grad}$와 라플라시안 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. $n$, $m$은 $0$ 이상인 정수이다. $0$ 이상인 정수 셋의 열 $\alpha = (\alpha_1, \alpha_2, \alpha_3)$에 대하여 $|\alpha| = \alpha_1 + \alpha_2 + \alpha_3$, $\alpha! = \alpha_1!\,\alpha_2!\,\alpha_3!$로 쓰고, $x \in \mathbb{R}^3$에서
$$
x^\alpha = x_1^{\alpha_1}x_2^{\alpha_2}x_3^{\alpha_3}
$$
으로 쓴다. $x$에서의 값이 $x^\alpha$인 함수 $\mathbb{R}^3 \to \mathbb{R}$를 **단항함수** $x^\alpha$라 한다.

**동차다항함수.** $|\alpha| = n$인 단항함수 $x^\alpha$들의 일차결합인 함수 $\mathbb{R}^3 \to \mathbb{R}$를 $n$차 **동차다항함수**(homogeneous polynomial function of degree $n$)라 하고, 그 전체의 벡터공간을 $\operatorname{Hmg}_n$으로 쓴다. 영함수는 모든 $n$에서 $\operatorname{Hmg}_n$에 든다.

**조화인 동차다항식.**
$$
\operatorname{Har}_n = \{p \in \operatorname{Hmg}_n : \operatorname{lap} p = 0\}
$$
의 원소를 $n$차 **조화인 동차다항식**(harmonic homogeneous polynomial)이라 한다. 여기서 "다항식"은 함수를 가리킨다.

$p \in \operatorname{Hmg}_n$일 때 $x$에서의 값이 $\lVert x \rVert^2p(x)$인 함수를 $\lVert x \rVert^2p$로 쓰고, $\lVert x \rVert^{2j}p$도 같게 쓴다. 다음이 성립한다.

1. (단항함수의 기저) $|\alpha| = n$인 단항함수들은 $\operatorname{Hmg}_n$의 기저이고
   $$
   \dim \operatorname{Hmg}_n = \frac{(n + 1)(n + 2)}{2}
   $$
   이다.
2. (한 단계 분해) $\operatorname{Har}_0 = \operatorname{Hmg}_0$이고 $\operatorname{Har}_1 = \operatorname{Hmg}_1$이다. $n \ge 2$이면 모든 $p \in \operatorname{Hmg}_n$에 대하여
   $$
   p = h + \lVert x \rVert^2q
   $$
   인 $h \in \operatorname{Har}_n$과 $q \in \operatorname{Hmg}_{n-2}$가 꼭 하나씩 있다.
3. (차원) $\operatorname{Har}_n$은 $\operatorname{Hmg}_n$의 부분공간이고 $\dim \operatorname{Har}_n = 2n + 1$이다.
4. (분해) $p \in \operatorname{Hmg}_n$이면 $0 \le j \le \frac{n}{2}$인 정수 $j$마다 $h_{n-2j} \in \operatorname{Har}_{n-2j}$가 꼭 하나씩 있어서
   $$
   p = \sum_{0 \le j \le n/2} \lVert x \rVert^{2j}h_{n-2j}
   $$
   이다.
5. (동차성) $p \in \operatorname{Hmg}_n$이라 하자.
   - (i) 모든 실수 $\lambda$와 $x \in \mathbb{R}^3$에서 $p(\lambda x) = \lambda^np(x)$이다.
   - (ii) (오일러의 등식) 모든 $x \in \mathbb{R}^3$에서 $\langle \operatorname{grad} p(x), x \rangle = n\,p(x)$이다.
   - (iii) $r \in \operatorname{Hmg}_m$이면 $pr \in \operatorname{Hmg}_{n+m}$이다.
6. (직교행렬) $A$가 $3 \times 3$ [[orthogonal-matrix|직교행렬]]이고 $p \in \operatorname{Hmg}_n$이면, $x$에서의 값이 $p(Ax)$인 함수도 $\operatorname{Hmg}_n$에 든다. $p \in \operatorname{Har}_n$이면 이 함수도 $\operatorname{Har}_n$에 든다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product and its norm. The gradient, the Laplacian $\operatorname{lap}$ and harmonic functions are as defined earlier; $n$ and $m$ are nonnegative integers. For a triple $\alpha = (\alpha_1, \alpha_2, \alpha_3)$ of nonnegative integers write $|\alpha| = \alpha_1 + \alpha_2 + \alpha_3$, $\alpha! = \alpha_1!\,\alpha_2!\,\alpha_3!$ and $x^\alpha = x_1^{\alpha_1}x_2^{\alpha_2}x_3^{\alpha_3}$ for $x \in \mathbb{R}^3$. The function $\mathbb{R}^3 \to \mathbb{R}$ with value $x^\alpha$ at $x$ is called the **monomial function** $x^\alpha$.

A linear combination of the monomial functions $x^\alpha$ with $|\alpha| = n$ is called a **homogeneous polynomial function** of degree $n$, and the vector space of all of them is written $\operatorname{Hmg}_n$. The zero function belongs to $\operatorname{Hmg}_n$ for every $n$.

An element of $\operatorname{Har}_n = \{p \in \operatorname{Hmg}_n : \operatorname{lap} p = 0\}$ is called a **harmonic homogeneous polynomial** of degree $n$. Here "polynomial" refers to a function.

For $p \in \operatorname{Hmg}_n$ write $\lVert x \rVert^2p$ for the function with value $\lVert x \rVert^2p(x)$ at $x$, and similarly $\lVert x \rVert^{2j}p$. The following hold.

1. (Basis of monomials) The monomial functions with $|\alpha| = n$ form a basis of $\operatorname{Hmg}_n$, and $\dim \operatorname{Hmg}_n = (n + 1)(n + 2)/2$.
2. (One-step decomposition) $\operatorname{Har}_0 = \operatorname{Hmg}_0$ and $\operatorname{Har}_1 = \operatorname{Hmg}_1$. If $n \ge 2$, then for every $p \in \operatorname{Hmg}_n$ there are exactly one $h \in \operatorname{Har}_n$ and exactly one $q \in \operatorname{Hmg}_{n-2}$ with $p = h + \lVert x \rVert^2q$.
3. (Dimension) $\operatorname{Har}_n$ is a subspace of $\operatorname{Hmg}_n$ and $\dim \operatorname{Har}_n = 2n + 1$.
4. (Decomposition) If $p \in \operatorname{Hmg}_n$, then there is exactly one choice of $h_{n-2j} \in \operatorname{Har}_{n-2j}$, one for each integer $j$ with $0 \le j \le \frac{n}{2}$, such that $p = \sum_{0 \le j \le n/2} \lVert x \rVert^{2j}h_{n-2j}$.
5. (Homogeneity) Let $p \in \operatorname{Hmg}_n$.
   - (i) $p(\lambda x) = \lambda^np(x)$ for every real $\lambda$ and every $x \in \mathbb{R}^3$.
   - (ii) (**Euler's identity**) $\langle \operatorname{grad} p(x), x \rangle = n\,p(x)$ for every $x \in \mathbb{R}^3$.
   - (iii) If $r \in \operatorname{Hmg}_m$, then $pr \in \operatorname{Hmg}_{n+m}$.
6. (Orthogonal matrices) If $A$ is a $3 \times 3$ orthogonal matrix and $p \in \operatorname{Hmg}_n$, then the function with value $p(Ax)$ at $x$ also belongs to $\operatorname{Hmg}_n$. If $p \in \operatorname{Har}_n$, then this function also belongs to $\operatorname{Har}_n$.
:::

## 직관

동차다항함수는 반지름 방향의 모양이 정해진 함수입니다. 원점에서 한 방향으로 $\lambda$배 멀어지면 값이 $\lambda^n$배가 되므로, 단위구면 위의 값만 알면 전체를 압니다. 그래서 구면 위의 함수를 다항식으로 나타내는 일은 동차다항함수를 다루는 일과 같습니다.

그런데 구면 위에서는 $\lVert x \rVert^2 = 1$이므로, $q$와 $\lVert x \rVert^2q$는 차수가 다른데도 구면 위의 값이 같습니다. 이 겹침을 없애려면 $n$차 동차다항함수에서 $\lVert x \rVert^2q$ 꼴의 몫을 덜어 내야 합니다. 조화라는 조건이 바로 그 일을 합니다. 계수로 정한 알맞은 내적에서 "$\lVert x \rVert^2$을 곱하는 것"과 "라플라시안을 취하는 것"이 서로 맞바뀌는 짝이 되고, 그래서 라플라시안이 $0$인 것 전체가 $\lVert x \rVert^2q$ 꼴 전체의 직교 여공간이 됩니다.

차원도 이 그림에서 나옵니다. $n$차 동차다항함수는 $\frac{(n+1)(n+2)}{2}$차원이고 덜어 낸 부분은 $n - 2$차만큼인 $\frac{(n-1)n}{2}$차원이므로, 남는 것은 그 차인 $2n + 1$차원입니다.

## 증명

:::idea
$\operatorname{Hmg}_n$에 $\langle p, q \rangle_n = \sum \alpha!\,a_\alpha b_\alpha$라는 내적을 준다. 단항함수에서 계산하면 $\lVert x \rVert^2$을 곱하는 사상과 라플라시안이 서로 수반이다. 그러므로 $\operatorname{Har}_n$은 $\lVert x \rVert^2\operatorname{Hmg}_{n-2}$의 직교 여공간이고, 유한차원 내적공간의 직교 분해가 (2)와 (3)을 준다. (4)는 (2)를 되풀이한 것이다.
:::

:::hint
$\operatorname{lap} x^\alpha$를 계산하라. $x_i$로 두 번 미분하면 계수 $\alpha_i(\alpha_i - 1)$이 나온다. 이 수에 $\alpha_i$를 $2$만큼 줄인 열의 계승을 곱하면 무엇이 되는가?
:::

:::hint
$\langle \lVert x \rVert^2p, q \rangle_n = \langle p, \operatorname{lap} q \rangle_{n-2}$임을 단항함수 $p$, $q$에서 먼저 보여라.
:::

:::hint
$q \in \operatorname{Hmg}_n$의 라플라시안이 $0$인 것은 모든 $p \in \operatorname{Hmg}_{n-2}$에서 $\langle p, \operatorname{lap} q \rangle_{n-2} = 0$인 것과 같다.
:::

:::proof
단항함수는 좌표 함수의 곱이므로 동차다항함수는 몇 번이든 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)). $i \in \{1, 2, 3\}$에 대하여 $i$번째 항이 $1$이고 나머지가 $0$인 열을 $\mathbf{u}_i$로 쓰고, 열의 합과 정수배는 항마다 한다.

**(1)** $|\alpha| = n$인 단항함수들은 정의에 의해 $\operatorname{Hmg}_n$을 생성한다. 실수 $c_\alpha$들이 모든 $x$에서 $\sum_{|\alpha| = n} c_\alpha x^\alpha = 0$을 만족한다고 하자. $x = (s, t, 1)$을 넣으면 모든 실수 $s$, $t$에서
$$
\sum_{a=0}^{n}\Bigl(\sum_{b=0}^{n-a} c_{(a,\,b,\,n-a-b)}\,t^b\Bigr)s^a = 0
$$
이다. $t$를 고정하면 왼쪽은 $s$의 다항함수이므로 $s^a$의 계수는 모두 $0$이다([[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (2)). 그 계수는 $t$의 다항함수이고 모든 $t$에서 $0$이므로 같은 까닭으로 모든 $c_{(a, b, n-a-b)}$가 $0$이다. 따라서 이 단항함수들은 일차독립이고 기저이다. 그 개수는 $0 \le a \le n$마다 $b$가 $n - a + 1$가지이므로 $\sum_{a=0}^{n}(n - a + 1) = \frac{(n+1)(n+2)}{2}$이다.

**(5)** 세 식은 모두 $p$에 대하여 선형이고 (iii)은 $r$에 대해서도 선형이므로 단항함수에서 보이면 된다. $p = x^\alpha$, $|\alpha| = n$이라 하자. $(\lambda x)^\alpha = \lambda^{\alpha_1 + \alpha_2 + \alpha_3}x^\alpha = \lambda^nx^\alpha$이므로 (i)이다. $x_i\,\partial_i x^\alpha = \alpha_i x^\alpha$이므로($\alpha_i = 0$이면 양쪽이 $0$이다) $i$에 대하여 더하면 $n\,x^\alpha$이고, 이것이 (ii)이다. $r = x^\beta$, $|\beta| = m$이면 $x^\alpha x^\beta = x^{\alpha+\beta}$이고 $|\alpha + \beta| = n + m$이므로 (iii)이다.

**내적** $p = \sum_{|\alpha| = n} a_\alpha x^\alpha$, $q = \sum_{|\alpha| = n} b_\alpha x^\alpha$일 때
$$
\langle p, q \rangle_n = \sum_{|\alpha| = n} \alpha!\,a_\alpha b_\alpha
$$
로 둔다. (1)에 의해 계수는 하나로 정해지고, $\alpha! > 0$이므로 이것은 $\operatorname{Hmg}_n$ 위의 [[inner-product-space|내적]]이다. $n \ge 2$이고 $p \in \operatorname{Hmg}_{n-2}$, $q \in \operatorname{Hmg}_n$이면 다음이 성립한다.

(가) $\langle \lVert x \rVert^2p, q \rangle_n = \langle p, \operatorname{lap} q \rangle_{n-2}$이다.

먼저 $\lVert x \rVert^2 = x_1^2 + x_2^2 + x_3^2 \in \operatorname{Hmg}_2$이므로 (5)의 (iii)에 의해 $\lVert x \rVert^2p \in \operatorname{Hmg}_n$이다. 양쪽이 $p$와 $q$에 대하여 각각 선형이므로 $p = x^\beta$, $q = x^\alpha$에서 보이면 된다($|\beta| = n - 2$, $|\alpha| = n$). $\lVert x \rVert^2x^\beta = \sum_{i=1}^{3} x^{\beta + 2\mathbf{u}_i}$이므로 왼쪽은 $\alpha = \beta + 2\mathbf{u}_i$인 $i$마다 $\alpha!$을 더한 것이다. 한편 $\partial_i\partial_i x^\alpha$는 $\alpha_i \ge 2$이면 $\alpha_i(\alpha_i - 1)x^{\alpha - 2\mathbf{u}_i}$이고 $\alpha_i \le 1$이면 $0$이다. 특히 $\operatorname{lap} x^\alpha \in \operatorname{Hmg}_{n-2}$이다. 그러므로 오른쪽은 $\alpha = \beta + 2\mathbf{u}_i$인 $i$마다 $\alpha_i(\alpha_i - 1)\,\beta!$을 더한 것이고, 그런 $i$에서는 $\alpha_i(\alpha_i - 1)\,\beta! = \alpha!$이다. 두 쪽이 같다.

**(2)와 (3)** 라플라시안은 선형이므로 $\operatorname{Har}_n$은 부분공간이다. $n \le 1$이면 $n$차 단항함수는 $1$이거나 좌표 함수이고 이계 편도함수가 모두 $0$이므로 $\operatorname{Har}_n = \operatorname{Hmg}_n$이다. 그 차원은 (1)에 의해 $n = 0$이면 $1$, $n = 1$이면 $3$이고, 둘 다 $2n + 1$이다.

$n \ge 2$라 하고 $E = \{\lVert x \rVert^2q : q \in \operatorname{Hmg}_{n-2}\}$로 두자. $q$를 $\lVert x \rVert^2q$로 보내는 사상 $\operatorname{Hmg}_{n-2} \to \operatorname{Hmg}_n$은 선형이고 상이 $E$이다. 이 사상은 단사이다. $\lVert x \rVert^2q$가 영함수이면 $x \ne 0$인 모든 $x$에서 $q(x) = 0$이고, $q$는 연속이므로 원점에서도 $q(0) = 0$이기 때문이다. 따라서 $E$는 $\operatorname{Hmg}_n$의 부분공간이고 $\dim E = \dim \operatorname{Hmg}_{n-2}$이다([[isomorphism-and-bases|동형사상과 기저]]의 (3)).

$h \in \operatorname{Hmg}_n$에 대하여 $\operatorname{lap} h = 0$인 것은 정확히 모든 $q \in \operatorname{Hmg}_{n-2}$에서 $\langle q, \operatorname{lap} h \rangle_{n-2} = 0$일 때이고([[inner-product-space|내적과 내적공간]]의 (5)), (가)에 의해 이것은 정확히 모든 $q$에서 $\langle \lVert x \rVert^2q, h \rangle_n = 0$일 때, 곧 $h \in E^\perp$일 때이다. 그러므로 $\operatorname{Har}_n = E^\perp$이다. [[orthogonal-complement|직교 여공간]]의 (3)에 의해 모든 $p \in \operatorname{Hmg}_n$은 $h \in E^\perp$와 $E$의 원소의 합으로 한 가지로 쓰이고, $E$의 원소는 꼭 하나의 $q$로 $\lVert x \rVert^2q$이다. 이것이 (2)이다. 같은 항목의 (4)에 의해
$$
\begin{aligned}
\dim \operatorname{Har}_n &= \frac{(n + 1)(n + 2)}{2} - \frac{(n - 1)n}{2} \\
&= 2n + 1
\end{aligned}
$$
이다.

**(4)** $n$에 대한 귀납법을 쓴다. $n \le 1$이면 $j = 0$뿐이고 $h_n = p$이다. $n \ge 2$이고 $n - 2$에서 성립한다고 하자. (2)로 $p = h + \lVert x \rVert^2q$로 쓰고, 귀납 가정으로 $q = \sum_{0 \le j \le (n-2)/2}\lVert x \rVert^{2j}h_{n-2-2j}$로 쓰면 구하는 꼴이 된다. 거꾸로 (4)의 꼴이 주어지면 $j \ge 1$인 항을 모아 $\lVert x \rVert^2q$로 쓸 수 있으므로, (2)의 유일성으로 $h_n$과 $q$가 정해지고 귀납 가정의 유일성으로 나머지가 정해진다.

**(6)** $(Ax)_i = \sum_{j=1}^{3} A_{ij}x_j$이므로 $x$에서의 값이 $(Ax)_i$인 함수는 $\operatorname{Hmg}_1$에 든다. $x$에서의 값이 $(Ax)^\alpha$인 함수는 그런 함수 $|\alpha| = n$개의 곱이므로 (5)의 (iii)에 의해 $\operatorname{Hmg}_n$에 든다($n = 0$이면 값이 $1$인 상수함수이다). 일차결합을 취하면 첫 문장을 얻는다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (ii)를 $\lambda = 1$, $b = 0$으로 쓰면, $x$에서의 값이 $p(Ax)$인 함수의 $x$에서의 라플라시안은 $(\operatorname{lap} p)(Ax)$이다. $p \in \operatorname{Har}_n$이면 이것은 $0$이다.
:::

## 예시와 반례

:::example[1차와 2차]
$\operatorname{Har}_1$의 기저는 $x_1$, $x_2$, $x_3$입니다. $\operatorname{Har}_2$는 $5$차원이고
$$
\begin{gathered}
x_1x_2,\quad x_2x_3,\quad x_3x_1, \\
x_1^2 - x_2^2,\quad 2x_3^2 - x_1^2 - x_2^2
\end{gathered}
$$
이 기저입니다. 다섯 함수의 라플라시안은 모두 $0$입니다. 마지막 것은 $4 - 2 - 2 = 0$입니다. 단항함수의 계수를 보면 다섯이 일차독립임을 알 수 있습니다.
:::

:::example[네제곱의 분해]
$x_3^4$을 (4)처럼 나누면
$$
\begin{aligned}
x_3^4 &= h_4 + \lVert x \rVert^2h_2 + \lVert x \rVert^4h_0, \\
h_4 &= x_3^4 - \tfrac{6}{7}\lVert x \rVert^2x_3^2 + \tfrac{3}{35}\lVert x \rVert^4, \\
h_2 &= \tfrac{6}{7}x_3^2 - \tfrac{2}{7}\lVert x \rVert^2, \\
h_0 &= \tfrac{1}{5}
\end{aligned}
$$
입니다. $x_3^2$의 계수는 $-\frac{6}{7} + \frac{6}{7} = 0$이고, $\lVert x \rVert^4$의 계수는 $\frac{3}{35} - \frac{2}{7} + \frac{1}{5} = 0$입니다. $x_3 = 1$, $\lVert x \rVert = 1$로 두고 $h_4$에 $\frac{35}{8}$를 곱하면 $4$차 르장드르 다항식의 값 $1$이 됩니다.
:::

:::counterexample[조화다항식의 곱]
$x_1$은 조화이지만 $x_1 \cdot x_1 = x_1^2$의 라플라시안은 $2$입니다. 동차다항함수의 곱은 (5)의 (iii)처럼 동차다항함수이지만, 조화인 것끼리 곱해도 조화가 아닐 수 있습니다. (2)로 나누면 $x_1^2 = \bigl(x_1^2 - \frac{1}{3}\lVert x \rVert^2\bigr) + \lVert x \rVert^2\cdot\frac{1}{3}$입니다.
:::

## 확인 질문

:::check[왜 계수에 계승을 곱한 내적을 쓰는가?]
라플라시안을 취하면 계수에 $\alpha_i(\alpha_i - 1)$이 붙기 때문입니다. 계승을 곱해 두면 $\alpha_i(\alpha_i - 1)$이 $\alpha!$과 $(\alpha - 2\mathbf{u}_i)!$의 비가 되어, $\lVert x \rVert^2$을 곱하는 사상과 라플라시안이 서로 수반이 됩니다. 계승 없이 계수끼리만 곱한 내적에서는 이 등식이 깨집니다. 예를 들어 $p = 1$, $q = x_1^2$이면 $\lVert x \rVert^2p$와 $q$의 내적은 $1$이지만 $p$와 $\operatorname{lap} q = 2$의 내적은 $2$입니다.
:::

:::check[영함수가 아닌 조화인 동차다항식이 노름의 제곱으로 나누어떨어질 수 있는가?]
없습니다. $n \ge 2$이고 $h \in \operatorname{Har}_n$이며 $h = \lVert x \rVert^2q$($q \in \operatorname{Hmg}_{n-2}$)이면 $h = h + \lVert x \rVert^2\cdot 0$과 $h = 0 + \lVert x \rVert^2q$가 모두 (2)의 분해이므로, 유일성에 의해 $h = 0$입니다.
:::
