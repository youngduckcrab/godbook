---
title: 네 변수의 하세–민코프스키 정리
title_en: The Hasse–Minkowski Theorem in Four Variables
aliases: [네 변수 이차형식의 국소–대역 원리, Hasse–Minkowski theorem for quaternary forms, rank four local–global principle]
kind: theorem
field: number-theory
msc: ["11E12", "11E20"]
level: undergrad
summary: 계수가 0 이 아닌 유리수인 네 변수의 대각형이 실수와 모든 소수의 p진수에서 등방이면 유리수에서도 등방이다. 두 변수씩 나누어 양쪽이 함께 나타내는 정수를 디리클레 정리로 찾고, 새로 생긴 소수에서도 그 정수가 나타내어진다는 것을 힐베르트 기호의 곱 공식으로 얻는다.
proof: full
requires: [prime-number, rational-numbers-field, square-root-exists, absolute-value, exponent-of-a-prime-in-a-rational-number, sum-of-two-squares-theorem, p-adic-numbers, legendre-symbol, squares-in-p-adic-numbers, squares-in-2-adic-numbers, equivalent-quadratic-forms, diagonalization-of-quadratic-forms, isotropic-quadratic-form, represented-values-and-isotropy, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, product-formula-and-quadratic-reciprocity, values-of-binary-forms-over-p-adic-numbers, locally-isotropic-everywhere, prime-with-prescribed-local-classes]
sources:
  - ref: hasse-principle-blueprint
    loc: "Hasse--Minkowski 절, Lemma isotr_of_rk_four 와 증명, blueprint/src/quadratic_forms.tex:446–464"
    checked: original
    note: "출처도 두 변수씩 나누고, 곳마다 양쪽이 함께 나타내는 수 x_v 를 잡고, 그 조건을 힐베르트 기호의 두 등식으로 적은 다음 세 변수의 정리를 두 번 쓴다. 출처는 모든 곳에서 두 등식을 만족하는 유리수 x 를 'Theorem thm:existence'(힐베르트 기호의 값을 미리 정한 유리수의 존재)에서 얻는다. 이 항목은 그 정리 대신 유한 개의 소수에서 종류를 맞춘 정수를 쓰고, 새로운 소수 하나에서의 등식을 곱 공식으로 얻는다. (1)은 그 단계를 따로 적은 것이다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "local_splitting, HasseMinkowski/RankFour.lean:89–104; represents_two_of_local_symbol, 194–232; rankFourDiagonalHM, 234–367; exists_rat_hilbertSym, HasseMinkowski/HilbertSymbol/Existence.lean:884–1089"
    checked: original
    note: "네 변수의 정리의 형식 증명이다. 길은 위 계획서와 같다. local_splitting 은 곳마다 함께 나타내는 값이 있다는 단계이고, represents_two_of_local_symbol 은 두 기호의 등식이 모든 곳에서 성립하면 두 변수의 대각형이 그 유리수를 유리수에서 나타낸다는 단계이다. 뒤의 것이 (1)의 증명의 마지막 문단과 같다. 두 등식을 모든 곳에서 만족하는 유리수는 exists_rat_hilbertSym 에서 얻는다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.1 의 증명의 n = 4 인 부분, p.74"
    checked: original
    note: "출처의 길은 다르다. 행렬식이 제곱인 경우를 세 변수의 정리에서 바로 얻고, 제곱이 아닌 경우에는 행렬식의 제곱근을 덧붙인 이차 확대체 위로 옮긴다. 그래서 유리수체만이 아니라 그 확대체 위의 세 변수 정리가 필요하다. 이 항목은 유리수체 위에서만 일한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 등방과 "나타낸다"는 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이고, $\mathbb{R}$나 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$($p$는 [[prime-number|소수]])에서 등방이거나 $e$를 나타낸다는 말과 "모든 곳에서 국소 등방"은 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 것이다. "$\mathbb{Q}_p$에서 같은 종류"와 "$p$의 대표"는 [[prime-with-prescribed-local-classes|유한 개의 소수에서 종류를 정한 정수]]의 것이다.

1. (소수 하나를 새로 가진 정수) $a$, $b$가 $0$이 아닌 정수이고, $p_1, \dots, p_s$($s \ge 1$)가 서로 다른 소수의 열이며 $p_1 = 2$이고, $ab$를 나누는 소수가 모두 이 열에 있다고 하자. $\sigma$는 $1$이거나 $-1$이고 $k_1, \dots, k_s$는 $0$ 이상인 정수이며 $\ell$은 $p_1, \dots, p_s$ 어느 것과도 다른 소수이고
   $$
   e = \sigma\, p_1^{k_1} p_2^{k_2} \cdots p_s^{k_s}\, \ell
   $$
   이라 하자. $\mathsf{q}[a, b]$가 $\mathbb{R}$에서 $e$를 나타내고 $1 \le i \le s$인 모든 $i$에 대하여 $\mathbb{Q}_{p_i}$에서 $e$를 나타내면, $\mathsf{q}[a, b]$는 $\mathbb{Q}$에서 $e$를 나타낸다.
2. (네 변수의 국소–대역 원리) $a_1$, $a_2$, $a_3$, $a_4$가 $0$이 아닌 [[rational-numbers-field|유리수]]라 하자. $\mathsf{q}[a_1, a_2, a_3, a_4]$가 $\mathbb{Q}$에서 등방인 것은 정확히 모든 곳에서 국소 등방일 때이다.
:::

:::english
Diagonal forms $\mathsf{q}[a_1, \dots, a_n]$, the word isotropic and "represents" are those of the entries on diagonalization and on isotropic forms. Being isotropic or representing $e$ over $\mathbb{R}$ or over $\mathbb{Q}_p$ (for a prime $p$), and "everywhere locally isotropic", are meant in the sense of the entry on everywhere locally isotropic forms. "Of the same class in $\mathbb{Q}_p$" and "representatives for $p$" are those of the entry on integers with prescribed classes.

1. (Integers with one new prime) Let $a$, $b$ be nonzero integers, and let $p_1, \dots, p_s$ ($s \ge 1$) be a list of distinct primes with $p_1 = 2$ that contains every prime dividing $ab$. Let $\sigma$ be $1$ or $-1$, let $k_1, \dots, k_s$ be integers $\ge 0$, let $\ell$ be a prime different from each of $p_1, \dots, p_s$, and put
   $$
   e = \sigma\, p_1^{k_1} p_2^{k_2} \cdots p_s^{k_s}\, \ell.
   $$
   If $\mathsf{q}[a, b]$ represents $e$ over $\mathbb{R}$ and over $\mathbb{Q}_{p_i}$ for every $i$ with $1 \le i \le s$, then $\mathsf{q}[a, b]$ represents $e$ over $\mathbb{Q}$.
2. (The local–global principle in four variables) Let $a_1$, $a_2$, $a_3$, $a_4$ be nonzero rational numbers. Then $\mathsf{q}[a_1, a_2, a_3, a_4]$ is isotropic over $\mathbb{Q}$ if and only if it is everywhere locally isotropic.
:::

## 직관

$ax^2 + by^2 = cz^2 + dw^2$을 풀려면 양쪽이 함께 나타내는 유리수 $e$를 하나 찾으면 됩니다. $e$를 정하고 나면 문제는 $ax^2 + by^2 = e$와 $cz^2 + dw^2 = e$ 둘로 나뉘고, 각각은 세 변수의 문제라 앞에서 풀었습니다. 그러니 할 일은 두 식이 모든 곳에서 풀리는 $e$를 고르는 것입니다.

곳마다 따로 보면 그런 $e$가 있습니다. 가정이 바로 그 말입니다. 하지만 유리수 $e$ 하나가 모든 곳에서 한꺼번에 맞아야 합니다. 다행히 신경 쓸 소수는 많지 않습니다. $a$, $b$, $e$를 모두 나누지 않는 홀수인 소수에서는 $ax^2 + by^2 = e$가 언제나 풀립니다. 그래서 계수를 나누는 소수와 $2$에서만 종류를 맞춘 정수를 [[prime-with-prescribed-local-classes|유한 개의 소수에서 종류를 정한 정수]]로 만듭니다. 대신 새로운 소수 $\ell$이 $e$에 하나 끼어들고, $\mathbb{Q}_{\ell}$에서 $e$가 어떤지는 아무도 정해 주지 않습니다.

여기서 곱 공식이 일을 합니다. $\mathsf{q}[a, b]$가 $e$를 나타내는지는 힐베르트 기호 두 개를 곱한 부호로 적히고, 이 부호를 모든 곳에 걸쳐 곱하면 $1$입니다. $\ell$이 아닌 모든 곳에서 부호가 $1$이면 $\ell$에서도 $1$일 수밖에 없습니다. 소수 하나만 남겨 둔 것이 이 때문입니다. 새로운 소수가 둘이었다면 두 곳의 부호가 함께 $-1$일 수 있습니다.

## 증명

:::idea
(1) $\mathsf{q}[a, b]$가 $K$에서 $e$를 나타내는 것은 $(e, -ab)_K (a, b)_K = 1$과 같다. $\mathbb{Q}_{\ell}$을 뺀 모든 곳에서 이 등식을 확인하고, 곱 공식으로 $\mathbb{Q}_{\ell}$에서의 등식을 얻은 다음 세 변수의 원리를 쓴다. (2) $\mathsf{q}[a, b]$와 $\mathsf{q}[c, d]$가 $abcd$를 나누는 소수와 $2$에서 함께 나타내는 종류를 정하고, 그 종류의 정수를 잡아 (1)을 두 번 쓴다.
:::

:::hint
네 변수의 방정식을 $ax^2 + by^2 = e = cz^2 + dw^2$으로 나누면 $e$는 어떤 조건을 만족해야 합니까?
:::

:::hint
$p$가 홀수이고 $a$, $b$, $e$에서 $p$의 지수가 모두 $0$이면 힐베르트 기호 $(e, -ab)_p$와 $(a, b)_p$는 얼마입니까?
:::

:::hint
$\mathbb{Q}_{\ell}$ 하나만 남았을 때 [[product-formula-and-quadratic-reciprocity|곱 공식과 이차 상호법칙]]의 (2)를 두 짝 $(e, -ab)$, $(a, b)$에 써 보세요.
:::

:::proof
**(1)의 증명.** $K$가 $\mathbb{R}$이거나 어떤 소수 $p$의 $\mathbb{Q}_p$일 때
$$
h_K = (e, -ab)_K\,(a, b)_K
$$
로 두자. 두 인수는 [[hilbert-symbol|힐베르트 기호]]이고 $1$이거나 $-1$이다. [[values-of-binary-forms-over-p-adic-numbers|p진수 위의 두 변수 이차형식이 나타내는 값]]의 (1)에 의해, $\mathsf{q}[a, b]$가 $K$에서 $e$를 나타내는 것은 정확히 $(e, -ab)_K = (a, b)_K$일 때, 곧 $h_K = 1$일 때이다.

첫째, $K = \mathbb{Q}_{\ell}$이 아닌 모든 $K$에서 $h_K = 1$임을 보인다. 그런 $K$는 다음 셋 가운데 하나이다.

- $K = \mathbb{R}$. 가정에 의해 $\mathsf{q}[a, b]$가 $\mathbb{R}$에서 $e$를 나타내므로 $h_{\mathbb{R}} = 1$이다.
- $1 \le i \le s$이고 $K = \mathbb{Q}_{p_i}$. 가정에 의해 $\mathsf{q}[a, b]$가 $\mathbb{Q}_{p_i}$에서 $e$를 나타내므로 $h_K = 1$이다.
- $p$가 $p_1, \dots, p_s, \ell$ 어느 것과도 다른 소수이고 $K = \mathbb{Q}_p$. $p_1 = 2$이므로 $p$는 홀수이다. $ab$를 나누는 소수는 모두 열에 있으므로 $p \nmid ab$이고, 따라서 $p \nmid a$이고 $p \nmid b$이다. 유한 개의 소수에서 종류를 정한 정수의 (3)의 (ii)에 의해 $e$에서 $p$의 지수는 $0$이다. 네 정수 $e$, $-ab$, $a$, $b$에서 $p$의 지수가 모두 $0$이므로([[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (1)의 (iii)) [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (4)에 의해 $(e, -ab)_p = (a, b)_p = 1$이고 $h_K = 1$이다.

둘째, $K = \mathbb{Q}_{\ell}$에서도 $h_K = 1$이다. 두 짝 $(e, -ab)$, $(a, b)$는 $0$이 아닌 유리수의 짝이고 $h_K$는 그 기호의 곱이다. [[product-formula-and-quadratic-reciprocity|곱 공식과 이차 상호법칙]]의 (2)를 이 두 짝과 $K_0 = \mathbb{Q}_{\ell}$에 쓴다. $K_0$을 뺀 나머지 모든 곳에서 $h_K = 1$임을 첫째에서 보였으므로 $h_{\mathbb{Q}_{\ell}} = 1$이다.

셋째, 유리수로 옮긴다. 첫째와 둘째에 의해 $\mathsf{q}[a, b]$는 모든 곳에서 $e$를 나타낸다. [[represented-values-and-isotropy|나타내는 값의 판정]]의 (2)를 각각의 $K$에 쓰면 $\mathsf{q}[a, b, -e]$는 모든 곳에서 국소 등방이다. 모든 곳에서 국소 등방인 이차형식의 (6)의 (ii)에 의해 $\mathsf{q}[a, b, -e]$는 $\mathbb{Q}$에서 등방이다. 다시 나타내는 값의 판정의 (2)를 $\mathbb{Q}$에 쓰면 $\mathsf{q}[a, b]$는 $\mathbb{Q}$에서 $e$를 나타낸다.

**(2)의 증명.** $\mathbb{Q}$에서 등방이면 모든 곳에서 국소 등방인 이차형식의 (1)의 (i)에 의해 모든 곳에서 국소 등방이다. 거꾸로 $\mathsf{q}[a_1, a_2, a_3, a_4]$가 모든 곳에서 국소 등방이라 하자.

*정수 계수로 고치기.* $a_k = u_k/v_k$($u_k$, $v_k$는 $0$이 아닌 정수)로 쓰고
$$
\begin{aligned}
a &= a_1v_1^2, & b &= a_2v_2^2, \\
c &= -a_3v_3^2, & d &= -a_4v_4^2
\end{aligned}
$$
라 하자. 이들은 $0$이 아닌 정수이다. 이차형식의 대각화의 (4)의 (ii)에 의해 $f = \mathsf{q}[a, b, -c, -d]$는 $\mathsf{q}[a_1, a_2, a_3, a_4]$와 $\mathbb{Q}$ 위에서 [[equivalent-quadratic-forms|동치]]이다. 모든 곳에서 국소 등방인 이차형식의 (2)에 의해 $f$도 모든 곳에서 국소 등방이고, $f$가 $\mathbb{Q}$에서 등방임을 보이면 된다. $h = \mathsf{q}[a, b]$, $g = \mathsf{q}[c, d]$라 하자.

*소수의 목록.* $abcd$는 $0$이 아닌 정수이므로 그것을 나누는 소수는 유한 개이다. $p_1 = 2$로 두고, $abcd$를 나누는 홀수인 소수를 작은 것부터 $p_2, \dots, p_s$로 늘어놓는다. 홀수인 소수가 없으면 $s = 1$이다.

*종류와 부호.* $1 \le i \le s$라 하자. $f$가 $\mathbb{Q}_{p_i}$에서 등방이므로 나타내는 값의 판정의 (3)에 의해 $h$와 $g$가 $\mathbb{Q}_{p_i}$에서 함께 나타내는 $x \in \mathbb{Q}_{p_i}^{\times}$가 있다. 유한 개의 소수에서 종류를 정한 정수의 (1)의 (ii)에 의해 $x$와 같은 종류인 $p_i$의 대표가 있다. 등방인 이차형식과 나타내는 값의 (2)에 의해, 어떤 수를 나타내면 그것과 같은 종류인 수도 모두 나타낸다. 따라서 그 대표도 $h$와 $g$가 함께 나타낸다. $h$와 $g$가 $\mathbb{Q}_{p_i}$에서 함께 나타내는 $p_i$의 대표 가운데, 그 항목에 적힌 순서로 첫 번째 것을 $x_i$라 하자. $x_i$는 $0$이 아닌 정수이다.

같은 이유로 $h$와 $g$가 $\mathbb{R}$에서 함께 나타내는 $y \ne 0$이 있다. $t = \sqrt{|y|}$([[square-root-exists|제곱근의 존재]], [[absolute-value|절댓값]])라 하면 $y = t^2$이거나 $y = -t^2$이므로, 등방인 이차형식과 나타내는 값의 (2)에 의해 $h$와 $g$는 $1$을 함께 나타내거나 $-1$을 함께 나타낸다. $1$을 함께 나타내면 $\sigma = 1$, 아니면 $\sigma = -1$로 둔다. 어느 쪽이든 $h$와 $g$는 $\mathbb{R}$에서 $\sigma$를 함께 나타낸다.

*정수 $e$.* 유한 개의 소수에서 종류를 정한 정수의 (4)를 $x_1, \dots, x_s$와 $\sigma$, 실수 $0$에 쓰면, $0$이거나 $1$인 정수의 열 $k_1, \dots, k_s$와 목록에 없는 소수 $\ell$이 있어
$$
e = \sigma\, p_1^{k_1} \cdots p_s^{k_s}\, \ell
$$
이 모든 $i$에서 $x_i$와 $\mathbb{Q}_{p_i}$에서 같은 종류이다. 등방인 이차형식과 나타내는 값의 (2)에 의해 $h$와 $g$는 모든 $i$에서 $\mathbb{Q}_{p_i}$에서 $e$를 나타낸다. $e/\sigma > 0$이므로 $e = \sigma\bigl(\sqrt{e/\sigma}\bigr)^2$이고, $h$와 $g$는 $\mathbb{R}$에서도 $e$를 나타낸다.

*마무리.* $ab$를 나누는 소수와 $cd$를 나누는 소수는 모두 $p_1, \dots, p_s$ 가운데 있다. (1)을 $a$, $b$에 한 번, $c$, $d$에 한 번 쓰면 $h$와 $g$는 $\mathbb{Q}$에서 $e$를 함께 나타낸다. 나타내는 값의 판정의 (3)에 의해 $f = \mathsf{q}[a, b, -c, -d]$는 $\mathbb{Q}$에서 등방이다.
:::

## 예시와 반례

:::example[x² + y² = 3z² + 7w² 을 증명대로 풀기]
$a = b = 1$, $c = 3$, $d = 7$입니다. $abcd = 21$이므로 목록은 $2$, $3$, $7$입니다. $h = \mathsf{q}[1, 1]$이 $e$를 나타내는 조건은 $(e, -1)_K = 1$이고, $g = \mathsf{q}[3, 7]$이 $e$를 나타내는 조건은 $(e, -21)_K = (3, 7)_K$입니다. [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]와 홀수인 소수의 힐베르트 기호로 계산합니다. $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]입니다.

- $\mathbb{R}$: 네 계수가 모두 양수이므로 $\sigma = 1$입니다.
- $p = 2$: $3 \equiv 7 \equiv 3 \pmod 4$이므로 $(3, 7)_2 = -1$입니다. $-21 \equiv 3 \pmod 8$입니다. 대표를 $1$, $-1$, $5$, $-5$, $2$의 순서로 보면, $1$과 $5$는 $(e, -21)_2 = 1$이라 안 되고, $-1$과 $-5$는 $(e, -1)_2 = -1$이라 안 됩니다. $e = 2$는 $(2, -1)_2 = 1$이고 $(2, -21)_2 = -1$이므로 됩니다. $x_1 = 2$입니다.
- $p = 3$: $(3, 7)_3 = \left(\frac{7}{3}\right) = 1$입니다. $e = 1$이면 두 조건이 모두 $1 = 1$입니다. $x_2 = 1$입니다.
- $p = 7$: $(3, 7)_7 = \left(\frac{3}{7}\right) = -1$입니다. $e = 1$은 $(1, -21)_7 = 1$이라 안 됩니다. $7$의 다음 대표는 $\varepsilon_7 = 3$이고, $(3, -1)_7 = 1$, $(3, -21)_7 = \left(\frac{3}{7}\right) = -1$이므로 됩니다. $x_3 = 3$입니다.

그래서 $e = 2\ell$ 꼴을 찾습니다. $\mathbb{Q}_2$에서 $2$와 같은 종류이려면 $\ell \equiv 1 \pmod 8$이고, $\mathbb{Q}_3$에서 $1$과 같은 종류이려면 $2\ell \equiv 1 \pmod 3$입니다. $\mathbb{Q}_7$에서는 $2\ell/3$이, 곧 $2\ell \cdot 3$이 제곱이면 됩니다([[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (i)). $\ell = 17$은 앞의 두 조건을 만족하고, $34 \cdot 3 = 102 \equiv 4 = 2^2 \pmod 7$이므로 셋째 조건도 만족합니다. $e = 34$입니다.

$\mathbb{Q}_{17}$에서는 아무것도 맞추지 않았습니다. 그런데 $(34, -1)_{17} = \left(\frac{-1}{17}\right) = 1$이고 $(1, 1)_{17} = 1$이며, $-21 \equiv 13 \equiv 8^2 \pmod{17}$이므로 $(34, -21)_{17} = 1 = (3, 7)_{17}$입니다. 곱 공식이 말한 대로입니다. 실제로
$$
\begin{aligned}
34 &= 3^2 + 5^2 \\
&= 3 \cdot 3^2 + 7 \cdot 1^2
\end{aligned}
$$
이고, $(3, 5, 3, 1)$이 해입니다. 이 방정식에는 $3^2 + 1^2 = 3 + 7$이라는 더 작은 해도 있습니다. 증명의 방법은 해가 있다는 것을 언제나 보여 주지만 가장 작은 해를 주지는 않습니다.
:::

:::example[4로 나눈 나머지가 1인 소수와 두 제곱]
$a = b = 1$이고 목록이 $2$ 하나, $e = \ell$이 홀수인 소수라 합시다. $\mathsf{q}[1, 1]$은 $\mathbb{R}$에서 $\ell$을 나타내고, $\mathbb{Q}_2$에서 나타내는 것은 정확히 $(\ell, -1)_2 = 1$, 곧 $\ell \equiv 1 \pmod 4$일 때입니다. (1)에 의해 이런 소수는 두 유리수의 제곱의 합입니다. [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]는 정수의 제곱으로도 된다고 말합니다.
:::

:::counterexample[(1)에서 새로운 소수가 둘일 때]
$a = b = 1$이고 목록이 $2$ 하나일 때 $e = 21 = 3 \cdot 7$을 봅시다. $21 \equiv 1 \pmod 4$이므로 $\mathsf{q}[1, 1]$은 $\mathbb{R}$와 $\mathbb{Q}_2$에서 $21$을 나타냅니다. 그러나 $(21, -1)_3 = \left(\frac{-1}{3}\right) = -1$이므로 $\mathbb{Q}_3$에서 나타내지 않고, $\mathbb{Q}$에서도 나타내지 않습니다. $\mathbb{Q}_7$에서도 $(21, -1)_7 = \left(\frac{-1}{7}\right) = -1$입니다. 두 곳에서 부호가 함께 $-1$이 되어 곱 공식에 어긋나지 않습니다.
:::

:::counterexample[네 변수에서 ℚ₂ 를 빼면]
$\mathsf{q}[1, 1, 1, -7]$은 $\mathbb{R}$에서 등방이고, 처음 세 계수의 곱이 $1$이므로 모든 홀수인 소수 $p$의 $\mathbb{Q}_p$에서 등방입니다(모든 곳에서 국소 등방인 이차형식의 (7)의 (i)). 그런데 $-7 \equiv 1 \pmod 8$이므로 $-7$은 $\mathbb{Q}_2$에서 제곱이고([[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)), $\mathbb{Q}_2$에서 이 이차형식은 $\mathsf{q}[1, 1, 1, 1]$과 동치여서 비등방입니다. 확인은 $a = b = 1$, $c = -1$, $d = 7$로 나누어 할 수 있습니다. $\mathsf{q}[1, 1]$이 $e$를 나타내려면 $(e, -1)_2 = 1$이어야 하고, $\mathsf{q}[-1, 7]$이 $e$를 나타내려면 $(e, 7)_2 = (-1, 7)_2 = -1$이어야 합니다. $-1$과 $7$은 $\mathbb{Q}_2$에서 같은 종류이므로 두 조건은 함께 성립하지 않습니다. (2)의 가정에서 $\mathbb{Q}_2$를 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $abcd$가 $1$이거나 $-1$이면 목록은 어떻게 됩니까? $\mathsf{q}[1, 1, -1, -1]$에 증명을 따라 $e$를 하나 구하세요.]
목록은 $2$ 하나입니다. $a = b = c = d = 1$이면 $h = g = \mathsf{q}[1, 1]$이고 둘 다 $1$을 나타내므로 $x_1 = 1$, $\sigma = 1$입니다. $\ell \equiv 1 \pmod 8$인 소수 $17$을 잡으면 $e = 17 = 1^2 + 4^2$입니다. 이미 $\mathbb{Q}$에서 등방임을 아는 이차형식에도 증명은 그대로 통합니다.
:::

:::check[(1)의 증명에서 $p_1 = 2$를 목록에 넣은 것은 어디에 쓰였습니까?]
목록 밖의 소수 $p$가 홀수라는 데 쓰였습니다. $p = 2$이면 지수가 모두 $0$이어도 힐베르트 기호가 $-1$일 수 있습니다. 예를 들어 $(3, 7)_2 = -1$입니다.
:::
