---
title: 라데마허 복잡도
title_en: Rademacher Complexity
aliases: [경험 라데마허 복잡도, 라데마허 평균, Rademacher complexity, empirical Rademacher complexity, Rademacher average]
kind: definition
field: statistics
msc: ["68Q32", "60E15"]
level: undergrad
summary: "부호를 마음대로 붙인 합에 집합의 점이 얼마나 잘 맞추는지를 모든 부호에서 평균한 수를 그 집합의 라데마허 복잡도라 한다. 함수류의 표본에서의 값과 그 평균을 정의하고, 단조성, 상수배와 평행이동, 볼록 껍질, 자료점 하나를 바꿀 때의 변화, 0–1 손실과의 관계를 증명한다."
requires: [standard-inner-product, norm-in-inner-product-space, upper-bound-and-supremum, sum-over-a-finite-set, convex-hull-of-a-set, supervised-learning-problem, supremum-and-arithmetic, cauchy-schwarz-inequality]
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.8절 Rademacher complexity, Definition 9, 식 (218), (219), p. 69; Basic properties of Rademacher complexity, p. 70–71"
    checked: original
    note: "출처는 함수류의 복잡도만 정의하고, 이 항목은 ℝⁿ 의 집합에 대한 것을 먼저 정의해 함수류의 것을 그것으로 정한다. (1)의 (ii), (2), (3), (4)는 출처의 singleton, monotonicity, scaling, convex hull 에 해당한다. 출처는 convex hull 을 유한한 함수류에 대해서만 적었고, 여기서는 유계이면 된다."
  - ref: ma-machine-learning-theory-notes
    loc: "4장 Generalization Bounds via Uniform Convergence, Definition 4.10 (Rademacher complexity), p. 31; Example 4.15, Remark 4.16, p. 32; 4.4.3절, p. 33; Definition 4.17 (Empirical Rademacher complexity), p. 34"
    checked: original
    note: "평균한 것과 표본마다의 것의 두 정의가 있다. 출처는 부호를 확률변수로 쓰고, 이 항목은 유한 개의 부호열 위의 평균으로 쓴다. Example 4.15 의 식 (4.52)–(4.58)은 (6)을 평균한 복잡도에서 보인 것이고, Remark 4.16 은 (3)의 평행이동이며, p. 35 의 식 (4.84)–(4.86)은 (5)의 한쪽 부등식이다. 4.4.3절은 분포가 한 점에 모인 경우를 다루며, 예시 '모든 부호에 맞추는 가설류'의 둘째 문단과 이어진다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{R}^n$의 표준내적 $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], 노름 $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|내적공간의 노름]], 상한은 [[upper-bound-and-supremum|상계와 상한]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]], 볼록 껍질 $\operatorname{conv}$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다. $Z = X \times Y$, 자료분포 $\mu$와 그 표본공간 $T$, 표본, $T^n$, $\mathbb{E}_{\mu^n}$, 가설과 가설류는 [[supervised-learning-problem|학습 문제와 위험]]의 것이다. $n$은 자연수이고, $\{-1, 1\}^n$은 모든 성분이 $-1$이거나 $1$인 $\mathbb{R}^n$의 점 $\sigma = (\sigma_1, \dots, \sigma_n)$ 전체의 집합이며 원소가 $2^n$개이다.

**집합의 라데마허 복잡도.** $A \subseteq \mathbb{R}^n$이 공집합이 아니고 유계라고 하자. 곧 모든 $a \in A$에서 $\lVert a \rVert \le r$인 실수 $r$가 있다.
$$
\mathfrak{R}(A) = \frac{1}{2^n} \sum_{\sigma \in \{-1, 1\}^n} \sup_{a \in A} \frac1n \langle \sigma, a \rangle
$$
를 $A$의 **라데마허 복잡도**(Rademacher complexity)라 한다. 코시–슈바르츠 부등식에 의해 $|\langle \sigma, a \rangle| \le \sqrt{n}\,r$이므로 상한은 실수이다.

**함수류의 라데마허 복잡도.** $U$를 집합, $F$를 $U$에서 $\mathbb{R}$로의 함수의 공집합이 아닌 집합, $u = (u_1, \dots, u_n) \in U^n$이라 하자. 여기서 $U^n$은 $\{1, \dots, n\}$에서 $U$로의 함수 전체의 집합이다.
$$
F(u) = \{(f(u_1), \dots, f(u_n)) : f \in F\}
$$
로 쓰고, 이것이 유계일 때
$$
\mathfrak{R}_u(F) = \mathfrak{R}(F(u))
$$
를 $u$에서의 $F$의 **경험 라데마허 복잡도**(empirical Rademacher complexity)라 한다. $U = Z$이고 $\mu$가 자료분포이며, 실수 $a \le b$가 있어 모든 $f \in F$와 $z \in T$에서 $a \le f(z) \le b$이면
$$
\mathfrak{R}_{\mu, n}(F) = \mathbb{E}_{\mu^n}\bigl(\mathfrak{R}_s(F)\bigr)
$$
를 $F$의 **라데마허 복잡도**라 한다. 아래 (1)의 (iii)에 의해 $s \in T^n$에서의 값이 $\mathfrak{R}_s(F)$인 함수는 유계이므로 기댓값이 있다.

다음이 성립한다. $A, B \subseteq \mathbb{R}^n$은 공집합이 아닌 유계집합이다.

1. (범위)
   - (i) 모든 $a \in A$에서 $\lVert a \rVert \le r$이면 $0 \le \mathfrak{R}(A) \le r/\sqrt{n}$이다.
   - (ii) $a \in \mathbb{R}^n$이면 $\mathfrak{R}(\{a\}) = 0$이다. 따라서 함수 하나로 된 $F$에서는 $\mathfrak{R}_u(F) = 0$이다.
   - (iii) 실수 $a \le b$가 있어 모든 $f \in F$와 $1 \le i \le n$인 모든 $i$에서 $a \le f(u_i) \le b$이면 $F(u)$는 유계이고 $0 \le \mathfrak{R}_u(F) \le (b - a)/2$이다.
2. (단조성) $A \subseteq B$이면 $\mathfrak{R}(A) \le \mathfrak{R}(B)$이다. 따라서 $\emptyset \ne F' \subseteq F$이고 $F(u)$가 유계이면 $\mathfrak{R}_u(F') \le \mathfrak{R}_u(F)$이다.
3. (상수배와 평행이동) $c \in \mathbb{R}$, $v \in \mathbb{R}^n$이면 $\mathfrak{R}(\{ca + v : a \in A\}) = |c|\,\mathfrak{R}(A)$이다.
4. (볼록 껍질) $\operatorname{conv} A$는 유계이고 $\mathfrak{R}(\operatorname{conv} A) = \mathfrak{R}(A)$이다.
5. (자료점 하나를 바꿀 때) $u, u' \in U^n$이고 $k \in \{1, \dots, n\}$이며 $j \ne k$인 모든 $j$에서 $u_j = u'_j$라 하자. 실수 $a \le b$가 있어 모든 $f \in F$와 모든 $i$에서 $f(u_i)$와 $f(u'_i)$가 $[a, b]$에 들면 $|\mathfrak{R}_u(F) - \mathfrak{R}_{u'}(F)| \le (b - a)/n$이다.
6. (0–1 손실) $Y = \{-1, 1\}$이고 $\mathcal{H}$가 공집합이 아닌 가설류라 하자. 가설 $h$에 대하여 $\ell_h : Z \to \mathbb{R}$를 $h(x) \ne y$이면 $\ell_h(x, y) = 1$, $h(x) = y$이면 $\ell_h(x, y) = 0$으로 정한다. $s = ((x_1, y_1), \dots, (x_n, y_n)) \in Z^n$이고 $x = (x_1, \dots, x_n)$이면
   $$
   \mathfrak{R}_s(\{\ell_h : h \in \mathcal{H}\}) = \frac12\,\mathfrak{R}_x(\mathcal{H})
   $$
   이다. 오른쪽에서는 $\mathcal{H}$의 가설을 $X$에서 $\mathbb{R}$로의 함수로 본다.
:::

:::english
The standard inner product $\langle \cdot, \cdot \rangle$ and norm $\lVert \cdot \rVert$ of $\mathbb{R}^n$, suprema, sums over finite sets and the convex hull $\operatorname{conv}$ are as defined earlier; $Z = X \times Y$, data distributions $\mu$ with sample space $T$, samples, $T^n$, $\mathbb{E}_{\mu^n}$, hypotheses and hypothesis classes are as in the definition of the supervised learning problem. Let $n$ be a natural number, and let $\{-1, 1\}^n$ be the set of all points $\sigma = (\sigma_1, \dots, \sigma_n)$ of $\mathbb{R}^n$ all of whose components are $-1$ or $1$; it has $2^n$ elements.

**Rademacher complexity of a set.** Let $A \subseteq \mathbb{R}^n$ be nonempty and bounded, that is, $\lVert a \rVert \le r$ for all $a \in A$ with some real number $r$. Then
$$
\mathfrak{R}(A) = \frac{1}{2^n} \sum_{\sigma \in \{-1, 1\}^n} \sup_{a \in A} \frac1n \langle \sigma, a \rangle
$$
is the **Rademacher complexity** of $A$. By the Cauchy–Schwarz inequality $|\langle \sigma, a \rangle| \le \sqrt{n}\,r$, so the suprema are real numbers.

**Rademacher complexity of a class of functions.** Let $U$ be a set, $F$ a nonempty set of functions from $U$ to $\mathbb{R}$, and $u = (u_1, \dots, u_n) \in U^n$, where $U^n$ is the set of all functions from $\{1, \dots, n\}$ to $U$. Write
$$
F(u) = \{(f(u_1), \dots, f(u_n)) : f \in F\} .
$$
If this set is bounded,
$$
\mathfrak{R}_u(F) = \mathfrak{R}(F(u))
$$
is the **empirical Rademacher complexity** of $F$ at $u$. If $U = Z$, $\mu$ is a data distribution, and there are real numbers $a \le b$ with $a \le f(z) \le b$ for all $f \in F$ and $z \in T$, then
$$
\mathfrak{R}_{\mu, n}(F) = \mathbb{E}_{\mu^n}\bigl(\mathfrak{R}_s(F)\bigr)
$$
is the **Rademacher complexity** of $F$. By (1)(iii) below, the function whose value at $s \in T^n$ is $\mathfrak{R}_s(F)$ is bounded, so the expectation exists.

The following hold. Here $A, B \subseteq \mathbb{R}^n$ are nonempty bounded sets.

1. (Range)
   - (i) If $\lVert a \rVert \le r$ for all $a \in A$, then $0 \le \mathfrak{R}(A) \le r/\sqrt{n}$.
   - (ii) $\mathfrak{R}(\{a\}) = 0$ for $a \in \mathbb{R}^n$. Hence $\mathfrak{R}_u(F) = 0$ if $F$ consists of one function.
   - (iii) If there are real numbers $a \le b$ with $a \le f(u_i) \le b$ for all $f \in F$ and all $i$ with $1 \le i \le n$, then $F(u)$ is bounded and $0 \le \mathfrak{R}_u(F) \le (b - a)/2$.
2. (Monotonicity) If $A \subseteq B$, then $\mathfrak{R}(A) \le \mathfrak{R}(B)$. Hence $\mathfrak{R}_u(F') \le \mathfrak{R}_u(F)$ if $\emptyset \ne F' \subseteq F$ and $F(u)$ is bounded.
3. (Multiples and translates) For $c \in \mathbb{R}$ and $v \in \mathbb{R}^n$, $\mathfrak{R}(\{ca + v : a \in A\}) = |c|\,\mathfrak{R}(A)$.
4. (Convex hull) $\operatorname{conv} A$ is bounded and $\mathfrak{R}(\operatorname{conv} A) = \mathfrak{R}(A)$.
5. (Changing one data point) Let $u, u' \in U^n$, $k \in \{1, \dots, n\}$ and $u_j = u'_j$ for all $j \ne k$. If there are real numbers $a \le b$ such that $f(u_i)$ and $f(u'_i)$ lie in $[a, b]$ for all $f \in F$ and all $i$, then $|\mathfrak{R}_u(F) - \mathfrak{R}_{u'}(F)| \le (b - a)/n$.
6. (0–1 loss) Let $Y = \{-1, 1\}$ and let $\mathcal{H}$ be a nonempty hypothesis class. For a hypothesis $h$ define $\ell_h : Z \to \mathbb{R}$ by $\ell_h(x, y) = 1$ if $h(x) \ne y$ and $\ell_h(x, y) = 0$ if $h(x) = y$. If $s = ((x_1, y_1), \dots, (x_n, y_n)) \in Z^n$ and $x = (x_1, \dots, x_n)$, then
   $$
   \mathfrak{R}_s(\{\ell_h : h \in \mathcal{H}\}) = \frac12\,\mathfrak{R}_x(\mathcal{H}) .
   $$
   On the right the hypotheses in $\mathcal{H}$ are regarded as functions from $X$ to $\mathbb{R}$.
:::

## 직관

동전을 $n$번 던져 나온 앞뒤를 미리 적어 둔 답안지 묶음으로 맞히는 놀이를 생각합시다. 답안지가 한 장뿐이면 맞힌 개수와 틀린 개수는 평균해서 같습니다. 답안지가 많으면 동전을 본 뒤에 가장 잘 맞는 것을 고를 수 있으므로 성적이 좋아집니다. 동전에는 배울 것이 없으므로 이 성적은 실력이 아니라 답안지가 얼마나 다양한지를 잽니다. 라데마허 복잡도가 이 수입니다.

$\sigma$가 동전의 결과이고 $A$의 점이 답안지입니다. $\tfrac1n\langle \sigma, a \rangle$는 $a$의 성분이 $1$과 $-1$이면 맞힌 비율에서 틀린 비율을 뺀 값입니다. 함수류 $F$에서는 표본의 점마다 함수의 값을 읽은 벡터가 답안지입니다. 표본을 보고 고를 수 있는 함수가 많을수록 아무 뜻 없는 부호에도 잘 맞출 수 있고, 그만큼 표본에서의 성적을 믿기 어렵습니다.

이 수는 집합의 원소의 개수보다 모양을 봅니다. (4)에 의해 삼각형의 꼭짓점 세 개와 삼각형 전체는 복잡도가 같습니다. (3)에서 모든 점을 나란히 옮겨도 값이 그대로인 것은, 답안지 모두에 같은 것을 더하면 그 몫이 부호의 평균에서 사라지기 때문입니다.

## 성질의 증명

:::proof
먼저 모든 $a \in \mathbb{R}^n$에서
$$
\sum_{\sigma \in \{-1, 1\}^n} \langle \sigma, a \rangle = 0
$$
임을 보인다. 왼쪽을 $S$라 하자. $\sigma$를 $-\sigma$로 보내는 것은 $\{-1, 1\}^n$에서 자신으로의 전단사이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)에 의해 $S = -S$이고, $S = 0$이다.

$\sigma \in \{-1, 1\}^n$에 대하여 $m_A(\sigma) = \sup_{a \in A} \langle \sigma, a \rangle$로 쓴다. $\tfrac1n > 0$이므로 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (2)에 의해 $\mathfrak{R}(A) = \tfrac{1}{n2^n} \sum_{\sigma} m_A(\sigma)$이다.

**(1)** (i) $a_0 \in A$를 하나 잡으면 모든 $\sigma$에서 $m_A(\sigma) \ge \langle \sigma, a_0 \rangle$이므로 $\sum_\sigma m_A(\sigma) \ge 0$이다. $\lVert \sigma \rVert = \sqrt{n}$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $m_A(\sigma) \le \sqrt{n}\,r$이고 $\mathfrak{R}(A) \le \tfrac{\sqrt{n}\,r}{n} = \tfrac{r}{\sqrt{n}}$이다. (ii) $m_{\{a\}}(\sigma) = \langle \sigma, a \rangle$이므로 위의 식에서 나온다. (iii) $F(u)$의 점은 모든 성분의 절댓값이 $\max\{|a|, |b|\}$ 이하이므로 $F(u)$는 유계이다. 모든 성분이 $\tfrac{a + b}{2}$인 벡터를 $v$라 하자. $w \in F(u)$이면 $w - v$의 성분의 절댓값은 $\tfrac{b - a}{2}$ 이하이므로 $\langle \sigma, w - v \rangle \le \tfrac{n(b - a)}{2}$이다. 따라서 $\{w - v : w \in F(u)\}$의 복잡도는 $\tfrac{b - a}{2}$ 이하이고, 아래 (3)에 의해 그것은 $\mathfrak{R}_u(F)$와 같다.

**(2)** $A \subseteq B$이면 상한과 덧셈·곱셈의 (4)에 의해 모든 $\sigma$에서 $m_A(\sigma) \le m_B(\sigma)$이다. $F' \subseteq F$이면 $F'(u) \subseteq F(u)$이다.

**(3)** $A' = \{ca + v : a \in A\}$라 하자. $c = 0$이면 $A' = \{v\}$이므로 (1)의 (ii)에 의해 양변이 $0$이다. $c \ne 0$이면 $c$의 부호를 $\kappa \in \{-1, 1\}$로 써서 $c = \kappa|c|$라 하자. $\langle \sigma, ca + v \rangle = |c|\,\langle \kappa\sigma, a \rangle + \langle \sigma, v \rangle$이므로 상한과 덧셈·곱셈의 (1)과 (2)에 의해
$$
m_{A'}(\sigma) = |c|\,m_A(\kappa\sigma) + \langle \sigma, v \rangle
$$
이다. 모든 $\sigma$에서 더하면 둘째 항의 합은 $0$이고, $\sigma$를 $\kappa\sigma$로 보내는 것은 전단사이므로 첫째 항의 합은 $|c| \sum_\sigma m_A(\sigma)$이다.

**(4)** $x \in \operatorname{conv} A$이면 공집합이 아닌 유한집합 $E \subseteq A$와 그 위의 볼록 계수 $t$가 있어 $x = \sum_{e \in E} t(e)\,e$이다. 모든 $a \in A$에서 $\lVert a \rVert \le r$이면 삼각부등식에 의해 $\lVert x \rVert \le \sum_{e \in E} t(e)\,r = r$이므로 $\operatorname{conv} A$는 유계이다. 또
$$
\begin{aligned}
\langle \sigma, x \rangle &= \sum_{e \in E} t(e)\,\langle \sigma, e \rangle \\
&\le \sum_{e \in E} t(e)\,m_A(\sigma) = m_A(\sigma)
\end{aligned}
$$
이므로 $m_{\operatorname{conv} A}(\sigma) \le m_A(\sigma)$이다. $A \subseteq \operatorname{conv} A$이므로 거꾸로 된 부등식도 성립한다.

**(5)** $f \in F$에 대하여 $w_f = (f(u_1), \dots, f(u_n))$, $w'_f = (f(u'_1), \dots, f(u'_n))$이라 하자. 두 벡터는 $k$번째 성분에서만 다를 수 있고 그 차의 절댓값은 $b - a$ 이하이므로
$$
\begin{aligned}
\langle \sigma, w_f \rangle &\le \langle \sigma, w'_f \rangle + (b - a) \\
&\le m_{F(u')}(\sigma) + (b - a)
\end{aligned}
$$
이다. $f$에 대한 상한을 잡고 $\sigma$에 대해 평균하여 $n$으로 나누면 $\mathfrak{R}_u(F) \le \mathfrak{R}_{u'}(F) + \tfrac{b - a}{n}$이다. $u$와 $u'$을 바꾸어도 같다.

**(6)** $y_i$와 $h(x_i)$는 $1$이거나 $-1$이므로 $h(x_i) = y_i$이면 $y_ih(x_i) = 1$, $h(x_i) \ne y_i$이면 $y_ih(x_i) = -1$이다. 따라서 $\ell_h(x_i, y_i) = \tfrac12 - \tfrac12 y_ih(x_i)$이다. $D = \{(y_1h(x_1), \dots, y_nh(x_n)) : h \in \mathcal{H}\}$라 하면 (3)에 의해 왼쪽은 $\tfrac12\,\mathfrak{R}(D)$이다. $\sigma' = (\sigma_1y_1, \dots, \sigma_ny_n)$이라 하면 $\langle \sigma, (y_ih(x_i))_i \rangle = \langle \sigma', (h(x_i))_i \rangle$이므로 $m_D(\sigma) = m_{\mathcal{H}(x)}(\sigma')$이다. $\sigma$를 $\sigma'$으로 보내는 것은 두 번 하면 처음으로 돌아오므로 전단사이고, $\mathfrak{R}(D) = \mathfrak{R}(\mathcal{H}(x)) = \mathfrak{R}_x(\mathcal{H})$이다.
:::

## 예시와 반례

:::example[평면의 두 점과 정사각형]
$n = 2$이고 $A = \{(0, 0), (1, 1)\}$이라 합시다. $\tfrac12\langle \sigma, a \rangle$의 상한은 $\sigma = (1, 1)$일 때 $1$이고, 나머지 세 부호에서는 $0$입니다. 따라서 $\mathfrak{R}(A) = \tfrac14$입니다. (4)에 의해 두 점을 잇는 선분 전체의 복잡도도 $\tfrac14$입니다.

$B = \{-1, 1\}^2$이면 $a = \sigma$로 잡을 수 있으므로 모든 부호에서 상한이 $1$이고 $\mathfrak{R}(B) = 1$입니다. 이것은 네 꼭짓점을 갖는 정사각형의 복잡도이기도 합니다. $B$의 점의 노름은 $\sqrt2$이므로 (1)의 (i)의 위쪽 한계 $\sqrt2/\sqrt2 = 1$에 이릅니다.
:::

:::example[모든 부호에 맞추는 가설류]
$Y = \{-1, 1\}$이고 $x_1, \dots, x_n$이 서로 다른 입력이라 합시다. $\mathcal{H} = Y^X$이면 $\mathcal{H}(x) = \{-1, 1\}^n$이므로 $\mathfrak{R}_x(\mathcal{H}) = 1$이고, (6)에 의해 0–1 손실의 함수류의 복잡도는 $\tfrac12$입니다. 이것은 값이 $[0, 1]$에 드는 함수류에서 (1)의 (iii)이 허용하는 가장 큰 값입니다. 표본이 아무리 길어도 줄지 않습니다.

입력이 모두 같으면 사정이 다릅니다. $x_1 = \dots = x_n$이면 $\mathcal{H}(x)$는 모든 성분이 $1$인 점과 모든 성분이 $-1$인 점 둘뿐이고, $\mathfrak{R}_x(\mathcal{H})$는 $|\sigma_1 + \cdots + \sigma_n|/n$의 평균입니다. $n = 2$이면 $\tfrac12$입니다.
:::

:::counterexample[복잡도가 0 인 두 집합의 합집합]
$n = 1$이고 $A = \{1\}$, $B = \{-1\}$이면 $\mathfrak{R}(A) = \mathfrak{R}(B) = 0$이지만 $\mathfrak{R}(A \cup B) = 1$입니다. 합집합의 복잡도를 두 복잡도의 합이나 최댓값으로 누를 수는 없습니다. 답안지가 한 장일 때와 두 장일 때의 차이가 그대로 나타난 것입니다.
:::

## 확인 질문

:::check[$n = 1$이고 $A = [0, 3]$이면 $\mathfrak{R}(A)$는 얼마인가?]
$\sigma = 1$에서 상한은 $3$이고 $\sigma = -1$에서 상한은 $0$이므로 $\mathfrak{R}(A) = \tfrac32$입니다. (1)의 (iii)의 $(b - a)/2$와 같습니다.
:::

:::check[$F$의 모든 함수에 같은 함수 $g : U \to \mathbb{R}$를 더한 함수류의 경험 라데마허 복잡도는 어떻게 달라지는가?]
달라지지 않습니다. 새 함수류의 점의 집합은 $F(u)$를 $(g(u_1), \dots, g(u_n))$만큼 평행이동한 것이므로 (3)에서 $c = 1$인 경우입니다.
:::
