---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[같은 식을 두 차례로 나누기]
$P = \mathbb{Q}[X, Y]$에서 사전식 순서를 쓴다. $g_1 = X^2Y - 1$, $g_2 = XY^2 - X$, $f = X^2Y^2 + XY^2$이라 하자.

1. $f$를 $(g_1, g_2)$로 나눈 몫과 나머지를 구하라.
2. $f$를 $(g_2, g_1)$로 나눈 몫과 나머지를 구하라.
3. $I = g_1P + g_2P$라 하자. 1과 2의 두 나머지의 차를 보고, $(g_1, g_2)$와 $(g_2, g_1)$이 모두 $I$의 그뢰브너 기저가 아님을 보여라.
:::

:::solution
선두 지수는 $\operatorname{lead}(g_1) = (2, 1)$, $\operatorname{lead}(g_2) = (1, 2)$이고 선두계수는 모두 $1$이다. [[multivariate-division-by-hand|여러 다항식으로 나누는 계산법]]의 절차를 쓴다.

**1.** 시작은 $h = X^2Y^2 + XY^2$이다.

- $\delta = (2, 2)$: 두 선두 지수가 모두 $\delta$ 이하이므로 앞의 $g_1$을 쓴다. $t = Y$이고 $h$는 $XY^2 + Y$가 된다.
- $\delta = (1, 2)$: $g_2$를 $t = 1$로 쓴다. $h$는 $X + Y$가 된다.
- $X$와 $Y$는 차례로 나머지로 옮긴다.

$g_1$에 대한 몫은 $Y$, $g_2$에 대한 몫은 $1$, 나머지는 $X + Y$이다.

**2.** 같은 $h$에서 시작하지만 이번에는 $g_2$가 앞에 있다.

- $\delta = (2, 2)$: $g_2$를 $t = X$로 쓴다. $h$는 $X^2 + XY^2$이 된다.
- $\delta = (2, 0)$: 어느 선두 지수도 $\delta$ 이하가 아니므로 $X^2$을 나머지로 옮긴다. $h$는 $XY^2$이 된다.
- $\delta = (1, 2)$: $g_2$를 $t = 1$로 쓴다. $h$는 $X$가 되고, $X$를 나머지로 옮긴다.

$g_2$에 대한 몫은 $X + 1$, $g_1$에 대한 몫은 $0$, 나머지는 $X^2 + X$이다.

**3.** $f$에서 나머지를 뺀 것은 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 (5)의 (ii)에 의해 두 경우 모두 $I$에 속한다. 그러므로 두 나머지의 차
$$
(X^2 + X) - (X + Y) = X^2 - Y
$$
도 $I$에 속한다. 실제로 $X^2 - Y = Yg_1 - Xg_2$이다. 이 원소의 선두 지수 $(2, 0)$은 $(2, 1)$ 이상도 $(1, 2)$ 이상도 아니다. [[groebner-basis|그뢰브너 기저]]의 정의의 둘째 조건이 깨지므로, 어느 차례로 늘어놓아도 그뢰브너 기저가 아니다.
:::

:::exercise[단항식만으로 된 축소 그뢰브너 기저]
$n \ge 0$이 정수이고 $F$가 체, $P = F[X_1, \dots, X_n]$이라 하자.

1. $U \subseteq \mathbb{Z}_{\ge 0}^n$이 위로 닫혀 있으면, 어떤 단항식 순서를 정해도 $M_U$의 축소 그뢰브너 기저가 $\{X^\mu : \mu \in \operatorname{Min}(U)\}$임을 보여라.
2. $P$의 아이디얼 $I$의 축소 그뢰브너 기저가 어떤 단항식 순서에서 단항식으로만 이루어져 있으면 $I$가 단항식 아이디얼임을 보여라.
3. $P = F[X, Y]$이고 $I = (X + 1)P$일 때, 모든 단항식 순서에서 $I$의 축소 그뢰브너 기저가 같지만 $I$는 단항식 아이디얼이 아님을 보여라.
:::

:::solution
**1.** 먼저 $\operatorname{Lead}(M_U) = U$이다. $f \in M_U$, $f \ne 0$이면 $\operatorname{lead}(f) \in \operatorname{supp} f \subseteq U$이다. 거꾸로 $\alpha \in U$이면 $X^\alpha \in M_U$이고 그 선두 지수가 $\alpha$이다.

$\mu \in \operatorname{Min}(U)$이면 $X^\mu \in M_U$이므로 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 (4)에 의해 $\operatorname{nf}_{M_U}(X^\mu) = 0$이고 $X^\mu - \operatorname{nf}_{M_U}(X^\mu) = X^\mu$이다. [[reduced-groebner-basis|축소 그뢰브너 기저의 존재와 유일성]]의 (1)과 (2)에 의해 축소 그뢰브너 기저는 이런 원소 전체의 집합이다. $U = \emptyset$이면 공집합이다.

**2.** 기저를 $\{X^{\mu^{(1)}}, \dots, X^{\mu^{(s)}}\}$이라 하자. [[groebner-basis|그뢰브너 기저]]의 (1)에 의해 $I = X^{\mu^{(1)}}P + \cdots + X^{\mu^{(s)}}P$이다. [[upward-closed-sets-of-exponents|위로 닫힌 지수 집합과 단항식 아이디얼]]의 (5)에 의해 $I = M_U$이고, 여기서 $U = \{\mu^{(1)}, \dots, \mu^{(s)}\}^{\uparrow}$이다.

**3.** 어떤 단항식 순서에서나 $(0, 0) \prec (1, 0)$이므로 $\operatorname{lead}(X + 1) = (1, 0)$이고 선두계수는 $1$이다. 축소 그뢰브너 기저의 존재와 유일성의 (5)에 의해 축소 그뢰브너 기저는 늘 $\{X + 1\}$이다.

$I$가 단항식 아이디얼이라면 위로 닫힌 지수 집합과 단항식 아이디얼의 (6)의 (ii)에 의해 $X + 1$의 받침에 있는 $(0, 0)$에 대하여 $X^{(0, 0)} = 1 \in I$여야 한다. 그런데 아이디얼에 대한 표준꼴의 (1)의 (iii)에 의해 $\operatorname{Lead}(I) = \{\beta : (1, 0) \le \beta\}$이고 $(0, 0)$은 여기에 없으므로 $1 \notin I$이다.
:::

:::exercise[한 부정원을 다른 부정원으로 나타낸 아이디얼]
$F$가 체이고 $P = F[X, Y]$에서 사전식 순서를 쓴다. $p, q \in P$에는 $Y$만 나타나고, 곧 두 다항식의 받침의 모든 원소는 첫째 성분이 $0$이고, $q \ne 0$이며 $e = \deg_2 q$라 하자. $I = (X - p)P + qP$로 둔다.

1. $(X - p, q)$가 $I$의 그뢰브너 기저임을, 원소 $f \in I$, $f \ne 0$의 선두 지수를 살펴 직접 보여라.
2. $\dim_F P/I = e$임을 보이고 $e \ge 1$일 때 $P/I$의 기저를 하나 써라.
3. $F = \mathbb{Q}$, $p = Y^2 - 1$, $q = Y^3 - 2$일 때 $\operatorname{nf}_I(X^2)$을 구하고, 몫환 $P/I$에서 $(X + 1) + I$의 역원을 구하라.
:::

:::solution
**1.** 사전식 순서에서 첫째 성분이 $0$인 지수는 모두 $(1, 0)$보다 작고, 첫째 성분이 $0$인 지수끼리는 둘째 성분으로 비교된다. 그래서 $\operatorname{lead}(X - p) = (1, 0)$, $\operatorname{lead}(q) = (0, e)$이다. 두 다항식은 $I$에 속하고 $0$이 아니다.

$f \in I$, $f \ne 0$이고 $\operatorname{lead}(f) = (a, b)$라 하자. $a \ge 1$이면 $(1, 0) \le (a, b)$이다. $a = 0$이라 하자. [[standard-monomial-orders|사전식 순서와 차수 순서]]의 (1)에 의해 $\operatorname{supp} f$의 모든 원소의 첫째 성분이 $0$이므로 $f$에는 $Y$만 나타난다. $f = (X - p)u + qv$로 쓰고, $X$에 $p$를, $Y$에 $Y$를 대입하는 환 준동형 $\psi : P \to P$([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i))를 쓴다. $\psi$는 $Y$만 나타나는 다항식을 그대로 두므로 $\psi(p) = p$, $\psi(q) = q$, $\psi(f) = f$이고
$$
f = (p - p)\psi(u) + q\,\psi(v) = q\,\psi(v)
$$
이다. $f \ne 0$이므로 $\psi(v) \ne 0$이고, [[leading-exponent|선두 지수와 선두계수]]의 (3)의 (ii)에 의해 $\operatorname{lead}(f) = (0, e) + \operatorname{lead}(\psi(v)) \ge (0, e)$이다.

**2.** [[standard-monomials|표준 단항식과 몫환의 기저]]의 (5)에 의해 표준 단항식의 지수는 $(1, 0)$ 이상도 $(0, e)$ 이상도 아닌 것, 곧 $0 \le j < e$인 $(0, j)$이다. 모두 $e$개이므로 같은 항목의 (3)에 의해 $\dim_F P/I = e$이고, $e \ge 1$이면 $1 + I, Y + I, \dots, Y^{e-1} + I$가 기저이다. $e = 0$이면 $q$는 $0$이 아닌 상수여서 $I = P$이다.

**3.** 1에 의해 [[groebner-basis|그뢰브너 기저]]의 (2)의 (iv)를 쓸 수 있으므로 표준꼴은 $(X - Y^2 + 1, Y^3 - 2)$로 나눈 나머지이다. $I$에 속하는 다항식의 차이를 $\equiv$로 쓰면 $X \equiv Y^2 - 1$, $Y^3 \equiv 2$이다.
$$
\begin{aligned}
X^2 &\equiv (Y^2 - 1)^2 \\
&= Y^4 - 2Y^2 + 1 \\
&\equiv -2Y^2 + 2Y + 1
\end{aligned}
$$
마지막 다항식의 받침은 표준 단항식의 지수로만 이루어지므로 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 (2)에 의해 $\operatorname{nf}_I(X^2) = -2Y^2 + 2Y + 1$이다.

또 $X + 1 \equiv Y^2$이고 $Y^2 \cdot Y = Y^3 \equiv 2$이므로 $(X + 1) \cdot \tfrac{1}{2}Y \equiv 1$이다. 역원은 $\tfrac{1}{2}Y + I$이다. 식으로 확인하면
$$
\begin{aligned}
&\tfrac{1}{2}Y(X + 1) - 1 \\
&\quad = \tfrac{1}{2}Y(X - Y^2 + 1) \\
&\qquad + \tfrac{1}{2}(Y^3 - 2) \in I
\end{aligned}
$$
이다.
:::

:::exercise[교집합과 합의 선두 지수]
$n \ge 0$이 정수이고 $F$가 체, $P = F[X_1, \dots, X_n]$이며 단항식 순서를 하나 정해 두었다. $I$, $J$는 $P$의 아이디얼이다.

1. $\alpha \in \operatorname{Lead}(I)$이고 $\beta \in \operatorname{Lead}(J)$이면 $\alpha + \beta \in \operatorname{Lead}(I \cap J)$임을 보여라. 이것으로 $I \ne \{0\}$, $J \ne \{0\}$이면 $I \cap J \ne \{0\}$임을 보여라.
2. $\operatorname{Lead}(I \cap J) \subseteq \operatorname{Lead}(I) \cap \operatorname{Lead}(J)$이고 $\operatorname{Lead}(I) \cup \operatorname{Lead}(J) \subseteq \operatorname{Lead}(I + J)$임을 보여라.
3. $P = F[X, Y]$, 사전식 순서, $I = XP$, $J = (X + Y)P$에서 2의 두 포함이 모두 등호가 아님을 보여라.
:::

:::solution
**1.** $\alpha = \operatorname{lead}(f)$, $\beta = \operatorname{lead}(g)$인 $f \in I$, $g \in J$를 잡는다. $fg$는 $I$와 $J$에 모두 속한다. $F$는 체이므로 [[leading-exponent|선두 지수와 선두계수]]의 (3)의 (ii)에 의해 $fg \ne 0$이고 $\operatorname{lead}(fg) = \alpha + \beta$이다. 따라서 $\alpha + \beta \in \operatorname{Lead}(I \cap J)$이다. $I$와 $J$가 $\{0\}$이 아니면 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 (1)의 (ii)에 의해 $\operatorname{Lead}(I)$와 $\operatorname{Lead}(J)$에 원소가 있고, 방금 본 것에 의해 $\operatorname{Lead}(I \cap J) \ne \emptyset$이므로 $I \cap J \ne \{0\}$이다.

**2.** $I \cap J$는 $I$와 $J$에 포함되고, $I$와 $J$는 $I + J$에 포함된다. 아이디얼에 대한 표준꼴의 (1)의 (i)에 의해 아이디얼이 커지면 선두 지수의 집합도 커지므로(같을 수도 있다) 두 포함이 나온다.

**3.** 아이디얼에 대한 표준꼴의 (1)의 (iii)에 의해 $\operatorname{Lead}(I) = \operatorname{Lead}(J) = \{\beta : \beta_1 \ge 1\}$이다. 두 집합의 교집합도 합집합도 이 집합이다.

*교집합.* $f \in I \cap J$이고 $f = (X + Y)v$라 하자. $X \mid f$이므로 $X$에 $0$을, $Y$에 $Y$를 대입하면 $0 = Y\,v(0, Y)$이다. $P$는 정역이므로 $v(0, Y) = 0$이다. $v(0, Y)$는 $v$에서 $X$가 나타나지 않는 항만 남긴 다항식이므로 $v$의 모든 항에 $X$가 나타나고, $X \mid v$이다. 그래서 $f \in X(X + Y)P$이다. 거꾸로 $X(X + Y)P \subseteq I \cap J$이므로 $I \cap J = X(X + Y)P$이고 $\operatorname{Lead}(I \cap J) = \{\beta : \beta_1 \ge 2\}$이다. $(1, 0)$은 $\operatorname{Lead}(I) \cap \operatorname{Lead}(J)$에 속하지만 여기에는 속하지 않는다.

*합.* $Y = (X + Y) - X \in I + J$이므로 $(0, 1) \in \operatorname{Lead}(I + J)$이다. $(0, 1)$은 $\operatorname{Lead}(I) \cup \operatorname{Lead}(J)$에 속하지 않는다.
:::

:::exercise[동차다항식으로 생성한 아이디얼의 기저]
$n \ge 0$이 정수이고 $F$가 체, $P = F[X_1, \dots, X_n]$이며 단항식 순서를 하나 정해 두었다. $I$는 $P$의 아이디얼이다.

1. $I$가 유한 개의 동차다항식으로 생성되면, 모든 $f \in I$와 모든 정수 $d \ge 0$에서 $f_{(d)} \in I$임을 보여라.
2. 모든 $f \in I$와 $d \ge 0$에서 $f_{(d)} \in I$라 하자. $f \in P$가 $d$차 동차다항식이면 $\operatorname{nf}_I(f)$도 $d$차 동차다항식임을 보여라.
3. $I$가 유한 개의 동차다항식으로 생성되는 것은 정확히 $I$의 축소 그뢰브너 기저의 모든 원소가 동차다항식일 때임을 보여라.
:::

:::solution
**1.** $I = g_1P + \cdots + g_sP$이고 $g_i$가 $d_i$차 동차다항식이라 하자. $f = \sum_{i=1}^{s} g_iu_i$이면 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)에 의해
$$
f_{(d)} = \sum_{i=1}^{s} (g_iu_i)_{(d)}
$$
이다. $d_i$와 다른 $e$에서 $(g_i)_{(e)} = 0$이므로, 같은 (2)에 의해 $(g_iu_i)_{(d)}$는 $d \ge d_i$이면 $g_i\,(u_i)_{(d - d_i)}$이고 $d < d_i$이면 $0$이다. 어느 쪽이나 $I$에 속한다.

**2.** $r = \operatorname{nf}_I(f)$라 하면 $f - r \in I$이고 $\operatorname{supp} r \cap \operatorname{Lead}(I) = \emptyset$이다. 가정에 의해
$$
(f - r)_{(d)} = f - r_{(d)} \in I
$$
이고, $\operatorname{supp} r_{(d)} \subseteq \operatorname{supp} r$이므로 $\operatorname{supp} r_{(d)}$도 $\operatorname{Lead}(I)$와 만나지 않는다. 이런 다항식은 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 (2)에 의해 하나뿐이므로 $r = r_{(d)}$이다.

**3.** 축소 그뢰브너 기저는 유한집합이고 [[groebner-basis|그뢰브너 기저]]의 (1)에 의해 $I$를 생성하므로, 그 원소가 모두 동차이면 $I$는 유한 개의 동차다항식으로 생성된다.

거꾸로 $I$가 유한 개의 동차다항식으로 생성된다고 하자. [[reduced-groebner-basis|축소 그뢰브너 기저의 존재와 유일성]]의 (2)에 의해 축소 그뢰브너 기저의 원소는 $X^\mu - \operatorname{nf}_I(X^\mu)$ 꼴이다. $X^\mu$는 $|\mu|$차 동차다항식이므로 1과 2에 의해 $\operatorname{nf}_I(X^\mu)$도 $|\mu|$차 동차다항식($0$일 수도 있다)이고, 두 다항식의 차도 그렇다. $I = \{0\}$이면 기저는 공집합이고 $\{0\}$은 빈 열로 생성된다.
:::

:::exercise[몫환이 2차원인 아이디얼]
$F$가 체이고 $P = F[X, Y]$에서 사전식 순서를 쓴다.

1. $P$의 아이디얼 $I$가 $\dim_F P/I = 2$를 만족하면, $I$의 축소 그뢰브너 기저가 어떤 $a, b, c, d \in F$에 대하여
   $$
   \begin{aligned}
   &\{X - aY - b,\ Y^2 - cY - d\} \\
   &\text{이거나 } \{X^2 - aX - b,\ Y - c\}
   \end{aligned}
   $$
   꼴임을 보여라.
2. 거꾸로 두 꼴의 집합은 모두, 그것이 생성한 아이디얼의 축소 그뢰브너 기저이고 그 몫환이 $2$차원임을 보여라. 첫째 꼴에는 앞의 문제 '한 부정원을 다른 부정원으로 나타낸 아이디얼'의 1을 써도 된다.
3. $F = \mathbb{Q}$이고 $I$가 $f(1, 2) = f(3, 2) = 0$인 $f \in P$ 전체의 집합일 때 $I$의 축소 그뢰브너 기저를 구하라.
:::

:::solution
**1.** $\operatorname{Lead}(I)$에 속하지 않는 지수 전체의 집합을 $E$라 하면 [[standard-monomials|표준 단항식과 몫환의 기저]]의 (3)에 의해 $|E| = 2$이다. $\operatorname{Lead}(I)$가 위로 닫혀 있으므로, $\alpha \in E$이고 $\beta \le \alpha$이면 $\beta \in E$이다. 따라서 $(0, 0) \in E$이다. $E$의 다른 원소를 $\alpha$라 하자. $|\alpha| \ge 2$라면 $\alpha$에서 단위 지수 하나를 뺀 지수도 $E$에 속하는데, 이것은 $(0, 0)$도 $\alpha$도 아니므로 $|E| = 2$에 어긋난다. 그러므로 $\alpha$는 $(0, 1)$이거나 $(1, 0)$이다.

$E = \{(0, 0), (0, 1)\}$이면 $\operatorname{Min}(\operatorname{Lead}(I)) = \{(1, 0), (0, 2)\}$이다. [[reduced-groebner-basis|축소 그뢰브너 기저의 존재와 유일성]]의 (2)에 의해 축소 그뢰브너 기저는 $X - \operatorname{nf}_I(X)$와 $Y^2 - \operatorname{nf}_I(Y^2)$으로 이루어진다. 표준꼴의 받침은 $E$에 포함되므로 $\operatorname{nf}_I(X) = aY + b$, $\operatorname{nf}_I(Y^2) = cY + d$ 꼴이다.

$E = \{(0, 0), (1, 0)\}$이면 $\operatorname{Min}(\operatorname{Lead}(I)) = \{(2, 0), (0, 1)\}$이고 $\operatorname{nf}_I(X^2) = aX + b$ 꼴이다. $\operatorname{nf}_I(Y)$의 받침도 $E$에 포함되지만, [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 (2)에 의해 그 선두 지수는 $(0, 1)$ 이하이고 사전식 순서에서 $(0, 1) \prec (1, 0)$이므로 $X$는 나타날 수 없다. 곧 $\operatorname{nf}_I(Y) = c$이다.

**2.** *첫째 꼴.* $p = aY + b$, $q = Y^2 - cY - d$로 두면 앞의 문제의 1에 의해 그뢰브너 기저이고, 2에 의해 몫환은 $2$차원이다. 선두계수는 모두 $1$이다. $X - aY - b$의 받침의 원소 가운데 $(0, 2)$ 이상인 것이 없고 $Y^2 - cY - d$의 받침의 원소 가운데 $(1, 0)$ 이상인 것이 없으므로 축소 그뢰브너 기저이다.

*둘째 꼴.* $g = X^2 - aX - b$, $I = gP + (Y - c)P$라 하자. 선두 지수는 $(2, 0)$과 $(0, 1)$이다. 먼저 $I$에 속하는 $uX + v$($u, v \in F$)는 $0$뿐임을 보인다. $uX + v = gf_1 + (Y - c)f_2$라 하고 $X$에 $X$를, $Y$에 상수 $c$를 대입하면 $uX + v = g\,f_1(X, c)$이다. 왼쪽이 $0$이 아니면 $f_1(X, c) \ne 0$이고 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)에 의해 오른쪽의 $X$에 대한 차수가 $2$ 이상인데, 왼쪽의 차수는 $1$ 이하이므로 모순이다.

$G = (g, Y - c)$라 하고 $f \in I$라 하자. $r = \operatorname{rem}_G(f)$는 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 (5)의 (ii)에 의해 $I$에 속한다. $r$의 받침의 원소는 $(2, 0)$ 이상도 $(0, 1)$ 이상도 아니므로 $(0, 0)$과 $(1, 0)$뿐이다. 곧 $r$은 $uX + v$ 꼴이고 방금 본 것에 의해 $r = 0$이다. [[groebner-basis|그뢰브너 기저]]의 (2)의 (iii)에 의해 $G$는 $I$의 그뢰브너 기저이다. 두 선두계수가 $1$이고 $g$의 받침에 $(0, 1)$ 이상인 것이, $Y - c$의 받침에 $(2, 0)$ 이상인 것이 없으므로 축소 그뢰브너 기저이다. 표준 단항식은 $1$과 $X$이므로 몫환은 $2$차원이다.

**3.** $g = (X - 1)(X - 3) = X^2 - 4X + 3$과 $Y - 2$는 두 점에서 값이 $0$이므로 $J = gP + (Y - 2)P \subseteq I$이다. 2에 의해 $G = (g, Y - 2)$는 $J$의 축소 그뢰브너 기저이다. $f \in I$이면 $\operatorname{rem}_G(f) = uX + v$ 꼴이고, $f - \operatorname{rem}_G(f) \in J \subseteq I$이므로 $uX + v \in I$이다. 두 점에서의 값으로 $u + v = 0$, $3u + v = 0$이고 $u = v = 0$이다. 그러므로 $f \in J$이고 $I = J$이다. 답은 $\{X^2 - 4X + 3,\ Y - 2\}$이다.
:::
