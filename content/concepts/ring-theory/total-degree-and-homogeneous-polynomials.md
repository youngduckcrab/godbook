---
title: 전체 차수와 동차다항식
title_en: Total Degree and Homogeneous Polynomials
aliases: [전체 차수, 전차수, 동차다항식, 동차 부분, 동차 성분, total degree, homogeneous polynomial, homogeneous component]
kind: definition
field: ring-theory
msc: ["13"]
level: undergrad
summary: 여러 변수 다항식의 전체 차수와 동차 부분을 정의하고, 다항식이 동차 부분의 합으로 유일하게 쓰인다는 것, 곱의 동차 부분, 정역 위에서 곱의 전체 차수가 전체 차수의 합이라는 것, 동차다항식에 배수를 대입하거나 한 부정원에 1 을 대입한 결과를 다룬다.
requires: [set, function, finite-set, image-of-finite-set, well-ordering-principle, exponent-vectors, ring, integral-domain, finite-products-in-a-commutative-ring, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, polynomial-ring, degree-of-a-polynomial, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.2.1 Degrees, Definition 6.2.2, 6.2.3 (p.484), Definition 6.2.4 와 그 뒤의 예, Proposition 6.2.5 (p.485)"
    checked: original
    note: "출처는 영다항식의 차수를 −∞ 로 두고, 이 항목은 영다항식에 전체 차수를 정하지 않는다. Proposition 6.2.5 의 (a)는 곱의 차수의 부등식, (b)는 정역에서의 등식이다. 출처는 (b)를 단항식의 전순서를 써서 얻고(6.2.3 의 Proposition 6.2.10 뒤의 문장), 이 항목은 가장 높은 동차 부분의 곱이 0 이 아니라는 것으로 증명한다. Definition 6.2.4 뒤의 예 가운데 (x + y + 1)³ − (x + y)³ 의 차수가 2 라는 것은 예시 '가장 높은 동차 부분이 지워진 뒤의 전체 차수'와 같은 발상이다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.9 Lemma (Tilting of Axes Lemma) 와 그 증명 (p.10)"
    checked: original
    note: "출처는 다항식을 동차 성분의 합 f = f₀ + f₁ + ⋯ + f_d 로 쓰고, 가장 높은 동차 성분에 X_n = 1 을 대입한 다항식이 0 이 아니라는 것을 쓰면서, 까닭으로는 f_d 가 동차라는 것만 적는다. 이 항목의 (5)의 (ii)가 그 사실이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $n$이 $0$ 이상인 정수이며 $P = R[X_1, \dots, X_n]$이라 하자. 계수 $\operatorname{coef}_\alpha$, 받침, 단항식 $X^\alpha$, 상수 다항식은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이고, 지수 벡터의 전체 차수 $|\alpha|$와 $\rho \frown j$는 [[exponent-vectors|지수 벡터]]의 (4)와 (7)의 것이다.

**전체 차수.** $f \in P$, $f \ne 0$일 때 유한집합 $\{|\alpha| : \alpha \in \operatorname{supp} f\}$의 최대 원소를 $\operatorname{tdeg} f$로 쓰고 $f$의 **전체 차수**(total degree)라 한다. 영다항식에는 전체 차수를 정하지 않는다.

**동차 부분과 동차다항식.** $d$가 $0$ 이상인 정수일 때, $|\alpha| = d$이면 $\alpha$에서의 계수가 $\operatorname{coef}_\alpha(f)$이고 $|\alpha| \ne d$이면 $\alpha$에서의 계수가 $0$인 다항식을 $f_{(d)}$로 쓰고 $f$의 $d$차 **동차 부분**(homogeneous component)이라 한다. $f$가 $d$차 **동차다항식**(homogeneous polynomial of degree $d$)인 것은 정확히 $f = f_{(d)}$일 때, 곧 모든 $\alpha \in \operatorname{supp} f$에서 $|\alpha| = d$일 때이다. 영다항식은 모든 $d \ge 0$에 대하여 $d$차 동차다항식이다.

다음이 성립한다. 아래에서 $f, g \in P$이고 $d, e$는 $0$ 이상인 정수이다.

1. (동차 부분의 합) $N$이 $0$ 이상인 정수이고 모든 $\alpha \in \operatorname{supp} f$에서 $|\alpha| \le N$이면 $f = \sum_{d=0}^{N} f_{(d)}$이다. $f = \sum_{d=0}^{N} h_d$이고 각 $h_d$가 $d$차 동차다항식이면 모든 $d \in \{0, \dots, N\}$에서 $h_d = f_{(d)}$이다. $f \ne 0$이면 $f_{(\operatorname{tdeg} f)} \ne 0$이고, $d > \operatorname{tdeg} f$이면 $f_{(d)} = 0$이다.
2. (합과 곱의 동차 부분) $(f + g)_{(d)} = f_{(d)} + g_{(d)}$이고 $(fg)_{(d)} = \sum_{i=0}^{d} f_{(i)}\, g_{(d-i)}$이다. $f$가 $d$차, $g$가 $e$차 동차다항식이면 $fg$는 $d + e$차 동차다항식이다.
3. (전체 차수의 계산) $f \ne 0$, $g \ne 0$이라 하자.
   - (i) $\operatorname{tdeg} X^\alpha = |\alpha|$이다. $\operatorname{tdeg} f = 0$인 것은 정확히 $f$가 $0$이 아닌 상수 다항식일 때이다. 모든 $k \in \{1, \dots, n\}$에서 $\deg_k f \le \operatorname{tdeg} f$이다($\deg_k$는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 것이다).
   - (ii) $f + g \ne 0$이면 $\operatorname{tdeg}(f + g)$는 $\operatorname{tdeg} f$와 $\operatorname{tdeg} g$ 가운데 작지 않은 쪽 이하이다.
   - (iii) $fg \ne 0$이면 $\operatorname{tdeg}(fg) \le \operatorname{tdeg} f + \operatorname{tdeg} g$이다. $d = \operatorname{tdeg} f$, $e = \operatorname{tdeg} g$이면 $(fg)_{(d+e)} = f_{(d)}\, g_{(e)}$이다. $R$이 [[integral-domain|정역]]이면 $fg \ne 0$이고 $\operatorname{tdeg}(fg) = \operatorname{tdeg} f + \operatorname{tdeg} g$이다.
4. (부정원이 하나일 때) $g \in R[X]$, $g \ne 0$이고 $g_1 \in R[X_1]$이 부정원 하나 떼어 내기의 (4)의 (i)의 동형사상에 의한 $g$의 상이면 $\operatorname{tdeg} g_1 = \deg g$이다. 여기서 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다.
5. (동차다항식의 대입) $f$가 $d$차 동차다항식이라 하자.
   - (i) $r \in R^n$이고 $t \in R$이면 $f(tr_1, \dots, tr_n) = t^d f(r_1, \dots, r_n)$이다.
   - (ii) $n \ge 1$이고 $h = f(X_1, \dots, X_{n-1}, 1) \in R[X_1, \dots, X_{n-1}]$이라 하자. $\rho \in \mathbb{Z}_{\ge 0}^{n-1}$에 대하여 $|\rho| \le d$이면 $\operatorname{coef}_\rho(h) = \operatorname{coef}_{\rho \frown (d - |\rho|)}(f)$이고, $|\rho| > d$이면 $\operatorname{coef}_\rho(h) = 0$이다. 따라서 $f \ne 0$이면 $h \ne 0$이다. $\lambda \in R^{n-1}$이면 $h(\lambda) = f(\lambda_1, \dots, \lambda_{n-1}, 1)$이다.
:::

:::english
Let $R$ be a commutative ring with unity (in the sense of the item on rings), let $n$ be an integer with $n \ge 0$, and let $P = R[X_1, \dots, X_n]$. The coefficients $\operatorname{coef}_\alpha$, supports, monomials $X^\alpha$ and constant polynomials are those of the item on polynomial rings in several variables, and the total degree $|\alpha|$ of an exponent vector and $\rho \frown j$ are those of (4) and (7) of the item on exponent vectors.

**Total degree.** For $f \in P$, $f \ne 0$, the greatest element of the finite set $\{|\alpha| : \alpha \in \operatorname{supp} f\}$ is written $\operatorname{tdeg} f$ and called the **total degree** of $f$. The zero polynomial is given no total degree.

**Homogeneous components and homogeneous polynomials.** For an integer $d \ge 0$, the polynomial whose coefficient at $\alpha$ is $\operatorname{coef}_\alpha(f)$ if $|\alpha| = d$ and $0$ if $|\alpha| \ne d$ is written $f_{(d)}$ and called the **homogeneous component** of $f$ of degree $d$. The polynomial $f$ is a **homogeneous polynomial of degree $d$** if and only if $f = f_{(d)}$, that is, $|\alpha| = d$ for all $\alpha \in \operatorname{supp} f$. The zero polynomial is homogeneous of degree $d$ for every $d \ge 0$.

The following hold. Below, $f, g \in P$ and $d, e$ are integers $\ge 0$.

1. (Sum of the homogeneous components) If $N$ is an integer with $N \ge 0$ and $|\alpha| \le N$ for all $\alpha \in \operatorname{supp} f$, then $f = \sum_{d=0}^{N} f_{(d)}$. If $f = \sum_{d=0}^{N} h_d$ and each $h_d$ is homogeneous of degree $d$, then $h_d = f_{(d)}$ for all $d \in \{0, \dots, N\}$. If $f \ne 0$, then $f_{(\operatorname{tdeg} f)} \ne 0$, and $f_{(d)} = 0$ for $d > \operatorname{tdeg} f$.
2. (Components of sums and products) $(f + g)_{(d)} = f_{(d)} + g_{(d)}$ and $(fg)_{(d)} = \sum_{i=0}^{d} f_{(i)}\, g_{(d-i)}$. If $f$ is homogeneous of degree $d$ and $g$ is homogeneous of degree $e$, then $fg$ is homogeneous of degree $d + e$.
3. (Computing total degrees) Let $f \ne 0$ and $g \ne 0$.
   - (i) $\operatorname{tdeg} X^\alpha = |\alpha|$. We have $\operatorname{tdeg} f = 0$ if and only if $f$ is a nonzero constant polynomial. For all $k \in \{1, \dots, n\}$, $\deg_k f \le \operatorname{tdeg} f$, where $\deg_k$ is that of (6) of the item on separating one indeterminate.
   - (ii) If $f + g \ne 0$, then $\operatorname{tdeg}(f + g)$ is at most the one of $\operatorname{tdeg} f$ and $\operatorname{tdeg} g$ that is not smaller.
   - (iii) If $fg \ne 0$, then $\operatorname{tdeg}(fg) \le \operatorname{tdeg} f + \operatorname{tdeg} g$. If $d = \operatorname{tdeg} f$ and $e = \operatorname{tdeg} g$, then $(fg)_{(d+e)} = f_{(d)}\, g_{(e)}$. If $R$ is an integral domain, then $fg \ne 0$ and $\operatorname{tdeg}(fg) = \operatorname{tdeg} f + \operatorname{tdeg} g$.
4. (One indeterminate) If $g \in R[X]$, $g \ne 0$ and $g_1 \in R[X_1]$ is the image of $g$ under the isomorphism of (4)(i) of the item on separating one indeterminate, then $\operatorname{tdeg} g_1 = \deg g$. Here $\deg$ is that of the item on the degree of a polynomial.
5. (Substitution into homogeneous polynomials) Let $f$ be homogeneous of degree $d$.
   - (i) If $r \in R^n$ and $t \in R$, then $f(tr_1, \dots, tr_n) = t^d f(r_1, \dots, r_n)$.
   - (ii) Let $n \ge 1$ and $h = f(X_1, \dots, X_{n-1}, 1) \in R[X_1, \dots, X_{n-1}]$. For $\rho \in \mathbb{Z}_{\ge 0}^{n-1}$, if $|\rho| \le d$, then $\operatorname{coef}_\rho(h) = \operatorname{coef}_{\rho \frown (d - |\rho|)}(f)$, and if $|\rho| > d$, then $\operatorname{coef}_\rho(h) = 0$. Hence $h \ne 0$ if $f \ne 0$. If $\lambda \in R^{n-1}$, then $h(\lambda) = f(\lambda_1, \dots, \lambda_{n-1}, 1)$.
:::

## 직관

$f = X^2Y + 5XY + Y^2 - 7$의 항들의 전체 차수는 차례로 $3$, $2$, $2$, $0$입니다. 전체 차수가 같은 항끼리 모으면 $f = X^2Y + (5XY + Y^2) + (-7)$이고, 이 세 덩어리가 $3$차, $2$차, $0$차 동차 부분입니다. $1$차 동차 부분은 $0$입니다. 모으는 일은 받침의 칸을 $|\alpha|$의 값으로 나누는 것뿐이므로 나누는 방법은 하나입니다.

한 변수에서는 가장 높은 차수의 항이 하나였지만, 여러 변수에서는 전체 차수가 가장 높은 항이 여러 개일 수 있습니다. 그래서 "곱의 차수는 차수의 합"을 보일 때 최고차계수 둘을 곱하는 대신 가장 높은 동차 부분 둘을 곱합니다. 정역이라는 가정은 이 두 동차 부분의 곱이 $0$이 아니라는 데 쓰입니다.

동차다항식의 변수에 모두 $t$를 곱하면 항마다 $t$가 $d$번 나옵니다. 또 $d$차 동차다항식에서는 앞의 $n - 1$개의 지수를 알면 마지막 지수가 $d - |\rho|$로 정해집니다. 그래서 $X_n$ 자리에 $1$을 넣어 마지막 지수를 지워도 서로 다른 항이 겹치지 않고, 잃는 정보가 없습니다. 이것이 (5)의 (ii)입니다.

## 증명

:::idea
모든 진술을 지수 벡터 $\alpha$에서의 계수를 비교해 보인다. $\alpha + \beta = \gamma$이면 $|\alpha| + |\beta| = |\gamma|$라는 것이 곱에 관한 진술의 핵심이다.
:::

:::hint
$(fg)_{(d+e)}$의 식에서 $i > d$이면 $f_{(i)} = 0$이고, $i < d$이면 $g_{(d+e-i)} = 0$입니다.
:::

:::proof
**쓰는 사실.** "지수의 (k)"는 [[exponent-vectors|지수 벡터]]의 (k), "다항식환의 (k)"는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (k), "합의 (k)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (k)이다. $f \ne 0$이면 $\operatorname{supp} f$는 공집합이 아닌 유한집합이고, 모든 $\alpha \in \operatorname{supp} f$에서 $|\alpha| \le \sum_{\beta \in \operatorname{supp} f} |\beta|$이므로([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)) [[well-ordering-principle|정렬 원리]]의 4(나)에 의해 전체 차수가 있다. $\operatorname{supp} f_{(d)} \subseteq \operatorname{supp} f$이므로 $f_{(d)}$는 다항식이다.

**1의 증명.** $\alpha$에서의 계수를 비교한다. $\operatorname{coef}_\alpha\bigl(\sum_{d=0}^{N} f_{(d)}\bigr) = \sum_{d=0}^{N} \operatorname{coef}_\alpha(f_{(d)})$에서 $d \ne |\alpha|$인 항은 $0$이다. $|\alpha| \le N$이면 이 합은 $\operatorname{coef}_\alpha(f)$이고(합의 (4)의 (iv)), $|\alpha| > N$이면 합은 $0$이고 $\alpha \notin \operatorname{supp} f$이다. $f = \sum_{d=0}^{N} h_d$이면 같은 계산으로, $|\alpha| = d \le N$일 때 $\operatorname{coef}_\alpha(f) = \operatorname{coef}_\alpha(h_d)$이므로 $h_d = f_{(d)}$이다. 마지막 문장은 전체 차수의 정의에서 나온다.

**2의 증명.** 첫 등식은 계수의 합이다. 둘째 등식의 $\gamma$에서의 계수를 비교하자. $a_\alpha = \operatorname{coef}_\alpha(f)$, $b_\beta = \operatorname{coef}_\beta(g)$, $D_\gamma = \{(\alpha, \beta) : \alpha + \beta = \gamma\}$라 하자. 합의 (9)를 써서 두 합의 순서를 바꾸면 오른쪽의 계수는
$$
\begin{aligned}
&\sum_{(\alpha, \beta) \in D_\gamma} \ \sum_{i=0}^{d} \operatorname{coef}_\alpha(f_{(i)}) \\
&\qquad\qquad \cdot \operatorname{coef}_\beta(g_{(d-i)})
\end{aligned}
$$
이다. 안쪽 합에서 $0$이 아닐 수 있는 항은 $i = |\alpha|$이고 $d - i = |\beta|$인 것뿐이다. 지수의 (4)의 (ii)에 의해 $|\alpha| + |\beta| = |\gamma|$이므로, $|\gamma| = d$이면 안쪽 합은 $i = |\alpha|$인 항 $a_\alpha b_\beta$이고 전체는 $\operatorname{coef}_\gamma(fg)$이다. $|\gamma| \ne d$이면 안쪽 합은 $0$이다. 이것은 $(fg)_{(d)}$의 계수이다. $f$와 $g$가 $d$차, $e$차 동차다항식이면 $\operatorname{supp}(fg)$의 원소는 $\alpha + \beta$($\alpha \in \operatorname{supp} f$, $\beta \in \operatorname{supp} g$) 꼴이므로(다항식환의 (6)의 (v)) 전체 차수가 $d + e$이다.

**3의 증명.** (i) $\operatorname{supp} X^\alpha = \{\alpha\}$이다. $f \ne 0$일 때 $\operatorname{tdeg} f = 0$인 것은 $\operatorname{supp} f$의 모든 원소의 전체 차수가 $0$이라는 것, 곧 $\operatorname{supp} f = \{\mathbf{0}\}$이라는 것이다(지수의 (4)의 (i)). $\alpha_k \le |\alpha|$이므로(지수의 (4)의 (i)) $\deg_k f \le \operatorname{tdeg} f$이다. (ii) $\operatorname{supp}(f + g) \subseteq \operatorname{supp} f \cup \operatorname{supp} g$에서 나온다. (iii) 부등식은 다항식환의 (6)의 (v)와 $|\alpha + \beta| = |\alpha| + |\beta|$에서 나온다. (2)에 의해 $(fg)_{(d+e)} = \sum_{i=0}^{d+e} f_{(i)}\, g_{(d+e-i)}$이다. $i > d$이면 $f_{(i)} = 0$이고, $i < d$이면 $d + e - i > e$이므로 $g_{(d+e-i)} = 0$이다. 남는 항은 $i = d$인 $f_{(d)}\, g_{(e)}$이다. $R$이 정역이면 $P$가 정역이고([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)) $f_{(d)} \ne 0$, $g_{(e)} \ne 0$이므로 $(fg)_{(d+e)} \ne 0$이다. 따라서 $fg \ne 0$이고 전체 차수가 $d + e$ 이상이다. 부등식과 합치면 등식이다.

**4의 증명.** $\operatorname{coef}_{(j)}(g_1) = \operatorname{coef}_j(g)$이고 $|(j)| = j$이므로 $\{|\alpha| : \alpha \in \operatorname{supp} g_1\} = \{j : \operatorname{coef}_j(g) \ne 0\}$이다. 양변의 최대 원소가 같다.

**5의 증명.** (i) $\alpha \in \operatorname{supp} f$이면 $|\alpha| = d$이고, $k$번째 항이 $(tr_k)^{\alpha_k} = t^{\alpha_k} r_k^{\alpha_k}$인 열의 곱은 $t^{\alpha_1 + \cdots + \alpha_n} r^\alpha = t^d r^\alpha$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (5)와 (6)). 항별로 더하고 $t^d$를 묶어 낸다. (ii) 다항식의 대입의 정의([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8))에 의해 $h$는 $\alpha \in \operatorname{supp} f$마다의 $\operatorname{coef}_\alpha(f)\, X_1^{\alpha_1} \cdots X_{n-1}^{\alpha_{n-1}} \cdot 1^{\alpha_n}$을 더한 것, 곧 $\sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f)\, X^{\alpha'}$이다. $\alpha \in \operatorname{supp} f$이면 $\alpha_n = d - |\alpha'|$이므로(지수의 (7)의 (i)) $\alpha = \alpha' \frown (d - |\alpha'|)$이고, $\alpha$에 $\alpha'$을 대응시키는 함수는 $\operatorname{supp} f$에서 단사이다. 따라서 다항식환의 (5)의 (i)에 의해 $\rho = \alpha'$인 $\alpha \in \operatorname{supp} f$가 있으면 $\operatorname{coef}_\rho(h) = \operatorname{coef}_\alpha(f)$이고, 없으면 $0$이다. $|\rho| \le d$이고 그런 $\alpha$가 없으면 $\rho \frown (d - |\rho|) \notin \operatorname{supp} f$이므로 진술의 식도 $0$이다. $|\rho| > d$이면 그런 $\alpha$는 없다. $f \ne 0$이면 $\alpha \in \operatorname{supp} f$가 있고 $\operatorname{coef}_{\alpha'}(h) \ne 0$이다. 마지막 등식은 여러 변수의 대입 준동형의 (8)의 (ii)이다.
:::

## 예시와 반례

:::example[가장 높은 동차 부분이 지워진 뒤의 전체 차수]
$\mathbb{R}[X, Y]$에서 $f = (X + Y)^2 + X$, $g = -(X + Y)^2$라 하면 두 다항식의 전체 차수는 $2$이고 $f + g = X$의 전체 차수는 $1$입니다. (3)의 (ii)의 부등식은 등식이 아닐 수 있습니다. 한편 $fg = -(X + Y)^4 - X(X + Y)^2$의 전체 차수는 $4 = 2 + 2$이고, $4$차 동차 부분은 $f_{(2)}\, g_{(2)} = -(X + Y)^4$입니다.
:::

:::example[동차다항식의 마지막 부정원에 1 을 넣기]
$f = X^3 + 2XYZ - YZ^2 \in \mathbb{Z}[X, Y, Z]$는 $3$차 동차다항식입니다. $Z$ 자리에 $1$을 넣으면 $h = X_1^3 + 2X_1X_2 - X_2$입니다. $h$의 각 항의 지수 $(3, 0)$, $(1, 1)$, $(0, 1)$에 $3 - |\rho|$, 곧 $0$, $1$, $2$를 덧붙이면 $f$의 지수로 돌아갑니다. 동차가 아닌 $Z - 1$에 $1$을 넣으면 $0$이 되므로, (5)의 (ii)에서 동차라는 가정을 뺄 수 없습니다.
:::

:::counterexample[정역이 아닌 계수환에서 곱의 전체 차수]
$\mathbb{Z}_4[X_1]$에서 $f = [1] + [2]X_1$이라 하면 $f^2 = [1] + [4]X_1 + [4]X_1^2 = [1]$입니다. $\operatorname{tdeg} f = 1$이지만 $\operatorname{tdeg}(f^2) = 0 < 2$입니다. $1$차 동차 부분끼리의 곱 $[2]X_1 \cdot [2]X_1$이 $0$이기 때문입니다.
:::

## 확인 질문

:::check[$X^3Y - 2XY + Y^4 + X$의 동차 부분을 모두 구하면? $X$에 대한 차수와 전체 차수는?]
$4$차 동차 부분은 $X^3Y + Y^4$, $2$차는 $-2XY$, $1$차는 $X$이고 다른 동차 부분은 $0$입니다. $X$에 대한 차수는 $3$, 전체 차수는 $4$입니다.
:::

:::check[$1$차 동차다항식 $f \in R[X_1, \dots, X_n]$은 어떤 모양인가?]
전체 차수가 $1$인 지수 벡터는 $\mathbf{u}_1, \dots, \mathbf{u}_n$뿐이므로([[exponent-vectors|지수 벡터]]의 (4)의 (i)과 (iv)) $f = c_1X_1 + \cdots + c_nX_n$ 꼴입니다. 모든 $c_k$가 $0$인 경우도 들어갑니다. $n = 0$이면 $f = 0$뿐입니다.
:::
