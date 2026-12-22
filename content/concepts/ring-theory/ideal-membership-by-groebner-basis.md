---
title: 아이디얼의 소속과 같음을 판정하기
title_en: Deciding Ideal Membership and Equality
aliases: [아이디얼 소속 문제, ideal membership problem, 아이디얼의 비교, 그뢰브너 기저로 하는 판정]
kind: method
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 다항식이 유한 개의 다항식으로 생성한 아이디얼에 속하는지, 두 아이디얼이 포함되거나 같은지, 아이디얼이 다항식환 전체인지를 그뢰브너 기저로 나눈 나머지와 축소 그뢰브너 기저로 판정한다. 속할 때 처음 생성원의 배수의 합으로 쓰는 식을 구하는 방법도 적는다.
requires: [field, ideal, ideal-generated-by-finitely-many-elements, polynomial-ring-in-several-variables, substitution-in-several-variables, monomial-order, standard-monomial-orders, multivariate-division, groebner-basis, reduced-groebner-basis, s-polynomial, buchberger-algorithm]
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.3 Application of Gröbner basis, Ideal membership and fraction reduction (p.34); 2.4 Elementary computational algebraic geometry methods, Buchberger's Algorithm, Proposition 2.20 (p.31), Example 2.21 (pp.32–33); 2.4.2 Gröbner basis, One-variable case, Example 2.12 의 둘째 점 (p.26); 2.4.1 Basic facts of algebraic geometry in affine space I, Example 2.7 (pp.23–24); 2.6 Exercises, Exercise 2.3, Exercise 2.6 (p.49)"
    checked: original
    note: "출처는 그뢰브너 기저로 나눈 나머지가 0 인 것과 아이디얼에 속하는 것이 같다고 적고, 두 다항식의 차를 나누어 몫환에서 같은지를 알아낸다. Proposition 2.20 은 축소 그뢰브너 기저가 생성원을 어떻게 잡았는지와 무관하다는 것이고 (3)의 바탕이다. Example 2.21 은 알고리즘의 도중 관계를 모두 적어 새 기저를 처음 두 다항식의 배수의 합으로 쓴다. (5)가 같은 방법이다. 34쪽은 이런 관계를 계산에서 적어 두고 분수식을 줄이는 데 쓰며, Exercise 2.6 은 그뢰브너 기저와 함께 그 관계를 구하게 한다. Example 2.12 의 둘째 점은 그뢰브너 기저가 아닌 열로 나눈 나머지로는 소속을 알 수 없다는 예이고, 예시 '두 다항식의 소속 판정'의 끝 문단과 같은 내용이다. Example 2.7 의 (2.73)과 Exercise 2.3 은 공통 영점이 없는 다항식들의 배수의 합으로 1 을 쓰는 것으로, 예시 '공통 영점이 없다는 증명서'와 같은 종류이다."
  - ref: guo-et-al-groebner-lean
    loc: "3.3 Gröbner Basis, Theorem 3 (p.7), Proposition 6 (p.8)"
    checked: original
    note: "출처는 나머지가 0 인 것과 아이디얼에 속하는 것의 동치를 진술하고, 이것이 소속을 판정하는 기준이 된다고 적는다. Proposition 6 은 거꾸로 아이디얼의 모든 원소의 나머지가 0 인 것으로 그뢰브너 기저를 특징짓는다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.2 The case of arbitrary ideals, Example 6.3.15 (pp.503–504)"
    checked: original
    note: "출처는 부정원이 셋인 아이디얼의 그뢰브너 기저를 구해 z⁴ 은 속하고 z³ 은 속하지 않는다는 것을 읽어 낸다. 예시 '두 다항식의 소속 판정'이 같은 종류의 계산이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 두고, $\operatorname{rem}_G$([[multivariate-division|여러 다항식으로 나누는 나눗셈]]), [[groebner-basis|그뢰브너 기저]], [[reduced-groebner-basis|축소 그뢰브너 기저]]는 모두 이 순서에 관한 것으로 한다. 아래의 판정에서 답은 어떤 단항식 순서를 정했는지와 관계가 없다.

$s, t \ge 0$은 정수이고 $f_1, \dots, f_s, h_1, \dots, h_t \in P$이며
$$
\begin{aligned}
&I = f_1P + \cdots + f_sP, \\
&J = h_1P + \cdots + h_tP
\end{aligned}
$$
라 하자. [[buchberger-algorithm|부흐베르거 알고리즘]]으로 $I$의 그뢰브너 기저 $G$와 $J$의 그뢰브너 기저 $H$를 구한다. 다음 물음에 유한 번의 계산으로 답할 수 있다.

1. (소속) $f \in P$가 $I$에 속하는 것은 정확히 $\operatorname{rem}_G(f) = 0$일 때이다. $f, f' \in P$에 대하여 $f - f' \in I$인 것은 정확히 $\operatorname{rem}_G(f) = \operatorname{rem}_G(f')$일 때이다.
2. (포함) $J \subseteq I$인 것은 정확히 모든 $m \in \{1, \dots, t\}$에서 $\operatorname{rem}_G(h_m) = 0$일 때이다.
3. (같음) 다음 세 조건은 서로 동치이다.
   - (i) $I = J$이다.
   - (ii) 모든 $m \in \{1, \dots, t\}$에서 $\operatorname{rem}_G(h_m) = 0$이고 모든 $m \in \{1, \dots, s\}$에서 $\operatorname{rem}_H(f_m) = 0$이다.
   - (iii) $I$와 $J$의 축소 그뢰브너 기저가 집합으로 같다.
4. (전체인지) 다음 네 조건은 서로 동치이다.
   - (i) $1 \in I$이다.
   - (ii) $I = P$이다.
   - (iii) $G$에 $0$이 아닌 상수 다항식이 있다.
   - (iv) $I$의 축소 그뢰브너 기저가 $\{1\}$이다.
5. (배수의 합으로 쓰기) 알고리즘의 열의 항마다 그것을 $a_1 f_1 + \cdots + a_s f_s$ 꼴로 쓰는 $a_1, \dots, a_s \in P$를 함께 적어 둔다. 처음 열의 항 $f_m$에는 $f_m = 1 \cdot f_m$을 적는다. $r = \operatorname{rem}_{(g_1, \dots, g_l)}(\operatorname{Spol}(g_i, g_j))$를 덧붙일 때는 나눗셈의 몫 $q_1, \dots, q_l$로 쓴 식
   $$
   \begin{aligned}
   r = {}&\operatorname{Spol}(g_i, g_j) \\
   &- (q_1 g_1 + \cdots + q_l g_l)
   \end{aligned}
   $$
   의 $g_1, \dots, g_l$에 이미 적어 둔 식을 넣는다. $G$를 구한 뒤 $f \in I$이면, $f$를 $G$로 나눈 몫으로 쓴 식에 같은 식들을 넣어 $f = b_1 f_1 + \cdots + b_s f_s$인 $b_1, \dots, b_s \in P$를 얻는다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$; the remainder $\operatorname{rem}_G$, Gröbner bases and reduced Gröbner bases are all taken with respect to this order. The answers to the questions below do not depend on which monomial order was fixed.

Let $s, t \ge 0$ be integers, $f_1, \dots, f_s, h_1, \dots, h_t \in P$ and
$$
\begin{aligned}
&I = f_1P + \cdots + f_sP, \\
&J = h_1P + \cdots + h_tP.
\end{aligned}
$$
Use Buchberger's algorithm to find a Gröbner basis $G$ of $I$ and a Gröbner basis $H$ of $J$. The following questions can be answered by finitely many computations.

1. (Membership) An element $f \in P$ belongs to $I$ if and only if $\operatorname{rem}_G(f) = 0$. For $f, f' \in P$, $f - f' \in I$ if and only if $\operatorname{rem}_G(f) = \operatorname{rem}_G(f')$.
2. (Inclusion) $J \subseteq I$ if and only if $\operatorname{rem}_G(h_m) = 0$ for every $m \in \{1, \dots, t\}$.
3. (Equality) The following three conditions are equivalent.
   - (i) $I = J$.
   - (ii) $\operatorname{rem}_G(h_m) = 0$ for every $m \in \{1, \dots, t\}$ and $\operatorname{rem}_H(f_m) = 0$ for every $m \in \{1, \dots, s\}$.
   - (iii) The reduced Gröbner bases of $I$ and $J$ are equal as sets.
4. (Being the whole ring) The following four conditions are equivalent.
   - (i) $1 \in I$.
   - (ii) $I = P$.
   - (iii) A nonzero constant polynomial occurs in $G$.
   - (iv) The reduced Gröbner basis of $I$ is $\{1\}$.
5. (Writing an element as a sum of multiples) For each term of the sequence in the algorithm, also record $a_1, \dots, a_s \in P$ expressing it as $a_1 f_1 + \cdots + a_s f_s$. For a term $f_m$ of the initial sequence record $f_m = 1 \cdot f_m$. When $r = \operatorname{rem}_{(g_1, \dots, g_l)}(\operatorname{Spol}(g_i, g_j))$ is appended, take the equation
   $$
   \begin{aligned}
   r = {}&\operatorname{Spol}(g_i, g_j) \\
   &- (q_1 g_1 + \cdots + q_l g_l)
   \end{aligned}
   $$
   with the quotients $q_1, \dots, q_l$ of the division, and substitute the expressions already recorded for $g_1, \dots, g_l$. Once $G$ has been found and $f \in I$, substituting the same expressions into the equation that writes $f$ with its quotients on division by $G$ gives $b_1, \dots, b_s \in P$ with $f = b_1 f_1 + \cdots + b_s f_s$.
:::

## 직관

아이디얼 $I = f_1P + \cdots + f_sP$에 $f$가 속하는지를 정의대로 확인하려면 $f = a_1f_1 + \cdots + a_sf_s$인 $a_1, \dots, a_s$를 찾아야 합니다. 찾으면 속한다는 것을 알지만, 못 찾았을 때 없어서 못 찾은 것인지 아직 덜 찾은 것인지 알 수 없습니다. 얼마나 큰 차수의 $a_m$까지 찾아보면 되는지도 정의에는 나와 있지 않습니다.

그뢰브너 기저를 구해 두면 이 물음은 나눗셈 한 번이 됩니다. 나머지가 $0$이면 속하고, $0$이 아니면 속하지 않습니다. 속하지 않는다는 것까지 계산으로 확인된다는 점이 중요합니다.

두 아이디얼을 비교하는 데에는 두 길이 있습니다. 서로의 생성원을 상대방의 그뢰브너 기저로 나누어 보는 길은 한쪽만 포함되는지도 알려 줍니다. 축소 그뢰브너 기저를 견주는 길은 아이디얼마다 이름표를 하나 붙여 두는 것과 같아서, 비교할 아이디얼이 여럿일 때 편합니다. 이름표는 순서를 정한 뒤에 하나로 정해지므로 같은 순서로 구한 것끼리 견주어야 합니다.

## 왜 올바른가

1은 [[groebner-basis|그뢰브너 기저]]의 (3)입니다. $f \in I$인지는 순서와 관계없는 물음이므로 어떤 순서로 계산해도 답이 같습니다.

2에서 $J \subseteq I$인 것은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 정확히 모든 $h_m$이 $I$에 속할 때입니다. 여기에 1을 씁니다. $t = 0$이면 $J = \{0\}$이고 확인할 것이 없습니다.

3의 (i)과 (ii)의 동치는 2를 두 방향으로 쓴 것이고, (i)과 (iii)의 동치는 [[reduced-groebner-basis|축소 그뢰브너 기저]]의 (3)입니다.

4에서 (i)과 (ii)가 같은 것은 [[ideal|아이디얼]]이 $1$을 품으면 모든 $f = f \cdot 1$을 품기 때문입니다. (ii)와 (iii)의 동치는 그뢰브너 기저의 (6)의 (ii)입니다. (ii)이면 축소 그뢰브너 기저의 (5)에 의해 (iv)이고, (iv)이면 $1$은 축소 그뢰브너 기저의 원소이므로 $1 \in I$입니다.

5의 식들은 모두 다항식환에서 성립하는 등식입니다. [[s-polynomial|S-다항식]]의 정의에 의해 $\operatorname{Spol}(g_i, g_j)$는 $g_i$와 $g_j$의 배수의 합이므로 적어 둔 식을 넣으면 $f_1, \dots, f_s$의 배수의 합이 됩니다. $r$에 상수를 곱해 덧붙였다면 식에도 그 상수를 곱합니다. 덧붙이는 일은 유한 번이므로 $G$의 모든 항에 식이 하나씩 적힙니다. $f \in I$이면 $\operatorname{rem}_G(f) = 0$이므로 $f$는 몫과 $G$의 항들의 곱의 합입니다. 처음 열에서 빠진 $f_m = 0$에는 계수 $0$을 적으면 됩니다.

## 예시와 반례

:::example[두 다항식의 소속 판정]
$P = \mathbb{Q}[X, Y]$에 [[standard-monomial-orders|차수 사전식 순서]]를 주고 $I = (X^2 - Y)P + (XY - X)P$라 합시다. [[buchberger-algorithm|부흐베르거 알고리즘]]의 첫 예에 의해 $G = (X^2 - Y,\ XY - X,\ Y^2 - Y)$가 $I$의 그뢰브너 기저입니다.

- $f = Y^3 - X^2$: $Y^3$을 셋째로 지우면 $-X^2 + Y^2$이고, $-X^2$을 첫째로 지우면 $Y^2 - Y$이며, 셋째로 지우면 $0$입니다. $f \in I$입니다.
- $f = Y^3 - X$: $Y^3$을 셋째로 지우면 $Y^2 - X$, 다시 셋째로 지우면 $-X + Y$입니다. 더 지울 수 없으므로 $f \notin I$입니다.

첫째 $f$를 처음의 두 생성원 $(X^2 - Y,\ XY - X)$만으로 나누면 나머지가 $Y^3 - Y$입니다. $0$이 아니지만 $f$는 $I$에 속합니다. 그뢰브너 기저가 아닌 열로 나눈 나머지로는 속하지 않는다고 말할 수 없습니다.
:::

:::example[공통 영점이 없다는 증명서]
같은 순서에서 $f_1 = X^2 - 1$, $f_2 = XY - 1$, $f_3 = Y^2 - 2$라 하고 $I = f_1P + f_2P + f_3P$라 합시다. 아이디얼에 $1$이 속하는지만 알려면 알고리즘의 차례를 다 따르지 않고 도움이 되는 쌍만 골라 보아도 됩니다. 나온 나머지가 $I$에 속한다는 것은 차례와 관계없기 때문입니다.

- $\operatorname{Spol}(f_1, f_2) = Yf_1 - Xf_2 = X - Y$이고 지울 수 없습니다. $g_4 = X - Y$를 덧붙입니다.
- $\operatorname{Spol}(f_2, g_4) = f_2 - Yg_4 = Y^2 - 1$이고, $f_3$으로 지우면 $1$입니다.

따라서 $1 = f_2 - Yg_4 - f_3$이고, $g_4 = Yf_1 - Xf_2$를 넣으면
$$
\begin{aligned}
1 = {}&-Y^2 f_1 \\
&+ (XY + 1) f_2 - f_3
\end{aligned}
$$
입니다. $I = P$이고 축소 그뢰브너 기저는 $\{1\}$입니다. 이 등식은 전개해서 바로 확인할 수 있습니다. 또 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)에 의해, $X$, $Y$에 어떤 유리수를 넣어도 세 다항식의 값이 모두 $0$이 될 수는 없습니다. 모두 $0$이면 $1 = 0$이 되기 때문입니다.
:::

:::example[비슷하게 생긴 두 아이디얼의 비교]
같은 순서에서 $I = (X^2 - Y)P + (XY - X)P$와 $J = (X^2 - Y^2)P + (XY - X)P$를 견줍니다.

$J$의 생성원을 $I$의 그뢰브너 기저 $G$로 나눕니다. $X^2 - Y^2$은 첫째로 지워 $-Y^2 + Y$가 되고 셋째로 지워 $0$이 됩니다. $XY - X$는 $G$에 있습니다. 그러므로 $J \subseteq I$입니다.

$J$에 알고리즘을 쓰면 $\operatorname{Spol} = Y(X^2 - Y^2) - X(XY - X) = X^2 - Y^3$이고 나머지는 $-Y^3 + Y^2$입니다. $-1$을 곱한 $Y^3 - Y^2$을 덧붙입니다. 쌍 $(1, 3)$은 선두 지수가 서로소이고, 쌍 $(2, 3)$의 S-다항식은 $Y^2(XY - X) - X(Y^3 - Y^2) = 0$입니다. 따라서 $H = (X^2 - Y^2,\ XY - X,\ Y^3 - Y^2)$이고 이것은 이미 축소되어 있습니다. $X^2 - Y$를 $H$로 나누면 $Y^2 - Y \ne 0$이 남으므로 $I \subseteq J$가 아닙니다. $J \subseteq I$이고 $J \ne I$입니다. 두 축소 그뢰브너 기저가 다르다는 것에서도 $J \ne I$를 알 수 있습니다.
:::

:::counterexample[다른 순서로 구한 축소 그뢰브너 기저를 견주는 잘못]
$I = (X^2 + Y^2)P + (XY - 1)P$의 축소 그뢰브너 기저는 사전식 순서에서 $\{X + Y^3,\ Y^4 + 1\}$이고, 차수 사전식 순서에서는 $\{X^2 + Y^2,\ XY - 1,\ Y^3 + X\}$입니다. 두 집합은 다르지만 아이디얼은 같습니다. (3)의 (iii)에서는 한 순서를 정해 두고 $I$와 $J$ 모두를 그 순서로 계산해야 합니다.
:::

## 확인 질문

:::check[$f$의 나머지가 $0$이 아니면, 다른 단항식 순서의 그뢰브너 기저로 나누어 $0$이 나올 수 있는가?]
없습니다. (1)에 의해 나머지가 $0$이 아니면 $f \notin I$이고, $f \notin I$이면 어떤 순서의 그뢰브너 기저로 나누어도 나머지는 $0$이 아닙니다. 나머지 다항식 자체는 순서에 따라 다를 수 있습니다.
:::

:::check[$f, f' \in P$가 $P/I$에서 같은 잉여류를 정하는지는 어떻게 판정하는가?]
$f + I = f' + I$는 $f - f' \in I$라는 뜻이므로 (1)에 의해 $\operatorname{rem}_G(f)$와 $\operatorname{rem}_G(f')$이 같은지 보면 됩니다. $f - f'$을 만들어 한 번 나누어도 되지만, 비교할 다항식이 많으면 하나씩 나머지를 구해 두는 쪽이 편합니다.
:::
