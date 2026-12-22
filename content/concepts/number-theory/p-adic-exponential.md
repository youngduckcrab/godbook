---
title: p진 지수함수
title_en: The p-adic Exponential Function
aliases: [p진 지수급수, p진 지수함수의 정의역, p진 지수함수의 덧셈 법칙, p-adic exponential, p-adic exponential series]
kind: theorem
field: number-theory
msc: ["11S80"]
level: undergrad
summary: "지수급수를 p진수체에서 더하면 정의역이 좁아진다. p 가 홀수이면 p 의 배수인 p진 정수에서, p 가 2 이면 4 의 배수인 p진 정수에서만 수렴한다. 그 안에서는 합을 곱으로 바꾸는 법칙이 성립하고, 두 점 사이의 거리가 그대로 보존된다."
requires: [prime-number, p-adic-numbers, p-adic-integers, p-adic-series, factorial-from-zero, real-power, subgroup, exponential-function, non-archimedean-absolute-value, exponent-of-p-in-factorials-bound, geometric-sequence-limit, p-adic-absolute-value, binomial-coefficient, binomial-theorem, group-homomorphism]
proof: full
sources:
  - ref: caruso-mezzarobba-p-adic-functions
    loc: "3.2절 Exponentiation 의 첫 문단과 식 (4) 뒤의 문단, p.5"
    checked: original
    note: "출처는 ℚ_p 의 유한 확대체 위에서 p진 지수함수를 같은 급수로 정하고, 르장드르 공식에서 수렴 반지름이 p^{−1/(p−1)} 임을 얻는다고 적으며 값이 1 을 중심으로 하는 열린 단위 원판에 든다고 적는다. 증명은 적지 않는다. ℚ_p 에서 절댓값이 그 반지름보다 작은 원소의 집합은 이 항목의 정의역과 같다. 절댓값이 꼭 그 반지름인 원소는 ℚ_p 에서는 p = 2 일 때만 있고, 이 항목의 (2)는 거기서 발산한다는 것까지 증명한다. 식 (4) 뒤의 문단은 x^i/i! 의 지수가 i·(val(x) − 1/(p − 1)) 이상이라고 적는다. (3)의 어림과 같은 종류이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$와 $|\cdot|_p$, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $p$진 정수환 $\widehat{\mathbb{Z}}_p$와 그 가역원의 군 $\widehat{\mathbb{Z}}_p^{\times}$, 집합 $p^n\widehat{\mathbb{Z}}_p$와 $1 + p^n\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]]의 것이다. $\mathbb{Q}_p$의 급수와 그 합은 [[p-adic-series|p진 급수]]의 것이다. $n!$은 [[factorial-from-zero|0부터의 계승]]이고 $0! = 1$이다. $x \in \mathbb{Q}_p$에 대하여 $x^0 = 1$이다.

**수 $q_p$.** $p$가 홀수이면 $q_p = p$로, $p = 2$이면 $q_2 = 4$로 정한다. $q_p$는 $p$의 거듭제곱이고
$$
q_p\widehat{\mathbb{Z}}_p = \{x \in \mathbb{Q}_p : |x|_p \le 1/q_p\}
$$
이다. 또 실수 $\rho_p = p^{1/(p-1)}/q_p$를 둔다. 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

다음이 성립한다.

1. ($1$ 가까이의 가역원) 자연수 $n$에 대하여 $1 + p^n\widehat{\mathbb{Z}}_p$는 $\widehat{\mathbb{Z}}_p^{\times}$의 [[subgroup|부분군]]이다. 특히 $1 + q_p\widehat{\mathbb{Z}}_p$는 부분군이다.
2. (수렴하는 범위) $x \in \mathbb{Q}_p$에 대하여 급수
   $$
   \sum_{n=0}^{\infty} \frac{x^n}{n!}
   $$
   이 $\mathbb{Q}_p$에서 수렴하는 것은 정확히 $x \in q_p\widehat{\mathbb{Z}}_p$일 때이다.

**$p$진 지수함수.** $x \in q_p\widehat{\mathbb{Z}}_p$에서의 값이
$$
\exp_p(x) = \sum_{n=0}^{\infty} \frac{x^n}{n!}
$$
인 함수 $\exp_p : q_p\widehat{\mathbb{Z}}_p \to \mathbb{Q}_p$를 **$p$진 지수함수**($p$-adic exponential function)라 한다. 급수의 꼴은 실수의 [[exponential-function|지수함수]] $\exp$와 같지만 정의역도 값도 다른 함수이므로 아래첨자 $p$를 늘 단다.

3. (항의 크기) $0 < \rho_p < 1$이다. $x \in q_p\widehat{\mathbb{Z}}_p$이고 $n$이 자연수이면
   $$
   \left| \frac{x^n}{n!} \right|_p \le |x|_p\,\rho_p^{\,n-1}
   $$
   이다. 따라서 $x \ne 0$이고 $n \ge 2$이면 $|x^n/n!|_p < |x|_p$이다.
4. (값의 크기) $x \in q_p\widehat{\mathbb{Z}}_p$이면 $|\exp_p(x) - 1|_p = |x|_p$이다. 따라서 $\exp_p(x) \in 1 + q_p\widehat{\mathbb{Z}}_p$이고 $|\exp_p(x)|_p = 1$이다.
5. (덧셈 법칙) $x, y \in q_p\widehat{\mathbb{Z}}_p$라 하자.
   - (i) $\exp_p(x + y) = \exp_p(x)\exp_p(y)$이다.
   - (ii) $\exp_p(0) = 1$이고, 모든 정수 $a$에서 $\exp_p(ax) = \exp_p(x)^a$이다. 특히 $\exp_p(-x) = \exp_p(x)^{-1}$이다.
6. (거리의 보존) 모든 $x, y \in q_p\widehat{\mathbb{Z}}_p$에서 $|\exp_p(x) - \exp_p(y)|_p = |x - y|_p$이다. 특히 $\exp_p$는 단사이다.
7. ($1$에서의 값은 없다) $1 \notin q_p\widehat{\mathbb{Z}}_p$이고, 급수 $\sum_{n=0}^{\infty} 1/n!$은 $\mathbb{Q}_p$에서 발산한다. 그래서 실수 $e = \exp(1)$에 대응하는 값 $\exp_p(1)$은 정의되지 않는다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$, the absolute value $|\cdot|_p$, and the convention for reading rational numbers as elements of $\mathbb{Q}_p$ are those of the field of $p$-adic numbers; the ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers, its group of units $\widehat{\mathbb{Z}}_p^{\times}$, and the sets $p^n\widehat{\mathbb{Z}}_p$ and $1 + p^n\widehat{\mathbb{Z}}_p$ are those of the item on that ring. Series in $\mathbb{Q}_p$ and their sums are those of $p$-adic series. Here $n!$ is the factorial from zero, with $0! = 1$, and $x^0 = 1$ for $x \in \mathbb{Q}_p$.

**The number $q_p$.** Put $q_p = p$ if $p$ is odd, and $q_2 = 4$. Then $q_p$ is a power of $p$ and
$$
q_p\widehat{\mathbb{Z}}_p = \{x \in \mathbb{Q}_p : |x|_p \le 1/q_p\}.
$$
Also put $\rho_p = p^{1/(p-1)}/q_p$, a real number; the power is a real power of a positive number.

The following hold.

1. (Units near $1$) For every natural number $n$, $1 + p^n\widehat{\mathbb{Z}}_p$ is a subgroup of $\widehat{\mathbb{Z}}_p^{\times}$. In particular $1 + q_p\widehat{\mathbb{Z}}_p$ is a subgroup.
2. (Range of convergence) For $x \in \mathbb{Q}_p$, the series
   $$
   \sum_{n=0}^{\infty} \frac{x^n}{n!}
   $$
   converges in $\mathbb{Q}_p$ if and only if $x \in q_p\widehat{\mathbb{Z}}_p$.

**The $p$-adic exponential function.** The function $\exp_p : q_p\widehat{\mathbb{Z}}_p \to \mathbb{Q}_p$ whose value at $x \in q_p\widehat{\mathbb{Z}}_p$ is
$$
\exp_p(x) = \sum_{n=0}^{\infty} \frac{x^n}{n!}
$$
is called the **$p$-adic exponential function**. The series has the same form as that of the real exponential function $\exp$, but both the domain and the values are different, so we always write the subscript $p$.

3. (Size of the terms) $0 < \rho_p < 1$. If $x \in q_p\widehat{\mathbb{Z}}_p$ and $n$ is a natural number, then
   $$
   \left| \frac{x^n}{n!} \right|_p \le |x|_p\,\rho_p^{\,n-1}.
   $$
   Hence $|x^n/n!|_p < |x|_p$ if $x \ne 0$ and $n \ge 2$.
4. (Size of the values) If $x \in q_p\widehat{\mathbb{Z}}_p$, then $|\exp_p(x) - 1|_p = |x|_p$. Hence $\exp_p(x) \in 1 + q_p\widehat{\mathbb{Z}}_p$ and $|\exp_p(x)|_p = 1$.
5. (Addition law) Let $x, y \in q_p\widehat{\mathbb{Z}}_p$.
   - (i) $\exp_p(x + y) = \exp_p(x)\exp_p(y)$.
   - (ii) $\exp_p(0) = 1$, and $\exp_p(ax) = \exp_p(x)^a$ for every integer $a$. In particular $\exp_p(-x) = \exp_p(x)^{-1}$.
6. (Preservation of distance) $|\exp_p(x) - \exp_p(y)|_p = |x - y|_p$ for all $x, y \in q_p\widehat{\mathbb{Z}}_p$. In particular $\exp_p$ is injective.
7. (No value at $1$) $1 \notin q_p\widehat{\mathbb{Z}}_p$, and the series $\sum_{n=0}^{\infty} 1/n!$ diverges in $\mathbb{Q}_p$. So the value $\exp_p(1)$ corresponding to the real number $e = \exp(1)$ is not defined.
:::

## 직관

실수에서 지수급수가 어디서나 수렴하는 것은 $1/n!$이 아주 빨리 작아지기 때문입니다. $p$진수체에서는 $1/n!$이 커집니다. $n$이 $p$의 거듭제곱이면 $1/n!$의 $p$진 크기는 꼭 $p^{(n-1)/(p-1)}$이고, 다른 자연수 $n$에서도 이 값을 넘지 않습니다. 그래서 $x^n/n!$이 $0$으로 가려면 $|x|_p$가 $p^{-1/(p-1)}$보다 작아야 합니다.

$0$이 아닌 $p$진수의 절댓값은 $p$의 정수 제곱뿐이라 띄엄띄엄합니다. $p$가 홀수이면 $p^{-1/(p-1)}$은 $1/p$보다 크고 $1$보다 작으므로, 조건은 $|x|_p \le 1/p$와 같습니다. $p = 2$이면 경계가 꼭 $1/2$이 되어 $|x|_2 = 1/2$인 $x$가 경계 위에 놓입니다. 거기서는 $n$이 $2$의 거듭제곱일 때 항의 크기가 $1/2$에 머물러 수렴하지 않습니다. 그래서 $2$에서만 한 자리 더 물러나 $4$의 배수를 써야 하고, 이 차이를 $q_p$ 하나에 담았습니다.

정의역 안에서는 $x \ne 0$이면 일차항 $x$가 그 뒤의 항을 모두 누릅니다. $\exp_p(x) = 1 + x + \cdots$에서 "$\cdots$"의 크기가 $|x|_p$보다 작으므로 $\exp_p(x) - 1$의 크기는 $x$의 크기와 똑같습니다. 실수에서는 $x$가 $0$에 가까울 때 어림으로만 맞는 말이 여기서는 크기의 등식입니다. 덧셈 법칙과 합치면 $\exp_p$가 거리를 조금도 바꾸지 않는다는 (6)이 나옵니다.

## 증명

:::idea
$1/n!$의 크기를 재는 어림이 (3)이고, (2)의 수렴과 (4)는 거기서 바로 나온다. 발산 쪽에서는 $p = 2$, $|x|_2 = 1/2$인 경우를 $n = 2^m$으로 따로 본다. 덧셈 법칙은 두 급수의 곱을 이항정리로 모으면 된다.
:::

:::hint
$n \ge 1$이면 $|1/n!|_p \le p^{(n-1)/(p-1)}$이다. $|x|_p^n$에서 $|x|_p$ 하나를 떼어 두고 나머지 $n - 1$개와 짝을 지어 보자.
:::

:::hint
$0 \le i \le n$이면 $C(n, i)/n! = 1/(i!\,(n - i)!)$이다.
:::

:::hint
$\exp_p(x) - \exp_p(y) = \exp_p(y)\bigl(\exp_p(x - y) - 1\bigr)$이다.
:::

:::proof
$p$가 홀수이면 $q_p\widehat{\mathbb{Z}}_p = p\widehat{\mathbb{Z}}_p$이고 $p = 2$이면 $q_2\widehat{\mathbb{Z}}_2 = 2^2\widehat{\mathbb{Z}}_2$이므로, 진술의 집합의 등식은 [[p-adic-integers|p진 정수환]]의 (3)의 (i)이다.

**(1).** $u, v \in 1 + p^n\widehat{\mathbb{Z}}_p$라 하자. $n \ge 1$이므로 $|u - 1|_p \le p^{-n} < 1 = |1|_p$이고, [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (ii)에 의해 $|u|_p = 1$이다. 따라서 $u \in \widehat{\mathbb{Z}}_p^{\times}$이다([[p-adic-integers|p진 정수환]]의 (2)의 (i)). $uv - 1 = u(v - 1) + (u - 1)$이므로 $|uv - 1|_p \le p^{-n}$이고, $u^{-1} - 1 = -u^{-1}(u - 1)$이므로 $|u^{-1} - 1|_p = |u - 1|_p \le p^{-n}$이다. 곧 $uv$와 $u^{-1}$은 $1 + p^n\widehat{\mathbb{Z}}_p$의 원소이다. $1$도 그 원소이므로 이 집합은 $\widehat{\mathbb{Z}}_p^{\times}$의 연산을 제한하여 군이 된다.

**(3).** $\rho_p > 0$은 분명하다. $p$가 홀수이면 $p \ge 3$이고 $1/(p - 1) < 1$이므로 $p^{1/(p-1)} < p = q_p$이고([[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)), 따라서 $\rho_p < 1$이다. $p = 2$이면 $\rho_2 = 2/4 = 1/2$이다.

$x \in q_p\widehat{\mathbb{Z}}_p$이고 $n \ge 1$이라 하자. [[exponent-of-p-in-factorials-bound|n! 의 p진 크기]]의 (3)과 [[real-power|양수의 실수 거듭제곱]]의 (3)에 의해
$$
\begin{aligned}
\left| \frac{x^n}{n!} \right|_p &\le |x|_p^{\,n}\,p^{(n-1)/(p-1)} \\
&= |x|_p \bigl( |x|_p\,p^{1/(p-1)} \bigr)^{n-1}
\end{aligned}
$$
이다. $|x|_p \le 1/q_p$이므로 괄호 안의 수는 $0$ 이상이고 $\rho_p$ 이하이다. 이것으로 부등식을 얻는다. $x \ne 0$이고 $n \ge 2$이면 $\rho_p^{\,n-1} < 1$이므로 $|x^n/n!|_p < |x|_p$이다.

**(2).** $x \in q_p\widehat{\mathbb{Z}}_p$라 하자. $\rho_p < 1$이므로 $\rho_p^{\,n-1}$은 $0$으로 가고([[geometric-sequence-limit|등비수열의 극한]]의 (1)), (3)에 의해 $x^n/n!$은 $0$으로 간다. [[p-adic-series|p진 급수]]의 (2)에 의해 급수가 수렴한다.

$x \notin q_p\widehat{\mathbb{Z}}_p$라 하자. 먼저 $|x|_p \ge 1$이면 $|n!|_p \le 1$이므로([[p-adic-absolute-value|p진 절댓값]]의 (3)의 (i)) 모든 $n \ge 0$에서 $|x^n/n!|_p \ge 1$이고, 항이 $0$으로 가지 않는다. $|x|_p < 1$이면 $|x|_p \le 1/p$이다([[p-adic-numbers|p진수체]]의 (3)의 (iii)). $p$가 홀수이면 이것은 $x \in q_p\widehat{\mathbb{Z}}_p$라는 뜻이므로 $p = 2$이다. $|x|_2 > 1/4$이고 $|x|_2 \le 1/2$이므로 같은 (iii)에 의해 $|x|_2 = 1/2$이다. $m \ge 0$이 정수이고 $n = 2^m$이면 [[exponent-of-p-in-factorials-bound|n! 의 p진 크기]]의 (3)에 의해 $|1/n!|_2 = 2^{n-1}$이므로
$$
\left| \frac{x^n}{n!} \right|_2 = 2^{-n} \cdot 2^{n-1} = \frac{1}{2}
$$
이다. 이런 $n$은 얼마든지 크므로 항이 $0$으로 가지 않는다. 두 경우 모두 [[p-adic-series|p진 급수]]의 (2)에 의해 급수가 발산한다.

**(4).** $x = 0$이면 $n \ge 1$인 항이 모두 $0$이므로 $\exp_p(0) = 1$이고 양변이 $0$이다. $x \ne 0$이라 하자. [[p-adic-series|p진 급수]]의 (4)의 (ii)에 의해 $\exp_p(x) - 1 = \sum_{n=1}^{\infty} x^n/n!$이다. $n = 1$인 항은 $x$이고, (3)에 의해 $n \ge 2$인 항의 절댓값은 $|x|_p$보다 작다. [[p-adic-series|p진 급수]]의 (3)의 (ii)에 의해 합의 절댓값은 $|x|_p$이다. $|x|_p \le 1/q_p$이므로 $\exp_p(x) \in 1 + q_p\widehat{\mathbb{Z}}_p$이고, (1)에 의해 $|\exp_p(x)|_p = 1$이다.

**(5).** (i) $q_p\widehat{\mathbb{Z}}_p$는 $\widehat{\mathbb{Z}}_p$의 아이디얼이므로([[p-adic-integers|p진 정수환]]의 (3)의 (iii)) $x + y \in q_p\widehat{\mathbb{Z}}_p$이다. $0 \le i \le n$이면
$$
\frac{C(n, i)}{n!} = \frac{1}{i!\,(n - i)!}
$$
이다. $1 \le i \le n - 1$이면 [[binomial-coefficient|이항계수]]의 (6)이고, $i = 0$이거나 $i = n$이면 $C(n, i) = 1$과 $0! = 1$에서 나온다. [[p-adic-series|p진 급수]]의 (8)과 [[binomial-theorem|이항정리]]의 (1)에 의해
$$
\begin{aligned}
&\exp_p(x)\exp_p(y) \\
&\quad = \sum_{n=0}^{\infty} \Bigl( \sum_{i=0}^{n} \frac{x^i}{i!} \cdot \frac{y^{n-i}}{(n - i)!} \Bigr) \\
&\quad = \sum_{n=0}^{\infty} \frac{(x + y)^n}{n!} \\
&\quad = \exp_p(x + y)
\end{aligned}
$$
이다.

(ii) (4)의 증명에서 $\exp_p(0) = 1$을 보았다. (i)과 (4)에 의해 $\exp_p$는 덧셈군 $q_p\widehat{\mathbb{Z}}_p$에서 군 $1 + q_p\widehat{\mathbb{Z}}_p$로의 [[group-homomorphism|군 준동형]]이다. 정수 $a$에 대하여 $ax$는 덧셈군에서의 $a$배이므로, 그 항목의 (3)과 (6)에 의해 $\exp_p(ax) = \exp_p(x)^a$이다. $a = -1$이면 마지막 식이다.

**(6).** (5)에 의해 $\exp_p(x) = \exp_p(y)\exp_p(x - y)$이므로
$$
\begin{aligned}
&\exp_p(x) - \exp_p(y) \\
&\quad = \exp_p(y)\bigl( \exp_p(x - y) - 1 \bigr)
\end{aligned}
$$
이다. (4)에 의해 오른쪽의 절댓값은 $1 \cdot |x - y|_p$이다. $\exp_p(x) = \exp_p(y)$이면 $|x - y|_p = 0$이므로 $x = y$이다.

**(7).** $|1|_p = 1 > 1/q_p$이므로 $1 \notin q_p\widehat{\mathbb{Z}}_p$이다. 나머지는 (2)이다.
:::

## 예시와 반례

:::example[exp₃(3)을 법 27 로 구하기]
$p = 3$, $x = 3$이라 합시다. (3)에서 $\rho_3 = 3^{1/2}/3 = 3^{-1/2}$이므로 $n \ge 6$이면 $|3^n/n!|_3 \le 3^{-1-5/2} < 3^{-3}$입니다. 앞의 항은
$$
\begin{gathered}
1,\quad 3,\quad \frac{9}{2},\quad \frac{27}{6} = \frac{9}{2}, \\
\frac{81}{24} = \frac{27}{8},\quad \frac{243}{120} = \frac{81}{40}
\end{gathered}
$$
이고, 끝의 두 항은 $27$의 배수입니다. 따라서 $\exp_3(3) \equiv 4 + 9 = 13 \pmod{27}$입니다. (4)가 말하는 대로 $13 - 1 = 12$는 $3$으로 꼭 한 번 나누어떨어집니다. 셋째 항과 넷째 항의 크기가 같다는 데서, 항이 뒤로 갈수록 반드시 작아지는 것은 아니라는 것도 볼 수 있습니다.
:::

:::example[exp₂(4)의 정수 거듭제곱]
$p = 2$이면 $4 \in q_2\widehat{\mathbb{Z}}_2$이므로 $\exp_2(4)$가 정의됩니다. $a$가 정수이면 (5)에 의해 $\exp_2(4a) = \exp_2(4)^a$이고, (4)에 의해 $|\exp_2(4)^a - 1|_2 = |4a|_2$입니다. $a = 8$이면 $\exp_2(4)^8 \equiv 1 \pmod{32}$이고, $64$를 법으로 하면 $1$과 합동이 아닙니다.
:::

:::counterexample[2 에서 2진 지수급수가 발산한다]
$p = 2$, $x = 2$이면 $|x|_2 = 1/2 < 1$이지만 급수 $\sum_{n=0}^{\infty} 2^n/n!$은 $\mathbb{Q}_2$에서 발산합니다. $n = 1, 2, 4, 8$에서 항은 $2, 2, 2/3, 2/315$이고, $2$진 절댓값은 모두 $1/2$입니다. 홀수인 $p$에서는 $|x|_p < 1$이면 충분하지만 $p = 2$에서는 부족합니다.
:::

:::counterexample[정의역 밖의 수에서 거듭제곱으로 값을 정하려는 시도]
$p = 5$일 때 "$\exp_5(1)$"을 $y^5 = \exp_5(5)$인 $y \in \mathbb{Q}_5$로 정하면 어떨까요? 그런 $y$는 없습니다. $|y|_5 = 1$이어야 하고, $\exp_5(5) \equiv 6 \pmod{25}$입니다($n \ge 2$인 항은 $25$의 배수입니다). $y$는 어떤 정수 $c$와 법 $25$로 합동이므로 $c^5 \equiv 6 \pmod{25}$여야 하는데, 법 $5$로 보면 $c \equiv c^5 \equiv 1$이고, $c = 1 + 5t$이면 $c^5 \equiv 1 \pmod{25}$라서 맞지 않습니다.
:::

## 확인 질문

:::check[$p = 7$일 때 $\exp_7(7/2)$는 정의됩니까? $\exp_7(1/7)$은 어떻습니까?]
$|7/2|_7 = 1/7$이므로 $7/2 \in 7\widehat{\mathbb{Z}}_7$이고 $\exp_7(7/2)$는 정의됩니다. 이 값의 제곱은 (5)의 (ii)에 의해 $\exp_7(7)$입니다. $|1/7|_7 = 7 > 1$이므로 $\exp_7(1/7)$은 정의되지 않습니다.
:::

:::check[$x \in q_p\widehat{\mathbb{Z}}_p$이고 $\exp_p(x) = 1$이면 $x$는 무엇입니까? 복소 지수함수와 견주어 봅시다.]
(4)에 의해 $|x|_p = |\exp_p(x) - 1|_p = 0$이므로 $x = 0$입니다. 복소 지수함수는 $2\pi i$의 정수배에서 모두 $1$이지만, $p$진 지수함수에는 그런 주기가 없습니다.
:::
