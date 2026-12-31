---
title: 보편 해시족
title_en: Universal Hash Family
aliases: [보편 해시, 강한 보편 해시족, 차이 보편 해시족, 해시족, 씨앗, 카터와 웨그먼의 해시, universal hashing, strongly universal, pairwise independent hashing, almost delta-universal, Carter-Wegman hashing]
kind: definition
field: computer-science
msc: ["68P05", "94A60"]
level: undergrad
summary: 씨앗을 고르게 뽑아 함수 하나를 고를 때, 서로 다른 두 입력의 값이 같을 확률이 작은 함수의 모임을 보편 해시족이라 한다. 두 값의 쌍이 고르게 퍼지면 강한 보편이라 한다. 유한체의 직선, 성분의 일차 결합, 다항식의 값, 그리고 소수로 나눈 나머지로 만든 예를 증명하고, 겹칠 확률의 하한을 구한다.
requires: [symmetric-encryption-scheme, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, properties-of-probability, field, finite-integral-domain-is-a-field, existence-and-uniqueness-of-finite-fields, factor-theorem-for-polynomials, evaluation-homomorphism, integers-modulo-n, division-theorem, group, sum-over-a-finite-set, cauchy-schwarz-inequality, number-of-elements-is-unique, number-of-functions]
sources:
  - ref: thorup-high-speed-hashing
    loc: "2절과 Exercise 2.3, p. 2; 2.2절의 (1)–(2)와 그 증명, p. 4–5; 3절, p. 8; 3.2절의 (14), p. 11; 5.3절, p. 19"
    checked: original
    note: "보편, 강한 보편, 소수로 나눈 나머지의 해시, 직선의 강한 보편성, 다항식 해시의 겹칠 확률이 출처에 있다. 출처는 소수 p 의 ℤ_p 위에서 적고 이 항목은 아무 유한체에서 적는다. (4)의 다항식에는 상수항이 없어 겹칠 확률 대신 차가 정해진 값일 확률을 어림할 수 있다. (5)에서 출처는 m > 1 일 때 1/m 보다 작다는 것까지 보인다. 반례 '보편이지만 강한 보편이 아닌 해시족'의 항등함수는 Exercise 2.3 에 있다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "(Simplified) GCM encryption, lec_06_CCA.md:236–246, #equnivhash; lec_12_lattices.md:352"
    checked: original
    note: "출처가 universal 이라 부르는 것이 이 항목의 강한 보편이다. lec_12 에서는 서로 다른 두 입력의 값이 겹칠 확률이 값의 개수의 역수 이하인 것을 universal 이라 하며, 이 항목의 보편이 이것이다. lec_06 의 각주는 겹칠 확률이 ε 이하인 것을 ε-almost universal 이라 한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
무작위 원소와 "균등하다"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이다. $\mathcal{X}$, $\mathcal{Y}$, $\mathcal{S}$는 공집합이 아닌 유한집합이다.

**해시족.** $s \in \mathcal{S}$마다 함수 $h_s : \mathcal{X} \to \mathcal{Y}$가 정해져 있을 때 이 함수들을 $\mathcal{X}$에서 $\mathcal{Y}$로의 **해시족**(hash family)이라 하고 $(h_s)_{s \in \mathcal{S}}$로 쓴다. $\mathcal{S}$의 원소를 **씨앗**(seed)이라 한다. $S$는 $\mathcal{S}$에서 균등한 무작위 원소이고 $\delta$는 실수이다.

- 서로 다른 모든 $x, x' \in \mathcal{X}$에서 $P(h_S(x) = h_S(x')) \le \delta$이면 해시족이 **$\delta$-보편**이라 한다. $1/|\mathcal{Y}|$-보편이면 **보편**(universal)이라 한다.
- 서로 다른 모든 $x, x' \in \mathcal{X}$와 모든 $y, y' \in \mathcal{Y}$에서
  $$
  \begin{aligned}
  &P\bigl(h_S(x) = y,\ h_S(x') = y'\bigr) \\
  &= \frac{1}{|\mathcal{Y}|^2}
  \end{aligned}
  $$
  이면 **강한 보편**(strongly universal)이라 한다.
- $\mathcal{Y}$가 [[group|아벨군]]이고 그 연산을 $+$로 쓸 때, 서로 다른 모든 $x, x' \in \mathcal{X}$와 모든 $c \in \mathcal{Y}$에서 $P(h_S(x) - h_S(x') = c) \le \delta$이면 **$\delta$-차이 보편**이라 한다.

다음이 성립한다. $F$는 원소가 유한개인 [[field|체]]이다.

1. (세 조건의 관계) $\delta$-차이 보편이면 $\delta$-보편이다. $|\mathcal{X}| \ge 2$이고 해시족이 강한 보편이면, 모든 $x \in \mathcal{X}$에서 $h_S(x)$는 $\mathcal{Y}$에서 균등하고, 서로 다른 $x$, $x'$에서 $h_S(x)$와 $h_S(x')$은 독립이며, 해시족은 보편이다. 이때 $\mathcal{Y}$가 아벨군이면 $1/|\mathcal{Y}|$-차이 보편이다.
2. (직선) 씨앗이 $(a, b) \in F \times F$이고 $h_{a,b}(x) = ax + b$인 $F$에서 $F$로의 해시족은 강한 보편이다.
3. (일차 결합) $n$이 자연수이고 씨앗이 $a \in F^n$이며 $h_a(x) = a_1 x_1 + \cdots + a_n x_n$인 $F^n$에서 $F$로의 해시족은, 서로 다른 $x$, $x'$과 $c \in F$에서 $P(h_S(x) - h_S(x') = c) = 1/|F|$이다. 씨앗이 $(a, b) \in F^n \times F$이고 값이 $h_a(x) + b$인 해시족은 강한 보편이다.
4. (다항식의 값) $\ell$이 자연수이고 씨앗이 $a \in F$이며
   $$
   h_a(x) = x_1 a + x_2 a^2 + \cdots + x_\ell a^\ell
   $$
   인 $F^\ell$에서 $F$로의 해시족은 $\ell/|F|$-차이 보편이다. 씨앗이 $(a, b) \in F \times F$이고 $g_{a,b}(x) = h_a(x) + b$인 해시족에서는, 모든 $x$에서 $g_{A,B}(x)$가 $F$에서 균등하고, 서로 다른 $x$, $x'$과 $y, y' \in F$에서
   $$
   \begin{aligned}
   &P\bigl(g_{A,B}(x) = y,\ g_{A,B}(x') = y'\bigr) \\
   &\le \frac{\ell}{|F|^2}
   \end{aligned}
   $$
   이다. 여기서 $(A, B)$는 $F \times F$에서 균등하다.
5. (소수로 나눈 나머지) $p$가 소수, $m$이 자연수이고 정수 $z$를 자연수 $d$로 나눈 나머지를 $z \bmod d$로 쓰자. 씨앗이 $1 \le a \le p - 1$, $0 \le b \le p - 1$인 정수의 쌍 $(a, b)$이고
   $$
   \begin{aligned}
   &h_{a,b}(x) \\
   &= \bigl((ax + b) \bmod p\bigr) \bmod m
   \end{aligned}
   $$
   인 $\{0, \dots, p - 1\}$에서 $\{0, \dots, m - 1\}$로의 해시족은 보편이다.
6. (겹칠 확률의 하한) $|\mathcal{X}| \ge 2$이고 해시족이 $\delta$-보편이면
   $$
   \delta \ge \frac{|\mathcal{X}|/|\mathcal{Y}| - 1}{|\mathcal{X}| - 1}
   $$
   이다.
:::

:::english
Let $\mathcal{X}$, $\mathcal{Y}$, $\mathcal{S}$ be nonempty finite sets.

**Hash families.** If a function $h_s : \mathcal{X} \to \mathcal{Y}$ is given for each $s \in \mathcal{S}$, these functions are called a **hash family** from $\mathcal{X}$ to $\mathcal{Y}$, written $(h_s)_{s \in \mathcal{S}}$. The elements of $\mathcal{S}$ are called **seeds**. Let $S$ be uniform on $\mathcal{S}$ and $\delta$ a real number.

- If $P(h_S(x) = h_S(x')) \le \delta$ for all distinct $x, x' \in \mathcal{X}$, the family is **$\delta$-universal**. A $1/|\mathcal{Y}|$-universal family is called **universal**.
- If $P(h_S(x) = y, h_S(x') = y') = 1/|\mathcal{Y}|^2$ for all distinct $x, x' \in \mathcal{X}$ and all $y, y' \in \mathcal{Y}$, the family is **strongly universal**.
- If $\mathcal{Y}$ is an abelian group written additively and $P(h_S(x) - h_S(x') = c) \le \delta$ for all distinct $x, x' \in \mathcal{X}$ and all $c \in \mathcal{Y}$, the family is **$\delta$-difference universal**.

The following hold, where $F$ is a finite field.

1. (Relations) A $\delta$-difference universal family is $\delta$-universal. If $|\mathcal{X}| \ge 2$ and the family is strongly universal, then $h_S(x)$ is uniform on $\mathcal{Y}$ for every $x$, $h_S(x)$ and $h_S(x')$ are independent for distinct $x$, $x'$, and the family is universal; if moreover $\mathcal{Y}$ is an abelian group, it is $1/|\mathcal{Y}|$-difference universal.
2. (Lines) The family from $F$ to $F$ with seeds $(a, b) \in F \times F$ and $h_{a,b}(x) = ax + b$ is strongly universal.
3. (Linear combinations) Let $n$ be a natural number. For the family from $F^n$ to $F$ with seeds $a \in F^n$ and $h_a(x) = a_1 x_1 + \cdots + a_n x_n$ we have $P(h_S(x) - h_S(x') = c) = 1/|F|$ for distinct $x$, $x'$ and $c \in F$. The family with seeds $(a, b) \in F^n \times F$ and values $h_a(x) + b$ is strongly universal.
4. (Values of polynomials) Let $\ell$ be a natural number. The family from $F^\ell$ to $F$ with seeds $a \in F$ and $h_a(x) = x_1 a + x_2 a^2 + \cdots + x_\ell a^\ell$ is $\ell/|F|$-difference universal. For the family with seeds $(a, b) \in F \times F$ and $g_{a,b}(x) = h_a(x) + b$, the element $g_{A,B}(x)$ is uniform on $F$ for every $x$, and $P(g_{A,B}(x) = y, g_{A,B}(x') = y') \le \ell/|F|^2$ for distinct $x$, $x'$ and $y, y' \in F$, where $(A, B)$ is uniform on $F \times F$.
5. (Remainders modulo a prime) Let $p$ be a prime and $m$ a natural number, and write $z \bmod d$ for the remainder of the integer $z$ on division by the natural number $d$. The family from $\{0, \dots, p - 1\}$ to $\{0, \dots, m - 1\}$ whose seeds are the pairs of integers $(a, b)$ with $1 \le a \le p - 1$, $0 \le b \le p - 1$ and $h_{a,b}(x) = ((ax + b) \bmod p) \bmod m$ is universal.
6. (Lower bound for collisions) If $|\mathcal{X}| \ge 2$ and the family is $\delta$-universal, then $\delta \ge \frac{|\mathcal{X}|/|\mathcal{Y}| - 1}{|\mathcal{X}| - 1}$.
:::

## 직관

사람이 많은 행사에서 외투를 번호표가 붙은 칸 $m$개에 나누어 넣는다고 합시다. 이름의 첫 글자로 칸을 정하면 성이 같은 사람들이 한 칸에 몰립니다. 규칙을 하나로 정해 두면 언제나 그 규칙에 나쁜 손님들이 있습니다. 그래서 규칙을 여러 개 마련해 두고, 손님이 오기 전에 하나를 무작위로 뽑습니다. 그러면 어떤 두 손님을 데려와도 둘이 같은 칸에 들어갈 확률이 작습니다. 확률은 손님이 아니라 규칙을 뽑는 데서 나옵니다.

보편은 "겹칠 확률이, 두 값을 따로따로 고르게 뽑았을 때보다 크지 않다"는 말입니다. 강한 보편은 "두 값의 쌍이, 따로따로 고르게 뽑은 쌍과 똑같이 퍼진다"는 말입니다. 직선 $ax + b$가 강한 보편인 까닭은 두 점을 지나는 직선이 하나이기 때문입니다. $x$, $x'$에서의 높이를 아무렇게나 정해도 그 두 점을 지나는 직선이 꼭 하나 있으므로, 높이의 쌍마다 확률이 같습니다. 기울기가 $0$인 직선도 포함합니다.

씨앗의 길이도 중요합니다. (3)에서는 입력이 $n$개의 원소이면 씨앗도 $n$개입니다. (4)는 입력이 아무리 길어도 씨앗이 원소 하나입니다. 그 대신 겹칠 확률이 $\ell$배까지 커집니다. 서로 다른 두 입력이 주는 두 다항식은 많아야 $\ell$개의 점에서 만난다는 것이 그 까닭입니다.

(6)은 겹치는 일을 아주 없앨 수 없다고 말합니다. 입력이 값보다 훨씬 많으면 오른쪽은 $1/|\mathcal{Y}|$에 가깝습니다. 그럴 때 보편이라는 조건은 바랄 수 있는 가장 좋은 것에 가깝습니다.

## 성질의 증명

:::proof
**(1)** 차이 보편의 조건에서 $c = 0$으로 두면 $\delta$-보편이다. 강한 보편이라 하고 $x \ne x'$이라 하자. $x$를 정하면 $|\mathcal{X}| \ge 2$이므로 그런 $x'$이 있고, $y'$에 대해 더하면 $P(h_S(x) = y) = |\mathcal{Y}| \cdot |\mathcal{Y}|^{-2} = 1/|\mathcal{Y}|$이다. 따라서 두 값은 균등하고, 쌍의 확률이 두 확률의 곱이므로 독립이다. $y = y'$인 쌍 $|\mathcal{Y}|$개의 확률을 더하면 $P(h_S(x) = h_S(x')) = 1/|\mathcal{Y}|$이다. 아벨군이면 $y - y' = c$인 쌍도 $|\mathcal{Y}|$개이므로 같은 값이다.

**(2)** $x \ne x'$이라 하자. $ax + b = y$이고 $ax' + b = y'$이면 빼서 $a(x - x') = y - y'$이므로 $a = (y - y')(x - x')^{-1}$이고 $b = y - ax$이다. 거꾸로 이 $(a, b)$는 두 식을 만족한다. 씨앗 $|F|^2$개 가운데 꼭 하나이므로 확률은 $1/|F|^2$이다.

**(3)** $x \ne x'$이면 $x_i \ne x'_i$인 $i$가 있다. $a$의 다른 성분을 모두 정하면 $\sum_{j} a_j(x_j - x'_j) = c$는 $a_i$에 대한 일차방정식이고 $x_i - x'_i \ne 0$이므로 해가 꼭 하나이다. 따라서 식을 만족하는 $a$는 $|F|^{n-1}$개이고 확률은 $1/|F|$이다. $b$를 더한 해시족에서 두 값이 $y$, $y'$인 것은 $h_a(x) - h_a(x') = y - y'$이고 $b = y - h_a(x)$라는 것과 같다. 앞의 식을 만족하는 $a$마다 $b$가 하나이므로 씨앗은 $|F|^{n-1}$개이고 확률은 $|F|^{n-1}/|F|^{n+1} = 1/|F|^2$이다.

**(4)** $x \ne x'$, $c \in F$라 하자. $f = \sum_{i=1}^{\ell} (x_i - x'_i)X^i - c \in F[X]$는 $X$, $\dots$, $X^\ell$의 계수 가운데 $0$이 아닌 것이 있으므로 $f \ne 0$이고 차수가 $\ell$ 이하이다. $h_a(x) - h_a(x') = c$인 것은 $f(a) = 0$이라는 것이고, [[factor-theorem-for-polynomials|인수 정리]]의 (4)에 의해 그런 $a$는 $\ell$개 이하이다. 따라서 확률은 $\ell/|F|$ 이하이다. $g_{a,b}$에서는 (3)처럼 $h_a(x) - h_a(x') = y - y'$인 $a$마다 $b$가 하나이므로 씨앗은 $\ell$개 이하이고 확률은 $\ell/|F|^2$ 이하이다. 또 $a$마다 $h_a(x) + b = y$인 $b$가 하나이므로 $g_{A,B}(x)$는 균등하다.

**(5)** $x$, $x'$이 $\{0, \dots, p - 1\}$의 서로 다른 원소라 하자. 나머지를 $\mathbb{Z}_p$의 원소와 짝지으면 $\mathbb{Z}_p$는 체이므로([[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)) (2)의 증명에 의해 $(a, b)$에 $q = (ax + b) \bmod p$와 $r = (ax' + b) \bmod p$의 쌍을 대응시키는 것은 $0 \le a, b \le p - 1$인 쌍에서 $0 \le q, r \le p - 1$인 쌍으로의 전단사이다. $a = 0$인 것은 정확히 $q = r$일 때이다. 따라서 씨앗 전체는 $q \ne r$인 쌍 전체와 짝지어진다.

$q$를 정하자. $0 \le r \le p - 1$이고 $r$과 $q$를 $m$으로 나눈 나머지가 같은 $r$은 모두 $q_0 + jm$($q_0 = q \bmod m$, $j \ge 0$)의 꼴이므로, 그 개수를 $N$이라 하면 $(N - 1)m \le p - 1$이다. $r = q$를 빼면 $N - 1 \le (p - 1)/m$개이다. 그러므로 $h_{a,b}(x) = h_{a,b}(x')$인 씨앗은 $p(p - 1)/m$개 이하이고, 씨앗은 모두 $p(p-1)$개이므로 확률은 $1/m$ 이하이다.

**(6)** $s \in \mathcal{S}$를 정하고 $y \in \mathcal{Y}$마다 $h_s(x) = y$인 $x$의 개수를 $n_y$라 하자. $\sum_y n_y = |\mathcal{X}|$이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)에 의해 $|\mathcal{X}|^2 \le |\mathcal{Y}| \sum_y n_y^2$이다. $\sum_y n_y^2$은 $h_s(x) = h_s(x')$인 순서쌍 $(x, x')$의 개수이므로, $x \ne x'$인 것만 세면 $|\mathcal{X}|^2/|\mathcal{Y}| - |\mathcal{X}|$개 이상이다. $x \ne x'$인 순서쌍에 대한 $P(h_S(x) = h_S(x'))$의 합은 이 개수를 $s$에 대해 평균한 것이므로
$$
\delta|\mathcal{X}|(|\mathcal{X}| - 1) \ge \frac{|\mathcal{X}|^2}{|\mathcal{Y}|} - |\mathcal{X}|
$$
이다. $|\mathcal{X}|(|\mathcal{X}| - 1) > 0$으로 나눈다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_5$의 직선]
$F = \mathbb{Z}_5$에서 $x = [1]$, $x' = [3]$의 값이 차례로 $[4]$, $[2]$인 직선을 찾으면 $a = ([4] - [2])([1] - [3])^{-1} = [2][3]^{-1} = [2][2] = [4]$이고 $b = [4] - [4] = [0]$입니다. 씨앗 $25$개 가운데 하나뿐이므로 확률은 $\tfrac{1}{25}$입니다.
:::

:::example[긴 글의 다항식 해시]
$F$가 원소 $2^{128}$개의 체라 합시다. 소수의 거듭제곱마다 그만큼의 원소를 갖는 체가 있습니다([[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]). 글을 $F$의 원소 $2^{20}$개로 끊어 (4)의 해시를 쓰면 서로 다른 두 글의 값이 겹칠 확률은 $2^{20}/2^{128} = 2^{-108}$ 이하입니다. 씨앗은 $F$의 원소 하나입니다.
:::

:::counterexample[보편이지만 강한 보편이 아닌 해시족]
(3)의 $b$ 없는 해시족은 보편이지만 강한 보편이 아닙니다. $x = 0$이면 $h_a(0) = 0$이 언제나 성립하여 $h_S(0)$이 $F$에서 균등하지 않기 때문입니다. 한 점짜리 씨앗의 집합과 항등함수 $\mathcal{X} \to \mathcal{X}$로 된 해시족도 겹치는 일이 없으므로 보편이고, $|\mathcal{X}| \ge 2$이면 강한 보편이 아닙니다.
:::

:::counterexample[씨앗을 보고 고른 입력]
보편성은 두 입력을 씨앗과 관계없이 정했을 때의 말입니다. (5)의 해시족에서 $p > m$이면, 씨앗 $(a, b)$를 본 사람은 값이 겹치는 두 입력을 언제나 찾을 수 있습니다. 입력이 값보다 많기 때문입니다. $p = 5$, $m = 2$, $(a, b) = (1, 0)$이면 $h_{1,0}(0) = 0 = h_{1,0}(2)$입니다.
:::

## 확인 질문

:::check[$\mathcal{X}$의 원소가 $6$개, $\mathcal{Y}$의 원소가 $3$개이면 겹칠 확률의 상한 $\delta$는 얼마보다 작을 수 없나요? 그 값에 이르는 해시족이 있나요?]
(6)에 의해 $\delta \ge (2 - 1)/5 = \tfrac{1}{5}$입니다. $6$개를 둘씩 세 칸에 나누는 모든 함수를 해시족으로 삼으면 이를 수 있습니다. 어느 함수에서도 겹치는 순서쌍은 $6$개로 $30$개의 $\tfrac{1}{5}$이고, 입력을 바꾸어 적어도 해시족이 그대로이므로 모든 두 입력이 겹칠 확률이 같습니다. $\tfrac{1}{5}$은 $1/|\mathcal{Y}| = \tfrac{1}{3}$보다 작습니다.
:::

:::check[(4)에서 $h_a$에 상수항 $x_0$을 더해 입력을 $F^{\ell+1}$로 늘려도 차이 보편인가요?]
아닙니다. 상수항만 다른 $x$, $x'$에서는 차가 언제나 $x_0 - x'_0$이므로 그 값 $c$에서 확률이 $1$입니다. 겹칠 확률만 보면 이때는 $0$이고, 다른 경우에도 $\ell/|F|$ 이하여서 $\ell/|F|$-보편이기는 합니다.
:::
