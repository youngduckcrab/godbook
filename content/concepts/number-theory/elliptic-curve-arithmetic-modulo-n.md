---
title: 법 N 에서의 덧셈 공식
title_en: The Addition Formulas Modulo N
aliases: [법 N 의 타원곡선 계산, 법 N 의 현과 접선 계산, elliptic curve arithmetic modulo N, addition formulas modulo a composite number]
kind: proposition
field: number-theory
msc: ["11Y05", "11G20", "14H52"]
level: undergrad
proof: full
summary: 6 과 서로소인 정수 N 에 대하여, 타원곡선의 덧셈 공식을 법 N 의 정수로 계산하는 두 계산(접선 계산과 현 계산)을 정한다. 분모가 N 과 서로소일 때만 값이 정해지고, 그 값은 다시 법 N 에서 방정식을 만족하며, N 의 각 소인수 p 로 옮기면 원소가 p 개인 체 위의 점의 합이 된다. 분모가 N 과 서로소가 아닐 때는 분모와 N 의 최대공약수가 N 의 약수를 주고, p 가 그 최대공약수를 나누는 것은 법 p 로 옮긴 두 점의 합이 무한원점이거나 두 점의 x좌표가 같을 때이다.
requires: [prime-number, divisibility, divisibility-is-transitive, greatest-common-divisor, common-divisor-divides-gcd, euclids-lemma, prime-factorization-exists, division-theorem, residues-modulo-n, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, inverse-modulo-n, integers-modulo-n, power-in-a-group, ring-examples, finite-products-in-a-commutative-ring, finite-integral-domain-is-a-field, characteristic-of-a-ring, elliptic-curve, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.2절 The Group Structure on an Elliptic Curve, Algorithm 6.2.1 (p.126); 6.3.3 소절 Lenstra's Elliptic Curve Factorization Method, Algorithm 6.3.10 의 3단계 (p.133); 6.3.4 소절 Examples (p.134); 6.3.5 소절 A Heuristic Explanation (p.135)"
    checked: original
    note: "Algorithm 6.3.10 의 3단계는 Algorithm 6.2.1 의 3단계에서 분모가 N 과 서로소가 아니면 그 분모와 N 의 최대공약수를 구하라고 한다. 6.3.5 소절은 'We will not define E(Z/NZ) when N is composite' 라 하고, 서로 다른 소수의 곱인 N 에 대하여 E(Z/NZ) 가 E(Z/p_iZ) 들의 곱처럼 행동한다는 설명을 따옴표를 붙여 발견적으로만 적는다. 이 항목도 법 N 의 점의 집합을 군으로 정의하지 않으며, (2)–(4)는 그 설명 가운데 이 사이트가 증명할 수 있는 부분을 소인수마다 진술한 것이다. 출처의 Algorithm 6.2.1 은 2단계에서 x₁ = x₂, y₁ = −y₂ 이면 R = O 로 끝내는데, 이 항목의 현 계산은 x좌표가 법 N 으로 같으면 분모와 N 의 최대공약수가 N 이 되어 멈춘다. 6.3.4 소절에서 x₁ − x₂ = 1414 와 5959 의 최대공약수로 101 을 얻는 것은 (5)의 멈춤 값의 예이다. 출처는 N 이 6 과 서로소라고 가정하지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$N \ge 2$가 정수이고 $\gcd(N, 6) = 1$이라 하자. $a$, $b$가 정수이고 $\gcd(4a^3 + 27b^2, N) = 1$이라 하자. $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이고, $\gcd(0, N) = N$이다. 합동은 [[congruence-modulo-n|합동]]의 것이다.

**법 $N$ 점.** 정수의 순서쌍 $(x, y)$가 $y^2 \equiv x^3 + ax + b \pmod N$을 만족하면 $(x, y)$를 $(a, b)$의 **법 $N$ 점**이라 한다.

**접선 계산.** $P_1 = (x_1, y_1)$이 법 $N$ 점이라 하자. 정수 $d = 2y_1$을 이 계산의 **분모**라 한다. $\gcd(d, N) = 1$이면 $du \equiv 1 \pmod N$인 정수 $u$를 하나 잡고([[inverse-modulo-n|법 n에 대한 역원]]) $\lambda = (3x_1^2 + a)u$로 둔다. $\lambda^2 - 2x_1$을 $N$으로 나눈 [[division-theorem|나머지]]를 $x_3$, $-y_1 - \lambda(x_3 - x_1)$을 $N$으로 나눈 나머지를 $y_3$이라 하고, 순서쌍 $(x_3, y_3)$을 $\operatorname{Tan}_N(P_1)$로 쓴다. $\gcd(d, N) \ne 1$이면 이 계산은 **멈춘다**고 하고, $\operatorname{Tan}_N(P_1)$은 정하지 않는다.

**현 계산.** $P_1 = (x_1, y_1)$과 $P_2 = (x_2, y_2)$가 법 $N$ 점이라 하자. 정수 $d = x_2 - x_1$을 이 계산의 분모라 한다. $\gcd(d, N) = 1$이면 $du \equiv 1 \pmod N$인 정수 $u$를 하나 잡고 $\lambda = (y_2 - y_1)u$로 둔다. $\lambda^2 - x_1 - x_2$를 $N$으로 나눈 나머지를 $x_3$, $-y_1 - \lambda(x_3 - x_1)$을 $N$으로 나눈 나머지를 $y_3$이라 하고, $(x_3, y_3)$을 $\operatorname{Ch}_N(P_1, P_2)$로 쓴다. $\gcd(d, N) \ne 1$이면 이 계산은 멈춘다.

계산이 멈출 때 $\gcd(d, N)$을 그 계산의 **멈춤 값**이라 한다.

**법 $p$로 옮기기.** $p$가 $p \mid N$인 [[prime-number|소수]]이면, $\mathbb{Z}_p$의 원소인 정수 $k$의 동치류를 $[k]_p$로 쓰고([[integers-modulo-n|법 n의 정수]]), 정수의 순서쌍 $P = (x, y)$에 대하여 $\rho_p(P) = ([x]_p, [y]_p)$로 쓴다. 타원곡선, $E_{a,b}(\mathbb{Z}_p)$, $\mathbf{o}$, $-P$, 두 점의 합은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 것이다.

다음이 성립한다.

1. (값이 하나로 정해진다) 접선 계산과 현 계산이 멈추지 않으면 그 값은 $u$를 어떻게 잡든 같고, 두 좌표는 $0$ 이상 $N - 1$ 이하인 정수이다.
2. (값은 다시 법 $N$ 점이다) 접선 계산이나 현 계산이 멈추지 않으면 그 값은 $(a, b)$의 법 $N$ 점이다.
3. (법 $p$로 옮기면 덧셈) $p$가 $p \mid N$인 소수라 하자. 그러면 $p \ge 5$이고, $([a]_p, [b]_p)$는 $\mathbb{Z}_p$ 위의 타원곡선이며, 법 $N$ 점 $P$에 대하여 $\rho_p(P)$는 $E_{[a]_p, [b]_p}(\mathbb{Z}_p)$의 좌표를 갖는 점이다. 또 접선 계산이 멈추지 않으면
   $$
   \begin{aligned}
   &\rho_p(\operatorname{Tan}_N(P_1)) \\
   &\quad = \rho_p(P_1) + \rho_p(P_1)
   \end{aligned}
   $$
   이고, 현 계산이 멈추지 않으면
   $$
   \begin{aligned}
   &\rho_p(\operatorname{Ch}_N(P_1, P_2)) \\
   &\quad = \rho_p(P_1) + \rho_p(P_2)
   \end{aligned}
   $$
   이다. 특히 이 두 합은 $\mathbf{o}$가 아니다.
4. (분모와 법 $p$) $p$가 $p \mid N$인 소수라 하자.
   - (i) 접선 계산에서 $p \mid 2y_1$인 것은 정확히 $\rho_p(P_1) + \rho_p(P_1) = \mathbf{o}$일 때이다.
   - (ii) 현 계산에서 $p \mid x_2 - x_1$인 것은 정확히 $\rho_p(P_2) = \rho_p(P_1)$이거나 $\rho_p(P_2) = -\rho_p(P_1)$일 때이다. 또 $\rho_p(P_1) + \rho_p(P_2) = \mathbf{o}$인 것은 정확히 $\rho_p(P_2) = -\rho_p(P_1)$일 때이고, 그때 $p \mid x_2 - x_1$이다.
5. (멈춤 값) 계산의 분모를 $d$, $g = \gcd(d, N)$이라 하자. 계산이 멈추는 것은 정확히 $N$의 어떤 소인수 $p$가 $p \mid d$일 때이고, 그런 소수 $p$는 모두 $g$를 나눈다. 멈추면 $g$는 $1 < g \le N$인 $N$의 약수이고, $g = N$인 것은 정확히 $N \mid d$일 때이다.
6. ($N$이 소수일 때) $N$이 소수이면 계산이 멈출 때의 멈춤 값은 언제나 $N$이다.
:::

:::english
Let $N \ge 2$ be an integer with $\gcd(N, 6) = 1$, and let $a$, $b$ be integers with $\gcd(4a^3 + 27b^2, N) = 1$. Note $\gcd(0, N) = N$.

**Points modulo $N$.** A pair of integers $(x, y)$ with $y^2 \equiv x^3 + ax + b \pmod N$ is called a **point modulo $N$** of $(a, b)$.

**Tangent computation.** Let $P_1 = (x_1, y_1)$ be a point modulo $N$, and call $d = 2y_1$ the **denominator**. If $\gcd(d, N) = 1$, choose an integer $u$ with $du \equiv 1 \pmod N$ and put $\lambda = (3x_1^2 + a)u$; let $x_3$ be the remainder of $\lambda^2 - 2x_1$ on division by $N$ and $y_3$ the remainder of $-y_1 - \lambda(x_3 - x_1)$, and write $\operatorname{Tan}_N(P_1) = (x_3, y_3)$. If $\gcd(d, N) \ne 1$, the computation **stops** and $\operatorname{Tan}_N(P_1)$ is not defined.

**Chord computation.** Let $P_1 = (x_1, y_1)$ and $P_2 = (x_2, y_2)$ be points modulo $N$, with denominator $d = x_2 - x_1$. If $\gcd(d, N) = 1$, choose $u$ with $du \equiv 1 \pmod N$, put $\lambda = (y_2 - y_1)u$, let $x_3$ and $y_3$ be the remainders of $\lambda^2 - x_1 - x_2$ and $-y_1 - \lambda(x_3 - x_1)$, and write $\operatorname{Ch}_N(P_1, P_2) = (x_3, y_3)$. Otherwise the computation stops.

When a computation stops, $\gcd(d, N)$ is called its **stopping value**.

**Reducing modulo $p$.** For a prime $p \mid N$ write $[k]_p \in \mathbb{Z}_p$ for the class of an integer $k$, and $\rho_p(P) = ([x]_p, [y]_p)$ for a pair of integers $P = (x, y)$.

1. (Well defined) If a tangent or chord computation does not stop, its value does not depend on the choice of $u$, and both coordinates are integers between $0$ and $N - 1$.
2. (Values are points modulo $N$) If a tangent or chord computation does not stop, its value is a point modulo $N$ of $(a, b)$.
3. (Reduction is addition) Let $p$ be a prime with $p \mid N$. Then $p \ge 5$, $([a]_p, [b]_p)$ is an elliptic curve over $\mathbb{Z}_p$, and $\rho_p(P)$ is a point with coordinates of $E_{[a]_p, [b]_p}(\mathbb{Z}_p)$ for every point $P$ modulo $N$. If the tangent computation does not stop, $\rho_p(\operatorname{Tan}_N(P_1)) = \rho_p(P_1) + \rho_p(P_1)$; if the chord computation does not stop, $\rho_p(\operatorname{Ch}_N(P_1, P_2)) = \rho_p(P_1) + \rho_p(P_2)$. In particular these sums are not $\mathbf{o}$.
4. (Denominators and reduction) Let $p$ be a prime with $p \mid N$. (i) In the tangent computation, $p \mid 2y_1$ exactly when $\rho_p(P_1) + \rho_p(P_1) = \mathbf{o}$. (ii) In the chord computation, $p \mid x_2 - x_1$ exactly when $\rho_p(P_2) = \rho_p(P_1)$ or $\rho_p(P_2) = -\rho_p(P_1)$; moreover $\rho_p(P_1) + \rho_p(P_2) = \mathbf{o}$ exactly when $\rho_p(P_2) = -\rho_p(P_1)$, and then $p \mid x_2 - x_1$.
5. (Stopping value) Let $d$ be the denominator and $g = \gcd(d, N)$. The computation stops exactly when some prime factor $p$ of $N$ divides $d$, and every such $p$ divides $g$. If it stops, $g$ is a divisor of $N$ with $1 < g \le N$, and $g = N$ exactly when $N \mid d$.
6. (Prime $N$) If $N$ is prime, the stopping value of a computation that stops is always $N$.
:::

## 직관

타원곡선의 덧셈 공식은 덧셈, 뺄셈, 곱셈과 나눗셈 한 번으로 되어 있습니다. 법 $N$의 정수로는 앞의 셋을 언제나 할 수 있고, 나눗셈은 분모가 $N$과 서로소일 때만 할 수 있습니다. 그래서 공식을 법 $N$으로 그대로 계산해 보다가 분모가 $N$과 서로소가 아니면 멈추기로 합니다. 이 항목은 그 계산이 무엇을 하는지를 정확히 적습니다.

$N$이 합성수이면 법 $N$의 점들이 군을 이룬다고 말할 수 없지만, $N$의 소인수 $p$ 하나만 보면 이야기가 깨끗합니다. 법 $N$으로 한 계산을 법 $p$로 줄이면 원소가 $p$개인 체 위에서 한 계산과 같고, 그것은 진짜 군의 덧셈입니다((3)). 계산이 멈추는 것은 어느 소인수 $p$에서 분모가 $0$이 될 때이고, 그것은 법 $p$에서 두 점의 합이 무한원점이거나 현 계산에 같은 점이 두 번 들어간 경우입니다((4)). 분모가 소인수 $p$로는 나누어떨어지고 다른 소인수 $p'$으로는 나누어떨어지지 않으면, 분모와 $N$의 최대공약수가 $p$는 품고 $p'$은 품지 않아 $1$도 $N$도 아닌 약수가 됩니다. 렌스트라의 소인수분해는 이것을 씁니다.

(2)는 소인수로 나누어 보지 않고 직접 증명합니다. $N$이 $25$처럼 제곱 인수를 가지면 "모든 소인수 $p$에서 방정식이 성립한다"는 것으로는 "법 $N$으로 성립한다"는 것이 나오지 않기 때문입니다.

## 증명

:::idea
(2)는 정수 $t$마다 성립하는 다항식 등식 하나로, 셋째 근이 법 $N$으로 방정식을 만족함을 보인다. (3)과 (4)는 합동을 법 $p$로 줄이고 체 $\mathbb{Z}_p$ 위의 덧셈의 정의와 대조한다.
:::

:::hint
$\nu = y_1 - \lambda x_1$, $h(t) = t^3 + at + b - (\lambda t + \nu)^2$, $s = \lambda^2 - x_1 - x_2$라 하면(접선 계산은 $x_2 = x_1$) $h(t) - h(x_1)$은 $t - x_1$로 나누어떨어진다. 그 몫에서 다시 $t - x_2$를 떼어 내 보라.
:::

:::proof
아래에서 $\equiv$는 따로 적지 않으면 $\pmod N$이다. 합동끼리 더하고 빼고 곱해도 되는 것은 [[congruence-arithmetic|합동의 계산]]의 (1), (2), (4), (5)이고, 추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 (3)이다. 접선 계산은 $P_2 = P_1$, 곧 $x_2 = x_1$, $y_2 = y_1$로 두고 현 계산과 함께 다룬다.

**1의 증명.** $u$와 $u'$이 둘 다 $du \equiv du' \equiv 1$을 만족하면 [[inverse-modulo-n|법 n에 대한 역원]]의 (2)에 의해 $u \equiv u'$이고, 따라서 두 $\lambda$는 법 $N$으로 합동이다. 그러면 $\lambda^2 - x_1 - x_2$도 법 $N$으로 합동이고, [[residues-modulo-n|법 n에 대한 나머지]]의 (2)에 의해 $x_3$이 같다. 같은 까닭으로 $y_3$도 같다. 나머지이므로 $0$ 이상 $N - 1$ 이하이다.

**2의 증명.** 두 계산 모두 $\lambda d \equiv$ (분자)이다. 곧 현 계산에서는 $\lambda(x_2 - x_1) \equiv y_2 - y_1$이고, 접선 계산에서는 $2\lambda y_1 \equiv 3x_1^2 + a$이다. $\nu = y_1 - \lambda x_1$, $s = \lambda^2 - x_1 - x_2$로 두고, 정수 $t$에 대하여
$$
\begin{aligned}
h(t) &= t^3 + at + b - (\lambda t + \nu)^2, \\
k(t) &= t^2 + x_1 t + x_1^2 + a \\
&\qquad - \lambda^2 (t + x_1) - 2\lambda\nu
\end{aligned}
$$
라 하자. 정수의 계산으로 전개하면 모든 정수 $t$에서
$$
\begin{aligned}
h(t) - h(x_1) &= (t - x_1)\,k(t), \\
k(t) - k(x_2) &= (t - x_2)(t - s)
\end{aligned}
$$
이다. 첫 등식은 $t^3 - x_1^3 = (t - x_1)(t^2 + x_1 t + x_1^2)$와 $(\lambda t + \nu)^2 - (\lambda x_1 + \nu)^2 = (t - x_1)\lambda\bigl(\lambda(t + x_1) + 2\nu\bigr)$에서, 둘째 등식은 $k(t) - k(x_2) = (t - x_2)(t + x_2 + x_1 - \lambda^2)$에서 나온다. 두 등식을 합치면 모든 정수 $t$에서
$$
\begin{aligned}
h(t) &= h(x_1) + (t - x_1)\,k(x_2) \\
&\qquad + (t - x_1)(t - x_2)(t - s)
\end{aligned}
$$
이다. 이 등식을 아래에서 **세 항 등식**이라 부른다.

$\lambda x_1 + \nu = y_1$이므로 $h(x_1) = x_1^3 + ax_1 + b - y_1^2$이고, $P_1$이 법 $N$ 점이므로 $h(x_1) \equiv 0$이다. 다음으로 $k(x_2) \equiv 0$을 보인다.

- 현 계산: $\lambda x_2 + \nu = y_1 + \lambda(x_2 - x_1) \equiv y_2$이므로 $h(x_2) \equiv x_2^3 + ax_2 + b - y_2^2 \equiv 0$이다. 세 항 등식에 $t = x_2$를 넣으면 $h(x_2) = h(x_1) + (x_2 - x_1)k(x_2)$이므로 $(x_2 - x_1)k(x_2) \equiv 0$이다. 양쪽에 $u$를 곱하면 $u(x_2 - x_1) \equiv 1$이므로 $k(x_2) \equiv 0$이다.
- 접선 계산: $x_2 = x_1$이므로 $k(x_2) = 3x_1^2 + a - 2\lambda(\lambda x_1 + \nu) = 3x_1^2 + a - 2\lambda y_1 \equiv 0$이다.

이제 세 항 등식에 $t = s$를 넣으면 $h(s) = h(x_1) + (s - x_1)k(x_2) \equiv 0$이다. $x_3 \equiv s$이므로 합동의 계산의 (5)와 (1), (2)에 의해 $h(x_3) \equiv h(s) \equiv 0$이다. 또 $y_3 \equiv -y_1 - \lambda(x_3 - x_1) = -(\lambda x_3 + \nu)$이므로 $y_3^2 \equiv (\lambda x_3 + \nu)^2$이고, $h(x_3) \equiv 0$에 의해 $y_3^2 \equiv x_3^3 + ax_3 + b$이다. 곧 $(x_3, y_3)$은 법 $N$ 점이다.

**3의 증명.** $p \mid N$이고 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $N$의 배수는 $p$의 배수이므로, 법 $N$의 합동은 법 $p$의 합동이다. $p \mid 6$이면 $p$는 $N$과 $6$의 공약수이고 [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해 $p \mid \gcd(N, 6) = 1$이 되어 $p \ge 2$에 어긋난다. 따라서 $p \ne 2, 3$이고 $p \ge 5$이다. 같은 까닭으로 $p \nmid 4a^3 + 27b^2$이다.

$\mathbb{Z}_p$는 [[finite-integral-domain-is-a-field|체]]이고 표수가 $p$이므로([[characteristic-of-a-ring|환의 표수]]의 (4)) $2$도 $3$도 아니다. [[integers-modulo-n|법 n의 정수]]의 (2), [[power-in-a-group|군의 거듭제곱]]의 (7), [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)에 의해 $\mathbb{Z}_p$의 합, 곱, 거듭제곱, 정수배는 정수에서 계산하고 동치류를 잡은 것과 같다. 그래서 $4[a]_p^3 + 27[b]_p^2 = [4a^3 + 27b^2]_p \ne [0]_p$이고 $([a]_p, [b]_p)$는 타원곡선이다. 법 $N$ 점 $(x, y)$는 $y^2 \equiv x^3 + ax + b \pmod p$이므로 $[y]_p^2 = [x]_p^3 + [a]_p[x]_p + [b]_p$이고, $\rho_p(x, y)$는 좌표를 갖는 점이다.

현 계산이 멈추지 않는다고 하자. $p \mid x_2 - x_1$이면 $p$가 $x_2 - x_1$과 $N$의 공약수가 되어 $p \mid \gcd(x_2 - x_1, N) = 1$이므로, $p \nmid x_2 - x_1$이고 $[x_1]_p \ne [x_2]_p$이다. $-\rho_p(P_1)$의 $x$좌표는 $[x_1]_p$이므로 $\rho_p(P_2) \ne -\rho_p(P_1)$이고, 타원곡선의 덧셈의 (다)에 의해 $\rho_p(P_1) + \rho_p(P_2)$는 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]의 기울기 $\lambda' = ([y_2]_p - [y_1]_p)([x_2]_p - [x_1]_p)^{-1}$로 정해지는 좌표를 갖는 점이다. $(x_2 - x_1)u \equiv 1 \pmod p$이므로 $[u]_p = ([x_2]_p - [x_1]_p)^{-1}$이고 $\lambda' = [(y_2 - y_1)u]_p = [\lambda]_p$이다. 그러면 합의 $x$좌표는 $[\lambda]_p^2 - [x_1]_p - [x_2]_p = [\lambda^2 - x_1 - x_2]_p = [x_3]_p$이고, $y$좌표는 $-[y_1]_p - [\lambda]_p([x_3]_p - [x_1]_p) = [y_3]_p$이다.

접선 계산이 멈추지 않는다고 하자. 같은 까닭으로 $p \nmid 2y_1$이고, $p \mid y_1$이면 $p \mid 2y_1$이므로 $[y_1]_p \ne [0]_p$이다. [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (3)에 의해 $\rho_p(P_1) \ne -\rho_p(P_1)$이고, 덧셈의 (다)에서 기울기는 $(3[x_1]_p^2 + [a]_p)(2[y_1]_p)^{-1}$이다. $2y_1 u \equiv 1 \pmod p$이므로 이것은 $[\lambda]_p$이고, 나머지는 현 계산과 같다($x_2 = x_1$).

두 경우 모두 합은 좌표를 갖는 점 $\rho_p(x_3, y_3)$이므로 $\mathbf{o}$가 아니다.

**4의 증명.** (i) $p \ne 2$이므로 $p \nmid 2$이고, [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid 2y_1$인 것은 정확히 $p \mid y_1$일 때, 곧 $[y_1]_p = [0]_p$일 때이다. 타원곡선의 점과 무한원점의 (3)에 의해 이것은 $\rho_p(P_1) = -\rho_p(P_1)$과 같고, 타원곡선의 덧셈의 (3)에 의해 $\rho_p(P_1) + \rho_p(P_1) = \mathbf{o}$와 같다.

(ii) $p \mid x_2 - x_1$인 것은 정확히 $\rho_p(P_1)$과 $\rho_p(P_2)$의 $x$좌표가 같을 때이고, 타원곡선의 점과 무한원점의 (2)에 의해 이것은 $\rho_p(P_2) = \pm\rho_p(P_1)$과 같다. 둘째 문장은 타원곡선의 덧셈의 (3)이고, 그때 $\rho_p(P_2) = -\rho_p(P_1)$이므로 첫 문장에 의해 $p \mid x_2 - x_1$이다.

**5의 증명.** $g$는 $N$의 양의 약수이다. $g > 1$이면 [[prime-factorization-exists|소인수분해가 존재하므로]] $g$를 나누는 소수 $p$가 있고, 나누어떨어짐의 추이성에 의해 $p \mid N$, $p \mid d$이다. 거꾸로 $N$의 소인수 $p$가 $p \mid d$이면 공약수는 최대공약수를 나눈다에 의해 $p \mid g$이고 $g > 1$이다. 따라서 계산이 멈추는 것, 곧 $g \ne 1$인 것은 정확히 그런 $p$가 있을 때이다. $g$는 $N$의 양의 약수이므로 $g \le N$이고, $g = N$인 것은 정확히 $N$이 $d$와 $N$의 공약수일 때, 곧 $N \mid d$일 때이다.

**6의 증명.** $N$이 소수이면 그 양의 약수는 $1$과 $N$뿐이고, (5)에 의해 멈춤 값은 $1$보다 크므로 $N$이다.
:::

## 예시와 반례

:::example[법 35 에서 멈추지 않는 접선 계산]
$N = 35$, $(a, b) = (6, 1)$이라 합시다. $4 \cdot 216 + 27 = 891 = 3^4 \cdot 11$이므로 $\gcd(891, 35) = 1$입니다. $P_1 = (0, 1)$은 $1 \equiv 0 + 0 + 1$이므로 법 $35$ 점입니다. 분모는 $2$이고 $2 \cdot 18 = 36 \equiv 1$이므로 $u = 18$, $\lambda = 6 \cdot 18 = 108 \equiv 3$입니다. $x_3$은 $9 - 0 = 9$, $y_3$은 $-1 - 3 \cdot 9 = -28$의 나머지 $7$이므로 $\operatorname{Tan}_{35}(P_1) = (9, 7)$입니다. 실제로 $9^3 + 6 \cdot 9 + 1 = 784 = 22 \cdot 35 + 14$이고 $7^2 = 49 = 35 + 14$이어서 법 $35$ 점입니다. 법 $7$로 옮기면 $(2, 0)$이므로 $\rho_7(P_1) + \rho_7(P_1)$은 $y$좌표가 $0$인 점이고, 거기서 다시 접선 계산을 하면 분모 $2 \cdot 7 = 14$가 $7$로 나누어떨어져 멈춥니다.
:::

:::example[법 25 에서 소인수 하나만으로 얻는 약수]
$N = 25$, $(a, b) = (1, 1)$에서 $P_1 = (0, 1)$, $P_2 = (10, 19)$는 법 $25$ 점입니다($10^3 + 10 + 1 = 1011 = 40 \cdot 25 + 11$, $19^2 = 361 = 14 \cdot 25 + 11$). 현 계산의 분모 $10$은 $\gcd(10, 25) = 5$여서 멈추고 멈춤 값은 $5$입니다. $N$의 소인수는 $5$ 하나뿐이고 그것이 분모를 나누는데도 $25 \nmid 10$이므로 멈춤 값은 $N$이 아닙니다. 법 $5$로 옮기면 $\rho_5(P_2) = (0, 4) = -\rho_5(P_1)$입니다.
:::

:::counterexample[모든 소인수에서 무한원점이 되는 현 계산]
$N = 35$, $(a, b) = (0, 1)$에서 $P_1 = (0, 1)$과 $P_2 = (0, 34)$는 법 $35$ 점입니다. 현 계산의 분모는 $0$이고 $\gcd(0, 35) = 35$이므로 멈춤 값은 $N$ 자신이어서 약수를 주지 않습니다. 법 $5$와 법 $7$ 모두에서 $\rho_p(P_2) = -\rho_p(P_1)$이고 합이 $\mathbf{o}$입니다.
:::

## 확인 질문

:::check[(2)의 증명에서 현 계산의 $k(x_2) \equiv 0$을 얻을 때 분모가 $N$과 서로소라는 가정은 어디에 쓰였습니까?]
$(x_2 - x_1)k(x_2) \equiv 0$에서 $k(x_2) \equiv 0$으로 넘어갈 때 양쪽에 $u$를 곱했습니다. $u$가 있으려면 $\gcd(x_2 - x_1, N) = 1$이어야 합니다. 예를 들어 $N = 25$이고 $x_2 - x_1 = 5$이면 $5k \equiv 0 \pmod{25}$인 $k$는 $5$의 배수이면 되므로 $k \equiv 0$이 따라 나오지 않습니다.
:::

:::check[$N$이 소수 $p$일 때 현 계산이 멈추지 않는 것은 언제입니까?]
(4)의 (ii)와 (5)에 의해 정확히 $\rho_p(P_2) \ne \pm\rho_p(P_1)$일 때, 곧 법 $p$로 본 두 점이 같지도 부호가 반대이지도 않을 때입니다. 그때 (3)에 의해 값은 원소가 $p$개인 체 위의 두 점의 합입니다. 두 점이 같을 때는 현 계산 대신 접선 계산을 써야 합니다.
:::
