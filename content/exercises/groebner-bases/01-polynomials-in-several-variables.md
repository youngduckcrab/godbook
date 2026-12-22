---
written_by: Claude
status: reviewed
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "Exercise 4.2.1 (p.329) — 문제 '곡선 위에서 0인 다항식'과 같은 발상(부정원 자리에 다항식을 넣어 일차식으로 나누어떨어지는지 판정한다)"
added: 2026-12-22
---

:::exercise[두 지수 벡터의 성분별 최댓값과 최솟값]
$\alpha, \beta \in \mathbb{Z}_{\ge 0}^{n}$에 대하여, $k$번째 성분이 $\alpha_k$와 $\beta_k$ 가운데 크지 않은 쪽인 지수 벡터를 이 문제에서만 $\alpha \wedge \beta$로 쓴다.

1. $n = 3$, $\alpha = (3, 0, 2)$, $\beta = (1, 2, 2)$일 때 $\alpha \vee \beta$, $\alpha \wedge \beta$와 두 벡터의 전체 차수를 구하라.
2. 모든 $\alpha, \beta \in \mathbb{Z}_{\ge 0}^{n}$에서 $|\alpha \vee \beta| + |\alpha \wedge \beta| = |\alpha| + |\beta|$임을 보여라.
3. $R$이 단위원을 갖는 가환환이고 $P = R[X_1, \dots, X_n]$이라 하자. $\delta \in \mathbb{Z}_{\ge 0}^{n}$에 대하여, $X^\delta \mid X^\alpha$이고 $X^\delta \mid X^\beta$인 것은 정확히 $X^\delta \mid X^{\alpha \wedge \beta}$일 때임을 보여라.
:::

:::solution
**1.** $\alpha \vee \beta = (3, 2, 2)$, $\alpha \wedge \beta = (1, 0, 2)$이다. $|\alpha \vee \beta| = 7$, $|\alpha \wedge \beta| = 3$이다. $|\alpha| + |\beta| = 5 + 5 = 10$이어서 2의 등식과 맞는다.

**2.** 두 정수 $a$, $b$ 가운데 작지 않은 쪽과 크지 않은 쪽의 합은 $a + b$이다. 그러므로 모든 $k$에서
$$
\begin{aligned}
&(\alpha \vee \beta)_k + (\alpha \wedge \beta)_k \\
&\quad = \alpha_k + \beta_k
\end{aligned}
$$
이고, $(\alpha \vee \beta) + (\alpha \wedge \beta) = \alpha + \beta$이다. [[exponent-vectors|지수 벡터]]의 (4)의 (ii)를 양변에 쓰면 구하는 등식이다. $n = 0$이면 네 수가 모두 $0$이다.

**3.** [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (7)에 의해 $X^\delta \mid X^\alpha$인 것은 정확히 $\delta \le \alpha$일 때이고, $\beta$와 $\alpha \wedge \beta$에서도 같다. $\delta \le \alpha$이고 $\delta \le \beta$인 것은 모든 $k$에서 $\delta_k \le \alpha_k$이고 $\delta_k \le \beta_k$라는 뜻이다. 이것은 모든 $k$에서 $\delta_k$가 $\alpha_k$와 $\beta_k$ 가운데 크지 않은 쪽 이하라는 것, 곧 $\delta \le \alpha \wedge \beta$와 같은 말이다.
:::

:::exercise[한 다항식의 여러 차수]
$\mathbb{Z}[X, Y]$에서
$$
\begin{aligned}
f = {}&X^2Y^3 - 4Y^3 \\
&+ 3X^3Y + XY - 6X
\end{aligned}
$$
라 하자.

1. $\operatorname{supp} f$, $\operatorname{tdeg} f$와 $0$이 아닌 동차 부분을 모두 구하라.
2. $\deg_1 f$와 $\deg_2 f$를 구하라. $f$는 $X$나 $Y$에 대하여 모닉인가?
3. $\operatorname{sep} f$를 쓰고, 정수 $a$마다 길이 $1$인 열 $(a)$에 대한 $f((a), \cdot) \in \mathbb{Z}[X]$를 구하라. $f((a), \cdot)$의 차수가 $\deg_2 f$보다 작은 정수 $a$를 모두 찾아라.
:::

:::solution
**1.** 받침은 $\{(2, 3), (0, 3), (3, 1), (1, 1), (1, 0)\}$이다. 전체 차수는 차례로 $5, 3, 4, 2, 1$이므로 $\operatorname{tdeg} f = 5$이고, $0$이 아닌 동차 부분은
$$
\begin{aligned}
f_{(5)} &= X^2Y^3, & f_{(4)} &= 3X^3Y, \\
f_{(3)} &= -4Y^3, & f_{(2)} &= XY, \\
f_{(1)} &= -6X
\end{aligned}
$$
이다.

**2.** 받침의 첫째 성분의 최대는 $3$, 둘째 성분의 최대도 $3$이므로 $\deg_1 f = \deg_2 f = 3$이다. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)에 의해, $f$가 $X$에 대하여 모닉이려면 $X^3$의 계수가 $1$이어야 하는데 그 계수는 $0$이다. $Y$에 대하여 모닉이려면 $Y^3$의 계수가 $1$이어야 하는데 그 계수는 $-4$이다. 그러므로 어느 쪽에 대하여도 모닉이 아니다.

**3.** $Y$의 거듭제곱으로 묶으면 부정원 하나 떼어 내기의 (3)에 의해
$$
\begin{aligned}
\operatorname{sep} f = {}&(X_1^2 - 4)X^3 \\
&+ (3X_1^3 + X_1)X - 6X_1
\end{aligned}
$$
이다. 이것은 $\mathbb{Z}[X_1]$ 위의 한 변수 다항식이다. 계수에 $(a)$를 대입하면
$$
\begin{aligned}
f((a), \cdot) = {}&(a^2 - 4)X^3 \\
&+ (3a^3 + a)X - 6a
\end{aligned}
$$
이다. $a^2 - 4 = (a - 2)(a + 2) \ne 0$이면 차수는 $3 = \deg_2 f$이다. $a^2 = 4$인 정수는 $2$와 $-2$이고, 이때 각각 $26X - 12$와 $-26X + 12$가 되어 차수는 $1$이다. 찾는 정수는 $2$와 $-2$이다.
:::

:::exercise[값을 정해 놓고 다항식 찾기]
1. $\deg_1 f \le 1$, $\deg_2 f \le 1$이고
   $$
   \begin{aligned}
   f(0, 0) &= 1, & f(1, 0) &= 3, \\
   f(0, 1) &= -2, & f(1, 1) &= 4
   \end{aligned}
   $$
   인 $f \in \mathbb{Q}[X, Y]$를 모두 구하라.
2. $t \in \mathbb{Z}_3$에 대하여 $[1] - t^2$의 값을 구하라. 이것을 써서, $c = (c_1, c_2) \in \mathbb{Z}_3^2$마다 $c$에서의 값이 $[1]$이고 다른 모든 점에서의 값이 $[0]$인 $e_c \in \mathbb{Z}_3[X, Y]$를 하나 찾아라.
3. 함수 $\varphi : \mathbb{Z}_3^2 \to \mathbb{Z}_3$마다, 모든 점 $c$에서 $f(c) = \varphi(c)$이고, $0$이거나 $\deg_1 f \le 2$, $\deg_2 f \le 2$인 $f \in \mathbb{Z}_3[X, Y]$가 정확히 하나 있음을 보여라.
:::

:::solution
**1.** 차수의 조건에 의해 받침은 $\{0, 1\}^2$의 네 지수에 들어 있으므로 $f = a + bX + cY + dXY$이다. $(0, 0)$, $(1, 0)$, $(0, 1)$에서의 값으로 $a = 1$, $b = 2$, $c = -3$이고, $(1, 1)$에서 $1 + 2 - 3 + d = 4$이므로 $d = 4$이다. 따라서 $f = 1 + 2X - 3Y + 4XY$ 하나뿐이고, 이 다항식은 네 조건을 만족한다. 하나뿐이라는 것은 $A_1 = A_2 = \{0, 1\}$로 둔 [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (2)에서도 나온다.

**2.** $[0]^2 = [0]$이고 $[1]^2 = [1]$, $[2]^2 = [4] = [1]$이다. 그러므로 $[1] - t^2$은 $t = [0]$이면 $[1]$, $t \ne [0]$이면 $[0]$이다.
$$
\begin{aligned}
e_c = {}&\bigl([1] - (X - c_1)^2\bigr) \\
&\cdot \bigl([1] - (Y - c_2)^2\bigr)
\end{aligned}
$$
로 둔다. [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)에 의해 점 $s$에서의 값은 두 인수의 값의 곱이다. $s = c$이면 $[1][1] = [1]$이고, $s \ne c$이면 $s_1 \ne c_1$이거나 $s_2 \ne c_2$여서 한 인수의 값이 $[0]$이다.

**3.** *있다.* $\mathbb{Z}_3^2$은 원소가 아홉 개인 유한집합이므로
$$
f = \sum_{c \in \mathbb{Z}_3^2} \varphi(c)\, e_c
$$
로 둘 수 있다. 2와 대입 준동형에 의해 점 $s$에서의 값은 $\varphi(s)[1] = \varphi(s)$이다. $e_c$를 전개하면 $X$의 지수와 $Y$의 지수가 모두 $2$ 이하인 항만 나오고, 이런 다항식의 상수배와 합도 그렇다.

*하나뿐이다.* $3$은 소수이므로 [[integral-domain|영인자와 정역]]의 (3)의 (ii)에 의해 $\mathbb{Z}_3$은 정역이다. $f$와 $g$가 둘 다 조건을 만족하면, $A_1 = A_2 = \mathbb{Z}_3$으로 둔 모든 점에서 0 인 여러 변수 다항식의 (2)에 의해 $f = g$이다. $X$, $Y$에 대한 차수가 $2$ 이하여서 $|\mathbb{Z}_3| = 3$보다 작기 때문이다.
:::

:::exercise[동차다항식의 인수]
$n \ge 0$, $d \ge 0$은 정수이다.

1. $R$이 정역이고 $f, g \in R[X_1, \dots, X_n]$이 $0$이 아니며 $fg$가 $d$차 동차다항식이라 하자. $f$와 $g$도 동차다항식임을 보여라.
2. $\mathbb{Z}_4[X_1]$에서 $X_1 + [2]$의 제곱을 계산하고, 1에서 $R$이 정역이라는 가정이 필요함을 설명하라.
:::

:::solution
**1.** $\{|\alpha| : \alpha \in \operatorname{supp} f\}$의 최소 원소를 $m$, 최대 원소를 $M$이라 하고, $g$에서 같은 두 수를 $m'$, $M'$이라 하자. $M = \operatorname{tdeg} f$, $M' = \operatorname{tdeg} g$이고 $f_{(m)} \ne 0$, $g_{(m')} \ne 0$이다.

[[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)에 의해
$$
\begin{aligned}
&(fg)_{(m + m')} \\
&\quad = \sum_{i=0}^{m+m'} f_{(i)}\, g_{(m + m' - i)}
\end{aligned}
$$
이다. $i < m$이면 $f_{(i)} = 0$이고, $i > m$이면 $m + m' - i < m'$이어서 $g_{(m+m'-i)} = 0$이다. 그러므로 이 합은 $f_{(m)}\, g_{(m')}$이다. [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)에 의해 다항식환도 정역이므로 이 곱은 $0$이 아니다. $fg$는 $d$차 동차다항식이어서 $d$차가 아닌 동차 부분은 $0$이다. 따라서 $m + m' = d$이다.

한편 $fg \ne 0$이고 전체 차수와 동차다항식의 (3)의 (iii)에 의해 $d = \operatorname{tdeg}(fg) = M + M'$이다. 그러므로 $(M - m) + (M' - m') = 0$이다. 두 괄호는 모두 $0$ 이상이므로 $M = m$, $M' = m'$이다. 곧 $f$는 $m$차, $g$는 $m'$차 동차다항식이다.

**2.** $(X_1 + [2])^2 = X_1^2 + [4]X_1 + [4] = X_1^2$이다. 곱은 $2$차 동차다항식이지만 인수 $X_1 + [2]$의 받침에는 전체 차수가 $1$인 지수와 $0$인 지수가 모두 있어 동차다항식이 아니다. $\mathbb{Z}_4$에서는 $[2][2] = [0]$이므로 $\mathbb{Z}_4$는 정역이 아니고, 풀이 1에서 $f_{(m)}\, g_{(m')} = [2][2]$가 $0$이 되어 버린다.
:::

:::exercise[곡선 위에서 0인 다항식]
$R$이 단위원을 갖는 가환환이고 $P = R[X, Y]$, $h \in R[X_1]$이라 하자. $h$의 부정원에 $Y$를 대입한 $q = h(Y) \in P$를 생각한다. $f \in P$에 대하여 $f(q, Y)$는 $X$에 $q$를, $Y$에 $Y$를 대입한 다항식이다.

1. $P$에서 $X - q \mid f$인 것은 정확히 $f(q, Y) = 0$일 때임을 보여라.
2. $\mathbb{Z}[X, Y]$에서 $f = X^2Y - Y^5 + X - Y^2$이 $X - Y^2$으로 나누어떨어짐을 1로 확인하고 몫을 구하라.
3. $R$이 무한 정역이면, $X - q \mid f$인 것은 정확히 모든 $t \in R$에서 $f(h(t), t) = 0$일 때임을 보여라. 여기서 $h(t)$는 $h$에 길이 $1$인 열 $(t)$를 대입한 값이다.
4. $R = \mathbb{Z}_2$이고 $h = 0$일 때, 모든 $t \in \mathbb{Z}_2$에서 $f(h(t), t) = [0]$이지만 $X - q \nmid f$인 $f$를 찾아라.
:::

:::solution
[[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i)에 의해, $f$에 $f(q, Y)$를 대응시키는 함수 $\psi : P \to P$는 환 준동형이고 상수 다항식을 그대로 두며 $\psi(X) = q$, $\psi(Y) = Y$이다. $q$는 $Y$의 거듭제곱의 상수배의 합이므로 $\psi(q) = q$이다.

**1.** $f = (X - q)u$이면 $\psi(f) = (q - q)\psi(u) = 0$이다.

거꾸로, 먼저 모든 정수 $i \ge 0$에서 $X - q \mid X^i - q^i$임을 $i$에 대한 귀납으로 본다. $i = 0$이면 $X^0 - q^0 = 0$이다. $i$에서 성립하면
$$
\begin{aligned}
&X^{i+1} - q^{i+1} \\
&\quad = X^i(X - q) + q(X^i - q^i)
\end{aligned}
$$
이므로 $i + 1$에서도 성립한다. 이제 $f = \sum_{\alpha \in \operatorname{supp} f} c_\alpha X^{\alpha_1}Y^{\alpha_2}$로 쓰면
$$
\begin{aligned}
&f - \psi(f) \\
&\quad = \sum_{\alpha \in \operatorname{supp} f} c_\alpha (X^{\alpha_1} - q^{\alpha_1})\, Y^{\alpha_2}
\end{aligned}
$$
이고 모든 항이 $X - q$로 나누어떨어진다. $\psi(f) = 0$이면 $X - q \mid f$이다.

**2.** $X$에 $Y^2$을 대입하면 $Y^5 - Y^5 + Y^2 - Y^2 = 0$이므로 1에 의해 나누어떨어진다. 묶어 보면
$$
\begin{aligned}
f &= Y(X^2 - Y^4) + (X - Y^2) \\
&= (X - Y^2) \\
&\qquad \cdot \bigl(Y(X + Y^2) + 1\bigr)
\end{aligned}
$$
이므로 몫은 $XY + Y^3 + 1$이다.

**3.** 점 $(s, t) \in R^2$에서 $q$의 값은 $h(t)$이므로, 여러 변수의 대입 준동형의 (8)의 (ii)에 의해 $\psi(f)$의 $(s, t)$에서의 값은 $f(h(t), t)$이다. $X - q \mid f$이면 1에 의해 $\psi(f) = 0$이고 이 값은 모두 $0$이다. 거꾸로 모든 $t$에서 $f(h(t), t) = 0$이면 $\psi(f)$는 $R^2$의 모든 점에서 값이 $0$이다. $R$이 무한 정역이므로 [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)에 의해 $\psi(f) = 0$이고, 1에 의해 $X - q \mid f$이다.

**4.** $f = Y^2 + Y$로 둔다. $t = [0]$이면 $[0]$, $t = [1]$이면 $[1] + [1] = [0]$이다. 그러나 $q = 0$이고 $f(0, Y) = Y^2 + Y \ne 0$이므로 1에 의해 $X \nmid f$이다.
:::

:::exercise[점을 늘일 때 값이 바뀌는 규칙]
$R$이 정역, $n \ge 0$, $d \ge 0$이 정수이고 $f \in R[X_1, \dots, X_n]$이라 하자. $f$가 $d$차 동차다항식이면 모든 $t \in R$와 $r \in R^n$에서
$$
\begin{aligned}
&f(tr_1, \dots, tr_n) \\
&\quad = t^d f(r_1, \dots, r_n)
\end{aligned}
$$
이다.

1. $R$이 무한집합일 때, 거꾸로 모든 $t$와 $r$에서 이 등식이 성립하면 $f$가 $d$차 동차다항식임을 보여라.
2. $R = \mathbb{Z}_2$, $n = 2$, $d = 1$일 때 $f = X^2 + Y$로 1이 성립하지 않음을 보여라.
:::

:::solution
**1.** $d \le N$이고 $f$의 받침의 모든 지수의 전체 차수가 $N$ 이하인 정수 $N$을 잡는다. [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (1)에 의해 $f = \sum_{e=0}^{N} f_{(e)}$이다. $r \in R^n$을 하나 고정하고 부정원 하나의 다항식
$$
\begin{aligned}
p = {}&\sum_{e=0}^{N} f_{(e)}(r)\, X_1^e \\
&- f(r)\, X_1^d \in R[X_1]
\end{aligned}
$$
을 생각한다. $t \in R$를 대입하면, 전체 차수와 동차다항식의 (5)의 (i)에 의해 $t^e f_{(e)}(r) = f_{(e)}(tr_1, \dots, tr_n)$이므로 값은
$$
f(tr_1, \dots, tr_n) - t^d f(r) = 0
$$
이다. $R$이 무한 정역이므로 [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)에 의해 $p = 0$이고 모든 계수가 $0$이다. $e \ne d$이면 $X_1^e$의 계수는 $f_{(e)}(r)$이므로 $f_{(e)}(r) = 0$이다.

$r$은 아무 점이었으므로 $e \ne d$인 $f_{(e)}$는 모든 점에서 값이 $0$이고, 다시 같은 (3)에 의해 $f_{(e)} = 0$이다. 따라서 $f = f_{(d)}$이다.

**2.** $\mathbb{Z}_2$의 두 원소는 모두 $t^2 = t$를 만족한다. 그러므로
$$
\begin{aligned}
(tr_1)^2 + tr_2 &= t^2r_1^2 + tr_2 \\
&= t(r_1^2 + r_2)
\end{aligned}
$$
이어서 $d = 1$일 때의 등식이 모든 $t$, $r$에서 성립한다. 그러나 받침 $\{(2, 0), (0, 1)\}$의 전체 차수가 $2$와 $1$이므로 $f$는 동차다항식이 아니다.
:::

:::exercise[생성원이 많이 필요한 아이디얼]
$F$가 체이고 $P = F[X, Y]$, $d \ge 0$이 정수라 하자.
$$
\begin{aligned}
I_d = \{f \in P : {}&\text{모든 } \alpha \in \operatorname{supp} f\text{에서} \\
&|\alpha| \ge d\}
\end{aligned}
$$
로 둔다.

1. $I_d$는 $P$의 아이디얼이고 $d + 1$개의 단항식 $X^d, X^{d-1}Y, \dots, Y^d$으로 생성됨을 보여라.
2. $f_1, \dots, f_s \in P$이고 $I_d = f_1P + \cdots + f_sP$이면 $s \ge d + 1$임을 보여라. $f_i$의 $d$차 동차 부분을 보라.
:::

:::solution
**1.** $0 \in I_d$이다. [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (6)의 (i)에 의해 $f, g \in I_d$이면 $f - g \in I_d$이다. $f \in I_d$, $u \in P$이면 같은 (6)의 (v)에 의해 $fu$의 받침의 원소는 $\alpha + \beta$($\alpha \in \operatorname{supp} f$) 꼴이고 $|\alpha + \beta| \ge |\alpha| \ge d$이므로 $fu \in I_d$이다. [[ideal|아이디얼]]의 (1)에 의해 $I_d$는 아이디얼이다.

열거한 단항식은 모두 $I_d$에 속하므로 그것들로 생성한 아이디얼은 $I_d$에 포함된다. 거꾸로 $f \in I_d$는 $|\alpha| \ge d$인 $X^\alpha$의 상수배의 합이다. $\alpha_1 \ge d$이면 $X^d \mid X^\alpha$이다. $\alpha_1 = i < d$이면 $\alpha_2 \ge d - i$이므로 $X^iY^{d-i} \mid X^\alpha$이다. 어느 경우에나 $X^\alpha$는 열거한 단항식의 배수이므로 $f$는 그것들로 생성한 아이디얼에 속한다.

**2.** $d$차 동차다항식 전체의 집합 $V$는 덧셈과 상수배에 닫혀 있어 $F$ 위의 벡터공간이고, $V$의 원소는 모두 $X^{d-j}Y^j$($0 \le j \le d$)의 일차결합이다. 이 단항식들은 여러 변수의 다항식환의 (8)에 의해 일차독립이므로 $\dim_F V = d + 1$이다.

$g \in V$라 하자. $g \in I_d$이므로 $g = \sum_{i=1}^{s} f_i u_i$인 $u_1, \dots, u_s \in P$가 있다. $f_i \in I_d$이므로 $e < d$이면 $(f_i)_{(e)} = 0$이다. [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)에 의해
$$
\begin{aligned}
g = g_{(d)} &= \sum_{i=1}^{s} \sum_{e=0}^{d} (f_i)_{(e)}\, (u_i)_{(d-e)} \\
&= \sum_{i=1}^{s} (f_i)_{(d)}\, (u_i)_{(0)}
\end{aligned}
$$
이다. $(u_i)_{(0)}$은 상수 다항식이므로 $g$는 $V$의 원소 $(f_1)_{(d)}, \dots, (f_s)_{(d)}$의 일차결합이다. $g$는 $V$의 아무 원소였으므로 이 $s$개의 원소가 $V$를 생성하고, [[dimension-over-a-field|체 위의 차원]]의 (5)의 (ii)에 의해 $d + 1 \le s$이다.

$d = 1$이면 $XP + YP$가 주 아이디얼이 아니라는 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (4)를 $R = F$, $n = 2$일 때 다시 얻는다.
:::
