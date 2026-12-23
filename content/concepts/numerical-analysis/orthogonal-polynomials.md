---
title: 직교다항식
title_en: Orthogonal Polynomials
aliases: [최고차계수가 1인 직교다항식, 가중 최소제곱 근사, orthogonal polynomials, monic orthogonal polynomials, weighted least squares approximation]
kind: definition
field: numerical-analysis
msc: ["42C05", "33C45", "41A10"]
level: undergrad
summary: 가중치 함수마다 서로 직교하고 최고차계수가 1인 다항함수의 열이 하나씩 정해진다는 것을 보이고, 낮은 차수의 모든 다항함수와 직교한다는 것, 노름의 최소성, 연속함수에 가중 노름으로 가장 가까운 다항함수와 그 수렴, 대칭인 구간에서의 짝홀, 체비쇼프 가중치의 직교다항식을 증명한다.
requires: [weight-function, chebyshev-polynomials, minimality-of-chebyshev-polynomials, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, recursion-theorem, power-of-a-real-number, square-root-exists, inner-product-space, norm-in-inner-product-space, orthogonal-vectors, orthonormal-list, orthogonal-projection, orthonormal-basis-exists, subspace, dimension, dimension-of-subspace, basis, linear-combination-and-span, weierstrass-approximation-theorem, space-of-bounded-functions-is-banach, change-of-variables-in-improper-integrals, improper-integral-on-open-interval, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, derivatives-of-cosine-and-sine, fundamental-theorem-of-calculus-first-form]
sources:
  - ref: dionne-numerical-analysis
    loc: "Bases of Polynomial, approx_funct_A.tex:471–538, 716–741; Chebyshev Polynomials, approx_funct_B.tex:102–133; Orthogonal Polynomials and Least Square Approximation, approx_funct_A.tex:774–838; Exercises, approx_funct_A.tex:841–872"
    checked: original
    note: "471–498행의 정리의 첫째와 둘째 결론이 (3)과 (2)(i)이고, 증명은 501–538행이다. 841–872행의 연습문제와 풀이는 차수가 더 낮은 다항식 모두와 직교하는 최고차계수 1 인 열이 하나뿐이라는 것으로, (1)의 유일성과 같은 논증이다. 출처의 열은 최고차계수를 1 로 두지 않고, 이 항목은 1 로 두어 열을 하나로 정했다. 774–838행은 계수에 대한 도함수를 0 으로 두어 (5)의 계수를 얻는다. (8)은 approx_funct_B.tex:102–133 에 같은 치환으로 있다."
  - ref: vaes-numerical-analysis
    loc: "Mean square approximation of functions, notes/mainmatter/interpolation_approximation.typ:894–908; Orthogonal polynomials, notes/mainmatter/interpolation_approximation.typ:909–946"
    checked: original
    note: "출처는 1, x, x², … 에 그람–슈미트 과정을 써서 노름이 1 인 직교다항식을 얻는다(930행). 이 항목은 노름이 아니라 최고차계수를 1 로 맞춘다. 912–915행이 (5)의 근사식이고, 894–908행은 그것이 직교사영이라는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$는 실수이고 $w$는 $(a, b)$ 위의 [[weight-function|가중치 함수]]이다. $W = \int_a^b w$, 가중 내적 $\langle \cdot, \cdot \rangle_w$와 그 노름 $\lVert \cdot \rVert_w$, 그것을 다항함수에 쓰는 약속은 그 항목의 것이다. 다항함수, 영함수 $o$와 $\mathcal{P}_n$은 [[polynomial-function|다항함수]], 차수 $\deg$와 최고차계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]], 직교 $\perp$는 [[orthogonal-vectors|직교]]의 것이다. $C([a, b], \mathbb{R})$과 고른 노름 $\lVert \cdot \rVert_\infty$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 것이다.

**직교다항식.** 다음 두 조건을 만족하는 다항함수의 열 $(p_k)_{k \ge 0}$이 정확히 하나 있다(아래 (1)). 이 열을 $w$의 **최고차계수가 $1$인 직교다항식**(monic orthogonal polynomials)의 열이라 하고, $p_k$를 $w$의 $k$번째 직교다항식이라 한다.

- 모든 $k \ge 0$에서 $\deg p_k = k$이고 $p_k$의 최고차계수는 $1$이다.
- $j \ne k$이면 $\langle p_j, p_k \rangle_w = 0$이다.

특히 $p_0 = t^0$이다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. (존재와 유일성) 위의 두 조건을 만족하는 열은 정확히 하나이다.
2. (낮은 차수와의 직교)
   - (i) $q$가 영함수이거나 $\deg q < n$인 다항함수이면 $\langle p_n, q \rangle_w = 0$이다. 따라서 $n \ge 1$이면 $p_n$은 $\mathcal{P}_{n-1}$의 모든 원소와 직교한다.
   - (ii) (판정) $p$가 차수가 $n$이고 최고차계수가 $c$인 다항함수이며, $\deg q < n$인 모든 다항함수 $q$에서 $\langle p, q \rangle_w = 0$이면 $p = c\,p_n$이다.
   - (iii) $\langle p_n, t^n \rangle_w = \lVert p_n \rVert_w^2 > 0$이다. 더 일반으로 $q \in \mathcal{P}_n$이고 $q$의 $t^n$의 계수가 $c$이면 $\langle p_n, q \rangle_w = c\,\lVert p_n \rVert_w^2$이다.
3. (기저) $p_0, \dots, p_n$은 $\mathcal{P}_n$의 기저이다. $q \in \mathcal{P}_n$이면
   $$
   \begin{aligned}
   q &= \frac{\langle q, p_0 \rangle_w}{\lVert p_0 \rVert_w^2}\,p_0 + \cdots \\
   &\quad + \frac{\langle q, p_n \rangle_w}{\lVert p_n \rVert_w^2}\,p_n
   \end{aligned}
   $$
   이다.
4. (노름의 최소성) $q$가 차수가 $n$이고 최고차계수가 $1$인 다항함수이면 $\lVert p_n \rVert_w \le \lVert q \rVert_w$이고, 등호는 정확히 $q = p_n$일 때 성립한다.
5. (가중 최소제곱) $f \in C([a, b], \mathbb{R})$이라 하고
   $$
   \begin{aligned}
   S_nf &= \frac{\langle f, p_0 \rangle_w}{\lVert p_0 \rVert_w^2}\,p_0 + \cdots \\
   &\quad + \frac{\langle f, p_n \rangle_w}{\lVert p_n \rVert_w^2}\,p_n
   \end{aligned}
   $$
   로 두자. $S_nf \in \mathcal{P}_n$이다.
   - (i) 모든 $q \in \mathcal{P}_n$에서 $\lVert f - S_nf \rVert_w \le \lVert f - q \rVert_w$이고, 등호는 정확히 $q = S_nf$일 때 성립한다.
   - (ii) 모든 $q \in \mathcal{P}_n$에서 $\langle f - S_nf, q \rangle_w = 0$이다.
   - (iii) $\lVert f - S_{n+1}f \rVert_w \le \lVert f - S_nf \rVert_w$이다.
6. (수렴) $f \in C([a, b], \mathbb{R})$이면 수열 $(\lVert f - S_nf \rVert_w)$는 $0$으로 수렴한다.
7. (대칭인 구간) $a = -b$이고 $(-b, b)$의 모든 $x$에서 $w(-x) = w(x)$이면, 모든 실수 $x$에서 $p_n(-x) = (-1)^np_n(x)$이다.
8. (체비쇼프 가중치) $(a, b) = (-1, 1)$이고 $w(x) = 1/\sqrt{1 - x^2}$이면, $0$ 이상인 정수 $j \ne k$에서 $\langle \operatorname{Cheb}_j, \operatorname{Cheb}_k \rangle_w = 0$이다. 따라서 $p_0 = \operatorname{Cheb}_0$이고 $n \ge 1$이면 $p_n = 2^{-(n-1)}\operatorname{Cheb}_n$이다. 여기서 $\operatorname{Cheb}_n$은 [[chebyshev-polynomials|체비쇼프 다항식]]의 것이고 $2^{-(n-1)}$은 $1/2^{n-1}$이다. 또 $\lVert \operatorname{Cheb}_0 \rVert_w^2 = \pi$이고 $n \ge 1$이면 $\lVert \operatorname{Cheb}_n \rVert_w^2 = \pi/2$이다.
:::

:::english
$a < b$ are real numbers and $w$ is a weight function on $(a, b)$. The number $W = \int_a^b w$, the weighted inner product $\langle \cdot, \cdot \rangle_w$, its norm $\lVert \cdot \rVert_w$, and the convention for using them with polynomial functions are those of the entry on weight functions. Polynomial functions, the zero function $o$ and $\mathcal{P}_n$ are those of the entry on polynomial functions, the degree $\deg$ and the leading coefficient those of the entry on coefficients and degree, and orthogonality $\perp$ that of the entry on orthogonality. $C([a, b], \mathbb{R})$ and the uniform norm $\lVert \cdot \rVert_\infty$ are those of the entry on the space of bounded functions.

**Orthogonal polynomials.** There is exactly one sequence $(p_k)_{k \ge 0}$ of polynomial functions satisfying the following two conditions (part (1) below). We call this sequence the sequence of **monic orthogonal polynomials** of $w$, and $p_k$ the $k$th orthogonal polynomial of $w$.

- For every $k \ge 0$, $\deg p_k = k$ and the leading coefficient of $p_k$ is $1$.
- $\langle p_j, p_k \rangle_w = 0$ whenever $j \ne k$.

In particular $p_0 = t^0$. Below, $n$ is an integer with $n \ge 0$.

1. (Existence and uniqueness) There is exactly one sequence satisfying the two conditions above.
2. (Orthogonality to lower degrees)
   - (i) If $q$ is the zero function or a polynomial function with $\deg q < n$, then $\langle p_n, q \rangle_w = 0$. Hence for $n \ge 1$, $p_n$ is orthogonal to every element of $\mathcal{P}_{n-1}$.
   - (ii) (Criterion) If $p$ is a polynomial function of degree $n$ with leading coefficient $c$ and $\langle p, q \rangle_w = 0$ for every polynomial function $q$ with $\deg q < n$, then $p = c\,p_n$.
   - (iii) $\langle p_n, t^n \rangle_w = \lVert p_n \rVert_w^2 > 0$. More generally, if $q \in \mathcal{P}_n$ and the coefficient of $t^n$ in $q$ is $c$, then $\langle p_n, q \rangle_w = c\,\lVert p_n \rVert_w^2$.
3. (Basis) $p_0, \dots, p_n$ is a basis of $\mathcal{P}_n$. If $q \in \mathcal{P}_n$, then
   $$
   \begin{aligned}
   q &= \frac{\langle q, p_0 \rangle_w}{\lVert p_0 \rVert_w^2}\,p_0 + \cdots \\
   &\quad + \frac{\langle q, p_n \rangle_w}{\lVert p_n \rVert_w^2}\,p_n.
   \end{aligned}
   $$
4. (Minimality of the norm) If $q$ is a polynomial function of degree $n$ with leading coefficient $1$, then $\lVert p_n \rVert_w \le \lVert q \rVert_w$, with equality if and only if $q = p_n$.
5. (Weighted least squares) Let $f \in C([a, b], \mathbb{R})$ and put
   $$
   \begin{aligned}
   S_nf &= \frac{\langle f, p_0 \rangle_w}{\lVert p_0 \rVert_w^2}\,p_0 + \cdots \\
   &\quad + \frac{\langle f, p_n \rangle_w}{\lVert p_n \rVert_w^2}\,p_n.
   \end{aligned}
   $$
   Then $S_nf \in \mathcal{P}_n$.
   - (i) For every $q \in \mathcal{P}_n$, $\lVert f - S_nf \rVert_w \le \lVert f - q \rVert_w$, with equality if and only if $q = S_nf$.
   - (ii) $\langle f - S_nf, q \rangle_w = 0$ for every $q \in \mathcal{P}_n$.
   - (iii) $\lVert f - S_{n+1}f \rVert_w \le \lVert f - S_nf \rVert_w$.
6. (Convergence) If $f \in C([a, b], \mathbb{R})$, then the sequence $(\lVert f - S_nf \rVert_w)$ converges to $0$.
7. (Symmetric intervals) If $a = -b$ and $w(-x) = w(x)$ for every $x$ in $(-b, b)$, then $p_n(-x) = (-1)^np_n(x)$ for every real $x$.
8. (The Chebyshev weight) If $(a, b) = (-1, 1)$ and $w(x) = 1/\sqrt{1 - x^2}$, then $\langle \operatorname{Cheb}_j, \operatorname{Cheb}_k \rangle_w = 0$ for integers $j \ne k$ with $j, k \ge 0$. Hence $p_0 = \operatorname{Cheb}_0$, and $p_n = 2^{-(n-1)}\operatorname{Cheb}_n$ for $n \ge 1$. Here $\operatorname{Cheb}_n$ is that of the entry on Chebyshev polynomials and $2^{-(n-1)}$ is $1/2^{n-1}$. Moreover $\lVert \operatorname{Cheb}_0 \rVert_w^2 = \pi$, and $\lVert \operatorname{Cheb}_n \rVert_w^2 = \pi/2$ for $n \ge 1$.
:::

## 직관

거듭제곱 함수 $t^0, t^1, t^2, \dots$는 다항함수의 공간의 가장 쉬운 기저이지만, 서로 직교하지는 않습니다. $t^0$과 $t^2$의 가중 내적은 언제나 양수입니다. 이 열을 앞에서부터 차례로 바로 세운 것이 직교다항식입니다. $t^n$에서 $\mathcal{P}_{n-1}$로 내린 그림자를 빼면 $\mathcal{P}_{n-1}$과 직교하는 것만 남고, 그것이 $p_n$입니다. 최고차항은 건드리지 않으므로 최고차계수는 $1$ 그대로입니다.

직교하는 기저를 쓰면 가장 가까운 다항함수를 바로 적을 수 있습니다. 계수를 하나씩 따로 구하면 되고, 차수를 하나 올릴 때 앞의 계수를 다시 구하지 않아도 됩니다. (5)의 $S_{n+1}f$는 $S_nf$에 항 하나를 더한 것입니다.

(4)는 [[chebyshev-polynomials|체비쇼프 다항식]]의 성질과 닮았습니다. 최고차계수를 $1$로 묶었을 때 고른 노름을 가장 작게 하는 것이 체비쇼프 다항식을 줄인 것이고, 가중 노름을 가장 작게 하는 것이 $p_n$입니다. 크기를 재는 방법이 다르면 답도 다를 수 있지만, (8)의 가중치에서는 두 답이 같습니다.

내적의 꼴이 $\int fgw$라는 것이 직접 쓰이는 곳은 (7)과 (8)입니다. (1)–(5)는 내적과 차수만 쓰고, (6)은 여기에 가중 노름이 고른 노름으로 눌린다는 것과 바이어슈트라스 근사 정리를 더합니다.

## 증명

:::idea
$n$마다 "$\mathcal{P}_{n-1}$과 직교하고 최고차계수가 $1$인 $n$차 다항함수"가 하나뿐임을 먼저 보인다. 그러면 열이 한꺼번에 정해지고, 나머지는 내적공간의 직교사영에 관한 사실을 옮긴 것이다.
:::

:::hint
$t^n$의 $\mathcal{P}_{n-1}$로의 직교사영을 $t^n$에서 빼 보라. 그런 함수가 둘 있으면 그 차는 어디에 드는가?
:::

:::hint
(6)에서는 $S_nf$가 가장 가깝다는 것과, 어떤 다항함수가 고른 노름으로 $f$에 가깝다는 것을 함께 쓴다.
:::

:::proof
다항함수 $q$가 영함수이거나 $\deg q < n$인 것은 $n \ge 1$이면 정확히 $q \in \mathcal{P}_{n-1}$일 때이다([[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (4)). 이런 $q$ 전체의 집합을 $U_n$이라 하자. $U_0 = \{o\}$이고 $n \ge 1$이면 $U_n = \mathcal{P}_{n-1}$이다. $U_n$은 $\mathcal{P}_n$의 부분공간이고 유한차원이다. $\langle \cdot, \cdot \rangle_w$는 $\mathcal{P}_n$ 위의 내적이다([[weight-function|가중치 함수]]의 (3)(iv)).

**(가)** $n \ge 0$이면, $\deg p = n$이고 최고차계수가 $1$이며 $U_n$의 모든 원소와 직교하는 다항함수 $p$가 정확히 하나 있다. 내적공간 $\mathcal{P}_n$에서 $t^n$의 $U_n$으로의 [[orthogonal-projection|직교사영]] $h$가 있고([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (4)), $p = t^n - h$로 두면 $p \perp U_n$이다. $h \in U_n$이므로 $p$의 차수는 $n$이고 최고차계수는 $1$이다. $p'$도 그런 함수이면 $p - p'$은 $t^n$의 계수가 $0$이므로 $U_n$에 들고, 동시에 $U_n$과 직교한다. 따라서 자기 자신과 직교하므로 영함수이다.

**(1), (2)(i).** (가)의 함수를 $p_n$으로 두면 [[recursion-theorem|재귀 정리]]의 (1)에 의해 열 $(p_n)_{n \ge 0}$이 정해진다. $j < k$이면 $p_j \in U_k$이므로 $\langle p_j, p_k \rangle_w = 0$이고, 두 조건이 성립한다. 거꾸로 $(p_k')$이 두 조건을 만족하는 열이라 하자. $n \ge 1$이면 $p_0', \dots, p_{n-1}'$은 영함수가 아닌 직교하는 열이므로 [[orthonormal-list|직교하는 열과 정규직교 열]]의 (2)에 의해 일차독립이다. 이 열은 $\mathcal{P}_{n-1}$에 들고 길이가 $n = \dim\mathcal{P}_{n-1}$이므로, [[dimension-of-subspace|부분공간의 차원]]의 (4)와 (3)에 의해 $\mathcal{P}_{n-1}$을 생성한다. $p_n'$은 이 열의 모든 항과 직교하므로 [[orthogonal-vectors|직교]]의 (4)에 의해 $U_n$과 직교한다. $n = 0$이면 $U_0 = \{o\}$이므로 이것은 분명하다. (가)의 유일성에 의해 $p_n' = p_n$이다. (2)(i)은 $p_n \perp U_n$이라는 것이다.

**(2)(ii), (iii).** (ii) $c \ne 0$이고 $c^{-1}p$는 (가)의 조건을 만족하므로 $c^{-1}p = p_n$이다. (iii) $q - c\,p_n$은 $t^n$의 계수가 $0$이므로 $U_n$에 들고, (i)에 의해 $\langle p_n, q \rangle_w = c\langle p_n, p_n \rangle_w$이다. $p_n$은 영함수가 아니므로 $\lVert p_n \rVert_w^2 > 0$이다. $q = t^n$이면 $c = 1$이다.

**(3).** $p_0, \dots, p_n$은 영함수가 아닌 직교하는 열이고 $\mathcal{P}_n$에 들며 길이가 $n + 1 = \dim\mathcal{P}_n$이다. (1)에서와 같이 일차독립이고 $\mathcal{P}_n$을 생성하므로 기저이다. 계수는 직교하는 열과 정규직교 열의 (1)이다.

**(4).** $q - p_n \in U_n$이므로 $p_n \perp q - p_n$이고, 직교의 (5)에 의해
$$
\lVert q \rVert_w^2 = \lVert p_n \rVert_w^2 + \lVert q - p_n \rVert_w^2
$$
이다. 등호는 정확히 $\lVert q - p_n \rVert_w = 0$, 곧 $q = p_n$일 때 성립한다.

**(5).** $C([a, b], \mathbb{R})$에 가중 내적을 주고, $\mathcal{P}_n$의 원소를 $[a, b]$로 제한한 함수 전체를 $E_n$이라 하자. $E_n$은 부분공간이고 (3)에 의해 $p_0, \dots, p_n$의 제한이 $E_n$을 생성한다. 이 제한들은 영벡터가 아닌 직교하는 열이므로, [[orthogonal-projection|직교사영]]의 (3)에 의해 $S_nf$의 제한은 $f$의 $E_n$으로의 직교사영이다. 직교사영의 정의가 (ii)이고, 그 항목의 (2)가 (i)이다. 등호일 때 $q$와 $S_nf$는 $[a, b]$에서 같으므로 가중치 함수의 (3)(iv)에 의해 같은 다항함수이다. (iii)은 $S_nf \in \mathcal{P}_n \subseteq \mathcal{P}_{n+1}$이므로 $n + 1$에 대한 (i)에서 나온다.

**(6).** $\varepsilon$을 양의 실수라 하자. $W > 0$이므로 [[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)에 의해 $\lVert f - q \rVert_\infty < \varepsilon/\sqrt{W}$인 다항함수 $q$가 있다. $q \in \mathcal{P}_m$이라 하면 $n \ge m$일 때 $q \in \mathcal{P}_n$이고, (5)(i)과 가중치 함수의 (3)(ii)에 의해
$$
\begin{aligned}
\lVert f - S_nf \rVert_w &\le \lVert f - q \rVert_w \\
&\le \sqrt{W}\,\lVert f - q \rVert_\infty < \varepsilon
\end{aligned}
$$
이다.

**(7).** 다항함수 $q$에 대하여 $q^\sim(x) = q(-x)$로 두면 $q^\sim$은 다항함수이고, $t^k$의 계수는 $q$의 것의 $(-1)^k$배이다. $h \in C([-b, b], \mathbb{R})$에 대하여 $\int_{-b}^b h(-x)w(x)\,dx = \int_{-b}^b h(x)w(x)\,dx$이다. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]을 $0$에서 나누고, [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (6)을 $m = -1$, $k = 0$으로 써서 $(-b, 0]$ 위의 이상적분을 $[0, b)$ 위의 이상적분으로 옮기면, $w(-x) = w(x)$이므로 두 조각이 서로 바뀔 뿐이기 때문이다. 그러므로 $\deg q < n$이면
$$
\langle p_n^\sim, q \rangle_w = \langle p_n, q^\sim \rangle_w = 0
$$
이다. $p_n^\sim$의 차수는 $n$이고 최고차계수는 $(-1)^n$이므로 (2)(ii)에 의해 $p_n^\sim = (-1)^np_n$이다.

**(8).** $m \ne 0$인 정수 $m$에서 $\int_0^\pi \cos(m\theta)\,d\theta = 0$이다. $\theta$에서의 값이 $m^{-1}\sin(m\theta)$인 함수의 도함수가 $\cos(m\theta)$이고 $\sin(m\pi) = \sin 0 = 0$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]에서 나온다. 가중치 함수의 (6)과 체비쇼프 다항식의 (1), 그리고 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2)에 의해
$$
\begin{aligned}
&\langle \operatorname{Cheb}_j, \operatorname{Cheb}_k \rangle_w \\
&\quad = \int_0^\pi \cos(j\theta)\cos(k\theta)\,d\theta \\
&\quad = \frac{1}{2}\int_0^\pi \cos((j + k)\theta)\,d\theta \\
&\qquad + \frac{1}{2}\int_0^\pi \cos((j - k)\theta)\,d\theta
\end{aligned}
$$
이다. $j \ne k$이면 $j + k$와 $j - k$가 모두 $0$이 아니므로 값은 $0$이다. $j = k \ge 1$이면 둘째 적분만 $\pi$이어서 값은 $\pi/2$이고, $j = k = 0$이면 $\pi$이다. 체비쇼프 다항식의 (2)(i)에 의해 $\operatorname{Cheb}_0$, $2^{-(n-1)}\operatorname{Cheb}_n$($n \ge 1$)은 차수가 $n$이고 최고차계수가 $1$이므로, (1)의 유일성에 의해 $p_n$의 열이다.
:::

## 예시와 반례

:::example[구간 [0, 1]과 가중치 1의 처음 네 직교다항식]
$(0, 1)$에서 $w = 1$이면
$$
\begin{gathered}
p_0(x) = 1, \quad p_1(x) = x - \tfrac{1}{2}, \\
p_2(x) = x^2 - x + \tfrac{1}{6}, \\
p_3(x) = x^3 - \tfrac{3}{2}x^2 + \tfrac{3}{5}x - \tfrac{1}{20}
\end{gathered}
$$
입니다. $\int_0^1 p_2 = \tfrac{1}{3} - \tfrac{1}{2} + \tfrac{1}{6} = 0$이고 $\int_0^1 x\,p_2(x)\,dx = \tfrac{1}{4} - \tfrac{1}{3} + \tfrac{1}{12} = 0$이므로 (2)(ii)에 의해 $p_2$가 맞습니다. $\lVert p_0 \rVert_w^2$, $\lVert p_1 \rVert_w^2$, $\lVert p_2 \rVert_w^2$은 차례로 $1$, $1/12$, $1/180$입니다.
:::

:::example[제곱함수에 가장 가까운 일차함수]
$[0, 1]$에서 $w = 1$이고 $f(x) = x^2$이면 $f = p_2 + p_1 + \tfrac{1}{3}p_0$입니다. 따라서 $S_1f = p_1 + \tfrac{1}{3}p_0$, 곧 $S_1f(x) = x - \tfrac{1}{6}$이고 $\lVert f - S_1f \rVert_w = \lVert p_2 \rVert_w = 1/\sqrt{180}$, 약 $0.0745$입니다. 고른 노름으로 재면 $\lVert f - S_1f \rVert_\infty = 1/6$입니다. 이것은 가장 작은 값이 아닙니다. $x - \tfrac{1}{8}$을 쓰면 고른 노름의 차가 $1/8$이고, [[minimality-of-chebyshev-polynomials|체비쇼프 다항식의 극값 성질]]의 (2)에 의해 일차함수로는 $1/8$보다 작게 할 수 없습니다.
:::

:::counterexample[대칭이 아닌 구간에서의 짝홀]
(7)은 구간과 가중치가 $0$에 대해 대칭일 때의 말입니다. $(0, 1)$과 $w = 1$에서 $p_1(x) = x - \tfrac{1}{2}$이고, $p_1(-x) = -x - \tfrac{1}{2}$는 $-p_1(x)$와 다릅니다.
:::

:::counterexample[차수를 건너뛴 직교하는 열]
$(-1, 1)$과 $w = 1$에서 $t^0$과 $t^2 - \tfrac{1}{3}t^0$은 직교합니다. 그러나 이 두 함수는 $\mathcal{P}_2$의 기저가 아닙니다. $t$는 둘의 일차결합이 아닙니다. (3)에는 $0$부터 $n$까지 모든 차수가 하나씩 있다는 것이 필요합니다.
:::

## 확인 질문

:::check[직교다항식의 적분]
$n \ge 1$이면 $\int_a^b p_nw = 0$입니다. 이것에서 $p_n$이 $(a, b)$ 안에 근을 갖는다는 것을 보일 수 있나요?

왼쪽은 $\langle p_n, t^0 \rangle_w$이므로 (2)(i)에 의해 $0$입니다. $p_n$이 $(a, b)$에서 근을 갖지 않으면 사잇값 정리에 의해 $(a, b)$에서 부호가 일정하고, 연속이므로 $[a, b]$에서 $p_n \ge 0$이거나 $-p_n \ge 0$입니다. 그러면 [[weight-function|가중치 함수]]의 (2)(iii)에 의해 적분이 $0$이 아니어서 어긋납니다.
:::

:::check[다항함수를 근사할 때]
$f \in \mathcal{P}_m$이면 $n \ge m$일 때 $S_nf$는 무엇인가요?

$f \in \mathcal{P}_n$이므로 (3)에 의해 $S_nf = f$입니다. 다항함수에서는 (6)의 수렴이 유한한 단계에서 끝납니다.
:::

:::check[노름을 1로 맞춘 열]
$q_k = p_k/\lVert p_k \rVert_w$로 두면 $q_0, \dots, q_n$은 $\mathcal{P}_n$의 정규직교 기저입니다. 최고차계수가 양수이고 $\deg q_k = k$인 정규직교 열은 이것뿐인가요?

그렇습니다. 그런 열의 $k$번째 함수는 차수가 낮은 모든 다항함수와 직교하므로 (2)(ii)에 의해 $c\,p_k$이고, 노름이 $1$이고 $c > 0$이므로 $c = 1/\lVert p_k \rVert_w$입니다.
:::
