---
title: 실수의 합곱 정리
title_en: Sum–Product Theorem for the Real Numbers
aliases: [합곱 정리, 합곱 부등식, 합곱 현상, sum–product theorem, sum–product phenomenon]
kind: theorem
field: number-theory
msc: ["11B75", "11B30"]
level: undergrad
summary: 실수의 유한집합은 덧셈집합과 곱셈집합이 함께 작을 수 없다는 것을 증명한다. 둘 가운데 큰 쪽의 크기는 집합의 크기의 3분의 4 제곱을 로그의 세제곱근 크기의 수로 나눈 것 이상이며, 상수를 모두 밝혀 적는다.
requires: [finite-set, sumset, additive-energy, energy-and-sumset-size, solymosi-multiplicative-energy, number-groups, natural-logarithm, real-power, power-of-a-real-number, disjoint-union-count, integers-modulo-n]
proof: full
sources:
  - ref: solymosi-multiplicative-energy
    loc: "초록과 1절(역사), p. 1; Theorem 2.1, Corollary 2.2, p. 2; 증명은 2.1절, pp. 2–3; 3절, p. 5"
    checked: original
    note: "(1)의 (i)은 Theorem 2.1 에서 ⌈log |A|⌉ 를 L(n) 으로 바꾼 것이다. Corollary 2.2 는 양의 실수의 집합에서 큰 쪽이 |A|^{4/3} / (2⌈log |A|⌉^{1/3}) 이상이라는 것이고, (1)의 (ii)는 2 대신 4 의 세제곱근을 쓴다. 출처는 양수의 집합으로 진술하고 초록에서는 실수의 유한집합 전체에 대하여 |A|^{4/3−ε} 을 말한다. (2)는 양수인 부분과 음수인 부분 가운데 큰 쪽에 (1)을 써서 상수까지 적은 것이다. 3절의 첫머리는 곱셈집합이 작으면 덧셈집합의 크기의 지수가 3/2 에 가까워진다는 것이 Theorem 2.1 에서도 나온다고 적는데, 곱셈집합의 크기가 2n 이하일 때를 묻는 확인 질문과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$A$가 실수의 공집합이 아닌 [[finite-set|유한집합]]이고 $n = |A|$라 하자. $A + A$는 실수의 덧셈군에서의 [[sumset|덧셈집합]]이고
$$
A \cdot A = \{ab : a, b \in A\}
$$
이다. $0 \in A$이면 $0 \in A \cdot A$이다. $0 \notin A$이면 $A \cdot A$는 [[additive-energy|덧셈 에너지]]의 진술에서 정한 곱셈집합이다. 두 집합의 크기 가운데 큰 것을
$$
M = \max\{|A + A|,\ |A \cdot A|\}
$$
로 쓴다. $L(n)$은 $2^{L-1} \le n < 2^L$인 자연수 $L$, 곧 [[solymosi-multiplicative-energy|솔리모시의 곱셈 에너지 어림]]의 (1)의 이진 자릿수이다.

1. (양의 실수) $A$의 원소가 모두 양수라 하자.
   - (i) $|A \cdot A|\,|A + A|^2 \ge \dfrac{n^4}{4\,L(n)}$이다.
   - (ii) $M \ge \dfrac{n^{4/3}}{(4\,L(n))^{1/3}}$이다.
2. (일반 실수) $A$에 음수나 $0$이 있어도 다음이 성립한다.
   - (i) $M^3 \ge \dfrac{(n - 1)^4}{64\,L(n)}$이다.
   - (ii) $M^3 \ge \dfrac{n^4}{1024\,L(n)}$이다.
   - (iii) $\varepsilon$이 양의 실수이고
     $$
     c_\varepsilon = \Bigl(1024\Bigl(1 + \frac{2}{3\varepsilon}\Bigr)\Bigr)^{-1/3}
     $$
     이면 $M \ge c_\varepsilon\, n^{4/3 - \varepsilon}$이다. 양수 $c_\varepsilon$은 $\varepsilon$만으로 정해지고 $A$와 $n$에 따라 달라지지 않는다.
:::

:::english
Let $A$ be a nonempty finite set of real numbers and let $n = |A|$. $A + A$ is the sumset in the additive group of real numbers, and
$$
A \cdot A = \{ab : a, b \in A\}.
$$
If $0 \in A$ then $0 \in A \cdot A$. If $0 \notin A$ then $A \cdot A$ is the product set defined in the entry on additive energy. The larger of the two sizes is written
$$
M = \max\{|A + A|,\ |A \cdot A|\}.
$$
$L(n)$ is the natural number $L$ with $2^{L-1} \le n < 2^L$, that is, the binary length of (1) in the entry on Solymosi's bound on multiplicative energy.

1. (Positive real numbers) Let all elements of $A$ be positive.
   - (i) $|A \cdot A|\,|A + A|^2 \ge \dfrac{n^4}{4\,L(n)}$.
   - (ii) $M \ge \dfrac{n^{4/3}}{(4\,L(n))^{1/3}}$.
2. (Arbitrary real numbers) The following hold even if $A$ contains negative numbers or $0$.
   - (i) $M^3 \ge \dfrac{(n - 1)^4}{64\,L(n)}$.
   - (ii) $M^3 \ge \dfrac{n^4}{1024\,L(n)}$.
   - (iii) If $\varepsilon$ is a positive real number and
     $$
     c_\varepsilon = \Bigl(1024\Bigl(1 + \frac{2}{3\varepsilon}\Bigr)\Bigr)^{-1/3},
     $$
     then $M \ge c_\varepsilon\, n^{4/3 - \varepsilon}$. The positive number $c_\varepsilon$ is determined by $\varepsilon$ alone and does not depend on $A$ or $n$.
:::

## 직관

등차수열은 더하기에 대해 잘 정돈되어 있어 $A + A$가 작습니다. 등비수열은 곱하기에 대해 잘 정돈되어 있어 $A \cdot A$가 작습니다. 두 가지로 한꺼번에 정돈된 집합이 있을까요? 합곱 정리는 실수에서는 그런 집합이 없다고 말합니다. $n$이 크면 $|A + A|$와 $|A \cdot A|$ 가운데 적어도 하나는 $n$보다 훨씬 커서, $n^{4/3}$에 가까운 크기가 됩니다.

증명은 [[energy-and-sumset-size|에너지와 크기의 관계]]와 솔리모시의 어림을 잇는 한 줄입니다. $A \cdot A$가 작으면 곱이 많이 겹치므로 곱셈 에너지가 큽니다. 그런데 솔리모시의 어림에 의해 곱셈 에너지가 크면 $A + A$가 큽니다. 두 집합이 함께 작을 수는 없습니다.

솔리모시의 어림은 양수의 집합에 대한 것입니다. 실수의 유한집합에서 $0$을 빼면 양수인 부분이나 음수인 부분 가운데 하나는 나머지의 절반 이상입니다. 음수인 부분이 크면 부호를 모두 바꿉니다. 부호를 바꾸어도 합의 개수와 곱의 개수는 그대로입니다. 그래서 일반 실수에서는 상수만 나빠집니다.

## 증명

:::idea
곱셈 에너지를 $|A \cdot A|$로 아래에서, $|A + A|^2$으로 위에서 누릅니다.
:::

:::hint
$n^4 \le |A \cdot A|\,E_{\times}(A, A)$입니다.
:::

:::hint
(2)의 (iii)에서는 $\ln x \le x - 1$을 $x = n^{3\varepsilon}$에 쓰면 $L(n)$을 $n^{3\varepsilon}$의 상수배로 누를 수 있습니다.
:::

:::proof
**(1)** (i) 덧셈 에너지와 덧셈집합의 크기의 (2)의 (ii)를 곱셈군 $\mathbb{R} - \{0\}$([[number-groups|수로 이루어진 군]]의 (3))에서 읽으면 $n^4 \le |A \cdot A|\,E_{\times}(A, A)$이다. 솔리모시의 곱셈 에너지 어림의 (2)에 의해
$$
n^4 \le |A \cdot A| \cdot 4\,L(n)\,|A + A|^2
$$
이고, $4\,L(n) > 0$으로 나눈다.

(ii) $|A \cdot A| \le M$이고 $|A + A| \le M$이므로 (i)에 의해 $M^3 \ge n^4/(4\,L(n))$이다. 양쪽은 양수이고, 지수가 양수인 거듭제곱은 순서를 지키므로([[real-power|양수의 실수 거듭제곱]]의 (6)의 (ii)) 양변의 $\frac{1}{3}$제곱을 비교하면 된다. 지수법칙은 같은 항목의 (4)이다.

**(2)** (i) $n = 1$이면 오른쪽이 $0$이다. $n \ge 2$라 하자. $A$의 양수 전체의 집합을 $P$, 음수 전체의 집합을 $N$이라 하면 $P$와 $N$은 서로소이고 $|P| + |N| \ge n - 1$이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)). $|P| \ge |N|$이면 $B = P$, $|P| < |N|$이면 $B = -N$이라 하고 $k = |B|$라 하자. $B$는 양의 실수의 유한집합이고 $k \ge \frac{n - 1}{2} > 0$이다.

$|B + B| \le |A + A|$이고 $|B \cdot B| \le |A \cdot A|$이다. $B = P$이면 $B + B \subseteq A + A$이고 $B \cdot B \subseteq A \cdot A$이기 때문이다. $B = -N$이면 $B + B = -(N + N)$이므로 $|B + B| = |N + N| \le |A + A|$이고(덧셈집합의 (1)의 (iii)과 (3)의 (iii)), $(-a)(-b) = ab$이므로 $B \cdot B = N \cdot N \subseteq A \cdot A$이다. 따라서 $B$에 (1)의 (i)을 쓰면
$$
\begin{aligned}
M^3 &\ge |B \cdot B|\,|B + B|^2 \\
&\ge \frac{k^4}{4\,L(k)} \ge \frac{(n - 1)^4}{64\,L(n)}
\end{aligned}
$$
이다. 마지막 부등식에서 $k \le n$이므로 $L(k) \le L(n)$이라는 것과 $k^4 \ge (n - 1)^4/16$을 썼다.

(ii) $n = 1$이면 $M = 1$이고 오른쪽은 $\frac{1}{1024}$이다. $n \ge 2$이면 $n - 1 \ge \frac{n}{2}$이므로 $(n - 1)^4 \ge \frac{n^4}{16}$이고, (i)에서 나온다.

(iii) $\delta = 3\varepsilon$이라 하자. [[natural-logarithm|자연로그]]의 (6)의 $\ln x \le x - 1$을 $x = n^\delta$에 쓰면 $\ln(n^\delta) = \delta \ln n$이므로(양수의 실수 거듭제곱의 (4)의 (i)) $\ln n \le n^\delta/\delta$이다. 자연로그의 (6)에 의해 $\ln 2 > \frac{1}{2}$이고 $\ln n \ge 0$이며, $n \ge 1$이므로 $n^\delta \ge 1$이다. 솔리모시의 곱셈 에너지 어림의 (1)에 의해
$$
\begin{aligned}
L(n) &\le 1 + \frac{\ln n}{\ln 2} \le 1 + 2\ln n \\
&\le n^\delta + \frac{2n^\delta}{\delta} = \Bigl(1 + \frac{2}{3\varepsilon}\Bigr)n^{3\varepsilon}
\end{aligned}
$$
이다. 이것을 (ii)에 넣으면
$$
M^3 \ge \frac{n^{4 - 3\varepsilon}}{1024\bigl(1 + \frac{2}{3\varepsilon}\bigr)} = \bigl(c_\varepsilon\, n^{4/3 - \varepsilon}\bigr)^3
$$
이고, 두 양수의 세제곱의 순서는 두 수의 순서와 같다([[power-of-a-real-number|거듭제곱]]의 (6)의 (iii)).
:::

## 예시와 반례

:::example[등차수열과 등비수열]
$A = \{1, 2, \dots, 16\}$이면 $|A + A| = 31$이지만 서로 다른 곱은 $97$개입니다. $A = \{1, 2, 4, \dots, 2^{15}\}$이면 $|A \cdot A| = 31$이지만 $|A + A| = 136$입니다. 두 집합 모두 $n = 16$이고 $L(16) = 5$이므로 (1)의 (i)의 오른쪽은 $\frac{16^4}{20} = 3276.8$입니다. 왼쪽은 각각 $97 \cdot 31^2 = 93217$과 $31 \cdot 136^2 = 573376$입니다.
:::

:::example[0과 음수가 있는 집합]
$A = \{-1, 0, 1\}$이면 $A + A = \{-2, -1, 0, 1, 2\}$이고 $A \cdot A = \{-1, 0, 1\}$입니다. $M = 5$이고 $L(3) = 2$이므로 (2)의 (i)은 $125 \ge \frac{16}{128}$이라고 말합니다. 증명에서는 양수인 부분 $\{1\}$만 남습니다.
:::

:::counterexample[실수가 아닌 환에서는 거짓]
$A$를 다른 환의 부분집합으로 바꾸면 (2)의 (ii)가 거짓일 수 있습니다. $n = 2^{14} = 16384$이고 $A$가 [[integers-modulo-n|법 n의 정수]]의 환 $\mathbb{Z}_n$ 전체라 합시다. $A$는 덧셈과 곱셈에 닫혀 있고 $a + [0] = a$, $a \cdot [1] = a$이므로 $A + A$와 $A \cdot A$는 모두 $A$이고 $M = n$입니다. $L(n) = 15$이고 $1024 \cdot 15 = 15360 < n$이므로 $\frac{n^4}{1024\,L(n)} > n^3 = M^3$입니다. 실수에는 이렇게 덧셈과 곱셈에 함께 닫힌 큰 유한집합이 없습니다.
:::

## 역사와 맥락

솔리모시의 논문(출처 항목 `solymosi-multiplicative-energy`)의 서론에 따르면, 에르되시와 세메레디는 정수의 유한집합 $A$에서 큰 쪽의 크기가 $|A|^{2 - \varepsilon}$ 이상이라고 추측했고($|A|$가 커질 때 $\varepsilon$은 $0$으로 갑니다), 어떤 $\delta > 0$에 대하여 $|A|^{1 + \delta}$ 이상이라는 것을 증명했습니다. 그 뒤 $\delta$의 값이 $\frac{1}{31}$, $\frac{1}{15}$, $\frac{1}{4}$, $\frac{3}{14}$으로 여러 논문에서 얻어졌고, 솔리모시의 논문이 $\frac{4}{3}$에 가까운 지수를 얻었습니다.

## 확인 질문

:::check[(2)의 (i)은 $A = \{0\}$에서 무엇을 말하나요?]
$n = 1$이므로 오른쪽이 $0$이고 왼쪽은 $M^3 = 1$입니다. 이때 양수인 부분과 음수인 부분은 모두 공집합이어서 (1)을 쓸 수 없지만, 부등식은 저절로 성립합니다.
:::

:::check[$|A \cdot A| \le 2n$인 양의 실수의 유한집합 $A$에서 $|A + A|$는 얼마나 커야 하나요?]
(1)의 (i)에 의해 $|A + A|^2 \ge \frac{n^4}{4\,L(n) \cdot 2n} = \frac{n^3}{8\,L(n)}$이므로 $|A + A| \ge \frac{n^{3/2}}{\sqrt{8\,L(n)}}$입니다. 곱셈집합이 아주 작으면 덧셈집합은 $n^{4/3}$보다 더 큰 $n^{3/2}$에 가까운 크기가 됩니다.
:::
