---
title: 소거로 연립방정식 풀기
title_en: Solving Systems by Elimination
aliases: [연립다항방정식의 풀이, solving polynomial systems, 뒤에서부터 대입하기, back substitution]
kind: method
field: ring-theory
msc: ["13P10", "13P15"]
level: undergrad
summary: 연립다항방정식을 사전식 순서에 관한 축소 그뢰브너 기저로 바꾸면 식들이 마지막 부정원만의 식, 마지막 두 부정원의 식, … 으로 층을 이룬다. 마지막 부정원부터 한 변수 방정식을 차례로 풀어 모든 해를 구하는 절차와, 그 절차가 해를 빠뜨리지도 더하지도 않는 까닭을 다룬다.
requires: [set, subset, function, finite-set, field, integral-domain, ring-homomorphism, complex-field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, ideal, ideal-generated-by-finitely-many-elements, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, monomial-order, standard-monomial-orders, leading-exponent, groebner-basis, reduced-groebner-basis, buchberger-product-criterion, buchberger-algorithm, ideal-membership-by-groebner-basis, groebner-basis-under-field-extension, elimination-order, elimination-theorem]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "5.5.1 Annihilating polynomials and minimal polynomials, Definition 5.5.1 의 예 (p.412); 6.4 Solving polynomial systems using Gröbner bases, Proposition 6.4.2 (pp.507–508), Example 6.4.3 (pp.508–509)과 그 뒤의 문단, 각주 196 (p.509), Example 6.4.4 (pp.509–511), Exercise 6.4.1 (p.511)"
    checked: original
    note: "출처는 같은 아이디얼을 생성하는 두 연립방정식의 해가 같다는 것을 명제로 증명하고, 사전식 순서에 관한 그뢰브너 기저를 구해 마지막 변수만의 식부터 푸는 예를 든다. 이 절차는 그 예의 풀이를 일반적인 단계로 적은 것이다. Example 6.4.4 는 세제곱근의 합이 만족하는 방정식을 소거로 구한다. 예시 '두 제곱근의 합이 만족하는 방정식'과 방법이 같다. Definition 5.5.1 의 예는 √2 + √3 을 근으로 갖는 다항식으로 이 예시의 다항식과 같은 x⁴ − 10x² + 1 을 든다. 각주 196 은 해가 무한히 많으면 이 방법이 대개 통하지 않는다고 하고 ab = bc = ca = 0 을 예로 든다. Exercise 6.4.1 은 이차식 셋의 연립방정식을 그뢰브너 기저로 풀게 한다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.4 Polynomial System Solving, Remark 1.24 (p.18), Theorem 1.31과 그 뒤의 문단 (p.19)"
    checked: original
    note: "출처는 해가 유한 개인 연립방정식에서 사전식 축소 그뢰브너 기저가 마지막 변수의 식부터 층을 이룬다고 진술하고, 마지막 변수부터 근을 구해 나가는 것을 해를 구하는 전략으로 설명한다. 이 항목은 해의 개수를 가정하지 않고, 한 변수 방정식이 모두 0 = 0 이 되는 단계도 허락한다. (2)는 Remark 1.24 의 한 방향이다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.3 Application of Gröbner basis, Example 2.24 (p.35), Example 2.27 (pp.38–39); 2.6 Exercises, Exercise 2.5 (p.49), Exercise 2.8 (p.50)"
    checked: original
    note: "Example 2.27 은 합, 제곱의 합과 곱에 관한 세 식의 연립방정식을 소거로 푼다. 예시 '합과 제곱의 합과 곱이 주어진 세 수'와 같은 종류의 연립방정식이다. Example 2.24 의 끝은 기저의 둘째 다항식에 x 만 나타나므로 x 를 먼저 풀고 그것으로 y 를 푼다고 적는다. Exercise 2.5 의 1 은 두 변수를 없애 한 변수의 식을 얻고 공통 영점의 개수를 묻는다. Exercise 2.8 의 다항식 x⁴ − 10x² + 1 은 예시 '두 제곱근의 합이 만족하는 방정식'의 다항식과 같다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 1$과 $s \ge 0$은 정수, $F$는 [[field|체]], $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이고 $f_1, \dots, f_s \in P$이다. $E$는 체이고 $\iota : F \to E$는 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이다($E = F$이고 $\iota$가 항등함수여도 된다). 모든 $j$에서 $f_j^\iota(a) = 0$인 $a \in E^n$을 연립방정식 $f_1 = 0, \dots, f_s = 0$의 $E$ 안의 **해**라 한다. $f^\iota$와 값은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다.

$E$ 안의 해를 모두 구하려면 다음과 같이 한다. 순서는 [[standard-monomial-orders|사전식 순서]]로 한다.

1. (기저 구하기) $I = f_1P + \cdots + f_sP$의 [[reduced-groebner-basis|축소 그뢰브너 기저]] $\{g_1, \dots, g_t\}$를 [[buchberger-algorithm|부흐베르거 알고리즘]]으로 구한다.
2. (해가 없는 경우) 기저가 $\{1\}$이면 해는 없다. 멈춘다.
3. (층으로 나누기) 그렇지 않으면 $0 \le k \le n$인 $k$마다, $g_1, \dots, g_t$ 가운데 처음 $k$개의 부정원이 나타나지 않는 것 전체의 집합을 $G_k$로 둔다. 그러면
   $$
   \emptyset = G_n \subseteq G_{n-1} \subseteq \cdots \subseteq G_0
   $$
   이고 $G_0 = \{g_1, \dots, g_t\}$이다. $G_{n-1}$은 $X_n$만 나타나는 것들이다.
4. (뒤에서부터 대입하기) 빈 열에서 시작하여 $k = n, n - 1, \dots, 1$의 차례로, 지금까지 얻은 열 $(a_{k+1}, \dots, a_n)$마다 다음을 한다. $g \in G_{k-1}$마다 $g^\iota$의 $X_{k+1}, \dots, X_n$에 $a_{k+1}, \dots, a_n$을 넣어 한 변수의 다항식 $\bar g \in E[X]$를 만든다. 곧 $\bar g$는 $c \in F$를 $\iota(c)$로 보내는 $F \to E[X]$와 열 $(0, \dots, 0, X, a_{k+1}, \dots, a_n)$로 $g$에 대입한 것이다($X$는 $k$번째). 모든 $\bar g$의 공통근 $a_k \in E$마다 열 $(a_k, a_{k+1}, \dots, a_n)$을 얻는다. 공통근이 없으면 $(a_{k+1}, \dots, a_n)$은 버린다.

$k = 1$까지 마쳤을 때 남은 열 전체가 해 전체이다. 더 자세히 다음이 성립한다.

5. (맞다) $1 \le k \le n$이라 하자. $k$번째 단계를 마쳤을 때 남은 열은 정확히, 모든 $g \in G_{k-1}$에서 $g^\iota(0, \dots, 0, a_k, \dots, a_n) = 0$인 $(a_k, \dots, a_n) \in E^{n-k+1}$ 전체이다. $a$가 해이면 $(a_k, \dots, a_n)$은 이 가운데 하나이다. $k = 1$이면 이것은 해 전체이다.
6. (한 단계에서 얻는 개수) 4에서 $\bar g \ne 0$인 $g \in G_{k-1}$이 있으면 공통근은 $\deg \bar g$개 이하이다. 모든 $\bar g$가 $0$이면(특히 $G_{k-1} = \emptyset$이면) $E$의 모든 원소가 공통근이다.
7. (마지막 부정원) $G_{n-1}$의 원소는 많아야 하나이다. $I$에 $X_n$만 나타나는 $0$이 아닌 다항식이 있으면 $G_{n-1} = \{g\}$이고, $I$의 원소 가운데 $X_n$만 나타나는 것은 정확히 $g$에 $X_n$만 나타나는 다항식을 곱한 것이다. 그런 다항식이 없으면 $G_{n-1} = \emptyset$이다.
:::

:::english
Let $n \ge 1$ and $s \ge 0$ be integers, $F$ a field, $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables and $f_1, \dots, f_s \in P$. Let $E$ be a field and $\iota : F \to E$ a ring homomorphism with $\iota(1) = 1$ (possibly $E = F$ and $\iota$ the identity). An element $a \in E^n$ with $f_j^\iota(a) = 0$ for all $j$ is called a **solution** in $E$ of the system $f_1 = 0, \dots, f_s = 0$. The polynomial $f^\iota$ and its values are those of the entry on the substitution homomorphism in several variables.

To find all solutions in $E$, proceed as follows, using the lexicographic order.

1. (Find the basis) Compute the reduced Gröbner basis $\{g_1, \dots, g_t\}$ of $I = f_1P + \cdots + f_sP$ by Buchberger's algorithm.
2. (No solutions) If the basis is $\{1\}$, there is no solution. Stop.
3. (Sort into layers) Otherwise, for each $k$ with $0 \le k \le n$, let $G_k$ be the set of those among $g_1, \dots, g_t$ in which the first $k$ indeterminates do not occur. Then
   $$
   \emptyset = G_n \subseteq G_{n-1} \subseteq \cdots \subseteq G_0
   $$
   and $G_0 = \{g_1, \dots, g_t\}$. The elements of $G_{n-1}$ are those in which only $X_n$ occurs.
4. (Substitute from the back) Start with the empty sequence and, for $k = n, n - 1, \dots, 1$ in turn, do the following for each sequence $(a_{k+1}, \dots, a_n)$ obtained so far. For each $g \in G_{k-1}$, put $a_{k+1}, \dots, a_n$ for $X_{k+1}, \dots, X_n$ in $g^\iota$ to get a polynomial $\bar g \in E[X]$ in one variable; that is, $\bar g$ is obtained from $g$ by substitution along the map $F \to E[X]$ sending $c \in F$ to $\iota(c)$, with the sequence $(0, \dots, 0, X, a_{k+1}, \dots, a_n)$ ($X$ in position $k$). For each common root $a_k \in E$ of all the $\bar g$, we obtain the sequence $(a_k, a_{k+1}, \dots, a_n)$. If there is no common root, discard $(a_{k+1}, \dots, a_n)$.

When $k = 1$ is finished, the sequences that remain are exactly the solutions. In more detail, the following hold.

5. (Correctness) Let $1 \le k \le n$. The sequences that remain after step $k$ are exactly the $(a_k, \dots, a_n) \in E^{n-k+1}$ with $g^\iota(0, \dots, 0, a_k, \dots, a_n) = 0$ for all $g \in G_{k-1}$. If $a$ is a solution, then $(a_k, \dots, a_n)$ is one of them. For $k = 1$ these are exactly the solutions.
6. (The number obtained at one step) If in 4 there is $g \in G_{k-1}$ with $\bar g \ne 0$, there are at most $\deg \bar g$ common roots. If every $\bar g$ is $0$ (in particular if $G_{k-1} = \emptyset$), every element of $E$ is a common root.
7. (The last indeterminate) $G_{n-1}$ has at most one element. If $I$ contains a nonzero polynomial in which only $X_n$ occurs, then $G_{n-1} = \{g\}$, and the elements of $I$ in which only $X_n$ occurs are exactly the products of $g$ with polynomials in which only $X_n$ occurs. If there is no such polynomial, $G_{n-1} = \emptyset$.
:::

## 직관

일차 연립방정식을 풀 때 식을 더하고 빼어 계단 모양으로 만든 다음 마지막 식부터 거꾸로 대입합니다. 이 방법은 차수가 높은 식에서도 같은 일을 합니다. 계단 모양으로 만드는 일은 사전식 순서에 관한 그뢰브너 기저가 맡고, 거꾸로 대입하는 일은 한 변수 방정식을 푸는 일이 됩니다.

일차식과 다른 점은 둘입니다. 한 단계에서 얻는 값이 여러 개일 수 있고, 뒤에서 얻은 값이 앞으로 이어지지 않아 버려질 수 있습니다. 그래서 4의 끝에 버리는 단계가 있습니다. 아래의 반례가 이런 경우를 보여 줍니다.

남은 문제는 한 변수 방정식의 근을 구하는 것입니다. 그뢰브너 기저는 이 일을 대신해 주지 않습니다. 근이 $F$에 없으면 더 큰 체 $E$에서 찾습니다. 그때도 기저를 다시 구할 필요는 없습니다. [[groebner-basis-under-field-extension|체를 넓혀도 그뢰브너 기저는 그대로]]이기 때문입니다.

## 왜 올바른가

2에서 $1 \in I$이므로 $1$은 $f_1, \dots, f_s$의 배수의 합입니다. 해 $a$가 있다면 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4)의 환 준동형으로 양쪽을 $E$로 옮겨 $1 = 0$을 얻으므로 모순입니다.

3에서 $G_n$은 상수 다항식인 $g_j$ 전체입니다. $g_j \ne 0$이 상수이면 $1 \in I$이고, [[ideal-membership-by-groebner-basis|아이디얼의 소속과 같음을 판정하기]]의 (4)에 의해 기저가 $\{1\}$입니다. 그래서 $G_n = \emptyset$입니다. 나머지는 정의에서 나옵니다.

5를 $k = n$부터 거꾸로 보입니다. $k + 1$번째 단계까지 마쳤을 때 5가 성립한다고 합시다($k = n$이면 빈 열 하나가 있고 $G_n = \emptyset$이므로 맞습니다). $g \in G_{k-1}$과 $b \in E$에 대하여, [[evaluation-homomorphism|대입 준동형]]의 (2)의 $E[X] \to E$를 여러 변수의 대입 준동형의 (5)에 쓰면
$$
\bar g(b) = g^\iota(0, \dots, 0, b, a_{k+1}, \dots, a_n)
$$
입니다. 그러므로 $k$번째 단계에서 얻는 열은, $(a_{k+1}, \dots, a_n)$이 앞 단계에서 남았고 모든 $g \in G_{k-1}$의 값이 $0$인 $(a_k, \dots, a_n)$입니다. 앞 단계에서 남는다는 조건은 따로 없어도 됩니다. $g \in G_k$이면 $g \in G_{k-1}$이고, $g$에 $X_k$가 나타나지 않아 값이 $a_k$에 상관없기 때문입니다.

$k = 1$이면 남은 열은 $g_1^\iota, \dots, g_t^\iota$의 공통 영점 전체입니다. [[groebner-basis|그뢰브너 기저]]의 (1)에 의해 $f_1, \dots, f_s$와 $g_1, \dots, g_t$는 같은 아이디얼을 생성합니다. 한쪽 열의 항은 다른 쪽 열의 항의 배수의 합이므로 한쪽의 공통 영점은 다른 쪽의 공통 영점입니다. 그래서 남은 열은 정확히 해 전체입니다. $a$가 해이면 모든 $g \in G_{k-1}$에서 $g^\iota(a) = 0$이고, $g$에는 처음 $k - 1$개의 부정원이 나타나지 않으므로 $g^\iota(0, \dots, 0, a_k, \dots, a_n) = 0$입니다.

6은 $E$가 체이므로 [[factor-theorem-for-polynomials|인수 정리]]의 (4)에서 나옵니다.

7에서 [[elimination-order|소거 순서]]의 (2)에 의해 사전식 순서는 처음 $n - 1$개의 부정원의 소거 순서입니다. [[elimination-theorem|소거 정리]]의 (4)에 의해 $G_{n-1}$은 한 부정원의 다항식환 $F[X_1]$의 아이디얼 $I'$의 축소 그뢰브너 기저로 옮겨집니다. 길이 $1$인 지수 벡터는 어느 둘이든 $\le$로 견줄 수 있으므로, 축소 그뢰브너 기저의 조건 (나)에 의해 원소가 둘 이상일 수 없습니다. 나머지는 소거 정리의 (2)와 (3)입니다.

5의 설명을 다시 보면 "$g_1, \dots, g_t$가 $I$를 생성한다"만 썼고 순서는 쓰지 않았습니다. 처음의 $f_1, \dots, f_s$로 층을 나누어도 절차는 맞습니다. 다만 그때는 뒤쪽 층이 비어 있기 쉽고, 그러면 $E$의 모든 원소를 하나씩 넣어 보라는 말이 되어 도움이 되지 않습니다. 사전식 순서의 그뢰브너 기저를 쓰면 (7)처럼, 있을 수 있는 $X_n$만의 식이 반드시 $G_{n-1}$에 나타납니다. 앞의 층에서도 같습니다. 소거 정리의 (2)에 의해 $G_k$는 처음 $k$개의 부정원이 나타나지 않는 $I$의 원소를 모두 만들어 냅니다.

## 예시와 반례

:::example[제곱의 합과 곱이 주어진 두 수]
$\mathbb{Q}[X, Y]$에서 $f_1 = X^2 + Y^2 - 5$, $f_2 = XY - 2$라 하고 실수해를 구합니다.

- 1: $Yf_1 - Xf_2 = 2X + Y^3 - 5Y$이므로 $g_1 = X + \tfrac12 Y^3 - \tfrac52 Y$는 $I$에 속합니다. $Yg_1 - f_2 = \tfrac12 Y^4 - \tfrac52 Y^2 + 2$이므로 $g_2 = Y^4 - 5Y^2 + 4$도 $I$에 속합니다. 거꾸로 $f_2 = Yg_1 - \tfrac12 g_2$이고 $f_1 = Xg_1 - \tfrac12(Y^2 - 5)f_2$이므로 $g_1$, $g_2$는 $I$를 생성합니다. 두 선두 지수 $(1, 0)$, $(0, 4)$는 [[buchberger-product-criterion|서로소]]이므로 $\{g_1, g_2\}$는 그뢰브너 기저이고, 조건 (가), (나)를 만족하므로 축소 그뢰브너 기저입니다.
- 3: $G_1 = \{g_2\}$, $G_0 = \{g_1, g_2\}$입니다.
- 4: $g_2 = (Y - 2)(Y - 1)(Y + 1)(Y + 2)$이므로 $Y$의 값은 $2, 1, -1, -2$입니다. $g_1$에서 $X = \tfrac52 Y - \tfrac12 Y^3$이므로 $X$의 값은 차례로 $1, 2, -2, -1$입니다.

해는 $(1, 2)$, $(2, 1)$, $(-2, -1)$, $(-1, -2)$ 네 개입니다.
:::

:::example[합과 제곱의 합과 곱이 주어진 세 수]
$\mathbb{Q}[X, Y, Z]$에서 $X + Y + Z = 3$, $X^2 + Y^2 + Z^2 = 3$, $XYZ = 1$을 풉니다. 축소 그뢰브너 기저는
$$
\begin{aligned}
g_1 &= X + Y + Z - 3, \\
g_2 &= Y^2 + YZ - 3Y \\
&\quad + Z^2 - 3Z + 3, \\
g_3 &= Z^3 - 3Z^2 + 3Z - 1
\end{aligned}
$$
입니다. 선두 지수 $(1, 0, 0)$, $(0, 2, 0)$, $(0, 0, 3)$이 둘씩 서로소이므로 이 셋은 자신이 생성하는 아이디얼의 그뢰브너 기저이고, 처음의 세 식과 같은 아이디얼을 생성한다는 것은 $X$를 $3 - Y - Z$로 바꾸어 확인할 수 있습니다. 제곱의 합에서 $3$을 뺀 것은 $2g_2$가 되고, $YZ(3 - Y - Z) - 1$은 $-Zg_2 + g_3$이 됩니다.

$g_3 = (Z - 1)^3$이므로 $Z = 1$입니다. $g_2$에 넣으면 $Y^2 - 2Y + 1 = (Y - 1)^2$이므로 $Y = 1$이고, $g_1$에서 $X = 1$입니다. 해는 $(1, 1, 1)$ 하나이고, 이 계산은 $\mathbb{Q}$를 품는 어느 체에서나 같습니다. $E = \mathbb{C}$에서도 다른 해는 없습니다.
:::

:::example[두 제곱근의 합이 만족하는 방정식]
$\sqrt2 + \sqrt3$을 근으로 갖는 유리수 계수 다항식을 찾습니다. $\mathbb{Q}[X, Y, Z]$에서 $X^2 - 2$, $Y^2 - 3$, $Z - X - Y$가 생성하는 아이디얼의 축소 그뢰브너 기저는
$$
\begin{aligned}
&X - \tfrac12 Z^3 + \tfrac92 Z, \\
&Y + \tfrac12 Z^3 - \tfrac{11}{2} Z, \\
&Z^4 - 10Z^2 + 1
\end{aligned}
$$
입니다. $(\sqrt2, \sqrt3, \sqrt2 + \sqrt3)$은 실수 안의 해이므로 (5)에 의해 $\sqrt2 + \sqrt3$은 $Z^4 - 10Z^2 + 1$의 근입니다. 바로 확인하면 $(\sqrt2 + \sqrt3)^2 = 5 + 2\sqrt6$이고 $(Z^2 - 5)^2 = 24$를 펼친 것이 $Z^4 - 10Z^2 + 1 = 0$입니다. 첫째 식은 $\sqrt2$를 $\sqrt2 + \sqrt3$의 다항식으로 나타내 줍니다.
:::

:::counterexample[작은 체에서 버려지는 뒷부분]
$\mathbb{Q}[X, Y]$에서 $X^2 - Y$와 $Y^2 - 2Y$는 선두 지수 $(2, 0)$, $(0, 2)$가 서로소이고 축소 그뢰브너 기저의 조건을 만족합니다. $E = \mathbb{Q}$로 두면 $Y$의 값은 $0$과 $2$입니다. $Y = 0$에서는 $X = 0$을 얻습니다. $Y = 2$에서는 $X^2 = 2$인 유리수 $X$가 없으므로 $2$를 버립니다. 해는 $(0, 0)$ 하나입니다. $E = \mathbb{R}$이면 $Y = 2$에서 $X = \sqrt2$와 $X = -\sqrt2$를 얻어 해가 셋입니다. $G_{n-1}$의 근만 세어서는 해의 개수를 알 수 없습니다.
:::

:::counterexample[큰 체에서도 버려지는 뒷부분]
$XY - 1$ 하나로 된 연립방정식에서는 $G_1 = \emptyset$이고 $G_0 = \{XY - 1\}$입니다. (6)에 의해 $E$의 모든 원소가 $Y$의 값으로 남습니다. $Y = b \ne 0$이면 $\bar g = bX - 1$이고 $X = b^{-1}$입니다. $b = 0$이면 $\bar g = -1$이므로 공통근이 없고 $0$은 버려집니다. $E$를 어떤 체로 잡아도 그렇습니다.
:::

## 확인 질문

:::check[축소 그뢰브너 기저가 $\{1\}$이 아니면 $E$ 안에 해가 있는가?]
$E$에 따라 다릅니다. $\mathbb{Q}[X]$에서 $X^2 + 1$의 축소 그뢰브너 기저는 $\{X^2 + 1\}$이지만 $E = \mathbb{Q}$나 $E = \mathbb{R}$에서는 해가 없습니다. 2는 "기저가 $\{1\}$이면 해가 없다"는 한 방향만 말합니다. 절차 4를 끝까지 하면 정해진 $E$ 안에 해가 있는지 알 수 있습니다.
:::

:::check[첫 예를 사전식 순서가 아니라 차수 사전식 순서로 계산하면 어떻게 되는가?]
축소 그뢰브너 기저는 $\{Y^3 + 2X - 5Y,\ X^2 + Y^2 - 5,\ XY - 2\}$입니다. 셋 모두에 $X$와 $Y$가 나타나므로 $G_1 = \emptyset$이고, $Y$의 값을 구할 한 변수 식이 없습니다. $Y^4 - 5Y^2 + 4$는 여전히 $I$에 속하지만 기저를 보고 바로 읽을 수는 없습니다.
:::
