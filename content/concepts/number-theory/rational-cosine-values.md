---
title: 니븐 정리
title_en: Niven's Theorem on Rational Values of the Cosine
aliases: [유리수 각의 코사인, 코사인의 유리수 값, Niven's theorem, rational values of cosine, 아크코사인과 원주율의 비]
kind: theorem
field: number-theory
msc: ["11J72"]
level: undergrad
summary: r 이 유리수이고 cos(rπ) 가 유리수이면 그 값은 0, 1/2, −1/2, 1, −1 가운데 하나이다. 유리수 c 의 분모가 2 이상이면 c² − 2 를 되풀이할 때 분모가 끝없이 커진다는 것과, 각을 두 배로 하기를 되풀이하면 코사인 값이 유한 개뿐이라는 것을 견주어 증명한다. arccos(1/3) 과 π 의 비가 무리수라는 것이 따라 나온다.
requires: [rational-and-irrational-numbers, rational-numbers-field, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, prime-number, divisibility, even-and-odd, greatest-common-divisor, euclids-lemma, prime-factorization-exists, division-theorem, mathematical-induction, finite-set, pigeonhole-principle, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, inverse-cosine]
proof: full
sources:
  - ref: panraksa-et-al-niven-theorem
    loc: "1절 Introduction, Theorem 2, 식 (1.1), (1.2)와 그 뒤 문장 (p.2); 코사인 값의 목록 (p.1); Theorem 5, 6 (p.3)"
    checked: original
    note: "(2)가 출처의 Theorem 2 이다. 출처는 F(x) = 2 cos x 가 F(2x) = F(x)² − 2 를 만족하고 F(2^k rπ) 의 값이 유한 개라는 것, 그리고 F 의 값이 [−2, 2] 에 든다는 것으로 쉽게 증명된다고 설명한다. 이 항목은 같은 길을 따르되 [−2, 2] 에 든다는 것을 정수의 경우에만 쓰고, 정수가 아닌 경우는 분모가 커진다는 (1)로 다룬다. 확인 질문의 cos(π/5) 의 값과, 예시 '유리수가 아닌 값에서는 되풀이가 멈춘다' 에서 두 배 하여 쓰는 cos(π/4) = √2/2 는 출처 p.1 의 목록에 있다. 출처 p.3 은 되풀이를 f(x) = x² − 2 의 반복으로 보고, 수체 K 에 드는 2 cos(rπ) 의 값 전체가 f 의 되풀이가 유한 개의 값만 갖는 K 의 원소 전체와 같다는 정리(Theorem 5)로 넓힌다."
  - ref: keilthy-ni-ruairi-niven-theorem
    loc: "2.1절 Niven's Theorem and Existing Generalisations, Theorem 2.1 과 증명 (p.4)"
    checked: original
    note: "(2)와 같은 정리이다. 출처의 증명은 2 cos(rπ) 가 대수적 정수라서 유리수이면 정수라는 것을 쓴다."
  - ref: mathlib4-transcendental-numbers
    loc: "niven (NumberTheory_Niven.lean:106), niven_angle_div_pi_eq (145), irrational_cos_rat_mul_pi (163)"
    checked: original
    note: "niven 이 (2)이고 niven_angle_div_pi_eq 는 (3)의 한 방향, 곧 0 ≤ r ≤ 1 인 유리수 r 에서 cos(rπ) 가 유리수이면 r 이 다섯 수 가운데 하나라는 것이다. irrational_cos_rat_mul_pi 는 유리수 r 의 분모가 3 보다 크면 cos(rπ) 가 무리수라는 정리이다. 형식 증명은 2 cos(rπ) 가 대수적 정수라는 것을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 기약분수 꼴은 [[rational-numbers-field|유리수체]]의 (2)의 것이다. 코사인은 [[cosine-and-sine|코사인과 사인]], 원주율 $\pi$는 [[definition-of-pi|원주율]], $\arccos$는 [[inverse-cosine|아크코사인]]의 것이다. 유리수의 기약분수 꼴의 분모를 이 항목에서 그 유리수의 **기약분모**라 부른다. 정수의 기약분모는 $1$이다.

1. (분모가 커진다) 유리수 $c$의 기약분모가 $m \ge 2$이면 $c^2 - 2$의 기약분모는 $m^2$이다.
2. (니븐 정리) $r$이 유리수이고 $\cos(r\pi)$가 유리수이면
   $$
   \cos(r\pi) \in \Bigl\{ -1,\ -\frac{1}{2},\ 0,\ \frac{1}{2},\ 1 \Bigr\}
   $$
   이다.
3. (각) $r$이 $0 \le r \le 1$인 유리수라 하자. $\cos(r\pi)$가 유리수인 것은 정확히 $r$이 $0$, $\dfrac{1}{3}$, $\dfrac{1}{2}$, $\dfrac{2}{3}$, $1$ 가운데 하나일 때이고, 그때 $\cos(r\pi)$는 차례로 $1$, $\dfrac{1}{2}$, $0$, $-\dfrac{1}{2}$, $-1$이다.
4. (아크코사인) $y$가 $-1 \le y \le 1$인 유리수라 하자. $\dfrac{\arccos y}{\pi}$가 유리수인 것은 정확히 $y$가 $-1$, $-\dfrac{1}{2}$, $0$, $\dfrac{1}{2}$, $1$ 가운데 하나일 때이다. 특히 $\dfrac{1}{\pi}\arccos \dfrac{1}{3}$은 무리수이다.
:::

:::english
**Theorem (Niven).**

1. If the reduced denominator of a rational number $c$ is $m \geq 2$, then the reduced denominator of $c^2 - 2$ is $m^2$.
2. If $r$ and $\cos(r\pi)$ are both rational, then $\cos(r\pi) \in \{-1, -\frac12, 0, \frac12, 1\}$.
3. For rational $r$ with $0 \leq r \leq 1$, the number $\cos(r\pi)$ is rational if and only if $r \in \{0, \frac13, \frac12, \frac23, 1\}$; the values are $1, \frac12, 0, -\frac12, -1$ respectively.
4. For rational $y$ with $-1 \leq y \leq 1$, the number $\arccos(y)/\pi$ is rational if and only if $y \in \{-1, -\frac12, 0, \frac12, 1\}$. In particular $\arccos(\frac13)/\pi$ is irrational.
:::

## 직관

한 바퀴를 유리수만큼 나눈 각을 두 배로 하기를 되풀이하면, 원 위에서 갈 수 있는 자리가 유한 개뿐이라 언젠가는 지나온 자리로 돌아옵니다. 코사인 값에서 각을 두 배로 하는 일은 배각 공식으로 적을 수 있습니다. $c = 2\cos\theta$로 두면 $2\cos(2\theta) = c^2 - 2$입니다.

그런데 $c$가 정수가 아닌 유리수이면 제곱할 때마다 분모도 제곱됩니다. $2$를 빼도 분모는 줄지 않습니다. 예를 들어 분모가 $3$이면 $9, 81, 6561, \dots$로 끝없이 커지므로 같은 값이 두 번 나올 수 없습니다. 두 사실이 부딪치므로, 유리수 각에서 $2\cos\theta$가 유리수라면 정수일 수밖에 없습니다. $-2$와 $2$ 사이의 정수는 다섯 개입니다.

(4)는 이것을 거꾸로 읽은 것입니다. 코사인 값이 $1/3$처럼 다섯 값이 아닌 유리수인 각은 $\pi$의 유리수배가 될 수 없습니다.

## 증명

:::idea
$c_k = 2\cos(2^k r\pi)$로 두면 $c_{k+1} = c_k^2 - 2$이다. $c_0$이 정수가 아닌 유리수이면 (1)에 의해 $c_0, c_1, c_2, \dots$의 기약분모가 모두 다르다. 한편 $r = u/v$이면 $c_k$는 $2^k u$를 $2v$로 나눈 나머지만으로 정해진다.
:::

:::hint[기약분수임을 확인하기]
$c = l/m$이면 $c^2 - 2 = (l^2 - 2m^2)/m^2$이다. 분자와 분모를 함께 나누는 소수 $p$가 있다고 가정한다.
:::

:::proof
**(1)의 증명.** $c = l/m$이고 $\gcd(l, m) = 1$이라 하자. 그러면
$$
c^2 - 2 = \frac{l^2 - 2m^2}{m^2}
$$
이다. $g = \gcd(l^2 - 2m^2,\ m^2)$이 $1$이라는 것을 보이면 된다. $g \ge 2$라고 가정하면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $g$를 나누는 소수 $p$가 있다. $p \mid m^2$이므로 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid m$이다. $p \mid l^2 - 2m^2$이고 $p \mid 2m^2$이므로 $p \mid l^2$이고, 다시 같은 보조정리에 의해 $p \mid l$이다. $p$는 $l$과 $m$의 공약수이고 $p \ge 2$이므로 $\gcd(l, m) = 1$과 모순이다. 따라서 $g = 1$이고, 유리수체의 (2)의 (iii)에 의해 $c^2 - 2$의 기약분모는 $m^2$이다.

**(2)의 증명.** $r = u/v$인 정수 $u$와 자연수 $v$를 잡는다. $0$ 이상인 정수 $k$에 대하여 $c_k = 2\cos(2^k r\pi)$로 둔다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해
$$
\begin{aligned}
c_{k+1} &= 2\bigl( 2 (\cos(2^k r\pi))^2 - 1 \bigr) \\
&= c_k^2 - 2
\end{aligned}
$$
이다.

*값은 유한 개이다.* [[division-theorem|나눗셈 정리]]에 의해 $2^k u = 2v q_k + s_k$이고 $0 \le s_k < 2v$인 정수 $q_k$, $s_k$가 하나씩 정해진다. 그러면 $2^k r\pi = 2\pi q_k + \dfrac{s_k \pi}{v}$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $c_k = 2\cos\dfrac{s_k\pi}{v}$이다. 곧 $s_k = s_{k'}$이면 $c_k = c_{k'}$이다. $0 \le k \le 2v$인 정수 $k$는 $2v + 1$개이고 나머지가 될 수 있는 수는 $2v$개이므로, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $k < k'$이고 $c_k = c_{k'}$인 $k$, $k'$이 있다.

*$c_0$은 정수이다.* $\cos(r\pi)$가 유리수라 하면 $c_0$은 유리수이다. $c_0$이 정수가 아니라고 가정하면 그 기약분모 $m_0$은 $2$ 이상이다. (1)과 귀납법에 의해 모든 $k$에서 $c_k$는 유리수이고, 그 기약분모 $m_k$는 $m_{k+1} = m_k^2 > m_k$를 만족한다. 따라서 $k < k'$이면 $m_k < m_{k'}$이고, 기약분모는 수마다 하나뿐이므로 $c_k \ne c_{k'}$이다. 이것은 앞 문단과 모순이다. 따라서 $c_0$은 정수이다.

코사인과 사인의 (4)에 의해 $-2 \le c_0 \le 2$이므로 $c_0$은 $-2, -1, 0, 1, 2$ 가운데 하나이고, $\cos(r\pi) = c_0/2$이다.

**(3)의 증명.** $\cos 0 = 1$, $\cos(\pi/3) = 1/2$([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)), $\cos(\pi/2) = 0$, $\cos\pi = -1$이고, 아크코사인의 (1)의 (iii)에 의해 $\cos(2\pi/3) = -\cos(\pi/3) = -1/2$이다. 거꾸로 $\cos(r\pi)$가 유리수이면 (2)에 의해 그 값은 이 다섯 값 가운데 하나이다. $0 \le r\pi \le \pi$이고 아크코사인의 (1)의 (i)에 의해 $\cos$는 $[0, \pi]$에서 순감소이므로, 그 값을 갖는 각은 위의 다섯 각 가운데 하나뿐이다. 따라서 $r$은 $0$, $1/3$, $1/2$, $2/3$, $1$ 가운데 하나이다.

**(4)의 증명.** $r = \dfrac{\arccos y}{\pi}$로 둔다. 아크코사인의 (2)에 의해 $0 \le r \le 1$이고 $\cos(r\pi) = y$이다. $r$이 유리수이면 (2)에 의해 $y$는 다섯 값 가운데 하나이다. 거꾸로 $y$가 다섯 값 가운데 하나이면 (3)에 의해 $y = \cos(r'\pi)$이고 $0 \le r' \le 1$인 유리수 $r'$이 있고, 아크코사인의 (2)에 의해 $\arccos y = r'\pi$이므로 $r = r'$은 유리수이다. $1/3$은 다섯 값에 들지 않으므로 마지막 문장을 얻는다.
:::

## 예시와 반례

:::example[코사인이 1/3 인 각]
$\theta = \arccos \dfrac{1}{3}$이면 $c_0 = \dfrac{2}{3}$이고, 각을 두 배로 할 때마다
$$
\frac{2}{3},\quad -\frac{14}{9},\quad \frac{34}{81},\quad -\frac{11966}{6561},\ \dots
$$
이 차례로 나옵니다. 분모가 $3, 3^2, 3^4, 3^8, \dots$로 커지므로 같은 값이 다시 나오지 않습니다. $\theta$가 $\pi$의 유리수배라면 값이 유한 개뿐이어야 하므로, $\theta$는 $\pi$의 유리수배가 아닙니다.
:::

:::example[유리수가 아닌 값에서는 되풀이가 멈춘다]
$r = 1/4$이면 $c_0 = 2\cos(\pi/4) = \sqrt{2}$입니다. 그다음은 $0$, $-2$, $2$, $2$, …로 이어집니다. 값이 유한 개라는 것은 $r$이 유리수이기만 하면 성립합니다. $c_0$이 유리수가 아니라서 (1)을 쓸 수 없을 뿐이고, 모순은 없습니다.
:::

:::counterexample[각이 π 의 유리수배가 아닌 경우]
$r = \dfrac{1}{\pi}\arccos\dfrac{1}{3}$이면 $\cos(r\pi) = \dfrac{1}{3}$은 유리수이지만 다섯 값에 들지 않습니다. (4)에 의해 이 $r$은 무리수입니다. (2)에서 $r$이 유리수라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\cos(\pi/5)$는 유리수인가? 그 값 $\dfrac{1 + \sqrt{5}}{4}$를 쓰지 않고 답하라.]
유리수가 아닙니다. $r = 1/5$은 $0 \le r \le 1$인 유리수이고 (3)의 다섯 수 가운데 하나가 아니기 때문입니다.
:::

:::check[(1)에서 $m = 1$이면 어떻게 되는가? 그것이 정리의 결론과 어떻게 이어지는가?]
$c$가 정수이면 $c^2 - 2$도 정수라서 기약분모는 $1$ 그대로입니다. $m = 1$이면 $m^2 = 1$이라 분모가 커지지 않으므로 모순이 생기지 않습니다. 실제로 $c_0 = 1$이면 $1, -1, -1, \dots$, $c_0 = 0$이면 $0, -2, 2, 2, \dots$로 값이 몇 개뿐입니다. (2)의 다섯 값이 바로 이 경우입니다.
:::
