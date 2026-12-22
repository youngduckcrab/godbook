---
title: 공통 영점의 개수와 몫환의 차원
title_en: The Number of Common Zeros and the Dimension of the Quotient Ring
aliases: [공통 영점의 개수와 몫환의 차원, 공통 영점의 개수의 어림, bound for the number of zeros]
kind: theorem
field: ring-theory
msc: ["13", "14"]
level: undergrad
summary: 아무 체 위에서 몫환이 유한차원이면 공통 영점은 유한 개이고 그 개수가 차원을 넘지 않음을, 유한 개의 점 가운데 하나를 골라내는 다항식으로 증명한다. 유한 점집합의 소멸 아이디얼로 나눈 몫환의 기저와 등호가 성립할 조건도 다룬다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, field, ideal, quotient-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, polynomial-ring-in-several-variables, substitution-in-several-variables, algebraic-set, vanishing-ideal, standard-monomials]
proof: full
sources:
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.4 Examples 의 (2) (p.6), 2.13 Theorem (Stickelberger)의 증명의 첫 두 문장 (p.13), 5.1 Theorem 의 증명 (p.33)"
    checked: original
    note: "(1)의 다항식은 2.13 의 증명에 나오는 g₁ 과 같은 꼴이다. 거기서는 점 하나에서만 0 이 아니라는 성질을 고유벡터를 만드는 데 쓴다. 다항식에 유한 개의 점에서의 값을 대응시키는 준동형은 5.1 의 증명에 나온다. 2.4 의 (2)는 대수적으로 닫힌 체 위의 한 변수 다항식 f 의 서로 다른 영점이 deg f 개 이하이고, 중복도로 세면 deg f 개라고 적는다. n = 1 일 때의 (5)와 같은 상황이다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.3 Application of Gröbner basis, Theorem 2.23 (p.35), Example 2.24 (p.35); 2.4.4 Basic facts of algebraic geometry in affine space II, Proposition 2.30 뒤의 문단 (p.41)"
    checked: original
    note: "출처는 중복도를 세어 해의 개수와 차원이 같다고 적고 증명은 다른 책으로 넘긴다. 이 항목은 중복도를 정의하지 않고 부등식과 등호 조건만 진술한다. p.41 은 ℂ[x] 에서 (x − 1)² 이 생성한 아이디얼의 영점이 하나이고 중복도가 2 라고 적는다. 확인 질문 '$F[X, Y]$에서 $I = X^2P + YP$이면 (5)의 두 수는 각각 얼마인가?'와 같은 현상이다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.4 Polynomial System Solving, Theorem 1.25 (p.18)"
    checked: original
    note: "공통 영점이 유한 개인 것과 몫환이 유한차원인 것이 같다는 진술. 증명 없이 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. 값 $f(a)$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이고, 공통 영점 $\mathbf{Z}(I)$는 [[algebraic-set|대수적 집합]], $\operatorname{Van}(T)$는 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것이다. $P$의 [[ideal|아이디얼]] $I$로 나눈 $P/I$를 $F$ 위의 벡터공간으로 보는 것은 [[standard-monomials|표준 단항식과 몫환의 기저]]의 (1)에 따른다. $T$는 $F^n$의 [[finite-set|유한]] 부분집합이다.

$a \in T$라 하자. $b \in T - \{a\}$마다 $a_k \ne b_k$인 가장 작은 $k \in \{1, \dots, n\}$를 $k(b)$라 하고
$$
\begin{aligned}
h_{T,a} &= \prod_{b \in T - \{a\}} \lambda_b\,(X_{k(b)} - b_{k(b)}), \\
\lambda_b &= (a_{k(b)} - b_{k(b)})^{-1}
\end{aligned}
$$
로 둔다. 첫째 줄의 오른쪽은 $P$에서의 [[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]이고, $T = \{a\}$이면 $h_{T,a} = 1$이다. 다음이 성립한다.

1. (점 하나를 골라내는 다항식) $a \in T$이면 $h_{T,a}(a) = 1$이고, $a$와 다른 모든 $c \in T$에서 $h_{T,a}(c) = 0$이다.
2. (정해진 값을 갖는 다항식) $u : T \to F$가 함수이면 $f = \sum_{a \in T} u(a)h_{T,a} \in P$는 모든 $c \in T$에서 $f(c) = u(c)$이다.
3. (일차독립) $I$가 $P$의 아이디얼이고 $T \subseteq \mathbf{Z}(I)$이며, $T$의 원소를 겹치지 않게 모두 늘어놓은 열이 $c_1, \dots, c_N$($N = |T|$)이라 하자. 그러면 $h_{T,c_1} + I, \dots, h_{T,c_N} + I$는 $P/I$에서 $F$ 위의 일차독립인 열이다.
4. (유한 점집합의 몫환) (3)에서 $I = \operatorname{Van}(T)$이면 그 열은 $P/\operatorname{Van}(T)$의 [[basis-over-a-field|기저]]이다. 따라서 $\dim_F P/\operatorname{Van}(T) = |T|$이다.
5. (공통 영점의 개수) $I$가 $P$의 아이디얼이고 $P/I$가 $F$ 위에서 [[dimension-over-a-field|유한차원]]이면 $\mathbf{Z}(I)$는 유한집합이고 $|\mathbf{Z}(I)| \le \dim_F P/I$이다.
6. (등호) (5)에서 $|\mathbf{Z}(I)| = \dim_F P/I$인 것은 정확히 $I = \operatorname{Van}(\mathbf{Z}(I))$일 때이다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field, and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. The value $f(a)$ is that of the item on substitution in several variables, the set of common zeros $\mathbf{Z}(I)$ is that of the item on algebraic sets, and $\operatorname{Van}(T)$ is that of the item on vanishing ideals. For an ideal $I$ of $P$, the quotient $P/I$ is regarded as a vector space over $F$ by (1) of the item on standard monomials. Let $T$ be a finite subset of $F^n$.

Let $a \in T$. For each $b \in T - \{a\}$ let $k(b)$ be the smallest $k \in \{1, \dots, n\}$ with $a_k \ne b_k$, and put
$$
\begin{aligned}
h_{T,a} &= \prod_{b \in T - \{a\}} \lambda_b\,(X_{k(b)} - b_{k(b)}), \\
\lambda_b &= (a_{k(b)} - b_{k(b)})^{-1}.
\end{aligned}
$$
The right-hand side of the first line is a product over a finite set in $P$, and $h_{T,a} = 1$ if $T = \{a\}$. Then the following hold.

1. (A polynomial picking out one point) If $a \in T$, then $h_{T,a}(a) = 1$, and $h_{T,a}(c) = 0$ for all $c \in T$ different from $a$.
2. (A polynomial with prescribed values) If $u : T \to F$ is a function, then $f = \sum_{a \in T} u(a)h_{T,a} \in P$ satisfies $f(c) = u(c)$ for all $c \in T$.
3. (Linear independence) Let $I$ be an ideal of $P$ with $T \subseteq \mathbf{Z}(I)$, and let $c_1, \dots, c_N$ ($N = |T|$) be a sequence listing all the elements of $T$ without repetition. Then $h_{T,c_1} + I, \dots, h_{T,c_N} + I$ is a linearly independent sequence over $F$ in $P/I$.
4. (The quotient ring of a finite set of points) If $I = \operatorname{Van}(T)$ in (3), then that sequence is a basis of $P/\operatorname{Van}(T)$. Hence $\dim_F P/\operatorname{Van}(T) = |T|$.
5. (The number of common zeros) If $I$ is an ideal of $P$ and $P/I$ is finite-dimensional over $F$, then $\mathbf{Z}(I)$ is a finite set and $|\mathbf{Z}(I)| \le \dim_F P/I$.
6. (Equality) In (5), $|\mathbf{Z}(I)| = \dim_F P/I$ if and only if $I = \operatorname{Van}(\mathbf{Z}(I))$.
:::

## 직관

연립방정식의 해가 많다는 것은 서로 다른 점이 많다는 뜻이고, 서로 다른 점은 다항식으로 구별할 수 있습니다. 점 $a$에서 $1$이고 나머지 점에서 $0$인 다항식이 있으면 그 다항식은 $a$ 하나만 켜는 스위치입니다. 해마다 스위치가 하나씩 있고, 어느 스위치도 다른 스위치들을 섞어서 만들 수 없습니다. 그래서 해가 $N$개이면 몫환 안에 일차독립인 원소가 $N$개 있고, 몫환의 차원은 $N$ 이상입니다.

차원이 해의 개수보다 클 수 있는 까닭은 두 가지입니다. 하나는 $X^2$처럼 같은 점이 겹쳐 들어 있는 경우이고, 다른 하나는 $\mathbb{R}$ 위의 $X^2 + 1$처럼 해가 $F$ 안에 없는 경우입니다. (6)은 이런 일이 없는 때를 가려냅니다. $\mathbf{Z}(I)$ 위에서 $0$인 다항식이 이미 모두 $I$에 들어 있을 때입니다.

## 증명

:::idea
(1)의 다항식들의 일차결합이 $I$에 들면, $I$의 원소는 $T$에서 $0$이므로 점마다 값을 넣어 계수가 모두 $0$임을 안다. (5)는 일차독립인 열의 길이가 차원을 넘지 않는다는 사실로 $\mathbf{Z}(I)$의 유한 부분집합의 크기를 묶어 얻는다.
:::

:::hint
$\mathbf{Z}(I)$가 유한집합인지 아직 모를 때에도 그 유한 부분집합 $T$에 (3)을 쓸 수 있습니다. $|T|$는 얼마 이하일까요?
:::

:::proof
$f \in P$에 $f(c)$를 대응시키는 함수 $P \to F$는 $1$을 $1$로 보내는 환 준동형이고 상수 다항식을 그 상수로 보낸다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)). 따라서 유한집합 위의 곱과 합의 값은 값들의 곱과 합이다([[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (5)의 (i), [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)).

**1의 증명.** $c \in T$일 때
$$
h_{T,a}(c) = \prod_{b \in T - \{a\}} \frac{c_{k(b)} - b_{k(b)}}{a_{k(b)} - b_{k(b)}}
$$
이다. $c = a$이면 모든 인수가 $1$이므로 곱은 $1$이다. $c \ne a$이면 $c \in T - \{a\}$이고, $b = c$의 인수가 $0$이므로 곱은 $0$이다.

**2의 증명.** (1)에 의해 $f(c) = \sum_{a \in T} u(a)h_{T,a}(c)$의 항 가운데 $a \ne c$인 것은 $0$이고 $a = c$인 것은 $u(c)$이다. 따라서 합은 $u(c)$이다(아벨군 값의 유한집합 위의 합의 (4)의 (iv)).

**3의 증명.** $\alpha_1, \dots, \alpha_N \in F$이고 $\sum_{i=1}^{N} \alpha_i(h_{T,c_i} + I) = 0 + I$라 하자. $g = \sum_{i=1}^{N} \alpha_ih_{T,c_i}$는 $I$의 원소이다. $T \subseteq \mathbf{Z}(I)$이므로 모든 $j$에서 $0 = g(c_j)$이고, $c_1, \dots, c_N$이 서로 다르므로 (1)에 의해 $g(c_j) = \alpha_j$이다.

**4의 증명.** $T$의 모든 점에서 $\operatorname{Van}(T)$의 원소는 $0$이므로 $T \subseteq \mathbf{Z}(\operatorname{Van}(T))$이고, (3)에 의해 열은 일차독립이다. $f \in P$이면 (2)에 의해 $f - \sum_{i=1}^{N} f(c_i)h_{T,c_i}$는 $T$의 모든 점에서 $0$이므로 $\operatorname{Van}(T)$에 속한다. 곧 $f + \operatorname{Van}(T)$는 이 열의 일차결합이다. 따라서 열은 기저이고 차원은 그 길이 $N = |T|$이다([[dimension-over-a-field|체 위의 차원]]의 (4)).

**5의 증명.** $d = \dim_F P/I$라 하자. $T$가 $\mathbf{Z}(I)$의 유한 부분집합이면 (3)에 의해 $P/I$에 길이 $|T|$인 일차독립인 열이 있으므로 $|T| \le d$이다(체 위의 차원의 (5)의 (i)). $\emptyset$은 $\mathbf{Z}(I)$의 유한 부분집합이다. 그러므로 $\mathbf{Z}(I)$의 유한 부분집합의 원소의 개수들 가운데 가장 큰 수 $M \le d$가 있다. $|T_0| = M$인 유한 부분집합 $T_0$을 잡자. $T_0$에 속하지 않는 $c \in \mathbf{Z}(I)$가 있으면 $T_0 \cup \{c\}$는 원소가 $M + 1$개인 $\mathbf{Z}(I)$의 유한 부분집합이 되어([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)) $M$이 가장 크다는 것에 어긋난다. 따라서 $\mathbf{Z}(I) = T_0$이고 $|\mathbf{Z}(I)| = M \le d$이다.

**6의 증명.** (5)에 의해 $T = \mathbf{Z}(I)$는 유한집합이다. $I = \operatorname{Van}(T)$이면 (4)에 의해 $\dim_F P/I = |T|$이다.

거꾸로 $\dim_F P/I = |T| = N$이라 하자. $I \subseteq \operatorname{Van}(T)$는 언제나 성립한다([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (2)). $f \in \operatorname{Van}(T)$라 하자. (3)의 열은 길이가 차원과 같은 $N$인 일차독립인 열이고, 여기에 $f + I$를 덧붙인 길이 $N + 1$인 열은 일차종속이다(체 위의 차원의 (5)의 (iii)). 따라서 $f + I$는 (3)의 열의 일차결합이고([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (4)의 (i)), $f - \sum_{i=1}^{N} \alpha_ih_{T,c_i} \in I$인 $\alpha_i \in F$가 있다. $T$의 점 $c_j$에서의 값을 보면 $f(c_j) = 0$이고 $I$의 원소의 값도 $0$이므로 $\alpha_j = 0$이다. 모든 $j$에서 그러하므로 $f \in I$이다.
:::

## 예시와 반례

:::example[세 점 $(0, 0)$, $(1, 0)$, $(0, 1)$을 골라내는 다항식]
$F[X, Y]$에서 $T = \{(0, 0), (1, 0), (0, 1)\}$이라 합시다. $a = (0, 0)$이면 $(1, 0)$과는 첫째 좌표가, $(0, 1)$과는 둘째 좌표가 처음 다르므로
$$
\begin{aligned}
h_{T,a} &= (0 - 1)^{-1}(X - 1) \\
&\quad \cdot (0 - 1)^{-1}(Y - 1) \\
&= (X - 1)(Y - 1)
\end{aligned}
$$
입니다. $a = (1, 0)$이면 두 점 모두와 첫째 좌표가 다르므로 $h_{T,a} = X \cdot X = X^2$이고, $a = (0, 1)$이면 $(0, 0)$과는 둘째 좌표가, $(1, 0)$과는 첫째 좌표가 처음 다르므로 $h_{T,a} = Y \cdot (0 - 1)^{-1}(X - 1) = Y(1 - X)$입니다. 세 점에서의 값이 차례로 $2, 3, 5$인 다항식은 $2(X - 1)(Y - 1) + 3X^2 + 5Y(1 - X)$입니다.
:::

:::example[영점 세 개와 표준 단항식 $1$, $X$, $Y$]
$P = \mathbb{Q}[X, Y]$이고 $I$가 $X^2 - 1$, $XY - Y$, $Y^2 - Y$로 생성되었다고 합시다. 공통 영점은 $(1, 0)$, $(1, 1)$, $(-1, 0)$입니다. $X = -1$이면 둘째 식에서 $-2Y = 0$이기 때문입니다. 세 생성원을 써서 $X^2$, $XY$, $Y^2$을 $1$과 $Y$로 바꿀 수 있으므로 $P/I$는 $1 + I$, $X + I$, $Y + I$로 생성되고 차원은 $3$ 이하입니다. (5)에 의해 $3$ 이상이므로 차원은 $3$이고, (6)에 의해 세 점에서 모두 $0$인 다항식은 모두 $I$에 듭니다.
:::

:::counterexample[개수가 차원보다 작은 $X^2 + XY$와 $Y^2 - X$]
$P = \mathbb{Q}[X, Y]$, $I = (X^2 + XY)P + (Y^2 - X)P$라 합시다. 공통 영점은 $x = y^2$과 $y^4 + y^3 = 0$에서 $(0, 0)$과 $(1, -1)$의 두 개입니다. $P/I$에서는 $X + I = Y^2 + I$이고, 다항식 $f$에 $X = Y^2$을 넣은 $Y$의 다항식을 $Y^4 + Y^3$으로 나눈 나머지가 $f + I$를 정합니다. 그래서 $\dim_{\mathbb{Q}} P/I = 4$입니다. (6)에 의해 두 점에서 $0$이면서 $I$에 들지 않는 다항식이 있습니다. $Y(Y + 1)$이 그 하나입니다.
:::

:::counterexample[공통 영점은 유한 개이지만 몫환이 무한차원인 $\{0\}$]
$F$가 유한체이고 $n = 1$, $I = \{0\}$이면 $\mathbf{Z}(I) = F^1$은 유한집합입니다. 그러나 $P/I$에서 $1, X_1, X_1^2, \dots$의 잉여류는 처음 몇 개를 잡아도 일차독립이므로 $P/I$는 유한차원이 아닙니다. (5)의 역은 아무 체에서나 성립하지는 않습니다.
:::

## 확인 질문

:::check[$T = \emptyset$이면 (4)는 무엇을 말하는가?]
$\operatorname{Van}(\emptyset) = P$이고 $P/P$는 $0$차원입니다. 기저는 빈 열이고 $|T| = 0$과 맞습니다.
:::

:::check[$F[X, Y]$에서 $I = X^2P + YP$이면 (5)의 두 수는 각각 얼마인가?]
공통 영점은 $(0, 0)$ 하나이고, 표준 단항식은 $1$과 $X$이므로 차원은 $2$입니다. $X$가 $\operatorname{Van}(\mathbf{Z}(I))$에는 들지만 $I$에는 들지 않으므로 (6)과 맞습니다.
:::

:::check[$\dim_F P/I = 1$이면 $\mathbf{Z}(I)$의 원소는 몇 개인가?]
한 개입니다. $1 \notin I$이므로 $1 + I$가 기저이고, $k$마다 $X_k - a_k \in I$인 $a_k \in F$가 있습니다. 공통 영점은 많아야 $a = (a_1, \dots, a_n)$ 하나입니다. $a$가 영점이기도 합니다. $f \in I$이면 $f - f(a) \in I$이므로 $f(a) \in I$이고, $1 \notin I$이므로 $f(a) = 0$입니다.
:::
