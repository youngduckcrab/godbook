---
title: 표준형의 비교와 계산
title_en: "Comparing and Computing with Cantor Normal Forms"
aliases: [칸토어 표준형의 대소 비교, 칸토어 표준형의 덧셈과 곱셈, arithmetic of Cantor normal forms]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "칸토어 표준형으로 적은 두 서수는 계수가 다른 가장 높은 자리에서 비교된다는 것을 증명하고, 합과 곱의 표준형을 구하는 규칙과 표준형에서 다음 서수와 극한 서수를 알아보는 방법을 준다."
requires: [cantor-normal-form, powers-of-omega, self-pairing-set, order-type-in-a-hartogs-set, successor-limit-and-supremum-of-ordinals, finite-ordinals-and-omega, ordinal-addition, laws-of-ordinal-addition, ordinal-multiplication, laws-of-ordinal-exponentiation, ordinal-exponentiation, finite-set, well-ordered-set, mathematical-induction, sum-over-a-finite-set]
sources:
  - ref: rathjen-goodstein-revisited
    loc: "2절 Cantor normal forms, Lemma 2.2 (i), p.6"
    checked: original
    note: "출처는 (1)의 둘째 꼴을 ε₀ 보다 작은 서수에 대하여 증명 없이 적는다. 이 항목은 계수 함수로 적은 첫째 꼴을 먼저 증명하고 거기서 둘째 꼴을 끌어낸다."
  - ref: mathlib4-set-theory
    loc: "cmp, cmp_compares, add, repr_add, mul, repr_mul, SetTheory/Ordinal/Notation.lean:190, 345, 448, 505, 590, 633"
    checked: original
    note: "출처는 ε₀ 보다 작은 서수를 표준형의 기호로 나타낸 자료형 위에서 비교, 합, 곱을 계산하는 함수를 정하고, 그것이 서수의 비교, 합, 곱과 맞는다는 것을 증명한다. 이 항목의 (1), (2), (4)에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하고 $\alpha, \alpha' \in H(X)$라 하자. 유한 합, 칸토어 표준형, 지수, 계수, 계수 함수 $\operatorname{dig}_\alpha$는 [[cantor-normal-form|칸토어 표준형]]의 것이고, $H(X)$의 순서와 $0$은 [[order-type-in-a-hartogs-set|순서형과 서수]], 다음 서수와 극한 서수는 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], 유한 서수와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이다. $\alpha$의 표준형의 지수를 $\beta_1 \succ \dots \succ \beta_n$, 계수를 $c_1, \dots, c_n$이라 하고, $\alpha'$의 것을 $\beta'_1 \succ \dots \succ \beta'_m$과 $c'_1, \dots, c'_m$이라 하자. 다음이 성립한다.

1. (비교)
   - (i) $\alpha \ne \alpha'$이면 $\operatorname{dig}_\alpha(\beta) \ne \operatorname{dig}_{\alpha'}(\beta)$인 $\beta \in H(X)$ 가운데 가장 큰 것 $d$가 있고, $\alpha \prec \alpha'$인 것은 정확히 $\operatorname{dig}_\alpha(d) < \operatorname{dig}_{\alpha'}(d)$일 때이다.
   - (ii) $\alpha \prec \alpha'$인 것은 정확히 다음 가운데 하나가 성립할 때이다. (가) $n < m$이고 $1 \le i \le n$인 모든 $i$에서 $\beta_i = \beta'_i$, $c_i = c'_i$이다. (나) $1 \le k \le n$, $1 \le k \le m$인 정수 $k$가 있어 $1 \le i < k$인 모든 $i$에서 $\beta_i = \beta'_i$, $c_i = c'_i$이고, $\beta_k \prec \beta'_k$이거나 "$\beta_k = \beta'_k$이고 $c_k < c'_k$"이다.
2. (합) $\alpha' \ne 0$이면 $\alpha + \alpha'$의 계수 함수는 다음과 같다.
   $$
   \begin{aligned}
   &\operatorname{dig}_{\alpha + \alpha'}(\beta) \\
   &= \begin{cases}
   \operatorname{dig}_\alpha(\beta) & (\beta \succ \beta'_1) \\
   \operatorname{dig}_\alpha(\beta) + c'_1 & (\beta = \beta'_1) \\
   \operatorname{dig}_{\alpha'}(\beta) & (\beta \prec \beta'_1)
   \end{cases}
   \end{aligned}
   $$
3. (종류) $\alpha$가 $0$이 아닌 유한 서수인 것은 정확히 $n = 1$이고 $\beta_1 = 0$일 때이다. $\alpha$가 다음 서수인 것은 정확히 $n \ge 1$이고 $\beta_n = 0$일 때이고, $\alpha$가 극한 서수인 것은 정확히 $n \ge 1$이고 $\beta_n \ne 0$일 때이다.
4. (곱) $\alpha \ne 0$이면 다음이 성립한다.
   - (i) $k$가 자연수이면 $\alpha \cdot k$의 표준형은 지수가 $\beta_1, \dots, \beta_n$이고 계수가 $c_1 k, c_2, \dots, c_n$인 것이다.
   - (ii) $\delta \in H(X)$이고 $\delta \ne 0$이면 $\alpha \cdot \omega^\delta = \omega^{\beta_1 + \delta}$이다.
:::

:::english
Let $X$ be a self-pairing set and $\alpha, \alpha' \in H(X)$. Finite sums, Cantor normal forms, exponents, coefficients and the coefficient function $\operatorname{dig}_\alpha$ are as in the entry on Cantor normal forms, and the order of $H(X)$, $0$, successor and limit ordinals, finite ordinals and $\omega$ are as in the entries cited above. Let the normal form of $\alpha$ have exponents $\beta_1 \succ \dots \succ \beta_n$ and coefficients $c_1, \dots, c_n$, and that of $\alpha'$ exponents $\beta'_1 \succ \dots \succ \beta'_m$ and coefficients $c'_1, \dots, c'_m$. The following hold.

1. (Comparison)
   - (i) If $\alpha \ne \alpha'$, there is a greatest $\beta \in H(X)$ with $\operatorname{dig}_\alpha(\beta) \ne \operatorname{dig}_{\alpha'}(\beta)$. Call it $d$. Then $\alpha \prec \alpha'$ exactly when $\operatorname{dig}_\alpha(d) < \operatorname{dig}_{\alpha'}(d)$.
   - (ii) $\alpha \prec \alpha'$ exactly when one of the following holds. (a) $n < m$, and $\beta_i = \beta'_i$, $c_i = c'_i$ for all $1 \le i \le n$. (b) There is an integer $k$ with $1 \le k \le n$ and $1 \le k \le m$ such that $\beta_i = \beta'_i$, $c_i = c'_i$ for all $1 \le i < k$, and either $\beta_k \prec \beta'_k$, or $\beta_k = \beta'_k$ and $c_k < c'_k$.
2. (Sums) If $\alpha' \ne 0$, the coefficient function of $\alpha + \alpha'$ is
   $$
   \begin{aligned}
   &\operatorname{dig}_{\alpha + \alpha'}(\beta) \\
   &= \begin{cases}
   \operatorname{dig}_\alpha(\beta) & (\beta \succ \beta'_1) \\
   \operatorname{dig}_\alpha(\beta) + c'_1 & (\beta = \beta'_1) \\
   \operatorname{dig}_{\alpha'}(\beta) & (\beta \prec \beta'_1).
   \end{cases}
   \end{aligned}
   $$
3. (Kinds) $\alpha$ is a non-zero finite ordinal exactly when $n = 1$ and $\beta_1 = 0$. It is a successor ordinal exactly when $n \ge 1$ and $\beta_n = 0$, and a limit ordinal exactly when $n \ge 1$ and $\beta_n \ne 0$.
4. (Products) If $\alpha \ne 0$, the following hold.
   - (i) For a natural number $k$, the normal form of $\alpha \cdot k$ has exponents $\beta_1, \dots, \beta_n$ and coefficients $c_1 k, c_2, \dots, c_n$.
   - (ii) If $\delta \in H(X)$ and $\delta \ne 0$, then $\alpha \cdot \omega^\delta = \omega^{\beta_1 + \delta}$.
:::

## 직관

비교하는 방법은 십진법으로 적은 두 자연수를 비교하는 방법과 같습니다. 높은 자리부터 보아 숫자가 처음으로 달라지는 자리에서 숫자가 큰 쪽이 큽니다. 그 아래 자리에 무엇이 적혀 있든 다 더해도 한 자리 위의 $1$에 못 미치기 때문입니다.

합은 십진법의 덧셈과 다릅니다. 받아올림이 없는 대신, $\alpha'$의 첫 자리보다 낮은 $\alpha$의 자리가 모두 지워집니다. $\alpha$의 낮은 자리 부분이 $\alpha'$의 첫 항 앞에서 사라지는 것입니다. 첫 자리가 같은 곳에서만 숫자를 더합니다.

곱에서는 왼쪽 분배법칙이 있으므로 오른쪽 인수의 항마다 따로 곱해 더하면 됩니다. 유한한 $k$를 곱하면 $\alpha$를 $k$ 번 더하는 것인데, 이웃한 두 $\alpha$ 사이에서 앞의 $\alpha$의 첫 항만 살아남습니다. (4)의 (i)과 (ii)가 두 종류의 항에 대한 답입니다.

## 증명

:::idea
$\alpha$를 자리 $d$보다 높은 부분, 자리 $d$, 낮은 부분으로 자릅니다. 낮은 부분은 $\omega^d$보다 작으므로 비교에서는 결과를 바꾸지 못하고, 뒤에 $\omega^d$ 이상인 것을 더하면 사라집니다.
:::

:::proof
"표준 (n)"은 [[cantor-normal-form|칸토어 표준형]], "ω (n)"은 [[powers-of-omega|ω의 거듭제곱]], "합법칙 (n)"은 [[laws-of-ordinal-addition|서수의 합의 법칙]], "곱 (n)"은 [[ordinal-multiplication|서수의 곱]], "지수 (n)"은 [[laws-of-ordinal-exponentiation|서수의 지수법칙]]의 번호이다.

**자르기.** $d \in H(X)$라 하자. $\alpha$의 표준형의 항 가운데 지수가 $d$보다 큰 것들의 합을 $\sigma$, 지수가 $d$보다 작은 것들의 합을 $\tau$라 하고 $c = \operatorname{dig}_\alpha(d)$라 하면, 지수가 작아지는 차례로 적혀 있으므로 표준 (1)에 의해
$$\alpha = \sigma + \omega^d \cdot c + \tau, \qquad \tau \prec \omega^d$$
이다. $d$가 지수가 아니면 $c = 0$이고 $\omega^d \cdot 0 = 0$이다(곱 (3)). $\tau \prec \omega^d$는 표준 (4)이다.

**1의 증명.** (i) $\alpha \ne \alpha'$이면 표준 (5)에 의해 두 계수 함수가 다르다. 둘이 다른 자리는 두 서수의 지수 가운데 있으므로 유한 개이고([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iv)와 [[finite-set|유한집합]]의 정의), [[well-ordered-set|정렬집합]]의 (7)의 (iii)을 거꾸로 된 순서에 쓰면 그 가운데 가장 큰 것 $d$가 있다. $\alpha = \sigma + \omega^d \cdot c + \tau$, $\alpha' = \sigma' + \omega^d \cdot c' + \tau'$으로 자르자. $d$보다 큰 자리의 계수가 모두 같으므로 $\sigma = \sigma'$이고, $c \ne c'$이다. $c < c'$이면 합법칙 (2), 곱 (4)의 (i), 곱 (7)의 (ii)에 의해
$$
\begin{aligned}
\omega^d \cdot c + \tau &\prec \omega^d \cdot c + \omega^d \\
&= \omega^d \cdot (c + 1) \\
&\preceq \omega^d \cdot c' \\
&\preceq \omega^d \cdot c' + \tau'
\end{aligned}
$$
이므로, 앞에 $\sigma$를 더하면 합법칙 (1)과 (2)에 의해 $\alpha \prec \alpha'$이다. $c > c'$이면 두 서수를 바꾸어 $\alpha' \prec \alpha$이므로 $\alpha \prec \alpha'$이 아니다.

(ii) (가)가 성립하면 두 계수 함수가 다른 가장 큰 자리는 $\beta'_{n+1}$이고 거기서 $\operatorname{dig}_\alpha$의 값은 $0$, $\operatorname{dig}_{\alpha'}$의 값은 $c'_{n+1} \ge 1$이다. (나)가 성립하면 그 자리는 $\beta'_k$이다. $\beta_k = \beta'_k$이면 값이 $c_k < c'_k$이고, $\beta_k \prec \beta'_k$이면 $\alpha$의 지수는 $\beta'_k$보다 큰 $\beta_1, \dots, \beta_{k-1}$과 $\beta'_k$보다 작은 $\beta_k, \dots, \beta_n$뿐이므로 $\operatorname{dig}_\alpha(\beta'_k) = 0 < c'_k$이다. 어느 쪽이든 (i)에 의해 $\alpha \prec \alpha'$이다.

거꾸로 $\alpha \prec \alpha'$이라 하자. 두 표준형은 다르다. $1 \le i < k$인 모든 $i$에서 두 표준형의 $i$번째 항이 있고 서로 같은 가장 큰 $k$를 잡자. $k \le n$이고 $k \le m$이면 $k$번째 항이 다르므로, (나)가 성립하거나 두 서수를 바꾼 (나)가 성립한다. $k = n + 1 \le m$이면 (가)이고, $k = m + 1 \le n$이면 두 서수를 바꾼 (가)이다. $k = n + 1 = m + 1$이면 두 표준형이 같으므로 이 경우는 없다. 두 서수를 바꾼 조건이 성립하면 이미 보인 것에 의해 $\alpha' \prec \alpha$가 되므로, (가)나 (나)가 성립한다.

**2의 증명.** $d = \beta'_1$로 $\alpha$를 잘라 $\alpha = \sigma + \omega^d \cdot c + \tau$라 하고, 표준 (3)에 의해 $\alpha' = \omega^d \cdot c'_1 + \rho'$, $\rho' \prec \omega^d$로 쓰자. $\tau \prec \omega^d \preceq \alpha'$이므로 ω (2)에 의해 $\tau + \alpha' = \alpha'$이다. 합법칙 (1), 곱 (5)와 합법칙 (6)에 의해
$$
\begin{aligned}
\alpha + \alpha' &= \sigma + \omega^d \cdot c + \alpha' \\
&= \sigma + \omega^d \cdot c + \omega^d \cdot c'_1 + \rho' \\
&= \sigma + \omega^d \cdot (c + c'_1) + \rho'
\end{aligned}
$$
이다. $\sigma$의 항의 지수는 $d$보다 크고, $c + c'_1 \ge 1$이며, $\rho'$의 표준형은 $\alpha'$의 둘째 항부터이고 지수가 $d$보다 작다. 따라서 표준 (1)과 (2)에 의해 마지막 줄에서 $\sigma$와 $\rho'$을 항으로 풀어 쓴 것이 $\alpha + \alpha'$의 표준형이다. 계수를 읽으면 진술의 식이다.

**3의 증명.** $n = 1$이고 $\beta_1 = 0$이면 $\alpha = \omega^0 \cdot c_1 = c_1$은 $0$이 아닌 유한 서수이다([[ordinal-exponentiation|서수의 거듭제곱]]의 (4)와 곱 (3)). 거꾸로 $\alpha$가 $0$이 아닌 유한 서수이면 $\alpha \prec \omega = \omega^1$이므로 표준 (4)에 의해 모든 지수가 $1$보다 작고, 따라서 지수는 $0$ 하나이다.

$n \ge 1$이라 하고 $\sigma$를 마지막 항을 뺀 합이라 하면 $\alpha = \sigma + \omega^{\beta_n} \cdot c_n$이다. $\beta_n = 0$이면 $\alpha = \sigma + c_n = (\sigma + (c_n - 1)) + 1$은 다음 서수이다. $\beta_n \ne 0$이면 지수 (4)에 의해 $\omega^{\beta_n}$은 극한 서수이고, $c_n \ne 0$이므로 곱 (8)에 의해 $\omega^{\beta_n} \cdot c_n$도, 합법칙 (5)에 의해 $\alpha$도 극한 서수이다. $n = 0$이면 $\alpha = 0$이다. 다음 서수, 극한 서수, 다음 서수의 세 갈래(다음 서수, 극한 서수, 상한의 (2))에서 정확히 하나만 성립하므로 역도 나온다.

**4의 증명.** (i) $k$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $k = 1$이면 $\alpha \cdot 1 = \alpha$이다. $k$에서 성립하면 $\alpha \cdot (k + 1) = \alpha \cdot k + \alpha$이고(곱 (4)의 (i)), $\alpha \cdot k$와 $\alpha$에 (2)를 쓰자. $\alpha$의 첫 지수는 $\beta_1$이고 $\alpha \cdot k$에는 $\beta_1$보다 큰 지수가 없다. $\beta_1$의 계수는 $c_1 k + c_1 = c_1(k + 1)$이고, $\beta_1$보다 작은 자리의 계수는 $\alpha$의 것이다.

(ii) 먼저 $\alpha \cdot \omega = \omega^{\beta_1 + 1}$을 보인다. $\omega^{\beta_1} \preceq \alpha$이므로 곱 (7)의 (ii)에 의해 $\omega^{\beta_1 + 1} = \omega^{\beta_1} \cdot \omega \preceq \alpha \cdot \omega$이다. $k$가 자연수이면 (i)과 표준 (4)에 의해 $\alpha \cdot k \prec \omega^{\beta_1 + 1}$이고 $\alpha \cdot 0 = 0$이다. $\omega$보다 작은 서수는 유한 서수이므로 곱 (4)의 (ii)에 의해 $\alpha \cdot \omega = \sup\{\alpha \cdot k : k \ge 0\} \preceq \omega^{\beta_1 + 1}$이다.

$\delta \ne 0$이면 $1 \preceq \delta$이므로 합법칙 (4)에 의해 $\delta = 1 + \delta'$인 $\delta'$이 있다. 지수 (1)과 곱 (6)에 의해
$$
\begin{aligned}
\alpha \cdot \omega^\delta &= (\alpha \cdot \omega) \cdot \omega^{\delta'} \\
&= \omega^{\beta_1 + 1} \cdot \omega^{\delta'} \\
&= \omega^{\beta_1 + 1 + \delta'} = \omega^{\beta_1 + \delta}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[합]
$\alpha = \omega^2 + \omega \cdot 3 + 1$과 $\alpha' = \omega \cdot 2 + 5$를 더합시다. $\alpha'$의 첫 지수는 $1$이므로 $\alpha$에서 지수가 $1$보다 작은 항 $1$이 사라지고, 지수 $1$의 계수를 더해
$$\alpha + \alpha' = \omega^2 + \omega \cdot 5 + 5$$
입니다. 거꾸로 더하면 $\alpha$의 첫 지수가 $2$이므로 $\alpha'$이 모두 사라져 $\alpha' + \alpha = \alpha$입니다.
:::

:::example[곱]
$(\omega + 1)^2$을 구합시다. 왼쪽 분배법칙으로 오른쪽의 $\omega + 1$을 나누면
$$
\begin{aligned}
&(\omega + 1) \cdot (\omega + 1) \\
&= (\omega + 1) \cdot \omega + (\omega + 1) \\
&= \omega^2 + \omega + 1
\end{aligned}
$$
입니다. $(\omega + 1) \cdot \omega = \omega^{1 + 1}$은 (4)의 (ii)입니다. 같은 방법으로 $(\omega^2 + \omega) \cdot (\omega + 2) = \omega^3 + \omega^2 \cdot 2 + \omega$입니다. 여기서 $(\omega^2 + \omega) \cdot 2$는 (4)의 (i)에 의해 $\omega^2 \cdot 2 + \omega$입니다.
:::

:::counterexample[항의 개수나 계수의 크기로는 비교할 수 없다]
$\omega^2$은 항이 하나이고 $\omega \cdot 100 + 7$은 항이 둘이며 계수도 크지만 $\omega \cdot 100 + 7 \prec \omega^2$입니다. 계수가 다른 가장 높은 자리는 $2$이고, 거기서 계수가 $0$과 $1$입니다.
:::

## 확인 질문

:::check[$(\omega^3 \cdot 2 + \omega + 4) \cdot 3$의 표준형은?]
$\omega^3 \cdot 6 + \omega + 4$입니다. 첫 계수만 $3$배가 됩니다.
:::

:::check[$\alpha + \alpha' = \alpha' + \alpha$이고 두 서수가 서로 다르며 모두 무한한 예는?]
$\alpha = \omega$, $\alpha' = \omega \cdot 2$이면 양쪽이 $\omega \cdot 3$입니다. (2)에 의해 같은 지수의 항 하나씩으로 된 두 서수를 더하면 계수를 더하는 것이 되기 때문입니다.
:::
