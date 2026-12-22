---
title: 절댓값의 거듭제곱
title_en: Powers of an Absolute Value
aliases: [절댓값의 실수 제곱, 절댓값의 c제곱, power of an absolute value]
kind: proposition
field: field-theory
msc: ["12J25", "12J15"]
level: undergrad
summary: "비아르키메데스 절댓값의 각 값을 양의 실수 c 로 거듭제곱하면 다시 비아르키메데스 절댓값이 된다. 아무 절댓값이나 c 가 1 이하이면 c제곱도 절댓값이다. 유리수체의 보통 절댓값에서는 c 가 1 보다 크면 c제곱이 삼각부등식을 만족하지 않는다. 절댓값이 되는 거듭제곱은 처음 절댓값과 같은 열린집합, 같은 코시 수열을 준다."
requires: [absolute-value-on-a-field, non-archimedean-absolute-value, field, real-power, natural-logarithm, power-of-a-real-number, absolute-value, order-properties-of-reals, open-ball, open-set-in-metric-space, topology-examples, cauchy-sequence-in-metric-space, sequence-in-a-space, p-adic-absolute-value, square-root-exists]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "13.1 Valuations, Definition 13.1.2 와 그 뒤의 문단, p.135–136; Lemma 13.1.4 앞의 문단, p.137; 14.1 Topology, Lemma 14.1.1 의 증명, p.145"
    checked: original
    note: "출처의 valuation 은 삼각부등식 대신 |a| ≤ 1 이면 |1 + a| ≤ C 라는 조건 (3)을 쓰므로, valuation 의 c제곱(c > 0)은 언제나 valuation 이다. 출처는 p.137 에서 이 조건을 고른 까닭이 복소수의 절댓값의 제곱도 valuation 이라 부르기 위해서라고 적는다. 반례 '보통 절댓값의 제곱'은 이 함수를 유리수체에서 본 것이다. 이 사이트의 절댓값은 삼각부등식을 요구하므로 (3)과 (4)에서 c 의 범위를 따진다. (5)의 (i)의 공의 등식은 Lemma 14.1.1 의 증명에 있다."
  - ref: semmes-p-adic-numbers
    loc: "p.2, 식 (6)–(10)과 그 뒤의 문단"
    checked: original
    note: "출처는 유리수체에서 0 < a ≤ 1 이면 보통의 삼각부등식이, a > 0 이면 초거리 꼴의 삼각부등식이 a제곱에서도 성립한다고 적는다. (2)와 (3)이 이에 해당한다. a제곱이 0 에서만 0 이고 곱을 곱으로 보낸다는 (1)의 (i)도 같은 쪽에 있다. 핵심인 부등식 (r + t)^a ≤ r^a + t^a 를 출처는 식 (6)의 최대와 합의 비교에서 얻고, 이 항목은 r/(r + t) 와 t/(r + t) 가 1 보다 작다는 것에서 얻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$K$는 [[field|체]]이고 $|\cdot|$은 $K$ 위의 [[absolute-value-on-a-field|절댓값]]이다. 양의 실수 $a$의 실수 제곱 $a^c$은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

**절댓값의 거듭제곱.** $c$가 양의 실수일 때, $0$에서의 값이 $0$이고 $x \ne 0$인 $x \in K$에서의 값이 양의 실수 $|x|$의 $c$제곱 $|x|^c$인 함수 $K \to \mathbb{R}$를 $|\cdot|^c$으로 쓴다. 이 함수의 $0$에서의 값도 $|0|^c$으로 쓴다. 곧 이 표기에서 $|0|^c = 0$이고, 이 약속은 $c > 0$일 때만 쓴다. $c$가 자연수이면 이 값들은 [[power-of-a-real-number|실수의 거듭제곱]]의 것과 같다.

다음이 성립한다. 아래에서 $b$, $c$는 양의 실수이고 $x, y \in K$이다.

1. (기본 성질)
   - (i) $0 \le |x|^c$이고, $|x|^c = 0$인 것은 정확히 $x = 0$일 때이다. $|xy|^c = |x|^c\,|y|^c$이다.
   - (ii) $|x| < |y|$인 것은 정확히 $|x|^c < |y|^c$일 때이고, $|x| = |y|$인 것은 정확히 $|x|^c = |y|^c$일 때이다. 특히 $|x| < 1$인 것은 정확히 $|x|^c < 1$일 때이다.
   - (iii) $|\cdot|^1 = |\cdot|$이다. $|\cdot|^b$이 절댓값이면 그 $c$제곱은 $|\cdot|^{bc}$이다.
2. (비아르키메데스 절댓값) $|\cdot|$이 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]이면 모든 양의 실수 $c$에서 $|\cdot|^c$은 비아르키메데스 절댓값이다.
3. ($1$ 이하인 지수) $0 < c \le 1$이면 $|\cdot|^c$은 절댓값이다.
4. (유리수체의 보통 절댓값) $\mathbb{Q}$의 보통 절댓값 $|\cdot|_{\infty}$에 대하여 $|\cdot|_{\infty}^{\,c}$이 절댓값인 것은 정확히 $c \le 1$일 때이다.
5. (거듭제곱이 물려받는 것) $|\cdot|^c$이 절댓값이라 하자.
   - (i) 양의 실수 $r$에 대하여 $|\cdot|$이 정하는 거리의 열린 공 $\{y \in K : |x - y| < r\}$과 $|\cdot|^c$이 정하는 거리의 열린 공 $\{y \in K : |x - y|^c < r^c\}$은 같은 집합이다. 따라서 두 거리의 거리위상은 같다.
   - (ii) $K$의 수열이 $|\cdot|$으로 $x$에 수렴하는 것은 정확히 $|\cdot|^c$으로 $x$에 수렴할 때이고, $|\cdot|$으로 코시 수열인 것은 정확히 $|\cdot|^c$으로 코시 수열일 때이다.
   - (iii) $|\cdot|^c$이 비아르키메데스 절댓값인 것은 정확히 $|\cdot|$이 비아르키메데스 절댓값일 때이고, $|\cdot|^c$이 자명한 절댓값인 것은 정확히 $|\cdot|$이 자명한 절댓값일 때이다.
:::

:::english
Let $K$ be a field and $|\cdot|$ an absolute value on $K$. For a positive real number $a$, $a^c$ is the real power.

**Powers of an absolute value.** For a positive real number $c$, let $|\cdot|^c$ be the function $K \to \mathbb{R}$ whose value at $0$ is $0$ and whose value at $x \ne 0$ is the real power $|x|^c$ of the positive number $|x|$. We also write $|0|^c$ for its value at $0$; thus $|0|^c = 0$ in this notation, which is used only for $c > 0$. If $c$ is a natural number, these values agree with ordinary powers.

The following hold. Below, $b, c$ are positive real numbers and $x, y \in K$.

1. (Basic properties)
   - (i) $0 \le |x|^c$, and $|x|^c = 0$ exactly when $x = 0$. Also $|xy|^c = |x|^c\,|y|^c$.
   - (ii) $|x| < |y|$ if and only if $|x|^c < |y|^c$, and $|x| = |y|$ if and only if $|x|^c = |y|^c$. In particular $|x| < 1$ if and only if $|x|^c < 1$.
   - (iii) $|\cdot|^1 = |\cdot|$. If $|\cdot|^b$ is an absolute value, its $c$th power is $|\cdot|^{bc}$.
2. (Non-archimedean absolute values) If $|\cdot|$ is non-archimedean, then $|\cdot|^c$ is a non-archimedean absolute value for every positive real number $c$.
3. (Exponents at most $1$) If $0 < c \le 1$, then $|\cdot|^c$ is an absolute value.
4. (The usual absolute value of the rationals) For the usual absolute value $|\cdot|_{\infty}$ of $\mathbb{Q}$, $|\cdot|_{\infty}^{\,c}$ is an absolute value if and only if $c \le 1$.
5. (What a power inherits) Suppose $|\cdot|^c$ is an absolute value.
   - (i) For a positive real number $r$, the open ball $\{y \in K : |x - y| < r\}$ of the metric defined by $|\cdot|$ and the open ball $\{y \in K : |x - y|^c < r^c\}$ of the metric defined by $|\cdot|^c$ are the same set. Hence the two metric topologies are equal.
   - (ii) A sequence in $K$ converges to $x$ with respect to $|\cdot|$ if and only if it does so with respect to $|\cdot|^c$, and it is a Cauchy sequence with respect to $|\cdot|$ if and only if it is one with respect to $|\cdot|^c$.
   - (iii) $|\cdot|^c$ is non-archimedean if and only if $|\cdot|$ is, and $|\cdot|^c$ is trivial if and only if $|\cdot|$ is.
:::

## 직관

절댓값의 값을 모두 $c$제곱하는 것은 자의 눈금을 다시 매기는 일입니다. 크고 작은 순서는 그대로이고, 곱을 곱으로 보내는 성질도 그대로입니다. 문제가 될 수 있는 것은 덧셈에 관한 조건뿐입니다.

강한 삼각부등식은 순서만으로 적힌 조건입니다. 눈금을 다시 매겨도 "둘 중 큰 것 이하"라는 말은 변하지 않으므로 어떤 양수 $c$로 거듭제곱해도 살아남습니다. 삼각부등식에는 두 값의 합이 나오므로 사정이 다릅니다. $c$가 $1$보다 작으면 거듭제곱이 작은 수를 상대적으로 키워 주어 부등식이 더 여유로워지고, $c$가 $1$보다 크면 큰 수가 더 커져 깨질 수 있습니다. $1 + 1 = 2$ 하나만 보아도 $2^c \le 1 + 1$이려면 $c \le 1$이어야 합니다.

거듭제곱한 절댓값은 수치만 다르고, 무엇이 무엇에 가까워지는지에 대해서는 처음 절댓값과 같은 답을 줍니다. (5)가 그것을 적은 것입니다.

## 증명

:::idea
양의 실수의 $c$제곱은 곱과 순서를 지킵니다. (3)은 $0$과 $1$ 사이의 수는 $1$ 이하인 지수로 거듭제곱하면 작아지지 않는다는 것으로 보입니다.
:::

:::hint
$|x|, |y| > 0$일 때 $s = |x|/(|x| + |y|)$, $t = |y|/(|x| + |y|)$로 두면 $s + t = 1$입니다. $s^c + t^c$과 $1$을 견주어 봅시다.
:::

:::proof
$x \ne 0$이면 $|x| > 0$이다([[absolute-value-on-a-field|체 위의 절댓값]]의 (1)의 (ii)). $c$가 자연수일 때 $|\cdot|^c$의 값이 [[power-of-a-real-number|실수의 거듭제곱]]의 것과 같다는 말은 $x \ne 0$이면 [[real-power|양수의 실수 거듭제곱]]의 (1), $x = 0$이면 [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (iv)에서 나온다. 아래에서 [[real-power|양수의 실수 거듭제곱]]의 (4)와 (6)을 되풀이해 쓴다.

**(1).** (i) $x \ne 0$이면 $|x|^c > 0$이다. $x$, $y$가 모두 $0$이 아니면 $|xy|^c = (|x|\,|y|)^c = |x|^c\,|y|^c$이고, 하나가 $0$이면 양변이 $0$이다.

(ii) $x$, $y$가 모두 $0$이 아니면, $u$에서의 값이 $u^c$인 함수가 양의 실수에서 순증가라는 것에서 나온다. $x = 0$이면 두 부등식은 모두 $y \ne 0$이라는 말이고, 두 등식은 모두 $y = 0$이라는 말이다. $y = 0$이면 두 부등식은 모두 거짓이고, 두 등식은 모두 $x = 0$이라는 말이다. 마지막 문장은 $|1| = |1|^c = 1$이므로 $y = 1$로 두면 된다.

(iii) $x \ne 0$이면 $|x|^1 = |x|$이고 $(|x|^b)^c = |x|^{bc}$이다. $x = 0$이면 모두 $0$이다.

**(2).** (1)의 (i)에 의해 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (1)의 조건 (i), (ii)가 성립한다. $|x|^c \le 1$이면 (1)의 (ii)에 의해 $|x| \le 1$이고, $|\cdot|$이 비아르키메데스이므로 $|1 + x| \le 1$이며, 다시 (1)의 (ii)에 의해 $|1 + x|^c \le 1$이다. 따라서 조건 (iii)도 성립한다.

**(3).** 삼각부등식만 보이면 된다. $x$, $y$, $x + y$ 가운데 $0$인 것이 있으면 분명하다. $x = 0$이거나 $y = 0$이면 양변이 같고, $x + y = 0$이면 왼쪽이 $0$이다. 셋 다 $0$이 아니라 하고 $u = |x|$, $v = |y|$, $s = u/(u + v)$, $t = v/(u + v)$로 두자. $0 < s < 1$, $0 < t < 1$이고 $s + t = 1$이다. 밑이 $1$보다 작으면 지수가 커질 때 거듭제곱은 작아지므로 $c \le 1$에서 $s^c \ge s^1 = s$이고 $t^c \ge t$이다. 따라서
$$
\begin{aligned}
u^c + v^c &= (s^c + t^c)(u + v)^c \\
&\ge (s + t)(u + v)^c \\
&= (u + v)^c
\end{aligned}
$$
이다. $|x + y| \le u + v$이고 $c > 0$이므로 $|x + y|^c \le (u + v)^c \le |x|^c + |y|^c$이다.

**(4).** $c \le 1$이면 (3)에 의해 절댓값이다. $c > 1$이면 밑 $2$가 $1$보다 크므로
$$
|1 + 1|_{\infty}^{\,c} = 2^c > 2 = |1|_{\infty}^{\,c} + |1|_{\infty}^{\,c}
$$
가 되어 삼각부등식이 성립하지 않는다.

**(5).** (i) $x \ne y$이면 양의 실수의 $c$제곱이 순증가이므로 $|x - y| < r$인 것은 정확히 $|x - y|^c < r^c$일 때이다. $x = y$이면 두 부등식이 모두 참이다. 따라서 두 공은 같은 집합이다. 또 $r$이 양의 실수이면 $r = (r^{1/c})^c$이므로, $|\cdot|^c$이 정하는 거리의 반지름 $r$인 열린 공은 $|\cdot|$이 정하는 거리의 반지름 $r^{1/c}$인 열린 공이다. 한 점을 중심으로 하는 열린 공들이 두 거리에서 같으므로 [[open-set-in-metric-space|거리공간의 열린집합]]의 정의에 의해 두 거리의 열린집합이 같다.

(ii) 수렴은 거리위상만으로 정해지므로([[sequence-in-a-space|위상공간의 수열과 수렴]]) (i)에서 나온다. 코시 수열의 정의에서 $\varepsilon$이 양의 실수일 때 $|x_n - x_k| < \varepsilon$인 것은 정확히 $|x_n - x_k|^c < \varepsilon^c$일 때이고, 모든 양의 실수는 어떤 양의 실수 $\varepsilon$에 대하여 $\varepsilon^c$의 꼴이다. 따라서 두 절댓값의 코시 수열은 같다.

(iii) $|\cdot|$이 비아르키메데스이면 (2)에 의해 $|\cdot|^c$도 그렇다. (1)의 (iii)에 의해 $|\cdot| = (|\cdot|^c)^{1/c}$이므로 거꾸로도 (2)에서 나온다. $x \ne 0$일 때 (1)의 (ii)를 $y = 1$로 쓰면 $|x| = 1$인 것은 정확히 $|x|^c = 1$일 때이므로, 자명한 절댓값에 관한 문장도 성립한다.
:::

## 예시와 반례

:::example[보통 절댓값의 제곱근]
$c = 1/2$이면 (3)에 의해 $\mathbb{Q}$에서 $x$의 값이 [[square-root-exists|제곱근]] $\sqrt{|x|_{\infty}}$인 함수는 절댓값입니다. 이 절댓값으로 재면 $0$과 $100$ 사이의 거리는 $10$이고, $0$과 $1/100$ 사이의 거리는 $1/10$입니다. 먼 것은 덜 멀어지고 가까운 것은 덜 가까워지지만, $0$으로 가는 수열은 그대로 $0$으로 갑니다.
:::

:::example[p의 값을 마음대로 정하기]
$p$가 소수이고 $0 < \rho < 1$이라 합시다. $c = -\ln \rho/\ln p$로 두면 $c > 0$이고 $(1/p)^c = \rho$입니다. (2)에 의해 $|\cdot|_p^{\,c}$은 비아르키메데스 절댓값이고, [[p-adic-absolute-value|p진 절댓값]]의 (2)의 (i)에 의해 $p$에서의 값이 $\rho$입니다. $p$의 지수가 $k$인 유리수에서의 값은 $\rho^k$입니다. 값 $1/p$은 여러 선택 가운데 하나인 셈입니다.
:::

:::counterexample[보통 절댓값의 제곱]
$\mathbb{Q}$에서 $x$를 $|x|_{\infty}^{\,2}$으로 보내는 함수는 $0$에서만 $0$이고 곱을 곱으로 보내지만 절댓값이 아닙니다. $x = y = 1$에서 $|1 + 1|_{\infty}^{\,2} = 4$이고 $|1|_{\infty}^{\,2} + |1|_{\infty}^{\,2} = 2$입니다. 반면 $3$진 절댓값의 제곱은 (2)에 의해 절댓값입니다.
:::

## 확인 질문

:::check[$|\cdot|_{\infty}^{\,1/2}$의 $c$제곱이 다시 절댓값이 되는 양의 실수 $c$의 범위는 어디까지일까요?]
$c \le 2$입니다. (1)의 (iii)에 의해 그 $c$제곱은 $|\cdot|_{\infty}^{\,c/2}$이고, (4)에 의해 이것이 절댓값인 것은 $c/2 \le 1$일 때입니다.
:::

:::check[$|\cdot|$이 비아르키메데스 절댓값이고 $|x| = 1/2$, $|y| = 1/3$입니다. $|x + y|^{100}$은 얼마일까요?]
$2^{-100}$입니다. $|x| \ne |y|$이므로 $|x + y| = 1/2$이고 그 $100$제곱입니다. $|\cdot|^{100}$이 비아르키메데스 절댓값이라는 (2)를 써서 $\max\{2^{-100}, 3^{-100}\}$으로 구해도 같습니다.
:::
