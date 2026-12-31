---
title: 여러 변수의 열대 다항식
title_en: Tropical Polynomials in Several Variables
aliases: [다변수 열대 다항식, tropical polynomial in several variables, multivariate tropical polynomial]
kind: definition
field: algebraic-geometry
msc: ["14T10", "52B20"]
level: undergrad
summary: 여러 변수의 열대 다항식은 정수 벡터를 기울기로 갖는 아핀 함수 유한 개의 최솟값이다. 최솟값을 주는 지수의 집합은 곱에서 더해지고, 한 점 가까이에서는 그 점의 지수 가운데 움직인 방향으로 가장 작은 것만 남는다.
requires: [tropical-semiring, tropical-polynomial-in-one-variable, maximum-of-finite-set, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, sumset, convex-function, continuity-in-metric-spaces, order-properties-of-reals]
sources:
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "2 절 Polynomials, p.3–4"
    checked: original
    note: "출처는 여러 변수의 열대 단항식이 정수 계수 일차함수이고 열대 다항식은 그 유한 개의 최솟값이라고 적으며, 연속이고 조각마다 일차이고 오목하다는 세 성질을 든다. 이 항목은 오목하다는 것과 연속이라는 것을 증명과 함께 (1)에 둔다."
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "3 절, 식 (4), (5)와 Remark 3.1, p.8"
    checked: original
    note: "출처는 열대 다항식을 단항식의 유한한 열대 합으로 적고, Remark 3.1 에서 그것을 유한 개의 일차함수의 최솟값인, 조각마다 일차이고 오목한 함수로 읽는다. 이 항목은 지수의 유한집합과 그 위의 계수로 다항식을 적는다."
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "1 절, Example 1.2 의 둘째 식, p.2"
    checked: original
    note: "예시 '두 변수 일차식'의 min{x, y, 0} 을 출처도 예로 든다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.1 절, p.6"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 출처는 두 변수의 경우에 지수의 유한집합과 그 위의 계수로 다항식을 적는다. 이 항목의 적는 법과 같다."
  - ref: speyer-sturmfels-tropical-grassmannian
    loc: "1 절, 식 (1), p.1–2"
    checked: original
    note: "출처도 지수의 유한집합과 원소마다의 실수 계수로 열대 다항식을 적고 최솟값으로 읽는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$을 준다. $\mathbb{Z}^n$은 성분이 모두 정수인 $\mathbb{R}^n$의 원소 전체의 집합이다. 이 강의에서 $\oplus$와 $\odot$는 [[tropical-semiring|열대 반환]]의 열대 연산이다.

**열대 다항식.** $A$가 $\mathbb{Z}^n$의 공집합이 아닌 유한 부분집합이고 $a \in A$마다 실수 $c_a$가 정해져 있다고 하자. $A$와 계수 $(c_a)_{a \in A}$를 합한 것을 **$n$변수 열대 다항식**(tropical polynomial in $n$ variables)이라 하고, 이것이 정하는 함수
$$
\begin{aligned}
F(x) = \min_{a \in A}\,\bigl(c_a + \langle a, x \rangle\bigr)& \\
(x \in \mathbb{R}^n)&
\end{aligned}
$$
와 같은 글자 $F$로 쓴다. $A$를 $F$의 **지수 집합**이라 한다. 지수의 성분은 음의 정수여도 된다. $a = (a_1, \dots, a_n)$의 성분이 모두 $0$ 이상이면 $c_a + \langle a, x \rangle = c_a \odot x_1^{\odot a_1} \odot \cdots \odot x_n^{\odot a_n}$이므로, $F(x)$는 이런 열대 단항식의 열대 합이다. 두 열대 다항식이 **함수로서 같다**는 것은 정확히 모든 $x \in \mathbb{R}^n$에서 값이 같을 때이다. $x \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
A_F(x) = \{a \in A :\ &c_a + \langle a, x \rangle \\
&= F(x)\}
\end{aligned}
$$
로 둔다. 어느 다항식인지 분명하면 $A(x)$로 쓴다.

**곱.** $F$, $G$의 지수 집합이 $A$, $B$이고 계수가 $(c_a)$, $(d_b)$이면, **곱** $F \odot G$는 지수 집합이 [[sumset|덧셈집합]] $A + B$이고 $k \in A + B$의 계수가 $a + b = k$인 $a \in A$, $b \in B$ 전체에 걸친 $c_a + d_b$의 최솟값인 열대 다항식이다.

다음이 성립한다. $F$, $G$는 위와 같은 열대 다항식이고 $x, y \in \mathbb{R}^n$이다.

1. (기본 성질)
   - (i) $A(x)$는 공집합이 아닌 유한집합이다.
   - (ii) $a \in A(x)$이면 $F(y) - F(x) \le \langle a, y - x \rangle$이고, 등호가 성립하는 것은 정확히 $a \in A(y)$일 때이다.
   - (iii) $R = \max_{a \in A} \lVert a \rVert$이면 $|F(y) - F(x)| \le R\,\lVert y - x \rVert$이다. $F$는 연속함수이다.
   - (iv) $-F$는 [[convex-function|볼록]]하다. 곧 $F$는 오목하다.
2. (곱) 모든 $x$에서 $(F \odot G)(x) = F(x) + G(x)$이고 $A_{F \odot G}(x) = A_F(x) + A_G(x)$이다.
3. (한 점 가까이에서) $x$마다 실수 $\varepsilon > 0$이 있어, $\lVert w \rVert < \varepsilon$인 모든 $w \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &F(x + w) \\
   &\quad = F(x) + \min_{a \in A(x)} \langle a, w \rangle
   \end{aligned}
   $$
   이고, $A(x + w)$는 $a \in A(x)$ 가운데 $\langle a, w \rangle$가 가장 작은 것 전체의 집합이다. 특히 $A(x + w) \subseteq A(x)$이다.
4. (직선 위에서) $p \in \mathbb{R}^n$, $v \in \mathbb{Z}^n$이고 $N$이 모든 $a \in A$에서 $\langle a, v \rangle + N \ge 0$인 정수라 하자. 실수 $s$에서의 값이 $F(p + sv) + Ns$인 함수는 [[tropical-polynomial-in-one-variable|한 변수 열대 다항식]] $\Phi$의 함수이다. $\Phi$의 지수 집합은 $\{\langle a, v \rangle + N : a \in A\}$이고, $k$의 계수는 $\langle a, v \rangle + N = k$인 $a \in A$에 걸친 $c_a + \langle a, p \rangle$의 최솟값이다. 또 $A_\Phi(s) = \{\langle a, v \rangle + N : a \in A_F(p + sv)\}$이다.
:::

:::english
$n$ is a natural number, and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$ and its norm $\lVert \cdot \rVert$. $\mathbb{Z}^n$ is the set of all elements of $\mathbb{R}^n$ whose components are all integers. In this course $\oplus$ and $\odot$ are the tropical operations of the tropical semiring.

**Tropical polynomials.** Let $A$ be a nonempty finite subset of $\mathbb{Z}^n$, and let a real number $c_a$ be given for each $a \in A$. The set $A$ together with the coefficients $(c_a)_{a \in A}$ is called a **tropical polynomial in $n$ variables**, and it is denoted by the same letter $F$ as the function
$$
\begin{aligned}
F(x) = \min_{a \in A}\,\bigl(c_a + \langle a, x \rangle\bigr)& \\
(x \in \mathbb{R}^n)&
\end{aligned}
$$
that it defines. $A$ is called the **exponent set** of $F$. The components of the exponents may be negative integers. If all components of $a = (a_1, \dots, a_n)$ are $\ge 0$, then $c_a + \langle a, x \rangle = c_a \odot x_1^{\odot a_1} \odot \cdots \odot x_n^{\odot a_n}$, so $F(x)$ is a tropical sum of such tropical monomials. Two tropical polynomials are **equal as functions** exactly when their values agree at all $x \in \mathbb{R}^n$. For $x \in \mathbb{R}^n$ put
$$
\begin{aligned}
A_F(x) = \{a \in A :\ &c_a + \langle a, x \rangle \\
&= F(x)\}.
\end{aligned}
$$
When the polynomial is clear we write $A(x)$.

**Products.** If $F$, $G$ have exponent sets $A$, $B$ and coefficients $(c_a)$, $(d_b)$, then the **product** $F \odot G$ is the tropical polynomial whose exponent set is the sumset $A + B$ and whose coefficient at $k \in A + B$ is the minimum of $c_a + d_b$ over all $a \in A$, $b \in B$ with $a + b = k$.

The following hold. $F$, $G$ are tropical polynomials as above and $x, y \in \mathbb{R}^n$.

1. (Basic properties)
   - (i) $A(x)$ is a nonempty finite set.
   - (ii) If $a \in A(x)$, then $F(y) - F(x) \le \langle a, y - x \rangle$, and equality holds exactly when $a \in A(y)$.
   - (iii) If $R = \max_{a \in A} \lVert a \rVert$, then $|F(y) - F(x)| \le R\,\lVert y - x \rVert$. $F$ is a continuous function.
   - (iv) $-F$ is convex. That is, $F$ is concave.
2. (Products) For all $x$, $(F \odot G)(x) = F(x) + G(x)$ and $A_{F \odot G}(x) = A_F(x) + A_G(x)$.
3. (Near a point) For each $x$ there is a real number $\varepsilon > 0$ such that for all $w \in \mathbb{R}^n$ with $\lVert w \rVert < \varepsilon$
   $$
   \begin{aligned}
   &F(x + w) \\
   &\quad = F(x) + \min_{a \in A(x)} \langle a, w \rangle,
   \end{aligned}
   $$
   and $A(x + w)$ is the set of all $a \in A(x)$ for which $\langle a, w \rangle$ is smallest. In particular $A(x + w) \subseteq A(x)$.
4. (On a line) Let $p \in \mathbb{R}^n$, $v \in \mathbb{Z}^n$, and let $N$ be an integer with $\langle a, v \rangle + N \ge 0$ for all $a \in A$. The function whose value at a real number $s$ is $F(p + sv) + Ns$ is the function of a tropical polynomial $\Phi$ in one variable. The exponent set of $\Phi$ is $\{\langle a, v \rangle + N : a \in A\}$, and the coefficient at $k$ is the minimum of $c_a + \langle a, p \rangle$ over the $a \in A$ with $\langle a, v \rangle + N = k$. Moreover $A_\Phi(s) = \{\langle a, v \rangle + N : a \in A_F(p + sv)\}$.
:::

## 직관

두 변수이면 $c_a + \langle a, x \rangle$의 그래프는 기울어진 평면입니다. 평면 여러 장을 겹쳐 놓고 자리마다 가장 낮은 것만 남기면 판 몇 장이 이어진 지붕이 됩니다. 지붕의 한 점에서 만나는 판의 번호를 모은 것이 $A(x)$입니다. 판의 안쪽에서는 원소가 하나이고, 두 판이 만나는 모서리에서는 둘 이상입니다.

(3)은 지붕의 한 점에 서서 주위를 조금만 살피는 이야기입니다. 지금 딛고 있지 않은 판은 조금 위에 떠 있어서, 짧은 걸음으로는 만나지 않습니다. 그러니 지금 딛고 있는 판끼리만 견주면 되고, $w$ 방향으로 가장 빨리 내려가는 판이 남습니다. 뒤에서 도형의 모양을 따질 때 거의 언제나 이 사실을 씁니다.

(4)는 여러 변수의 문제를 한 변수로 줄이는 장치입니다. 지붕을 수직으로 자르면 단면은 한 변수 열대 다항식의 그래프입니다. $Ns$를 더하는 것은 음의 지수를 없애려는 것뿐이고, 꺾이는 자리는 바뀌지 않습니다.

## 성질의 증명

:::proof
**(1)의 증명.** (i) $A$가 공집합이 아닌 유한집합이므로 최솟값이 있다. (ii) $a \in A(x)$이면 $c_a = F(x) - \langle a, x \rangle$이다. $F(y) \le c_a + \langle a, y \rangle = F(x) + \langle a, y - x \rangle$이고, 등호가 성립하는 것은 정확히 $a \in A(y)$일 때이다.

(iii) $a \in A(x)$를 잡으면 (ii)와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $F(y) - F(x) \le \lVert a \rVert\,\lVert y - x \rVert \le R\,\lVert y - x \rVert$이다. $x$와 $y$를 바꾸면 $F(x) - F(y) \le R\,\lVert y - x \rVert$도 얻는다. 양수 $\varepsilon$에 대하여 $\lVert y - x \rVert < \varepsilon/(R + 1)$이면 $|F(y) - F(x)| < \varepsilon$이므로 $F$는 [[continuity-in-metric-spaces|연속]]이다.

(iv) $-F(x)$는 $a \in A$에 걸친 $-c_a - \langle a, x \rangle$의 최댓값이다. 각각은 $x$의 아핀 함수이므로 볼록하고(볼록함수의 (5)의 (i)), 유한 개의 볼록함수의 최댓값은 볼록하다(볼록함수의 (2)의 (ii)).

**(2)의 증명.** $\mathbb{R}^n$은 덧셈에 대해 아벨군이고, $A + B$는 [[sumset|덧셈집합]]의 (1)과 (4)에 의해 공집합이 아닌 유한집합이며 $\mathbb{Z}^n$에 포함된다. $k \in A + B$의 항의 값은 $a + b = k$인 $(a, b)$에 걸친 $(c_a + \langle a, x \rangle) + (d_b + \langle b, x \rangle)$의 최솟값이다. 이 합은 언제나 $F(x) + G(x)$ 이상이고, 같은 것은 정확히 $a \in A_F(x)$, $b \in A_G(x)$일 때이다. 따라서 $k$의 항의 값은 $F(x) + G(x)$ 이상이고, 같은 것은 정확히 $k \in A_F(x) + A_G(x)$일 때이다. 이 집합은 공집합이 아니므로 최솟값은 $F(x) + G(x)$이다.

**(3)의 증명.** $b \in A - A(x)$마다 $c_b + \langle b, x \rangle - F(x) > 0$이다. 이런 $b$가 있으면 이 수들의 최솟값을, 없으면 $1$을 $\delta$라 하고 $\varepsilon = \delta/(2R + 1)$로 둔다. $\lVert w \rVert < \varepsilon$이라 하자. $a \in A(x)$이면 $c_a + \langle a, x + w \rangle = F(x) + \langle a, w \rangle$이다. $b \in A - A(x)$이면 $\langle b - a, w \rangle \ge -\lVert b - a \rVert\,\lVert w \rVert \ge -2R\,\lVert w \rVert > -\delta$이므로
$$
\begin{aligned}
&c_b + \langle b, x + w \rangle \\
&\quad \ge F(x) + \delta + \langle b, w \rangle \\
&\quad > F(x) + \langle a, w \rangle
\end{aligned}
$$
이다. 따라서 $x + w$에서 $A(x)$ 밖의 지수는 최솟값을 주지 않고, 최솟값은 $a \in A(x)$에 걸친 $F(x) + \langle a, w \rangle$의 최솟값이며, 그것을 주는 지수는 $\langle a, w \rangle$가 가장 작은 것들이다.

**(4)의 증명.** $a, v \in \mathbb{Z}^n$이므로 $\langle a, v \rangle$는 정수이고 $\langle a, v \rangle + N \in \mathbb{Z}_{\ge 0}$이다. $a \in A$의 항에 $Ns$를 더한 것은
$$
\begin{aligned}
&c_a + \langle a, p + sv \rangle + Ns \\
&\quad = (c_a + \langle a, p \rangle) + (\langle a, v \rangle + N)s
\end{aligned}
$$
이다. $\langle a, v \rangle + N = k$인 $a$끼리 모아 먼저 최솟값을 구하면 차수가 $k$인 $\Phi$의 항이 되고, 모든 $k$에 걸친 최솟값은 $F(p + sv) + Ns$이다. $k \in A_\Phi(s)$인 것은 정확히 $k = \langle a, v \rangle + N$이면서 $a$의 항이 전체의 최솟값을 주는 $a \in A$, 곧 $a \in A_F(p + sv)$가 있을 때이다.
:::

## 예시와 반례

:::example[두 변수 일차식]
$A = \{(1, 0), (0, 1), (0, 0)\}$이고 계수가 모두 $0$이면 $F(x) = \min\{x_1, x_2, 0\}$입니다. $A(0, 0) = A$이고, $A(-1, 2) = \{(1, 0)\}$이며, $A(-1, -1) = \{(1, 0), (0, 1)\}$입니다. 원점에서 $w = (-1, -1)$ 쪽으로 조금 움직이면 $\langle a, w \rangle$의 값은 차례로 $-1, -1, 0$이므로 (3)이 말하는 대로 앞의 두 지수가 남습니다.
:::

:::example[직선으로 자르기]
같은 $F$를 $p = (0, 3)$, $v = (1, -1)$로 잘라 봅시다. $F(p + sv) = \min\{s,\ 3 - s,\ 0\}$입니다. $\langle a, v \rangle$는 $1, -1, 0$이므로 $N = 1$로 두면 $\Phi(s) = \min\{2s,\ 3,\ s\}$이고 지수 집합은 $\{2, 0, 1\}$입니다. $\Phi$의 열대 근은 $0$과 $3$이고, $F$는 이 두 자리에서 꺾입니다.
:::

:::counterexample[멀리 간 점에서는 (3)이 맞지 않는 예]
$F(x) = \min\{0, 1 + x\}$를 $n = 1$에서 봅시다($\mathbb{R}^1$의 원소를 그 성분으로 적습니다). $x = 0$에서 최솟값을 주는 것은 지수 $0$뿐이므로 (3)의 식의 오른쪽은 $w$와 관계없이 $0$입니다. 그런데 $w = -2$이면 $F(-2) = -1$입니다. $|w| < 1$이면 식이 맞습니다.
:::

## 확인 질문

:::check[$A(x)$와 $A(y)$에 함께 드는 지수 $a$가 있으면, $x$와 $y$를 잇는 선분 위에서 $F$는 어떤 함수입니까?]
아핀 함수입니다. 선분 위의 점 $z = (1 - t)x + ty$에서 $F(z) \le c_a + \langle a, z \rangle$입니다. $F$는 오목하므로 $F(z) \ge (1 - t)F(x) + tF(y)$이고, $a$가 두 끝에서 최솟값을 주므로 오른쪽은 $c_a + \langle a, z \rangle$와 같습니다. 따라서 선분 위에서 $F(z) = c_a + \langle a, z \rangle$입니다.
:::

:::check[모든 계수에 같은 실수 $t$를 더하면 $A(x)$는 어떻게 바뀝니까? 모든 지수에 같은 $u \in \mathbb{Z}^n$을 더하면 어떻습니까?]
앞의 경우 모든 항이 똑같이 $t$만큼 커지므로 $A(x)$는 그대로입니다. 뒤의 경우 모든 항에 $\langle u, x \rangle$가 더해지므로 최솟값을 주는 항은 같고, $A(x)$의 원소마다 $u$가 더해집니다.
:::
