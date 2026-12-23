---
title: 국소에서 나타내는 값 가까이의 유리수 값
title_en: Rational Values Near Local Values
aliases: [두 변수 이차형식의 값의 근사, approximating local values by rational values, openness of values of a binary form]
kind: theorem
field: number-theory
msc: ["11E12", "11E08", "11J61"]
level: undergrad
summary: 유리수 계수의 두 변수 대각형이 유한 개의 소수마다 p진수에서 나타내는 값이 하나씩 주어지고 실수에서 나타내는 부호가 주어지면, 그 값들과 제곱을 곱한 만큼만 다르고 부호도 맞는 유리수를 두 유리수에서의 값으로 얻을 수 있다. 증명은 동시 근사 정리를 좌표마다 한 번씩 쓴다.
proof: full
requires: [prime-number, rational-numbers-field, exponent-of-a-prime-in-a-rational-number, archimedean-property, bernoulli-inequality, finite-preimages-lemma, non-archimedean-absolute-value, p-adic-numbers, completeness-of-p-adic-numbers, simultaneous-approximation-in-the-rationals, squares-in-p-adic-numbers, squares-in-2-adic-numbers, diagonalization-of-quadratic-forms, isotropic-quadratic-form, real-quadratic-forms-up-to-equivalence, locally-isotropic-everywhere, prime-with-prescribed-local-classes]
sources:
  - ref: jayyswan-hasse-minkowski-lean
    loc: "isSquare_div_of_close_real, isSquare_div_of_close_padic, isSquare_div_of_close_padic_two, HasseMinkowski/HighRank.lean:134–170; exists_rat_close_vec', 329–350; wss_pair_close, 363–395; exists_rat_value_close, 574–745; approximation', HasseMinkowski/RatApproximation.lean:179–324"
    checked: original
    note: "exists_rat_value_close 가 (2)와 같은 진술이다. 출처는 비가 제곱이라는 결론을 소수마다, 그리고 실수에서 적는다. 출처는 좌표가 가까우면 값이 가깝다는 어림(wss_pair_close)을 노름의 삼각부등식으로 하고, 이 항목은 p진 절댓값에서 강한 삼각부등식으로 한다. 출처는 근사 정리를 p진수인 목표에 바로 쓰고, 이 항목은 p진수를 먼저 유리수로 어림한 다음 유리수를 목표로 하는 동시 근사 정리를 쓴다."
  - ref: hasse-principle-blueprint
    loc: "Hasse--Minkowski 절, Lemma isotr_of_five_le_rk 의 증명, blueprint/src/quadratic_forms.tex:474–479"
    checked: original
    note: "증명의 이 부분에서 출처는 제곱의 집합이 열린집합이라는 것과 근사 정리를 합쳐, 유리수 x₁, x₂ 에서의 값 c 가 곳마다 정한 c_v 와 제곱을 곱한 만큼만 다르게 할 수 있다고 적는다. (2)와 같은 말이고 자세한 어림은 적지 않는다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.1 의 증명의 n > 4 인 부분, p.74–75"
    checked: original
    note: "출처도 유한 개의 곳에서 정한 좌표에 가까운 유리수 좌표를 약한 근사 정리로 찾고, 값이 충분히 가까우면 제곱을 곱한 만큼만 다르다는 것을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a$, $b$가 $0$이 아닌 [[rational-numbers-field|유리수]]라 하고, $h = \mathsf{q}[a, b]$라 하자. 대각형은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이고 $h(x, y) = ax^2 + by^2$이다. [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$와 $|\cdot|_p$, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 그 항목의 것이고, $\mathbb{Q}_p$나 $\mathbb{R}$에서 $e$를 나타낸다는 말은 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 뜻이다. "$\mathbb{Q}_p$에서 같은 종류"는 [[prime-with-prescribed-local-classes|유한 개의 소수에서 종류를 정한 정수]]의 것이다. 곧 $0$이 아닌 $x, x' \in \mathbb{Q}_p$가 같은 종류인 것은 정확히 $x' = xy^2$인 $y \in \mathbb{Q}_p$가 있을 때이다.

1. (가까운 점에서는 같은 종류) $p$가 [[prime-number|소수]]이고 $x_0, y_0 \in \mathbb{Q}_p$이며 $h(x_0, y_0) \ne 0$이라 하자. 다음을 만족하는 자연수 $K$가 있다. $|x - x_0|_p \le p^{-K}$이고 $|y - y_0|_p \le p^{-K}$인 모든 $x, y \in \mathbb{Q}_p$에 대하여, $h(x, y) \ne 0$이고 $h(x, y)$는 $h(x_0, y_0)$과 $\mathbb{Q}_p$에서 같은 종류이다.
2. (유리수 값) $s \ge 0$이 정수이고 $p_1, \dots, p_s$가 서로 다른 소수의 열이며, $1 \le i \le s$인 $i$마다 $0$이 아닌 $e_i \in \mathbb{Q}_{p_i}$가 주어졌고 $h$가 $\mathbb{Q}_{p_i}$에서 $e_i$를 나타낸다고 하자. $\sigma$는 $1$이거나 $-1$이고 $h$가 $\mathbb{R}$에서 $\sigma$를 나타낸다고 하자. 그러면 다음을 모두 만족하는 유리수 $x$, $y$가 있다.
   - (i) $h(x, y) \ne 0$이고, $\sigma = 1$이면 $h(x, y) > 0$, $\sigma = -1$이면 $h(x, y) < 0$이다.
   - (ii) $1 \le i \le s$인 모든 $i$에서 $h(x, y)$는 $e_i$와 $\mathbb{Q}_{p_i}$에서 같은 종류이다.
:::

:::english
Let $a$, $b$ be nonzero rational numbers and let $h = \mathsf{q}[a, b]$, a diagonal form, so that $h(x, y) = ax^2 + by^2$. The field $\mathbb{Q}_p$, the absolute value $|\cdot|_p$ and the convention of reading rational numbers as elements of $\mathbb{Q}_p$ are those of the entry on $p$-adic numbers, and representing $e$ over $\mathbb{Q}_p$ or over $\mathbb{R}$ is meant as defined in the entry on everywhere locally isotropic forms. "Of the same class in $\mathbb{Q}_p$" is that of the entry on integers with prescribed classes. That is, nonzero $x, x' \in \mathbb{Q}_p$ are of the same class if and only if there is $y \in \mathbb{Q}_p$ with $x' = xy^2$.

1. (Same class at nearby points) Let $p$ be a prime, let $x_0, y_0 \in \mathbb{Q}_p$, and suppose that $h(x_0, y_0) \ne 0$. There is a natural number $K$ with the following property. For all $x, y \in \mathbb{Q}_p$ with $|x - x_0|_p \le p^{-K}$ and $|y - y_0|_p \le p^{-K}$, we have $h(x, y) \ne 0$, and $h(x, y)$ is of the same class as $h(x_0, y_0)$ in $\mathbb{Q}_p$.
2. (Rational values) Let $s \ge 0$ be an integer, let $p_1, \dots, p_s$ be a list of distinct primes, and for each $i$ with $1 \le i \le s$ let a nonzero $e_i \in \mathbb{Q}_{p_i}$ be given that $h$ represents over $\mathbb{Q}_{p_i}$. Let $\sigma$ be $1$ or $-1$, and suppose that $h$ represents $\sigma$ over $\mathbb{R}$. Then there are rational numbers $x$, $y$ satisfying all of the following.
   - (i) $h(x, y) \ne 0$, with $h(x, y) > 0$ if $\sigma = 1$ and $h(x, y) < 0$ if $\sigma = -1$.
   - (ii) For every $i$ with $1 \le i \le s$, $h(x, y)$ is of the same class as $e_i$ in $\mathbb{Q}_{p_i}$.
:::

## 직관

$\mathbb{Q}_2$에서는 $h$의 값이 $5$이고 $\mathbb{Q}_3$에서는 $1$인 점을 따로 찾았다고 합시다. 두 점의 좌표는 서로 다른 체의 수입니다. 유리수 점 하나가 두 역할을 함께 할 수 있을까요? 값을 정확히 맞추라고 하면 안 됩니다. $5$이면서 $1$일 수는 없으니까요. 그러나 값의 종류만 맞추면 되고, 종류는 조금 흔들어도 바뀌지 않습니다.

그 까닭은 $1$에 가까운 $p$진수가 모두 제곱이라는 데 있습니다. $h(x, y)$가 $h(x_0, y_0)$에 가까우면 둘의 비가 $1$에 가깝고, 따라서 비가 제곱입니다. 이것이 (1)입니다. 실수에서 부호가 같은 두 수의 비가 양수여서 제곱인 것과 닮았습니다.

그래서 좌표를 어림하기만 하면 됩니다. [[simultaneous-approximation-in-the-rationals|ℚ 의 동시 근사 정리]]는 유리수 하나가 유한 개의 소수에서 저마다 다른 목표에 가깝고 실수로도 정한 목표에 가깝게 할 수 있다고 말합니다. 이것을 $x$에 한 번, $y$에 한 번 씁니다.

[[prime-with-prescribed-local-classes|유한 개의 소수에서 종류를 정한 정수]]와 견주어 보세요. 거기서는 종류를 맞춘 수를 아무것이나 만들었고, 그 대신 새로 생기는 소수가 하나뿐이었습니다. 여기서는 만든 수가 $h$의 유리수에서의 값이지만, 어떤 소수가 새로 생기는지는 정리가 말해 주지 않습니다.

## 증명

:::idea
(1)에서는 $h(x, y) - h(x_0, y_0)$을 $x - x_0$과 $y - y_0$으로 묶어 강한 삼각부등식으로 어림하고, 비가 $1$에 가까우면 제곱이라는 것을 쓴다. (2)에서는 소수마다 유리수 점과 허용할 거리를 하나씩 모아 유한한 열로 만들고, 동시 근사 정리를 두 좌표에 한 번씩 쓴다.
:::

:::hint
$x = x_0 + \delta$, $y = y_0 + \delta'$이라 두고 $h(x, y) - h(x_0, y_0)$을 전개하면 모든 항에 $\delta$나 $\delta'$이 있습니다.
:::

:::hint
동시 근사 정리의 목표는 유리수입니다. $p$진수인 $x_0$, $y_0$을 유리수로 바꾸어도 되는 까닭은 무엇입니까? 강한 삼각부등식을 생각해 보세요.
:::

:::hint
실수에서는 $h$가 $\sigma$를 나타내면 $a$나 $b$의 부호가 $\sigma$입니다. $a$의 부호가 $\sigma$이면 점 $(1, 0)$ 가까이에서 $h$의 부호는 어떻습니까?
:::

:::proof
**(1)의 증명.** $A = h(x_0, y_0)$이라 하자. $A \ne 0$이다. $\mathbb{R}$의 원소
$$
\begin{aligned}
C &= C_1 C_2, \\
C_1 &= |a|_p + |b|_p, \\
C_2 &= 1 + |x_0|_p + |y_0|_p
\end{aligned}
$$
는 양수이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $8C/|A|_p < K$인 자연수 $K$가 있다. [[bernoulli-inequality|베르누이 부등식]]에 의해 $p^K \ge 2^K \ge 1 + K > K$이므로
$$
C p^{-K} < \frac{1}{8}|A|_p
$$
이다. 이 $K$가 바라는 자연수임을 보인다.

$x, y \in \mathbb{Q}_p$이고 $\delta = x - x_0$, $\delta' = y - y_0$이 $|\delta|_p \le p^{-K}$, $|\delta'|_p \le p^{-K}$을 만족한다고 하자. $D = h(x, y) - A$라 하면
$$
\begin{aligned}
D ={}& a\delta(2x_0 + \delta) \\
&+ b\delta'(2y_0 + \delta')
\end{aligned}
$$
이다. $|\cdot|_p$는 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]이고(p진수체의 (2)의 (i)) $2$는 $p$진 정수이므로 $|2|_p \le 1$이다. $|\delta|_p \le 1$과 강한 삼각부등식에 의해 $|2x_0 + \delta|_p$는 $|x_0|_p$와 $1$ 가운데 작지 않은 것 이하이고, 따라서 $C_2$ 이하이다. $|2y_0 + \delta'|_p$도 $C_2$ 이하이다. 다시 강한 삼각부등식에 의해
$$
\begin{aligned}
|D|_p &\le C_1 C_2\, p^{-K} \\
&< \frac{1}{8}|A|_p
\end{aligned}
$$
이다.

$v = h(x, y)/A = 1 + D/A$라 하자. $|v - 1|_p = |D|_p/|A|_p < \dfrac{1}{8}$이다. $p$가 홀수이면 $|v - 1|_p < |1|_p$이고 $1$은 제곱이므로 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (4)에 의해 $v$는 $\mathbb{Q}_p$의 제곱이다. $p = 2$이면 $|v - 1|_2 \le \dfrac{1}{8}|1|_2$이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (6)에 의해 $v$는 $\mathbb{Q}_2$의 제곱이다. $|D|_p < |A|_p$이므로 $h(x, y) = A + D \ne 0$이다. $v = z^2$이라 하면 $h(x, y) = Az^2$이므로 $h(x, y)$는 $A$와 $\mathbb{Q}_p$에서 같은 종류이다.

**(2)의 증명.** *첫째, 소수마다 유리수 점과 거리를 모은다.* $1 \le i \le s$라 하자. 다음 조건을 만족하는 유리수 $r$, $t$와 자연수 $K$가 있음을 보인다.

- (가) $|x - r|_{p_i} \le p_i^{-K}$이고 $|y - t|_{p_i} \le p_i^{-K}$인 모든 $x, y \in \mathbb{Q}_{p_i}$에 대하여, $h(x, y) \ne 0$이고 $h(x, y)$는 $e_i$와 $\mathbb{Q}_{p_i}$에서 같은 종류이다.

$h$가 $\mathbb{Q}_{p_i}$에서 $e_i$를 나타내므로 $h(x_0, y_0) = e_i$인 $x_0, y_0 \in \mathbb{Q}_{p_i}$가 있다. (1)에서 $x_0$, $y_0$에 대한 자연수 $K$를 얻는다. [[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (2)의 (iii)에 의해 $|r - x_0|_{p_i} \le p_i^{-K}$, $|t - y_0|_{p_i} \le p_i^{-K}$인 유리수 $r$, $t$가 있다. $|x - r|_{p_i} \le p_i^{-K}$이면 강한 삼각부등식에 의해 $|x - x_0|_{p_i} \le p_i^{-K}$이고, $y$도 마찬가지이다. 따라서 (1)에 의해 (가)가 성립한다.

(가)는 정수 $i \in \{1, \dots, s\}$와 집합 $\mathbb{Q} \times \mathbb{Q} \times \mathbb{N}$의 원소 $(r, t, K)$에 관한 열린 문장이고, $i$마다 그것을 참으로 하는 $(r, t, K)$가 있음을 보였다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해, 모든 $i$에서 $(r_i, t_i, K_i)$가 (가)를 만족하는 길이 $s$인 열
$$
(r_1, t_1, K_1), \dots, (r_s, t_s, K_s)
$$
가 있다. $s = 0$이면 빈 열이다. $K = 1 + K_1 + \cdots + K_s$라 하자. $K$는 자연수이고 모든 $i$에서 $K \ge K_i$이다.

*둘째, 실수의 조건을 정한다.* $h$가 $\mathbb{R}$에서 $\sigma$를 나타내므로, [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (5)와 (1)에 의해 $a$, $b$ 가운데 부호가 $\sigma$와 같은 것이 있다. 곧 $\sigma a > 0$이거나 $\sigma b > 0$이다. $\sigma a > 0$인 경우를 먼저 본다. $a_0 = 1$, $b_0 = 0$으로 두고, $1$과 $|a|/|b|$ 가운데 크지 않은 것을 $2$로 나눈 양의 실수를 $\varepsilon$이라 하자. $x$, $y$가 실수이고 $|x - 1| < \varepsilon$, $|y| < \varepsilon$이면, $\varepsilon \le \dfrac{1}{2}$에서 $x > \dfrac{1}{2}$이고 $x^2 > \dfrac{1}{4}$이며
$$
\begin{aligned}
|b|\,y^2 &\le |b|\,\varepsilon^2 \\
&\le |b| \cdot \frac{1}{2} \cdot \frac{|a|}{2|b|} \\
&= \frac{|a|}{4}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
\sigma h(x, y) &\ge |a|x^2 - |b|y^2 \\
&> \frac{|a|}{4} - \frac{|a|}{4} = 0
\end{aligned}
$$
이다. $\sigma a > 0$이 아니면 $\sigma b > 0$이다. 이때는 $a_0 = 0$, $b_0 = 1$로 두고 $a$와 $b$, $x$와 $y$의 역할을 바꾸어 같은 결론을 얻는다. 어느 경우에나, $|x - a_0| < \varepsilon$이고 $|y - b_0| < \varepsilon$인 모든 실수 $x$, $y$에서 $\sigma h(x, y) > 0$이다.

*셋째, 근사한다.* ℚ 의 동시 근사 정리의 (1)을 유리수의 열 $r_1, \dots, r_s$와 실수 $a_0$, 그리고 $\varepsilon$, $K$에 써서, 모든 $i$에서 $|x - r_i|_{p_i} \le p_i^{-K}$이고 $|x - a_0| < \varepsilon$인 유리수 $x$를 얻는다. 같은 정리를 $t_1, \dots, t_s$와 $b_0$, $\varepsilon$, $K$에 써서, 모든 $i$에서 $|y - t_i|_{p_i} \le p_i^{-K}$이고 $|y - b_0| < \varepsilon$인 유리수 $y$를 얻는다.

둘째에 의해 $\sigma h(x, y) > 0$이므로 (i)이 성립한다. $K \ge K_i$이므로 $p_i^{-K} \le p_i^{-K_i}$이고, $x$, $y$는 $(r_i, t_i, K_i)$에 대한 (가)의 부등식을 만족한다. 따라서 모든 $i$에서 $h(x, y)$는 $e_i$와 $\mathbb{Q}_{p_i}$에서 같은 종류이고, (ii)가 성립한다.
:::

## 예시와 반례

:::example[x² + y² 의 값을 2 와 3 에서 맞추기]
$h = \mathsf{q}[1, 1]$이라 합시다. $\mathbb{Q}_2$에서는 $h(1, 2) = 5$와, $\mathbb{Q}_3$에서는 $h(1, 0) = 1$과 같은 종류인 값을 찾겠습니다. $x$는 두 곳에서 모두 $1$이 목표이므로 $x = 1$로 둡니다. $y$는 $2$진수로 $2$에, $3$진수로 $0$에 가까워야 합니다. $y = 6$을 넣어 보면 $6 - 2 = 4$이고 $6 = 2 \cdot 3$입니다. $h(1, 6) = 37$이고, $5 \cdot 37 = 185 \equiv 1 \pmod 8$이므로 $\mathbb{Q}_2$에서 $5$와 같은 종류이며, $37 \equiv 1 \pmod 3$이므로 $\mathbb{Q}_3$에서 $1$과 같은 종류입니다.
:::

:::example[부호를 음수로 정하기]
$h = \mathsf{q}[1, -3]$이고 $\mathbb{Q}_3$에서 $h(1, 0) = 1$과 같은 종류이면서 음수인 값을 찾아봅시다. 실수에서는 $y$가 $x$에 견주어 크면 되고, $3$진수에서는 $3y^2$이 $x^2$보다 작으면 됩니다. $h(1, 1) = -2$는 음수이고 $-2 \equiv 1 \pmod 3$이므로 $\mathbb{Q}_3$의 제곱입니다. 두 조건이 서로를 방해하지 않습니다.
:::

:::counterexample[$h$가 나타내지 않는 목표]
$\mathbb{Q}_3$에서 $\mathsf{q}[1, 1]$은 $3$을 나타내지 않습니다. $x$, $y$가 유리수이면 $x^2 + y^2$은 $\mathbb{Q}_3$에서 $3$과 같은 종류가 될 수 없습니다. 같은 종류라면 $\mathsf{q}[1, 1]$이 $\mathbb{Q}_3$에서 $3$도 나타내기 때문입니다([[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (2)). 목표 $e_i$를 $h$가 나타내는 값으로 한정한 것은 꼭 필요합니다.
:::

:::counterexample[모든 소수를 한꺼번에 목표로 삼으면]
$h = \mathsf{q}[1, -1]$은 $\mathbb{R}$에서 $-1$을, 모든 $\mathbb{Q}_p$에서 $1$을 나타냅니다. 그러나 음수이면서 모든 $\mathbb{Q}_p$에서 $1$과 같은 종류인 유리수 $e$는 없습니다. 그런 $e$가 있다면 모든 소수 $p$에서 $e$의 $p$의 지수가 짝수이므로 $-e$는 어떤 유리수 $w$의 제곱이고([[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (6)의 (ii)), $\mathbb{Q}_2$에서 $-1 = e/w^2$이 제곱이 됩니다. $-1 \equiv 7 \pmod 8$이므로 그렇지 않습니다. 소수의 열이 유한하다는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 $x$, $y$가 $x_0$, $y_0$에 가까우면 $h(x, y)$는 $h(x_0, y_0)$과 같습니까?]
같다고 할 수 없습니다. $p = 3$, $h = \mathsf{q}[1, 1]$, $(x_0, y_0) = (1, 0)$일 때 $h(1, 3) = 10$이고 $h(1, 0) = 1$입니다. 두 값은 다르지만 $10 \equiv 1 \pmod 3$이므로 $\mathbb{Q}_3$에서 같은 종류입니다.
:::

:::check[$s = 0$이면 (2)는 무엇을 말합니까?]
$h$가 $\mathbb{R}$에서 $\sigma$를 나타내면 $h$의 유리수 점에서의 값 가운데 부호가 $\sigma$인 것이 있다는 말입니다. $(1, 0)$이나 $(0, 1)$에서의 값 $a$나 $b$가 이미 그런 값입니다.
:::
