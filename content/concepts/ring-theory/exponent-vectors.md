---
title: 지수 벡터
title_en: Exponent Vectors
aliases: [단위 지수, 성분별 순서, 전체 차수, 성분별 최댓값, 마지막 성분 떼기, exponent vector, multi-index, multiindex, unit exponent, componentwise order, total degree, componentwise maximum]
kind: definition
field: ring-theory
msc: ["13"]
level: undergrad
summary: 0 이상인 정수 n 개의 열을 지수 벡터라 하고, 성분별 합, 성분별 순서, 성분의 합인 전체 차수, 성분별 최댓값을 정한다. 소거 법칙과 차, 순서가 전순서인 경우(n 이 1 이하), 차수의 덧셈성, 상한, 아래에 있는 지수 벡터가 유한 개라는 것, 마지막 성분 떼기와 자리 바꾸기를 증명한다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, inverse-function, function-composition, recursion-theorem, prime-number, well-ordering-principle, even-and-odd, finite-set, subset-of-finite-set, image-of-finite-set, adding-or-removing-an-element, partial-order, bounds-in-a-partially-ordered-set, number-of-functions, number-groups, finite-sums-in-a-ring, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, multiset]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "4.2.3 Multivariate polynomials, Definition 4.2.4 (p.322)"
    checked: original
    note: "출처는 단항식 전체의 모노이드 C^(n) 을 정하면서 그것이 이름만 바꾼 모노이드 (N^n, +, 0) 이라고 적고, 덧셈은 성분별이며 0 은 n-튜플 (0, 0, …, 0) 이라고 설명한다. 출처의 N 은 0 을 포함한다. 이 항목의 지수 벡터와 (1)의 덧셈은 이 N^n 이다. 출처는 지수만 따로 떼어 이름을 붙이지 않고 단항식의 언어로 말하며, n = 0 도 허락한다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.2.1 Degrees, Definition 6.2.2 와 그 뒤의 예 (p.484)"
    checked: original
    note: "출처는 단항식 x₁^{a₁}⋯x_n^{a_n} 의 차수를 a₁ + a₂ + ⋯ + a_n 으로 정하고 deg m 으로 쓴다. 이 항목은 같은 수를 지수 벡터 쪽에서 |α| 로 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
집합, 곱집합, 함수와 함수의 같음, 전단사, 역함수, 합성은 [[set]], [[cartesian-product]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[function-composition]]의 것이고, $\{1, \dots, n\}$과 유한집합은 [[finite-set]]의 것이다. $\mathbb{Z}_{\ge 0} = \{i \in \mathbb{Z} : i \ge 0\}$으로 쓰고, 정수의 순서는 [[well-ordering-principle|정렬 원리]]의 것이다. 합의 기호 $\sum_{k=1}^{n}$은 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다. $n$은 $0$ 이상인 정수이다.

**지수 벡터.** $\{1, \dots, n\}$에서 $\mathbb{Z}_{\ge 0}$으로의 함수, 곧 $0$ 이상인 정수의 길이 $n$인 열을 길이 $n$인 **지수 벡터**(exponent vector)라 하고, 그 전체의 집합을 $\mathbb{Z}_{\ge 0}^{n}$으로 쓴다. 이것은 [[number-of-functions|함수의 개수]]의 기호로 함수 전체의 집합 $\mathbb{Z}_{\ge 0}^{\{1, \dots, n\}}$이다. $\alpha \in \mathbb{Z}_{\ge 0}^{n}$의 $k$에서의 값을 $\alpha_k$로 쓰고 $k$번째 **성분**이라 하며, $\alpha = (\alpha_1, \dots, \alpha_n)$으로 나타낸다. $\alpha = \beta$인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $\alpha_k = \beta_k$일 때이다. $n = 0$이면 $\{1, \dots, n\} = \emptyset$이고 $\mathbb{Z}_{\ge 0}^{0} = \{\emptyset\}$은 원소가 하나인 집합이다.

$\alpha, \beta \in \mathbb{Z}_{\ge 0}^{n}$에 대하여 다음을 정한다.

- **합** $\alpha + \beta$는 모든 $k$에서 $(\alpha + \beta)_k = \alpha_k + \beta_k$인 지수 벡터이다.
- $\mathbf{0}$은 모든 성분이 $0$인 지수 벡터이다. $n \ge 1$이고 $k \in \{1, \dots, n\}$이면, $k$번째 성분이 $1$이고 다른 성분이 모두 $0$인 지수 벡터를 $\mathbf{u}_k$로 쓰고 $k$번째 **단위 지수**라 한다.
- (**성분별 순서**) $\alpha \le \beta$는 "모든 $k \in \{1, \dots, n\}$에서 $\alpha_k \le \beta_k$"를 뜻한다.
- $|\alpha| = \sum_{k=1}^{n} \alpha_k$로 쓰고 $\alpha$의 **전체 차수**(total degree)라 한다. 집합의 원소의 개수나 수의 절댓값과 같은 막대이지만, 막대 안이 지수 벡터이면 이 뜻이다. $\alpha$는 [[multiset|중복집합]]의 (2)에 의해 $\{1, \dots, n\}$ 위의 중복집합이기도 하고, $|\alpha|$는 그 크기와 같은 수이다.
- $\alpha \vee \beta$는 $k$번째 성분이 $\alpha_k$와 $\beta_k$ 가운데 작지 않은 쪽(둘이 같으면 그 수)인 지수 벡터이고, $\alpha$와 $\beta$의 **성분별 최댓값**이라 한다.

다음이 성립한다. 아래에서 $\alpha, \beta, \gamma, \delta \in \mathbb{Z}_{\ge 0}^{n}$이다.

1. (덧셈)
   - (i) $(\alpha + \beta) + \gamma = \alpha + (\beta + \gamma)$, $\alpha + \beta = \beta + \alpha$, $\alpha + \mathbf{0} = \alpha$이다. 그래서 세 지수 벡터의 합은 괄호 없이 쓴다.
   - (ii) (소거) $\alpha + \gamma = \beta + \gamma$이면 $\alpha = \beta$이다.
   - (iii) $\alpha + \beta = \mathbf{0}$이면 $\alpha = \beta = \mathbf{0}$이다.
2. (성분별 순서)
   - (i) $\le$는 $\mathbb{Z}_{\ge 0}^{n}$ 위의 [[partial-order|부분순서]]이고, 모든 $\alpha$에서 $\mathbf{0} \le \alpha$이다.
   - (ii) (차) $\alpha \le \beta$인 것은 정확히 $\beta = \alpha + \gamma$인 $\gamma \in \mathbb{Z}_{\ge 0}^{n}$이 있을 때이다. 이때 그런 $\gamma$는 하나뿐이고 그 $k$번째 성분은 $\beta_k - \alpha_k$이다. 이 $\gamma$를 $\beta - \alpha$로 쓴다.
   - (iii) $\alpha \le \beta$인 것은 정확히 $\alpha + \gamma \le \beta + \gamma$일 때이다. $\alpha \le \beta$이고 $\gamma \le \delta$이면 $\alpha + \gamma \le \beta + \delta$이다. 특히 $\alpha \le \alpha + \beta$이다.
3. (전순서인 경우) $n \le 1$이면 $\le$는 전순서이다. $n \ge 2$이면 $\mathbf{u}_1$과 $\mathbf{u}_2$는 비교 가능하지 않으므로 $\le$는 전순서가 아니다.
4. (전체 차수)
   - (i) $|\alpha|$는 $0$ 이상인 정수이고, 모든 $k \in \{1, \dots, n\}$에서 $\alpha_k \le |\alpha|$이다. $|\alpha| = 0$인 것은 정확히 $\alpha = \mathbf{0}$일 때이고, $|\mathbf{u}_k| = 1$이다.
   - (ii) $|\alpha + \beta| = |\alpha| + |\beta|$이다.
   - (iii) $\alpha \le \beta$이면 $|\alpha| \le |\beta|$이다. $\alpha \le \beta$이고 $\alpha \ne \beta$이면 $|\alpha| < |\beta|$이다.
   - (iv) (단위 지수 하나 떼기) $\alpha \ne \mathbf{0}$이면 $\alpha_k \ge 1$인 $k \in \{1, \dots, n\}$이 있다. 그런 $k$마다 $\mathbf{u}_k \le \alpha$이고 $\alpha = (\alpha - \mathbf{u}_k) + \mathbf{u}_k$, $|\alpha - \mathbf{u}_k| = |\alpha| - 1$이다.
5. (성분별 최댓값)
   - (i) $\alpha \le \delta$이고 $\beta \le \delta$인 것은 정확히 $\alpha \vee \beta \le \delta$일 때이다. 특히 $\alpha \le \alpha \vee \beta$이고 $\beta \le \alpha \vee \beta$이다. 곧 $\alpha \vee \beta$는 부분순서집합 $(\mathbb{Z}_{\ge 0}^{n}, \le)$에서 $\{\alpha, \beta\}$의 [[bounds-in-a-partially-ordered-set|상한]]이다.
   - (ii) $\alpha \vee \beta = \beta \vee \alpha$, $\alpha \vee \alpha = \alpha$이고, $\alpha \vee \beta = \beta$인 것은 정확히 $\alpha \le \beta$일 때이다.
   - (iii) $\alpha \vee \beta \le \alpha + \beta$이다. $\alpha \vee \beta = \alpha + \beta$인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $\alpha_k = 0$이거나 $\beta_k = 0$일 때이다.
6. (유한성) $d$가 정수이면 다음 세 집합은 유한집합이다.
   - (i) $\{\beta \in \mathbb{Z}_{\ge 0}^{n} : \beta \le \gamma\}$
   - (ii) $\{(\alpha, \beta) \in \mathbb{Z}_{\ge 0}^{n} \times \mathbb{Z}_{\ge 0}^{n} : \alpha + \beta = \gamma\}$
   - (iii) $\{\alpha \in \mathbb{Z}_{\ge 0}^{n} : |\alpha| \le d\}$
7. (마지막 성분 떼기) $n \ge 1$이라 하자. $\alpha$의 처음 $n - 1$개의 성분으로 이루어진 지수 벡터, 곧 $\alpha$의 $\{1, \dots, n-1\}$로의 [[adding-or-removing-an-element|제한]]을 $\alpha' \in \mathbb{Z}_{\ge 0}^{n-1}$으로 쓴다. $\alpha$에 순서쌍 $(\alpha', \alpha_n)$을 대응시키는 함수 $\mathbb{Z}_{\ge 0}^{n} \to \mathbb{Z}_{\ge 0}^{n-1} \times \mathbb{Z}_{\ge 0}$은 전단사이다. $\rho \in \mathbb{Z}_{\ge 0}^{n-1}$과 $j \in \mathbb{Z}_{\ge 0}$에 대하여 $\alpha' = \rho$, $\alpha_n = j$인 하나뿐인 $\alpha$를 $\rho \frown j$로 쓴다. 또 다음이 성립한다.
   - (i) $(\alpha + \beta)' = \alpha' + \beta'$이고 $|\alpha| = |\alpha'| + \alpha_n$이다. $\mathbf{0}' = \mathbf{0}$, $\mathbf{u}_n = \mathbf{0} \frown 1$이고 $1 \le k \le n - 1$이면 $\mathbf{u}_k = \mathbf{u}_k \frown 0$이다. 뒤의 두 등식의 오른쪽의 $\mathbf{0}$, $\mathbf{u}_k$는 길이 $n - 1$인 것이다.
   - (ii) $\alpha \le \beta$인 것은 정확히 $\alpha' \le \beta'$이고 $\alpha_n \le \beta_n$일 때이다.
8. (자리 바꾸기) $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$이 전단사이면, $\alpha \circ \sigma^{-1}$은 모든 $k$에서 $\sigma(k)$번째 성분이 $\alpha_k$인 지수 벡터이다. $\alpha$에 $\alpha \circ \sigma^{-1}$을 대응시키는 함수 $\mathbb{Z}_{\ge 0}^{n} \to \mathbb{Z}_{\ge 0}^{n}$은 전단사이고 다음이 성립한다: $(\alpha + \beta) \circ \sigma^{-1} = \alpha \circ \sigma^{-1} + \beta \circ \sigma^{-1}$이다. $\mathbf{0} \circ \sigma^{-1} = \mathbf{0}$이고 $\mathbf{u}_k \circ \sigma^{-1} = \mathbf{u}_{\sigma(k)}$이다. $|\alpha \circ \sigma^{-1}| = |\alpha|$이다. $\alpha \le \beta$인 것은 정확히 $\alpha \circ \sigma^{-1} \le \beta \circ \sigma^{-1}$일 때이다.
:::

:::english
Sets, Cartesian products, functions and their equality, bijections, inverse functions and composition are as in the corresponding items, and $\{1, \dots, n\}$ and finite sets are as in the item on finite sets. We write $\mathbb{Z}_{\ge 0} = \{i \in \mathbb{Z} : i \ge 0\}$; the order on the integers is that of the item on the well-ordering principle. The symbol $\sum_{k=1}^{n}$ is the finite sum in the additive group $(\mathbb{Z}, +)$. Throughout, $n$ is an integer with $n \ge 0$.

**Exponent vectors.** A function from $\{1, \dots, n\}$ to $\mathbb{Z}_{\ge 0}$, that is, a sequence of length $n$ of integers $\ge 0$, is called an **exponent vector** of length $n$, and the set of all of them is written $\mathbb{Z}_{\ge 0}^{n}$. In the notation of the item on the number of functions this is the set of functions $\mathbb{Z}_{\ge 0}^{\{1, \dots, n\}}$. The value of $\alpha \in \mathbb{Z}_{\ge 0}^{n}$ at $k$ is written $\alpha_k$ and called the $k$th **component**, and we write $\alpha = (\alpha_1, \dots, \alpha_n)$. We have $\alpha = \beta$ if and only if $\alpha_k = \beta_k$ for all $k \in \{1, \dots, n\}$. If $n = 0$, then $\{1, \dots, n\} = \emptyset$ and $\mathbb{Z}_{\ge 0}^{0} = \{\emptyset\}$ is a set with one element.

For $\alpha, \beta \in \mathbb{Z}_{\ge 0}^{n}$ we define the following.

- The **sum** $\alpha + \beta$ is the exponent vector with $(\alpha + \beta)_k = \alpha_k + \beta_k$ for all $k$.
- $\mathbf{0}$ is the exponent vector all of whose components are $0$. If $n \ge 1$ and $k \in \{1, \dots, n\}$, the exponent vector whose $k$th component is $1$ and whose other components are all $0$ is written $\mathbf{u}_k$ and called the $k$th **unit exponent**.
- (**Componentwise order**) $\alpha \le \beta$ means "$\alpha_k \le \beta_k$ for all $k \in \{1, \dots, n\}$".
- We write $|\alpha| = \sum_{k=1}^{n} \alpha_k$ and call it the **total degree** of $\alpha$. These are the same bars as for the number of elements of a set and for the absolute value of a number, but around an exponent vector they have this meaning. By (2) of the item on multisets, $\alpha$ is also a multiset on $\{1, \dots, n\}$, and $|\alpha|$ is the same number as its size.
- $\alpha \vee \beta$ is the exponent vector whose $k$th component is the one of $\alpha_k$ and $\beta_k$ that is not smaller (their common value if they are equal), called the **componentwise maximum** of $\alpha$ and $\beta$.

The following hold. Below, $\alpha, \beta, \gamma, \delta \in \mathbb{Z}_{\ge 0}^{n}$.

1. (Addition)
   - (i) $(\alpha + \beta) + \gamma = \alpha + (\beta + \gamma)$, $\alpha + \beta = \beta + \alpha$ and $\alpha + \mathbf{0} = \alpha$. Hence sums of three exponent vectors are written without parentheses.
   - (ii) (Cancellation) If $\alpha + \gamma = \beta + \gamma$, then $\alpha = \beta$.
   - (iii) If $\alpha + \beta = \mathbf{0}$, then $\alpha = \beta = \mathbf{0}$.
2. (Componentwise order)
   - (i) $\le$ is a partial order on $\mathbb{Z}_{\ge 0}^{n}$, and $\mathbf{0} \le \alpha$ for every $\alpha$.
   - (ii) (Difference) $\alpha \le \beta$ if and only if there is $\gamma \in \mathbb{Z}_{\ge 0}^{n}$ with $\beta = \alpha + \gamma$. In that case there is only one such $\gamma$, and its $k$th component is $\beta_k - \alpha_k$. We write this $\gamma$ as $\beta - \alpha$.
   - (iii) $\alpha \le \beta$ if and only if $\alpha + \gamma \le \beta + \gamma$. If $\alpha \le \beta$ and $\gamma \le \delta$, then $\alpha + \gamma \le \beta + \delta$. In particular $\alpha \le \alpha + \beta$.
3. (When the order is total) If $n \le 1$, then $\le$ is a total order. If $n \ge 2$, then $\mathbf{u}_1$ and $\mathbf{u}_2$ are not comparable, so $\le$ is not a total order.
4. (Total degree)
   - (i) $|\alpha|$ is an integer $\ge 0$, and $\alpha_k \le |\alpha|$ for all $k \in \{1, \dots, n\}$. We have $|\alpha| = 0$ if and only if $\alpha = \mathbf{0}$, and $|\mathbf{u}_k| = 1$.
   - (ii) $|\alpha + \beta| = |\alpha| + |\beta|$.
   - (iii) If $\alpha \le \beta$, then $|\alpha| \le |\beta|$. If $\alpha \le \beta$ and $\alpha \ne \beta$, then $|\alpha| < |\beta|$.
   - (iv) (Removing one unit exponent) If $\alpha \ne \mathbf{0}$, there is $k \in \{1, \dots, n\}$ with $\alpha_k \ge 1$. For each such $k$ we have $\mathbf{u}_k \le \alpha$, $\alpha = (\alpha - \mathbf{u}_k) + \mathbf{u}_k$ and $|\alpha - \mathbf{u}_k| = |\alpha| - 1$.
5. (Componentwise maximum)
   - (i) $\alpha \le \delta$ and $\beta \le \delta$ hold if and only if $\alpha \vee \beta \le \delta$. In particular $\alpha \le \alpha \vee \beta$ and $\beta \le \alpha \vee \beta$. That is, $\alpha \vee \beta$ is the supremum of $\{\alpha, \beta\}$ in the partially ordered set $(\mathbb{Z}_{\ge 0}^{n}, \le)$.
   - (ii) $\alpha \vee \beta = \beta \vee \alpha$ and $\alpha \vee \alpha = \alpha$, and $\alpha \vee \beta = \beta$ if and only if $\alpha \le \beta$.
   - (iii) $\alpha \vee \beta \le \alpha + \beta$. We have $\alpha \vee \beta = \alpha + \beta$ if and only if $\alpha_k = 0$ or $\beta_k = 0$ for every $k \in \{1, \dots, n\}$.
6. (Finiteness) If $d$ is an integer, the following three sets are finite.
   - (i) $\{\beta \in \mathbb{Z}_{\ge 0}^{n} : \beta \le \gamma\}$
   - (ii) $\{(\alpha, \beta) \in \mathbb{Z}_{\ge 0}^{n} \times \mathbb{Z}_{\ge 0}^{n} : \alpha + \beta = \gamma\}$
   - (iii) $\{\alpha \in \mathbb{Z}_{\ge 0}^{n} : |\alpha| \le d\}$
7. (Splitting off the last component) Let $n \ge 1$. The exponent vector formed by the first $n - 1$ components of $\alpha$, that is, the restriction of $\alpha$ to $\{1, \dots, n-1\}$, is written $\alpha' \in \mathbb{Z}_{\ge 0}^{n-1}$. The function $\mathbb{Z}_{\ge 0}^{n} \to \mathbb{Z}_{\ge 0}^{n-1} \times \mathbb{Z}_{\ge 0}$ sending $\alpha$ to the ordered pair $(\alpha', \alpha_n)$ is a bijection. For $\rho \in \mathbb{Z}_{\ge 0}^{n-1}$ and $j \in \mathbb{Z}_{\ge 0}$, the unique $\alpha$ with $\alpha' = \rho$ and $\alpha_n = j$ is written $\rho \frown j$. Moreover:
   - (i) $(\alpha + \beta)' = \alpha' + \beta'$ and $|\alpha| = |\alpha'| + \alpha_n$. We have $\mathbf{0}' = \mathbf{0}$, $\mathbf{u}_n = \mathbf{0} \frown 1$, and $\mathbf{u}_k = \mathbf{u}_k \frown 0$ for $1 \le k \le n - 1$. On the right-hand sides of the last two equalities, $\mathbf{0}$ and $\mathbf{u}_k$ have length $n - 1$.
   - (ii) $\alpha \le \beta$ if and only if $\alpha' \le \beta'$ and $\alpha_n \le \beta_n$.
8. (Permuting the positions) If $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$ is a bijection, then $\alpha \circ \sigma^{-1}$ is the exponent vector whose $\sigma(k)$th component is $\alpha_k$ for every $k$. The function $\mathbb{Z}_{\ge 0}^{n} \to \mathbb{Z}_{\ge 0}^{n}$ sending $\alpha$ to $\alpha \circ \sigma^{-1}$ is a bijection, and the following hold: $(\alpha + \beta) \circ \sigma^{-1} = \alpha \circ \sigma^{-1} + \beta \circ \sigma^{-1}$; $\mathbf{0} \circ \sigma^{-1} = \mathbf{0}$ and $\mathbf{u}_k \circ \sigma^{-1} = \mathbf{u}_{\sigma(k)}$; $|\alpha \circ \sigma^{-1}| = |\alpha|$; and $\alpha \le \beta$ if and only if $\alpha \circ \sigma^{-1} \le \beta \circ \sigma^{-1}$.
:::

## 직관

문자가 셋인 단항식 $x^2 y z^3$을 적는 데 필요한 정보는 지수 $(2, 1, 3)$뿐입니다. 문자의 이름을 떼고 지수만 남긴 것이 지수 벡터입니다. 단항식끼리 곱하면 지수는 자리마다 더해지고, 한 단항식이 다른 단항식을 나누는지는 지수를 자리마다 비교하면 알 수 있습니다. 이 항목은 그 계산을 문자 없이 미리 해 둔 것입니다.

$n = 2$이면 지수 벡터는 좌표평면의 첫째 사분면에 놓인 격자점입니다. $\alpha \le \beta$는 $\beta$가 $\alpha$에서 오른쪽과 위로만 움직여 닿는 점이라는 뜻이고, 그 움직임이 (2)의 차 $\beta - \alpha$입니다. $(1, 0)$에서 $(0, 1)$로 가려면 왼쪽으로 움직여야 하므로 둘은 비교되지 않습니다. 점 $\gamma$의 왼쪽 아래에 있는 격자점은 직사각형 하나를 채우는 유한 개이고((6)의 (i)), $|\alpha| \le d$인 격자점은 삼각형 하나를 채우는 유한 개입니다((6)의 (iii)). $\alpha \vee \beta$는 두 점에서 오른쪽과 위로만 움직여 함께 닿을 수 있는 점 가운데 가장 앞의 것입니다.

"벡터"라는 이름을 쓰지만 $\mathbb{Z}_{\ge 0}^{n}$은 벡터공간이 아닙니다. $n \ge 1$이면 $\mathbf{u}_1 + \beta = \mathbf{0}$인 지수 벡터 $\beta$가 없습니다((1)의 (iii)). 역원이 없는 대신 소거 법칙이 있어서, 뺄 수 있을 때에는 차가 하나로 정해집니다.

## 증명

:::idea
합, 순서, 최댓값은 모두 성분마다 정한 것이므로 정수의 계산 법칙과 순서를 성분마다 쓴다. 전체 차수의 성질은 유한 합의 성질에서 나온다. 유한성은 성분마다 고를 수 있는 값이 유한 개라는 것에서 나온다.
:::

:::hint
$\alpha \le \beta$이면 성분마다 $\beta_k - \alpha_k \ge 0$입니다.
:::

:::hint
$\alpha + \beta = \gamma$이면 $\beta$는 $\alpha$로 정해지고 $\alpha \le \gamma$입니다. $|\alpha| \le d$이면 모든 성분이 $d$ 이하입니다.
:::

:::proof
**쓰는 사실.** 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. 성분을 식으로 정한 함수가 있다는 것은 [[recursion-theorem|재귀 정리]]의 (1)이다. 두 $0$ 이상인 정수의 합은 $0$ 이상이고((Z6), (Z7)), 두 정수 가운데 작지 않은 쪽은 (Z5)에 의해 정해지므로, 진술의 $\alpha + \beta$, $\mathbf{0}$, $\mathbf{u}_k$, $\alpha \vee \beta$는 $\mathbb{Z}_{\ge 0}^{n}$의 원소이다. $n = 0$이면 지수 벡터는 $\emptyset$ 하나뿐이고 "모든 $k \in \{1, \dots, n\}$에서"로 시작하는 문장은 모두 참이다. 아래의 성분마다의 논증은 이 경우에도 그대로 맞는다.

**1의 증명.** (i) 성분마다 정수의 덧셈의 결합법칙, 교환법칙과 $\alpha_k + 0 = \alpha_k$이다. (ii) 모든 $k$에서 $\alpha_k + \gamma_k = \beta_k + \gamma_k$이므로 양변에서 $\gamma_k$를 빼면 $\alpha_k = \beta_k$이다((Z7)). (iii) 모든 $k$에서 $\alpha_k + \beta_k = 0$이고 $\beta_k \ge 0$이므로 $\alpha_k \le \alpha_k + \beta_k = 0$이다((Z7)). $\alpha_k \ge 0$이므로 $\alpha_k = 0$이고((L2)), 따라서 $\beta_k = 0$이다.

**2의 증명.** (i) [[partial-order|부분순서와 전순서]]의 (6)의 (i)에 의해 정수의 $\le$는 부분순서이다. 성분마다 반사성과 추이성을 쓰면 $\mathbb{Z}_{\ge 0}^{n}$의 $\le$가 반사적이고 추이적이다. $\alpha \le \beta$이고 $\beta \le \alpha$이면 모든 $k$에서 $\alpha_k = \beta_k$이므로 $\alpha = \beta$이다. $0 \le \alpha_k$이므로 $\mathbf{0} \le \alpha$이다. (ii) $\alpha \le \beta$이면 모든 $k$에서 $\beta_k - \alpha_k \ge 0$이므로((Z7)) $\gamma_k = \beta_k - \alpha_k$인 지수 벡터 $\gamma$가 있고 $\alpha + \gamma = \beta$이다. 거꾸로 $\beta = \alpha + \gamma$이면 $\gamma_k \ge 0$이므로 $\alpha_k \le \alpha_k + \gamma_k = \beta_k$이다. 유일성은 (1)의 (i)과 (ii)이고, 성분은 $\gamma_k = \beta_k - \alpha_k$이다. (iii) (Z7)에 의해 $\alpha_k \le \beta_k$인 것은 정확히 $\alpha_k + \gamma_k \le \beta_k + \gamma_k$일 때이다. $\alpha \le \beta$, $\gamma \le \delta$이면 이것을 두 번 써서 $\alpha + \gamma \le \beta + \gamma \le \beta + \delta$이다. $\mathbf{0} \le \beta$이므로 $\alpha = \alpha + \mathbf{0} \le \alpha + \beta$이다.

**3의 증명.** $n = 0$이면 원소가 하나이고 반사성에 의해 그 원소는 자신과 비교 가능하다. $n = 1$이면 $\alpha \le \beta$인 것은 $\alpha_1 \le \beta_1$일 때이고, (Z5)에 의해 $\alpha_1 \le \beta_1$이거나 $\beta_1 \le \alpha_1$이다. $n \ge 2$이면 $\mathbf{u}_1$의 첫째 성분 $1$은 $\mathbf{u}_2$의 첫째 성분 $0$보다 크고((Z8)), $\mathbf{u}_2$의 둘째 성분 $1$은 $\mathbf{u}_1$의 둘째 성분 $0$보다 크다. 따라서 (L1)에 의해 $\mathbf{u}_1 \le \mathbf{u}_2$도 $\mathbf{u}_2 \le \mathbf{u}_1$도 성립하지 않는다.

**4의 증명.** (i) $|\alpha|$는 $(\mathbb{Z}, +)$에서의 합이므로 정수이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i)과 (5)의 (ii), (2)의 (ii)에 의해 이 정수는 [[sum-over-a-finite-set|유한집합 위의 합]]의 실수의 합 $\sum_{x \in \{1, \dots, n\}} \alpha_x$와 같다. 모든 항이 $0$ 이상이므로 유한집합 위의 합의 (4)의 (ii)에 의해 $|\alpha| \ge 0$이고, (5)의 (iii)을 $E = \{k\}$에 쓰면 (1)의 (iii)에 의해 $\alpha_k \le |\alpha|$이다. $\alpha = \mathbf{0}$이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (iv)에 의해 $|\alpha| = 0$이다. $|\alpha| = 0$이면 모든 $k$에서 $0 \le \alpha_k \le |\alpha| = 0$이므로 $\alpha = \mathbf{0}$이다. $|\mathbf{u}_k| = 1$은 환의 유한 합의 (6)의 (v)이다. (ii) 환의 유한 합의 (6)의 (i)이다. (iii) $\alpha \le \beta$이면 (2)의 (ii)와 이 (4)의 (ii)에 의해 $|\beta| = |\alpha| + |\beta - \alpha|$이고 $|\beta - \alpha| \ge 0$이므로 $|\alpha| \le |\beta|$이다. $\alpha \ne \beta$이면 $\beta - \alpha \ne \mathbf{0}$이므로 (i)에 의해 $|\beta - \alpha| > 0$이고 $|\alpha| < |\beta|$이다. (iv) $\alpha \ne \mathbf{0}$이면 $\alpha_k \ne 0$인 $k$가 있고, $\alpha_k \ge 0$이므로 $\alpha_k > 0$, 곧 $\alpha_k \ge 1$이다((Z1)). $\alpha_k \ge 1$이면 $\mathbf{u}_k$의 성분은 $k$번째에서 $1 \le \alpha_k$이고 다른 자리에서 $0$이므로 $\mathbf{u}_k \le \alpha$이다. 나머지는 (2)의 (ii)와 (i), (ii)이다.

**5의 증명.** (i) 정수 $a$, $b$, $c$에서 $a$, $b$ 가운데 작지 않은 쪽을 $m$이라 하면 $a \le m$, $b \le m$이고 $m$은 $a$이거나 $b$이다. 따라서 $a \le c$이고 $b \le c$이면 $m \le c$이고, $m \le c$이면 (Z6)에 의해 $a \le c$, $b \le c$이다. 이것을 성분마다 쓴다. $\delta = \alpha \vee \beta$로 두면 $\alpha \vee \beta$가 $\{\alpha, \beta\}$의 상계이고, 상계 $\delta$마다 $\alpha \vee \beta \le \delta$이므로 상한이다. (ii) 앞의 두 등식은 정의에서 나온다. $\alpha \vee \beta = \beta$이면 (i)에 의해 $\alpha \le \beta$이다. $\alpha \le \beta$이면 성분마다 작지 않은 쪽이 $\beta_k$이다. (iii) (2)의 (iii)에 의해 $\alpha \le \alpha + \beta$이고 $\beta \le \alpha + \beta$이므로 (i)에서 나온다. $k$번째 성분이 같은 것은 $\alpha_k + \beta_k$가 $\alpha_k$이거나 $\beta_k$일 때, 곧 $\beta_k = 0$이거나 $\alpha_k = 0$일 때뿐이다. 거꾸로 $\alpha_k = 0$이면 작지 않은 쪽은 $\beta_k = \alpha_k + \beta_k$이고, $\beta_k = 0$이면 작지 않은 쪽은 $\alpha_k = \alpha_k + \beta_k$이다.

**6의 증명.** (i) $1 \le k \le n$인 $k$마다 $A_k = \{j \in \mathbb{Z} : 0 \le j \le \gamma_k\}$로 두면 $A_k$는 유한집합이다(아벨군 값의 유한집합 위의 합의 (2)의 (i)). $\beta \le \gamma$인 지수 벡터 $\beta$는 정확히 모든 $k$에서 $\beta_k \in A_k$인 정수의 길이 $n$인 열이므로, [[number-of-functions|함수의 개수]]의 (4)를 $X = \mathbb{Z}$에 쓰면 이 집합은 유한집합이다. (ii) (2)의 (ii)에 의해 $\alpha + \beta = \gamma$인 것은 정확히 $\alpha \le \gamma$이고 $\beta = \gamma - \alpha$일 때이다. 따라서 이 집합은 $\alpha$에 $(\alpha, \gamma - \alpha)$를 대응시키는 함수에 의한 (i)의 집합의 상이고, [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이다. (iii) $d < 0$이면 (4)의 (i)에 의해 공집합이다. $d \ge 0$이면 모든 성분이 $d$인 지수 벡터를 $\gamma$라 하자. $|\alpha| \le d$이면 (4)의 (i)에 의해 모든 $k$에서 $\alpha_k \le |\alpha| \le d$이므로 $\alpha \le \gamma$이다. 따라서 이 집합은 (i)의 유한집합의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다.

**7의 증명.** [[finite-set]]의 (F1)에 의해 $\{1, \dots, n\} = \{1, \dots, n-1\} \cup \{n\}$이고 $n \notin \{1, \dots, n-1\}$이다. 따라서 $\rho$와 $j$마다 $k \le n - 1$에서 $\rho_k$, $n$에서 $j$를 값으로 하는 지수 벡터가 정확히 하나 있다. 곧 주어진 함수는 전단사이다. (i) 첫 등식과 뒤의 세 등식은 성분을 비교한 것이고, $|\alpha| = |\alpha'| + \alpha_n$은 환의 유한 합의 (4)를 $l = n - 1$에 쓴 것이다. (ii) $\{1, \dots, n\}$의 원소는 $n - 1$ 이하이거나 $n$이다.

**8의 증명.** $\sigma^{-1}$은 전단사이고([[finite-set]]의 (F3)) $(\alpha \circ \sigma^{-1})(\sigma(k)) = \alpha_k$이다. $\alpha$에 $\alpha \circ \sigma$를 대응시키는 함수가 이 함수의 역이므로 전단사이다. 합에 관한 등식은 각 자리 $l$에서 두 쪽의 값이 모두 $\alpha_{\sigma^{-1}(l)} + \beta_{\sigma^{-1}(l)}$인 것이다. $\mathbf{0}$은 분명하고, $\mathbf{u}_k \circ \sigma^{-1}$의 $l$번째 성분은 $\sigma^{-1}(l) = k$, 곧 $l = \sigma(k)$일 때 $1$, 아니면 $0$이다. 전체 차수는 아벨군 값의 유한집합 위의 합의 (2)의 (i)과 (3)(전단사로 옮기기)이다. $\sigma^{-1}$이 전사이므로, 모든 $l$에서 $\alpha_{\sigma^{-1}(l)} \le \beta_{\sigma^{-1}(l)}$인 것은 정확히 모든 $k$에서 $\alpha_k \le \beta_k$일 때이다.
:::

## 예시와 반례

:::example[길이 2 인 두 지수 벡터의 계산]
$\alpha = (2, 1)$, $\beta = (1, 3)$이라 하면 $\alpha + \beta = (3, 4)$이고 $|\alpha| = 3$, $|\beta| = 4$, $|\alpha + \beta| = 7$입니다. 첫째 성분은 $2 > 1$이고 둘째 성분은 $1 < 3$이므로 $\alpha \le \beta$도 $\beta \le \alpha$도 아닙니다. 성분별 최댓값은 $\alpha \vee \beta = (2, 3)$이고 $(\alpha \vee \beta) - \alpha = (0, 2)$, $(\alpha \vee \beta) - \beta = (1, 0)$입니다.
:::

:::example[합이 (2, 1) 인 순서쌍]
(6)의 (ii)의 집합을 $\gamma = (2, 1)$에서 적어 봅니다. $\alpha \le (2, 1)$인 $\alpha$는 첫째 성분이 $0, 1, 2$, 둘째 성분이 $0, 1$인 여섯 개이고, $\alpha$마다 $\beta = (2, 1) - \alpha$가 하나로 정해집니다. 예를 들어 $\alpha = (0, 1)$이면 $\beta = (2, 0)$입니다. 따라서 이 집합은 원소를 $6$개 갖습니다.
:::

:::counterexample[전체 차수는 작지만 성분별로는 비교되지 않는 두 지수 벡터]
$\alpha = (2, 0)$, $\beta = (0, 3)$이면 $|\alpha| = 2 < 3 = |\beta|$이지만 첫째 성분이 $2 > 0$이므로 $\alpha \le \beta$가 아닙니다. (4)의 (iii)은 $\alpha \le \beta$에서 $|\alpha| \le |\beta|$로 가는 한 방향이고, 이 두 지수 벡터는 거꾸로 갈 수 없음을 보여 줍니다.
:::

:::counterexample[위쪽에 있는 지수 벡터의 집합]
(6)의 (i)에서 $\beta \le \gamma$를 $\gamma \le \beta$로 바꾸면 $n \ge 1$일 때 유한성이 깨집니다. $n = 1$, $\gamma = (0)$이면 $\{\beta \in \mathbb{Z}_{\ge 0}^{1} : \gamma \le \beta\}$는 $\mathbb{Z}_{\ge 0}^{1}$ 전체이고, $j$마다 $(j)$가 서로 다른 원소이므로 무한집합입니다.
:::

## 확인 질문

:::check[$n = 3$일 때 $|\alpha| \le 1$인 지수 벡터를 모두 적으면?]
$|\alpha| = 0$인 것은 (4)의 (i)에 의해 $\mathbf{0} = (0, 0, 0)$뿐입니다. $|\alpha| = 1$이면 (4)의 (iv)에 의해 어떤 $k$에서 $|\alpha - \mathbf{u}_k| = 0$이므로 $\alpha = \mathbf{u}_k$입니다. 따라서 $(0, 0, 0)$, $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$의 네 개입니다.
:::

:::check[$\alpha \vee \beta = \alpha + \beta$이고 $\alpha = (3, 0, 1)$이면 $\beta$는 어떤 꼴인가?]
(5)의 (iii)에 의해 모든 자리에서 $\alpha_k = 0$이거나 $\beta_k = 0$이어야 합니다. $\alpha$의 첫째와 셋째 성분이 $0$이 아니므로 $\beta_1 = \beta_3 = 0$이고, 둘째 성분은 아무 수나 됩니다. 곧 $\beta = (0, j, 0)$($j \ge 0$)입니다.
:::
