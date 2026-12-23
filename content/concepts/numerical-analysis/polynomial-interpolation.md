---
title: 다항식 보간과 라그랑주 꼴
title_en: Polynomial Interpolation and the Lagrange Form
aliases: [보간다항식, 라그랑주 보간, 라그랑주 다항함수, 마디 다항식, interpolating polynomial, Lagrange interpolation, Lagrange basis, nodal polynomial]
kind: theorem
field: numerical-analysis
msc: ["41A05", "65D05"]
level: undergrad
summary: "서로 다른 실수 n + 1 개에서 값을 정하면 그 값을 갖는 차수 n 이하의 다항함수가 정확히 하나 있다. 한 마디에서 1 이고 나머지 마디에서 0 인 라그랑주 다항함수로 그것을 적고, 보간이 선형이고 차수 n 이하의 다항함수를 그대로 둔다는 것, 라그랑주 다항함수가 기저라는 것, 마디 다항식의 도함수와의 관계, 방데르몽드 행렬로 얻은 보간과의 일치를 증명한다."
requires: [real-number-arithmetic, real-valued-function, recursion-theorem, derivative, derivative-rules, higher-derivative, finite-product-of-reals, polynomial-function, product-of-polynomial-functions, roots-of-polynomial-function, coefficients-of-polynomial-function, linear-combination-and-span, linear-independence, basis, telescoping-sum, series-indexed-from-zero, invertibility-of-vandermonde-matrix, polynomials-and-polynomial-functions]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Lagrange Interpolation 절, interpolation_A.tex:20–54, 존재와 유일의 정리 80–87, 그 증명 936–1078, Quadratic Interpolation 소절의 예 411–432, Exercises 절 1473–1669"
    checked: original
    note: "라그랑주 다항식과 보간다항식의 식을 정하고, 유일하다는 것을 두 다항식의 차의 근의 개수로 보인다. 출처는 마디를 크기순으로 놓고, 이 항목은 순서를 요구하지 않는다. 출처는 라그랑주 다항식의 합이 1 이라는 것과 f − p 를 라그랑주 다항식으로 쓴 식을 연습문제(1473 줄부터)로 두고, x^n 의 계수에 관한 문제(1582 줄부터, 1615 줄부터)도 둔다. 확인 질문 '라그랑주 다항함수를 모두 더하면 무엇인가?'의 답은 이 가운데 첫 문제의 풀이에 있는 등식이다. 예시 '세 점을 지나는 다항함수'처럼 세 점의 자료에서 차수 2 이하의 보간다항식을 구하는 예가 411–432행에 있다. 자료는 다르고 뉴턴 꼴로 적는다."
  - ref: vaes-numerical-analysis
    loc: "Vandermonde matrix 절과 Lagrange interpolation formula 절, notes/mainmatter/interpolation_approximation.typ:63–130, Exercises 절 1207–1209"
    checked: original
    note: "앞의 절은 방데르몽드 행렬이 가역이라는 것에서 존재와 유일을 얻고, 뒤의 절은 라그랑주 다항식으로 보간다항식을 적는다. (6)은 이 두 길의 답이 같다는 것을 이 사이트의 두 항목 사이에서 적은 것이다. 115행은 마디를 더하면 라그랑주 다항식이 모두 바뀐다는 것('all the basis functions change when adding new interpolation nodes')을 이 꼴의 단점으로 들고, 확인 질문 '마디를 하나 더하면 앞에서 구한 라그랑주 다항함수를 그대로 쓸 수 있는가?'와 같은 물음이다. 1207–1209행의 연습문제는 세 점을 지나는 포물선을 구하는 것으로, 예시 '세 점을 지나는 다항함수'와 같은 종류이고 자료는 다르다."
  - ref: mathlib4-numerical-analysis
    loc: "basis, sum_basis, interpolate, eq_interpolate_of_eval_eq, nodal, Mathlib/LinearAlgebra/Lagrange.lean:198, 255, 298, 366, 538"
    checked: original
    note: "체 위의 형식적 다항식으로 같은 사실을 증명한다. 마디 다항식을 nodal 이라 부른다. 라그랑주 다항식의 합이 1 이라는 것이 sum_basis 이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 8, 1.4.2. Lagrange interpolation, p. 223–224, 연습문제 1.2, p. 224"
    checked: original
    note: "점에서의 값을 재는 범함수의 쌍대로 라그랑주 다항식을 만들어 이것이 기저라는 것과 라그랑주 보간의 식을 얻는다. (4)의 일차독립도 같은 방식으로 마디에서의 값을 읽는다. 연습문제 1.2 는 유일하다는 것을 다항식의 성질이 아니라 선형대수로 증명하게 한다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "4.3.7. Lagrange interpolation, Corollary 4.3.26, Theorem 4.3.27, p. 360–362"
    checked: original
    note: "정역 위에서 유일을, 체 위에서 존재와 라그랑주 보간의 식을 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다항함수, $t^k$, $\mathcal{P}_n$, $t - c$, 영함수 $o$는 [[polynomial-function|다항함수]]의 것이고, 함수의 열의 곱은 [[product-of-polynomial-functions|다항함수의 곱]], 계수, 차수, 최고차계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 것이다. $0$부터의 유한 합은 [[series-indexed-from-zero|0부터 번호가 붙은 수열과 급수]], 0부터 번호가 붙은 실수는 [[telescoping-sum|망원 합]]의 것이고, 도함수는 [[derivative|미분계수와 도함수]]의 것이다. $n$은 $0$ 이상인 정수이다.

**마디.** $0$부터 번호가 붙은 실수 $x_0, \dots, x_n$이 서로 다를 때, 곧 $i \ne j$이면 $x_i \ne x_j$일 때 $X = (x_0, \dots, x_n)$을 **마디의 열**이라 하고 각 $x_j$를 $X$의 **마디**(node)라 한다. 마디가 크기순으로 놓여 있을 필요는 없다. 곡선의 마디점, 정렬집합의 시작 마디와는 다른 말이다.

**마디 다항식.** 길이 $n + 1$인 열의 곱
$$
\mathsf{w}_X = (t - x_0)(t - x_1) \cdots (t - x_n)
$$
을 $X$의 **마디 다항식**(nodal polynomial)이라 한다. $0 \le j \le n$인 정수 $j$에 대하여, 이 열에서 $t - x_j$를 지운 길이 $n$인 열의 곱을 $\mathsf{w}_{X,j}$로 쓴다. $n = 0$이면 $\mathsf{w}_{X,0}$은 빈 곱 $t^0$이다.

**라그랑주 다항함수.** $i \ne j$이면 $x_j - x_i \ne 0$이므로 $\mathsf{w}_{X,j}(x_j) \ne 0$이다. 실수 $x$에서의 값이
$$
\ell_j(x) = \frac{\mathsf{w}_{X,j}(x)}{\mathsf{w}_{X,j}(x_j)}
$$
인 함수 $\ell_j : \mathbb{R} \to \mathbb{R}$를 $X$의 $j$번째 **라그랑주 다항함수**(Lagrange polynomial)라 한다. 곧 $\ell_j(x)$는 $j$가 아닌 $i$마다 $(x - x_i)/(x_j - x_i)$를 하나씩 놓고 모두 곱한 수이다.

$0 \le j \le n$에서 정해진 함수 $g_j : \mathbb{R} \to \mathbb{R}$와 실수 $c_j$에 대하여 $\sum_{j=0}^{n} c_j g_j$는 $x$에서의 값이 $\sum_{j=0}^{n} c_j g_j(x)$인 함수를 뜻한다. 다음이 성립한다.

1. (마디에서의 값) $\ell_j$는 $\mathcal{P}_n$의 원소이고 차수가 $n$이며 최고차계수가 $1/\mathsf{w}_{X,j}(x_j)$이다. $\ell_j(x_j) = 1$이고, $i \ne j$이면 $\ell_j(x_i) = 0$이다.
2. (존재와 유일) $0$부터 번호가 붙은 실수 $y_0, \dots, y_n$마다, $0 \le j \le n$인 모든 $j$에서 $p(x_j) = y_j$인 $p \in \mathcal{P}_n$이 정확히 하나 있고
   $$
   p = \sum_{j=0}^{n} y_j \ell_j
   $$
   이다. 이 식을 $p$의 **라그랑주 꼴**(Lagrange form)이라 한다.

   **보간다항식.** $S \subseteq \mathbb{R}$이고 $X$의 마디가 모두 $S$의 원소이며 $f : S \to \mathbb{R}$라 하자. 모든 $j$에서 $p(x_j) = f(x_j)$인 하나뿐인 $p \in \mathcal{P}_n$을 $X$에서의 $f$의 **보간다항식**(interpolating polynomial)이라 하고 $P_X f$로 쓴다.
3. (보간의 성질) $f$, $g : S \to \mathbb{R}$이고 $\alpha$, $\beta$가 실수라 하자.
   - (i) $P_X(\alpha f + \beta g) = \alpha P_X f + \beta P_X g$이다.
   - (ii) $p \in \mathcal{P}_n$이면 $P_X p = p$이다. 특히 $\sum_{j=0}^{n} \ell_j = t^0$이고, $0 \le k \le n$이면 $\sum_{j=0}^{n} x_j^k\, \ell_j = t^k$이다.
   - (iii) $X$의 마디를 다른 순서로 늘어놓은 마디의 열을 $Y$라 하면 $P_Y f = P_X f$이고 $\mathsf{w}_Y = \mathsf{w}_X$이다.
4. (기저) $\ell_0, \dots, \ell_n$은 벡터공간 $\mathcal{P}_n$의 [[basis|기저]]이다.
5. (마디 다항식) $0 \le j \le n$이라 하자.
   - (i) $\mathsf{w}_X = (t - x_j)\,\mathsf{w}_{X,j}$이다. $\mathsf{w}_X$는 $\mathcal{P}_{n+1}$의 원소이고 차수가 $n + 1$, 최고차계수가 $1$이며, 그 근은 정확히 $x_0, \dots, x_n$이다.
   - (ii) $\mathsf{w}_X$는 미분가능하고 $\mathsf{w}_X'(x_j) = \mathsf{w}_{X,j}(x_j) \ne 0$이다. 마디가 아닌 모든 실수 $x$에서
     $$
     \ell_j(x) = \frac{\mathsf{w}_X(x)}{(x - x_j)\,\mathsf{w}_X'(x_j)}
     $$
     이다.
6. (형식적 다항식의 보간과의 일치) [[invertibility-of-vandermonde-matrix|방데르몽드 행렬의 가역성]]의 (2)의 (ii)를 $E = \mathbb{R}$, $s = n + 1$, $\beta_k = x_{k-1}$로 읽으면, 자리마다 값이 $y_{k-1}$이고 $0$이거나 차수가 $n$ 이하인 $q \in \mathbb{R}[X]$가 정확히 하나 있다(여기의 $X$는 부정원이다). $q$가 주는 함수 $\operatorname{ev}_{\mathbb{R}}(q)$는 (2)의 $p$이다.
:::

:::english
Let $n \ge 0$ and let $X = (x_0, \dots, x_n)$ be distinct real numbers (**nodes**, in any order). Put $\mathsf{w}_X = (t - x_0)\cdots(t - x_n)$ (the **nodal polynomial**), let $\mathsf{w}_{X,j}$ be the product with the factor $t - x_j$ removed, and let $\ell_j = \mathsf{w}_{X,j}/\mathsf{w}_{X,j}(x_j)$ (the **Lagrange polynomials**). Here $\mathcal{P}_n$ is the space of real polynomial functions of degree at most $n$, including zero.

1. $\ell_j \in \mathcal{P}_n$ has degree $n$ and leading coefficient $1/\mathsf{w}_{X,j}(x_j)$, with $\ell_j(x_j) = 1$ and $\ell_j(x_i) = 0$ for $i \ne j$.
2. For all real $y_0, \dots, y_n$ there is exactly one $p \in \mathcal{P}_n$ with $p(x_j) = y_j$ for all $j$, namely $p = \sum_{j=0}^{n} y_j \ell_j$. When $y_j = f(x_j)$ it is the **interpolating polynomial** $P_X f$ of $f$ at $X$.
3. $P_X$ is linear, $P_X p = p$ for $p \in \mathcal{P}_n$ (so $\sum_j x_j^k \ell_j = t^k$ for $0 \le k \le n$), and $P_X f$ and $\mathsf{w}_X$ do not depend on the order of the nodes.
4. $\ell_0, \dots, \ell_n$ is a basis of $\mathcal{P}_n$.
5. $\mathsf{w}_X = (t - x_j)\mathsf{w}_{X,j}$ has degree $n + 1$, leading coefficient $1$, and roots exactly the nodes; $\mathsf{w}_X'(x_j) = \mathsf{w}_{X,j}(x_j) \ne 0$, and $\ell_j(x) = \mathsf{w}_X(x)/\bigl((x - x_j)\mathsf{w}_X'(x_j)\bigr)$ when $x$ is not a node.
6. The formal polynomial in $\mathbb{R}[X]$ obtained from the invertibility of the Vandermonde matrix defines the same function as $p$ in (2).
:::

## 직관

두 점을 지나는 직선이 하나뿐이듯이, 가로 좌표가 서로 다른 점 $n + 1$개를 지나는 차수 $n$ 이하의 다항식은 하나뿐입니다. 하나뿐이라는 것은 근의 개수에서 나옵니다. 그런 다항식이 둘이면 그 차는 차수가 $n$ 이하인데 근이 $n + 1$개가 되기 때문입니다.

있다는 것은 스위치를 만들어 보입니다. 마디 가운데 $x_j$에서 $\ell_j$는 켜져 $1$이고 나머지 마디에서는 꺼져 $0$입니다. 나머지 마디를 근으로 갖는 곱을 만들고 $x_j$에서 $1$이 되도록 나누면 됩니다. 스위치마다 원하는 값 $y_j$를 곱해 더하면 마디마다 제 값이 나옵니다.

마디가 아닌 곳에서 $\ell_j$의 값은 $0$과 $1$ 사이에 있지 않아도 되고 음수일 수도 있습니다. 그래서 자료의 값이 모두 $0$ 이상이어도 보간다항식은 마디 사이에서 음수가 될 수 있습니다.

## 증명

:::idea
라그랑주 다항함수의 값을 마디에서 확인하면 존재가 나오고, 유일은 $\mathcal{P}_n$의 두 원소가 $n + 1$개의 점에서 같으면 같다는 사실입니다. 나머지는 유일성을 되풀이해 쓰는 것입니다.
:::

:::hint
두 함수가 같다는 것을 보이려면 둘 다 $\mathcal{P}_n$에 들고 마디마다 값이 같다는 것만 확인하세요.
:::

:::hint
$\mathsf{w}_X'(x_j)$는 곱 $(t - x_j)\,\mathsf{w}_{X,j}$를 미분해 $x_j$를 넣으면 됩니다.
:::

:::proof
**합으로 쓴 함수.** 모든 $j$에서 $g_j \in \mathcal{P}_m$이면 $\sum_{j=0}^{n} c_j g_j \in \mathcal{P}_m$이다. $\mathcal{P}_m$은 부분공간이고(다항함수의 (1)), 0부터의 합의 (2)에 의해 끝항을 하나씩 떼면 $n$에 대한 귀납으로 나온다.

**1의 증명.** 다항함수의 곱의 (5)에 의해 $\mathsf{w}_{X,j} \in \mathcal{P}_n$이고, 다항함수의 계수와 차수의 (8)에 의해 차수는 $n$, 최고차계수는 $1$이다. $\ell_j$는 여기에 $0$이 아닌 실수 $1/\mathsf{w}_{X,j}(x_j)$를 곱한 함수이므로 같은 항목의 (6)에 의해 차수와 최고차계수가 진술과 같다. $\ell_j(x_j) = 1$은 정의이다. $i \ne j$이면 $\mathsf{w}_{X,j}$의 인수 가운데 $t - x_i$가 있으므로 [[finite-product-of-reals|실수의 유한 곱]]의 (5)에 의해 $\ell_j(x_i) = 0$이다.

**2의 증명.** $p = \sum_{j=0}^{n} y_j \ell_j$라 하면 (1)과 위의 관찰에 의해 $p \in \mathcal{P}_n$이다. $p(x_i) = \sum_{j=0}^{n} y_j \ell_j(x_i)$의 항은 $j = i$일 때 $y_i$이고 나머지는 $0$이므로 $p(x_i) = y_i$이다. $q \in \mathcal{P}_n$도 모든 $j$에서 $q(x_j) = y_j$이면, $p$와 $q$는 서로 다른 점 $n + 1$개에서 값이 같으므로 [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (3)에 의해 $q = p$이다.

**3의 증명.** (i) $\alpha P_X f + \beta P_X g$는 $\mathcal{P}_n$의 원소이고 $x_j$에서의 값이 $\alpha f(x_j) + \beta g(x_j)$이다. (2)의 유일에 의해 이것이 $P_X(\alpha f + \beta g)$이다. (ii) $p$ 자신이 $\mathcal{P}_n$의 원소이고 마디마다 $p$와 값이 같으므로 $P_X p = p$이다. $0 \le k \le n$이면 $t^k \in \mathcal{P}_n$이므로 $t^k = P_X t^k$이고, 그 라그랑주 꼴은 $\sum_{j=0}^{n} x_j^k \ell_j$이다. $k = 0$이면 모든 $x_j^0 = 1$이다. (iii) $P_X f$는 $Y$의 모든 마디에서도 $f$와 값이 같은 $\mathcal{P}_n$의 원소이므로 $P_Y f = P_X f$이다. $\mathsf{w}_X - \mathsf{w}_Y$는, 두 함수가 차수 $n + 1$이고 최고차계수가 $1$이므로 $t^{n+1}$의 계수가 $0$이어서 $\mathcal{P}_n$의 원소이다. 또 마디 $n + 1$개에서 모두 $0$이므로 다항함수의 근의 개수의 (2)에 의해 $o$이다.

**4의 증명.** $p \in \mathcal{P}_n$이면 (3)의 (ii)에 의해 $p = P_X p = \sum_{j=0}^{n} p(x_j)\,\ell_j$이므로 $\ell_0, \dots, \ell_n$은 $\mathcal{P}_n$을 생성한다. $\sum_{j=0}^{n} c_j \ell_j = o$이면 $x_i$에서의 값을 읽어 모든 $i$에서 $c_i = 0$이다. 곧 일차독립이다.

**5의 증명.** (i) 다항함수의 곱의 (2)에 의해 $\mathsf{w}_X = \mathsf{w}_{X,j}\,(t - x_j)$이다. $\mathcal{P}_{n+1}$의 원소라는 것, 차수와 최고차계수는 (1)의 증명과 같고, 근은 다항함수의 곱의 (2)의 마지막 문장에서 나온다. (ii) 다항함수는 [[higher-derivative|고계 도함수]]의 (8)에 의해 미분가능하다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)에 의해
$$
\begin{aligned}
\mathsf{w}_X'(x_j) &= (x_j - x_j)\,\mathsf{w}_{X,j}'(x_j) \\
&\quad + 1 \cdot \mathsf{w}_{X,j}(x_j) \\
&= \mathsf{w}_{X,j}(x_j)
\end{aligned}
$$
이다. $x$가 마디가 아니면 $x - x_j \ne 0$이므로 (i)에서 $\mathsf{w}_{X,j}(x) = \mathsf{w}_X(x)/(x - x_j)$이고, 이것을 $\ell_j$의 정의에 넣는다.

**6의 증명.** $q = 0$이면 $\operatorname{ev}_{\mathbb{R}}(q) = o$이고, 아니면 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (1)의 (iv)에 의해 $\operatorname{ev}_{\mathbb{R}}(q)$의 차수는 $n$ 이하이다. 어느 쪽이든 $\operatorname{ev}_{\mathbb{R}}(q) \in \mathcal{P}_n$이고 $x_j$에서의 값은 $q(x_j) = y_j$이다. (2)의 유일에 의해 $\operatorname{ev}_{\mathbb{R}}(q) = p$이다.
:::

## 예시와 반례

:::example[세 점을 지나는 다항함수]
마디가 $-1$, $1$, $2$이고 값이 차례로 $6$, $0$, $3$이라 합니다. 라그랑주 다항함수는
$$
\begin{aligned}
\ell_0(x) &= \frac{(x - 1)(x - 2)}{(-2)(-3)}, \\
\ell_1(x) &= \frac{(x + 1)(x - 2)}{2 \cdot (-1)}, \\
\ell_2(x) &= \frac{(x + 1)(x - 1)}{3 \cdot 1}
\end{aligned}
$$
입니다. $6\ell_0 + 3\ell_2$를 펼치면
$$
\begin{aligned}
p(x) &= (x^2 - 3x + 2) + (x^2 - 1) \\
&= 2x^2 - 3x + 1
\end{aligned}
$$
이고, $p(-1) = 6$, $p(1) = 0$, $p(2) = 3$입니다.
:::

:::example[차수가 n 보다 작은 보간다항식]
마디가 $0$, $1$, $3$이고 값이 $1$, $3$, $7$이면 $\mathcal{P}_2$에서 찾은 답은 $2t + 1$이고 차수가 $1$입니다. (2)가 말하는 것은 차수가 정확히 $n$이라는 것이 아니라 $\mathcal{P}_n$의 원소라는 것입니다. 값이 모두 $0$이면 답은 영함수입니다.
:::

:::counterexample[마디가 겹칠 때]
$x_0 = x_1 = 0$이라 두고 $p(x_0) = 0$, $p(x_1) = 1$을 요구하면 답이 없고, $p(x_0) = p(x_1) = 0$을 요구하면 $\mathcal{P}_1$ 안에 $ct$ 꼴의 답이 무한히 많습니다. 마디가 서로 다르다는 가정은 존재와 유일 모두에 쓰입니다.
:::

:::counterexample[마디 두 개와 차수 2]
마디 $-1$, $1$에서 값이 모두 $0$인 $\mathcal{P}_2$의 원소로는 $c(t^2 - 1)$ 꼴의 함수가 모두 있습니다. 차수를 마디의 개수보다 크거나 같게 허락하면 하나로 정해지지 않습니다.
:::

## 확인 질문

:::check[라그랑주 다항함수를 모두 더하면 무엇인가?]
값이 $1$인 상수함수입니다. (3)의 (ii)에서 $k = 0$인 경우입니다. 마디마다 켜진 스위치가 하나뿐이어서 합이 $1$이고, 상수함수도 마디마다 $1$인 $\mathcal{P}_n$의 원소이므로 둘은 같습니다.
:::

:::check[마디를 하나 더하면 앞에서 구한 라그랑주 다항함수를 그대로 쓸 수 있는가?]
그대로는 쓸 수 없습니다. 새 마디 $x_{n+1}$이 들어오면 모든 $j \le n$에서 $\ell_j$에 인수 $(x - x_{n+1})/(x_j - x_{n+1})$이 하나씩 더 붙습니다. $n = 0$이면 $\ell_0 = 1$이던 것이 $(x - x_1)/(x_0 - x_1)$이 됩니다.
:::
