---
title: Z 의 영점과 로그 도함수의 극한
title_en: Zeros of Z and a Limit of the Logarithmic Derivative
aliases: [영점의 중복도를 로그 도함수로 읽기, 함수 Z 의 영점의 중복도, reading the multiplicity of a zero from the logarithmic derivative]
kind: lemma
field: number-theory
msc: ["11M06", "30C15"]
level: undergrad
summary: "실수부가 양수인 점 a 에서 함수 Z 의 영점의 중복도를, a 가 영점이 아니면 0 으로 정한다. a 의 오른쪽에서 수평으로 다가가면 거리 v 와 로그 도함수의 곱이 그 수로 간다."
requires: [regularized-zeta-function, right-half-plane, zeros-of-holomorphic-functions, identity-theorem, residue-of-logarithmic-derivative, complex-derivative, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, limit-of-complex-function, complex-plane-as-metric-space, complex-triangle-inequality, modulus-of-complex-number, complex-number, complex-field]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "Theorem 6.1 의 증명, pp.11–12"
    checked: original
    note: "출처는 1 + it 가 영점이면 ζ⁴(s + it) 가 s = 1 에서 위수가 적어도 4 인 영점을 갖는다는 것을 쓴다. 이 항목은 같은 정보, 곧 영점의 위수를 로그 도함수의 극한으로 읽는다. 출처는 이 증명에서 로그 도함수를 쓰지 않는다."
  - ref: garcia-prime-number-theorem-capstone
    loc: "Theorem 8.2 의 증명, pp.13–14"
    checked: original
    note: "출처는 ζ(s) = (s − 1)^{−1}Z(s) 로 두고 ζ′/ζ = −1/(s − 1) + Z′/Z 를 적는다. 로그 도함수를 Z′/Z 로 나누어 보는 것이 이 항목이 다루는 함수의 근거이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
함수 $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$는 [[regularized-zeta-function|함수 Z]], 오른쪽 반평면 $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]]의 것이다. 영점, 영점의 분류의 (나), 영점의 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]], 도함수 $\mathsf{Z}'$은 [[complex-derivative|복소 미분]], 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 절댓값은 [[modulus-of-complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다.

$a \in \mathbb{H}_0$이라 하자.

**수 $m_a$.** $\mathsf{Z}(a) = 0$이면 영점의 분류의 (나)가 성립하여 $\mathsf{Z}$의 영점 $a$의 중복도가 정해진다(증명 첫머리에서 보인다). 정수 $m_a$를
$$
m_a =
\begin{cases}
a\text{의 중복도} & (\mathsf{Z}(a) = 0), \\
0 & (\mathsf{Z}(a) \ne 0)
\end{cases}
$$
으로 정한다. 다음이 성립한다.

1. (영점의 판정) $m_a$는 $0$ 이상인 정수이다. $m_a = 0$인 것은 정확히 $\mathsf{Z}(a) \ne 0$일 때이고, $m_a \ge 1$인 것은 정확히 $\mathsf{Z}(a) = 0$일 때이다. 특히 $m_1 = 0$이다.
2. ($a$ 근처의 로그 도함수) 실수 $r > 0$과 $K \ge 0$이 있어 $B(a, r) \subseteq \mathbb{H}_0$이고, $0 < |s - a| < r$인 모든 복소수 $s$에서 $\mathsf{Z}(s) \ne 0$이고
   $$
   \Bigl| \frac{\mathsf{Z}'(s)}{\mathsf{Z}(s)} - \frac{m_a}{s - a} \Bigr| \le K
   $$
   이다.
3. (**오른쪽에서 다가갈 때의 극한**) 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $\eta$가 있어, $0 < v < \eta$인 모든 실수 $v$에서 $a + v \in \mathbb{H}_0$이고 $\mathsf{Z}(a + v) \ne 0$이며
   $$
   \Bigl| v\,\frac{\mathsf{Z}'(a + v)}{\mathsf{Z}(a + v)} - m_a \Bigr| < \varepsilon
   $$
   이다.
:::

:::english
The function $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$ and the right half-plane $\mathbb{H}_0$ are those of their own entries. Zeros, case (b) of the classification of zeros and the multiplicity of a zero are those of the entry on zeros of holomorphic functions; the derivative $\mathsf{Z}'$ is that of the entry on complex differentiation, and open balls $B(a, r)$ those of the entry on the metric of the complex plane. $\operatorname{Re}$, moduli and the convention of writing a real number in place of a complex number are those of the entries on complex numbers, the modulus and the field of complex numbers.

Let $a \in \mathbb{H}_0$.

**The number $m_a$.** If $\mathsf{Z}(a) = 0$, then case (b) of the classification of zeros holds and the multiplicity of the zero $a$ of $\mathsf{Z}$ is defined (this is shown at the beginning of the proof). Define the integer $m_a$ by
$$
m_a =
\begin{cases}
\text{multiplicity of } a & (\mathsf{Z}(a) = 0), \\
0 & (\mathsf{Z}(a) \ne 0).
\end{cases}
$$
The following hold.

1. (Detecting zeros) $m_a$ is an integer that is at least $0$. We have $m_a = 0$ exactly when $\mathsf{Z}(a) \ne 0$, and $m_a \ge 1$ exactly when $\mathsf{Z}(a) = 0$. In particular $m_1 = 0$.
2. (The logarithmic derivative near $a$) There are real numbers $r > 0$ and $K \ge 0$ such that $B(a, r) \subseteq \mathbb{H}_0$ and every complex number $s$ with $0 < |s - a| < r$ satisfies $\mathsf{Z}(s) \ne 0$ and
   $$
   \Bigl| \frac{\mathsf{Z}'(s)}{\mathsf{Z}(s)} - \frac{m_a}{s - a} \Bigr| \le K.
   $$
3. (**The limit from the right**) For every positive real number $\varepsilon$ there is a positive real number $\eta$ such that every real number $v$ with $0 < v < \eta$ satisfies $a + v \in \mathbb{H}_0$, $\mathsf{Z}(a + v) \ne 0$ and
   $$
   \Bigl| v\,\frac{\mathsf{Z}'(a + v)}{\mathsf{Z}(a + v)} - m_a \Bigr| < \varepsilon.
   $$
:::

## 직관

$\mathsf{Z}$가 $a$에서 중복도 $m$인 영점을 가지면 $a$ 근처에서 $\mathsf{Z}(s)$는 $(s - a)^m$에 $0$이 아닌 수를 곱한 것처럼 움직입니다. $(s - a)^m$의 로그 도함수는 $m/(s - a)$이므로, 거리 $v$를 곱하면 $m$이 남습니다. 저울에 올린 것을 보지 않고도 눈금으로 무게를 읽듯이, $\mathsf{Z}$의 식을 몰라도 $v\,\mathsf{Z}'(a + v)/\mathsf{Z}(a + v)$로 중복도를 읽을 수 있습니다. 다만 저울 눈금과 달리 한 점의 값으로는 읽을 수 없고 $v$를 $0$으로 보내야 합니다.

$a$가 영점이 아니면 $\mathsf{Z}'/\mathsf{Z}$가 $a$ 근처에서 유계이므로 $v$를 곱한 것은 $0$으로 갑니다. 그래서 영점이 아닐 때 $m_a = 0$으로 정해 두면 두 경우가 한 식이 됩니다.

(3)에서 $v$는 양의 실수이고, $a + v$는 $a$에서 오른쪽으로 수평하게 $v$만큼 옮긴 점입니다. $\operatorname{Re} a = 1$이면 $a + v$는 $1 < \operatorname{Re} s$인 쪽, 곧 급수로 셈할 수 있는 쪽에 있습니다.

## 증명

"영점 (n)"은 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 번호입니다.

:::idea
(나)의 인수분해 $\mathsf{Z}(s) = (s - a)^m g(s)$에서 $\mathsf{Z}'/\mathsf{Z} = m/(s - a) + g'/g$이고, $g'/g$는 $a$에서 연속이므로 $a$ 근처에서 유계이다.
:::

:::hint
$\mathsf{Z}(1) = 1$이므로 $\mathsf{Z}$는 영함수가 아니다. 영역 위의 영함수가 아닌 정칙함수의 영점에 대해 일치 정리는 무엇을 말하는가?
:::

:::proof
**$m_a$가 정해진다는 것.** [[right-half-plane|오른쪽 반평면]]의 (1)에 의해 $\mathbb{H}_0$은 영역이다. [[regularized-zeta-function|함수 Z]]의 (1)과 (2)에 의해 $\mathsf{Z}$는 정칙함수이고 $\mathsf{Z}(1) = 1 \ne 0$이다. [[identity-theorem|일치 정리]]의 (4)에 의해 $\mathsf{Z}$의 모든 영점에서 (나)가 성립하고 중복도가 정해진다.

**1의 증명.** 중복도는 자연수이므로 $\mathsf{Z}(a) = 0$이면 $m_a \ge 1$이고, $\mathsf{Z}(a) \ne 0$이면 정의에 의해 $m_a = 0$이다. 두 경우 가운데 정확히 하나가 일어나므로 판정이 성립한다. $\mathsf{Z}(1) \ne 0$이므로 $m_1 = 0$이다.

**2의 증명.** 먼저 다음을 만족하는 정칙함수 $g : \mathbb{H}_0 \to \mathbb{C}$와 실수 $r_1 > 0$이 있음을 보인다. $g(a) \ne 0$이고 $B(a, r_1) \subseteq \mathbb{H}_0$이며, $B(a, r_1)$의 모든 점에서 $g$는 $0$이 아니고, $0 < |s - a| < r_1$인 모든 $s$에서 $\mathsf{Z}(s) \ne 0$이고
$$
\begin{aligned}
\frac{\mathsf{Z}'(s)}{\mathsf{Z}(s)} &= \frac{m_a}{s - a} \\
&\quad + \frac{g'(s)}{g(s)}
\end{aligned}
$$
이다.

- $\mathsf{Z}(a) = 0$이면 $g$를 (나)의 정칙함수로 둔다. [[residue-of-logarithmic-derivative|로그 도함수의 유수]]의 (1)의 (i)이 $r_1$을 주고, $U = B(a, r_1)$로 쓴 (ii)가 나머지를 준다.
- $\mathsf{Z}(a) \ne 0$이면 $g = \mathsf{Z}$로 둔다. [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (i)에 의해 $B(a, r_1) \subseteq \mathbb{H}_0$이고 그 위에서 $\mathsf{Z}$가 $0$이 아닌 $r_1 > 0$이 있다. $m_a = 0$이므로 등식이 성립한다.

[[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $g'$은 정칙함수이다. $B(a, r_1)$ 위에서 $g$가 $0$이 아니므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해 $s$에서의 값이 $g'(s)/g(s)$인 함수 $B(a, r_1) \to \mathbb{C}$는 정칙함수이고, [[complex-derivative|복소 미분]]의 (3)에 의해 $a$에서 $g'(a)/g(a)$로 [[limit-of-complex-function|수렴한다]]. 따라서 $0 < r \le r_1$인 실수 $r$가 있어 $0 < |s - a| < r$이면
$$
\Bigl| \frac{g'(s)}{g(s)} - \frac{g'(a)}{g(a)} \Bigr| < 1
$$
이다. $K = |g'(a)/g(a)| + 1$로 두면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 같은 $s$에서 $|g'(s)/g(s)| \le K$이다. $r \le r_1$이므로 $B(a, r) \subseteq \mathbb{H}_0$이고, 위의 등식에서 구하는 부등식을 얻는다.

**3의 증명.** $r$, $K$를 (2)의 것이라 하고 $\eta$를 $r$와 $\varepsilon/(K + 1)$ 가운데 크지 않은 것으로 둔다. $0 < v < \eta$이면 $s = a + v$는 $|s - a| = v < r$이고 $s \ne a$이므로 $s \in B(a, r) \subseteq \mathbb{H}_0$이고 $\mathsf{Z}(s) \ne 0$이다. $s - a = v$이므로 (2)의 부등식에 $v$를 곱하면
$$
\begin{aligned}
&\Bigl| v\,\frac{\mathsf{Z}'(a + v)}{\mathsf{Z}(a + v)} - m_a \Bigr| \\
&\quad \le Kv < (K + 1)\eta \le \varepsilon
\end{aligned}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[$a = 1$에서의 값]
$m_1 = 0$입니다. $v = 0.1$, $0.01$, $0.001$에서 $v\,\mathsf{Z}'(1 + v)/\mathsf{Z}(1 + v)$를 계산하면 $0.0558\ldots$, $0.00575\ldots$, $0.000577\ldots$로 $0$에 다가갑니다.
:::

:::example[다항함수 $p(s) = (s - 2)^2 (s + 1)$에 같은 셈을 하면]
$p$는 $2$에서 중복도가 $2$인 영점을 갖습니다. $v > 0$에서 $p'(2 + v)/p(2 + v) = \tfrac{2}{v} + \tfrac{1}{3 + v}$이므로 $v$를 곱하면 $2 + \tfrac{v}{3 + v}$이고, $v$를 $0$으로 보내면 중복도 $2$가 남습니다. 증명에서 $\mathsf{Z}$의 식은 쓰지 않았으므로 같은 셈이 됩니다.
:::

:::counterexample[정의역이 두 조각이면 중복도가 정해지지 않는 예]
$G = B(0, 1) \cup B(5, 1)$ 위에서 $B(0, 1)$의 점에서는 $0$, $B(5, 1)$의 점에서는 $1$인 함수를 봅시다. 이 함수는 정칙함수이고 $5$에서 $0$이 아니지만, 영점 $0$에서는 근처 전체에서 $0$이므로 중복도가 없습니다. $\mathsf{Z}(1) \ne 0$이라는 사실 하나로 $\mathbb{H}_0$의 모든 영점에 중복도가 있다고 말할 수 있는 것은 $\mathbb{H}_0$이 영역이기 때문입니다.
:::

## 확인 질문

:::check[$m_a = 0$인데 (2)의 부등식은 $s = a$에서도 성립하는가?]
$s = a$에서는 $m_a/(s - a)$를 쓸 수 없으므로 (2)는 $s \ne a$에서만 말합니다. $m_a = 0$이면 $\mathsf{Z}(a) \ne 0$이므로 $\mathsf{Z}'(a)/\mathsf{Z}(a)$는 정해지고, 증명의 $K$로 $|\mathsf{Z}'(a)/\mathsf{Z}(a)| \le K$도 성립합니다.
:::

:::check[$m_a = 3$이면 $v$가 작을 때 $\operatorname{Re}\bigl(\mathsf{Z}'(a + v)/\mathsf{Z}(a + v)\bigr)$는 어떻게 되는가?]
(3)에 의해 $v$를 곱한 것의 실수부가 $3$에 다가가므로, 실수부는 $3/v$쯤으로 커집니다. $a$의 오른쪽에서 다가가면 양의 쪽으로 커지고, 부호가 반대인 $-\mathsf{Z}'/\mathsf{Z}$는 음의 쪽으로 커집니다.
:::
